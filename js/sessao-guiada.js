/* =====================================================================
   QUESTLAB — Sessão guiada de 50 minutos

   Junta numa rotina só o que o app já fazia em telas separadas:
     1. Lembrar  ( 5 min) evocar a última sessão e as revisões vencidas
     2. Ler      (15 min) aula ou norma, com uma dúvida definida antes
     3. Praticar (20 min) questões inéditas no formato da prova
     4. Corrigir (10 min) regra com as próprias palavras e um caso diferente

   As respostas usam responder(), como no resto do app: entram no histórico,
   no FSRS e no Caderno de Erros. Aqui fica só o andamento da sessão, salvo
   neste aparelho por conta (a RPC sincronizar_estudo não conhece o campo).

   O relógio orienta, não obriga: nenhuma etapa avança sozinha.
   ===================================================================== */

const GUIADA_ETAPAS = [
  { nome: "Lembrar", min: 5 },
  { nome: "Ler", min: 15 },
  { nome: "Praticar", min: 20 },
  { nome: "Corrigir", min: 10 },
];
const GUIADA_REVISOES = 3;
const GUIADA_INEDITAS = 10;
const GUIADA_MIN_TEMA = 5;      /* inéditas para o assunto poder ser sugerido */
const GUIADA_CASOS = 2;
const GUIADA_HISTORICO = 60;
const GUIADA_VALIDADE = 12 * 36e5;
/* Entre dois tiques, um salto maior que isto é aparelho suspenso, não estudo. */
const GUIADA_SALTO_MAX = 45 * 6e4;
/* Fora da leitura a tela está em uso: um salto acima de um minuto é aparelho bloqueado. */
const GUIADA_SALTO_TELA = 6e4;

let guiadaMem = null;           /* { chave, ativa, historico } */
let guiadaTique = null;         /* instante da última contagem de tempo */
let guiadaIntervalo = null;
let guiadaGravadoEm = 0;

/* ---------------- estado ---------------- */
function chaveGuiada() { return "questlab.guiada.v1." + (CURRENT_USER?.id || "local"); }

/* O que está no disco, já conferido. `encerrada` é o início da última sessão
   fechada: impede outra aba do app de reabrir uma sessão que já terminou. */
function discoGuiada() {
  let salvo = null;
  try { salvo = JSON.parse(localStorage.getItem(chaveGuiada())); } catch { /* sem armazenamento */ }
  const a = salvo?.ativa;
  const valida = a && Number.isInteger(a.etapa) && GUIADA_ETAPAS[a.etapa] && a.listas && a.idx && a.respostas && Array.isArray(a.tempo);
  return { ativa: valida ? a : null, historico: Array.isArray(salvo?.historico) ? salvo.historico : [], encerrada: +salvo?.encerrada || 0 };
}

function lerGuiada() {
  const chave = chaveGuiada();
  if (guiadaMem?.chave === chave) return guiadaMem;
  guiadaMem = { chave, ...discoGuiada() };
  guiadaTique = null;
  return guiadaMem;
}

/* Une o que outra aba gravou: histórico somado, sessão encerrada continua
   encerrada e, entre duas abertas, vale a mais nova. */
function unirDiscoGuiada(g) {
  const d = discoGuiada();
  const porInicio = new Map([...d.historico, ...g.historico].map(h => [h.inicio ?? h.data, h]));
  g.historico = [...porInicio.values()].sort((a, b) => a.data - b.data).slice(-GUIADA_HISTORICO);
  g.encerrada = Math.max(g.encerrada, d.encerrada);
  if (g.ativa && g.ativa.inicio <= g.encerrada) g.ativa = null;
  if (d.ativa && d.ativa.inicio > Math.max(g.encerrada, g.ativa?.inicio || 0)) g.ativa = d.ativa;
}

function gravarGuiada() {
  const g = lerGuiada();
  unirDiscoGuiada(g);
  if (g.ativa) g.ativa.visto = Date.now();
  guiadaGravadoEm = Date.now();
  try {
    localStorage.setItem(g.chave, JSON.stringify({ ativa: g.ativa, historico: g.historico, encerrada: g.encerrada }));
    return true;
  } catch { return false; }
}

/* Outra aba gravou. O objeto da sessão é atualizado no lugar, porque a tela
   aberta guarda referência a ele; só redesenha se o andamento mudou. */
