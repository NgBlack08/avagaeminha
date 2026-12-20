/*
 * Andaime adaptativo e intercalação condicional (SPEC-ADAPTATIVO, Fase 4).
 *
 * - nivelAndaime decide a densidade do comentário pós-resposta pelo rating
 *   Elo do subtópico.
 * - montarIntercalado({ evitarNovatos: true }) deixa de fora assuntos nunca
 *   treinados; sem a opção, o comportamento é o de antes (estudo.test.js).
 */

const { test } = require("node:test");
const assert = require("node:assert/strict");
const { criarApp } = require("./harness.js");

test("andaime: iniciante, intermediário e avançado pelos limiares recalibrados", () => {
  const a = criarApp();
  const nv = (sub, t) => a.chamar("nivelAndaime", sub, t);
  const ini = a.get("ANDAIME_RATING_INICIANTE"), ava = a.get("ANDAIME_RATING_AVANCADO");
  const certeza = { correta: true, branco: false, confianca: 3 };
  assert.equal(nv(undefined, certeza), "iniciante");                         /* sem histórico */
  assert.equal(nv({ rating: 1800, n: 4 }, certeza), "iniciante");            /* n < 5 */
  assert.equal(nv({ rating: ini - 1, n: 30 }, certeza), "iniciante");
  assert.equal(nv({ rating: ini, n: 30 }, certeza), "intermediario");
  assert.equal(nv({ rating: ava - 1, n: 30 }, certeza), "intermediario");
  assert.equal(nv({ rating: ava, n: 30 }, certeza), "avancado");
  /* Avançado exige acerto COM certeza nesta tentativa. */
  assert.equal(nv({ rating: 1800, n: 30 }, { correta: true, confianca: 2 }), "intermediario");
  assert.equal(nv({ rating: 1800, n: 30 }, { correta: false, confianca: 3 }), "intermediario");
  assert.equal(nv({ rating: 1800, n: 30 }, { correta: false, branco: true, confianca: 3 }), "intermediario");
});

test("andaime abre as estratégias só para o iniciante que errou, deixou em branco ou chutou", () => {
  const a = criarApp();
  const cfg = (sub, t) => a.chamar("configAndaime", sub, t);
  const novato = { rating: 1500, n: 2 };
  assert.equal(cfg(novato, { correta: false, confianca: 2 }).abrirEstrategias, true);
  assert.equal(cfg(novato, { correta: false, branco: true }).abrirEstrategias, true);
  assert.equal(cfg(novato, { correta: true, confianca: 1 }).abrirEstrategias, true);
  assert.equal(cfg(novato, { correta: true, confianca: 3 }).abrirEstrategias, false, "acerto firme: layout de sempre");
  const medio = { rating: 1500, n: 30 };
  assert.equal(cfg(medio, { correta: false, confianca: 2 }).abrirEstrategias, false);
  const forte = { rating: 1800, n: 30 };
  assert.deepEqual({ ...cfg(forte, { correta: true, confianca: 3 }) }, { nivel: "avancado", abrirEstrategias: false, compacto: true });
  assert.equal(cfg(forte, { correta: true, confianca: 2 }).compacto, false);
});

/* Marca 3 tentativas em cada um dos `k` primeiros assuntos da trilha. */
function comPratica(a, k) {
  return a.json(`(() => {
    const grupos = agruparItens(filtrarQuestoes({formato:formatoPadraoSimulado()}), q => q.disciplina + "\\n" + q.assunto)
      .filter(g => g.length >= 8);
    const praticados = grupos.slice(0, ${k});
    for (const g of praticados) {
      APP_STATE.respostas[g[0].id] = [1, 2, 3].map(d => ({ correta: d !== 2, branco: false, confianca: 2, data: d }));
    }
    return praticados.map(g => g[0].disciplina + " / " + g[0].assunto);
  })()`);
}

test("intercalado com evitarNovatos usa só assuntos já treinados", () => {
  const a = criarApp();
  a.rodar(`APP_STATE.config.concursoFoco="PCPE"; APP_STATE.config.plano="completo";`);
  const praticados = comPratica(a, 4);
  const fila = a.json(`montarIntercalado(16,{formato:formatoPadraoSimulado()},{evitarNovatos:true})
    .map(q => q.disciplina + " / " + q.assunto)`);
  assert.ok(fila.length >= 5);
  assert.ok(fila.every(t => praticados.includes(t)), `fora dos praticados: ${fila.find(t => !praticados.includes(t))}`);
});

test("evitarNovatos com menos de 3 assuntos treinados não esvazia a sessão", () => {
  const a = criarApp();
  a.rodar(`APP_STATE.config.concursoFoco="PCPE"; APP_STATE.config.plano="completo";`);
  comPratica(a, 1);
  const n = a.get(`montarIntercalado(20,{formato:formatoPadraoSimulado()},{evitarNovatos:true}).length`);
  assert.equal(n, 20);
});

test("sem a opção, montarIntercalado mantém o comportamento anterior", () => {
  const a = criarApp();
  a.rodar(`APP_STATE.config.concursoFoco="PCPE"; APP_STATE.config.plano="completo";`);
  comPratica(a, 4);
  const fila = a.json(`montarIntercalado(20,{formato:formatoPadraoSimulado()}).map(q => q.disciplina + " / " + q.assunto)`);
  assert.equal(fila.length, 20);
  assert.equal(new Set(fila).size, 4);
});

test("assuntosNovatos lista os assuntos sem nenhuma tentativa", () => {
  const a = criarApp();
  a.rodar(`APP_STATE.config.concursoFoco="PCPE"; APP_STATE.config.plano="completo";`);
  const total = a.get(`assuntosNovatos({formato:formatoPadraoSimulado()}).length`);
  const praticados = comPratica(a, 2);
  const depois = a.json(`assuntosNovatos({formato:formatoPadraoSimulado()}).map(x => x.disciplina + " / " + x.assunto)`);
  assert.equal(depois.length, total - 2);
  assert.ok(praticados.every(p => !depois.includes(p)));
});

test("assuntosPraticados conta só os assuntos que o filtro de novatos manteria", () => {
  const a = criarApp();
  a.rodar(`APP_STATE.config.concursoFoco="PCPE"; APP_STATE.config.plano="completo";`);
  assert.equal(a.get(`assuntosPraticados({formato:formatoPadraoSimulado()})`), 0);
  comPratica(a, 4);
  assert.equal(a.get(`assuntosPraticados({formato:formatoPadraoSimulado()})`), 4);
});
