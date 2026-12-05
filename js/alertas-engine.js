/* alertas-engine.js — avisar cedo, com números, e oferecer sempre uma saída
   que não seja desistir.

   Origem: em 05/12/2026 o dono do app desistiu da prova PC-AL na véspera
   por não se sentir preparado. O app tinha ritmo, cobertura e projeção, mas
   só os mostrava na aba Plano e nunca avisou a tempo. Plano aprovado pelo
   usuário em 05/12/2026 (12 decisões), com crítico e estrategista.

   REGRAS QUE ESTE ARQUIVO NÃO PODE QUEBRAR
   - Só dentro do app (fase 1). Nada de push nem e-mail.
   - No máximo 1 alerta por abertura do app e 1 de cada tipo por semana.
     "Lembrar em 3 dias" adia; 3 dispensas seguidas silenciam por 7 dias.
   - Silêncio na véspera e no dia da prova.
   - Tom: fato, número e ação. Nunca culpa ("você zerou"), nunca comparação
     com outros alunos, nunca alerta baseado em sequência de dias.
   - Todo alerta oferece 4 saídas: ação de 10 minutos, replanejar, baixar a
     meta, trocar ou adiar o alvo.
   - Questão do dia: da trilha ativa, sem bônus, sem sequência própria, e a
     dica (comentário, macete, pegadinha) só DEPOIS da resposta — senão a
     resposta assistida entraria como primeira tentativa na medida do alvo.
   - Frase com remuneração ou vagas só com o valor e o item do edital. Nunca
     promete aprovação, colocação ou salário. Nenhuma frase na tela de planos.
   - Os limiares abaixo são parâmetros de projeto (ESTIMATIVA), a calibrar
     com o uso. Não vieram de medição.

   Funções puras sobre APP_STATE/EDITAIS, mais o estado de exibição no
   localStorage por usuário. Carrega depois de engine.js e alvo-engine.js. */

const ALERTA_PAUSA_DIAS = 3;             /* A: dias sem responder */
const ALERTA_PAUSA_LONGA_DIAS = 7;       /* A: a partir daqui, tom de retomada */
const ALERTA_RITMO_FATOR = 1.3;          /* B: ritmo necessário > 1,3 × meta do dia */
const ALERTA_RITMO_DIAS = 7;             /* B: condição mantida por 7 dias */
const ALERTA_PARADA_DIAS = 14;           /* C: disciplina pesada em reforço há 14 dias */
const ALERTA_PESADA_ITENS = 5;           /* C: "pesada" = 5 ou mais itens na prova */
const ALERTA_AFERINDO_D = 45;            /* C: ainda "aferindo" a 45 dias da prova */
const ALERTA_MARCOS_PROJECAO = [60, 30]; /* D: checagens da projeção */
const ALERTA_SIMULADO_D = 30;            /* E: sem simulado completo até D-30 */
const ALERTA_SIMULADO_FRACAO = 0.8;      /* E: "completo" = ≥ 80% dos itens da prova */
const ALERTA_PRAZO_DIAS = 3;             /* F: avisar prazo de 3 dias antes até o dia */
const ALERTA_INTERVALO_TIPO_MS = 7 * 864e5;
const ALERTA_ADIAR_MS = 3 * 864e5;
const ALERTA_DISPENSAS_SILENCIO = 3;
const ALERTA_SILENCIO_MS = 7 * 864e5;
const ALERTA_PRIORIDADE = ["F", "D", "C", "B", "A", "E"];
const ALERTA_INTERVALO_PRAZO_MS = 20 * 3600e3;    /* F: cada prazo, no máximo 1 vez por dia */
const ALERTA_SIMULADO_JANELA_MS = 90 * 864e5;     /* E: simulados dos últimos 90 dias */
const ALERTA_TELEMETRIA_TETO = 10;                /* eventos de motivação por sessão, separado da de falhas */

/* O piso evita a eliminação, mas não é a meta: no edital CEBRASPE a redação
   só é corrigida para os mais bem classificados (lição do professor-banca).
   Texto que cita só o piso ensina a mirar no 30.
   Revisão de 05/12/2026 (parecer externo aprovado pelo usuário): o alerta
   diz o mínimo e a regra da classificação; o número de classificados vai
   para o detalhe, junto com o corte de 2023 (42/37), conferido em
   05/12/2026. */
