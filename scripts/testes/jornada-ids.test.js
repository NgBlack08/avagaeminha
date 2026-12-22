/* Fase de campanha salva antes da renomeação dos ids (PMBA-DSOn → PMBA-n). */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { criarApp } = require("./harness");

test("rodada salva com ids antigos é convertida e continua válida", () => {
  const app = criarApp();
  const r = app.rodar(`
    const id = QUESTOES.find(q => /^PMBA-\\d+$/.test(q.id)).id, antigo = id.replace("PMBA-", "PMBA-DSO");
    localStorage.setItem(chaveJornada(), JSON.stringify({ vistos: { [antigo]: Date.now() },
      run: { faseId: "x", teste: [antigo], briefing: [antigo], usados: [antigo], respostas: [{ qid: antigo }] } }));
    const e = lerJornada();
    ({ id, teste: e.run.teste[0], resp: e.run.respostas[0].qid, visto: Object.keys(e.vistos)[0],
       valida: rodadaValida(e.run), invalida: rodadaValida({ teste: ["PMBA-0"] }) })`);
  assert.equal(r.teste, r.id);
  assert.equal(r.resp, r.id);
  assert.equal(r.visto, r.id);
  assert.equal(r.valida, true);
  assert.equal(r.invalida, false);
});