function passoGuiada(s) { return s ? JSON.stringify([s.inicio, s.etapa, s.passo, s.idx]) : ""; }
function sincronizarAbasGuiada(e) {
  if (e.key !== chaveGuiada() || guiadaMem?.chave !== e.key) return;
  const antes = guiadaMem.ativa, passo = passoGuiada(antes);
  const novo = discoGuiada();
  if (antes && novo.ativa?.inicio === antes.inicio) {
    const tempo = novo.ativa.tempo.map((t, i) => Math.max(t, antes.tempo[i] || 0));
    novo.ativa = Object.assign(antes, novo.ativa, { tempo });
  }
  guiadaMem = { chave: e.key, ...novo };
  if (antes && currentView === "guiada" && passoGuiada(novo.ativa) !== passo && !document.querySelector(".micro-obrigatorio")) renderGuiada();
}
window.addEventListener("storage", sincronizarAbasGuiada);
/* Ao voltar para a tela, o tempo ausente não conta como prática. */
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && guiadaTique !== null && lerGuiada().ativa?.etapa !== 1) guiadaTique = Date.now();
});

function trilhaGuiada() {
  return [APP_STATE.config.concursoFoco || "", APP_STATE.config.cargoFoco || ""].join("|");
}

function ultimaGuiada() {
  return lerGuiada().historico.findLast(h => h.trilha === trilhaGuiada()) || null;
}

/* ---------------- escolha das questões ---------------- */
function temaDe(q) { return q.disciplina + "\n" + q.assunto; }

/* Inédita de verdade: nunca respondida e fora também do pré-teste, que não
   entra no histórico mas já mostrou o gabarito ao aluno. */
function ineditasGuiada() {
  const vistos = lerEstudo().diagnosticos;
  return filtrarQuestoes({ formato: formatoPadraoSimulado(), somenteNaoRespondidas: true })
    .filter(q => !vistos[q.id] && !foraDoEditalAtivo(q) && (!q.vigencia || q.vigencia === "vigente"));
}

function placarPorTema() {
  const mapa = new Map();
  for (const [qid, hist] of Object.entries(respostasDoEscopo())) {
    const k = temaDe(QUESTOES_POR_ID.get(qid));
    const p = mapa.get(k) || { n: 0, erros: 0 };
    for (const h of hist) { p.n++; if (!h.correta) p.erros++; }
    mapa.set(k, p);
  }
  return mapa;
}

/* Uma sugestão por disciplina, na ordem do plano dirigido. Dentro da
   disciplina ganha o assunto com mais erro, ou ainda não visto e com mais
   questões. A disciplina da última sessão vai para o fim da fila: alternar
   matéria entre sessões também é espaçamento. */
function sugerirTemasGuiada(n = 3) {
  const placar = placarPorTema();
  const ultima = ultimaGuiada();
  const grupos = agruparItens(ineditasGuiada(), temaDe).filter(g => g.length >= GUIADA_MIN_TEMA);
  const porDisc = new Map();
  for (const g of grupos) {
    const { disciplina, assunto } = g[0];
    if (ultima && ultima.disciplina === disciplina && ultima.assunto === assunto) continue;
    const p = placar.get(temaDe(g[0])) || { n: 0, erros: 0 };
    const tema = { disciplina, assunto, ineditas: g.length, n: p.n, erros: p.erros,
      peso: (p.erros + 1) / (p.n + 2) * Math.log2(1 + g.length) };
    const atual = porDisc.get(disciplina);
    if (!atual || tema.peso > atual.peso) porDisc.set(disciplina, tema);
  }
  const ordem = planoEstudoDirigido().foco.map(f => f.disciplina);
  const posicao = t => {
    const i = ordem.indexOf(t.disciplina);
    return (i < 0 ? 1000 : i) + (ultima?.disciplina === t.disciplina ? 5000 : 0);
  };
  return [...porDisc.values()].sort((a, b) => posicao(a) - posicao(b) || b.peso - a.peso).slice(0, n);
}

/* Tema novo: bloco só dele, do mais fácil ao mais difícil. Tema já
   praticado: seis dele e até quatro de outros assuntos praticados, porque
   intercalar só ajuda quem já tem alguma noção do que está comparando
   (mesma regra do Simulado intercalado). Sempre sobram itens do tema para
   o caso diferente da etapa 4. */
function montarIneditasGuiada(disciplina, assunto) {
  const grupos = agruparItens(embaralhar(ineditasGuiada()), temaDe);
  const chave = temaDe({ disciplina, assunto });
  const doTema = grupos.find(g => temaDe(g[0]) === chave) || [];
  const tentativas = tentativasPorAssunto();
  const reserva = Math.min(GUIADA_CASOS, Math.max(0, doTema.length - 1));
  const praticado = doTema.length > 0 && assuntoPraticado(doTema, tentativas);
  let outros = [];
  if (praticado) {
    for (const g of grupos.filter(g => temaDe(g[0]) !== chave && assuntoPraticado(g, tentativas)).slice(0, 2))
      outros.push(...semPares(g, 2, outros));
  }
  /* A reserva sai antes e sem par com a prática; senão o caso seria descartado depois. */
  const casos = semPares(doTema, reserva, outros);
  const limite = Math.min(GUIADA_INEDITAS - outros.length, doTema.length - reserva);
  let tema = semPares(doTema.filter(q => !casos.includes(q)), limite, [...outros, ...casos]);
  if (!tema.length) tema = semPares(doTema, limite, outros);
  if (!praticado) return tema.sort((a, b) => a.dificuldade - b.dificuldade).map(q => q.id);
  const fila = [];
  const passo = outros.length ? Math.max(1, Math.floor(tema.length / outros.length)) : 0;
  tema.forEach((q, i) => {
    fila.push(q);
    if (passo && (i + 1) % passo === 0 && outros.length) fila.push(outros.shift());
  });
  return fila.concat(outros).map(q => q.id);
}