function textoCorteObjetiva(ed) {
  if (!ed || !ed.aprovadosObjetiva) return "";
  const piso = ed.corte && ed.corte.total ? ed.corte.total.acertos : null;
  return (piso ? ` O mínimo na objetiva é de ${piso} acertos (itens 8.11.2 e 8.11.4).` : "")
    + " A correção da redação depende da sua classificação na objetiva (item 8.11.7).";
}
function detalheCorteObjetiva(ed) {
  if (!ed || !ed.aprovadosObjetiva) return "";
  /* Corte de 2023 conferido em 05/12/2026 (recontagem do Edital nº 5 e
     lista de editais posteriores): fica no detalhe, como referência. */
  /* Sem cargo confirmado, `cargoAplicado` vale o padrão do app
     ("Escrivão"), e o número seria de um cargo que o aluno não escolheu:
     só a regra. */
  const pendente = typeof cargoPendenteDoAlvo === "function" && cargoPendenteDoAlvo(ed);
  const cargo = pendente ? null : (ed.cargoAplicado || null);
  const c = ed.corteRedacao2023 && cargo ? ed.corteRedacao2023[cargo] : null;
  if (!cargo) return "Pelo edital (item 8.11.7), só os mais bem classificados na objetiva de cada cargo, somadas as modalidades de concorrência, têm a redação corrigida. Fora disso, o candidato é eliminado mesmo acima do mínimo (item 8.11.7.7).";
  const ref = c ?` Referência: em 2023, o último de ampla concorrência com redação corrigida tinha ${c} acertos (${ed.corteRedacao2023.fonte}). Em 2026 o número de vagas mudou, então o corte deve ser outro.` : "";
  return `Pelo edital (item 8.11.7), só os ${ed.aprovadosObjetiva.toLocaleString("pt-BR")} mais bem classificados na objetiva para ${cargo}, somadas as modalidades de concorrência, têm a redação corrigida, com remanejamento entre as listas (itens 8.11.7.1 a 8.11.7.6). Fora disso, o candidato é eliminado mesmo acima do mínimo (item 8.11.7.7).${ref}`;
}

/* Fim de um prazo com hora (ex.: "18h"), no horário de Brasília (UTC-3,
   sem horário de verão desde 2019). Sem hora: fim do dia. */
function fimDoPrazo(p) {
  const m = /(\d{1,2})h(\d{2})?/.exec(p.hora || "");
  return m ? Date.parse(`${p.data}T${String(m[1]).padStart(2, "0")}:${m[2] || "00"}:00-03:00`) : null;
}

/* Diferença em dias civis entre duas datas AAAA-MM-DD. */
function diasEntre(a, b) {
  return Math.round((Date.parse(b) - Date.parse(a)) / 864e5);
}

/* ---------------- estado de exibição (por usuário, neste aparelho) ---- */
function chaveAlertas() {
  return STORAGE_KEY + ":alertas:" + (CURRENT_USER && CURRENT_USER.id ? CURRENT_USER.id : "local");
}
function lerEstadoAlertas() {
  try {
    const v = JSON.parse(localStorage.getItem(chaveAlertas()) || "null");
    if (v && typeof v === "object" && !Array.isArray(v)) {
      return { visto: {}, adiado: {}, desde: {}, marcos: {}, resolvidos: {}, dispensasSeguidas: 0, silencioAte: 0, ...v };
    }
  } catch (e) { /* estado corrompido = recomeça */ }
  return { visto: {}, adiado: {}, desde: {}, marcos: {}, resolvidos: {}, dispensasSeguidas: 0, silencioAte: 0 };
}
function gravarEstadoAlertas(est) {
  try { localStorage.setItem(chaveAlertas(), JSON.stringify(est)); }
  catch (e) { console.error("Não foi possível gravar o estado dos alertas:", e); }
}

/* Momento da resposta mais recente, em qualquer trilha (pausa é do aluno,
   não do edital). */
function ultimaAtividadeEm() {
  let ultima = 0;
  for (const qid in APP_STATE.respostas) {
    for (const h of APP_STATE.respostas[qid]) if (h.data > ultima) ultima = h.data;
  }
  return ultima || null;
}

/* Registra desde quando uma condição vale. Some quando ela deixa de valer,
   para que "há 7 dias" conte dias seguidos, não somados. */
function marcarDesde(est, chave, vale, agora) {
  if (!vale) { delete est.desde[chave]; return null; }
  if (!est.desde[chave]) est.desde[chave] = agora;
  return est.desde[chave];
}

function nomeCurtoDoFoco(ed) { return ed ? (ed.curto || ed.nome) : "sua prova"; }

/* ---------------- gatilhos ----------------
   Cada um devolve null ou { id, titulo, texto, acao10 }. `acao10` é a ação
   de 10 minutos; as outras três saídas são comuns a todos (ver saidasDoAlerta). */
