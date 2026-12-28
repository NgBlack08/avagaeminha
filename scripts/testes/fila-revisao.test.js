const { test } = require("node:test");
const assert = require("node:assert/strict");
const { criarApp } = require("./harness");
const DIA = 864e5;

function app(dias = 70) {
  const a = criarApp();
  a.rodar(`APP_STATE.config.concursoFoco = "PCPE"; APP_STATE.config.cargoFoco = "Agente"; APP_STATE.config.plano = "completo";
    APP_STATE.config.metaDiaria = 50; confirmarCargoDoAlvo("PCPE", "Agente");
    { const d = new Date(); d.setDate(d.getDate() + ${dias}); APP_STATE.config.dataProva = d.toLocaleDateString("sv-SE"); }
    /* n questões vencidas de uma disciplina, com a última resposta dada */
    const usadas = new Set();
    function vencer(disciplina, n, r) {
      const qs = semPares(questoesDoEscopo().filter(q => q.disciplina === disciplina && !usadas.has(q.id)), n);
      for (const q of qs) { usadas.add(q.id);
        APP_STATE.respostas[q.id] = [{ qid: q.id, correta: false, branco: false, confianca: 3, tempoMs: 9000, data: Date.now() - 10*${DIA}, ...r }];
        APP_STATE.srs[q.id] = { nivel: 0, proxima: Date.now() - ${DIA} }; }
      return qs.length;
    }
    const vista = q => !!(APP_STATE.respostas[q.id] || []).length;`);
  return a;
}

test("de cada quatro vagas, duas são de erro ou branco, uma de dúvida e uma de acerto certo", () => {
  const a = app();
  a.rodar(`vencer("Direito Penal", 20, { correta: true, confianca: 3 }); vencer("Direito Penal", 10, { correta: true, confianca: 2 });
    vencer("Direito Penal", 10, { correta: true, confianca: 1 }); vencer("Direito Penal", 10, {}); vencer("Direito Penal", 10, { branco: true });`);
  assert.deepEqual(a.json("filaRevisao(12).map(nivelRevisao)"), [0, 1, 0, 2, 0, 1, 0, 2, 0, 1, 0, 2]);
});

test("vaga sem candidato passa adiante, e nenhuma vencida fica de fora", () => {
  const a = app();
  a.rodar(`vencer("Direito Penal", 2, {}); vencer("Direito Penal", 6, { correta: true });`);
  assert.deepEqual(a.json("filaRevisao().map(nivelRevisao)").sort(), [0, 0, 2, 2, 2, 2, 2, 2]);
});

test("no mesmo nível e disciplina, a que está há mais tempo sem resposta vem antes", () => {
  const a = app();
  assert.ok(a.get(`(() => { vencer("Direito Penal", 10, {}); vencer("Direito Penal", 10, { data: Date.now() - 40*${DIA} });
    const d = filaRevisao().map(q => APP_STATE.respostas[q.id][0].data); return d.every((x, i) => !i || x >= d[i - 1]); })()`));
});

test("no mesmo nível, as vagas seguem o peso do edital e não o tamanho do estoque", () => {
  const a = app();
  const r = a.json(`(() => { const p = editalDoFoco().itensPorDisciplina;
    const ds = Object.keys(p).filter(d => questoesDoEscopo().filter(q => q.disciplina === d).length > 80).sort((x, y) => p[y] - p[x]);
    const alta = ds[0], baixa = ds.at(-1); vencer(baixa, 60, {}); vencer(alta, 20, {});
    const f = filaRevisao(12); return { razao: p[alta] / p[baixa], alta: f.filter(q => q.disciplina === alta).length, baixa: f.filter(q => q.disciplina === baixa).length }; })()`);
  assert.ok(r.razao > 1 && r.alta > r.baixa && r.baixa >= 1, JSON.stringify(r));
});

test("a cota da meta para revisão é 30%, 50% no último mês e 100% na última semana", () => {
  for (const [dias, esperado] of [[70, 15], [20, 25], [5, 50]]) {
    const a = app(dias);
    a.rodar(`for (const d of ["Direito Penal", "Língua Portuguesa", "Informática"]) vencer(d, 40, { correta: true });`);
    const r = a.json(`(() => { const f = planoEstudoDirigido().fila; return { n: f.length, rev: f.filter(vista).length, unicas: new Set(f.map(q => q.id)).size }; })()`);
    assert.deepEqual(r, { n: 50, rev: esperado, unicas: 50 }, dias + " dias");
  }
});

