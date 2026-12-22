/*
 * Migração dos ids PMBA-DSOnnn / PCPE-DSOnnn para PMBA-nnn / PCPE-nnn
 * (21/12/2026, quando as siglas DSO saíram do banco). O histórico guardado
 * sob o id antigo — no aparelho e na nuvem — tem que aparecer sob o novo.
 */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { criarApp } = require("./harness.js");

test("qidAtual converte só os ids PMBA/PCPE com DSO", () => {
  const a = criarApp();
  assert.equal(a.rodar(`qidAtual("PMBA-DSO6402")`), "PMBA-6402");
  assert.equal(a.rodar(`qidAtual("PCPE-DSO60660")`), "PCPE-60660");
  assert.equal(a.rodar(`qidAtual("PCPE-60660")`), "PCPE-60660");
  assert.equal(a.rodar(`qidAtual("PT-1401")`), "PT-1401");
  assert.equal(a.rodar(`qidAtual("PCPE23A-53")`), "PCPE23A-53");
});

test("migrarQidsAntigos leva respostas e revisão para o id novo sem perder nada", () => {
  const a = criarApp();
  const r = JSON.parse(a.rodar(`JSON.stringify(migrarQidsAntigos({
    respostas: {
      "PMBA-DSO6402": [{ qid: "PMBA-DSO6402", resposta: "A", correta: true, data: 1 }],
      "PMBA-6402": [{ qid: "PMBA-6402", resposta: "B", correta: false, data: 2 }],
      "PCPE-DSO60660": [{ qid: "PCPE-DSO60660", resposta: "C", correta: true, data: 3 }],
      "PT-1": [{ qid: "PT-1", resposta: "C", correta: true, data: 4 }]
    },
    srs: {
      "PMBA-DSO6402": { nivel: 2, proxima: 10 },
      "PMBA-6402": { nivel: 3, proxima: 20 },
      "PCPE-DSO60660": { nivel: 1, proxima: 30 }
    }
  }))`));
  assert.deepEqual(Object.keys(r.respostas).sort(), ["PCPE-60660", "PMBA-6402", "PT-1"]);
  assert.deepEqual(r.respostas["PMBA-6402"].map(x => x.data), [1, 2]);
  assert.ok(r.respostas["PMBA-6402"].every(x => x.qid === "PMBA-6402"));
  assert.equal(r.respostas["PCPE-60660"][0].qid, "PCPE-60660");
  assert.equal(r.srs["PMBA-6402"].nivel, 3, "vale a revisão do id novo");
  assert.equal(r.srs["PCPE-60660"].nivel, 1);
  assert.equal(Object.keys(r.srs).length, 2);
});

test("estado salvo no aparelho com id antigo é migrado ao abrir o app", () => {
  const a = criarApp();
  a.ctx.localStorage.setItem("questlab-v1", JSON.stringify({
    respostas: { "PMBA-DSO6402": [{ qid: "PMBA-DSO6402", resposta: "A", correta: true, data: 5 }] },
    srs: { "PMBA-DSO6402": { nivel: 1, proxima: 9 } }, sessoes: [], config: {},
  }));
  const r = JSON.parse(a.rodar(`JSON.stringify(loadLocalState())`));
  assert.deepEqual(Object.keys(r.respostas), ["PMBA-6402"]);
  assert.deepEqual(Object.keys(r.srs), ["PMBA-6402"]);
});
