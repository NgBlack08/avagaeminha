/* =====================================================================
   QUESTLAB — Modo Campanha: regras do jogo (lógica pura, sem DOM)

   O estudo vira uma campanha: cada DISCIPLINA da trilha é um mundo, cada
   mundo é uma sequência de FASES, e cada fase tem três etapas:
   briefing (explica a matéria) → teste → aprovado avança / reprovado
   recebe reforço e um teste NOVO.

   O desenho passou por revisão crítica antes de ser escrito. As decisões
   que vieram dela, e que não devem ser desfeitas sem rever o motivo:

   1. FASE = GRUPO DE ASSUNTOS, não assunto × nível. Medido no banco: 333
      dos 631 assuntos têm menos de 10 questões, e só 43 têm 8+ itens de
      nível 1. Uma fase precisa de material para briefing + teste + ao
      menos um reteste inédito (6 + 10 + 10). Por isso um assunto só vira
      fase sozinho com JORNADA.minFase itens; os menores são agrupados em
      "missões mistas". A dificuldade progressiva acontece DENTRO do teste
      (itens ordenados ●→●●●) e entre fases (o Chefão do mundo prioriza ●●●).

   2. NOMES DE ASSUNTO NORMALIZADOS. O banco tem "Inquérito policial" e
      "Inquérito Policial", "Pacto de San José" e "Pacto de São José"…
      Sem normalizar, viram fases duplicadas.

   3. TESTE DE 10, LÍQUIDO ≥ 60%, 3 VIDAS. Cinco itens era ruído: quem chuta
      tudo passava em ~19% das tentativas. Com 10 itens C/E e líquido ≥ 6,
      o chute puro passa em ~5%. O BRANCO vale zero e NÃO custa vida — é a
      mecânica CEBRASPE que o candidato precisa treinar. Errar custa vida;
      a 3ª vida perdida (ou a meta ficar matematicamente inalcançável)
      encerra o teste na hora.

   4. BRIEFING SEM VAZAR O TESTE. O banco C/E tem pares deliberados
      verdadeiro/falso do mesmo ponto, sem campo que os marque. O briefing
      mostra fundamento/macete/armadilha — nunca o enunciado nem o gabarito —
      de itens que NÃO estão no teste, e exclui itens lexicalmente
      parecidos com os do teste (Jaccard de tokens), que é como os pares
      aparecem.

   5. SEM REAPROVEITAR ITEM DENTRO DA CAMPANHA. Item visto há minutos e
      "acertado" de novo é reconhecimento, não evocação, e inflaria a taxa
      (o mesmo defeito que a regra do SRS em engine.js combate). O teste
      evita itens respondidos nas últimas 48h e nunca repete item já usado
      na mesma rodada. Se o grupo esgota, a fase pede um intervalo.

   6. PROGRESSO DERIVADO + CACHE LOCAL. Fase concluída = registrada neste
      aparelho OU dominada no histórico de respostas (que já sincroniza
      com a nuvem). Assim troca de aparelho não zera a campanha e o que foi
      estudado no Banco/Simulado conta — ninguém recomeça do zero perto da
      prova. Estrelas e a rodada em andamento ficam no localStorage.

   7. ORDEM POR PESO, MUNDOS EM PARALELO. Os mundos seguem o peso da
      disciplina no edital e ficam todos abertos; o bloqueio é só entre as
      fases de um mesmo mundo. Travar Inquérito Policial atrás de outro
      assunto custaria tempo real de preparação.

   Respostas do teste passam por registrarResposta(): alimentam estatística,
   SRS e XP como qualquer outra. A campanha NÃO chama registrarSessao() —
   não polui o histórico de simulados.
   ===================================================================== */

const JORNADA = {
  minFase: 30,          /* itens para um assunto virar fase sozinho */
  minFaseUnica: 16,     /* mundo pequeno: vira uma fase única se tiver isto */
  teste: 10,            /* itens por teste */
  testeMinimo: 6,       /* abaixo disto não há teste honesto */
  chefao: 15,           /* itens do Chefão do mundo */
  briefing: 6,          /* fichas por briefing */
  limiar: 0.6,          /* líquido mínimo, fração do nº de itens */
  vidas: 3,
  recenteMs: 48 * 3600e3,
  similaridadeMax: 0.45,
  dominioJanela: 10,    /* respostas recentes usadas para o domínio derivado */
};

/* ---------------- Normalização de assunto ---------------- */
function normalizarAssunto(s) {
  return String(s || "")
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/\bsan jose\b/g, "sao jose")
    .replace(/^convencao americana( sobre direitos humanos)?$/, "pacto de sao jose da costa rica")
    .replace(/\s+/g, " ").trim();
}

