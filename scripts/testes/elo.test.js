/*
 * Motor Elo por tema (SPEC-ADAPTATIVO, Fase 3, com as correções da revisão
 * crítica de 20/12/2026).
 *
 * O que precisa valer: o rating se move na direção e na intensidade certas
 * (surpresa pesa mais), o K estabiliza, o piso de chute é o acaso do formato
 * (declarar "chute" não é punido), só a primeira tentativa conta, a consulta
 * sobe de subassunto para assunto/disciplina quando falta evidência, e o
 * bônus mexe SÓ no termo de dificuldade-alvo — edital e FSRS intactos.
 */

const { test } = require("node:test");
const assert = require("node:assert/strict");
const { criarApp } = require("./harness.js");

const QCE = d => ({ id: "X", disciplina: "D", assunto: "A", tipo: "CE", dificuldade: d });

test("acerto em questão difícil sobe mais o Elo do que acerto em questão fácil", () => {
  const app = criarApp();
  const dificil = app.chamar("eloAtualizar", 1500, 0, QCE(3), true);
  const facil = app.chamar("eloAtualizar", 1500, 0, QCE(1), true);
  assert.ok(dificil > facil && facil > 1500, `difícil ${dificil} × fácil ${facil}`);
});

test("erro em questão fácil derruba mais o Elo do que erro em questão difícil", () => {
  const app = criarApp();
  const facil = app.chamar("eloAtualizar", 1500, 0, QCE(1), false);
  const dificil = app.chamar("eloAtualizar", 1500, 0, QCE(3), false);
  assert.ok(facil < dificil && dificil < 1500, `fácil ${facil} × difícil ${dificil}`);
});

test("declarar 'chute' não é punido: a confiança não muda a atualização", () => {
  const app = criarApp();
  for (const correta of [true, false]) {
    const chute = app.chamar("eloAtualizar", 1500, 0, QCE(2), correta, 1);
    const certeza = app.chamar("eloAtualizar", 1500, 0, QCE(2), correta, 3);
    assert.equal(chute, certeza);
  }
});

test("piso de chute = acaso do formato: 0,5 em C/E, 1/k em A–E", () => {
  const app = criarApp();
  assert.equal(app.chamar("pisoChuteElo", QCE(2)), 0.5);
  assert.equal(app.chamar("pisoChuteElo", { tipo: "ME", alternativas: ["a", "b", "c", "d", "e"] }), 0.2);
  assert.equal(app.chamar("pisoChuteElo", { tipo: "ME", alternativas: ["a", "b", "c", "d"] }), 0.25);
});

test("K decai com o número de tentativas e nunca cai abaixo de 16", () => {
  const app = criarApp();
  const ks = [0, 1, 5, 10, 20, 50, 200, 10000].map(n => app.chamar("eloFatorK", n));
  assert.equal(ks[0], 40);
  for (let i = 1; i < ks.length; i++) assert.ok(ks[i] <= ks[i - 1], `K não decaiu em ${i}`);
  assert.ok(ks.every(k => k >= 16));
  assert.equal(ks.at(-1), 16);
});

test("probabilidade: rating igual dá 50% da parte não-acaso", () => {
  const app = criarApp();
  assert.ok(Math.abs(app.chamar("eloProbabilidade", 1500, 1500) - 0.5) < 1e-12);
  assert.ok(Math.abs(app.chamar("eloProbabilidade", 1500, 1500, 0.5) - 0.75) < 1e-12);
  assert.ok(app.chamar("eloProbabilidade", 1000, 3000, 0.2) >= 0.2);
});