function candidatosDeAlerta({ agora = Date.now(), plano = null, est = lerEstadoAlertas() } = {}) {
  const ed = editalDoFoco();
  plano = plano || planoEstudoDirigido();
  const dias = plano.diasRestantes;
  const lista = [];
  const hoje = diaLocal(agora);
  const prefs = ed ? lerPrefsAlvo(ed.id) : {};
  const porque = prefs.compromisso && prefs.compromisso.porque ? prefs.compromisso.porque : null;

  /* F. Prazos do edital (inscrição, pagamento). Vem primeiro na fila: perder
     o prazo encerra o assunto. */
  for (const p of [...((ed && ed.prazos) || [])].sort((a, b) => a.data.localeCompare(b.data))) {
    const falta = diasEntre(hoje, p.data);
    if (falta < 0 || falta > ALERTA_PRAZO_DIAS) continue;
    /* Passou da hora (ex.: 18h de Brasília): o prazo encerrou; dizer
       "Hoje" a quem abre às 20h seria informação errada. */
    const fim = fimDoPrazo(p);
    if (fim && agora > fim) continue;
    if ((est.resolvidos || {})["F:" + p.id]) continue; /* "Já resolvi" */
    lista.push({ id: "F", sub: p.id,
      titulo: falta === 0 ? `Hoje: ${p.rotulo.toLowerCase()}` : `${p.rotulo}: faltam ${falta} dia${falta === 1 ? "" : "s"}`,
      texto: `${nomeCurtoDoFoco(ed)} · ${p.rotulo}: ${new Date(p.data + "T00:00:00").toLocaleDateString("pt-BR")}${p.hora ? `, às ${p.hora}, no horário de Brasília` : ""} (${p.fonte}). Confira no site da banca.`,
      acao10: null });
    break; /* um prazo por vez */
  }

  /* Sem data, sem prova à frente ou dentro do silêncio: só prazos. */
  const silencioProva = dias !== null && dias <= 1;
  if (dias !== null && dias < 0) return lista;
  if (silencioProva) return lista;

  /* A. Pausa. */
  const ultima = ultimaAtividadeEm();
  if (ultima) {
    const parado = diasEntre(diaLocal(ultima), hoje);
    if (parado >= ALERTA_PAUSA_DIAS) {
      const n = Math.min(10, plano.devidasSRS || 0) || 10;
      /* Sem "uns 10 minutos": não há medida que sustente o tempo. */
      const bloco = plano.devidasSRS > 0 ? `${n} revisões vencidas` : `um bloco de ${n} questões do seu plano`;
      lista.push({ id: "A",
        titulo: parado >= ALERTA_PAUSA_LONGA_DIAS ? "Pausas acontecem" : `Retome com ${n} questões`,
        texto: (parado >= ALERTA_PAUSA_LONGA_DIAS
          ? `Você pode atualizar o plano a partir de hoje. Seu histórico continua disponível. Comece com ${bloco}.`
          : `Faz ${parado} dias desde sua última resposta. Comece com ${bloco}.`)
          + (porque ? ` Você escreveu: "${porque}".` : ""),
        acao10: plano.devidasSRS > 0 ? "revisao" : "meta", n });
    }
  }

  /* B. Ritmo, mantido por 7 dias. */
  const rt = plano.ritmo;
  const ritmoRuim = !!(rt && !rt.noRitmo && rt.ritmoNecessario > ALERTA_RITMO_FATOR * plano.metaDiaria);
  const desdeB = marcarDesde(est, "B", ritmoRuim, agora);
  if (ritmoRuim && agora - desdeB >= ALERTA_RITMO_DIAS * 864e5) {
    /* "por dia", não "por dia de estudo": a conta usa dias corridos. */
    lista.push({ id: "B", metaTipo: "dia", titulo: "Questões inéditas até a prova",
      texto: `Você tem ${rt.novasRestantes} questões inéditas na trilha e faltam ${dias} dias. Para responder a todas até a prova, seriam ${rt.ritmoNecessario} por dia; com a meta atual (${plano.metaDiaria}/dia), levariam ~${rt.diasParaCobrir} dias. Ajuste a meta do dia ou priorize as disciplinas de maior peso.`,
      acao10: "meta" });
  }

  /* C. Disciplina pesada parada (só no modo alvo, onde há régua do edital). */
  if (plano.alvo) {
    let achou = null;
    for (const d of plano.alvo.disciplinas) {
      const pesada = (d.itens || 0) >= ALERTA_PESADA_ITENS;
      const emReforco = pesada && d.statusId === "reforco";
      const desde = marcarDesde(est, "C:" + d.disciplina, emReforco, agora);
      if (!achou && emReforco && agora - desde >= ALERTA_PARADA_DIAS * 864e5) achou = { d, motivo: "reforco" };
      if (!achou && pesada && d.statusId === "aferindo" && dias !== null && dias <= ALERTA_AFERINDO_D) achou = { d, motivo: "aferindo" };
    }
    if (achou) {
      const d = achou.d;
      lista.push({ id: "C", sub: d.disciplina,
        titulo: `${d.rotulo || d.disciplina}: ${d.itens} questões na prova`,
        texto: achou.motivo === "reforco"
          ? `Está abaixo da sua meta há ${ALERTA_PARADA_DIAS} dias ou mais. Faça um bloco de até 20 questões inéditas para identificar o que revisar.`
          : `Ainda há poucas respostas para estimar seu desempenho em ${d.rotulo || d.disciplina}, e faltam ${dias} dias. Um bloco de até 20 questões inéditas, de assuntos variados, dá essa medida.`,
        acao10: "disciplina", disciplina: d.disciplina, rotuloDisc: d.rotulo || d.disciplina });
    }
  }

  /* D. Projeção abaixo do piso ou da meta, em D-60 e D-30 (cada marco uma vez). */
  /* Sem projeção confiável no marco, o alerta não fica mudo: foi
     exatamente a falta de régua que deixou a PC-AL sem aviso. Nesse caso,
     o D pede o simulado que dá a régua. */
  const pj = plano.alvo && plano.alvo.projecao;
  if (pj && dias !== null) {
    const marco = ALERTA_MARCOS_PROJECAO.filter(m => dias <= m).pop();
    const regua = plano.alvo.regua;
    const corteObjetiva = textoCorteObjetiva(ed);
    const detalhe = detalheCorteObjetiva(ed) || null;
    if (marco && !est.marcos["D" + marco + ":" + (ed && ed.id)]) {
      if (!pj.confiavel) {
        lista.push({ id: "D", sub: "D" + marco, metaTipo: "acertos", detalhe,
          titulo: `Ainda sem base para estimar sua objetiva, a ${dias} dias da prova`,
          texto: `Ainda há poucas respostas para estimar seu desempenho na objetiva: só ${pj.disciplinasMedidas} de ${pj.disciplinasTotal} disciplinas têm medida, e sem isso não dá para comparar com a sua meta pessoal (${regua.meta} acertos). Um simulado do tamanho da prova ajuda a identificar o que revisar, com tempo para corrigir a rota.${corteObjetiva}`
            + (porque ? ` Você escreveu: "${porque}".` : ""),
          acao10: "simulado" });
      } else if (pj.esperado < regua.meta) {
        const abaixoPiso = pj.esperado < regua.piso;
        lista.push({ id: "D", sub: "D" + marco, metaTipo: "acertos", detalhe,
          titulo: abaixoPiso ? `Estimativa abaixo do mínimo, a ${dias} dias da prova` : `Estimativa abaixo da sua meta, a ${dias} dias da prova`,
          texto: `Estimativa da objetiva: ~${Math.round(pj.esperado)} acertos em ${regua.itens}, com faixa de ${Math.round(pj.intervalo.min)} a ${Math.round(pj.intervalo.max)} (${pj.rotulo}), calculada com as suas primeiras tentativas recentes em cada disciplina. Sua meta pessoal: ${regua.meta}. Dá para reforçar o que mais pesa, rever a meta ou mirar outro edital com mais tempo.${corteObjetiva}`
            + (porque ? ` Você escreveu: "${porque}".` : ""),
          acao10: "meta" });
      }
    }
  }

  /* E. Nenhum simulado completo até D-30. */
  const itensProva = ed ? Object.values(ed.itensPorDisciplina || {}).reduce((s, n) => s + n, 0) : 0;
  if (dias !== null && dias <= ALERTA_SIMULADO_D && itensProva) {
    /* As sessões não guardam a trilha: só valem as dos últimos 90 dias, para
       um simulado antigo de outra prova não desligar o aviso. E só no formato
       da prova (A–E na PC-PE): treino C/E não simula a prova. Sessão gravada
       antes de existir o campo `formato` não conta. Branco não conta como
       questão feita: abrir e encerrar a prova na hora não é simulado. */
    const desde = agora - ALERTA_SIMULADO_JANELA_MS;
    const formatoAlvo = formatoDaProva(ed);
    const fez = (APP_STATE.sessoes || []).some(s => (s.data || 0) >= desde && s.formato === formatoAlvo
      && ((s.n || 0) - (s.brancos || 0)) >= ALERTA_SIMULADO_FRACAO * itensProva);
    if (!fez) {
      const duracao = ed.duracaoMin ? (ed.duracaoMin % 60 ? `${Math.floor(ed.duracaoMin / 60)} h ${ed.duracaoMin % 60}` : `${ed.duracaoMin / 60} horas`) : null;
      lista.push({ id: "E", titulo: "Você ainda não fez um simulado completo",
        texto: `Faltam ${dias} dias. Reserve ${duracao ? `um bloco de ${duracao}` : "um bloco contínuo"} para fazer a prova oficial do Modo Prova (até ${itensProva} questões${formatoAlvo === "ME" ? " de múltipla escolha" : ""})${ed.discursiva ? " e a redação" : ""} no ritmo da prova${ed.fonteFormato && !(typeof cargoPendenteDoAlvo === "function" && cargoPendenteDoAlvo(ed)) ? ` (${ed.fonteFormato})` : ""}. A sessão inteira mostra onde o tempo e a atenção falham; treino em partes revisa conteúdo, mas não mostra isso.`,
        acao10: "simulado" });
    }
  }
  return lista;
}