/* Item que pode entrar na campanha: dentro do edital e com norma vigente.
   Material fora do edital ou superado não pode ser ensinado como matéria. */
function itemDaJornada(q) {
  return !q.foraEdital && (!q.vigencia || q.vigencia === "vigente");
}

/* ---------------- Índice: mundos e fases (memoizado) ---------------- */
let jornadaMemo = null, jornadaMemoChave = null;

function indiceJornada() {
  const cfg = APP_STATE.config;
  const chave = cfg.plano + "|" + cfg.concursoFoco + "|" + QUESTOES.length;
  if (jornadaMemo && jornadaMemoChave === chave) return jornadaMemo;

  const ed = editalDoFoco();
  const pool = escopoAtual().questoes.filter(itemDaJornada);
  const porDisc = new Map();
  for (const q of pool) {
    if (!porDisc.has(q.disciplina)) porDisc.set(q.disciplina, []);
    porDisc.get(q.disciplina).push(q);
  }
  /* Disciplinas do edital entram mesmo sem itens liberados: o mapa mostra o
     mundo com cadeado em vez de escondê-lo (plano gratuito). */
  const nomes = ed ? Object.keys(ed.itensPorDisciplina) : [...porDisc.keys()];
  const peso = d => (ed ? ed.itensPorDisciplina[d] || 0 : (porDisc.get(d) || []).length);
  nomes.sort((a, b) => peso(b) - peso(a));

  const mundos = nomes.map(d => montarMundo(d, porDisc.get(d) || [], peso(d)));
  const fasesPorId = new Map();
  for (const m of mundos) for (const f of m.fases.concat(m.chefao ? [m.chefao] : [])) fasesPorId.set(f.id, f);

  jornadaMemo = { mundos, fasesPorId };
  jornadaMemoChave = chave;
  return jornadaMemo;
}

function montarMundo(disciplina, qs, peso) {
  const slug = slugDisciplina(disciplina);
  const grupos = new Map();
  for (const q of qs) {
    const k = normalizarAssunto(q.assunto);
    if (!grupos.has(k)) grupos.set(k, { chave: k, rotulos: new Map(), qids: [] });
    const g = grupos.get(k);
    g.qids.push(q.id);
    g.rotulos.set(q.assunto, (g.rotulos.get(q.assunto) || 0) + 1);
  }
  const rotulo = g => [...g.rotulos].sort((a, b) => b[1] - a[1])[0][0];
  const lista = [...grupos.values()].sort((a, b) => b.qids.length - a.qids.length || a.chave.localeCompare(b.chave));

  const fases = [];
  const grandes = lista.filter(g => g.qids.length >= JORNADA.minFase);
  const pequenos = lista.filter(g => g.qids.length < JORNADA.minFase);

  for (const g of grandes) {
    fases.push({ id: slug + ":" + g.chave, mundo: disciplina, tipo: "fase",
      nome: rotulo(g), assuntos: [rotulo(g)], qids: g.qids });
  }
  /* Missões mistas: assuntos pequenos agrupados até o mínimo de uma fase. */
  let atual = null;
  const mistas = [];
  for (const g of pequenos) {
    if (!atual) atual = { chaves: [], assuntos: [], qids: [] };
    atual.chaves.push(g.chave); atual.assuntos.push(rotulo(g)); atual.qids.push(...g.qids);
    if (atual.qids.length >= JORNADA.minFase) { mistas.push(atual); atual = null; }
  }
  if (atual) {
    if (mistas.length) {
      const ult = mistas[mistas.length - 1];
      ult.chaves.push(...atual.chaves); ult.assuntos.push(...atual.assuntos); ult.qids.push(...atual.qids);
    } else if (fases.length && atual.qids.length < JORNADA.minFaseUnica) {
      /* sobra minúscula num mundo que já tem fases: vai para a última */
      const ult = fases[fases.length - 1];
      ult.qids = ult.qids.concat(atual.qids); ult.assuntos = ult.assuntos.concat(atual.assuntos);
    } else if (atual.qids.length >= JORNADA.minFaseUnica) {
      mistas.push(atual);
    }
  }
  for (const m of mistas) {
    const nome = m.assuntos.length === 1 ? m.assuntos[0]
      : m.assuntos.slice(0, 2).join(" · ") + (m.assuntos.length > 2 ? ` +${m.assuntos.length - 2}` : "");
    fases.push({ id: slug + ":mix:" + m.chaves.join("|"), mundo: disciplina, tipo: "mista",
      nome, assuntos: m.assuntos, qids: m.qids });
  }
  fases.forEach((f, i) => { f.indice = i; });

  const chefao = fases.length >= 2
    ? { id: slug + ":chefao", mundo: disciplina, tipo: "chefao", nome: "Chefão: " + disciplina,
        assuntos: fases.flatMap(f => f.assuntos), qids: fases.flatMap(f => f.qids), indice: fases.length }
    : null;

  return { disciplina, slug, peso, fases, chefao, total: qs.length };
}

