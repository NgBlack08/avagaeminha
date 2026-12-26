/*
 * Modo Campanha (js/jornada-engine.js).
 *
 * Fixa as regras que vieram da revisão crítica do desenho:
 *   - o teste de 10 com líquido ≥ 60% e 3 vidas (branco não custa vida);
 *   - fases agrupadas com material suficiente, nomes de assunto normalizados;
 *   - briefing nunca contém item do teste;
 *   - reteste nunca repete item já usado na rodada;
 *   - o domínio derivado do histórico conta cada item uma vez só.
 */

const { test } = require("node:test");
const assert = require("node:assert/strict");
const { criarApp } = require("./harness.js");

function appPCAL() {
  const app = criarApp();
  app.rodar(`APP_STATE.config.plano = "completo"; APP_STATE.config.concursoFoco = "PCAL";`);
  return app;
}

const r = (correta, branco = false, me = false) => ({ correta, branco, me });

test("aprovação: líquido ≥ 6 de 10; chute com 7 acertos e 3 erros reprova", () => {
  const app = appPCAL();
  const aprova = app.json(`avaliarTeste(${JSON.stringify([...Array(8)].map(() => r(true)).concat([r(false), r(false)]))}, 10)`);
  assert.equal(aprova.liquida, 6);
  assert.equal(aprova.aprovado, true);
  assert.equal(aprova.estrelas, 1);

  const reprova = app.json(`avaliarTeste(${JSON.stringify([r(false), r(false), r(false)])}, 10)`);
  assert.equal(reprova.semVidas, true);
  assert.equal(reprova.encerrado, true, "a 3ª vida perdida encerra o teste na hora");
  assert.equal(reprova.aprovado, false);
});

test("branco vale zero e não custa vida", () => {
  const app = appPCAL();
  const a = app.json(`avaliarTeste(${JSON.stringify([r(false, true), r(false, true), r(false, true), r(false, true)])}, 10)`);
  assert.equal(a.vidas, 3);
  assert.equal(a.liquida, 0);
  assert.equal(a.semChance, false, "4 brancos + 6 restantes ainda alcançam a meta 6");
  const b = app.json(`avaliarTeste(${JSON.stringify([...Array(5)].map(() => r(false, true)))}, 10)`);
  assert.equal(b.semChance, true, "5 brancos: no máximo 5 de líquido, meta inalcançável");
  assert.equal(b.encerrado, true);
});

test("ME errada custa vida mas não desconta no líquido", () => {
  const app = appPCAL();
  const a = app.json(`avaliarTeste(${JSON.stringify([r(true, false, true), r(false, false, true)])}, 10)`);
  assert.equal(a.liquida, 1);
  assert.equal(a.vidas, 2);
});

test("3 estrelas só sem erros", () => {
  const app = appPCAL();
  const a = app.json(`avaliarTeste(${JSON.stringify([...Array(9)].map(() => r(true)).concat([r(false, true)]))}, 10)`);
  assert.equal(a.estrelas, 3);
});

test("normaliza variações de nome de assunto", () => {
  const app = appPCAL();
  assert.equal(app.chamar("normalizarAssunto", "Inquérito Policial"), app.chamar("normalizarAssunto", "inquérito policial"));
  assert.equal(app.chamar("normalizarAssunto", "Pacto de San José da Costa Rica"), app.chamar("normalizarAssunto", "Pacto de São José da Costa Rica"));
  assert.equal(app.chamar("normalizarAssunto", "Convenção Americana sobre Direitos Humanos"), app.chamar("normalizarAssunto", "Pacto de São José da Costa Rica"));
});

