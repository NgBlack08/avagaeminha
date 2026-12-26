/*
 * Unificação de assuntos (scripts/assuntos.json, 26/12/2026): um tema, um nome,
 * sem mudar o que está dentro ou fora do edital nem perder fase vencida.
 */

const { test } = require("node:test");
const assert = require("node:assert/strict");
const { carregarDados, sincronizarManifesto } = require("../fontes.js");
const { criarApp } = require("./harness.js");
const mapa = require("../assuntos.json");

const dados = carregarDados(sincronizarManifesto({ gravar: false }));
const QUESTOES = Array.from(dados.QUESTOES);

test("nenhuma questão fica com nome antigo de assunto", () => {
  const ruins = QUESTOES.filter(q => !mapa.questoes[q.id] && (mapa.assuntos[q.disciplina] || {})[q.assunto]).map(q => q.id);
  assert.deepEqual(ruins, []);
});

test("a tabela não encadeia nem mistura assunto de dentro com o de fora do edital", () => {
  const fora = dados.EDITAIS.PCPE.assuntosForaDoEdital;
  for (const d in mapa.assuntos) {
    const novos = new Set(Object.values(mapa.assuntos[d]));
    for (const antigo in mapa.assuntos[d]) assert.ok(!novos.has(antigo), `${d}: ${antigo} é nome novo e antigo`);
    for (const a of fora[d] || []) assert.ok(!novos.has(a) && !mapa.assuntos[d][a], `${d}: ${a} está fora do edital`);
  }
});

test("não sobra par que só difere por maiúscula, acento ou prefixo", () => {
  const vistos = new Map(), ruins = [];
  for (const d of Object.keys(mapa.assuntos)) for (const a of new Set(QUESTOES.filter(q => q.disciplina === d).map(q => q.assunto))) {
    const k = d + "|" + a.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/^[^—]+— /, "");
    if (vistos.has(k)) ruins.push(a + " / " + vistos.get(k));
    vistos.set(k, a);
  }
  assert.deepEqual(ruins, []);
});

/* Grava uma campanha da versão anterior (sem assuntosV) e lê pela porta de entrada. */
const migrar = (app, vencidos) => {
  app.localStorage.setItem(app.rodar("chaveJornada()"), JSON.stringify({ fases: {}, vencidos, vistos: {}, stats: {}, medalhas: {}, run: null }));
  app.rodar("gravarJornada(lerJornada())");
  return app.json("lerJornada()");
};
const K = (app, d, a) => app.rodar(`slugDisciplina(${JSON.stringify(d)}) + ":" + normalizarAssunto(${JSON.stringify(a)})`);

test("campanha: quem venceu tudo em uma trilha continua com tudo vencido", () => {
  const app = criarApp();
  for (const ed of app.json("Object.keys(EDITAIS)")) {
    const { antigas, novas } = app.json(`(() => {
      const c = (q, a) => slugDisciplina(q.disciplina) + ":" + normalizarAssunto(a);
      const qs = QUESTOES.filter(q => questaoNaTrilha(q, EDITAIS[${JSON.stringify(ed)}]) && !questaoReservada(q));
      return { antigas: [...new Set(qs.map(q => c(q, assuntoAntigo(q))))], novas: [...new Set(qs.map(q => c(q, q.assunto)))] };
    })()`);
    const est = migrar(app, Object.fromEntries(antigas.map(k => [k, 2])));
    assert.deepEqual(novas.filter(k => est.vencidos[k] !== 2), [], `${ed}: fase vencida se perdeu`);
    assert.equal(Object.keys(est.vencidosAntigos).length, antigas.length);
  }
});

test("campanha: vencer um pedaço pequeno não vence o assunto unido", () => {
  const app = criarApp();
  const d = "Língua Portuguesa";
  const est = migrar(app, { [K(app, d, "Concordância verbal e nominal")]: 3, [K(app, d, "Predicativo")]: 3, "outra:coisa": 1 });
  assert.equal(est.vencidos[K(app, d, "Concordância verbal e nominal")], undefined);
  assert.equal(est.vencidos[K(app, d, "Termos da oração")], undefined);
  assert.equal(est.vencidos["outra:coisa"], 1, "o que não mudou de nome não é tocado");
  assert.equal(est.assuntosV, 1);
});

test("medalha de retenção conquistada com o nome antigo não some", () => {
  const app = criarApp();
  const n = app.json(`(() => {
    const dia = 864e5, t0 = Date.UTC(2026, 10, 1);
    const de = a => QUESTOES.filter(q => q.disciplina === "Língua Portuguesa" && assuntoAntigo(q) === a && !questaoReservada(q));
    const [nom, ver] = [de("Concordância nominal"), de("Concordância verbal")];
    const r = (q, d, ok) => { APP_STATE.respostas[q.id] = [{ correta: ok, branco: false, data: t0 + d * dia }]; };
    APP_STATE.config.plano = "completo"; APP_STATE.config.concursoFoco = "";
    nom.slice(0, 10).forEach(q => r(q, 0, true));
    ver.slice(0, 5).forEach((q, i) => r(q, 8, i > 2));
    nom.slice(10, 15).forEach(q => r(q, 10, true));
    return [nom.length, ver.length, medalhasRetencao({ agora: t0 + 20 * dia }).conquistadas.map(m => m.assunto)];
  })()`);
  assert.ok(n[0] >= 15 && n[1] >= 5, JSON.stringify(n));
  assert.deepEqual(n[2], ["Concordância nominal"]);
});
