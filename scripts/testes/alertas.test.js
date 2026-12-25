/*
 * Alertas, questão do dia e frases (js/alertas-engine.js), decisões de
 * 05/12/2026.
 *
 * Fixa os riscos que o crítico apontou no plano de motivação:
 *  - alerta em excesso (spam) e alerta na véspera ou no dia da prova;
 *  - dica antes da resposta contaminando a medida de primeira tentativa;
 *  - frase que soa como promessa de aprovação ou de salário;
 *  - sequência de dias calculada em UTC (estudo às 22h contava amanhã);
 *  - telemetria levando dado de desempenho.
 */

const { test } = require("node:test");
const assert = require("node:assert/strict");
const { criarApp } = require("./harness.js");

const DIA = 86400000;
const iso = t => {
  const d = new Date(t);
  const p = n => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
};

/* Trilha com data própria a `diasAteProva` dias. */
function app({ trilha = "PCAL", diasAteProva = 90, cargo = null } = {}) {
  const a = criarApp();
  a.rodar(`APP_STATE.config.plano = "completo";
           APP_STATE.config.concursoFoco = ${JSON.stringify(trilha)};
           ${cargo ? `APP_STATE.config.cargoFoco = ${JSON.stringify(cargo)}; confirmarCargoDoAlvo(${JSON.stringify(trilha)}, ${JSON.stringify(cargo)});` : ""}
           APP_STATE.config.dataProva = ${JSON.stringify(iso(Date.now() + diasAteProva * DIA))};
           APP_STATE.respostas = {}; APP_STATE.sessoes = [];`);
  return a;
}
/* Uma resposta em `quando` numa questão qualquer da trilha. */
function responderEm(a, quando, n = 1) {
  a.rodar(`(() => {
    const qs = questoesDoEscopo().filter(q => !APP_STATE.respostas[q.id]).slice(0, ${n});
    for (const q of qs) APP_STATE.respostas[q.id] = [{ resposta: q.gabarito, correta: true, data: ${quando}, tempoMs: 20000 }];
  })()`);
}
const ids = (a, agora) => a.json(`candidatosDeAlerta({ agora: ${agora} }).map(c => c.id)`);

test("diaLocal e streak usam o fuso local: estudo às 22h30 conta no próprio dia", () => {
  const a = app();
  const noite = new Date(2026, 11, 4, 22, 30).getTime(); /* 04/12, 22h30 local */
  assert.equal(a.chamar("diaLocal", noite), "2026-12-04");
  /* Duas noites seguidas viram dois dias seguidos, não um dia repetido. */
  const ontemNoite = Date.now() - DIA;
  const d = new Date(ontemNoite); d.setHours(22, 30, 0, 0);
  const h = new Date(); h.setHours(0, 5, 0, 0); /* hoje, 00h05 */
  responderEm(a, d.getTime());
  responderEm(a, Math.min(Date.now(), h.getTime()));
  assert.equal(a.json("calcularStreak()").atual, 2);
});

test("A: 3 dias parado gera alerta de pausa; 7 dias muda para o tom de retomada", () => {
  const a = app();
  responderEm(a, Date.now() - 4 * DIA);
  const c = a.json(`candidatosDeAlerta({}).find(c => c.id === "A")`);
  assert.ok(c);
  assert.match(c.titulo, /Retome com 10 questões/);
  assert.match(c.texto, /Faz 4 dias desde sua última resposta/);
  assert.doesNotMatch(c.texto, /minutos/, "sem estimativa de tempo sem base");
  assert.doesNotMatch(c.texto, /zerou|perdeu|culpa/i);

  const b = app();
  responderEm(b, Date.now() - 9 * DIA);
  assert.equal(b.json(`candidatosDeAlerta({}).find(c => c.id === "A").titulo`), "Pausas acontecem");
});

test("sem pausa (respondeu ontem) não há alerta A", () => {
  const a = app();
  responderEm(a, Date.now() - DIA);
  assert.ok(!ids(a, Date.now()).includes("A"));
});