/* Aplica os limites e escolhe UM alerta. Grava o estado (desde/visto). */
function alertaDaVez({ agora = Date.now(), plano = null } = {}) {
  const est = lerEstadoAlertas();
  const cand = candidatosDeAlerta({ agora, plano, est });
  let escolhido = null;
  const silencio = agora < (est.silencioAte || 0);
  for (const id of ALERTA_PRIORIDADE) {
    const a = cand.find(c => c.id === id);
    if (!a) continue;
    /* Prazo (F) não entra no silêncio nem na trava semanal: cada prazo tem a
       sua trava de 1 dia, senão o aviso da inscrição em 13/12 calaria o do
       pagamento em 18/12. */
    if (silencio && a.id !== "F") continue;
    const chave = a.id + (a.sub ? ":" + a.sub : "");
    if ((est.adiado[chave] || 0) > agora) continue;
    const chaveTrava = a.id === "F" ? chave : a.id;
    const intervalo = a.id === "F" ? ALERTA_INTERVALO_PRAZO_MS : ALERTA_INTERVALO_TIPO_MS;
    if (agora - (est.visto[chaveTrava] || 0) < intervalo) continue;
    escolhido = { ...a, chave, chaveTrava };
    break;
  }
  if (escolhido) {
    est.visto[escolhido.chaveTrava] = agora;
    if (escolhido.id === "D") est.marcos[escolhido.sub + ":" + (editalDoFoco() || {}).id] = agora;
  }
  gravarEstadoAlertas(est);
  return escolhido;
}

