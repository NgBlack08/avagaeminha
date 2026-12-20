/*
 * "Revisar erros com certeza" (cartão de calibração do Meu Perfil).
 * Entra a questão da trilha cuja última tentativa respondida foi erro com
 * confiança "certeza"; branco não conta como tentativa; acertar depois tira
 * a questão da lista. Mais recentes primeiro.
 */

const { test } = require("node:test");
const assert = require("node:assert/strict");
const { criarApp } = require("./harness.js");

function comHistoricos(historicos) {
  const app = criarApp();
  app.rodar(`APP_STATE.config.concursoFoco = "PCPE"; APP_STATE.config.plano = "completo";`);
  app.ctx.__hist = historicos;
  app.rodar(`
    globalThis.__ids = questoesDoEscopo().slice(0, __hist.length).map(q => q.id);
    __ids.forEach((id, i) => { APP_STATE.respostas[id] = __hist[i].map(h => ({ qid: id, branco: false, ...h })); });
  `);
  return app;
}

test("só a última tentativa respondida decide", () => {
  const app = comHistoricos([
    [{ correta: false, confianca: 3, data: 10 }],                                       // entra
    [{ correta: false, confianca: 3, data: 5 }, { correta: true, confianca: 2, data: 6 }],  // corrigida: sai
    [{ correta: false, confianca: 2, data: 7 }],                                        // erro com dúvida: sai
    [{ correta: false, confianca: 3, data: 20 }, { branco: true, correta: false, data: 21 }], // branco não conta: entra
    [{ correta: true, confianca: 3, data: 8 }],                                         // acerto: sai
  ]);
  const ids = app.json("__ids");
  assert.deepEqual(app.json("errosComCerteza()"), [ids[3], ids[0]]);
});

test("questão fora da trilha não entra", () => {
  const app = comHistoricos([[{ correta: false, confianca: 3, data: 1 }]]);
  app.rodar(`
    const fora = QUESTOES.find(q => !noEscopo(q));
    if (fora) APP_STATE.respostas[fora.id] = [{ qid: fora.id, correta: false, branco: false, confianca: 3, data: 99 }];
  `);
  assert.deepEqual(app.json("errosComCerteza()"), app.json("__ids"));
});

test("sem histórico, lista vazia; sessão limitada a 15", () => {
  const app = comHistoricos([]);
  assert.deepEqual(app.json("errosComCerteza()"), []);
  assert.equal(app.json("ERROS_CERTEZA_MAX_SESSAO"), 15);
});
