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
      prova. Estrelas e a rodada em andamento ficam no localStorage. A
      conclusão é gravada também por ASSUNTO (ids de missão mista mudam com
      lotes novos) e nunca é revogada.

   8. MEDALHAS (revisão crítica nº 2): premiam competência CEBRASPE — vencer
      sem erro, branco consciente, revanche após reforço, chefão —, nunca
      volume nem acerto por padrão da banca. Ver MEDALHAS, no fim do arquivo.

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
  return !foraDoEditalAtivo(q) && (!q.vigencia || q.vigencia === "vigente");
}

/* ---------------- Índice: mundos e fases (memoizado) ---------------- */
let jornadaMemo = null, jornadaMemoChave = null;

function indiceJornada() {
  const cfg = APP_STATE.config;
  /* cargoFoco entra na chave: na PC-PE o Escrivão tem outra tabela de
     disciplinas (Arquivologia no lugar de Contabilidade). */
  const chave = cfg.plano + "|" + cfg.concursoFoco + "|" + cfg.cargoFoco + "|" + QUESTOES.length;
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
      nome: rotulo(g), assuntos: [rotulo(g)], chaves: [g.chave], qids: g.qids });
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
      ult.chaves = ult.chaves.concat(atual.chaves);
    } else if (atual.qids.length >= JORNADA.minFaseUnica) {
      mistas.push(atual);
    }
  }
  for (const m of mistas) {
    const nome = m.assuntos.length === 1 ? m.assuntos[0]
      : m.assuntos.slice(0, 2).join(" · ") + (m.assuntos.length > 2 ? ` +${m.assuntos.length - 2}` : "");
    fases.push({ id: slug + ":mix:" + m.chaves.join("|"), mundo: disciplina, tipo: "mista",
      nome, assuntos: m.assuntos, chaves: m.chaves, qids: m.qids });
  }
  fases.forEach((f, i) => { f.indice = i; });

  const chefao = fases.length >= 2
    ? { id: slug + ":chefao", mundo: disciplina, tipo: "chefao", nome: "Chefão: " + disciplina,
        assuntos: fases.flatMap(f => f.assuntos), chaves: fases.flatMap(f => f.chaves), qids: fases.flatMap(f => f.qids), indice: fases.length }
    : null;

  return { disciplina, slug, peso, fases, chefao, total: qs.length };
}

/* ---------------- Persistência local (cache + rodada em andamento) ----------------
   fases     — por id de fase: estrelas, melhor líquido, vitórias, origem.
   vencidos  — por ASSUNTO normalizado ("slug:chave"): o id de uma missão
               mista muda quando entra um lote novo ou o plano muda (o
               agrupamento depende do pool). O assunto não muda; é ele que
               mantém o progresso quando o id da fase muda.
   vistos    — itens mostrados em fichas, com horário: contam como "vistos
               recentemente" na montagem dos próximos testes, senão o item
               cujo macete foi lido cairia no teste seguinte.
   stats     — contadores para as medalhas da campanha.
   medalhas  — id → data do desbloqueio (comemora-se uma vez só). */
function chaveJornada() {
  return STORAGE_KEY + ":jornada:" + (CURRENT_USER && CURRENT_USER.id ? CURRENT_USER.id : "local");
}
function estadoJornadaVazio() {
  return { fases: {}, vencidos: {}, vistos: {}, stats: {}, medalhas: {}, run: null, assuntosV: 1 };
}
function lerJornada() {
  const vazio = estadoJornadaVazio();
  try {
    const raw = localStorage.getItem(chaveJornada());
    const v = raw ? JSON.parse(raw) : null;
    if (v && typeof v === "object" && !Array.isArray(v)) {
      const obj = x => (x && typeof x === "object" && !Array.isArray(x) ? x : {});
      const lido = { fases: obj(v.fases), vencidos: obj(v.vencidos), vistos: obj(v.vistos),
        stats: obj(v.stats), medalhas: obj(v.medalhas), run: v.run || null, assuntosV: v.assuntosV };
      if (v.vencidosAntigos) lido.vencidosAntigos = obj(v.vencidosAntigos);
      return migrarJornadaAntiga(lido);
    }
  } catch (e) { /* estado corrompido: recomeça o cache, o domínio derivado segue valendo */ }
  return vazio;
}
/* A campanha fica só neste aparelho e também guarda ids de questão: os antigos
   (PMBA-DSOn) são levados para os novos (qidAtual, em engine.js). */