/* Resposta do aluno a um alerta. `acao`: "acao10" | "replanejar" | "meta" |
   "alvo" | "adiar" | "dispensar". Só "dispensar" conta para o silêncio. */
function responderAlerta(chave, acao, agora = Date.now()) {
  const est = lerEstadoAlertas();
  if (acao === "adiar") {
    est.adiado[chave] = agora + ALERTA_ADIAR_MS;
    /* A trava semanal começou quando o alerta apareceu; sem recuar o
       "visto", o adiamento de 3 dias virava 7. */
    const id = chave.split(":")[0];
    if (id !== "F") est.visto[id] = Math.min(est.visto[id] || agora, agora - ALERTA_INTERVALO_TIPO_MS + ALERTA_ADIAR_MS);
  }
  if (acao === "resolvido") est.resolvidos[chave] = agora; /* prazo já cumprido; não conta como dispensa */
  if (acao === "dispensar") {
    est.dispensasSeguidas = (est.dispensasSeguidas || 0) + 1;
    if (est.dispensasSeguidas >= ALERTA_DISPENSAS_SILENCIO) {
      est.silencioAte = agora + ALERTA_SILENCIO_MS;
      est.dispensasSeguidas = 0;
    }
  } else if (acao !== "adiar" && acao !== "resolvido") {
    est.dispensasSeguidas = 0;
  }
  gravarEstadoAlertas(est);
  return est;
}

/* As quatro saídas de todo alerta (decisão aprovada em 05/12/2026). */
function saidasDoAlerta(a) {
  const rotulo10 = a.acao10 === "disciplina" ? `Fazer até 20 questões novas de ${a.rotuloDisc || a.disciplina}`
    /* O número do botão é o mesmo do texto (o A pode pedir 3 revisões). */
    : { revisao: `Fazer ${a.n || 10} revisões`, meta: `Fazer ${a.n || 10} questões do plano`, simulado: "Fazer um simulado" }[a.acao10] || "Fazer 10 questões";
  return [
    { acao: "acao10", rotulo: rotulo10 },
    { acao: "replanejar", rotulo: "Replanejar" },
    { acao: "meta", rotulo: a.metaTipo === "acertos" ? "Rever a meta de acertos" : "Ajustar a meta do dia" },
    { acao: "alvo", rotulo: "Trocar ou adiar o alvo" },
  ];
}

/* ---------------- questão do dia ----------------
   Ordem de escolha: (1) revisão vencida de disciplina em reforço; (2)
   inédita do pior assunto da disciplina com maior déficit; (3) inédita da
   disciplina de maior peso. Em alvo de múltipla escolha, prefere ME.
   Exclui o que foi respondido nas últimas 48 h. Estável no dia: a mesma
   questão até a meia-noite local. */