/* ---------------- Persistência local (cache + rodada em andamento) ---------------- */
function chaveJornada() {
  return STORAGE_KEY + ":jornada:" + (CURRENT_USER && CURRENT_USER.id ? CURRENT_USER.id : "local");
}
function lerJornada() {
  try {
    const raw = localStorage.getItem(chaveJornada());
    const v = raw ? JSON.parse(raw) : null;
    if (v && typeof v === "object" && !Array.isArray(v)) {
      return { fases: v.fases && typeof v.fases === "object" ? v.fases : {}, run: v.run || null };
    }
  } catch (e) { /* estado corrompido: recomeça o cache, o domínio derivado segue valendo */ }
  return { fases: {}, run: null };
}
function gravarJornada(estado) {
  try { localStorage.setItem(chaveJornada(), JSON.stringify(estado)); return true; }
  catch (e) { console.error("Não foi possível gravar a campanha:", e); return false; }
}

/* ---------------- Pontuação ---------------- */
function questaoPorId(qid) {
  if (!questaoPorId.mapa || questaoPorId.n !== QUESTOES.length) {
    questaoPorId.mapa = new Map(QUESTOES.map(q => [q.id, q]));
    questaoPorId.n = QUESTOES.length;
  }
  return questaoPorId.mapa.get(qid) || null;
}

/* Valor de uma resposta no líquido: C/E acerto +1, erro −1; ME acerto +1,
   erro 0 (sem penalidade líquida, mas custa vida); branco 0. */
function valorResposta(r) {
  if (r.branco) return 0;
  if (r.correta) return 1;
  return r.me ? 0 : -1;
}

function metaDoTeste(n) { return Math.ceil(JORNADA.limiar * n - 1e-9); }

function avaliarTeste(respostas, n) {
  const acertos = respostas.filter(r => !r.branco && r.correta).length;
  const erros = respostas.filter(r => !r.branco && !r.correta).length;
  const brancos = respostas.filter(r => r.branco).length;
  const liquida = respostas.reduce((s, r) => s + valorResposta(r), 0);
  const meta = metaDoTeste(n);
  const restantes = Math.max(0, n - respostas.length);
  const vidas = Math.max(0, JORNADA.vidas - erros);
  const semVidas = vidas === 0;
  const semChance = liquida + restantes < meta;
  const encerrado = respostas.length >= n || semVidas || semChance;
  const aprovado = encerrado && !semVidas && liquida >= meta;
  const estrelas = !aprovado ? 0 : erros === 0 ? 3 : liquida >= Math.ceil(0.8 * n) ? 2 : 1;
  return { acertos, erros, brancos, liquida, meta, restantes, vidas, semVidas, semChance, encerrado, aprovado, estrelas };
}

/* ---------------- Domínio derivado do histórico ---------------- */
/* Última resposta (não branca) de cada item da fase; das mais recentes,
   pega JORNADA.dominioJanela. Domina quem tem a janela completa e líquido
   ≥ limiar nela. Conta uma vez por item: insistir no mesmo item não infla. */
function dominioDerivado(fase) {
  const ultimas = [];
  for (const qid of fase.qids) {
    const hist = APP_STATE.respostas[qid];
    if (!hist || !hist.length) continue;
    for (let i = hist.length - 1; i >= 0; i--) {
      if (!hist[i].branco) {
        const q = questaoPorId(qid);
        ultimas.push({ data: hist[i].data, correta: hist[i].correta, branco: false, me: !!q && formatoDaQuestao(q) === "ME" });
        break;
      }
    }
  }
  if (ultimas.length < JORNADA.dominioJanela) return { domina: false, n: ultimas.length };
  ultimas.sort((a, b) => b.data - a.data);
  const janela = ultimas.slice(0, JORNADA.dominioJanela);
  const liquida = janela.reduce((s, r) => s + valorResposta(r), 0);
  return { domina: liquida >= metaDoTeste(JORNADA.dominioJanela), n: ultimas.length, liquida };
}

