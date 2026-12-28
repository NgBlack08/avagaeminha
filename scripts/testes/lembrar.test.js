const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { criarApp } = require("./harness");
const APP = fs.readFileSync(path.join(__dirname, "..", "..", "js", "app.js"), "utf8").replace(/\r\n/g, "\n");
const CARTAO = APP.slice(APP.indexOf("function questaoCardHtml("), APP.indexOf("\n}\n", APP.indexOf("function questaoCardHtml(")) + 3);

/* Cartão mínimo: só o que mostrarOpcoes() toca. */
function app() {
  const a = criarApp();
  a.rodar(`var SIM = { modo: "revisao" }, guiada = { inicio: 1 }, lerGuiada = () => ({ ativa: guiada }), qUI = {}, classes = new Set(), focou = false, removido = false;
    APP_STATE.config.concursoFoco = "PCPE"; APP_STATE.config.cargoFoco = "Agente"; APP_STATE.config.plano = "completo";
    $ = sel => sel.startsWith("#qc-") ? { classList: { remove: c => classes.delete(c) }, querySelector: () => ({ focus: () => { focou = true; } }) }
      : { remove: () => { removido = true; } };
    const penal = questoesDoEscopo().filter(q => q.disciplina === "Direito Penal" && !q.textoApoio);
    const me = penal.find(q => formatoDaQuestao(q) === "ME" && !RE_COMANDO_GENERICO.test(q.enunciado)), ce = penal.find(q => formatoDaQuestao(q) === "CE");
    const generica = penal.find(q => formatoDaQuestao(q) === "ME" && q.enunciado.length < 100 && RE_COMANDO_GENERICO.test(q.enunciado));
    const ceTexto = questoesDoEscopo().find(q => q.textoApoio && formatoDaQuestao(q) === "CE" && q.disciplina !== "Língua Portuguesa");
    const interpretacao = questoesDoEscopo().find(q => q.disciplina === "Língua Portuguesa" && q.textoApoio);
    const vista = q => { APP_STATE.respostas[q.id] = [{ qid: q.id, correta: true, data: 1 }]; };`);
  return a;
}

test("só pede a regra em questão já respondida, no Simulado e na sessão guiada", () => {
  const a = app();
  assert.equal(a.get(`pedeLembranca(me, "simulado")`), false);
  a.rodar("vista(me)");
  assert.equal(a.get(`pedeLembranca(me, "simulado")`), true);
  assert.equal(a.get(`pedeLembranca(me, "guiada")`), true);
  for (const modo of ["banco", "reteste", "dia", "jornada"]) assert.equal(a.get(`pedeLembranca(me, "${modo}")`), false, modo);
  for (const modo of ["diagnostico", "adaptativo", "intercalado"]) {
    a.rodar(`SIM = { modo: "${modo}" }`);
    assert.equal(a.get(`pedeLembranca(me, "simulado")`), false, modo);
  }
  for (const sim of [`{ modo: "erradas" }`, "{}"]) {   /* {} = fila do plano do dia */
    a.rodar(`SIM = ${sim}`);
    assert.equal(a.get(`pedeLembranca(me, "simulado")`), true, sim);
  }
  a.rodar("SIM = null");
  assert.equal(a.get(`pedeLembranca(me, "guiada")`), true);
});

test("ficam de fora interpretação, C/E com texto-base e enunciado que depende das alternativas", () => {
  const a = app();
  for (const q of ["interpretacao", "ceTexto", "generica"]) {
    a.rodar(`vista(${q})`);
    assert.equal(a.get(`pedeLembranca(${q}, "simulado")`), false, q);
  }
  a.rodar("vista(ce)");
  assert.equal(a.get(`pedeLembranca(ce, "simulado")`), true);
  assert.ok(a.get("lembrarHtml(ce)").includes("Antes de julgar"));
});

