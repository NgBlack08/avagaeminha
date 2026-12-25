/*
 * caderno.test.js — simulado diagnóstico com o caderno real da PC-PE 2023
 * (Agente). Garante que as questões ficam reservadas (fora de Banco,
 * Simulado, revisão e escopo), que o caderno sai inteiro e na ordem, e que
 * a nota volta para a escala da prova somando as 7 anuladas.
 */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { criarApp } = require("./harness.js");

const ID = "PCPE2023-AGENTE";
const pcpe = (app, cargo = "Agente") => app.rodar(`
  APP_STATE.config.plano = "completo";
  APP_STATE.config.concursoFoco = "PCPE";
  APP_STATE.config.cargoFoco = ${JSON.stringify(cargo)};`);

test("o caderno tem as 53 questões válidas, em A–E e na ordem da prova", () => {
  const app = criarApp();
  const qs = app.json(`questoesDoCaderno("${ID}").map(q => ({ o: q.ordemCaderno, t: q.tipo, g: q.gabarito, n: q.alternativas.length }))`);
  assert.equal(qs.length, 53);
  const anuladas = [4, 14, 25, 35, 40, 47, 54];
  const esperadas = Array.from({ length: 60 }, (_, i) => i + 1).filter(n => !anuladas.includes(n));
  assert.deepEqual(qs.map(q => q.o), esperadas);
  for (const q of qs) {
    assert.equal(q.t, "ME");
    assert.equal(q.n, 5);
    assert.match(q.g, /^[A-E]$/);
  }
  /* gabarito definitivo, não o preliminar: 48 (A→C) e 49 (B→C) */
  const gab = app.json(`Object.fromEntries(questoesDoCaderno("${ID}").map(q => [q.ordemCaderno, q.gabarito]))`);
  assert.equal(gab[48], "C");
  assert.equal(gab[49], "C");
  assert.equal(gab[8], "D");
});

test("as questões do caderno ficam fora do escopo, do Banco (até com todo o banco) e da revisão", () => {
  const app = criarApp();
  pcpe(app);
  assert.equal(app.json(`questoesDoEscopo().filter(q => q.caderno).length`), 0);
  assert.equal(app.json(`filtrarQuestoes({}).filter(q => q.caderno).length`), 0);
  assert.equal(app.json(`filtrarQuestoes({ todoOBanco: true }).filter(q => q.caderno).length`), 0);
  assert.equal(app.json(`listaDisciplinas({ todoOBanco: true }).includes("Legislação Estadual (PE)")`), true);
  /* revisão vencida de uma questão do caderno não aparece */
  app.rodar(`APP_STATE.srs["PCPE23A-01"] = { nivel: 0, proxima: Date.now() - 1000 };`);
  assert.equal(app.json(`questoesDevidas().some(q => q.id === "PCPE23A-01")`), false);
  /* a prova oficial sorteada também não usa o caderno */
  assert.equal(app.json(`(montarProvaOficial()?.questoes || []).filter(q => q.caderno).length`), 0);
});

test("uma disciplina exclusiva do caderno não aparece na lista do Banco", () => {
  const app = criarApp();
  pcpe(app);
  // O banco real já tem questões de treino de Legislação Estadual desde o lote 229.
  app.rodar(`for (const q of questoesDoCaderno("${ID}")) q.disciplina = "Exclusiva do caderno";`);
  assert.ok(app.json(`QUESTOES.some(q => q.caderno && q.disciplina === "Exclusiva do caderno")`));
  assert.equal(app.json(`listaDisciplinas({ todoOBanco: true }).includes("Exclusiva do caderno")`), false);
});

test("as questões do banco que repetem o caderno também ficam reservadas, e quem já as viu é avisado", () => {
  const app = criarApp();
  pcpe(app);
  for (const id of ["DA-084", "PT-918", "PT-1161", "ES-138"]) {
    assert.equal(app.json(`filtrarQuestoes({ todoOBanco: true }).some(q => q.id === "${id}")`), false, id);
    assert.equal(app.json(`questoesDoEscopo().some(q => q.id === "${id}")`), false, id);
  }
  /* TI-243 é da questão 35, anulada: continua no banco */
  assert.equal(app.json(`filtrarQuestoes({ todoOBanco: true }).some(q => q.id === "TI-243")`), true);
  assert.equal(app.json(`cadernoDoFoco().vistasAntes`), 0);
  app.rodar(`APP_STATE.respostas["DA-084"] = [{ qid: "DA-084", correta: true, branco: false, data: 1 }];`);
  assert.equal(app.json(`cadernoDoFoco().vistasAntes`), 1);
});