test("toda fase tem material para briefing + teste + reteste; mundos seguem o peso do edital", () => {
  const app = appPCAL();
  const info = app.json(`indiceJornada().mundos.map(m => ({ d: m.disciplina, peso: m.peso,
    fases: m.fases.map(f => f.qids.length), ids: m.fases.map(f => f.id) }))`);
  assert.ok(info.length > 5);
  for (let i = 1; i < info.length; i++) assert.ok(info[i - 1].peso >= info[i].peso, "ordem por peso");
  for (const m of info) {
    for (const n of m.fases) assert.ok(n >= 16, `${m.d}: fase com ${n} itens`);
    assert.equal(new Set(m.ids).size, m.ids.length, `${m.d}: ids de fase duplicados`);
  }
  /* nenhuma questão em duas fases do mesmo mundo */
  const dup = app.rodar(`indiceJornada().mundos.some(m => { const v = new Set(); return m.fases.some(f => f.qids.some(id => v.has(id) || !v.add(id))); })`);
  assert.equal(dup, false);
});

test("rodada: briefing fora do teste; reforço não repete item já usado", () => {
  const app = appPCAL();
  const faseId = app.rodar(`indiceJornada().mundos[0].fases[0].id`);
  app.ctx.__f = faseId;
  app.rodar(`__run = novaRodada(__f)`);
  const run = app.json("__run");
  assert.equal(run.teste.length, 10);
  assert.equal(run.etapa, "briefing");
  assert.ok(run.briefing.length > 0);
  assert.ok(run.briefing.every(id => !run.teste.includes(id)), "briefing não pode conter item do teste");

  /* ordenado por dificuldade crescente */
  const difs = app.json(`__run.teste.map(id => questaoPorId(id).dificuldade)`);
  for (let i = 1; i < difs.length; i++) assert.ok(difs[i - 1] <= difs[i]);

  app.rodar(`for (const id of __run.teste.slice(0, 3)) __run = registrarRespostaNaRodada(__run, id, false, false);`);
  app.rodar(`__run2 = rodadaDeReforco(__run)`);
  const run2 = app.json("__run2");
  if (!run2.erro) {
    assert.equal(run2.etapa, "reforco");
    assert.equal(run2.tentativa, 2);
    assert.deepEqual(run2.reforcoDe.length, 3);
    for (const id of run2.teste) assert.ok(!run.usados.includes(id), "reteste repetiu item já visto: " + id);
  }
});

test("domínio derivado: 10 respostas recentes com líquido ≥ 6; repetir o mesmo item não conta", () => {
  const app = appPCAL();
  app.rodar(`__fase = indiceJornada().mundos[0].fases[0];`);
  /* mesmo item 15 vezes certo: continua sem domínio */
  app.rodar(`const id0 = __fase.qids[0]; APP_STATE.respostas[id0] = [...Array(15)].map((_, i) => ({ correta: true, branco: false, data: 1000 + i }));`);
  assert.equal(app.rodar(`dominioDerivado(__fase).domina`), false);
  /* 10 itens distintos, 8 certos e 2 errados → líquido 6 → domina */
  app.rodar(`__fase.qids.slice(0, 10).forEach((id, i) => { APP_STATE.respostas[id] = [{ correta: i >= 2, branco: false, data: 2000 + i }]; });`);
  assert.equal(app.rodar(`dominioDerivado(__fase).domina`), true);
  assert.equal(app.rodar(`faseConcluida(__fase, { fases: {} }).origem`), "historico");
});

test("situação do mundo: só a primeira fase não concluída fica disponível; chefão só no fim", () => {
  const app = appPCAL();
  const s = app.json(`(() => { const m = indiceJornada().mundos.find(m => m.fases.length >= 3);
    return situacaoMundo(m, { fases: {} }); })()`);
  assert.equal(s.fases[0].status, "disponivel");
  assert.equal(s.fases[1].status, "bloqueada");
  assert.equal(s.chefao.status, "bloqueada");
});