test("silêncio na véspera e no dia da prova, mesmo parado há dias", () => {
  for (const dias of [0, 1]) {
    const a = app({ diasAteProva: dias });
    responderEm(a, Date.now() - 6 * DIA);
    assert.deepEqual(ids(a, Date.now()).filter(i => i !== "F"), [], `D-${dias}`);
  }
  /* D-2 já pode avisar */
  const b = app({ diasAteProva: 2 });
  responderEm(b, Date.now() - 6 * DIA);
  assert.ok(ids(b, Date.now()).includes("A"));
});

test("limite: 1 alerta de cada tipo por semana", () => {
  const a = app();
  a.rodar("APP_STATE.config.metaDiaria = 200"); /* sem alerta B de ritmo no caminho */
  responderEm(a, Date.now() - 5 * DIA);
  const agora = Date.now();
  assert.equal(a.json(`alertaDaVez({ agora: ${agora} })?.id`), "A");
  assert.equal(a.json(`alertaDaVez({ agora: ${agora + 3600e3} })`), null);
  assert.equal(a.json(`alertaDaVez({ agora: ${agora + 8 * DIA} })?.id`), "A");
});

test("'lembrar em 3 dias' adia só aquele alerta", () => {
  const a = app();
  responderEm(a, Date.now() - 5 * DIA);
  const agora = Date.now();
  a.rodar(`responderAlerta("A", "adiar", ${agora})`);
  assert.equal(a.json(`alertaDaVez({ agora: ${agora + DIA} })`), null);
});

test("3 dispensas seguidas silenciam tudo por 7 dias; agir zera a contagem", () => {
  const a = app();
  const agora = Date.now();
  a.rodar(`responderAlerta("A", "dispensar", ${agora}); responderAlerta("B", "dispensar", ${agora});`);
  a.rodar(`responderAlerta("C", "replanejar", ${agora})`);
  assert.equal(a.json("lerEstadoAlertas().dispensasSeguidas"), 0);
  a.rodar(`for (const x of ["A","B","E"]) responderAlerta(x, "dispensar", ${agora});`);
  assert.ok(a.json("lerEstadoAlertas().silencioAte") >= agora + 7 * DIA - 1);
  responderEm(a, Date.now() - 5 * DIA);
  assert.equal(a.json(`alertaDaVez({ agora: ${agora + DIA} })`), null);
});

test("F: prazo de inscrição da PC-PE avisado de 3 dias antes até o dia, com a fonte", () => {
  const a = app({ trilha: "PCPE", cargo: "Agente" });
  const antes = Date.parse("2026-12-12T12:00:00");
  const perto = Date.parse("2026-12-14T12:00:00");
  const dia = Date.parse("2026-12-16T09:00:00");
  assert.ok(!ids(a, antes).includes("F"));
  const f = a.json(`candidatosDeAlerta({ agora: ${perto} }).find(c => c.id === "F")`);
  assert.match(f.titulo, /Fim das inscrições: faltam 2 dias/);
  assert.match(f.texto, /Anexo I/);
  assert.match(a.json(`candidatosDeAlerta({ agora: ${dia} }).find(c => c.id === "F").titulo`), /^Hoje/);
});

test("E: sem simulado completo até D-30; um simulado de ≥ 80% dos itens desliga", () => {
  const a = app({ diasAteProva: 20 });
  assert.ok(ids(a, Date.now()).includes("E"));
  a.rodar(`APP_STATE.sessoes = [{ data: Date.now(), n: 10, acertos: 5, erros: 5, brancos: 0, liquida: 0 }]`);
  assert.ok(ids(a, Date.now()).includes("E"), "10 questões não é simulado completo");
  a.rodar(`(() => { const t = Object.values(editalDoFoco().itensPorDisciplina).reduce((s, n) => s + n, 0);
    const ed = editalDoFoco(), alvo = ed.formatoProva || ed.formato || "CE", outro = alvo === "ME" ? "CE" : "ME";
    APP_STATE.sessoes.push({ data: Date.now(), n: Math.ceil(0.8 * t), acertos: 1, erros: 1, brancos: 0, liquida: 0 });
    APP_STATE.sessoes.push({ data: Date.now(), n: t, acertos: 1, erros: 1, brancos: 0, liquida: 0, formato: outro });
    APP_STATE.sessoes.push({ data: Date.now(), n: t, acertos: 1, erros: 1, brancos: 0, liquida: 0, formato: "misto" }); })()`);
  assert.ok(ids(a, Date.now()).includes("E"), "sessão sem formato, em outro formato ou mista não é simulado da prova");
  a.rodar(`(() => { const t = Object.values(editalDoFoco().itensPorDisciplina).reduce((s, n) => s + n, 0);
    const ed = editalDoFoco();
    APP_STATE.sessoes.push({ data: Date.now(), n: Math.ceil(0.8 * t), acertos: 1, erros: 1, brancos: 0, liquida: 0, formato: ed.formatoProva || ed.formato || "CE" }); })()`);
  assert.ok(!ids(a, Date.now()).includes("E"));
  /* longe da prova, não cobra simulado */
  assert.ok(!ids(app({ diasAteProva: 60 }), Date.now()).includes("E"));
});

