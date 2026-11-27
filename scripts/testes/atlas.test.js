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