test("persistência: rodada salva por usuário e estado corrompido não derruba", () => {
  const app = appPCAL();
  app.logar("u-9");
  app.rodar(`gravarJornada({ fases: { x: { concluida: true, estrelas: 2 } }, run: null })`);
  assert.ok(app.localStorage.chaves().some(k => k.endsWith(":jornada:u-9")));
  assert.equal(app.json(`lerJornada().fases.x.estrelas`), 2);
  app.localStorage.setItem(app.rodar("chaveJornada()"), "{quebrado");
  assert.deepEqual(app.json(`lerJornada()`), { fases: {}, vencidos: {}, vistos: {}, stats: {}, medalhas: {}, run: null, assuntosV: 1 });
});

/* ---------- Revisão crítica nº 2 ---------- */

test("sem itens frescos suficientes não há teste (nada de acerto por reconhecimento)", () => {
  const app = appPCAL();
  app.rodar(`__fase = indiceJornada().mundos[0].fases[0];
    const agora = Date.now();
    __fase.qids.slice(0, __fase.qids.length - 5).forEach(id => { APP_STATE.respostas[id] = [{ correta: true, branco: false, data: agora - 3600e3 }]; });`);
  assert.equal(app.rodar(`montarTesteJornada(__fase, [], 10)`), null);
});

test("itens lidos no dossiê contam como vistos nas próximas 48h", () => {
  const app = appPCAL();
  app.rodar(`__fase = indiceJornada().mundos[0].fases[0]; __vistos = {}; for (const id of __fase.qids.slice(0, 12)) __vistos[id] = Date.now();`);
  const teste = app.json(`montarTesteJornada(__fase, [], 10, Date.now(), __vistos)`);
  const vistos = app.json(`Object.keys(__vistos)`);
  assert.ok(teste && teste.every(id => !vistos.includes(id)));
});

test("progresso sobrevive à mudança do id da fase (gravado por assunto)", () => {
  const app = appPCAL();
  app.rodar(`__fase = indiceJornada().mundos.flatMap(m => m.fases).find(f => f.tipo === "mista");
    __est = estadoJornadaVazio();
    concluirFase(__est, __fase.id, avaliarTeste([...Array(10)].map(() => ({ correta: true, branco: false })), 10), { n: 10, respostas: [], comboMax: 10 });
    __novo = { ...__fase, id: __fase.id + "|assunto-novo" };
    delete __est.fases[__fase.id];`);
  const c = app.json(`faseConcluida(__novo, __est)`);
  assert.equal(c.concluida, true);
  assert.equal(c.estrelas, 3);
});

test("conclusão derivada do histórico é gravada e não é revogada por um erro posterior", () => {
  const app = appPCAL();
  app.rodar(`__fase = indiceJornada().mundos[0].fases[0]; __est = estadoJornadaVazio();
    __fase.qids.slice(0, 10).forEach((id, i) => { APP_STATE.respostas[id] = [{ correta: true, branco: false, data: 1000 + i }]; });`);
  assert.equal(app.rodar(`faseConcluida(__fase, __est).concluida`), true);
  app.rodar(`__fase.qids.slice(0, 10).forEach(id => APP_STATE.respostas[id].push({ correta: false, branco: false, data: 5000 }));`);
  assert.equal(app.rodar(`dominioDerivado(__fase).domina`), false);
  assert.equal(app.rodar(`faseConcluida(__fase, __est).concluida`), true);
});

test("combo: branco declarado chute/dúvida soma; branco sem confiança só preserva; erro zera", () => {
  const app = appPCAL();
  app.rodar(`__run = novaRodada(indiceJornada().mundos[0].fases[0].id);
    __run = registrarRespostaNaRodada(__run, __run.teste[0], true, false, 3);
    __run = registrarRespostaNaRodada(__run, __run.teste[1], false, true, 1);`);
  assert.equal(app.rodar(`__run.combo`), 2);
  app.rodar(`__run = registrarRespostaNaRodada(__run, __run.teste[2], false, true, null);`);
  assert.equal(app.rodar(`__run.combo`), 2);
  app.rodar(`__run = registrarRespostaNaRodada(__run, __run.teste[3], false, false, 3);`);
  assert.equal(app.rodar(`__run.combo`), 0);
  /* fora de ordem é ignorado */
  app.rodar(`__run = registrarRespostaNaRodada(__run, __run.teste[9], true, false, 3);`);
  assert.equal(app.rodar(`__run.respostas.length`), 4);
});

