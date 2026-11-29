/*
 * Regras de recompensa do redesenho "Atlas de prova" (js/engine.js).
 *
 * Fixa as decisões de 26/11/2026:
 *   - XP: inédita 10/2/6 (acerto/erro/branco), +5 por revisão correta após
 *     7+ dias, uma vez por item; outras repetições 0; simulado não soma XP;
 *   - medalha de retenção: 8/10 inéditas (até 3 dias) e, 7 a 14 dias depois,
 *     4/5 inéditas adicionais do mesmo assunto — 15 itens distintos.
 */

const { test } = require("node:test");
const assert = require("node:assert/strict");
const { criarApp } = require("./harness.js");

const DIA = 864e5;

function appPCAL() {
  const app = criarApp();
  app.rodar(`APP_STATE.config.plano = "completo"; APP_STATE.config.concursoFoco = "PCAL";`);
  return app;
}

test("XP: só a primeira tentativa vale 10/2/6; repetição imediata vale 0", () => {
  const app = appPCAL();
  app.rodar(`const [a, b, c] = QUESTOES.slice(0, 3).map(q => q.id);
    APP_STATE.sessoes = [{ n: 10, acertos: 10, erros: 0, brancos: 0, liquida: 10 }];
    APP_STATE.respostas = {
      [a]: [{ correta: true, branco: false, data: 1000 }, { correta: true, branco: false, data: 2000 }],
      [b]: [{ correta: false, branco: false, data: 1000 }],
      [c]: [{ correta: false, branco: true, data: 1000 }],
    };`);
  const d = app.rodar(`detalharXP()`);
  assert.equal(d.acertos, 1); assert.equal(d.erros, 1); assert.equal(d.brancos, 1);
  assert.equal(d.revisoes, 0); assert.equal(d.outras, 1);
  assert.equal(d.total, 10 + 2 + 6); /* o simulado não soma XP */
});

test("XP: revisão correta após 7+ dias vale +5 uma vez por item", () => {
  const app = appPCAL();
  app.rodar(`const a = QUESTOES[0].id;
    APP_STATE.respostas = { [a]: [
      { correta: false, branco: false, data: 0 },
      { correta: true, branco: false, data: 6.9 * ${DIA} },   /* antes de 7 dias: 0 */
      { correta: true, branco: false, data: 14 * ${DIA} },    /* 7,1 dias depois da anterior: +5 */
      { correta: true, branco: false, data: 30 * ${DIA} },    /* bônus já usado: 0 */
    ] };`);
  const d = app.rodar(`detalharXP()`);
  assert.equal(d.revisoes, 1);
  assert.equal(d.outras, 2);
  assert.equal(d.total, 2 + 5);
});

test("XP: o recorte no tempo conta só as tentativas do período", () => {
  const app = appPCAL();
  app.rodar(`const a = QUESTOES[0].id, b = QUESTOES[1].id;
    APP_STATE.respostas = {
      [a]: [{ correta: true, branco: false, data: 1 * ${DIA} }],
      [b]: [{ correta: true, branco: false, data: 40 * ${DIA} }],
    };`);
  assert.equal(app.rodar(`detalharXP({ desde: 30 * ${DIA} }).total`), 10);
});

function respostasDoAssunto(app, n) {
  /* n itens distintos do mesmo assunto */
  return app.rodar(`(() => {
    const cont = {};
    QUESTOES.forEach(q => { const k = q.disciplina + "|" + q.assunto; cont[k] = (cont[k] || 0) + 1; });
    const k = Object.keys(cont).find(x => cont[x] >= ${n});
    return QUESTOES.filter(q => q.disciplina + "|" + q.assunto === k).slice(0, ${n}).map(q => q.id);
  })()`);
}

test("medalha de retenção: 8/10 e, 7 a 14 dias depois, 4/5 inéditas adicionais", () => {
  const app = appPCAL();
  const ids = respostasDoAssunto(app, 15);
  assert.equal(ids.length, 15);
  /* etapa 1: 10 inéditas no dia 0, 8 certas; etapa 2: 5 no dia 8, 4 certas */
  const resp = {};
  ids.forEach((id, i) => {
    const etapa2 = i >= 10;
    const data = (etapa2 ? 8 * DIA : 0) + i * 60000;
    const correta = etapa2 ? i !== 14 : i >= 2;
    resp[id] = [{ correta, branco: false, data }];
  });
  app.rodar(`APP_STATE.respostas = ${JSON.stringify(resp)};`);
  const m = app.rodar(`medalhasRetencao({ agora: 30 * ${DIA} })`);
  assert.equal(m.conquistadas.length, 1);
  assert.equal(m.conquistadas[0].a1, 8);
  assert.equal(m.conquistadas[0].a2, 4);
});

test("medalha de retenção: 2ª etapa fora da janela não conta; janela aberta vira pendência", () => {
  const app = appPCAL();
  const ids = respostasDoAssunto(app, 15);
  const resp = {};
  ids.forEach((id, i) => {
    const etapa2 = i >= 10;
    resp[id] = [{ correta: true, branco: false, data: (etapa2 ? 20 * DIA : 0) + i * 60000 }];
  });
  app.rodar(`APP_STATE.respostas = ${JSON.stringify(resp)};`);
  /* 20 dias depois: passou da janela de 7–14 */
  assert.equal(app.rodar(`medalhasRetencao({ agora: 40 * ${DIA} }).conquistadas.length`), 0);

  /* só a 1ª etapa feita e a janela ainda aberta: pendência */
  const so1 = {};
  ids.slice(0, 10).forEach((id, i) => { so1[id] = [{ correta: true, branco: false, data: i * 60000 }]; });
  app.rodar(`APP_STATE.respostas = ${JSON.stringify(so1)};`);
  const m = app.rodar(`medalhasRetencao({ agora: 3 * ${DIA} })`);
  assert.equal(m.conquistadas.length, 0);
  assert.equal(m.emAndamento.length, 1);
});

