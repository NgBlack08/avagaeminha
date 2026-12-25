/*
 * Memoização do escopo.
 *
 * `questoesDoEscopo()` e `disciplinasDoFoco()` passaram a devolver valores
 * em cache porque `noEscopo()` construía um Set por questão: um render do
 * Raio-X chegava a 51.560 alocações. O ganho é real, mas cache traz um
 * risco que a versão lenta não tinha — devolver resultado velho depois de
 * o aluno trocar de trilha ou de plano.
 *
 * É isso que estes testes fixam: o escopo tem de acompanhar `plano`,
 * `concursoFoco` e o crescimento do banco, nos dois sentidos.
 */

const { test } = require("node:test");
const assert = require("node:assert/strict");
const { criarApp } = require("./harness.js");

const escopo = app => app.json("questoesDoEscopo().length");
const trilhas = app => app.json("Object.keys(EDITAIS)");

/* Referência independente do cache: refaz o filtro na unha. */
const escopoNaUnha = app => app.json(`(() => {
  const base = APP_STATE.config.concursoFoco && EDITAIS[APP_STATE.config.concursoFoco];
  /* Edital com tabela por cargo (PC-PE): o Escrivão troca Contabilidade
     por Arquivologia. Refeito aqui sem passar por editalDoCargo(). */
  const det = base && base.cargosDetalhe && base.cargosDetalhe[APP_STATE.config.cargoFoco];
  const ed = det ? { ...base, ...det } : base;
  const discs = ed ? new Set(Object.keys(ed.itensPorDisciplina)) : null;
  /* Isolamento por origem: trilha com \`concursos\` só vê essas origens, e
     elas ficam fora das demais trilhas. */
  const exclusivos = new Set(Object.values(EDITAIS).flatMap(e => e.concursos || []));
  const origemOk = q => !ed || (ed.concursos ? ed.concursos.includes(q.concurso) : !exclusivos.has(q.concurso));
  /* Caderno reservado ao diagnóstico (q.caderno) e as questões do banco
     que são o mesmo caderno (cadernoDiagnostico.reservaTambem) nunca
     entram no escopo. */
  const reservadas = new Set(Object.values(EDITAIS).flatMap(e => [...((e.cadernoDiagnostico && e.cadernoDiagnostico.reservaTambem) || []), ...(e.reservaOutrasProvas || [])]));
  /* Conteúdo programático (PC-PE): refeito sem passar por foraDoConteudo(). */
  const fora = q => !!(ed && ed.assuntosForaDoEdital) && (ed.questoesForaDoEdital.includes(q.id)
    || ((ed.assuntosForaDoEdital[q.disciplina] || []).includes(q.assunto) && !ed.questoesNoEdital.includes(q.id)));
  return QUESTOES.filter(q => questaoLiberada(q) && !fora(q) && !q.caderno && !reservadas.has(q.id) && (!discs || discs.has(q.disciplina)) && origemOk(q)).length;
})()`);

test("o escopo em cache é igual ao filtro refeito na unha", () => {
  const app = criarApp();
  for (const plano of ["gratuito", "completo"]) {
    for (const foco of [null, ...trilhas(app)]) {
      app.rodar(`APP_STATE.config.plano = ${JSON.stringify(plano)};
                 APP_STATE.config.concursoFoco = ${JSON.stringify(foco)};`);
      assert.equal(escopo(app), escopoNaUnha(app), `divergiu em ${plano}/${foco}`);
    }
  }
});

test("trocar de trilha invalida o cache, e voltar também", () => {
  const app = criarApp();
  const [a, b] = trilhas(app);
  app.rodar(`APP_STATE.config.plano = "completo";`);

  app.rodar(`APP_STATE.config.concursoFoco = ${JSON.stringify(a)};`);
  const naTrilhaA = escopo(app);
  app.rodar(`APP_STATE.config.concursoFoco = ${JSON.stringify(b)};`);
  const naTrilhaB = escopo(app);

  assert.notEqual(naTrilhaA, naTrilhaB, "as duas trilhas precisam ter escopos distintos");

  /* O caminho de volta é o que um cache mal invalidado erra: ir de A para
     B costuma funcionar por acaso na primeira troca. */
  app.rodar(`APP_STATE.config.concursoFoco = ${JSON.stringify(a)};`);
  assert.equal(escopo(app), naTrilhaA, "voltar para a trilha anterior devolveu escopo velho");
  app.rodar(`APP_STATE.config.concursoFoco = null;`);
  assert.equal(escopo(app), escopoNaUnha(app), "sem trilha o escopo é o banco liberado inteiro");
});