function sementeDoDia(dia) {
  let h = 2166136261;
  const s = dia + "|" + (CURRENT_USER && CURRENT_USER.id ? CURRENT_USER.id : "local");
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function escolherEstavel(lista, semente) {
  if (!lista.length) return null;
  const ord = [...lista].sort((a, b) => (a.id < b.id ? -1 : 1));
  return ord[semente % ord.length];
}
function chaveQuestaoDoDia() { return chaveAlertas() + ":questaoDoDia"; }

/* Filtros de toda escolha automática de questão (lição do professor-banca,
   05/12/2026): fora do edital, lei revogada, assunto que o edital do alvo
   não cobra e, em trilha CEBRASPE, item de outra banca ficam de fora.
   "Preferir múltipla escolha" não é "preferir a banca": a ME só é
   preferida quando vem da própria banca. */
const ORIGEM_OUTRA_BANCA = /\b(FUNDATEC|IBFC|VUNESP|IBADE|IDECAN|IBGP|UNESC|CPCON|ESAF|QUADRIX|FGV|AOCP|FCC)\b|Banca não identificada|Prefeitura de/i;
function questaoServeParaODia(q, ed) {
  if (q.foraEdital) return false;
  if (q.vigencia && q.vigencia !== "vigente") return false;
  if (q.discutivel) return false;
  const fora = ed && ed.assuntosForaDoEdital && ed.assuntosForaDoEdital[q.disciplina];
  if (fora && fora.some(a => a === q.assunto)) return false;
  if (ed && ed.banca === "CEBRASPE" && ORIGEM_OUTRA_BANCA.test(q.origem || "")) return false;
  return true;
}
function daBancaReal(q, ed) {
  if (!ed || ed.banca !== "CEBRASPE") return true;
  const o = q.origem || "";
  return /CEBRASPE|CESPE/i.test(o) && !/^Adaptada/i.test(o);
}

function questaoDoDia(agora = Date.now()) {
  const ed = editalDoFoco();
  const hoje = diaLocal(agora);
  const cargo = ed ? (ed.cargoAplicado || APP_STATE.config.cargoFoco || null) : null;
  try {
    const salvo = JSON.parse(localStorage.getItem(chaveQuestaoDoDia()) || "null");
    /* Trocar a trilha ou o cargo no mesmo dia refaz a escolha, e a questão
       guardada ainda precisa estar no escopo de agora. */
    if (salvo && salvo.dia === hoje && salvo.trilha === (ed ? ed.id : null) && salvo.cargo === cargo) {
      const q = QUESTOES.find(x => x.id === salvo.qid);
      if (q && noEscopo(q)) return { q, motivo: salvo.motivo, feita: respondidaDesde(q.id, Date.parse(hoje + "T00:00:00")) };
    }
  } catch (e) { /* recalcula */ }

  const recente = agora - 48 * 3600e3;
  const respondidaRecente = q => (APP_STATE.respostas[q.id] || []).some(h => h.data >= recente);
  const preferirME = !!(ed && ed.formatoProva === "ME");
  /* Primeiro a prova real da banca (ME quando a prova é ME); depois o resto
     que passou no filtro. */
  const preferir = lista => {
    const real = lista.filter(q => daBancaReal(q, ed));
    const base = real.length ? real : lista;
    if (!preferirME) return base;
    const me = base.filter(q => formatoDaQuestao(q) === "ME" && daBancaReal(q, ed));
    return me.length ? me : base;
  };
  const semente = sementeDoDia(hoje);
  const escopo = questoesDoEscopo().filter(q => questaoServeParaODia(q, ed));
  const ineditas = escopo.filter(q => !(APP_STATE.respostas[q.id] || []).length);

  let alvo = null;
  try { alvo = ed && typeof diagnosticoDoAlvo === "function" && !cargoPendenteDoAlvo(ed) ? diagnosticoDoAlvo(ed) : null; } catch (e) { alvo = null; }
  const emReforco = new Set(alvo ? alvo.disciplinas.filter(d => d.statusId === "reforco").map(d => d.disciplina) : []);
  const rotulo = d => typeof rotuloDisciplina === "function" && ed ? rotuloDisciplina(ed, d) : d;

  let q = null, motivo = null;
  /* 1. revisão vencida de disciplina em reforço */
  const devidas = questoesDevidas().filter(x => emReforco.has(x.disciplina) && !respondidaRecente(x) && questaoServeParaODia(x, ed));
  q = escolherEstavel(preferir(devidas), semente);
  if (q) motivo = "Revisão vencida de uma disciplina abaixo da sua meta.";

  /* 2. inédita do pior assunto da disciplina com maior déficit */
  if (!q && alvo) {
    const disc = alvo.disciplinas.find(d => d.statusId !== "semQuestoes" && ineditas.some(x => x.disciplina === d.disciplina));
    if (disc) {
      const porAssunto = new Map();
      for (const x of escopo.filter(x => x.disciplina === disc.disciplina)) {
        const k = x.assunto || "";
        const r = porAssunto.get(k) || { ac: 0, n: 0 };
        const h = (APP_STATE.respostas[x.id] || [])[0];
        if (h && !h.branco) { r.n++; if (h.correta) r.ac++; }
        porAssunto.set(k, r);
      }
      const pior = [...porAssunto.entries()]
        .filter(([k]) => ineditas.some(x => x.disciplina === disc.disciplina && (x.assunto || "") === k))
        .sort((a, b) => ((a[1].ac + 1) / (a[1].n + 2)) - ((b[1].ac + 1) / (b[1].n + 2)) || (a[0] < b[0] ? -1 : 1))[0];
      if (pior) {
        q = escolherEstavel(preferir(ineditas.filter(x => x.disciplina === disc.disciplina && (x.assunto || "") === pior[0])), semente);
        if (q) motivo = pior[1].n
          ? `Questão nova do assunto em que você mais erra em ${disc.rotulo || disc.disciplina}.`
          : `Questão nova de um assunto que você ainda não treinou em ${disc.rotulo || disc.disciplina}.`;
      }
    }
  }

  /* 3. inédita de uma disciplina sorteada com chance proporcional ao peso
     na prova (sem isso, Português todo dia). */
  if (!q) {
    const pesos = (ed && ed.itensPorDisciplina) || {};
    const discs = [...new Set(ineditas.map(x => x.disciplina))].sort();
    if (discs.length) {
      const peso = d => pesos[d] || 1;
      const total = discs.reduce((s, d) => s + peso(d), 0);
      let r = semente % total, escolhida = discs[0];
      for (const d of discs) { if (r < peso(d)) { escolhida = d; break; } r -= peso(d); }
      q = escolherEstavel(preferir(ineditas.filter(x => x.disciplina === escolhida)), semente);
      if (q) motivo = `Questão nova de ${rotulo(escolhida)}${pesos[escolhida] ? `, que vale cerca de ${pesos[escolhida]} questões na prova` : ""}.`;
    }
  }
  if (!q) return null;
  try {
    localStorage.setItem(chaveQuestaoDoDia(), JSON.stringify({ dia: hoje, trilha: ed ? ed.id : null, cargo, qid: q.id, motivo }));
  } catch (e) { /* sem storage: escolhe de novo, mesma semente */ }
  return { q, motivo, feita: false };
}
function respondidaDesde(qid, t) {
  return (APP_STATE.respostas[qid] || []).some(h => h.data >= t);
}

/* ---------------- frases ----------------
   Só frases com dado real. Sem dado, a frase não aparece (nunca número
   inventado). Remuneração e vagas só com o item do edital. */
function frasesDisponiveis(agora = Date.now(), plano = null) {
  const ed = editalDoFoco();
  plano = plano || planoEstudoDirigido();
  const out = [];
  const t30 = agora - 30 * 864e5;
  /* Progresso: total de respostas da trilha hoje x há 30 dias. */
  let n = 0, n0 = 0;
  for (const q of questoesDoEscopo()) {
    const h = APP_STATE.respostas[q.id];
    if (!h || !h.length) continue;
    n++;
    if (h[0].data < t30) n0++;
  }
  if (n >= 20 && n > n0) out.push({ tipo: "progresso", texto: `Você já resolveu ${n} questões desta trilha. Há 30 dias eram ${n0}.` });

  if (plano.alvo) {
    const medidas = plano.alvo.disciplinas.filter(d => d.nivel !== null && d.nivel !== undefined);
    const acima = medidas.filter(d => d.statusId === "noNivel");
    const falta = plano.alvo.disciplinas.find(d => d.statusId === "reforco" || d.statusId === "perto");
    if (medidas.length >= 2 && acima.length && falta) {
      out.push({ tipo: "autoeficacia", texto: `Você está na meta em ${acima.length} de ${medidas.length} disciplinas medidas. Falta fechar ${falta.rotulo || falta.disciplina}.` });
    }
  }
  out.push({ tipo: "implementacao", texto: "Se o dia apertar, faça só as revisões vencidas. Dia curto também conta." });
  out.push({ tipo: "bemestar", texto: "Descansar faz parte do plano. Se estiver tarde, retome amanhã." });

  /* Cargo só depois de confirmado: o padrão do app é "Escrivão", e citar
     vagas de um cargo que o aluno não escolheu seria dado errado. */
  const cargo = ed && !(typeof cargoPendenteDoAlvo === "function" && cargoPendenteDoAlvo(ed))
    ? (ed.cargoAplicado || (ed.cargos && ed.cargos.length === 1 ? ed.cargos[0] : null)) : null;
  if (ed && cargo && ed.remuneracao && ed.remuneracao.valor) {
    out.push({ tipo: "vida", texto: `O edital da ${ed.curto} prevê remuneração de ${ed.remuneracao.valor} para ${cargo} (${ed.remuneracao.fonte}). Cada bloco de estudo é um passo nessa direção, sem atalho.` });
  }
  const v = ed && cargo && ed.vagas && ed.vagas[cargo];
  if (v) {
    out.push({ tipo: "vida", texto: `São ${v.total.toLocaleString("pt-BR")} vagas de ${cargo}, ${v.ac.toLocaleString("pt-BR")} de ampla concorrência (${ed.vagas.fonte}). Cargo efetivo, com a estabilidade prevista em lei para o servidor público.` });
  }
  return out;
}
function fraseDoDia(agora = Date.now(), plano = null) {
  const fr = frasesDisponiveis(agora, plano);
  return fr.length ? fr[sementeDoDia(diaLocal(agora)) % fr.length] : null;
}

/* ---------------- véspera e depois da prova ---------------- */
function momentoDaProva(plano = null) {
  plano = plano || planoEstudoDirigido();
  const d = plano.diasRestantes;
  if (d === null) return null;
  if (d >= 1 && d <= 3) return "vespera";
  if (d < 0) return "depois";
  return null;
}
/* Próximo alvo sugerido depois da prova. Só edital da mesma família
   (as policiais têm Direito Penal): quem estuda Fisioterapia não recebe
   "mude para a PC-PE". Só com prova depois de `hoje`; sem
   candidato, a tela oferece "Escolher novo alvo". Não avalia se a pessoa
   pode se inscrever nem se há tempo para se preparar (pendência). */
function proximoAlvoSugerido(ed, hoje) {
  if (!ed) return null;
  const policial = e => !!(e.itensPorDisciplina && e.itensPorDisciplina["Direito Penal"]);
  if (!policial(ed)) return null;
  return Object.values(EDITAIS).filter(e => e.id !== ed.id && e.dataProva && e.dataProva > hoje && policial(e))
    .sort((a, b) => a.dataProva.localeCompare(b.dataProva))[0] || null;
}
function chaveDesfecho(editalId, dataProva) { return `${editalId}:${dataProva}`; }
function lerDesfecho(editalId, dataProva) {
  return (lerPrefsAlvo(editalId).desfechos || {})[chaveDesfecho(editalId, dataProva)] || null;
}
/* `fez`: "fez" | "nao-fez" | "prefiro-nao-dizer". `acertos` opcional e só
   local: não sai do aparelho. */
function gravarDesfecho(editalId, dataProva, fez, acertos = null) {
  const prefs = lerPrefsAlvo(editalId);
  prefs.desfechos = prefs.desfechos || {};
  prefs.desfechos[chaveDesfecho(editalId, dataProva)] = { fez, acertos: Number.isFinite(acertos) ? acertos : null, em: Date.now() };
  gravarPrefsAlvo(editalId, prefs);
}

/* ---------------- compromisso (opcional) ---------------- */
function lerCompromisso(editalId) { return lerPrefsAlvo(editalId).compromisso || null; }
function gravarCompromisso(editalId, { porque, quando, planoB }) {
  const limpa = s => String(s || "").trim().slice(0, 200);
  const prefs = lerPrefsAlvo(editalId);
  const c = { porque: limpa(porque), quando: limpa(quando), planoB: limpa(planoB) };
  if (!c.porque && !c.quando && !c.planoB) delete prefs.compromisso;
  else prefs.compromisso = c;
  gravarPrefsAlvo(editalId, prefs);
}

/* ---------------- telemetria de engajamento ----------------
   Só o TIPO do alerta e a ação tomada. Nunca taxa, disciplina, nota ou
   texto do compromisso. Sai pelo mesmo registrarEvento da telemetria de
   falhas (teto por sessão, sem fila, nunca propaga erro). */
let eventosMotivacaoEnviados = 0;
function registrarAlerta(tipoEvento, idAlerta, acao) {
  enviarEventoMotivacao(tipoEvento, String(idAlerta || "").slice(0, 2) + (acao ? "|" + acao : ""));
}
/* Teto próprio: os eventos de motivação não podem gastar o teto da
   telemetria de falhas (registrarEvento), que existe para achar defeito. */
function enviarEventoMotivacao(tipo, detalhe) {
  try {
    if (MODO !== "cloud" || !CURRENT_USER) return;
    if (eventosMotivacaoEnviados >= ALERTA_TELEMETRIA_TETO) return;
    eventosMotivacaoEnviados++;
    supa.rpc("registrar_evento", {
      p_tipo: tipo, p_detalhe: String(detalhe || "").slice(0, 60),
      p_versao: String(globalThis.APP_VERSION || ""),
    }).then(() => {}, () => {});
  } catch (e) { /* telemetria nunca propaga */ }
}
