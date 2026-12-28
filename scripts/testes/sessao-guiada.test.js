const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { criarApp } = require("./harness");
const RAIZ = path.resolve(__dirname, "..", "..");
const FONTE = fs.readFileSync(path.join(RAIZ, "js/sessao-guiada.js"), "utf8");

function app({ cargo = "Agente" } = {}) {
  const a = criarApp();
  a.rodar(`var currentView = "guiada", clearInterval = () => {}; document.addEventListener ||= () => {};` + FONTE);
  a.rodar(`APP_STATE.config.concursoFoco="PCPE"; APP_STATE.config.cargoFoco="${cargo}"; APP_STATE.config.plano="completo";
    function responderTeste(q, certa, confianca, data = Date.now()) {
      (APP_STATE.respostas[q.id] ||= []).push({ qid:q.id, correta:certa, branco:false, confianca, tempoMs:9000, data });
    }
    function comecar() { const t = sugerirTemasGuiada()[0]; return criarGuiada(t.disciplina, t.assunto); }`);
  return a;
}

test("sugere até três assuntos, um por disciplina, com inéditas suficientes", () => {
  const a = app();
  const t = a.json("sugerirTemasGuiada()");
  assert.equal(t.length, 3);
  assert.equal(new Set(t.map(x => x.disciplina)).size, 3);
  assert.ok(t.every(x => x.ineditas >= 5));
});

test("Agente e Escrivão recebem só questões do próprio cargo", () => {
  for (const cargo of ["Agente", "Escrivão"]) {
    const a = app({ cargo });
    assert.ok(a.get(`ineditasGuiada().length`) > 500);
    assert.ok(a.get(`ineditasGuiada().every(q => q.cargo.includes("${cargo}") && noEscopo(q))`), cargo);
  }
});

test("assunto novo sai em bloco, no formato da prova, inédito e do mais fácil ao mais difícil", () => {
  const a = app();
  const r = a.json(`(() => { const s = comecar(); const qs = s.listas.ineditas.map(id => QUESTOES_POR_ID.get(id));
    return { s: [s.disciplina, s.assunto], qs: qs.map(q => ({ id:q.id, t:[q.disciplina,q.assunto], f:formatoDaQuestao(q), d:q.dificuldade })),
      pares: qs.some((q,i) => temParEm(q, qs.slice(0,i))) }; })()`);
  assert.ok(r.qs.length >= 3 && r.qs.length <= 10);
  assert.equal(new Set(r.qs.map(q => q.id)).size, r.qs.length);
  assert.ok(r.qs.every(q => q.f === "ME" && q.t.join() === r.s.join()));
  assert.ok(r.qs.every((q, i) => !i || q.d >= r.qs[i - 1].d));
  assert.equal(r.pares, false);
});

test("assunto já praticado entra intercalado com outros praticados", () => {
  const a = app();
  const r = a.json(`(() => {
    const gs = agruparItens(ineditasGuiada(), temaDe).filter(g => g.length >= 20).slice(0,3);
    for (const g of gs) g.slice(0,3).forEach(q => responderTeste(q, true, 3));
    const chave = temaDe(gs[0][0]);
    const qs = montarIneditasGuiada(gs[0][0].disciplina, gs[0][0].assunto).map(id => QUESTOES_POR_ID.get(id));
    return { n: qs.length, doTema: qs.filter(q => temaDe(q) === chave).length, novas: qs.every(q => !APP_STATE.respostas[q.id]) };
  })()`);
  assert.equal(r.n, 10);
  assert.equal(r.doTema, 6);
  assert.ok(r.novas);
});

test("questão do pré-teste não conta como inédita", () => {
  const a = app();
  assert.equal(a.get(`(() => { const q = ineditasGuiada()[0];
    gravarEstudo("diagnosticos", q.id, { data: Date.now(), correta: true });
    return ineditasGuiada().some(x => x.id === q.id); })()`), false);
});

