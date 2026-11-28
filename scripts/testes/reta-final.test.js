/*
 * Plano de reta final da PC-AL (js/data-pcal-plano-reta-final.js).
 *
 * Cada bloco com `disc`/`assuntos` abre o Banco já filtrado. Um nome que
 * não existe no banco da trilha não quebra nada — só abre o Banco vazio,
 * em silêncio, na semana da prova. Por isso o teste confere cada nome
 * contra os itens C/E da PC-AL.
 */

const { test } = require("node:test");
const assert = require("node:assert/strict");
const { criarApp } = require("./harness.js");

const plano = a => a.json("PLANO_RETA_FINAL_PCAL");
const ehPcal = q => q.concurso === "PCAL" || (Array.isArray(q.concurso) && q.concurso.includes("PCAL"));

test("o plano da PC-AL chega ao bundle e aponta para a prova de 06/12", () => {
  const P = plano(criarApp());
  assert.equal(P.trilha, "PCAL");
  assert.equal(P.dataProva, "2026-12-06");
  assert.ok(P.dias.length >= 7);
});

test("ids dos blocos são únicos e não colidem com os da SESAU", () => {
  const a = criarApp();
  const ids = plano(a).dias.flatMap(d => d.blocos.map(b => b.id));
  assert.equal(new Set(ids).size, ids.length);
  const sesau = new Set(a.json("PLANO_RETA_FINAL_SESAU").dias.flatMap(d => d.blocos.map(b => b.id)));
  assert.deepEqual(ids.filter(id => sesau.has(id)), []);
});

test("os dias estão em ordem, antes da prova, e somam no máximo 8 h", () => {
  const P = plano(criarApp());
  const datas = P.dias.map(d => d.data);
  assert.deepEqual([...datas].sort(), datas);
  assert.ok(datas.every(d => d < P.dataProva));
  for (const d of P.dias) {
    const h = d.blocos.reduce((s, b) => s + b.h, 0);
    assert.ok(h <= 8, `${d.titulo}: ${h} h`);
  }
});

test("toda disciplina e todo assunto do plano existem nos itens C/E da PC-AL", () => {
  const a = criarApp();
  const Q = a.json("QUESTOES.map(q => ({ c: q.concurso, d: q.disciplina, a: q.assunto, f: formatoDaQuestao(q) }))")
    .filter(q => q.f === "CE" && ehPcal({ concurso: q.c }));
  const porDisc = {};
  for (const q of Q) (porDisc[q.d] = porDisc[q.d] || new Set()).add(q.a);
  const faltando = [];
  for (const b of plano(a).dias.flatMap(d => d.blocos)) {
    for (const d of b.discs || []) if (!porDisc[d]) faltando.push(`${b.id}: disciplina "${d}"`);
    if (!b.disc) continue;
    if (!porDisc[b.disc]) { faltando.push(`${b.id}: disciplina "${b.disc}"`); continue; }
    for (const as of b.assuntos || []) if (!porDisc[b.disc].has(as)) faltando.push(`${b.id}: assunto "${as}"`);
  }
  assert.deepEqual(faltando, []);
});

test("ações dos blocos são só as que o cartão sabe abrir", () => {
  const acoes = plano(criarApp()).dias.flatMap(d => d.blocos).map(b => b.acao).filter(Boolean);
  assert.deepEqual(acoes.filter(x => !["simulado", "prova", "erros"].includes(x)), []);
});

/* Assunto misto (ex.: Maria da Penha, 3 de 17 itens fora) é aceito: o escopo
   da trilha já esconde os itens fora do edital. Só reprova assunto que não
   tenha nenhum item dentro do edital. */
test("nenhum assunto do plano está inteiro fora do edital", () => {
  const a = criarApp();
  const dentro = new Set(a.json("QUESTOES.filter(q => !q.foraEdital).map(q => q.disciplina + '|' + q.assunto)"));
  const fora = new Set(a.json("QUESTOES.filter(q => q.foraEdital).map(q => q.disciplina + '|' + q.assunto)").filter(k => !dentro.has(k)));
  const achados = plano(a).dias.flatMap(d => d.blocos)
    .flatMap(b => (b.assuntos || []).map(as => b.disc + "|" + as)).filter(k => fora.has(k));
  assert.deepEqual(achados, []);
});