function faseConcluida(fase, estado) {
  const reg = (estado || lerJornada()).fases[fase.id];
  if (reg && reg.concluida) return { concluida: true, estrelas: reg.estrelas || 1, origem: "campanha" };
  /* O Chefão só se vence jogando: é a prova do mundo inteiro. */
  if (fase.tipo !== "chefao" && dominioDerivado(fase).domina) return { concluida: true, estrelas: 0, origem: "historico" };
  return { concluida: false, estrelas: 0, origem: null };
}

/* Situação de cada fase de um mundo: concluida | disponivel | bloqueada. */
function situacaoMundo(mundo, estado) {
  estado = estado || lerJornada();
  let anteriorConcluida = true;
  const fases = mundo.fases.map(f => {
    const c = faseConcluida(f, estado);
    const status = c.concluida ? "concluida" : anteriorConcluida ? "disponivel" : "bloqueada";
    anteriorConcluida = c.concluida;
    return { fase: f, status, estrelas: c.estrelas, origem: c.origem };
  });
  const concluidas = fases.filter(x => x.status === "concluida").length;
  let chefao = null;
  if (mundo.chefao) {
    const c = faseConcluida(mundo.chefao, estado);
    chefao = { fase: mundo.chefao, status: c.concluida ? "concluida" : concluidas === fases.length ? "disponivel" : "bloqueada", estrelas: c.estrelas };
  }
  const total = fases.length + (chefao ? 1 : 0);
  const feitos = concluidas + (chefao && chefao.status === "concluida" ? 1 : 0);
  return { fases, chefao, concluidas, total, pct: total ? Math.round(feitos / total * 100) : 0 };
}

/* ---------------- Montagem do teste e do briefing ---------------- */
function ultimaRespostaEm(qid) {
  const h = APP_STATE.respostas[qid];
  return h && h.length ? h[h.length - 1].data : null;
}

/* Ordem de preferência: nunca respondido → respondido há mais de 48h (o
   mais antigo primeiro) → respondido recentemente (só se faltar). Itens já
   usados nesta rodada nunca voltam. O resultado sai ordenado por
   dificuldade crescente: o teste escala ●→●●● como as fases de um jogo. */
function montarTesteJornada(fase, usados, n, agora) {
  agora = agora || Date.now();
  const exclui = new Set(usados || []);
  const cand = embaralhar(fase.qids.filter(id => !exclui.has(id)));
  const balde = id => {
    const t = ultimaRespostaEm(id);
    if (t === null) return 0;
    return agora - t >= JORNADA.recenteMs ? 1 : 2;
  };
  const dificuldadeAlvo = fase.tipo === "chefao";
  const pontuados = cand.map((id, ordem) => {
    const q = questaoPorId(id);
    return { id, b: balde(id), t: ultimaRespostaEm(id) || 0, d: q ? q.dificuldade : 2, ordem };
  });
  pontuados.sort((a, b) => a.b - b.b
    || (dificuldadeAlvo ? b.d - a.d : 0)
    || (a.b === 1 ? a.t - b.t : 0)
    || a.ordem - b.ordem);
  /* Recentes só completam o teste se não houver o bastante fora da janela. */
  const frescos = pontuados.filter(p => p.b < 2);
  const escolhidos = (frescos.length >= JORNADA.testeMinimo ? frescos : pontuados).slice(0, n);
  if (escolhidos.length < JORNADA.testeMinimo) return null;
  return escolhidos.sort((a, b) => a.d - b.d || a.ordem - b.ordem).map(p => p.id);
}