test("percorre as quatro etapas e guarda a regra para a próxima sessão", () => {
  const a = app();
  a.rodar(`const s = comecar(); const passos = [];
    const marca = () => passos.push(s.etapa + ":" + s.passo + ":" + (listaAtualGuiada(s) || ""));
    marca();
    avancarGuiada(s); marca();                       /* sem revisão vencida: pula para a leitura */
    avancarGuiada(s); marca();
    let q, i = 0;
    while ((q = questaoAtualGuiada(s))) { const ok = i++ > 0; responderTeste(q, ok, 3);
      registrarNaGuiada(s, "ineditas", { qid:q.id, correta:ok, branco:false, confianca:3 }); }
    avancarGuiada(s); marca();
    s.regra = "O prazo conta do fato.";
    avancarGuiada(s); marca();`);
  assert.deepEqual(a.json("passos"), ["0:texto:", "1:texto:", "2:questoes:ineditas", "3:texto:", "3:questoes:casos"]);
  const caso = a.json(`(() => { const e = QUESTOES_POR_ID.get(s.listas.ineditas[0]), c = QUESTOES_POR_ID.get(s.listas.casos[0]);
    return { n: s.listas.casos.length, mesmo: temaDe(e) === temaDe(c), nova: !APP_STATE.respostas[c.id], repetida: s.listas.ineditas.includes(c.id) }; })()`);
  assert.deepEqual(caso, { n: 1, mesmo: true, nova: true, repetida: false });
  a.rodar(`const c = questaoAtualGuiada(s); responderTeste(c, true, 3);
    registrarNaGuiada(s, "casos", { qid:c.id, correta:true, branco:false, confianca:3 });`);
  assert.equal(a.get("avancarGuiada(s)"), false);
  a.rodar("encerrarGuiada(true); guiadaMem = null;");
  assert.equal(a.get("lerGuiada().ativa"), null);
  assert.equal(a.get("ultimaGuiada().regra"), "O prazo conta do fato.");
  assert.equal(a.get("ultimaGuiada().casos.acertos"), 1);
});

test("revisões vencidas entram na etapa 1, no máximo três", () => {
  const a = app();
  const r = a.json(`(() => { const qs = ineditasGuiada().slice(0,8);
    for (const q of qs) { responderTeste(q, true, 3, Date.now()-30*864e5); APP_STATE.srs[q.id] = { nivel:1, proxima:Date.now()-1000 }; }
    const s = comecar(); avancarGuiada(s);
    return { n: s.listas.revisoes.length, lista: listaAtualGuiada(s), dentro: s.listas.revisoes.every(id => qs.some(q => q.id === id)) }; })()`);
  assert.deepEqual(r, { n: 3, lista: "revisoes", dentro: true });
});

test("a sessão sobrevive à recarga e fica separada por conta e por trilha", () => {
  const a = app();
  a.rodar(`const s = comecar(); s.etapa = 2; s.passo = "questoes"; const q = questaoAtualGuiada(s);
    registrarNaGuiada(s, "ineditas", { qid:q.id, correta:true, branco:false }); guiadaMem = null;`);
  assert.equal(a.get("lerGuiada().ativa.idx.ineditas"), 1);
  assert.equal(a.get("lerGuiada().ativa.trilha === trilhaGuiada()"), true);
  a.rodar(`APP_STATE.config.cargoFoco = "Escrivão"`);
  assert.equal(a.get("lerGuiada().ativa.trilha === trilhaGuiada()"), false);
  a.logar();
  assert.equal(a.get("lerGuiada().ativa"), null);
});

test("estado corrompido no aparelho não derruba a tela", () => {
  const a = app();
  for (const lixo of ["{", '{"ativa":{"etapa":9}}', '{"ativa":{"etapa":2},"historico":5}', "null"]) {
    a.rodar(`localStorage.setItem(chaveGuiada(), ${JSON.stringify(lixo)}); guiadaMem = null;`);
    assert.equal(a.get("lerGuiada().ativa"), null);
    assert.equal(a.get("lerGuiada().historico.length"), 0);
  }
});

test("inédita respondida em outra tela é pulada, não repetida", () => {
  const a = app();
  assert.ok(a.get(`(() => { const s = comecar(); s.etapa = 2; s.passo = "questoes";
    const q1 = questaoAtualGuiada(s); responderTeste(q1, false, 3);
    const q2 = questaoAtualGuiada(s); return q2 && q2.id !== q1.id && s.idx.ineditas === 1; })()`));
});

test("o relógio para fora da tela, segue na leitura e ignora aparelho suspenso", () => {
  const a = app();
  const t = a.json(`(() => { const s = comecar(); const z = 1e12; const out = [];
    guiadaTique = z; contarTempoGuiada(z+60000); out.push(s.tempo[0]);
    currentView = "banco"; contarTempoGuiada(z+120000); out.push(s.tempo[0]);
    s.etapa = 1; contarTempoGuiada(z+180000); out.push(s.tempo[1]);
    contarTempoGuiada(z+180000+3*36e5); out.push(s.tempo[1]); return out; })()`);
  assert.deepEqual(t, [60000, 60000, 60000, 60000]);
});

test("encerrar antes de praticar não cria histórico; a disciplina da última sessão perde a vez", () => {
  const a = app();
  assert.equal(a.get("(comecar(), encerrarGuiada(false))"), null);
  assert.equal(a.get("lerGuiada().historico.length"), 0);
  a.rodar(`const antes = sugerirTemasGuiada()[0];
    lerGuiada().historico.push({ trilha: trilhaGuiada(), disciplina: antes.disciplina, assunto: antes.assunto, data: 1 });`);
  assert.notEqual(a.get("sugerirTemasGuiada()[0].disciplina"), a.get("antes.disciplina"));
});