test("mudar de plano invalida o cache", () => {
  const app = criarApp();
  app.rodar(`APP_STATE.config.concursoFoco = null;`);

  app.rodar(`APP_STATE.config.plano = "gratuito";`);
  const gratuito = escopo(app);
  app.rodar(`APP_STATE.config.plano = "completo";`);
  const completo = escopo(app);

  assert.ok(completo > gratuito, "o plano completo precisa liberar mais que a amostra");
  /* Rebaixamento: é o caso do bug de perfil ilegível que já derrubou
     assinante para "gratuito" em produção. O escopo tem de acompanhar. */
  app.rodar(`APP_STATE.config.plano = "gratuito";`);
  assert.equal(escopo(app), gratuito, "rebaixar o plano manteve o escopo do completo");
});

test("lote novo entra no escopo sem reiniciar o app", () => {
  const app = criarApp();
  app.rodar(`APP_STATE.config.plano = "completo"; APP_STATE.config.concursoFoco = null;`);
  const antes = escopo(app);

  app.rodar(`QUESTOES.push({ ...QUESTOES[0], id: "ZZ-999" });`);
  assert.equal(escopo(app), antes + 1, "questão acrescentada depois do primeiro cálculo ficou de fora");
});

test("disciplinasDoFoco acompanha a trilha", () => {
  const app = criarApp();
  const [a] = trilhas(app);
  app.rodar(`APP_STATE.config.concursoFoco = null;`);
  assert.equal(app.json("disciplinasDoFoco()"), null, "sem trilha não há recorte de disciplina");

  app.rodar(`APP_STATE.config.concursoFoco = ${JSON.stringify(a)};`);
  assert.equal(
    app.json("disciplinasDoFoco().size"),
    app.json(`Object.keys(EDITAIS[${JSON.stringify(a)}].itensPorDisciplina).length`));
});

/* ---------------- cache de expressões do detector ---------------- */

test("reTermo reaproveita a expressão sem vazar lastIndex", () => {
  const app = criarApp();
  /* Mesma chamada, mesmo objeto: é o que dispensa 257.800 `new RegExp`. */
  assert.equal(app.json(`reTermo("sempre","i") === reTermo("sempre","i")`), true);

  /* Com flag "g" a expressão guarda posição. Reaproveitar sem zerar faria
     a segunda passagem começar do meio do texto e pular ocorrências. */
  const texto = "sempre e sempre de novo";
  const repetido = app.json(`(() => {
    const t = ${JSON.stringify(texto)};
    const saidas = new Set();
    for (let i = 0; i < 20; i++) saidas.add(t.replace(reTermo("sempre","gi"), "[$1]"));
    return [...saidas];
  })()`);
  assert.equal(repetido.length, 1, "a mesma substituição deu resultados diferentes entre chamadas");
  assert.equal(repetido[0], "[sempre] e [sempre] de novo");

  /* `.test()` repetido com "g" é o uso que mais quebra com cache. */
  const testes = app.json(`(() => {
    const r = [];
    for (let i = 0; i < 5; i++) r.push(reTermo("sempre","gi").test("sempre"));
    return r;
  })()`);
  assert.deepEqual(testes, [true, true, true, true, true], "test() com \"g\" alternou por lastIndex retido");
});

/* Trilha PM-BA (FCC/IBFC, múltipla escolha). Divide nomes de disciplina com
   a PC-AL — Português, Direito Penal, Constitucional... —, e só o recorte
   por disciplina misturaria as duas bancas. */
test("PM-BA e PC-AL não trocam questões, mesmo nas disciplinas em comum", () => {
  const app = criarApp();
  app.rodar(`APP_STATE.config.plano = "completo";`);

  app.rodar(`APP_STATE.config.concursoFoco = "PMBA";`);
  const naPmba = app.json("questoesDoEscopo().map(q => q.concurso)");
  assert.ok(naPmba.length > 0, "a trilha PM-BA precisa ter questões");
  assert.deepEqual([...new Set(naPmba)], ["PMBA"], "a PM-BA só pode ver questões de origem PMBA");
  assert.equal(app.json("questoesDoEscopo().every(q => q.tipo === 'ME')"), true, "a PM-BA é só múltipla escolha");

  for (const outra of ["PCAL", "SESAUAL_FISIO"]) {
    app.rodar(`APP_STATE.config.concursoFoco = ${JSON.stringify(outra)};`);
    assert.equal(app.json("questoesDoEscopo().filter(q => q.concurso === 'PMBA').length"), 0,
      `questão da PM-BA vazou para ${outra}`);
  }
});

test("trilhasDaQuestao respeita o isolamento", () => {
  const app = criarApp();
  const pm = app.json("trilhasDaQuestao(QUESTOES.find(q => q.concurso === 'PMBA')).map(e => e.id)");
  assert.deepEqual(pm, ["PMBA"]);
  const pc = app.json("trilhasDaQuestao(QUESTOES.find(q => q.concurso !== 'PMBA' && q.disciplina === 'Direito Penal')).map(e => e.id)");
  assert.ok(!pc.includes("PMBA"), "questão CEBRASPE de Direito Penal não pode cair na PM-BA");
});