function migrarJornadaAntiga(est) {
  const vistos = {};
  for (const id in est.vistos) vistos[qidAtual(id)] = est.vistos[id];
  est.vistos = vistos;
  if (!est.assuntosV) migrarAssuntosUnificados(est);
  const run = est.run;
  if (run) {
    for (const campo of ["teste", "briefing", "usados", "reforcoDe", "reforcoBrancos"])
      if (Array.isArray(run[campo])) run[campo] = run[campo].map(qidAtual);
    if (Array.isArray(run.respostas)) run.respostas = run.respostas.map(r => ({ ...r, qid: qidAtual(r.qid) }));
  }
  return est;
}

/* Unificação de assuntos (26/12/2026, scripts/assuntos.json): vários assuntos
   viraram um. O assunto unido conta como vencido quando os antigos já vencidos
   somam ao menos metade das questões dele EM ALGUMA TRILHA: a fase só mostrava
   as questões da trilha, então contar o banco inteiro tiraria a conclusão de
   quem venceu tudo na PM-BA. Vencer "Predicativo" não vence "Termos da oração"
   inteiro. Assunto que não mudou não é tocado. Roda uma vez por aparelho
   (assuntosV), e os registros antigos ficam em vencidosAntigos. */
function migrarAssuntosUnificados(est) {
  est.assuntosV = 1;
  const antes = { ...est.vencidos };
  if (!Object.keys(antes).length) return;
  const memo = new Map();
  const chave = (d, a) => {
    const k = d + "|" + a;
    if (!memo.has(k)) memo.set(k, slugDisciplina(d) + ":" + normalizarAssunto(a));
    return memo.get(k);
  };
  const mudou = new Set(), novas = {};
  for (const q of QUESTOES) if (q.av != null) {
    mudou.add(chave(q.disciplina, q.assunto));
    mudou.add(chave(q.disciplina, assuntoAntigo(q)));
  }
  for (const ed of [...Object.values(EDITAIS), null]) {
    const soma = new Map();
    for (const q of QUESTOES) {
      const nova = chave(q.disciplina, q.assunto);
      if (!mudou.has(nova) || questaoReservada(q) || (ed && !questaoNaTrilha(q, ed))) continue;
      if (!soma.has(nova)) soma.set(nova, { total: 0, ganhas: 0, estrelas: 3 });
      const s = soma.get(nova), e = antes[chave(q.disciplina, assuntoAntigo(q))];
      s.total++;
      if (e != null) { s.ganhas++; s.estrelas = Math.min(s.estrelas, e); }
    }
    for (const [k, s] of soma) if (s.ganhas * 2 >= s.total) novas[k] = Math.max(novas[k] || 0, s.estrelas);
  }
  est.vencidosAntigos = antes;
  for (const k of mudou) delete est.vencidos[k];
  Object.assign(est.vencidos, novas);
}

/* Rodada salva que aponta para questão fora do banco não pode ser desenhada;
   a que traz questão que saiu da trilha (recorte do edital) recomeça. */
function rodadaValida(run) {
  return Array.isArray(run.teste) && run.teste.every(id => { const q = questaoPorId(id); return !!q && noEscopo(q); });
}