test("E na PC-PE: só simulado A–E conta; C/E de 60 e prova em branco não desligam", () => {
  const a = app({ trilha: "PCPE", diasAteProva: 20 });
  const sessao = extra => `APP_STATE.sessoes.push(Object.assign({ data: Date.now(), n: 60, acertos: 30, erros: 30, brancos: 0, liquida: 0 }, ${JSON.stringify(extra)}))`;
  assert.ok(ids(a, Date.now()).includes("E"));
  assert.match(a.json(`candidatosDeAlerta({ agora: Date.now() }).find(c => c.id === "E").texto`), /prova oficial do Modo Prova \(até 60 questões de múltipla escolha\)/);
  a.rodar(sessao({ formato: "CE" }));
  assert.ok(ids(a, Date.now()).includes("E"), "60 C/E não simula a prova A–E");
  a.rodar(sessao({ formato: "ME", acertos: 0, erros: 0, brancos: 60 }));
  assert.ok(ids(a, Date.now()).includes("E"), "prova encerrada em branco não conta");
  a.rodar(sessao({ formato: "ME", n: 48, acertos: 24, erros: 24 }));
  assert.ok(!ids(a, Date.now()).includes("E"), "48 A–E respondidas (80%) desligam");
});

test("Simulado e prova oficial da PC-PE abrem em A–E; o Banco segue em C/E", () => {
  const a = app({ trilha: "PCPE" });
  assert.equal(a.json(`formatoPadraoSimulado()`), "ME");
  assert.equal(a.json(`formatoPadrao()`), "CE");
  assert.equal(a.json(`montarProvaOficial().questoes.every(q => q.tipo === "ME")`), true);
  const b = app({ trilha: "PCAL" });
  assert.equal(b.json(`formatoPadraoSimulado()`), "CE");
});

test("formatoDaSessao: ME, CE, misto e vazio", () => {
  const a = app();
  assert.equal(a.json(`formatoDaSessao([{ tipo: "ME" }, { tipo: "ME" }])`), "ME");
  assert.equal(a.json(`formatoDaSessao([{ tipo: "CE" }, {}])`), "CE");
  assert.equal(a.json(`formatoDaSessao([{ tipo: "ME" }, { tipo: "CE" }])`), "misto");
  assert.equal(a.json(`formatoDaSessao([])`), null);
});

test("todo alerta oferece as 4 saídas", () => {
  const a = app();
  const s = a.json(`saidasDoAlerta({ id: "A", acao10: "revisao" }).map(x => x.acao)`);
  assert.deepEqual(s, ["acao10", "replanejar", "meta", "alvo"]);
});

test("o 'porquê' do compromisso aparece no alerta de pausa e é cortado em 200", () => {
  const a = app();
  a.rodar(`gravarCompromisso("PCAL", { porque: ${JSON.stringify("x".repeat(250))}, quando: " 19h ", planoB: "" })`);
  const c = a.json(`lerCompromisso("PCAL")`);
  assert.equal(c.porque.length, 200);
  assert.equal(c.quando, "19h");
  responderEm(a, Date.now() - 4 * DIA);
  assert.match(a.json(`candidatosDeAlerta({}).find(c => c.id === "A").texto`), /Você escreveu/);
  a.rodar(`gravarCompromisso("PCAL", { porque: "", quando: "", planoB: "" })`);
  assert.equal(a.json(`lerCompromisso("PCAL")`), null);
});