function precisaCaso(r) { return r.branco || !r.correta || r.confianca === 1 || r.confianca === 2; }

/* Caso diferente: para cada tropeço, uma inédita do mesmo assunto, de
   preferência no mesmo tópico e com a mesma pegadinha. Sem tropeço, um item
   do tema da sessão com a maior dificuldade disponível. */
function escolherCasosGuiada(s) {
  const usados = new Set(Object.values(s.listas).flat());
  const livres = embaralhar(ineditasGuiada()).filter(q => !usados.has(q.id));
  const jaVistas = s.listas.ineditas.map(id => QUESTOES_POR_ID.get(id)).filter(Boolean);
  const casos = [];
  const pega = (pool, custo) => {
    const q = pool.filter(q => !casos.includes(q) && !temParEm(q, jaVistas) && !temParEm(q, casos))
      .sort((a, b) => custo(a) - custo(b))[0];
    if (q) casos.push(q);
  };
  /* Erros antes de dúvidas: são só duas vagas. */
  const grau = r => (!r.correta && !r.branco ? 0 : r.branco ? 1 : r.confianca === 1 ? 2 : 3);
  for (const r of s.respostas.ineditas.filter(precisaCaso).sort((a, b) => grau(a) - grau(b))) {
    if (casos.length >= GUIADA_CASOS) break;
    const o = QUESTOES_POR_ID.get(r.qid);
    if (!o) continue;
    pega(livres.filter(q => temaDe(q) === temaDe(o)), q =>
      (q.subassunto === o.subassunto ? 0 : 4) + (q.pegadinha === o.pegadinha ? 0 : 2) + Math.abs(q.dificuldade - o.dificuldade));
  }
  if (!casos.length) pega(livres.filter(q => temaDe(q) === temaDe(s)), q => -q.dificuldade);
  return casos.map(q => q.id);
}

/* ---------------- andamento ---------------- */
function criarGuiada(disciplina, assunto) {
  const ineditas = montarIneditasGuiada(disciplina, assunto);
  if (!ineditas.length) return null;
  const g = lerGuiada();
  g.ativa = {
    trilha: trilhaGuiada(), disciplina, assunto, inicio: Date.now(), etapa: 0, passo: "texto",
    listas: { revisoes: filaRevisao(GUIADA_REVISOES).map(q => q.id), ineditas, casos: [] },
    idx: { revisoes: 0, ineditas: 0, casos: 0 },
    respostas: { revisoes: [], ineditas: [], casos: [] },
    tempo: [0, 0, 0, 0], lembranca: "", duvida: "", regra: "",
  };
  guiadaTique = Date.now();
  gravarGuiada();
  return g.ativa;
}

function listaAtualGuiada(s) {
  if (s.passo !== "questoes") return null;
  return ["revisoes", null, "ineditas", "casos"][s.etapa];
}

/* Próxima questão da lista. Pula o que saiu do banco ou do plano e o que o
   aluno já respondeu em outra tela: inédita vista ou revisão já feita. */
function questaoAtualGuiada(s) {
  const lista = listaAtualGuiada(s);
  if (!lista) return null;
  for (; s.idx[lista] < s.listas[lista].length; s.idx[lista]++) {
    const q = QUESTOES_POR_ID.get(s.listas[lista][s.idx[lista]]);
    if (!q || !questaoLiberada(q)) continue;
    if (lista === "revisoes" ? !(APP_STATE.srs[q.id] && proximaRevisao(q.id) <= Date.now()) : APP_STATE.respostas[q.id]?.length) continue;
    return q;
  }
  return null;
}

function registrarNaGuiada(s, lista, r) {
  s.respostas[lista].push({ qid: r.qid, correta: r.correta, branco: r.branco, confianca: r.confianca || null });
  s.idx[lista]++;
  gravarGuiada();
}

/* Avança um passo. Devolve false quando a sessão terminou. */
function avancarGuiada(s) {
  contarTempoGuiada();
  if (s.etapa === 0 && s.passo === "texto") s.passo = "questoes";
  else if (s.etapa === 0) { s.etapa = 1; s.passo = "texto"; }
  else if (s.etapa === 1) { s.etapa = 2; s.passo = "questoes"; }
  else if (s.etapa === 2) { s.etapa = 3; s.passo = "texto"; }
  else if (s.passo === "texto") { s.listas.casos = escolherCasosGuiada(s); s.passo = "questoes"; }
  else return false;
  /* Sem revisão vencida ou sem caso disponível, o passo não existe. */
  if (listaAtualGuiada(s) && !questaoAtualGuiada(s)) return avancarGuiada(s);
  gravarGuiada();
  return true;
}

