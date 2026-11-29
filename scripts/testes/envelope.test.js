const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ctx = vm.createContext({ HTMLElement: class {}, customElements: { define() {} } });
for (const arquivo of ["envelope-conteudo.js","envelope.js"]) {
  vm.runInContext(fs.readFileSync(path.join(__dirname,"../../js",arquivo),"utf8"), ctx);
}
const casos = vm.runInContext("ENVELOPE_CASOS", ctx);
const semana = 7 * 86400000;

test("resumo preserva provas parciais, etapa atual e distingue erro de branco", () => {
  const resumir = e => {
    ctx.sessaoTeste = e;
    ctx.mapaPilotoResumo = () => ({});
    return vm.runInContext('EnvelopeAtlas.prototype.resumoMapa.call({base:"teste",visual:"mapa",ler: chave => chave === "teste" ? sessaoTeste : null})',ctx);
  };
  const e = ctx.criarEnvelopeAtlas("piloto", () => 0);
  e.estudoMapa = true;
  for (let i = 0; i < 3; i++) {
    ctx.responderEnvelope(e,"B",null,100);
    ctx.avancarEnvelope(e,200);
  }
  assert.equal(resumir(e).percursos[0].resultados.length,0);
  e.fase = "item";
  ctx.responderEnvelope(e,"B",null,e.abre);
  const parcial = resumir(e).percursos[0];
  assert.equal(parcial.resultados.length,1);
  assert.equal(parcial.resultados[0].liquida,0);
  assert.equal(parcial.passoAtual.tipo,"prova");
  assert.equal(parcial.pos,4);
  assert.equal(parcial.abre,e.abre);
  e.respostas[3].resposta = casos[e.roteiro[3].hab].prova.gabarito === "C" ? "E" : "C";
  assert.equal(resumir(e).percursos[0].resultados[0].liquida,-1);
});

test("Cais Norte corrige a fonte policial em D7 e mantém o caderno neutro separado", () => {
  const e = ctx.criarEnvelopeAtlas("demo");
  e.missao = "cais";
  const h = ctx.habilidadeEnvelope(e,e.guiada);
  assert.notEqual(h,casos[e.guiada]);
  assert.ok(ctx.responderEnvelope(e,h.treino.gabarito,h.treino.evidencia,10));
  ctx.avancarEnvelope(e,20);
  e.fase = "item";
  assert.equal(ctx.responderEnvelope(e,"E",2,e.abre - 1),false);
  assert.ok(ctx.responderEnvelope(e,"E",2,e.abre));
  assert.equal(ctx.reciboEnvelope(e)[0].sustentou,true);
  assert.equal(ctx.habilidadeEnvelope({},e.guiada),casos[e.guiada]);
});

test("demonstração reserva o segundo contexto por sete dias e separa evidência de acerto", () => {
  const e = ctx.criarEnvelopeAtlas("demo");
  assert.equal(e.roteiro.length, 2);
  const h = casos[e.guiada];
  assert.equal(ctx.responderEnvelope(e, "C", null, 0), false);
  assert.ok(ctx.responderEnvelope(e, h.treino.gabarito, h.treino.evidencia, 100));
  assert.equal(ctx.responderEnvelope(e, "B", null, 100), false);
  ctx.avancarEnvelope(e, 200);
  assert.equal(e.fase, "lacrado");
  assert.equal(e.abre, 200 + semana);
  assert.equal(ctx.responderEnvelope(e, "B", null, e.abre), false);
  e.fase = "item";
  assert.equal(ctx.responderEnvelope(e, "B", null, e.abre - 1), false);
  assert.ok(ctx.responderEnvelope(e, h.prova.gabarito, (h.prova.evidencia + 1) % 3, e.abre));
  const [r] = ctx.reciboEnvelope(e);
  assert.equal(e.fase, "concluido");
  assert.ok(r.certo);
  assert.equal(r.sustentou, false);
  assert.equal(r.acertosJustificadosPorMinuto, null);
});

test("piloto contrabalança habilidades e ordem, omite correção entre os casos reservados", () => {
  for (const moeda of [0,1]) {
    for (const ordem of [0,1]) {
      const sorteios = [moeda,ordem];
      const e = ctx.criarEnvelopeAtlas("piloto", () => sorteios.shift());
      assert.equal(e.roteiro.filter(x => x.tipo === "aplicacao").length, 1);
      assert.equal(e.roteiro.find(x => x.tipo === "aplicacao").hab,e.guiada);
      for (let i = 0; i < 3; i++) {
        assert.ok(ctx.responderEnvelope(e,"B",null,100));
        assert.equal(e.fase,"correcao");
        ctx.avancarEnvelope(e, 200);
      }
      assert.equal(e.fase,"lacrado");
      e.fase = "item";
      const reservado = e.roteiro[e.pos];
      const caso = casos[reservado.hab].prova;
      e.tempos[reservado.hab] = 120000;
      assert.ok(ctx.responderEnvelope(e,caso.gabarito,caso.evidencia,e.abre));
      assert.equal(e.fase,"item");
      assert.ok(ctx.responderEnvelope(e,"B",null,e.abre));
      const r = ctx.reciboEnvelope(e);
      assert.equal(r[0].acertosJustificadosPorMinuto,0.5);
      assert.equal(r[1].liquida,0);
      assert.equal(e.fase,"concluido");
    }
  }
});