test("as revisões vêm distribuídas: as dez primeiras já trazem as duas coisas", () => {
  const a = app();
  a.rodar(`vencer("Direito Penal", 40, {});`);
  const dez = a.json("planoEstudoDirigido().fila.slice(0, 10).map(vista)");
  assert.equal(dez[0], true);
  assert.equal(dez.filter(Boolean).length, 3);
});

test("com meta pequena, toda disciplina com cota aparece ao longo dos dias", () => {
  const a = app(28);
  const r = a.json(`(() => { APP_STATE.config.metaDiaria = 14; vencer("Direito Penal", 60, {});
    const D = Date, vistas = new Set(); let cotas;
    for (let i = 0; i < 14; i++) {
      Date = class extends D { constructor(...x) { x.length ? super(...x) : super(D.now() + i*${DIA}); } static now() { return D.now() + i*${DIA}; } };
      const p = planoEstudoDirigido(); cotas ||= p.foco.map(f => f.disciplina); p.fila.forEach(q => vistas.add(q.disciplina));
    }
    Date = D; return { n: cotas.length, faltam: cotas.filter(d => !vistas.has(d)) }; })()`);
  assert.ok(r.n >= 8);
  assert.deepEqual(r.faltam, []);
});

test("as disciplinas vêm misturadas: as 14 primeiras não são só das duas maiores", () => {
  assert.ok(app().get("new Set(planoEstudoDirigido().fila.slice(0, 14).map(q => q.disciplina)).size") >= 5);
});

test("faltando uma questão, a fila não sai vazia quando só há revisão", () => {
  const a = app();
  assert.equal(a.get(`(() => { const agora = Date.now();
    for (const q of questoesDoEscopo()) { APP_STATE.respostas[q.id] = [certaVelha(q)]; APP_STATE.srs[q.id] = { nivel: 1, proxima: agora - 1 }; }
    function certaVelha(q) { return { qid: q.id, correta: true, confianca: 3, data: agora - 9*${DIA} }; }
    return montarFilaDoDia([], 1).length; })()`), 1);
});

test("erro cometido hoje não volta hoje", () => {
  const a = app(5);
  a.rodar(`vencer("Direito Penal", 20, { data: Date.now() }); for (const id of usadas) APP_STATE.srs[id].proxima = Date.now() + ${DIA};`);
  assert.equal(a.get("planoEstudoDirigido().fila.filter(vista).length"), 0);
});

test("sem revisão vencida a fila é toda de conteúdo novo e fecha a meta", () => {
  const r = app().json("(() => { const f = planoEstudoDirigido().fila; return [f.length, f.filter(vista).length]; })()");
  assert.deepEqual(r, [50, 0]);
});

test("a fila não traz pares nem questão reservada ao diagnóstico", () => {
  const a = app();
  a.rodar(`for (const d of ["Direito Penal", "Estatística"]) vencer(d, 40, {});
    const res = QUESTOES.find(questaoReservada); APP_STATE.respostas[res.id] = [{ correta: false, data: 1 }]; APP_STATE.srs[res.id] = { nivel: 0, proxima: 1 };`);
  assert.ok(a.get(`(() => { const f = planoEstudoDirigido().fila; return !f.some(questaoReservada) && !f.some((q, i) => temParEm(q, f.slice(0, i))); })()`));
});

test("o ritmo soma o que sobra para inéditas em cada fase e não oscila com as vencidas", () => {
  const a = app(70);
  const r = a.json("planoEstudoDirigido().ritmo");
  /* 40 dias a 70%, 23 a 50% e 7 a zero = 39,5 dias inteiros de conteúdo novo */
  assert.equal(r.ritmoNecessario, Math.ceil(r.novasRestantes / 39.5));
  a.rodar(`vencer("Direito Penal", 1, {});`);
  assert.ok(Math.abs(a.get("planoEstudoDirigido().ritmo.ritmoNecessario") - r.ritmoNecessario) <= 1);
  assert.equal(app(5).get("planoEstudoDirigido().ritmo"), null);
});