function contaGuiada(respostas) {
  return { n: respostas.length, acertos: respostas.filter(r => r.correta).length,
    inseguros: respostas.filter(r => r.correta && (r.confianca === 1 || r.confianca === 2)).length };
}

/* Fecha a sessão e guarda o resumo. Sessão sem nenhuma resposta e sem
   leitura não vira histórico: apareceria como "última sessão" vazia. */
function encerrarGuiada(completa) {
  const g = lerGuiada(), s = g.ativa;
  if (!s) return null;
  contarTempoGuiada();
  const resumo = { data: Date.now(), inicio: s.inicio, trilha: s.trilha, disciplina: s.disciplina, assunto: s.assunto,
    semCaso: !!completa && !s.listas.casos.length,
    completa: !!completa, tempo: s.tempo.map(Math.round), regra: s.regra.trim(), duvida: s.duvida.trim(),
    revisoes: contaGuiada(s.respostas.revisoes), ineditas: contaGuiada(s.respostas.ineditas), casos: contaGuiada(s.respostas.casos) };
  const vale = s.etapa >= 2 && (resumo.ineditas.n > 0 || resumo.regra);
  if (vale) g.historico = [...g.historico, resumo].slice(-GUIADA_HISTORICO);
  g.encerrada = Math.max(g.encerrada, s.inicio);
  g.ativa = null;
  pararRelogioGuiada();
  gravarGuiada();
  return vale ? resumo : null;
}

/* ---------------- relógio ---------------- */
/* Fora da tela o tempo para, menos na leitura: a aula ou a lei costuma
   estar em outra aba, no papel ou em outra tela do próprio app. */
function contarTempoGuiada(agora = Date.now()) {
  const s = lerGuiada().ativa;
  if (!s) return;
  const d = guiadaTique === null ? 0 : agora - guiadaTique;
  guiadaTique = agora;
  const lendo = s.etapa === 1;
  if (d <= 0 || d > (lendo ? GUIADA_SALTO_MAX : GUIADA_SALTO_TELA)) return;
  if (!lendo && (currentView !== "guiada" || document.hidden)) return;
  s.tempo[s.etapa] += d;
}

function pararRelogioGuiada() {
  clearInterval(guiadaIntervalo);
  guiadaIntervalo = null;
  guiadaTique = null;
}

function ligarRelogioGuiada() {
  if (guiadaTique === null) guiadaTique = Date.now();
  if (!guiadaIntervalo) guiadaIntervalo = setInterval(tiqueGuiada, 1000);
  pintarRelogioGuiada();
}

function tiqueGuiada() {
  if (!lerGuiada().ativa) return pararRelogioGuiada();
  contarTempoGuiada();
  if (Date.now() - guiadaGravadoEm > 10000) gravarGuiada();
  pintarRelogioGuiada();
}

function relogioGuiada(ms) {
  const seg = Math.floor(ms / 1000);
  return Math.floor(seg / 60) + ":" + String(seg % 60).padStart(2, "0");
}

function pintarRelogioGuiada() {
  const s = lerGuiada().ativa, el = $("#guiada-tempo");
  if (!s || !el) return;
  const { min } = GUIADA_ETAPAS[s.etapa];
  el.textContent = `${relogioGuiada(s.tempo[s.etapa])} / ${min} min`;
  const aviso = s.tempo[s.etapa] >= min * 6e4
    ? (s.passo === "questoes" ? "Tempo da etapa cumprido. Termine esta questão e siga." : "Tempo da etapa cumprido. Siga quando concluir.") : "";
  const alvo = $("#guiada-aviso");
  if (alvo.textContent !== aviso) alvo.textContent = aviso;
}

/* ---------------- telas ---------------- */
function renderGuiada() {
  const s = lerGuiada().ativa;
  if (!s) return telaInicioGuiada();
  if (s.trilha !== trilhaGuiada() || Date.now() - s.visto > GUIADA_VALIDADE) return telaRetomarGuiada(s);
  if (listaAtualGuiada(s)) return telaQuestaoGuiada(s);
  ({ 0: telaLembrarGuiada, 1: telaLerGuiada, 3: telaCorrigirGuiada })[s.etapa](s);
}

/* Só um bloco de assunto único mostra o assunto no topo. Nas listas mistas o
   título diria o tema errado ou entregaria o que o aluno deve reconhecer. */
