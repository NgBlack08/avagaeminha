/*
 * Plano por concurso-alvo (js/alvo-engine.js), decisões de 05/12/2026.
 *
 * Fixa o que o crítico apontou como risco alto no desenho:
 *  - reforço disparado por amostra pequena;
 *  - disciplina sem questão sumindo do plano;
 *  - acerto C/E lido como se fosse prontidão para prova A–E;
 *  - branco descartado numa prova em que branco é zero;
 *  - repetição, revisão e clique rápido inflando o nível.
 */

const { test } = require("node:test");
const assert = require("node:assert/strict");
const { criarApp } = require("./harness.js");

const DIA = 86400000;

function appPCPE(cargo = "Agente", { confirmar = true } = {}) {
  const app = criarApp();
  app.rodar(`APP_STATE.config.plano = "completo";
             APP_STATE.config.concursoFoco = "PCPE";
             APP_STATE.config.cargoFoco = ${JSON.stringify(cargo)};
             APP_STATE.respostas = {};
             ${confirmar ? `confirmarCargoDoAlvo("PCPE", ${JSON.stringify(cargo)});` : ""}`);
  return app;
}

/* Responde, como primeira tentativa, `n` questões C/E (ou ME) da disciplina,
   distribuídas por assuntos diferentes, com `acertos` certas. */
function responder(app, { disc, n, acertos, formato = "CE", tempoMs = 20000, branco = false,
  diasAtras = 1, pular = 0 }) {
  return app.json(`(() => {
    const qs = questoesDoEscopo().filter(q => q.disciplina === ${JSON.stringify(disc)} &&
      formatoDaQuestao(q) === ${JSON.stringify(formato)} && !APP_STATE.respostas[q.id]);
    /* intercala assuntos para a amostra ter variedade */
    const porAssunto = new Map();
    for (const q of qs) { const k = q.assunto || ""; if (!porAssunto.has(k)) porAssunto.set(k, []); porAssunto.get(k).push(q); }
    const filas = [...porAssunto.values()];
    const escolhidas = [];
    for (let i = 0; escolhidas.length < ${n} + ${pular} && filas.some(f => f.length); i++) {
      const f = filas[i % filas.length]; if (f.length) escolhidas.push(f.shift());
    }
    const usadas = escolhidas.slice(${pular});
    const base = Date.now() - ${diasAtras} * ${DIA};
    usadas.forEach((q, i) => {
      const certa = i < ${acertos};
      APP_STATE.respostas[q.id] = [{ qid: q.id, resposta: ${branco} ? tokenBranco(q) : (certa ? q.gabarito : "__errada__"),
        correta: !${branco} && certa, branco: ${branco}, tempoMs: ${tempoMs}, confianca: 2, data: base + i * 1000 }];
    });
    return usadas.length;
  })()`);
}

const disc = (app, nome) => app.json(`diagnosticoDoAlvo().disciplinas.find(d => d.disciplina === ${JSON.stringify(nome)})`);

test("régua da PC-PE: piso 30/60, meta ESTIMATIVA 44/60, chute 1/5", () => {
  const app = appPCPE();
  const r = app.json("metaDoAlvo(editalDoFoco())");
  assert.equal(r.formato, "ME");
  assert.equal(r.itens, 60);
  assert.equal(r.piso, 30);
  assert.equal(r.meta, 44);
  assert.equal(r.rotulo, "ESTIMATIVA");
  assert.equal(r.chute, 0.2);
  assert.ok(Math.abs(r.dominioPiso - 0.375) < 1e-9);
  assert.ok(Math.abs(r.dominioMeta - 0.6667) < 1e-3);
  assert.equal(r.descontoPorErro, false);
  assert.equal(r.discursiva.minimo, 15);
});

test("meta escolhida pelo aluno vale se estiver entre o piso e o total", () => {
  const app = appPCPE();
  app.rodar(`gravarPrefsAlvo("PCPE", { metaAcertos: 48 });`);
  assert.equal(app.json("metaDoAlvo(editalDoFoco()).meta"), 48);
  app.rodar(`gravarPrefsAlvo("PCPE", { metaAcertos: 20 });`);   /* abaixo do piso: ignora */
  assert.equal(app.json("metaDoAlvo(editalDoFoco()).meta"), 44);
});

