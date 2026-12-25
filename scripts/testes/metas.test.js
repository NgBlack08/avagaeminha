/*
 * Meta diária e meta semanal.
 *
 * A meta do dia é a grandeza primária: é ela que o aluno configura, ela
 * que o Plano de Estudo reparte entre as disciplinas e ela que a barra de
 * hoje mede. A semanal deriva dela.
 *
 * Até a 7.196 era o contrário — a semanal era uma constante de 100 e a
 * diária saía de 100÷7. Configurar 30 questões por dia deixava a barra
 * semanal parada em 100: o aluno batia a semana na terça e continuava
 * vendo 100 como alvo. Duas metas que se contradizem na mesma tela
 * ensinam a ignorar as duas.
 */

const { test } = require("node:test");
const assert = require("node:assert/strict");
const { criarApp } = require("./harness.js");

const app = () => criarApp();

test("a meta semanal é sete dias da meta diária configurada", () => {
  const a = app();
  a.chamar("definirMetaDiaria", 30);

  assert.equal(a.json("calcularMetaSemanal()").meta, 210);
});

test("mudar a meta diária move a semanal junto", () => {
  const a = app();

  a.chamar("definirMetaDiaria", 10);
  const antes = a.json("calcularMetaSemanal()").meta;
  a.chamar("definirMetaDiaria", 20);
  const depois = a.json("calcularMetaSemanal()").meta;

  assert.equal(antes, 70);
  assert.equal(depois, 140, "a semanal ficou presa no valor anterior");
});

test("sem meta configurada, as duas saem do padrão e continuam coerentes", () => {
  const a = app();
  const diaria = a.chamar("metaDiariaConfigurada");

  assert.equal(a.json("calcularMetaSemanal()").meta, diaria * 7);
});

test("voltar ao padrão devolve a coerência entre as duas", () => {
  const a = app();
  a.chamar("definirMetaDiaria", 50);
  a.chamar("definirMetaDiaria", null);

  const diaria = a.chamar("metaDiariaConfigurada");
  assert.equal(diaria, a.get("META_DIARIA_PADRAO"));
  assert.equal(a.json("calcularMetaSemanal()").meta, diaria * 7);
});

test("a meta semanal expõe a diária que a originou, para a tela explicar a conta", () => {
  const a = app();
  a.chamar("definirMetaDiaria", 12);

  const semana = a.json("calcularMetaSemanal()");
  assert.equal(semana.diaria, 12);
  assert.equal(semana.meta, 84);
});

test("o teto da meta diária também limita a semanal", () => {
  const a = app();
  a.chamar("definirMetaDiaria", 9999);

  const teto = a.get("META_DIARIA_MAX");
  assert.equal(a.chamar("metaDiariaConfigurada"), teto);
  assert.equal(a.json("calcularMetaSemanal()").meta, teto * 7);
});

test("a barra semanal não estoura 100% mesmo passando da meta", () => {
  const a = app();
  a.chamar("definirMetaDiaria", 1);
  a.logar("u1");

  /* 7 respostas cobrem a meta da semana (1/dia × 7); registramos 20. */
  const ids = a.json("QUESTOES.slice(0,20).map(q => q.id)");
  const gabs = a.json("QUESTOES.slice(0,20).map(q => q.gabarito)");
  for (let i = 0; i < ids.length; i++) a.chamar("registrarResposta", ids[i], gabs[i], 1000, 2);

  const semana = a.json("calcularMetaSemanal()");
  assert.ok(semana.respondidas > semana.meta, "cenário não configurado");
  assert.equal(semana.pct, 100);
});

test("a fila do botão cobre tudo o que falta quando a meta passa do estoque do foco", () => {
  const a = app();
  /* Reta final (<= 7 dias): o foco só puxa erros, e quem tem poucos erros
     ficava com uma fila bem menor que a meta. */
  a.rodar('APP_STATE.config.plano = "completo"; APP_STATE.config.concursoFoco = "PCAL"; const d = new Date(); d.setDate(d.getDate() + 5); APP_STATE.config.dataProva = d.toLocaleDateString("sv-SE");');
  a.chamar("definirMetaDiaria", 157);
  const r = a.json("(() => { const p = planoEstudoDirigido(); return { fila: p.fila.length, faltam: p.hoje.restantes }; })()");
  assert.equal(r.fila, r.faltam);
});