function subtituloGuiada(s) {
  const lista = listaAtualGuiada(s);
  const misto = lista && (lista !== "ineditas" || s.listas.ineditas.some(id => {
    const q = QUESTOES_POR_ID.get(id);
    return q && temaDe(q) !== temaDe(s);
  }));
  return misto ? `Etapa ${s.etapa + 1} de 4 · o assunto aparece depois da resposta` : `${escapeHtml(s.disciplina)} · ${escapeHtml(s.assunto)}`;
}

/* O botão clicado some no redesenho; sem isto o foco do teclado volta ao início. */
function focarGuiada() {
  const el = document.querySelector("#main .guiada-posicao, #main .card h3");
  if (!el) return;
  el.tabIndex = -1;
  el.focus({ preventScroll: true });
}

function molduraGuiada(s, corpo) {
  MAIN().innerHTML = topbar("Sessão guiada", subtituloGuiada(s),
    '<button class="btn ghost small" onclick="sairGuiada()">✕ Encerrar</button>') +
    `<ol class="guiada-passos" aria-label="Etapas da sessão">${GUIADA_ETAPAS.map((e, i) =>
      `<li class="${i < s.etapa ? "feita" : i === s.etapa ? "atual" : ""}" ${i === s.etapa ? 'aria-current="step"' : ""}>
        <b>${i + 1}. ${e.nome}</b><span>${e.min} min</span></li>`).join("")}</ol>
    <div class="estudo-linha faixa-foco"><span>Tempo da etapa <b id="guiada-tempo"></b></span>
      <span role="status" id="guiada-aviso"></span></div>` + corpo;
  ligarRelogioGuiada();
}

function temaCartaoGuiada(t, i) {
  const motivo = t.n ? `${t.erros} ${t.erros === 1 ? "erro ou branco" : "erros ou brancos"} em ${t.n} ${t.n === 1 ? "tentativa" : "tentativas"}` : "Ainda não praticado";
  return `<label class="guiada-tema"><input type="radio" name="guiada-tema" value="${i}" ${i === 0 ? "checked" : ""}>
    <span><b>${escapeHtml(t.assunto)}</b><small>${escapeHtml(t.disciplina)} · ${motivo} · ${t.ineditas} inéditas</small></span></label>`;
}

let guiadaSugestoes = [];
let guiadaOpcoes = [];
function telaInicioGuiada() {
  guiadaSugestoes = sugerirTemasGuiada();
  guiadaOpcoes = agruparItens(ineditasGuiada(), temaDe).filter(g => g.length >= GUIADA_MIN_TEMA)
    .map(g => ({ disciplina: g[0].disciplina, assunto: g[0].assunto, n: g.length }))
    .sort((a, b) => a.disciplina.localeCompare(b.disciplina, "pt-BR") || a.assunto.localeCompare(b.assunto, "pt-BR"));
  const topo = topbar("Sessão guiada", "50 minutos em quatro etapas, com um assunto por vez");
  if (!guiadaSugestoes.length) {
    MAIN().innerHTML = topo + (APP_STATE.config.plano !== "completo"
      ? `<div class="card empty">O plano gratuito não tem questões inéditas suficientes para montar a sessão guiada nesta trilha.
      <p><button class="btn" onclick="navigate('planos')">Ver planos</button></p></div>`
      : `<div class="card empty">Nenhum assunto da sua trilha tem ${GUIADA_MIN_TEMA} questões inéditas liberadas.
      <p><button class="btn" onclick="navigate('simulado')">Ir para o Simulado</button></p></div>`);
    return;
  }
  const etapas = ["Escreva o que lembra da última sessão e responda até 3 revisões vencidas.",
    "Leia a aula ou a norma do assunto com uma dúvida em mente.",
    "Responda até 10 questões que você nunca viu, no formato da prova.",
    "Escreva a regra com suas palavras e resolva um caso diferente."];
  MAIN().innerHTML = topo + `<section class="card estudo-painel">
    <h3>Escolha o assunto de hoje</h3>
    <fieldset class="guiada-temas"><legend class="hint">Sugestões pelo seu plano e pelos seus erros</legend>
      ${guiadaSugestoes.map(temaCartaoGuiada).join("")}
      <label class="guiada-tema"><input type="radio" name="guiada-tema" value="outro" id="guiada-outro">
        <span><b>Outro assunto</b><small>Escolha na lista abaixo</small></span></label></fieldset>
    <label>Lista de assuntos<select id="guiada-lista" onchange="$('#guiada-outro').checked=true">
      ${agruparItens(guiadaOpcoes.map((o, i) => ({ ...o, i })), o => o.disciplina).map(g => `<optgroup label="${escapeHtml(g[0].disciplina)}">
        ${g.map(o => `<option value="${o.i}">${escapeHtml(o.assunto)} (${o.n})</option>`).join("")}</optgroup>`).join("")}</select></label>
    <div class="estudo-linha"><button class="btn" onclick="comecarGuiada()">Começar a sessão</button></div>
    <div role="alert" id="guiada-erro"></div></section>
    <section class="card estudo-painel"><h3>Como funciona</h3>
      <ol class="guiada-como">${GUIADA_ETAPAS.map((e, i) => `<li><b>${e.nome} (${e.min} min).</b> ${etapas[i]}</li>`).join("")}</ol>
      <small>O tempo é uma referência: você decide quando avançar. Se sair, a sessão continua de onde parou neste aparelho.</small></section>` +
    historicoGuiadaHtml();
}

