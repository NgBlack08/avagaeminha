/*
 * Quadrantes de tempo por disciplina com ação recomendada (Meu Perfil).
 * Cada questão conta uma vez, pela tentativa mais recente com tempo medido;
 * a ação só aparece com evidência mínima e aponta o quadrante-problema
 * mais frequente.
 */

const { test } = require("node:test");
const assert = require("node:assert/strict");
const { criarApp } = require("./harness.js");

/* Grava, numa disciplina do escopo PC-PE, uma resposta por questão seguindo
   a lista de quadrantes pedida. Tempo ideal fixado em 60 s. */
function comQuadrantes(quads, { disciplina = null } = {}) {
  const app = criarApp();
  app.rodar(`APP_STATE.config.concursoFoco = "PCPE"; APP_STATE.config.plano = "completo";`);
  app.ctx.__quads = quads;
  app.ctx.__disc = disciplina;
  app.rodar(`
    globalThis.__d = __disc || questoesDoEscopo()[0].disciplina;
    globalThis.__qs = questoesDoEscopo().filter(q => q.disciplina === __d).slice(0, __quads.length);
    __qs.forEach((q, i) => {
      q.tempoIdealSeg = 60;
      const quad = __quads[i];
      APP_STATE.respostas[q.id] = [{
        correta: quad.endsWith("certo"), branco: false, confianca: 2,
        tempoMs: quad.startsWith("rapido") ? 20000 : 120000, data: i + 1,
      }];
    });
  `);
  return app;
}

const repetir = (quad, n) => Array.from({ length: n }, () => quad);

test("conta os quatro quadrantes por disciplina", () => {
  const app = comQuadrantes([...repetir("rapido-certo", 4), ...repetir("lento-certo", 3), ...repetir("rapido-errado", 2), "lento-errado"]);
  const d = app.json("quadrantesPorDisciplina().find(x => x.disciplina === __d)");
  assert.equal(d.n, 10);
  assert.deepEqual(d.contagem, { "rapido-certo": 4, "lento-certo": 3, "rapido-errado": 2, "lento-errado": 1 });
  assert.equal(d.ids["rapido-errado"].length, 2);
});

test("ação aponta o quadrante-problema mais frequente", () => {
  const app = comQuadrantes([...repetir("rapido-certo", 3), ...repetir("lento-certo", 2), ...repetir("rapido-errado", 5), ...repetir("lento-errado", 3)]);
  assert.equal(app.get("quadrantesPorDisciplina().find(x => x.disciplina === __d).foco"), "rapido-errado");
});

test("sem evidência mínima não há ação", () => {
  /* Poucas questões na disciplina. */
  const poucas = comQuadrantes(repetir("rapido-errado", 9));
  assert.equal(poucas.get("quadrantesPorDisciplina().find(x => x.disciplina === __d).foco"), null);
  /* Muitas questões, mas nenhum quadrante-problema com 3 itens. */
  const boas = comQuadrantes([...repetir("rapido-certo", 10), "lento-certo", "lento-certo", "rapido-errado"]);
  assert.equal(boas.get("quadrantesPorDisciplina().find(x => x.disciplina === __d).foco"), null);
});

test("vale a tentativa mais recente com tempo medido; branco e sem tempo não contam", () => {
  const app = criarApp();
  app.rodar(`APP_STATE.config.concursoFoco = "PCPE"; APP_STATE.config.plano = "completo";`);
  const d = app.json(`(() => {
    const [a, b, c] = questoesDoEscopo().slice(0, 3);
    [a, b, c].forEach(q => q.tempoIdealSeg = 60);
    APP_STATE.respostas[a.id] = [
      { correta: false, branco: false, tempoMs: 20000, data: 1 },
      { correta: true, branco: false, tempoMs: 30000, data: 2 },
      { correta: false, branco: true, tempoMs: 10000, data: 3 },
    ];
    APP_STATE.respostas[b.id] = [{ correta: true, branco: false, data: 1 }];
    APP_STATE.respostas[c.id] = [{ correta: true, branco: true, tempoMs: 5000, data: 1 }];
    return quadrantesPorDisciplina().find(x => x.disciplina === a.disciplina);
  })()`);
  assert.equal(d.n, 1);
  assert.equal(d.contagem["rapido-certo"], 1);
});

test("só a trilha atual entra", () => {
  const app = criarApp();
  app.rodar(`APP_STATE.config.concursoFoco = "PCPE"; APP_STATE.config.plano = "completo";`);
  const n = app.rodar(`(() => {
    const fora = QUESTOES.find(q => !noEscopo(q) && !questaoReservada(q));
    APP_STATE.respostas[fora.id] = [{ correta: true, branco: false, tempoMs: 20000, data: 1 }];
    return quadrantesPorDisciplina().length;
  })()`);
  assert.equal(n, 0);
});

test("toda ação recomendada tem título, dica e botão", () => {
  const app = criarApp();
  const acoes = app.json("QUADRANTE_ACOES");
  for (const quad of app.json("QUADRANTES_PROBLEMA")) {
    assert.ok(acoes[quad]?.titulo && acoes[quad]?.dica && acoes[quad]?.botao, quad);
  }
});