test("questão do dia: da trilha ativa, estável no dia, fora das últimas 48 h", () => {
  const a = app();
  const r1 = a.json(`(() => { const r = questaoDoDia(); return r && { id: r.q.id, disc: r.q.disciplina, feita: r.feita }; })()`);
  assert.ok(r1);
  assert.ok(a.json(`questoesDoEscopo().some(q => q.id === ${JSON.stringify(r1.id)})`), "fora da trilha");
  assert.equal(a.json(`questaoDoDia().q.id`), r1.id, "mudou no mesmo dia");
  /* respondida hoje = feita, e continua a mesma */
  a.rodar(`APP_STATE.respostas[${JSON.stringify(r1.id)}] = [{ resposta: "C", correta: true, data: Date.now(), tempoMs: 20000 }]`);
  assert.equal(a.json(`questaoDoDia().feita`), true);
  /* dia seguinte: outra escolha, e nunca a respondida nas últimas 48 h */
  const amanha = Date.now() + DIA;
  assert.notEqual(a.json(`questaoDoDia(${amanha}).q.id`), r1.id);
});

test("questão do dia não troca de trilha: PC-PE não recebe questão de fora do escopo", () => {
  const a = app({ trilha: "PCPE", cargo: "Agente" });
  const r = a.json(`(() => { const r = questaoDoDia(); return r && r.q.id; })()`);
  assert.ok(r);
  assert.ok(a.json(`questoesDoEscopo().some(q => q.id === ${JSON.stringify(r)})`));
});

test("questão do dia usa o modo 'dia', que não traz destaque de estratégia antes da resposta", () => {
  const fs = require("fs");
  const path = require("path");
  const fonte = fs.readFileSync(path.join(__dirname, "..", "..", "js", "app.js"), "utf8");
  assert.ok(/modo === "reteste" \|\| modo === "dia" \? null : destaqueDaQuestao/.test(fonte));
});

test("frases: nada de promessa; remuneração e vagas só com o item do edital", () => {
  const a = app({ trilha: "PCPE", cargo: "Agente" });
  const fr = a.json(`frasesDisponiveis().map(f => f.texto)`);
  for (const t of fr) assert.doesNotMatch(t, /garant|aprova(do|ção) certa|vai passar|com certeza|quem desistiu/i, t);
  const rem = fr.find(t => /R\$/.test(t));
  assert.ok(rem && /itens 2\.1 e 2\.3/.test(rem));
  const vag = fr.find(t => /vagas de Agente/.test(t));
  assert.ok(vag && /item 4\.1/.test(vag) && /1\.200/.test(vag));
  /* aluno novo: nenhuma frase com número de progresso inventado */
  assert.ok(!fr.some(t => /Há 30 dias eram/.test(t)));
  /* trilha sem remuneração cadastrada: nenhuma frase de salário */
  const b = app();
  assert.ok(!b.json(`frasesDisponiveis().map(f => f.texto)`).some(t => /R\$/.test(t)));
});

test("véspera (D-3 a D-1) e depois da prova; desfecho fica só neste aparelho", () => {
  assert.equal(app({ diasAteProva: 2 }).json("momentoDaProva()"), "vespera");
  assert.equal(app({ diasAteProva: 10 }).json("momentoDaProva()"), null);
  /* Sem trilha: a data do edital (futura) não vence a data própria passada. */
  const a = app({ trilha: null, diasAteProva: -1 });
  assert.equal(a.json("momentoDaProva()"), "depois");
  a.rodar(`gravarDesfecho("PCAL", "2026-12-06", "nao-fez")`);
  assert.equal(a.json(`lerDesfecho("PCAL", "2026-12-06").fez`), "nao-fez");
});

test("telemetria do alerta leva só o tipo e a ação", () => {
  const a = app();
  a.logar("u1");
  const chamadas = [];
  a.ctx.__rpc = (nome, args) => { chamadas.push(args); return Promise.resolve({}); };
  a.rodar(`supa.rpc = (n, x) => __rpc(n, x);`);
  a.rodar(`registrarAlerta("alerta_acao", "D", "replanejar")`);
  assert.equal(chamadas.length, 1);
  assert.equal(chamadas[0].p_tipo, "alerta_acao");
  assert.equal(chamadas[0].p_detalhe, "D|replanejar");
});