function historicoGuiadaHtml() {
  const lista = lerGuiada().historico.filter(h => h.trilha === trilhaGuiada()).slice(-5).reverse();
  if (!lista.length) return "";
  return `<section class="card estudo-painel"><h3>Últimas sessões</h3>${lista.map(h => `<div class="estudo-item">
    <b>${escapeHtml(h.assunto)}</b><small>${new Date(h.data).toLocaleDateString("pt-BR")} · ${escapeHtml(h.disciplina)} ·
    ${h.ineditas.acertos} de ${h.ineditas.n} inéditas${h.completa ? "" : " · encerrada antes do fim"}</small>
    ${h.regra ? `<p>${escapeHtml(h.regra)}</p>` : ""}</div>`).join("")}</section>`;
}

function comecarGuiada() {
  const v = document.querySelector('input[name="guiada-tema"]:checked')?.value;
  const tema = v === "outro" ? guiadaOpcoes[+$("#guiada-lista").value] : guiadaSugestoes[+v];
  if (!tema || !criarGuiada(tema.disciplina, tema.assunto)) {
    $("#guiada-erro").textContent = "Este assunto não tem mais questões inéditas. Escolha outro.";
    return;
  }
  renderGuiada();
  window.scrollTo(0, 0);
  focarGuiada();
}

function telaRetomarGuiada(s) {
  const outra = s.trilha !== trilhaGuiada();
  MAIN().innerHTML = topbar("Sessão guiada", "") + `<section class="card estudo-painel">
    <h3>Você deixou uma sessão aberta</h3>
    <p>${escapeHtml(s.disciplina)} · ${escapeHtml(s.assunto)}, na etapa ${s.etapa + 1} de 4 (${GUIADA_ETAPAS[s.etapa].nome}).
    ${outra ? "Ela é de outra trilha ou cargo. Para continuar, volte àquela trilha." : ""}</p>
    <div class="estudo-linha">${outra ? "" : '<button class="btn" onclick="retomarGuiada()">Continuar de onde parei</button>'}
    <button class="btn ${outra ? "" : "ghost"}" onclick="encerrarGuiada(false);renderGuiada()">Encerrar e começar outra</button></div></section>`;
}
function retomarGuiada() { gravarGuiada(); renderGuiada(); focarGuiada(); }

function telaLembrarGuiada(s) {
  const u = ultimaGuiada();
  const n = s.listas.revisoes.length;
  molduraGuiada(s, `<section class="card estudo-painel">
    <h3>O que você lembra${u ? " da última sessão" : ""}?</h3>
    <p>${u ? `Em ${new Date(u.data).toLocaleDateString("pt-BR")} você estudou <b>${escapeHtml(u.assunto)}</b> (${escapeHtml(u.disciplina)}). Sem consultar nada, escreva a regra principal.`
      : `Esta é a sua primeira sessão guiada nesta trilha. Sem consultar nada, escreva o que já sabe sobre <b>${escapeHtml(s.assunto)}</b>.`}</p>
    <label>Minha lembrança (opcional)
      <textarea id="guiada-lembranca" rows="4" maxlength="600" oninput="guardarTextoGuiada('lembranca',this.value)">${escapeHtml(s.lembranca)}</textarea></label>
    ${u?.regra ? `<details ontoggle="if(this.open)this.querySelector('p').focus()"><summary>Comparar com a regra que escrevi</summary><p tabindex="-1">${escapeHtml(u.regra)}</p></details>` : ""}
    <div class="estudo-linha"><button class="btn" onclick="seguirGuiada()">${n ? `Fazer ${n === 1 ? "1 revisão vencida" : `${n} revisões vencidas`}` : "Ir para a leitura"} →</button>
    ${n ? "" : "<small>Você não tem revisão vencida hoje.</small>"}</div></section>`);
}

