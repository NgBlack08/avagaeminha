const { test } = require("node:test");
const assert = require("node:assert/strict");
const { criarApp } = require("./harness");

/* resp(questao, dias atrás, extras): grava uma resposta. `furto` são questões de
   um mesmo assunto da trilha, com fartura de inéditas. */
function app() {
  const a = criarApp();
  a.rodar(`APP_STATE.config.concursoFoco = "PCPE"; APP_STATE.config.cargoFoco = "Agente"; APP_STATE.config.plano = "completo";
    const agora = Date.now(), DIA = 864e5, grupos = new Map();
    for (const q of questoesDoEscopo()) { const k = chaveAssunto(q); if (!grupos.has(k)) grupos.set(k, []); grupos.get(k).push(q); }
    const [furto, outro, terceiro] = [...grupos.values()].sort((x, y) => y.length - x.length);
    const resp = (q, dias, extra = {}) => { (APP_STATE.respostas[q.id] ||= []).push({ qid: q.id, correta: true, branco: false, confianca: 3, tempoMs: 20000, data: agora - dias * DIA, ...extra }); };`);
  return a;
}

/* Soma dos dois formatos: [acertos, respostas] depois do intervalo. */
const total = a => a.json("(() => { const f = medirRetencao().formatos; return [0, 1].map(i => f.ME.depois[i] + f.CE.depois[i]); })()");

test("retenção conta inédita de assunto sem questão nova há 21 dias ou mais", () => {
  const a = app();
  a.rodar(`for (let i = 0; i < 3; i++) resp(furto[i], 40);
    resp(furto[3], 10); resp(furto[4], 10, { correta: false });   /* 30 dias depois: contam */
    resp(furto[5], 10);                                            /* terceira do dia: não */
    resp(furto[0], 10);                                            /* repetida: não */
    resp(furto[6], 5);                                             /* 5 dias depois: não */`);
  assert.deepEqual(total(a), [1, 2]);
});

test("o limite de 21 dias entra; 20, não", () => {
  for (const [dias, n] of [[20, 0], [21, 1], [60, 1]]) {
    const a = app();
    a.rodar(`for (let i = 0; i < 3; i++) resp(furto[i], ${dias + 1}); resp(furto[3], 1);`);
    assert.equal(total(a)[1], n, `${dias} dias`);
  }
});

test("quem revisa em dia também é medido, separado de quem deixou o assunto parado", () => {
  const a = app();
  a.rodar(`for (let i = 0; i < 3; i++) { resp(furto[i], 40); resp(furto[i], 28); resp(furto[i], 16); resp(outro[i], 40); }
    resp(furto[3], 5); resp(outro[3], 5, { correta: false });`);
  assert.deepEqual(a.json("[medirRetencao().revisto, medirRetencao().parado]"), [[1, 1], [0, 1]]);
});

test("inédita respondida em outra trilha também reinicia a contagem", () => {
  const a = app();
  a.rodar(`for (let i = 0; i < 3; i++) resp(furto[i], 40);
    const fora = { ...furto[0], id: "FORA-1" }; QUESTOES_POR_ID.set("FORA-1", fora); resp(fora, 15); resp(furto[3], 5);`);
  assert.equal(total(a)[1], 0);
});

test("menos de três respostas não é assunto estudado; clique de menos de 3 s não conta; branco é erro", () => {
  const a = app();
  a.rodar(`resp(furto[0], 40); resp(furto[1], 40); resp(furto[2], 10);
    for (let i = 0; i < 3; i++) { resp(outro[i], 40); resp(terceiro[i], 40); }
    resp(outro[3], 10, { tempoMs: 900 }); resp(terceiro[3], 10, { correta: false, branco: true });`);
  assert.deepEqual(total(a), [0, 1]);
});

test("o ponto de partida é o acerto nas inéditas do mesmo assunto e formato antes do intervalo", () => {
  const a = app();
  a.rodar(`const me = furto.filter(q => formatoDaQuestao(q) === "ME"), so = [...grupos.values()].find(g => g !== furto);
    resp(me[0], 50); resp(me[1], 50, { correta: false }); resp(me[2], 50, { correta: false }); resp(me[3], 50);
    resp(so[0], 50);                                               /* assunto sem medida: fora */
    resp(me[4], 20); resp(me[5], 1);`);
  assert.deepEqual(a.json("medirRetencao().formatos.ME"), { depois: [1, 1], antes: [2, 4] });
});

test("questão do pré-teste não é inédita: nem mede, nem entra no teste", () => {
  const a = app();
  a.rodar(`for (let i = 0; i < 3; i++) resp(furto[i], 40);
    for (const q of furto.slice(3)) gravarEstudo("diagnosticos", q.id, { data: agora - 60 * DIA, correta: true });`);
  assert.equal(a.get("medirRetencao().prontos.length"), 0);
  a.rodar("resp(furto[3], 1)");
  assert.equal(total(a)[1], 0);
});