/* ---- Achados do crítico e do professor-banca (05/12/2026) ---- */

test("adiar depois de exibir: o alerta volta em 3 dias, não em 7", () => {
  const a = app();
  a.rodar("APP_STATE.config.metaDiaria = 200");
  responderEm(a, Date.now() - 5 * DIA);
  const agora = Date.now();
  assert.equal(a.json(`alertaDaVez({ agora: ${agora} })?.id`), "A");
  a.rodar(`responderAlerta("A", "adiar", ${agora})`);
  assert.equal(a.json(`alertaDaVez({ agora: ${agora + 2 * DIA} })`), null);
  assert.equal(a.json(`alertaDaVez({ agora: ${agora + 3 * DIA + 3600e3} })?.id`), "A");
});

test("F: o aviso da inscrição não cala o do pagamento; 'Já resolvi' passa ao próximo prazo", () => {
  const a = app({ trilha: "PCPE", cargo: "Agente" });
  const d13 = Date.parse("2026-12-13T12:00:00");
  const d15 = Date.parse("2026-12-15T12:00:00");
  const d17 = Date.parse("2026-12-17T12:00:00");
  assert.equal(a.json(`alertaDaVez({ agora: ${d13} })?.chave`), "F:inscricao");
  a.rodar(`responderAlerta("F:inscricao", "resolvido", ${d13})`);
  assert.equal(a.json(`alertaDaVez({ agora: ${d15} })?.chave`), "F:pagamento");
  /* sem "Já resolvi", mas com a inscrição vencida, o pagamento aparece */
  const b = app({ trilha: "PCPE", cargo: "Agente" });
  b.rodar(`alertaDaVez({ agora: ${d13} })`);
  assert.equal(b.json(`alertaDaVez({ agora: ${d17} })?.chave`), "F:pagamento");
  assert.equal(b.json("lerEstadoAlertas().dispensasSeguidas"), 0);
});

test("F não entra no silêncio das 3 dispensas", () => {
  const a = app({ trilha: "PCPE", cargo: "Agente" });
  const d14 = Date.parse("2026-12-14T12:00:00");
  a.rodar(`for (const x of ["A","B","C"]) responderAlerta(x, "dispensar", ${d14 - DIA});`);
  assert.equal(a.json(`alertaDaVez({ agora: ${d14} })?.id`), "F");
});

test("questão do dia na PC-PE: sem fora do edital, revogada, discutível, outra banca ou assunto que o edital PE não cobra", () => {
  const a = app({ trilha: "PCPE", cargo: "Agente" });
  const ruins = a.json(`(() => {
    const ed = editalDoFoco(), out = [];
    for (let i = 0; i < 40; i++) {
      const r = questaoDoDia(${Date.now()} + i * ${DIA});
      if (!r) continue;
      const q = r.q, fora = (ed.assuntosForaDoEdital[q.disciplina] || []).includes(q.assunto);
      if (foraDoEditalAtivo(q, ed) || (q.vigencia && q.vigencia !== "vigente") || q.discutivel || fora || ORIGEM_OUTRA_BANCA.test(q.origem || "")) out.push(q.id);
    }
    return out;
  })()`);
  assert.deepEqual(ruins, []);
  /* filtros diretos */
  assert.equal(a.json(`questaoServeParaODia({ disciplina: "TI e Segurança Cibernética", assunto: "Linguagem SQL", origem: "CEBRASPE" }, editalDoFoco())`), false);
  assert.equal(a.json(`questaoServeParaODia({ disciplina: "Raciocínio Lógico-Matemático", assunto: "x", origem: "FUNDATEC 2020" }, editalDoFoco())`), false);
  assert.equal(a.json(`questaoServeParaODia({ disciplina: "Direito Penal", assunto: "x", origem: "CEBRASPE", vigencia: "revogada" }, editalDoFoco())`), false);
});

test("questão do dia refaz a escolha quando o cargo muda no mesmo dia", () => {
  const a = app({ trilha: "PCPE", cargo: "Agente" });
  a.rodar("questaoDoDia()");
  const salvo = a.json(`JSON.parse(localStorage.getItem(chaveQuestaoDoDia()))`);
  assert.equal(salvo.cargo, "Agente");
  a.rodar(`APP_STATE.config.cargoFoco = "Escrivão"; confirmarCargoDoAlvo("PCPE", "Escrivão"); questaoDoDia();`);
  assert.equal(a.json(`JSON.parse(localStorage.getItem(chaveQuestaoDoDia())).cargo`), "Escrivão");
});