test("só a primeira tentativa respondida de cada questão conta, em três níveis", () => {
  const app = criarApp();
  app.rodar(`
    const __a = QUESTOES.find(q => formatoDaQuestao(q) === "CE");
    globalThis.__ka = [chaveEloSubtopico(__a), chaveEloAssunto(__a), chaveEloDisciplina(__a)];
    APP_STATE.respostas[__a.id] = [
      { correta: false, branco: true, data: 5 },
      { correta: true, branco: false, confianca: 3, data: 10 },
      { correta: false, branco: false, confianca: 3, data: 30 },
      { correta: false, branco: false, confianca: 3, data: 40 },
    ];
  `);
  const r = app.json(`Object.fromEntries(calcularEloPorSubtopico(APP_STATE.respostas, QUESTOES_POR_ID))`);
  for (const k of app.json("__ka")) {
    assert.equal(r[k].n, 1, `${k}: refazer não conta`);
    assert.ok(r[k].rating > 1500, `${k}: vale a 1ª tentativa (acerto)`);
  }
});

test("consulta sobe de subassunto para assunto e disciplina quando falta evidência", () => {
  const app = criarApp();
  const r = app.json(`(() => {
    const q = { disciplina: "D", assunto: "A", subassunto: "S" };
    const mapa = new Map([
      [chaveEloSubtopico(q), { rating: 1700, n: 2 }],
      [chaveEloAssunto(q), { rating: 1600, n: 6 }],
      [chaveEloDisciplina(q), { rating: 1550, n: 40 }],
    ]);
    const so = new Map([[chaveEloSubtopico(q), { rating: 1700, n: 2 }]]);
    return [eloDoTema(mapa, q), eloDoTema(so, q), eloDoTema(new Map(), q) ?? null];
  })()`);
  assert.equal(r[0].nivel, "assunto");
  assert.equal(r[0].rating, 1600);
  assert.equal(r[1].nivel, "subassunto", "sem nível com evidência, usa o que houver");
  assert.equal(r[2], null);
});

test("bônus Elo: máximo perto de 85% previsto, piso 0,2 para a difícil não zerar", () => {
  const app = criarApp();
  const b = (d, r) => app.rodar(`bonusEloQuestao(${JSON.stringify(QCE(d))}, new Map([["D::A", { rating: ${r}, n: 30 }]]))`);
  assert.ok(b(2, 1650) > 1.15, `perto do alvo ${b(2, 1650)}`);
  assert.equal(b(3, 600), 0.2);
  assert.ok(b(3, 1500) > 0.2, "rating inicial não zera a difícil");
});

test("limiares do andaime batem com a simulação documentada", () => {
  const app = criarApp();
  /* Sequência determinística com a taxa de acerto exata, dificuldades 1/2/3 alternadas. */
  const final = (taxa, tipo) => app.rodar(`(() => {
    let r = 1500;
    for (let i = 0; i < 60; i++) {
      const correta = Math.floor((i + 1) * ${taxa}) > Math.floor(i * ${taxa});
      r = eloAtualizar(r, i, { tipo: "${tipo}", dificuldade: 1 + (i % 3), alternativas: [1,2,3,4,5] }, correta);
    }
    return r;
  })()`);
  const ini = app.get("ANDAIME_RATING_INICIANTE"), ava = app.get("ANDAIME_RATING_AVANCADO");
  assert.ok(final(0.6, "CE") < ini, "60% em C/E é iniciante");
  assert.ok(final(0.75, "CE") >= ini && final(0.75, "CE") < ava, "75% em C/E é intermediário");
  assert.ok(final(0.9, "CE") >= ava, "90% em C/E é avançado");
  assert.ok(final(0.45, "ME") < ini, "45% em A–E é iniciante");
  assert.ok(final(0.85, "ME") >= ava, "85% em A–E é avançado");
});