test("questões da prova do Escrivão 2023 ficam reservadas, sem contar como vistas do caderno do Agente", () => {
  const app = criarApp();
  pcpe(app);
  const ids = app.json(`EDITAIS.PCPE.reservaOutrasProvas`);
  assert.equal(ids.length, 38);
  assert.equal(new Set(ids).size, 38);
  assert.deepEqual(app.json(`${JSON.stringify(["PCPE-3574"])}.concat(EDITAIS.PCPE.reservaOutrasProvas).filter(id => !QUESTOES.some(q => q.id === id))`), []);
  assert.deepEqual(app.json(`filtrarQuestoes({ todoOBanco: true }).filter(q => q.id === "PCPE-3574" || EDITAIS.PCPE.reservaOutrasProvas.includes(q.id)).map(q => q.id)`), []);
  app.rodar(`APP_STATE.respostas["PCPE-44760"] = [{ qid: "PCPE-44760", correta: true, branco: false, data: 1 }];`);
  assert.equal(app.json(`cadernoDoFoco().vistasAntes`), 0);
});

test("cadernoDoFoco: só na trilha PC-PE, com tempo proporcional às questões válidas", () => {
  const app = criarApp();
  app.rodar(`APP_STATE.config.plano = "completo"; APP_STATE.config.concursoFoco = "PCAL";`);
  assert.equal(app.json(`cadernoDoFoco()`), null);
  pcpe(app);
  const c = app.json(`(() => { const c = cadernoDoFoco(); return { n: c.questoes.length, seg: c.duracaoSeg, anul: c.nAnuladas, cargo: c.cargoAluno }; })()`);
  assert.equal(c.n, 53);
  assert.equal(c.anul, 7);
  assert.equal(c.seg, 159 * 60); /* 180 min × 53/60 */
  assert.equal(c.cargo, "Agente");
  pcpe(app, "Escrivão");
  assert.equal(app.json(`cadernoDoFoco().cargoAluno`), "Escrivão");
});

test("notaCaderno soma as anuladas e separa P1/P2 nas faixas de 2023", () => {
  const app = criarApp();
  pcpe(app);
  const nota = acertarAte => app.json(`(() => {
    const c = cadernoDoFoco();
    const itens = c.questoes.map((q, i) => ({ q, correta: i < ${acertarAte}, branco: false }));
    return notaCaderno(c, itens);
  })()`);
  const tudo = nota(53);
  assert.equal(tudo.nota, 60);
  assert.equal(tudo.p1, 20);
  assert.equal(tudo.p2, 40);
  assert.equal(tudo.faixa, "mediana-acima");
  const zero = nota(0);
  assert.equal(zero.nota, 7);
  assert.equal(zero.faixa, "abaixo-piso");
  /* A faixa usa o menor entre nota (com anuladas) e projeção nas 60:
     23 acertos = nota 30, mas projeção 26 → abaixo do piso. */
  assert.equal(nota(23).nota, 30);
  assert.equal(nota(23).projecao, 26);
  assert.equal(nota(23).faixa, "abaixo-piso");
  assert.equal(nota(27).faixa, "piso-corte");     /* nota 34, projeção 31 */
  assert.equal(nota(37).faixa, "corte-mediana");  /* nota 44, projeção 42 */
  assert.equal(nota(39).faixa, "mediana-acima");  /* nota 46, projeção 44 */
  /* branco vale zero e não conta como respondida */
  const brancos = app.json(`(() => {
    const c = cadernoDoFoco();
    return notaCaderno(c, c.questoes.map(q => ({ q, correta: false, branco: true })));
  })()`);
  assert.equal(brancos.respondidas, 0);
  assert.equal(brancos.nota, 7);
});

test("tentativaAnteriorCaderno lê só a 1ª resposta de cada questão", () => {
  const app = criarApp();
  pcpe(app);
  assert.equal(app.json(`tentativaAnteriorCaderno(cadernoDoFoco())`), null);
  app.rodar(`
    const c = cadernoDoFoco();
    c.questoes.forEach((q, i) => {
      APP_STATE.respostas[q.id] = [{ qid: q.id, correta: i < 10, branco: false, data: 1000 + i }];
    });
    /* refação acertando tudo não muda a nota do diagnóstico */
    c.questoes.forEach(q => APP_STATE.respostas[q.id].push({ qid: q.id, correta: true, branco: false, data: 9999 }));
  `);
  const t = app.json(`tentativaAnteriorCaderno(cadernoDoFoco())`);
  assert.equal(t.acertos, 10);
  assert.equal(t.nota, 17);
  assert.equal(t.completa, true);
  assert.equal(t.data, 1000);
});