test("frase de vagas e remuneração só com cargo confirmado", () => {
  const a = app({ trilha: "PCPE" }); /* cargo não confirmado */
  assert.ok(!a.json(`frasesDisponiveis().map(f => f.texto)`).some(t => /vagas|R\$/.test(t)));
});

test("texto de projeção não ensina a mirar no piso: cita o corte da redação (8.11.7)", () => {
  const a = app({ trilha: "PCPE", cargo: "Agente" });
  const t = a.json("textoCorteObjetiva(editalDoFoco())");
  assert.match(t, /8\.11\.7/);
  assert.match(t, /mínimo na objetiva é de 30 acertos \(itens 8\.11\.2 e 8\.11\.4\)/);
  assert.match(t, /classificação na objetiva \(item 8\.11\.7\)/);
  /* O corte de 2023 fica no detalhe, não no texto do alerta (revisão de 05/12). */
  assert.doesNotMatch(t, /42|2023/);
  assert.match(a.json("detalheCorteObjetiva(editalDoFoco())"), /7\.200 mais bem classificados.*8\.11\.7\.7.*tinha 42 acertos \(Edital nº 5 da PC-PE 2023, de 1º\/4\/2024\)/);
  const e = app({ trilha: "PCPE", cargo: "Escrivão" });
  assert.match(e.json("detalheCorteObjetiva(editalDoFoco())"), /420 mais bem classificados.*tinha 37 acertos.*Em 2026 o número de vagas mudou, então o corte deve ser outro\./);
  /* sem cargo confirmado: só a regra, sem número de outro cargo */
  const s = app({ trilha: "PCPE" });
  assert.equal(s.json("cargoPendenteDoAlvo(editalDoFoco())"), true);
  const ds = s.json("detalheCorteObjetiva(editalDoFoco())");
  assert.match(ds, /8\.11\.7\.7/);
  assert.doesNotMatch(ds, /7\.200|420|42|37|2023/);
  assert.equal(e.json("editalDoFoco().fonteFormato"), "edital, itens 7.1.3 e 7.5");
});

test("A com 3 revisões vencidas: título, texto e botão dizem o mesmo número", () => {
  const a = app();
  responderEm(a, Date.now() - 4 * DIA);
  const c = a.json(`(() => { const p = planoEstudoDirigido(); p.devidasSRS = 3; return candidatosDeAlerta({ plano: p }).find(c => c.id === "A"); })()`);
  assert.equal(c.titulo, "Retome com 3 questões");
  assert.match(c.texto, /3 revisões vencidas/);
  assert.equal(a.json(`saidasDoAlerta(${JSON.stringify(c)})[0].rotulo`), "Fazer 3 revisões");
});

test("fimDoPrazo aceita minutos e usa o horário de Brasília", () => {
  const a = app();
  assert.equal(a.json(`fimDoPrazo({ data: "2026-12-16", hora: "18h30" })`), Date.parse("2026-12-16T18:30:00-03:00"));
  assert.equal(a.json(`fimDoPrazo({ data: "2026-12-16" })`), null);
});

/* ---- Revisão do usuário com o parecer externo (05/12/2026) ---- */

test("'lembrar em 3 dias' no 4º dia encontra o A do 7º dia, já no tom de pausa longa", () => {
  const a = app();
  a.rodar("APP_STATE.config.metaDiaria = 200");
  const agora = Date.now();
  responderEm(a, agora - 4 * DIA);
  const d4 = a.json(`alertaDaVez({ agora: ${agora} })`);
  assert.equal(d4.titulo, "Retome com 10 questões");
  a.rodar(`responderAlerta("A", "adiar", ${agora})`);
  assert.equal(a.json(`alertaDaVez({ agora: ${agora + 2 * DIA} })`), null);
  const d7 = a.json(`alertaDaVez({ agora: ${agora + 3 * DIA + 3600e3} })`);
  assert.equal(d7.id, "A");
  assert.equal(d7.titulo, "Pausas acontecem");
  assert.match(d7.texto, /Você pode atualizar o plano a partir de hoje/);
  /* e não volta de novo no dia seguinte */
  assert.equal(a.json(`alertaDaVez({ agora: ${agora + 4 * DIA + 3600e3} })`), null);
});