test("o teste traz até duas inéditas por assunto, e todas contam", () => {
  const a = app();
  a.rodar(`for (let i = 0; i < 3; i++) { resp(furto[i], 30); resp(outro[i], 80); resp(terceiro[i], 3); }
    const fila = montarTesteRetencao(10);`);
  assert.equal(a.get("fila.length"), 4);
  assert.ok(a.get("fila.every(q => !APP_STATE.respostas[q.id] && chaveAssunto(q) !== chaveAssunto(terceiro[0]))"));
  a.rodar("fila.forEach(q => resp(q, 0))");
  assert.deepEqual(total(a), [4, 4]);
  assert.equal(a.get("medirRetencao().prontos.length"), 0);
});

test("erro repetido: só conta a volta em outro dia, e acertar no mesmo dia não apaga o erro", () => {
  const a = app();
  a.rodar(`const E = { correta: false }, B = { correta: false, branco: true };
    resp(furto[0], 10, E); resp(furto[0], 5, E);                          /* repetiu */
    resp(furto[1], 10, B); resp(furto[1], 5);                             /* recuperou */
    resp(furto[2], 10, E); resp(furto[2], 9.999, E);                      /* mesmo dia (salvo virada) */
    resp(furto[3], 40, E); resp(furto[3], 35, E);                         /* período anterior */
    resp(furto[4], 10, E); APP_STATE.respostas[furto[4].id].push({ ...APP_STATE.respostas[furto[4].id][0], correta: true }); resp(furto[4], 4, E);`);
  a.rodar(`APP_STATE.respostas[furto[2].id][1].data = APP_STATE.respostas[furto[2].id][0].data;`);
  const r = a.json("medirReincidencia()");
  assert.deepEqual(r.atual, [2, 3]);
  assert.deepEqual(r.anterior, [1, 1]);
  assert.deepEqual(r.teimosas.map(t => t.q.id).sort(), a.json("[furto[0].id, furto[3].id, furto[4].id]").sort());
});

test("dúvida: só acertos em inéditas com confiança marcada", () => {
  const a = app();
  a.rodar(`resp(furto[0], 5, { confianca: 1 }); resp(furto[1], 5, { confianca: 2 }); resp(furto[2], 5); resp(furto[3], 5, { confianca: null });
    resp(furto[4], 5, { confianca: 1, correta: false }); resp(furto[2], 2, { confianca: 1 }); resp(furto[5], 40, { confianca: 2 });`);
  assert.deepEqual(a.json("medirDuvidas()"), { atual: [2, 3], anterior: [1, 1], chutes: 1, semMarca: 1 });
});

test("a meta vale só para o formato da prova, e a tela não dá veredito de tendência", () => {
  const a = app();
  assert.ok(a.get(`medidasHtml({ dias: 28, disciplina: "", periodo: "x" })`).includes("Ainda sem medida"));
  const cartao = (me, ce = [0, 0]) => a.get(`cartaoRetencao({ formatos: { ME: { depois: ${JSON.stringify(me)}, antes: [6, 10] }, CE: { depois: ${JSON.stringify(ce)}, antes: [0, 0] } }, revisto: [0,0], parado: [0,0], prontos: [] })`);
  assert.ok(cartao([15, 19]).includes("Falta 1 resposta em A–E"));
  assert.ok(!cartao([15, 19]).includes("79%"));
  assert.ok(cartao([16, 20]).includes("Por enquanto, na meta"));
  assert.ok(cartao([15, 20]).includes("Por enquanto, abaixo da meta"));
  assert.ok(cartao([40, 50]).includes("Na meta de 80%"));
  assert.ok(cartao([0, 0], [30, 30]).includes("Ainda sem medida"));
  assert.ok(cartao([15, 20]).includes("6 de 10 (60%)"));
  assert.equal(a.get("periodoAnteriorHtml([5, 14], 28)"), "");
  assert.ok(!/melhor(ou)\b|piorou/.test(a.get("periodoAnteriorHtml([5, 15], 28)")));
});

test("Refazer: o botão promete só o que a fila entrega, e não descarta simulado à toa", async () => {
  const a = app();
  a.rodar(`var SIM = null, currentView = "", desempFiltro = { disciplina: "" }, avisos = 0, trocas = 0, mostrarAlerta = async () => { avisos++; },
    podeTrocarSimulado = async () => { trocas++; return true; }, navigate = async v => { currentView = v; }, renderQuestaoSimulado = () => {};
    for (let i = 0; i < 3; i++) { resp(furto[i], 5, { correta: false }); resp(furto[i], 0, { correta: false }); }`);
  const cartao = () => a.get(`cartaoReincidencia(medirReincidencia(), 28, "x")`);
  assert.ok(!cartao().includes("<button") && cartao().includes("Volte amanhã"));
  await a.rodar("iniciarTeimosas()");
  assert.deepEqual(a.json("[avisos, trocas, SIM]"), [1, 0, null]);
  a.rodar(`resp(outro[0], 9, { correta: false }); resp(outro[0], 4, { correta: false });`);
  assert.ok(cartao().includes("Refazer 1 questão"));
  await a.rodar("iniciarTeimosas()");
  assert.deepEqual(a.json("SIM.questoes.map(q => q.id)"), a.json("[outro[0].id]"));
});
