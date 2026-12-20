/*
 * Calibração da confiança (Brier Score) e quadrantes de fluência temporal —
 * SPEC-ADAPTATIVO, Fase 2, com as correções da revisão crítica (20/12/2026):
 * escopo da trilha, acaso 1/k em A–E e comparação declarado × real por faixa.
 */

const { test } = require("node:test");
const assert = require("node:assert/strict");
const { criarApp } = require("./harness.js");

const perto = (a, b, eps = 1e-9) => Math.abs(a - b) < eps;

/* Grava tentativas numa questão do escopo, do formato pedido. */
function comRespostas(tentativas, { formato = "CE", alternativas = null } = {}) {
  const app = criarApp();
  app.ctx.__t = tentativas;
  app.ctx.__f = formato;
  app.ctx.__k = alternativas;
  app.rodar(`
    globalThis.__q = QUESTOES.find(q => formatoDaQuestao(q) === __f && noEscopo(q) &&
      (!__k || (q.alternativas || []).length === __k));
    APP_STATE.respostas[__q.id] = __t.map((t, i) => ({ branco: false, data: i + 1, ...t }));
  `);
  return app;
}

test("certeza que acerta sempre dá Brier ≈ 0,0025", () => {
  const r = comRespostas(Array.from({ length: 20 }, () => ({ correta: true, confianca: 3 }))).json("calcularBrierScore()");
  assert.equal(r.n, 20);
  assert.ok(perto(r.brier, 0.0025), `brier ${r.brier}`);
  assert.equal(r.nivel, "medido");
});

test("certeza que erra sempre dá Brier 0,9025", () => {
  const r = comRespostas(Array.from({ length: 20 }, () => ({ correta: false, confianca: 3 }))).json("calcularBrierScore()");
  assert.ok(perto(r.brier, 0.9025), `brier ${r.brier}`);
});

test("um erro com certeza piora drasticamente o score", () => {
  const base = Array.from({ length: 19 }, () => ({ correta: true, confianca: 3 }));
  const limpo = comRespostas([...base, { correta: true, confianca: 3 }]).json("calcularBrierScore()");
  const sujo = comRespostas([...base, { correta: false, confianca: 3 }]).json("calcularBrierScore()");
  assert.ok(sujo.brier - limpo.brier > 0.04, `${limpo.brier} → ${sujo.brier}`);
});

test("branco e resposta sem confiança ficam fora; abaixo de 15 é insuficiente", () => {
  const r = comRespostas([
    { correta: true, confianca: 2 },
    { correta: false, branco: true, confianca: 3 },
    { correta: false },
  ]).json("calcularBrierScore()");
  assert.equal(r.n, 1);
  assert.ok(perto(r.brier, 0.09));        /* (0,70 − 1)² */
  assert.equal(r.nivel, "insuficiente");
});

test("chute vale o acaso do formato: 50% em C/E, 1/k em A–E", () => {
  const ce = comRespostas([{ correta: true, confianca: 1 }]).json("calcularBrierScore()");
  assert.ok(perto(ce.brier, 0.25));       /* (0,5 − 1)² */
  const me5 = comRespostas([{ correta: true, confianca: 1 }], { formato: "ME", alternativas: 5 }).json("calcularBrierScore()");
  assert.ok(perto(me5.brier, 0.64));      /* (0,2 − 1)² */
  const me4 = comRespostas([{ correta: true, confianca: 1 }], { formato: "ME", alternativas: 4 }).json("calcularBrierScore()");
  assert.ok(perto(me4.brier, 0.5625));    /* (0,25 − 1)² */
});

test("por faixa: confiança declarada contra o acerto real", () => {
  const r = comRespostas([
    ...Array.from({ length: 8 }, () => ({ correta: true, confianca: 3 })),
    ...Array.from({ length: 2 }, () => ({ correta: false, confianca: 3 })),
    { correta: true, confianca: 1 }, { correta: false, confianca: 1 },
  ]).json("calcularBrierScore()");
  const certeza = r.faixas.find(f => f.confianca === 3);
  assert.equal(certeza.n, 10);
  assert.ok(perto(certeza.declarado, 0.95) && perto(certeza.real, 0.8));
  const chute = r.faixas.find(f => f.confianca === 1);
  assert.ok(perto(chute.declarado, 0.5) && perto(chute.real, 0.5), "chute em C/E acertando 50% está calibrado");
});

test("filtro por disciplina considera só a disciplina pedida", () => {
  const app = comRespostas([{ correta: true, confianca: 3 }]);
  const disc = app.get("__q.disciplina");
  assert.equal(app.chamar("calcularBrierScore", disc).n, 1);
  assert.equal(app.chamar("calcularBrierScore", "Disciplina inexistente").n, 0);
  assert.equal(app.chamar("calcularBrierScore", "Disciplina inexistente").brier, null);
});

test("só conta a trilha atual e ignora questão que saiu do banco", () => {
  const app = criarApp();
  app.rodar(`APP_STATE.config.concursoFoco = "PCPE"; APP_STATE.config.plano = "completo";`);
  app.rodar(`
    const __dentro = QUESTOES.find(q => noEscopo(q));
    const __fora = QUESTOES.find(q => !noEscopo(q) && !questaoReservada(q));
    APP_STATE.respostas[__dentro.id] = [{ correta: true, branco: false, confianca: 3, data: 1 }];
    APP_STATE.respostas[__fora.id] = [{ correta: false, branco: false, confianca: 3, data: 2 }];
    APP_STATE.respostas["NAO-EXISTE-999"] = [{ correta: false, branco: false, confianca: 3, data: 3 }];
  `);
  const r = app.json("calcularBrierScore()");
  assert.equal(r.n, 1);
  assert.ok(perto(r.brier, 0.0025));
});

test("os quatro quadrantes de tempo são classificados exatamente", () => {
  const app = criarApp();
  const q = (r, ideal) => app.chamar("classificarQuadranteTempo", r, ideal);
  assert.equal(q({ correta: true, tempoMs: 30000 }, 60), "rapido-certo");
  assert.equal(q({ correta: true, tempoMs: 60000 }, 60), "rapido-certo");   /* no limiar = rápido */
  assert.equal(q({ correta: true, tempoMs: 61000 }, 60), "lento-certo");
  assert.equal(q({ correta: false, tempoMs: 10000 }, 60), "rapido-errado");
  assert.equal(q({ correta: false, tempoMs: 90000 }, 60), "lento-errado");
  assert.equal(q({ correta: true, tempoMs: 90000 }, 120), "rapido-certo"); /* ideal da questão */
  assert.equal(q({ correta: true, tempoMs: 70000 }), "lento-certo");       /* padrão de 60 s */
});

test("quadrante é nulo sem tempo medido ou em branco", () => {
  const app = criarApp();
  const q = r => app.chamar("classificarQuadranteTempo", r, 60);
  assert.equal(q({ correta: true, tempoMs: 0 }), null);
  assert.equal(q({ correta: true }), null);
  assert.equal(q({ correta: false, tempoMs: 5000, branco: true }), null);
  assert.equal(q(null), null);
});

test("o dossiê do Notebook traz o quadrante de tempo de cada questão", () => {
  const app = criarApp();
  app.rodar(`
    const __q2 = filtrarQuestoes({})[0];
    __q2.tempoIdealSeg = 60;
    APP_STATE.respostas[__q2.id] = [{ correta: false, branco: false, confianca: 3, tempoMs: 8000, data: 100 }];
  `);
  const md = app.get("gerarDossieNotebook(itensCaderno())");
  assert.match(md, /- \*\*Quadrante_Tempo:\*\* rapido-errado — /);
});