test("o cartão guarda a lembrança na mesma sessão e não a leva para outra nem para o Banco", () => {
  const a = app();
  a.rodar(`vista(me); var statsQuestao = () => ({ tentativas: 0 }), destaqueDaQuestao = () => null, marcarTrechoEstrategia = () => "", etiquetaAbrangencia = () => "",
    foraDoEditalTagHtml = () => "", vigenciaTagHtml = () => "", textoBaseHtml = () => "", ligarRefsTexto = (q, h) => h, alternativasHtml = () => "", tokenBranco = () => "X";
    ` + CARTAO + `
    var pede = modo => /q-card[^"]* lembrando/.test(questaoCardHtml(me, { modo }));`);
  assert.equal(a.get(`pede("simulado")`), true);
  a.rodar(`anotarLembranca(me.id, "minha regra")`);
  assert.ok(a.get(`questaoCardHtml(me, { modo: "simulado" })`).includes("minha regra"));
  a.rodar("mostrarOpcoes(me.id)");
  assert.equal(a.get(`pede("simulado")`), false);              /* voltou: não pede de novo */
  assert.equal(a.get("qUI[me.id].lembranca"), "minha regra");
  a.get(`pede("banco")`);
  assert.equal(a.get("compararLembrancaHtml(me.id)"), "");
  a.rodar(`pede("simulado"); anotarLembranca(me.id, "velha"); mostrarOpcoes(me.id); SIM = { modo: "revisao" };`);
  assert.equal(a.get(`pede("simulado")`), true);
  assert.equal(a.get("qUI[me.id].lembranca"), "");
});

test("o pedido não mostra a explicação antiga e escapa o texto", () => {
  const a = app();
  a.rodar(`gravarEstudo("notas", me.id, { texto: "EXPLICACAO-ANTIGA", data: 1 });`);
  const html = a.get(`lembrarHtml(me, "<b>oi")`);
  assert.ok(!html.includes("EXPLICACAO-ANTIGA"));
  assert.ok(html.includes("&lt;b&gt;oi"));
});

test("o tempo de escrita não conta; o de pensar conta, mesmo com pausa no meio", () => {
  const a = app();
  const r = a.json(`(() => { const D = Date; let t = 1e12; Date = class extends D { static now() { return t; } };
    qUI[me.id] = { inicio: t }; t += 5000; anotarLembranca(me.id, "a");
    t += 20000; anotarLembranca(me.id, "ab");              /* seguir escrevendo não reinicia */
    t += 60000; qUI[me.id].inicio += 60000;                /* pausa de foco */
    mostrarOpcoes(me.id); const comEscrita = t - qUI[me.id].inicio;
    qUI[me.id] = { inicio: t }; t += 7000; mostrarOpcoes(me.id); const semEscrita = t - qUI[me.id].inicio;
    Date = D; return { comEscrita, semEscrita, focou, removido, lembrou: qUI[me.id].lembrou }; })()`);
  assert.deepEqual(r, { comEscrita: 5000, semEscrita: 7000, focou: true, removido: true, lembrou: true });
});

test("a comparação traz a lembrança e a explicação antiga, só para quem passou pelo pedido", () => {
  const a = app();
  a.rodar(`qUI[me.id] = { lembrou: false, lembranca: "x" };`);
  assert.equal(a.get("compararLembrancaHtml(me.id)"), "");
  a.rodar(`qUI[me.id] = { lembrou: true, lembranca: "  " };`);
  assert.equal(a.get("compararLembrancaHtml(me.id)"), "");
  a.rodar(`qUI[me.id].lembranca = "agora <i>"; gravarEstudo("notas", me.id, { texto: "antes", data: Date.UTC(2026, 11, 10, 15) });`);
  const html = a.get("compararLembrancaHtml(me.id)");
  assert.ok(html.includes("agora &lt;i&gt;") && html.includes("antes") && html.includes("10/12/2026"));
});

test("dispensar vale até o fim do dia, só para a conta, mesmo sem localStorage", () => {
  const a = app();
  a.rodar(`vista(me); qUI[me.id] = { inicio: 0 }; dispensarLembrar(me.id);`);
  assert.equal(a.get(`pedeLembranca(me, "simulado")`), false);
  a.rodar("localStorage.clear?.(); localStorage.removeItem(chaveSemLembrar());");
  assert.equal(a.get(`pedeLembranca(me, "simulado")`), false, "sem localStorage, vale a memória");
  assert.equal(a.get(`(() => { const D = Date; Date = class extends D { constructor(...x) { x.length ? super(...x) : super(D.now() + 864e5); } };
    const r = pedeLembranca(me, "simulado"); Date = D; return r; })()`), true);
  a.logar("outra");
  a.rodar("vista(me)");
  assert.equal(a.get(`pedeLembranca(me, "simulado")`), true, "outra conta");
});