test("Fênix exige reprovação de verdade (≥3 respostas decididas), não chute em branco", () => {
  const app = appPCAL();
  app.rodar(`__run = novaRodada(indiceJornada().mundos[0].fases[0].id);
    for (let i = 0; i < 5; i++) __run = registrarRespostaNaRodada(__run, __run.teste[i], false, true, null);
    __r2 = rodadaDeReforco(__run);`);
  if (app.rodar(`!__r2.erro`)) assert.equal(app.rodar(`__r2.reprovacoes`), 0);
  app.rodar(`__run = novaRodada(indiceJornada().mundos[1].fases[0].id);
    for (let i = 0; i < 3; i++) __run = registrarRespostaNaRodada(__run, __run.teste[i], false, false, 2);
    __r3 = rodadaDeReforco(__run);`);
  if (app.rodar(`!__r3.erro`)) assert.equal(app.rodar(`__r3.reprovacoes`), 1);
});

test("medalhas: vitória perfeita com branco consciente desbloqueia e não comemora duas vezes", () => {
  const app = appPCAL();
  app.rodar(`__est = estadoJornadaVazio(); __fase = indiceJornada().mundos[0].fases[0];
    __run = { n: 10, comboMax: 10, reprovacoes: 1, respostas: [{ qid: "x", branco: true, correta: false, confianca: 2 }] };
    concluirFase(__est, __fase.id, avaliarTeste([...Array(9)].map(() => ({ correta: true, branco: false })).concat([{ branco: true, correta: false }]), 10), __run);`);
  const novas = app.json(`avaliarMedalhas(__est).novas.map(m => m.id)`);
  for (const id of ["primeira-missao", "sem-arranhoes-1", "sangue-frio", "fenix"]) assert.ok(novas.includes(id), id);
  assert.equal(app.json(`avaliarMedalhas(__est).novas.length`), 0);
});

test("Certeza Calibrada vem do histórico: 10 'certeza' certas seguidas", () => {
  const app = appPCAL();
  app.rodar(`const ids = QUESTOES.slice(0, 11).map(q => q.id);
    ids.forEach((id, i) => { APP_STATE.respostas[id] = [{ correta: i !== 0, branco: false, confianca: 3, data: 100 + i }]; });`);
  assert.equal(app.rodar(`maiorSequenciaCerteza()`), 10);
});

test("conquista global 'Gestão de Branco' premia usar o branco sem errar; XP do branco = média do chute", () => {
  const app = appPCAL();
  app.rodar(`APP_STATE.sessoes = [{ n: 10, acertos: 10, erros: 0, brancos: 0, liquida: 10 }];`);
  assert.equal(app.rodar(`calcularConquistas().find(c => c.id === "gestao-branco").desbloqueada`), false);
  app.rodar(`APP_STATE.sessoes = [{ n: 10, acertos: 9, erros: 0, brancos: 1, liquida: 9 }];`);
  assert.equal(app.rodar(`calcularConquistas().find(c => c.id === "gestao-branco").desbloqueada`), true);
  app.rodar(`APP_STATE.sessoes = []; const id = QUESTOES[0].id, id2 = QUESTOES[1].id;
    APP_STATE.respostas = { [id]: [{ branco: true, correta: false, data: 1 }], [id2]: [{ branco: false, correta: false, data: 2 }] };`);
  /* regra do Atlas: branco confirmado 6 (média do chute C/E), erro 2 */
  assert.equal(app.rodar(`calcularXP()`), 8);
});