function gravarJornada(estado) {
  /* poda vistos fora da janela: o objeto não cresce para sempre */
  const limite = Date.now() - JORNADA.recenteMs;
  for (const k in estado.vistos) if (estado.vistos[k] < limite) delete estado.vistos[k];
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

function chavesVencidas(fase) { return (fase.chaves || []).map(k => slugDisciplina(fase.mundo) + ":" + k); }

/* Conclusão NUNCA é revogada. A derivada do histórico é gravada no cache na
   primeira vez em que aparece (estado._sujo avisa quem chamou para gravar):
   antes, um erro no Banco podia "desconcluir" a fase e bloquear as seguintes. */
function faseConcluida(fase, estado) {
  estado = estado || lerJornada();
  /* estado parcial (versão anterior do app, ou montado à mão) */
  for (const k of ["fases", "vencidos", "vistos", "stats", "medalhas"]) if (!estado[k]) estado[k] = {};
  const reg = estado.fases[fase.id];
  if (reg && reg.concluida) return { concluida: true, estrelas: reg.estrelas || 0, origem: reg.origem || "campanha" };
  /* id mudou (lote novo / plano): o progresso continua valendo por assunto */
  const ks = chavesVencidas(fase);
  if (fase.tipo !== "chefao" && ks.length && ks.every(k => estado.vencidos[k] != null)) {
    const estrelas = Math.min(...ks.map(k => estado.vencidos[k]));
    estado.fases[fase.id] = { concluida: true, estrelas, origem: estrelas ? "campanha" : "historico", data: Date.now() };
    estado._sujo = true;
    return { concluida: true, estrelas, origem: estado.fases[fase.id].origem };
  }
  /* O Chefão só se vence jogando: é a prova do mundo inteiro. */
  if (fase.tipo !== "chefao" && dominioDerivado(fase).domina) {
    estado.fases[fase.id] = { concluida: true, estrelas: 0, origem: "historico", data: Date.now() };
    for (const k of ks) if (estado.vencidos[k] == null) estado.vencidos[k] = 0;
    estado._sujo = true;
    return { concluida: true, estrelas: 0, origem: "historico" };
  }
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
  return { fases, chefao, concluidas, total, feitos, pct: total ? Math.round(feitos / total * 100) : 0 };
}

/* ---------------- Montagem do teste e do briefing ---------------- */
function ultimaRespostaEm(qid) {
  const h = APP_STATE.respostas[qid];
  return h && h.length ? h[h.length - 1].data : null;
}

/* Ordem de preferência: nunca visto → visto há mais de 48h (o mais antigo
   primeiro). "Visto" = respondido OU lido numa ficha. Item visto nas últimas
   48h NUNCA entra: se não houver JORNADA.testeMinimo itens frescos, não há
   teste — a fase pede intervalo (acerto por reconhecimento não é domínio, e
   viraria estrela de graça). O resultado sai ordenado por dificuldade
   crescente: o teste escala ●→●●● como as fases de um jogo. */
function montarTesteJornada(fase, usados, n, agora, vistos) {
  agora = agora || Date.now();
  vistos = vistos || {};
  const exclui = new Set(usados || []);
  const cand = embaralhar(fase.qids.filter(id => !exclui.has(id)));
  const vistoEm = id => Math.max(ultimaRespostaEm(id) || 0, vistos[id] || 0) || null;
  const balde = id => {
    const t = vistoEm(id);
    if (t === null) return 0;
    return agora - t >= JORNADA.recenteMs ? 1 : 2;
  };
  const dificuldadeAlvo = fase.tipo === "chefao";
  const frescos = cand.map((id, ordem) => {
    const q = questaoPorId(id);
    return { id, b: balde(id), t: vistoEm(id) || 0, d: q ? q.dificuldade : 2, ordem };
  }).filter(p => p.b < 2);
  frescos.sort((a, b) => a.b - b.b
    || (dificuldadeAlvo ? b.d - a.d : 0)
    || (a.b === 1 ? a.t - b.t : 0)
    || a.ordem - b.ordem);
  if (frescos.length < JORNADA.testeMinimo) return null;
  /* Par repetido ou espelhado não cai no mesmo teste (semPares, engine.js).
     Se sem os pares faltar item para o teste mínimo, completa com eles: a
     regra encurta o teste, mas nunca trava a fase. */
  const porQ = new Map(frescos.map(p => [questaoPorId(p.id), p]));
  let escolhidos = semPares([...porQ.keys()].filter(Boolean), n).map(q => porQ.get(q));
  if (escolhidos.length < JORNADA.testeMinimo) {
    escolhidos = escolhidos.concat(frescos.filter(p => !escolhidos.includes(p)).slice(0, JORNADA.testeMinimo - escolhidos.length));
  }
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
  const doTeste = (teste || []).map(questaoPorId).filter(Boolean);
  const alvo = new Set(focoSubassuntos && focoSubassuntos.length
    ? focoSubassuntos
    : (teste || []).map(id => (questaoPorId(id) || {}).subassunto).filter(Boolean));
  const cand = embaralhar(fase.qids.filter(id => !exclui.has(id)))
    .map(id => questaoPorId(id))
    .filter(q => q && !temParEm(q, doTeste) &&
      !tokTeste.some(t => jaccard(t, tokensDe(q.enunciado)) >= JORNADA.similaridadeMax));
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
function marcarVistos(estado, qids) {
  const agora = Date.now();
  for (const id of qids || []) estado.vistos[id] = agora;
}

function novaRodada(faseId, estado) {
  estado = estado || lerJornada();
  const fase = indiceJornada().fasesPorId.get(faseId);
  if (!fase) return { erro: "Fase não encontrada." };
  const n = fase.tipo === "chefao" ? JORNADA.chefao : JORNADA.teste;
  const teste = montarTesteJornada(fase, [], n, Date.now(), estado.vistos);
  if (!teste) return { erro: "Você já viu as questões desta fase nas últimas 48h. Elas voltam a valer depois do intervalo: o espaçamento é o que transforma reconhecimento em memória. Enquanto isso, avance em outra operação." };
  /* O Chefão não avisa: sem briefing. */
  const briefing = fase.tipo === "chefao" ? [] : montarBriefingJornada(fase, teste, [], JORNADA.briefing);
  return {
    faseId, etapa: fase.tipo === "chefao" ? "teste" : "briefing", tentativa: 1,
    teste, n: teste.length, briefing, usados: [...teste, ...briefing],
    respostas: [], idx: 0, combo: 0, comboMax: 0, reprovacoes: 0, inicio: Date.now(),
  };
}

/* Depois de reprovar: reforço dos subassuntos errados + teste inédito. */
function rodadaDeReforco(run, estado) {
  estado = estado || lerJornada();
  const fase = indiceJornada().fasesPorId.get(run.faseId);
  if (!fase) return { erro: "Fase não encontrada." };
  const n = fase.tipo === "chefao" ? JORNADA.chefao : JORNADA.teste;
  const teste = montarTesteJornada(fase, run.usados, n, Date.now(), estado.vistos);
  if (!teste) return { erro: "Você esgotou as questões inéditas desta fase por hoje. Revise o reforço com calma e volte depois de 48h: o intervalo faz parte do aprendizado." };
  const errados = run.respostas.filter(r => !r.branco && !r.correta).map(r => r.qid);
  const brancos = run.respostas.filter(r => r.branco).map(r => r.qid);
  const foco = [...new Set([...errados, ...brancos].map(id => (questaoPorId(id) || {}).subassunto).filter(Boolean))];
  const briefing = montarBriefingJornada(fase, teste, run.usados, JORNADA.briefing, foco);
  /* Reprovação "de verdade" (≥3 respostas decididas) é o que vale para a
     medalha Fênix — reprovar chutando tudo de propósito não conta. */
  const decididas = run.respostas.filter(r => !r.branco).length;
  return {
    ...run, etapa: "reforco", tentativa: run.tentativa + 1,
    reforcoDe: errados, reforcoBrancos: brancos, teste, n: teste.length, briefing,
    usados: [...run.usados, ...teste, ...briefing],
    reprovacoes: (run.reprovacoes || 0) + (decididas >= 3 ? 1 : 0),
    respostas: [], idx: 0, combo: 0, comboMax: 0, inicio: Date.now(),
  };
}

/* Combo = decisões sem erro. Acerto soma; branco declarado como chute ou
   dúvida também soma (é a decisão certa no CEBRASPE quando não se sabe);
   branco sem confiança declarada, ou com "certeza", só preserva; erro zera.
   Sem isso o combo empurraria o candidato a arriscar o duvidoso. */
function registrarRespostaNaRodada(run, qid, correta, branco, confianca) {
  if (run.respostas.some(r => r.qid === qid)) return run;
  if (run.teste[run.respostas.length] !== qid) return run; /* fora de ordem / outra tela */
  const q = questaoPorId(qid);
  const me = !!q && formatoDaQuestao(q) === "ME";
  const conf = confianca || null;
  const respostas = [...run.respostas, { qid, correta: !!correta && !branco, branco: !!branco, me,
    confianca: conf, pegadinha: q ? q.pegadinha || null : null }];
  const brancoSabio = branco && (conf === 1 || conf === 2);
  const combo = branco ? (brancoSabio ? run.combo + 1 : run.combo) : correta ? run.combo + 1 : 0;
  return { ...run, respostas, combo, comboMax: Math.max(run.comboMax, combo) };
}

/* Fecha a fase aprovada no cache local, guardando o melhor resultado, e
   atualiza os contadores das medalhas. */
function concluirFase(estado, faseId, aval, run) {
  const fase = indiceJornada().fasesPorId.get(faseId);
  const ant = estado.fases[faseId] || {};
  estado.fases[faseId] = {
    concluida: true, origem: "campanha",
    estrelas: Math.max(ant.estrelas || 0, aval.estrelas),
    melhor: Math.max(ant.melhor == null ? -Infinity : ant.melhor, aval.liquida),
    vitorias: (ant.vitorias || 0) + 1,
    data: Date.now(),
  };
  if (fase && fase.tipo !== "chefao") {
    for (const k of chavesVencidas(fase)) estado.vencidos[k] = Math.max(estado.vencidos[k] || 0, aval.estrelas);
  }
  const s = estado.stats;
  const inc = (k, v = 1) => { s[k] = (s[k] || 0) + v; };
  inc("vitorias");
  if (fase && fase.tipo === "chefao") inc("chefoes");
  if (aval.estrelas === 3 && run && run.n >= JORNADA.teste) inc("perfeitas");
  if (run && run.reprovacoes > 0) inc("fenix");
  /* Branco estratégico só é virtude onde o erro desconta. */
  if (run && aval.erros === 0 && editalDoFoco()?.descontoPorErro !== false &&
      run.respostas.some(r => r.branco && (r.confianca === 1 || r.confianca === 2))) inc("sangueFrio");
  s.comboMax = Math.max(s.comboMax || 0, run ? run.comboMax : 0);
  return estado;
}

/* "Fase do dia": no mundo de maior peso × (1 − progresso), a primeira fase
   disponível. É o atalho de reta final — escolhe onde a próxima hora rende
   mais, em vez de o candidato vagar pelo mapa. */
function faseDoDia(estado) {
  estado = estado || lerJornada();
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

function diasParaProva() {
  /* Mesma regra de data do Plano (calendarioDaProva): data própria já
     passada não vence a data futura do edital. */
  const data = calendarioDaProva().dataProva;
  if (!data) return null;
  const hoje = new Date(); hoje.setHours(0, 0, 0, 0);
  return Math.ceil((new Date(data + "T00:00:00") - hoje) / 864e5);
}

/* ---------------- Medalhas da Operação ----------------
   Revisadas pelo agente crítico. Premiam COMPETÊNCIA CEBRASPE, não volume:
   cortadas as que se farmam (combo como medalha, acerto por padrão da
   banca — o acervo tem padrões previsíveis, e premiá-los ensinaria a
   explorar o viés —, missões diárias que empurram volume).
   Raridade: comum < rara < épica < lendária. Medalhas em níveis
   (Sem Arranhões) aparecem como uma só, com o nível atual. */
const MEDALHAS = [
  { id: "primeira-missao", nome: "Primeira Missão", icone: "🎖️", raridade: "comum",
    desc: "Vença sua primeira fase da campanha.", alvo: 1, valor: c => c.stats.vitorias || 0 },
  { id: "sem-arranhoes-1", grupo: "sem-arranhoes", nivel: 1, nome: "Sem Arranhões", icone: "🛡️", raridade: "rara",
    desc: "Vença uma fase com 3 estrelas: nenhum erro.", alvo: 1, valor: c => c.stats.perfeitas || 0 },
  { id: "sem-arranhoes-2", grupo: "sem-arranhoes", nivel: 2, nome: "Sem Arranhões II", icone: "🛡️", raridade: "epica",
    desc: "Vença 3 fases com 3 estrelas.", alvo: 3, valor: c => c.stats.perfeitas || 0 },
  { id: "sem-arranhoes-3", grupo: "sem-arranhoes", nivel: 3, nome: "Intocável", icone: "💎", raridade: "lendaria",
    desc: "Vença 5 fases com 3 estrelas.", alvo: 5, valor: c => c.stats.perfeitas || 0 },
  { id: "sangue-frio", nome: "Sangue Frio", icone: "🧊", raridade: "epica",
    desc: "Vença uma fase sem erro, deixando em branco ao menos um item que você declarou chute ou dúvida. É a habilidade CEBRASPE pura.",
    alvo: 1, valor: c => c.stats.sangueFrio || 0, soComDesconto: true },
  { id: "fenix", nome: "Fênix", icone: "🔥", raridade: "rara",
    desc: "Reprove, estude o reforço e vença a mesma fase na revanche.", alvo: 1, valor: c => c.stats.fenix || 0 },
  { id: "cacador", nome: "Alvo Neutralizado", icone: "🎯", raridade: "epica",
    desc: "Derrote o chefão (alvo principal) de uma operação.", alvo: 1, valor: c => c.stats.chefoes || 0 },
  { id: "operacao-encerrada", nome: "Operação Encerrada", icone: "👑", raridade: "lendaria",
    desc: "Conclua todas as fases e o chefão de uma disciplina.", alvo: 1, valor: c => c.mundoCompleto,
    progresso: c => c.melhorMundo },
  { id: "certeza-calibrada", nome: "Certeza Calibrada", icone: "🎯", raridade: "epica",
    desc: "Acerte 10 respostas seguidas marcadas como \"certeza\" (em qualquer modo de estudo).", alvo: 10,
    valor: c => c.certezaSeguida },
];

/* Maior sequência de respostas "certeza" corretas, em ordem cronológica.
   Derivada do histórico sincronizado: vale em qualquer aparelho e modo. */
function maiorSequenciaCerteza() {
  const lista = [];
  for (const qid in APP_STATE.respostas) {
    for (const h of APP_STATE.respostas[qid]) if (h.confianca === 3 && !h.branco) lista.push(h);
  }
  lista.sort((a, b) => a.data - b.data);
  let atual = 0, maior = 0;
  for (const h of lista) { atual = h.correta ? atual + 1 : 0; maior = Math.max(maior, atual); }
  return maior;
}

function contextoMedalhas(estado) {
  let mundoCompleto = 0, melhorMundo = { feitos: 0, total: 0 };
  for (const m of indiceJornada().mundos) {
    if (!m.fases.length || !m.chefao) continue;
    const s = situacaoMundo(m, estado);
    if (s.feitos === s.total) mundoCompleto = 1;
    if (s.total && s.feitos / s.total > (melhorMundo.total ? melhorMundo.feitos / melhorMundo.total : -1)) {
      melhorMundo = { feitos: s.feitos, total: s.total, nome: m.disciplina };
    }
  }
  return { stats: estado.stats, mundoCompleto, melhorMundo, certezaSeguida: maiorSequenciaCerteza() };
}

/* Lista de medalhas com progresso. As desbloqueadas pela primeira vez
   são gravadas em estado.medalhas e devolvidas em `novas` — quem chamou
   comemora e grava. Medalha desbloqueada não volta a trancar. */
function avaliarMedalhas(estado) {
  const ctx = contextoMedalhas(estado);
  const novas = [];
  /* Em trilha sem desconto por erro (PM-BA, PC-PE), branco vale zero:
     a medalha que premia o branco não aparece, a não ser já conquistada. */
  const semDesconto = editalDoFoco()?.descontoPorErro === false;
  const lista = MEDALHAS.filter(m => !(m.soComDesconto && semDesconto && !estado.medalhas[m.id])).map(m => {
    const valor = m.valor(ctx);
    const ok = !!estado.medalhas[m.id] || valor >= m.alvo;
    if (ok && !estado.medalhas[m.id]) { estado.medalhas[m.id] = Date.now(); estado._sujo = true; novas.push(m.id); }
    const prog = m.progresso ? m.progresso(ctx) : null;
    return { ...m, desbloqueada: ok, data: estado.medalhas[m.id] || null,
      atual: prog ? prog.feitos : Math.min(valor, m.alvo), total: prog ? prog.total || 1 : m.alvo,
      detalhe: prog && prog.nome ? prog.nome : null };
  });
  /* Em grupo (níveis), mostra só o maior nível conquistado ou o próximo. */
  const exibidas = [];
  const grupos = new Map();
  for (const m of lista) {
    if (!m.grupo) { exibidas.push(m); continue; }
    if (!grupos.has(m.grupo)) grupos.set(m.grupo, []);
    grupos.get(m.grupo).push(m);
  }
  for (const [, niveis] of grupos) {
    const prox = niveis.find(n => !n.desbloqueada);
    const ultimo = [...niveis].reverse().find(n => n.desbloqueada);
    exibidas.splice(1, 0, prox || ultimo);
  }
  return { todas: lista, exibidas, novas: novas.map(id => lista.find(m => m.id === id)),
    total: lista.length, desbloqueadas: lista.filter(m => m.desbloqueada).length };
}