/* Decisão do usuário, 25/12/2026: a prova da PC-PE é toda A–E, então a fila
   do dia traz múltipla escolha primeiro e o C/E só completa. */
const pcpe = cargo => {
  const a = app();
  a.rodar(`APP_STATE.config.plano = "completo"; APP_STATE.config.concursoFoco = "PCPE";
           APP_STATE.config.cargoFoco = ${JSON.stringify(cargo)};`);
  /* sem cargo confirmado o plano usa o modo antigo, cuja cota não fecha a meta */
  a.chamar("confirmarCargoDoAlvo", "PCPE", cargo);
  a.chamar("definirMetaDiaria", 40);
  return a;
};
const FILA = "planoEstudoDirigido().fila.map(q => ({ id: q.id, d: q.disciplina, me: q.tipo === 'ME' }))";
const contarPor = lista => lista.reduce((o, q) => ({ ...o, [q.d]: (o[q.d] || 0) + 1 }), {});

test("PC-PE: a fila do dia é toda A–E enquanto houver estoque, sem mexer na cota", () => {
  for (const cargo of ["Agente", "Escrivão"]) {
    const a = pcpe(cargo);
    const fila = a.json(FILA);
    assert.equal(fila.length, 40);
    assert.equal(new Set(fila.map(q => q.id)).size, 40, "fila repetiu questão");
    assert.deepEqual(fila.filter(q => !q.me), [], cargo);
    const cota = a.json("Object.fromEntries(planoEstudoDirigido().foco.map(f => [f.disciplina, f.questoesSugeridas]))");
    assert.deepEqual(contarPor(fila), cota, cargo);
  }
});

test("PC-PE: esgotada a A–E de uma disciplina, o C/E dela completa a cota", () => {
  const a = pcpe("Agente");
  const cota = a.json("(f => ({ d: f.disciplina, n: f.questoesSugeridas }))(planoEstudoDirigido().foco[0])");
  assert.ok(cota.n >= 2);
  /* deixa uma única A–E inédita na disciplina */
  a.rodar(`globalThis.__foco = [{ disciplina: ${JSON.stringify(cota.d)}, modo: "explorar", restantesHoje: ${cota.n} }];
    questoesDoEscopo().filter(q => q.disciplina === ${JSON.stringify(cota.d)} && q.tipo === "ME").slice(1)
      .forEach(q => { APP_STATE.respostas[q.id] = [{ qid: q.id, resposta: q.gabarito, correta: true, branco: false, data: 1 }]; });`);
  const fila = a.json(`montarFilaDoDia(__foco, ${cota.n}).map(q => ({ d: q.disciplina, me: q.tipo === "ME" }))`);
  assert.equal(fila.length, cota.n);
  assert.ok(fila.every(q => q.d === cota.d));
  assert.deepEqual(fila.map(q => q.me), [true, ...Array(cota.n - 1).fill(false)]);
});

test("PC-PE: na revisão, os erros em A–E vêm antes dos erros em C/E", () => {
  const a = pcpe("Agente");
  a.rodar(`for (const tipo of ["CE", "ME"]) questoesDoEscopo()
      .filter(q => q.disciplina === "Direito Penal" && formatoDaQuestao(q) === tipo).slice(0, 3)
      .forEach(q => { APP_STATE.respostas[q.id] = [{ qid: q.id, resposta: "x", correta: false, branco: false, data: 1 }]; });`);
  const f = n => a.json(`montarFilaDoDia([{ disciplina: "Direito Penal", modo: "revisar", restantesHoje: ${n} }], ${n}).map(q => q.tipo === "ME")`);
  assert.deepEqual(f(3), [true, true, true]);
  assert.deepEqual(f(5), [true, true, true, false, false]);
});

test("trilha com prova C/E (PC-AL) continua com a fila sem preferência de formato", () => {
  const a = app();
  a.rodar(`APP_STATE.config.plano = "completo"; APP_STATE.config.concursoFoco = "PCAL";`);
  /* a prova já passou, então o plano não monta fila: chama a função direto */
  const f = a.json(`montarFilaDoDia([{ disciplina: "Direito Penal", modo: "explorar", restantesHoje: 100 }], 100).map(q => q.tipo === "ME")`);
  assert.equal(f.length, 100);
  assert.ok(f.includes(false));
  /* embaralhada: o C/E não fica todo no fim */
  assert.ok(!f.includes(true) || f.indexOf(false) < f.lastIndexOf(true));
});