function tokensDe(texto) {
  return new Set(String(texto || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
    .split(/[^a-z0-9]+/).filter(t => t.length > 3));
}
function jaccard(a, b) {
  if (!a.size || !b.size) return 0;
  let inter = 0;
  for (const t of a) if (b.has(t)) inter++;
  return inter / (a.size + b.size - inter);
}

/* Fichas do briefing: itens FORA do teste, de preferência dos mesmos
   subassuntos (ensina o que vai ser cobrado), uma por subassunto antes de
   repetir, e nunca um item parecido com algum do teste (par V/F). */
function montarBriefingJornada(fase, teste, usados, n, focoSubassuntos) {
  const exclui = new Set([...(teste || []), ...(usados || [])]);
  const tokTeste = (teste || []).map(id => tokensDe((questaoPorId(id) || {}).enunciado));
  const alvo = new Set(focoSubassuntos && focoSubassuntos.length
    ? focoSubassuntos
    : (teste || []).map(id => (questaoPorId(id) || {}).subassunto).filter(Boolean));
  const cand = embaralhar(fase.qids.filter(id => !exclui.has(id)))
    .map(id => questaoPorId(id))
    .filter(q => q && !tokTeste.some(t => jaccard(t, tokensDe(q.enunciado)) >= JORNADA.similaridadeMax));
  cand.sort((a, b) => (alvo.has(b.subassunto) ? 1 : 0) - (alvo.has(a.subassunto) ? 1 : 0));
  const escolhidos = [], vistos = new Set();
  for (const q of cand) {
    if (escolhidos.length >= n) break;
    if (vistos.has(q.subassunto)) continue;
    vistos.add(q.subassunto); escolhidos.push(q.id);
  }
  for (const q of cand) {
    if (escolhidos.length >= n) break;
    if (!escolhidos.includes(q.id)) escolhidos.push(q.id);
  }
  return escolhidos;
}

/* ---------------- Rodada ---------------- */
function novaRodada(faseId) {
  const fase = indiceJornada().fasesPorId.get(faseId);
  if (!fase) return { erro: "Fase não encontrada." };
  const n = fase.tipo === "chefao" ? JORNADA.chefao : JORNADA.teste;
  const teste = montarTesteJornada(fase, [], n);
  if (!teste) return { erro: "Esta fase não tem questões inéditas suficientes agora. Elas voltam a valer depois de 48h sem vê-las." };
  /* O Chefão não avisa: sem briefing. */
  const briefing = fase.tipo === "chefao" ? [] : montarBriefingJornada(fase, teste, [], JORNADA.briefing);
  return {
    faseId, etapa: fase.tipo === "chefao" ? "teste" : "briefing", tentativa: 1,
    teste, n: teste.length, briefing, usados: [...teste, ...briefing],
    respostas: [], idx: 0, combo: 0, comboMax: 0, erradas: [], inicio: Date.now(),
  };
}

/* Depois de reprovar: reforço dos subassuntos errados + teste inédito. */
function rodadaDeReforco(run) {
  const fase = indiceJornada().fasesPorId.get(run.faseId);
  if (!fase) return { erro: "Fase não encontrada." };
  const n = fase.tipo === "chefao" ? JORNADA.chefao : JORNADA.teste;
  const teste = montarTesteJornada(fase, run.usados, n);
  if (!teste) return { erro: "Você esgotou as questões inéditas desta fase por hoje. Revise o reforço com calma e volte depois de 48h: o intervalo faz parte do aprendizado." };
  const errados = run.respostas.filter(r => !r.correta).map(r => r.qid);
  const foco = [...new Set(errados.map(id => (questaoPorId(id) || {}).subassunto).filter(Boolean))];
  const briefing = montarBriefingJornada(fase, teste, run.usados, JORNADA.briefing, foco);
  return {
    ...run, etapa: "reforco", tentativa: run.tentativa + 1,
    reforcoDe: errados, teste, n: teste.length, briefing,
    usados: [...run.usados, ...teste, ...briefing],
    respostas: [], idx: 0, combo: 0, comboMax: 0, inicio: Date.now(),
  };
}

function registrarRespostaNaRodada(run, qid, correta, branco) {
  if (run.respostas.some(r => r.qid === qid)) return run;
  const q = questaoPorId(qid);
  const me = !!q && formatoDaQuestao(q) === "ME";
  const respostas = [...run.respostas, { qid, correta: !!correta && !branco, branco: !!branco, me }];
  const combo = branco ? run.combo : correta ? run.combo + 1 : 0;
  return { ...run, respostas, combo, comboMax: Math.max(run.comboMax, combo) };
}

/* Fecha a fase aprovada no cache local, guardando o melhor resultado. */
function concluirFase(estado, faseId, aval) {
  const ant = estado.fases[faseId] || {};
  estado.fases[faseId] = {
    concluida: true,
    estrelas: Math.max(ant.estrelas || 0, aval.estrelas),
    melhor: Math.max(ant.melhor == null ? -Infinity : ant.melhor, aval.liquida),
    vitorias: (ant.vitorias || 0) + 1,
    data: Date.now(),
  };
  return estado;
}

/* "Fase do dia": no mundo de maior peso × (1 − progresso), a primeira fase
   disponível. É o atalho de reta final — escolhe onde a próxima hora rende
   mais, em vez de o candidato vagar pelo mapa. */
function faseDoDia() {
  const estado = lerJornada();
  let melhor = null;
  for (const m of indiceJornada().mundos) {
    if (!m.fases.length) continue;
    const s = situacaoMundo(m, estado);
    const prox = s.fases.find(x => x.status === "disponivel") || (s.chefao && s.chefao.status === "disponivel" ? s.chefao : null);
    if (!prox) continue;
    const score = m.peso * (1 - s.pct / 100);
    if (!melhor || score > melhor.score) melhor = { score, fase: prox.fase };
  }
  return melhor ? melhor.fase : null;
}