function telaLerGuiada(s) {
  /* Tópico com uma ou duas questões costuma ser nome de item, não de conteúdo. */
  const topicos = agruparItens(questoesDoEscopo().filter(q => temaDe(q) === temaDe(s) && q.subassunto && q.subassunto !== q.assunto), q => q.subassunto)
    .filter(g => g.length >= 3).sort((a, b) => b.length - a.length).slice(0, 8).map(g => g[0].subassunto);
  const notas = lerEstudo().notas;
  const minhas = Object.entries(notas).filter(([id]) => { const q = QUESTOES_POR_ID.get(id); return q && temaDe(q) === temaDe(s); })
    .sort((a, b) => b[1].data - a[1].data).slice(0, 3);
  molduraGuiada(s, `<section class="card estudo-painel">
    <h3>Leia sobre ${escapeHtml(s.assunto)}</h3>
    <label>Antes de abrir o material: que dúvida esta leitura precisa resolver?
      <input id="guiada-duvida" maxlength="200" value="${escapeHtml(s.duvida)}" oninput="guardarTextoGuiada('duvida',this.value)" placeholder="Ex.: quando a regra não se aplica?"></label>
    <p>Abra a sua aula ou a norma e leia só o que responde à dúvida. O tempo continua contando se você trocar de aba ou de tela.</p>
    ${topicos.length ? `<div><b>Tópicos mais presentes nas questões deste assunto</b><ul class="guiada-topicos">${topicos.map(t => `<li>${escapeHtml(t)}</li>`).join("")}</ul></div>` : ""}
    ${minhas.length ? `<details><summary>Rever o que já escrevi sobre este assunto</summary>${minhas.map(([, n]) => `<p>${escapeHtml(n.texto)}</p>`).join("")}</details>` : ""}
    <div class="estudo-linha"><button class="btn" onclick="seguirGuiada()">Fechei o material, ir às questões →</button></div></section>`);
}

function telaQuestaoGuiada(s) {
  const q = questaoAtualGuiada(s);
  if (!q) return seguirGuiada();
  const lista = listaAtualGuiada(s);
  const pos = s.idx[lista] + 1, total = s.listas[lista].length;
  const rotulo = { revisoes: "Revisão vencida", ineditas: "Questão inédita", casos: "Caso diferente" }[lista];
  molduraGuiada(s, `<div class="sim-progress"><i style="width:${(pos - 1) / total * 100}%"></i></div>
    <p class="hint guiada-posicao">${rotulo} ${pos} de ${total}</p>` +
    questaoCardHtml(q, { modo: "guiada", ampliada: true, ocultarTema: true, onRegistrado: r => {
      registrarNaGuiada(s, lista, r);
      const b = $("#guiada-proxima");
      b.hidden = false;
      b.textContent = questaoAtualGuiada(s) ? "Próxima questão →" : lista === "casos" ? "Ver o resumo →" : "Ir para a próxima etapa →";
      $("#guiada-pular").hidden = true;
    } }) + `<div class="estudo-linha"><button class="btn" id="guiada-proxima" hidden onclick="proximaGuiada()"></button>
    <button class="btn ghost small" id="guiada-pular" onclick="seguirGuiada()">${lista === "casos" ? "Pular e ver o resumo" : "Pular para a próxima etapa"}</button></div>`);
  iniciarTimersVisiveis();
}

function telaCorrigirGuiada(s) {
  const notas = lerEstudo().notas;
  const itens = s.respostas.ineditas.filter(precisaCaso);
  const c = contaGuiada(s.respostas.ineditas);
  molduraGuiada(s, `<section class="card estudo-painel">
    <h3>${itens.length ? "O que precisa de correção" : c.n ? "Nenhum erro ou dúvida declarada" : "Você não respondeu às inéditas"}</h3>
    <p>${c.n ? `Você acertou ${c.acertos} de ${c.n} inéditas${c.inseguros ? `, ${c.inseguros} sem certeza` : ""}.` : "Escreva a regra que ficou da leitura."}</p>
    ${itens.map(r => { const q = QUESTOES_POR_ID.get(r.qid); return !q ? "" : `<details class="estudo-item"><summary>${r.branco ? "Em branco" : !r.correta ? "Erro" : r.confianca === 1 ? "Acerto no chute" : "Acerto com dúvida"} · ${escapeHtml(q.subassunto || q.assunto)}</summary>
      ${q.textoApoio ? textoBaseHtml(q) : ""}<p>${escapeHtml(q.enunciado)}</p>
      <p><b>Gabarito · ${escapeHtml(rotuloResposta(q, q.gabarito))}</b>${q.alternativas?.length ? " " + escapeHtml(q.alternativas["ABCDE".indexOf(q.gabarito)] || "") : ""}</p>
      ${notas[q.id] ? `<p><b>Minha explicação.</b> ${escapeHtml(notas[q.id].texto)}</p>` : ""}
      <button class="btn ghost small" onclick="verResolucaoCaderno(this,'${q.id}')">Consultar resolução</button></details>`; }).join("")}
    </section><form class="card estudo-painel" onsubmit="salvarRegraGuiada(this);return false">
    <h3>A regra de hoje</h3>
    ${s.duvida.trim() ? `<p>Sua dúvida era: <b>${escapeHtml(s.duvida.trim())}</b></p>` : ""}
    <label>Sem consultar, escreva em uma ou duas frases a regra mais importante de ${escapeHtml(s.assunto)}.
      <textarea required rows="3" maxlength="300" oninput="this.setCustomValidity('');guardarTextoGuiada('regra',this.value)">${escapeHtml(s.regra)}</textarea></label>
    <small>Ela volta no começo da próxima sessão, para você comparar com o que lembrar.</small>
    <div class="estudo-linha"><button class="btn">Salvar e resolver um caso diferente →</button></div></form>`);
}