test("conversão C/E → A–E (hipótese): 75% vira 60%; 73,3% em A–E pede ~83% em C/E", () => {
  const app = appPCPE();
  assert.ok(Math.abs(app.json("converterCEparaME(0.75)") - 0.6) < 1e-9);
  assert.ok(Math.abs(app.json("acertoCEequivalente(44/60)") - 0.8333) < 1e-3);
  assert.equal(app.json("converterCEparaME(0.4)"), 0.2);   /* abaixo do chute C/E não há domínio */
});

test("Beta: sanidade da função de distribuição", () => {
  const app = appPCPE();
  assert.ok(Math.abs(app.json("betaCdf(0.3, 1, 1)") - 0.3) < 1e-6);
  assert.ok(Math.abs(app.json("betaCdf(0.5, 2, 2)") - 0.5) < 1e-6);
  /* Beta(30,10) em 0,5: P(Binomial(39; 0,5) ≥ 30) = 0,000532 (valor exato) */
  assert.ok(Math.abs(app.json("betaCdf(0.5, 30, 10)") - 0.000532) < 0.00002);
  assert.ok(Math.abs(app.json("betaCdf(0.9, 30, 10)") - (1 - 0.0) ) < 0.001 || app.json("betaCdf(0.9, 30, 10)") > 0.99);
});

test("Legislação Estadual tem questões de treino para os dois cargos da PC-PE", () => {
  for (const cargo of ["Agente", "Escrivão"]) {
    const leg = disc(appPCPE(cargo), "Legislação Estadual (PE)");
    assert.equal(leg.statusId, "naoIniciada");
    assert.ok(leg.novas >= 12);
  }
});

test("disciplina sem questão no banco aparece como 'sem questões', não some", () => {
  const app = appPCPE();
  // Simula o edital sem questões de treino, apenas neste contexto isolado.
  app.rodar(`for (const q of QUESTOES) {
    if (!q.caderno && q.disciplina === "Legislação Estadual (PE)") q.disciplina = "Disciplina de teste";
  }`);
  const leg = disc(app, "Legislação Estadual (PE)");
  assert.equal(leg.statusId, "semQuestoes");
  assert.equal(leg.itens, 4);
  const plano = app.json("planoEstudoDirigido()");
  assert.ok(plano.semQuestoes.some(d => d.disciplina === "Legislação Estadual (PE)"));

  const esc = appPCPE("Escrivão");
  assert.equal(disc(app, "Arquivologia"), undefined);
  assert.equal(disc(esc, "Arquivologia").statusId, "naoIniciada");
  assert.ok(disc(esc, "Arquivologia").novas >= 7);
  assert.equal(disc(esc, "Arquivologia").itens, 10);
  assert.equal(disc(esc, "Contabilidade e Análise Financeira"), undefined);
});

test("10 erros não bastam para reforço: fica 'aferindo'", () => {
  const app = appPCPE();
  responder(app, { disc: "Estatística", n: 10, acertos: 0 });
  assert.equal(disc(app, "Estatística").statusId, "aferindo");
});

test("30 primeiras tentativas a 50% em C/E: nível convertido ~0,2 e reforço ligado", () => {
  const app = appPCPE();
  assert.equal(responder(app, { disc: "Estatística", n: 30, acertos: 15 }), 30);
  const d = disc(app, "Estatística");
  assert.equal(d.fonte, "CE-convertido");
  assert.equal(d.statusId, "reforco");
  assert.ok(d.nivel < 0.3);
  assert.ok(d.deficit > 3);
});

test("C/E alto (90%) com amostra suficiente fica no nível", () => {
  const app = appPCPE();
  responder(app, { disc: "Língua Portuguesa", n: 40, acertos: 37 });
  const d = disc(app, "Língua Portuguesa");
  assert.equal(d.statusId, "noNivel");
  assert.ok(d.nivel > 44 / 60);
});

test("prova sem desconto: branco em C/E vale meio ponto (o chute que não foi dado), não erro", () => {
  const app = appPCPE();
  responder(app, { disc: "Estatística", n: 30, acertos: 0, branco: true });
  const d = disc(app, "Estatística");
  assert.equal(d.ce.n, 30);
  assert.equal(d.ce.taxa, 0.5);
});