test("F: depois das 18h de Brasília do último dia, a inscrição sai e entra o próximo prazo", () => {
  const a = app({ trilha: "PCPE", cargo: "Agente" });
  const antes18 = Date.parse("2026-12-16T17:30:00-03:00");
  const depois18 = Date.parse("2026-12-16T18:30:00-03:00");
  const f = a.json(`candidatosDeAlerta({ agora: ${antes18} }).find(c => c.id === "F")`);
  assert.equal(f.sub, "inscricao");
  assert.match(f.titulo, /^Hoje: fim das inscrições/);
  assert.match(f.texto, /às 18h, no horário de Brasília/);
  const g = a.json(`candidatosDeAlerta({ agora: ${depois18} }).find(c => c.id === "F")`);
  assert.notEqual(g && g.sub, "inscricao");
  assert.equal(g.sub, "pagamento");
  /* prazo sem hora vale o dia todo */
  const p = a.json(`candidatosDeAlerta({ agora: ${Date.parse("2026-12-18T22:00:00-03:00")} }).find(c => c.id === "F")`);
  assert.equal(p.sub, "pagamento");
});

test("pós-prova com datas reais: depois da PC-PE não sugere prova já passada nem outra família", () => {
  const a = app({ trilha: "PCPE", cargo: "Agente" });
  const hoje = "2027-03-10";
  /* Hoje nenhum edital policial do app tem prova depois da PC-PE: a tela
     oferece "Escolher novo alvo". Se um edital novo entrar, este teste
     obriga a conferir a sugestão. */
  assert.equal(a.json(`proximoAlvoSugerido(EDITAIS.PCPE, ${JSON.stringify(hoje)})`), null);
  /* na véspera da PC-AL, a PC-AL ainda conta como prova à frente */
  assert.equal(a.json(`proximoAlvoSugerido(EDITAIS.PCPE, "2026-12-05")?.id`), "PCAL");
  /* fora da família policial, nenhuma sugestão */
  const fisio = a.json(`Object.values(EDITAIS).find(e => !(e.itensPorDisciplina || {})["Direito Penal"])?.id`);
  assert.ok(fisio, "há edital fora da família policial (SESAU)");
  assert.equal(a.json(`proximoAlvoSugerido(EDITAIS[${JSON.stringify(fisio)}], "2026-11-02")`), null);
});

test("textos revisados: E cita o formato do edital; frase de descanso; C com 'até 20'", () => {
  const a = app({ trilha: "PCPE", cargo: "Agente", diasAteProva: 20 });
  const e = a.json(`candidatosDeAlerta({}).find(c => c.id === "E")`);
  assert.match(e.texto, /bloco de 4 horas para fazer a prova oficial do Modo Prova \(até 60 questões de múltipla escolha\) e a redação no ritmo da prova \(edital, itens 7\.1\.1 e 7\.2\)/);
  assert.equal(a.json(`frasesDisponiveis().find(f => f.tipo === "bemestar").texto`), "Descansar faz parte do plano. Se estiver tarde, retome amanhã.");
  assert.match(a.json(`saidasDoAlerta({ id: "C", acao10: "disciplina", rotuloDisc: "Penal" })[0].rotulo`), /^Fazer até 20 questões novas/);
});

test("eventos de motivação têm teto próprio e não gastam o da telemetria de falhas", () => {
  const a = app();
  a.logar("u1");
  const chamadas = [];
  a.ctx.__rpc = (nome, args) => { chamadas.push(args.p_tipo); return Promise.resolve({}); };
  a.rodar(`supa.rpc = (n, x) => __rpc(n, x);`);
  a.rodar(`for (let i = 0; i < 15; i++) registrarAlerta("alerta_acao", "A", "x" + i);`);
  assert.equal(chamadas.length, 10);
  a.rodar(`registrarEvento("excecao", "falha real")`);
  assert.equal(chamadas.filter(t => t === "excecao").length, 1);
});