test("medalha de retenção: branco não conta como acerto", () => {
  const app = appPCAL();
  const ids = respostasDoAssunto(app, 15);
  const resp = {};
  ids.forEach((id, i) => {
    const etapa2 = i >= 10;
    /* 7 certas + 3 brancos na etapa 1: não passa */
    resp[id] = [{ correta: !etapa2 ? i < 7 : true, branco: !etapa2 && i >= 7, data: (etapa2 ? 8 * DIA : 0) + i * 60000 }];
  });
  app.rodar(`APP_STATE.respostas = ${JSON.stringify(resp)};`);
  assert.equal(app.rodar(`medalhasRetencao({ agora: 30 * ${DIA} }).conquistadas.length`), 0);
});

test("medalha: ID ou enunciado repetido não completa as 15 inéditas", () => {
  const app = appPCAL();
  app.rodar(`
    const itens = Array.from({ length: 15 }, (_, i) => ({
      id: "q" + i, enunciado: "Questão " + i, disciplina: "D", assunto: "A",
    }));
    const copia = { ...itens[14], id: "copia", enunciado: " QUESTÃO   14 " };
    const banco = [copia, ...itens, { ...itens[0], enunciado: "Outro texto" }];
    const calcular = () => medalhasRetencao({ agora: 8 * ${DIA}, questoes: banco });
    const responder = (i, correta, data) => APP_STATE.respostas[i] = [{ correta, data }];
    itens.slice(0, 10).forEach(q => responder(q.id, true, 0));
  `);
  assert.equal(app.rodar("calcular().emAndamento.length"), 1);
  app.rodar(`itens.slice(10, 14).forEach(q => responder(q.id, true, 4 * ${DIA}));`);
  assert.equal(app.rodar("calcular().emAndamento.length"), 0, "sobrou só um texto inédito");
  assert.equal(app.rodar("calcular().elegiveis.length"), 0);
  app.rodar(`itens.slice(10, 14).forEach(q => responder(q.id, true, 8 * ${DIA}));
    responder("q10", false, 8 * ${DIA});
    responder("q14", false, 8 * ${DIA});
    responder("copia", true, 8 * ${DIA} + 1);`);
  assert.equal(app.rodar(`medalhasRetencao({ agora: 9 * ${DIA}, questoes: banco }).conquistadas.length`), 0);
  app.rodar('itens[13].enunciado = itens[0].enunciado; APP_STATE.respostas = {}');
  assert.equal(app.rodar("calcular().elegiveis.length"), 0, "14 textos distintos");
});

test("medalha: plano e trilha limitam o objetivo e preservam a conquista histórica", () => {
  const app = appPCAL();
  const ids = respostasDoAssunto(app, 15);
  app.rodar(`const ids = ${JSON.stringify(ids)};
    ids.slice(0, 10).forEach(id => APP_STATE.respostas[id] = [{ correta: true, data: 0 }]);`);
  const medalhas = () => app.json(`medalhasRetencao({ agora: 8 * ${DIA} })`);
  assert.equal(medalhas().emAndamento.length, 1);
  app.rodar('APP_STATE.config.plano = "gratuito"');
  for (const trilha of ["PCAL", "SESAUAL_FISIO"]) {
    app.rodar(`APP_STATE.config.concursoFoco = ${JSON.stringify(trilha)}`);
    assert.equal(medalhas().elegiveis.length, 0);
    assert.equal(medalhas().emAndamento.length, 0);
  }
  app.rodar(`ids.slice(10).forEach(id => APP_STATE.respostas[id] = [{ correta: true, data: 8 * ${DIA} }]);`);
  assert.equal(medalhas().conquistadas.length, 1);
  assert.equal(medalhas().elegiveis.length, 0);
});

test("Desempenho: troca a meta pelo Envelope Atlas e foca o widget após navegar", async () => {
  const app = appPCAL();
  const main = {};
  app.ctx.document.querySelector = sel => sel === "#main" ? main : null;
  app.ctx.document.addEventListener = () => {};
  const fs = require("node:fs"), path = require("node:path");
  app.rodar(fs.readFileSync(path.join(__dirname, "../../js/app.js"), "utf8"));
  app.rodar("renderDesempenho()");
  assert.match(main.innerHTML, /Próxima medalha/);
  app.rodar('APP_STATE.config.plano = "gratuito"; renderDesempenho()');
  assert.doesNotMatch(main.innerHTML, /Próxima medalha|15 questões do mesmo assunto/);
  assert.match(main.innerHTML, /onclick="abrirEnvelopeAtlasDoDesempenho\(\)">Abrir missões do Atlas/);
  const chamadas = [];
  const widget = { focus: () => chamadas.push("foco"), scrollIntoView: () => chamadas.push("rolagem") };
  app.ctx.navigate = async view => { await Promise.resolve(); chamadas.push(view); };
  app.ctx.document.getElementById = id => { chamadas.push(id); return widget; };
  await app.rodar("abrirEnvelopeAtlasDoDesempenho()");
  assert.deepEqual(chamadas, ["dashboard", "envelope-atlas", "foco", "rolagem"]);
  assert.equal(widget.tabIndex, -1);
});