test("o branco C/E não é cobrado duas vezes: 60 certas, 10 erradas, 30 brancos ≈ 60% em A–E", () => {
  const app = appPCPE();
  responder(app, { disc: "Língua Portuguesa", n: 40, acertos: 40, diasAtras: 1 });
  app.rodar(`(() => {
    /* reescreve a janela inteira: 24 certas, 4 erradas, 12 brancos (60/10/30 em 100, escala 40) */
    const ids = Object.keys(APP_STATE.respostas);
    ids.forEach((id, i) => {
      const h = APP_STATE.respostas[id][0];
      const q = QUESTOES.find(x => x.id === id);
      if (i < 24) { h.correta = true; h.branco = false; h.resposta = q.gabarito; }
      else if (i < 28) { h.correta = false; h.branco = false; h.resposta = "__errada__"; }
      else { h.correta = false; h.branco = true; h.resposta = tokenBranco(q); }
    });
  })()`);
  const d = disc(app, "Língua Portuguesa");
  assert.equal(d.ce.taxa, 0.75);              /* (24 + 12/2) / 40 */
  assert.ok(Math.abs(d.nivel - 0.6) < 0.03, String(d.nivel));
});

test("questão A–E em branco, em prova sem desconto, conta como erro", () => {
  const app = appPCPE();
  const r = app.json(`(() => {
    const q = questoesDoEscopo().find(q => formatoDaQuestao(q) === "ME");
    APP_STATE.respostas[q.id] = [{ qid: q.id, resposta: tokenBranco(q), correta: false, branco: true, tempoMs: 20000, data: Date.now() }];
    return primeiraTentativaValida(q, true);
  })()`);
  assert.equal(r.pontos, 0);
});

test("medida A–E só com questão da banca da prova (CEBRASPE)", () => {
  const app = appPCPE();
  const [banca, outra] = app.json(`(() => {
    const ed = editalDoFoco();
    const me = questoesDoEscopo().filter(q => formatoDaQuestao(q) === "ME");
    return [me.filter(q => questaoMedeBanca(q, ed)).map(q => q.origem), me.filter(q => !questaoMedeBanca(q, ed)).map(q => q.origem)];
  })()`);
  assert.ok(banca.every(o => /CEBRASPE|CESPE/i.test(o) && !/^Autoral/i.test(o)));
  assert.ok(outra.some(o => /FUNDATEC|IBFC|Autoral/i.test(o)));
});

test("resposta em menos de 3 s não mede nível", () => {
  const app = appPCPE();
  responder(app, { disc: "Estatística", n: 30, acertos: 0, tempoMs: 1500 });
  const d = disc(app, "Estatística");
  assert.equal(d.ce.n, 0);
  assert.equal(d.statusId, "aferindo");
});

test("acertar na repetição não tira do reforço: vale a primeira tentativa", () => {
  const app = appPCPE();
  responder(app, { disc: "Estatística", n: 30, acertos: 10 });
  app.rodar(`for (const qid in APP_STATE.respostas) {
    const h = APP_STATE.respostas[qid];
    h.push({ ...h[0], correta: true, resposta: "x", data: h[0].data + 5000 });
  }`);
  assert.equal(disc(app, "Estatística").statusId, "reforco");
});

test("histerese: passado ruim + 40 primeiras tentativas recentes acima da meta tira do reforço", () => {
  const app = appPCPE();
  responder(app, { disc: "Língua Portuguesa", n: 40, acertos: 10, diasAtras: 30 });
  responder(app, { disc: "Língua Portuguesa", n: 40, acertos: 40, diasAtras: 1 });
  const d = disc(app, "Língua Portuguesa");
  assert.notEqual(d.statusId, "reforco");
});

const soma = cota => Object.values(cota).reduce((s, x) => s + x, 0);