test("o formato padrão acompanha a trilha", () => {
  const app = criarApp();
  app.rodar(`APP_STATE.config.concursoFoco = "PMBA";`);
  assert.equal(app.json("formatoPadrao()"), "ME");
  app.rodar(`APP_STATE.config.concursoFoco = "PCAL";`);
  assert.equal(app.json("formatoPadrao()"), "CE");
  app.rodar(`APP_STATE.config.concursoFoco = null;`);
  assert.equal(app.json("formatoPadrao()"), "CE");
});

test("a projeção de corte da CEBRASPE não é aplicada à PM-BA", () => {
  const app = criarApp();
  app.rodar(`APP_STATE.config.concursoFoco = "PMBA";`);
  assert.equal(app.json("projecaoCorte()"), null);
});

test("trocar de cargo invalida o cache quando o edital tem tabela por cargo (PC-PE)", () => {
  const app = criarApp();
  app.rodar(`APP_STATE.config.plano = "completo"; APP_STATE.config.concursoFoco = "PCPE";
             APP_STATE.config.cargoFoco = "Agente";`);
  const agente = escopo(app);
  assert.equal(agente, escopoNaUnha(app));
  assert.ok(app.json(`disciplinasDoFoco().has("Contabilidade e Análise Financeira")`));
  app.rodar(`APP_STATE.config.cargoFoco = "Escrivão";`);
  const escrivao = escopo(app);
  assert.equal(escrivao, escopoNaUnha(app));
  assert.ok(app.json(`disciplinasDoFoco().has("Arquivologia")`));
  assert.ok(!app.json(`disciplinasDoFoco().has("Contabilidade e Análise Financeira")`));
  assert.notEqual(agente, escrivao);
});

/* Decisão do usuário, 25/12/2026: a trilha PC-PE só tem questão do conteúdo
   programático do edital (22.2.3 e 22.2.5). */
test("PC-PE só traz o conteúdo programático, em todas as portas da trilha", () => {
  const app = criarApp();
  app.rodar(`APP_STATE.config.plano = "completo"; APP_STATE.config.concursoFoco = "PCPE";`);
  for (const cargo of ["Agente", "Escrivão"]) {
    app.rodar(`APP_STATE.config.cargoFoco = ${JSON.stringify(cargo)};`);
    const ids = new Set(app.json("questoesDoEscopo().map(q => q.id)"));
    const assuntos = new Set(app.json("questoesDoEscopo().map(q => q.disciplina + '|' + q.assunto)"));
    for (const a of ["TI e Segurança Cibernética|Linguagem SQL", "Estatística|Testes de hipóteses", "Estatística|Distribuição normal",
      "Direito Penal|Concurso de pessoas", "Processo Penal|Nulidades"]) assert.equal(assuntos.has(a), false, `${cargo}: ${a} não consta do edital`);
    /* assunto misto: Linux sai, Windows fica */
    assert.equal(ids.has("TI-011"), false);
    assert.equal(ids.has("TI-060"), true);
    /* exceção dentro de assunto excluído, e improbidade (item 9.4), que a
       marca foraEdital da PC-AL não pode tirar */
    assert.equal(ids.has("TI-413"), true);
    assert.equal(ids.has("DA-004"), true);
    assert.equal(app.json("foraDoEditalAtivo(QUESTOES_POR_ID.get('DA-004'))"), false);
    const fora = "QUESTOES.filter(q => foraDoConteudo(q, EDITAIS.PCPE)).map(q => q.id)";
    const excluidas = new Set(app.json(fora));
    assert.ok(excluidas.size > 700);
    for (const porta of ["questoesDoEscopo()", "filtrarQuestoes({})", "indiceJornada().mundos.flatMap(m => m.fases.flatMap(f => f.qids)).map(id => ({ id }))"]) {
      assert.deepEqual(app.json(`(${porta}).map(q => q.id)`).filter(id => excluidas.has(id)), [], `${cargo}: ${porta}`);
    }
  }
  /* nada some do banco completo, nem das outras trilhas */
  assert.ok(app.json("filtrarQuestoes({ todoOBanco: true }).some(q => q.id === 'TI-011')"));
  app.rodar(`APP_STATE.config.concursoFoco = "PCAL"; APP_STATE.config.cargoFoco = null;`);
  assert.ok(app.json("questoesDoEscopo().some(q => q.id === 'TI-011')"));
  assert.equal(app.json("foraDoEditalAtivo(QUESTOES_POR_ID.get('DA-004'))"), true);
});