test("a página carrega o módulo depois de estudo.js e antes de app.js", () => {
  const html = fs.readFileSync(path.join(RAIZ, "index.html"), "utf8");
  const pos = n => html.indexOf(`src="js/${n}.js?v=`);
  assert.ok(pos("estudo") > 0 && pos("estudo") < pos("sessao-guiada") && pos("sessao-guiada") < pos("app"));
});

test("duas abas: a sessão encerrada não volta e o histórico não se perde", () => {
  const a = app();
  const r = a.json(`(() => { const s = comecar(); s.etapa = 3; s.regra = "Regra escrita.";
    const antiga = JSON.stringify(guiadaMem);
    encerrarGuiada(true);
    guiadaMem = JSON.parse(antiga); gravarGuiada();      /* aba parada regrava */
    guiadaMem = null; const g = lerGuiada();
    return { ativa: g.ativa, n: g.historico.length, regra: g.historico[0].regra }; })()`);
  assert.deepEqual(r, { ativa: null, n: 1, regra: "Regra escrita." });
});

test("duas abas: o andamento da outra aba entra no mesmo objeto da tela", () => {
  const a = app();
  assert.deepEqual(a.json(`(() => { currentView = "banco"; const s = comecar(); s.tempo[0] = 5000;
    const d = JSON.parse(localStorage.getItem(chaveGuiada())); d.ativa.etapa = 1; d.ativa.duvida = "x";
    localStorage.setItem(chaveGuiada(), JSON.stringify(d));
    sincronizarAbasGuiada({ key: chaveGuiada() });
    return [s === lerGuiada().ativa, s.etapa, s.duvida, s.tempo[0]]; })()`), [true, 1, "x", 5000]);
});

test("revisão feita em outra tela não volta como vencida", () => {
  const a = app();
  assert.ok(a.get(`(() => { const qs = ineditasGuiada().slice(0,6);
    for (const q of qs) { responderTeste(q, true, 3, Date.now()-30*864e5); APP_STATE.srs[q.id] = { nivel:1, proxima:Date.now()-1000 }; }
    const s = comecar(); avancarGuiada(s); const q = questaoAtualGuiada(s);
    responderTeste(q, true, 3); APP_STATE.srs[q.id].proxima = Date.now() + 5*864e5;
    const outra = questaoAtualGuiada(s); return outra && outra.id !== q.id; })()`));
});

test("o topo só mostra o assunto quando o bloco é de assunto único", () => {
  const a = app();
  const r = a.json(`(() => { const s = comecar(); s.etapa = 2; s.passo = "questoes"; const unico = subtituloGuiada(s);
    s.listas.ineditas.push(ineditasGuiada().find(q => temaDe(q) !== temaDe(s)).id); const misto = subtituloGuiada(s);
    return { unico: unico.includes(escapeHtml(s.assunto)), misto: misto.includes(escapeHtml(s.assunto)) }; })()`);
  assert.deepEqual(r, { unico: true, misto: false });
});

test("aparelho bloqueado na prática não conta como estudo", () => {
  const a = app();
  assert.equal(a.get(`(() => { const s = comecar(); s.etapa = 2; guiadaTique = 1e12;
    contarTempoGuiada(1e12 + 40*6e4); return s.tempo[2]; })()`), 0);
});

test("a prática deixa pelo menos um caso inédito, sem par, para a etapa 4", () => {
  const a = app();
  const r = a.json(`(() => { const sem = [];
    for (const g of agruparItens(ineditasGuiada(), temaDe).filter(g => g.length >= 5)) {
      const s = { disciplina: g[0].disciplina, assunto: g[0].assunto, listas: { revisoes: [], casos: [], ineditas: montarIneditasGuiada(g[0].disciplina, g[0].assunto) }, respostas: { ineditas: [] } };
      if (!s.listas.ineditas.length || !escolherCasosGuiada(s).length) sem.push(s.assunto);
    } return sem; })()`);
  assert.deepEqual(r, []);
});

test("sem assunto disponível o Dashboard não convida e a tela fala do plano", () => {
  const a = app();
  a.rodar(`APP_STATE.config.plano = "gratuito"; var tela = {}; MAIN = () => tela; topbar = () => "";`);
  assert.equal(a.get("guiadaDashboardHtml()"), "");
  a.rodar("telaInicioGuiada()");
  assert.match(a.get("tela.innerHTML"), /plano gratuito/);
});
