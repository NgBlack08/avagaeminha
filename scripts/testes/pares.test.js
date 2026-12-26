/*
 * Pares repetidos ou espelhados: dois itens que cobram o mesmo ponto com
 * quase as mesmas palavras não caem juntos no mesmo simulado.
 */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { criarApp } = require("./harness.js");

const app = foco => {
  const a = criarApp();
  a.rodar(`APP_STATE.config.concursoFoco = ${JSON.stringify(foco || "PCPE")}; APP_STATE.config.plano = "completo";
    const __par = (a, b) => formamPar(QUESTOES_POR_ID.get(a), QUESTOES_POR_ID.get(b));
    const __pares = l => l.flatMap((q, i) => l.slice(0, i).filter(x => formamPar(q, x)).map(x => x.id + "/" + q.id));`);
  return a;
};

test("reconhece espelhados, repetidos com outra redação e os pares apontados na auditoria", () => {
  const a = app();
  for (const [x, y] of [["ES-080", "ES-081"], ["ES-082", "ES-083"], ["CT-027", "CT-028"], ["PP-080", "PP-154"],
    ["PCPE-62427", "PCPE-67442"], ["PCPE-62430", "PCPE-67445"], ["PCPE-55831", "PCPE-55832"],
    ["PCPE-56215", "PCPE-62706"], ["PCPE-62718", "PCPE-37173"], ["PCPE-62711", "PCPE-62757"], ["PCPE-62702", "PCPE-62750"]]) {
    assert.equal(a.get(`__par("${x}", "${y}")`), true, `${x}/${y}`);
  }
});

test("itens diferentes sobre o mesmo texto-base não são par", () => {
  const a = app();
  for (const [x, y] of [["PT-1041", "PT-1046"], ["RL-201", "RL-265"], ["RL-464", "RL-465"], ["PT-654", "PT-849"], ["PT-147", "PT-171"]]) {
    assert.equal(a.get(`__par("${x}", "${y}")`), false, `${x}/${y}`);
  }
});

test("nenhuma montagem traz par, e as provas saem do tamanho pedido", () => {
  const a = app();
  for (let i = 0; i < 4; i++) {
    const r = a.json(`(() => {
      const of = montarProvaOficial();
      const l = { oficial: of.questoes, simulado: montarSimulado(60, {}),
        umaDisciplina: montarSimulado(60, { disciplina: "Estatística" }), intercalado: montarIntercalado(40, {}),
        fila: montarFilaDoDia([{ disciplina: "Estatística", modo: "explorar", restantesHoje: 60 }], 60) };
      return Object.entries(l).map(([k, q]) => [k, q.length, __pares(q), new Set(q.map(x => x.id)).size]);
    })()`);
    const esperado = { oficial: 60, simulado: 60, umaDisciplina: 60, intercalado: 40, fila: 60 };
    for (const [nome, n, pares, unicas] of r) {
      assert.deepEqual(pares, [], nome);
      assert.equal(n, esperado[nome], nome);
      assert.equal(unicas, n, nome);
    }
  }
});

test("quando só sobra o par, a sessão sai menor; o outro continua no banco", () => {
  const a = app();
  assert.deepEqual(a.json(`semPares(["ES-080", "ES-081", "ES-082"].map(id => QUESTOES_POR_ID.get(id))).map(q => q.id)`), ["ES-080", "ES-082"]);
  assert.equal(a.get(`semPares([QUESTOES_POR_ID.get("ES-081")], 5, [QUESTOES_POR_ID.get("ES-080")]).length`), 0);
  assert.equal(a.get(`QUESTOES_POR_ID.has("ES-081")`), true);
});

test("campanha: nenhum teste de fase traz par, nenhuma ficha espelha o teste e nenhuma fase trava", () => {
  const a = app();
  const r = a.json(`[...indiceJornada().fasesPorId.values()].map(f => {
    const n = f.tipo === "chefao" ? JORNADA.chefao : JORNADA.teste;
    const ids = montarTesteJornada(f, [], n, Date.now(), {}) || [];
    const qs = ids.map(questaoPorId);
    const fichas = f.tipo === "chefao" ? [] : montarBriefingJornada(f, ids, [], JORNADA.briefing).map(questaoPorId);
    return { id: f.id, n, tam: ids.length, pares: __pares(qs), fichas: fichas.filter(q => temParEm(q, qs)).map(q => q.id) };
  })`);
  assert.ok(r.length > 20);
  for (const f of r) {
    assert.equal(f.tam, f.n, f.id);
    assert.deepEqual(f.pares, [], f.id);
    assert.deepEqual(f.fichas, [], f.id);
  }
});

test("campanha: fase só com pares completa o teste mínimo em vez de travar", () => {
  const a = app();
  const n = a.get(`montarTesteJornada({ tipo: "fase", qids: ["ES-080", "ES-081", "ES-082", "ES-083", "CT-027", "CT-028"] }, [], 10, Date.now(), {}).length`);
  assert.equal(n, 6);
});