test("cota do dia: soma exata, reforço ≤ 60% e cada um ≤ min(35%, 2,5 × peso na prova)", () => {
  const app = appPCPE();
  const base = `[
    { disciplina: "A", itens: 12, statusId: "reforco", deficit: 6, novas: 50, errosPendentes: 5 },
    { disciplina: "B", itens: 8, statusId: "reforco", deficit: 5, novas: 50, errosPendentes: 5 },
    { disciplina: "C", itens: 3, statusId: "reforco", deficit: 1.5, novas: 50, errosPendentes: 5 },
    { disciplina: "D", itens: 12, statusId: "perto", deficit: 0.6, novas: 50, errosPendentes: 0 },
    { disciplina: "F", itens: 7, statusId: "noNivel", deficit: -1, novas: 50, errosPendentes: 0 },
    { disciplina: "G", itens: 14, statusId: "naoIniciada", deficit: 7, novas: 50, errosPendentes: 0 },
    { disciplina: "E", itens: 4, statusId: "semQuestoes", deficit: 3, novas: 0, errosPendentes: 0 },
  ]`;
  for (const meta of [1, 3, 7, 14, 20, 31, 50]) {
    const cota = app.json(`repartirCotaDoAlvo(${base}, ${meta})`);
    assert.equal(soma(cota), meta, `meta ${meta}: ${JSON.stringify(cota)}`);
    assert.equal(cota.E, undefined, "disciplina sem questões não recebe cota");
    const reforco = (cota.A || 0) + (cota.B || 0) + (cota.C || 0);
    assert.ok(reforco <= Math.ceil(meta * 0.6) + 1, `meta ${meta}: ${JSON.stringify(cota)}`);
    assert.ok((cota.C || 0) <= Math.ceil(meta * 2.5 * 3 / 60), `C pesa 3/60: ${JSON.stringify(cota)}`);
  }
  const c20 = app.json(`repartirCotaDoAlvo(${base}, 20)`);
  assert.ok(c20.D >= 2, "Português 'perto' (12 itens) não fica sem manutenção: " + JSON.stringify(c20));
  assert.ok(c20.F >= 1, "disciplina no nível ainda recebe manutenção: " + JSON.stringify(c20));
});

test("cota só com disciplinas em reforço ainda fecha a meta", () => {
  const app = appPCPE();
  const cota = app.json(`repartirCotaDoAlvo([
    { disciplina: "A", itens: 7, statusId: "reforco", deficit: 3, novas: 5, errosPendentes: 1 },
    { disciplina: "B", itens: 5, statusId: "reforco", deficit: 2, novas: 5, errosPendentes: 1 },
  ], 14)`);
  assert.equal(soma(cota), 14);
});

test("projeção: sem medida tudo vale o chute; C/E convertido é rotulado HIPÓTESE", () => {
  const app = appPCPE();
  let p = app.json("diagnosticoDoAlvo().projecao");
  assert.ok(Math.abs(p.esperado - 12) < 1e-9);    /* 60 × 0,2 */
  assert.equal(p.confiavel, false);
  responder(app, { disc: "Língua Portuguesa", n: 40, acertos: 36 });
  p = app.json("diagnosticoDoAlvo().projecao");
  assert.match(p.rotulo, /HIPÓTESE/);
  assert.ok(p.esperado > 12);
  assert.ok(p.chancePiso >= 0 && p.chancePiso <= 1);
});

test("plano dirigido da PC-PE usa o alvo; o da PC-AL continua sem alvo", () => {
  const app = appPCPE();
  responder(app, { disc: "Estatística", n: 30, acertos: 12 });
  const plano = app.json("planoEstudoDirigido()");
  assert.ok(plano.alvo, "PC-PE tem alvo");
  const est = plano.foco.find(f => f.disciplina === "Estatística");
  assert.ok(est, JSON.stringify(plano.foco.map(f => f.disciplina)));
  assert.equal(est.alvoStatusId, "reforco");
  /* Ordem por déficit em questões de prova: Português (12 itens, ainda sem
     medida, vale o chute) pesa mais que Estatística (7 itens). A cota do
     reforço é reservada antes, então Estatística recebe a fatia dela. */
  const prio = plano.foco.map(f => f.prioridade);
  assert.deepEqual(prio, [...prio].sort((x, y) => y - x), "maior prioridade (déficit, ×1,5 no reforço) primeiro");
  assert.ok(Math.abs(est.prioridade - est.deficit * 1.5) < 1e-9);
  assert.ok(est.questoesSugeridas >= 2, JSON.stringify(est));
  assert.equal(plano.foco.reduce((s, f) => s + f.questoesSugeridas, 0), plano.metaDiaria,
    "no modo alvo a soma das cotas fecha a meta do dia");

  app.rodar(`APP_STATE.config.concursoFoco = "PCAL"; APP_STATE.config.cargoFoco = "Escrivão";`);
  const pcal = app.json("planoEstudoDirigido()");
  assert.equal(pcal.alvo, null);
  assert.deepEqual(pcal.semQuestoes, []);
});