test("com Elo, a diferença entre disciplinas continua sendo só a do edital", () => {
  const app = criarApp();
  app.rodar(`APP_STATE.config.concursoFoco = "SESAUAL_FISIO"; APP_STATE.config.plano = "completo";`);
  const r = app.json(`(() => {
    const ctx = { porDisc: [], taxa: 0.5, eloSubtopicos: new Map() };
    const achar = d => QUESTOES.find(x => x.disciplina === d && x.dificuldade === 2 && formatoDaQuestao(x) === "CE" && !APP_STATE.respostas[x.id]);
    return ["Fisioterapia", "Língua Portuguesa"].map(d => pesoAdaptativo(achar(d), ctx));
  })()`);
  const itens = app.json("EDITAIS.SESAUAL_FISIO.itensPorDisciplina");
  const maior = Math.max(...Object.values(itens));
  const esperada = (itens["Fisioterapia"] - itens["Língua Portuguesa"]) / maior * app.get("PESO_MAX_EDITAL");
  assert.ok(Math.abs((r[0] - r[1]) - esperada) < 1e-9, `diferença ${r[0] - r[1]} × esperada ${esperada}`);
});

test("questão já vista usa a regra antiga mesmo com Elo disponível", () => {
  const app = criarApp();
  const r = app.json(`(() => {
    const q = QUESTOES[0];
    APP_STATE.respostas[q.id] = [{ correta: true, branco: false, confianca: 3, data: 1 }];
    const elo = calcularEloPorSubtopico(APP_STATE.respostas, QUESTOES_POR_ID);
    return [pesoAdaptativo(q, { porDisc: [], taxa: 0.5 }), pesoAdaptativo(q, { porDisc: [], taxa: 0.5, eloSubtopicos: elo })];
  })()`);
  assert.equal(r[0], r[1]);
});

test("Elo da trilha: respostas de fora do escopo não entram", () => {
  const app = criarApp();
  app.rodar(`APP_STATE.config.concursoFoco = "PCPE"; APP_STATE.config.plano = "completo";`);
  const n = app.rodar(`(() => {
    const fora = QUESTOES.find(q => !noEscopo(q) && !questaoReservada(q));
    APP_STATE.respostas[fora.id] = [{ correta: true, branco: false, confianca: 3, data: 1 }];
    return eloDoAluno().size;
  })()`);
  assert.equal(n, 0);
});

test("Elo e pesoAdaptativo não tocam no FSRS (APP_STATE.srs) nem nas respostas", () => {
  const app = criarApp();
  app.rodar(`
    const __q = QUESTOES[0];
    APP_STATE.respostas[__q.id] = [{ correta: false, branco: false, confianca: 2, data: 1 }];
    APP_STATE.srs[__q.id] = { nivel: 1, proxima: 123456, updated_at: "2026-12-20T00:00:00.000Z" };
  `);
  const antes = app.json("({ srs: APP_STATE.srs, resp: APP_STATE.respostas })");
  app.rodar(`
    const __ctx = statsGerais(); __ctx.eloSubtopicos = eloDoAluno();
    QUESTOES.slice(0, 500).forEach(q => pesoAdaptativo(q, __ctx));
    montarSimulado(10, {});
  `);
  assert.deepEqual(app.json("({ srs: APP_STATE.srs, resp: APP_STATE.respostas })"), antes);
});

test("montarSimulado com histórico real de Elo respeita quantidade e piso de peso", () => {
  const app = criarApp();
  app.rodar(`APP_STATE.config.concursoFoco = "PCAL"; APP_STATE.config.plano = "completo";`);
  app.rodar(`questoesDoEscopo().slice(0, 300).forEach((q, i) =>
    APP_STATE.respostas[q.id] = [{ correta: i % 4 !== 0, branco: false, confianca: 2, data: i + 1 }]);`);
  assert.ok(app.get("eloDoAluno().size") > 10);
  assert.equal(app.get("montarSimulado(15, {}).length"), 15);
  const menor = app.rodar(`(() => {
    const ctx = statsGerais(); ctx.eloSubtopicos = eloDoAluno();
    return Math.min(...questoesDoEscopo().map(q => pesoAdaptativo(q, ctx)));
  })()`);
  assert.ok(menor >= 0.1);
});