function guardarTextoGuiada(campo, valor) {
  const s = lerGuiada().ativa;
  if (s) { s[campo] = valor; gravarGuiada(); }
}

function salvarRegraGuiada(form) {
  const campo = form.querySelector("textarea");
  campo.setCustomValidity(textoMicroValido(campo.value) ? "" : "Escreva a regra em uma ou duas frases.");
  if (!campo.reportValidity()) return;
  guardarTextoGuiada("regra", campo.value.trim());
  seguirGuiada();
}

function proximaGuiada() {
  if (pendenciaEstudo()) return;
  const s = lerGuiada().ativa;
  if (!s) return renderGuiada();
  if (!questaoAtualGuiada(s)) return seguirGuiada();
  renderGuiada();
  window.scrollTo(0, 0);
  focarGuiada();
}

function seguirGuiada() {
  if (pendenciaEstudo()) return;
  const s = lerGuiada().ativa;
  if (s && !avancarGuiada(s)) telaResumoGuiada(encerrarGuiada(true));
  else renderGuiada();
  window.scrollTo(0, 0);
  focarGuiada();
}

async function sairGuiada() {
  if (pendenciaEstudo()) return;
  const ok = await mostrarConfirm("Encerrar fecha esta sessão de vez; as respostas já dadas ficam no seu histórico. Se quiser só pausar, cancele e saia pelo menu.", "Encerrar a sessão agora?");
  if (!ok || currentView !== "guiada") return;
  const r = encerrarGuiada(false);
  if (r) telaResumoGuiada(r); else renderGuiada();
  window.scrollTo(0, 0);
  focarGuiada();
}

function telaResumoGuiada(r) {
  if (!r) return renderGuiada();
  const total = r.tempo.reduce((a, b) => a + b, 0);
  const linha = (nome, c) => c.n ? `<div class="radar-linha">${nome}<span class="pct">${c.acertos} de ${c.n}</span></div>` : "";
  MAIN().innerHTML = topbar(r.completa ? "Sessão concluída" : "Sessão encerrada", `${escapeHtml(r.disciplina)} · ${escapeHtml(r.assunto)}`) +
    `<section class="card estudo-painel"><h3>Resultado</h3>
      ${linha("Revisões", r.revisoes)}${linha("Inéditas", r.ineditas)}${linha("Caso diferente", r.casos)}
      ${r.semCaso ? "<p>Não havia outro caso inédito deste assunto para a etapa 4.</p>" : ""}
      ${r.ineditas.inseguros ? `<p>${r.ineditas.inseguros === 1 ? "Um acerto veio" : `${r.ineditas.inseguros} acertos vieram`} sem certeza. ${r.ineditas.inseguros === 1 ? "Ele volta" : "Eles voltam"} mais cedo na revisão.</p>` : ""}
      <div class="radar-linha">Tempo de estudo<span class="pct">${Math.round(total / 6e4)} min</span></div>
      <small>${GUIADA_ETAPAS.map((e, i) => `${e.nome} ${Math.round(r.tempo[i] / 6e4)} min`).join(" · ")}</small></section>
    ${r.regra ? `<section class="card estudo-painel"><h3>A regra de hoje</h3><p>${escapeHtml(r.regra)}</p></section>` : ""}
    <div class="estudo-linha"><button class="btn" onclick="navigate('dashboard')">Voltar ao Dashboard</button>
    <button class="btn ghost" onclick="renderGuiada()">Começar outra sessão</button></div>`;
}

/* Entrada no Dashboard. */
function guiadaDashboardHtml() {
  const s = lerGuiada().ativa;
  const aberta = s && s.trilha === trilhaGuiada();
  if (!aberta && !agruparItens(ineditasGuiada(), temaDe).some(g => g.length >= GUIADA_MIN_TEMA)) return "";
  return `<section class="card guiada-convite"><div><h3>${aberta ? "Sessão guiada em andamento" : "Sessão guiada de 50 minutos"}</h3>
    <p>${aberta ? `${escapeHtml(s.assunto)} · etapa ${s.etapa + 1} de 4 (${GUIADA_ETAPAS[s.etapa].nome})` : "Lembrar, ler, praticar e corrigir, com um assunto por vez."}</p></div>
    <button class="btn" onclick="navigate('guiada')">${aberta ? "Continuar" : "Começar"} →</button></section>`;
}