test("PC-PE não liga a projeção C/E (projecaoCorte)", () => {
  const app = appPCPE();
  responder(app, { disc: "Língua Portuguesa", n: 30, acertos: 20 });
  assert.equal(app.json("projecaoCorte()"), null);
});

test("meta é por edital: a da PC-PE não vaza para outra trilha", () => {
  const app = appPCPE();
  app.rodar(`gravarPrefsAlvo("PCPE", { metaAcertos: 50 });`);
  assert.equal(app.json("metaDoAlvo(editalDoFoco()).meta"), 50);
  assert.deepEqual(app.json(`lerPrefsAlvo("PMBA")`), {});
});

test("data própria já passada não encerra o plano de um edital com data futura", () => {
  const app = appPCPE();
  app.rodar(`APP_STATE.config.dataProva = "2020-01-01";`);
  const cal = app.json("calendarioDaProva()");
  assert.equal(cal.dataProva, "2027-03-07");
  assert.notEqual(cal.fase.id, "encerrada");
  /* data própria futura continua valendo */
  app.rodar(`APP_STATE.config.dataProva = "2099-01-01";`);
  assert.equal(app.json("calendarioDaProva()").dataProva, "2099-01-01");
});

test("cargo não escolhido: o plano não monta o alvo e pede o cargo", () => {
  const app = appPCPE("Escrivão", { confirmar: false });
  const plano = app.json("planoEstudoDirigido()");
  assert.equal(plano.alvo, null);
  assert.equal(plano.alvoCargoPendente, true);
  app.rodar(`confirmarCargoDoAlvo("PCPE", "Escrivão");`);
  const depois = app.json("planoEstudoDirigido()");
  assert.ok(depois.alvo);
  assert.equal(depois.alvo.cargo, "Escrivão");
});

test("Escrivão: meta própria (39, ESTIMATIVA) e 420 classificados; Agente: 44 e 7.200", () => {
  const esc = appPCPE("Escrivão");
  const r = esc.json("metaDoAlvo(editalDoFoco())");
  assert.equal(r.meta, 39);
  assert.equal(r.aprovadosObjetiva, 420);
  const ag = appPCPE("Agente");
  assert.equal(ag.json("metaDoAlvo(editalDoFoco()).aprovadosObjetiva"), 7200);
  assert.equal(ag.json("editalDoFoco().cargoAplicado"), "Agente");
});

test("projeção sem base: confiavel = false até metade do edital medida", () => {
  const app = appPCPE();
  responder(app, { disc: "Língua Portuguesa", n: 40, acertos: 36 });
  assert.equal(app.json("diagnosticoDoAlvo().projecao.confiavel"), false);
  for (const d of ["Estatística", "Raciocínio Lógico-Matemático", "Contabilidade e Análise Financeira", "Direito Penal"]) {
    responder(app, { disc: d, n: 30, acertos: 27 });
  }
  assert.equal(app.json("diagnosticoDoAlvo().projecao.confiavel"), true);
});

test("Jornada troca de mundos quando o aluno troca de cargo", () => {
  const app = appPCPE("Agente");
  const nomes = () => app.json("indiceJornada().mundos.map(m => m.disciplina || m.nome)");
  const agente = JSON.stringify(nomes());
  app.rodar(`APP_STATE.config.cargoFoco = "Escrivão";`);
  const escrivao = JSON.stringify(nomes());
  assert.notEqual(agente, escrivao);
});

test("medalha do branco some em trilha sem desconto", () => {
  const app = appPCPE();
  const ids = app.json(`avaliarMedalhas({ medalhas: {}, stats: {}, fases: {} }).todas.map(m => m.id)`);
  assert.ok(!ids.includes("sangue-frio"));
  app.rodar(`APP_STATE.config.concursoFoco = "PCAL";`);
  const pcal = app.json(`avaliarMedalhas({ medalhas: {}, stats: {}, fases: {} }).todas.map(m => m.id)`);
  assert.ok(pcal.includes("sangue-frio"));
});
