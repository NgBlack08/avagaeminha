/* =====================================================================
   QUESTLAB — Aplicação (SPA)
   Telas: Dashboard, Banco, Simulado, Raio-X da Banca, Predição,
   Estratégias, Detector de Pegadinhas, Perfil.
   ===================================================================== */

const $ = sel => document.querySelector(sel);
const MAIN = () => $("#main");

const VIEWS = [
  { id: "dashboard",  nome: "Dashboard",             ico: "◧", secao: "Treinamento" },
  { id: "planoestudo",nome: "Plano de Estudo",       ico: "📅", secao: "Treinamento" },
  { id: "guiada",     nome: "Sessão Guiada",         ico: "◷", secao: "Treinamento" },
  { id: "jornada",    nome: "Modo Campanha",         ico: "🎮", secao: "Treinamento" },
  { id: "banco",      nome: "Banco de Questões",     ico: "▤", secao: "Treinamento" },
  { id: "caderno",    nome: "Caderno de Erros",       ico: "▤", secao: "Treinamento" },
  { id: "simulado",   nome: "Simulado Adaptativo",   ico: "▶", secao: "Treinamento" },
  { id: "prova",      nome: "Modo Prova",            ico: "◈", secao: "Treinamento" },
  { id: "desempenho", nome: "Desempenho",            ico: "◐", secao: "Treinamento" },
  { id: "ranking",    nome: "Ranking & Desafios",    ico: "🏆", secao: "Competição" },
  { id: "raiox",      nome: "Raio-X da Banca",       ico: "◉", secao: "Inteligência" },
  { id: "pegadinhas", nome: "Detector de Pegadinhas",ico: "⚠", secao: "Inteligência" },
  { id: "predicao",   nome: "Predição de Cobrança",  ico: "↗", secao: "Inteligência" },
  { id: "estrategias",nome: "Estratégias",           ico: "✦", secao: "Inteligência" },
  { id: "perfil",     nome: "Meu Perfil",            ico: "◔", secao: "Você" },
  { id: "planos",     nome: "Planos",                ico: "💳", secao: "Você" },
];

let currentView = "dashboard";
/* Item do menu a destacar quando a tela não é a do próprio item: a questão
   do dia usa a tela do Banco, mas sai do Dashboard e volta para ele. */
let navDestaque = null;
let SIM = null; /* estado do simulado adaptativo em andamento */
let PROVA = null; /* estado do Modo Prova em andamento */
let historyInitialized = false; /* controla a integração com o histórico do navegador */

/* ============ Bootstrap ============ */
document.addEventListener("DOMContentLoaded", () => {
  bootstrapAuth();
});

/* ================================================================
   STATUS DE REDE E SINCRONIZAÇÃO

   O app salvava em silêncio: sem conexão ele continuava respondendo
   normalmente, sem nada indicando que as respostas não estavam indo
   para o servidor. Agora a fila de escrita (js/engine.js) avisa por
   evento sempre que muda, e este aviso traduz isso para o aluno —
   "está guardado, vai subir depois" em vez de descoberta tardia.
   ================================================================ */
let netEsconderTimer = null;
let netTinhaPendencia = false;

function barraStatusRede() {
  let el = document.getElementById("net-status");
  if (!el) {
    el = document.createElement("div");
    el.id = "net-status";
    el.className = "net-status";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    document.body.appendChild(el);
  }
  return el;
}

function atualizarStatusRede() {
  const el = barraStatusRede();
  clearTimeout(netEsconderTimer);
  if (MODO !== "cloud") { el.className = "net-status"; return; }

  const { pendentes, respostas, online, tentativas } = statusFila();
  const plural = respostas === 1 ? "resposta" : "respostas";
  /* A partir de três falhas seguidas no mesmo item o problema não é
     lentidão de rede, é alguma coisa que não vai passar sozinha. Continuar
     escrevendo "Enviando…" por mais meia hora seria mentira tranquilizante:
     o aluno precisa saber que o envio está apanhando, e que o progresso
     está guardado localmente enquanto isso. */
  const travando = tentativas >= 3;

  /* Prioridade sobre o estado da fila: se o que está na tela é a cópia
     local, o aluno precisa saber ANTES de tirar conclusão do que vê —
     um plano ou um histórico defasado são mais enganosos que um envio
     pendente. */
  const { desatualizado } = statusSincronizacao();
  if (desatualizado) {
    el.textContent = online
      ? "Não foi possível atualizar seus dados · mostrando a última versão salva"
      : "Sem conexão · mostrando a última versão salva";
    el.className = "net-status visivel off";
    netTinhaPendencia = netTinhaPendencia || pendentes > 0;
    return;
  }

  if (!online) {
    el.textContent = respostas > 0
      ? `Sem conexão · ${respostas} ${plural} guardada${respostas === 1 ? "" : "s"} para enviar depois`
      : "Sem conexão · seu progresso continua sendo salvo";
    el.className = "net-status visivel off";
    netTinhaPendencia = netTinhaPendencia || pendentes > 0;
  } else if (pendentes > 0) {
    if (travando) {
      /* Curto de propósito: a barra é uma pílula de 460px, e um texto de
         três linhas dentro de um border-radius arredondado fica ilegível. */
      el.textContent = respostas > 0
        ? `Envio travado · ${respostas} ${plural} salva${respostas === 1 ? "" : "s"} aqui, tentando de novo`
        : "Sincronização travada · tentando de novo";
      el.className = "net-status visivel off";
    } else {
      el.textContent = respostas > 0 ? `Enviando ${respostas} ${plural}…` : "Sincronizando…";
      el.className = "net-status visivel sync";
    }
    netTinhaPendencia = true;
  } else if (netTinhaPendencia) {
    el.textContent = "Tudo sincronizado";
    el.className = "net-status visivel ok";
    netTinhaPendencia = false;
    netEsconderTimer = setTimeout(() => { el.className = "net-status"; }, 2600);
  } else {
    el.className = "net-status";
  }
}

window.addEventListener("questlab:fila", atualizarStatusRede);
window.addEventListener("questlab:estado", atualizarStatusRede);
window.addEventListener("offline", atualizarStatusRede);
window.addEventListener("online", () => { atualizarStatusRede(); flushFila(); });
/* Voltar para a aba é o momento mais provável de a conexão ter
   voltado sem que o evento "online" tenha disparado (suspensão do
   aparelho, troca de rede). */
document.addEventListener("visibilitychange", () => { if (!document.hidden) flushFila(); });

/* Cronômetro não conta tempo com a aba oculta (SPEC-ADAPTATIVO 2.2): sem isso,
   trocar de aba no meio de uma questão inflava o tempoMs registrado e
   distorcia o tempo médio e os quadrantes de fluência. O tempo oculto é
   descontado do início das questões abertas e do simulado. A pausa manual de
   foco já compensa o próprio intervalo em retomarFoco(), então a questão
   atual do simulado não é ajustada de novo enquanto ela estiver ativa; a
   saída por navegação (SIM.saiu) é compensada em renderSimulado(). O Modo
   Prova fica de fora de propósito: na prova real o relógio não para. */
let ocultoEm = null;
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { ocultoEm = Date.now(); return; }
  if (ocultoEm === null) return;
  const delta = Date.now() - ocultoEm;
  ocultoEm = null;
  if (!(delta > 0)) return;
  const simAtivo = typeof SIM !== "undefined" && SIM && !SIM.finalizado && !SIM.saiu;
  const qidPausada = simAtivo && SIM.pausa ? SIM.questoes?.[SIM.idx]?.id : null;
  for (const id in qUI) {
    const ui = qUI[id];
    if (!ui || ui.respondida || !Number.isFinite(ui.inicio) || id === qidPausada) continue;
    ui.inicio += delta;
  }
  if (simAtivo && !SIM.pausa) {
    if (Number.isFinite(SIM.inicio)) SIM.inicio += delta;
    if (Number.isFinite(SIM.bloco)) SIM.bloco += delta;
  }
});

/* ================================================================
   REDE DE SEGURANÇA PARA EXCEÇÕES NÃO TRATADAS

   Uma exceção em qualquer função de render deixava a tela em branco,
   sem explicação e sem caminho de volta — e, como nada era reportado,
   o defeito só aparecia se o próprio usuário avisasse.
   ================================================================ */
let erroGlobalUltimo = "";

function mostrarErroInesperado(origem, detalhe) {
  const assinatura = origem + ":" + String(detalhe || "");
  if (assinatura === erroGlobalUltimo) return; /* não repete o mesmo erro em loop */
  erroGlobalUltimo = assinatura;
  console.error("[QuestLab]", origem, detalhe);
  /* registrarEvento engole a própria rejeição — se não engolisse, um erro
     de rede aqui viraria unhandledrejection, que chamaria esta função de
     novo, em laço. */
  registrarEvento("excecao", `${origem}: ${String(detalhe || "").slice(0, 200)}`);

  let el = document.getElementById("erro-global");
  if (!el) {
    el = document.createElement("div");
    el.id = "erro-global";
    el.className = "erro-global";
    el.setAttribute("role", "alert");
    document.body.appendChild(el);
  }
  const telaVazia = !MAIN() || MAIN().children.length === 0;
  el.innerHTML = `
    <strong>Algo deu errado nesta tela.</strong>
    <span>Suas respostas estão salvas${telaVazia ? " — recarregue para continuar" : ""}.</span>
    <div class="erro-global-acoes">
      <button class="btn small" onclick="location.reload()">Recarregar</button>
      <button class="btn ghost small" onclick="this.closest('.erro-global').remove()">Fechar</button>
    </div>`;
}

window.addEventListener("error", (e) => {
  /* Falha de carregamento de recurso (script/imagem) borbulha aqui com
     target != window; quem trata isso é quem pediu o recurso — ver o
     onerror de carregarDetalhes() em js/engine.js. */
  if (e.target && e.target !== window) return;
  mostrarErroInesperado("erro", e.message || e.error);
});
window.addEventListener("unhandledrejection", (e) => {
  mostrarErroInesperado("promessa", e.reason?.message || e.reason);
});

/* Botão voltar/avançar do navegador: retorna para a view anterior DENTRO
   do app, em vez de sair do site (só passa a existir histórico depois
   que o app é inicializado — historyInitialized). */
window.addEventListener("popstate", (e) => {
  if (!historyInitialized) return;
  const view = (e.state && e.state.view) || "dashboard";
  navigate(view, { fromPopstate: true });
});

/* `novoAcesso` distingue o ACESSO INICIAL ao site (login, cadastro, troca de
   senha) de um F5 no meio de uma sessão já ativa.

   Acesso inicial sempre abre no Dashboard, já com dados atualizados (o
   estado chega fresco da nuvem porque carregarEstadoNuvem() é sempre
   aguardado ANTES de iniciarApp() em todos os caminhos de entrada). Um F5,
   por outro lado, deve apenas atualizar a página na MESMA vista em que o
   aluno estava — ele não pode ser jogado de volta ao Dashboard e perder o
   lugar no meio de uma lista de questões. Como o hash já carrega a view
   (ver pushState em navigate()), basta ignorá-lo quando o acesso é novo e
   honrá-lo quando é recarga.

   O retorno do OAuth do Google cai no caminho de recarga, mas chega com
   tokens no hash em vez de nome de view — então não passa em viewsValidas e
   vai para o Dashboard sozinho, que é o comportamento desejado. */
function iniciarApp({ novoAcesso = false } = {}) {
  SIM = null;
  const root = document.getElementById("approot");
  if (root) root.classList.remove("no-sidebar");
  /* Redesenho "Atlas de prova" (v7.282): o tema claro passou a ser o papel
     marfim do Atlas e virou o padrão. Migração única: quem tinha o escuro
     salvo (o antigo padrão) entra no Atlas uma vez; depois o ◐ Tema volta
     a decidir. */
  if (!APP_STATE.config.visualAtlas) {
    APP_STATE.config.visualAtlas = 1;
    APP_STATE.config.tema = "light";
    saveState();
  }
  const temaInicial = APP_STATE.config.tema || "light";
  document.documentElement.dataset.theme = temaInicial;
  document.documentElement.dataset.visual = "atlas";
  const metaCor = document.querySelector('meta[name="theme-color"]');
  if (metaCor) metaCor.setAttribute("content", temaInicial === "dark" ? "#0A1618" : "#F3ECDD");
  renderSidebar();
  iniciarMonitorInatividade();
  atualizarStatusRede(); /* pode haver fila herdada de uma sessão offline anterior */
  const mpStatus = checkMpRedirectStatus();
  const hashView = (location.hash || "").replace(/^#/, "");
  const viewsValidas = VIEWS.map(v => v.id).concat(["admin"]);
  const manterAba = !novoAcesso && viewsValidas.includes(hashView);
  const destino = mpStatus ? "planos" : (manterAba ? hashView : "dashboard");
  navigate(destino);
  if (mpStatus) tratarRetornoMercadoPago();
}

/* Chamado quando o usuário volta do checkout do Mercado Pago (query param
   mp_status, ver checkMpRedirectStatus() em js/auth.js). O status real da
   assinatura só é confirmado depois pelo webhook (mp-webhook), então aqui
   só avisamos e tentamos recarregar o estado — pode levar alguns segundos
   até refletir "autorizada". */
async function tratarRetornoMercadoPago() {
  await mostrarAlerta("Recebemos seu retorno do Mercado Pago. A confirmação da assinatura pode levar alguns instantes — vamos verificar o status agora.", "Assinatura em processamento");
  await carregarEstadoNuvem(CURRENT_USER);
  renderSidebar();
  renderPlanos();
}

const ATLAS_ICONES = {
  caderno: "M5 3h15v18H5z M9 3v18 M3 8h3 M3 16h3 M12 8h5 M12 12h5",
  "dashboard": "M3 4h7v8H3z M14 4h7v5h-7z M3 16h7v4H3z M14 13h7v7h-7z",
  "guiada": "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z M12 7v5l4 2",
  "planoestudo": "M3 6h18v15H3z M3 10h18 M7 3v5m10-5v5 M7 14h3m3 0h3",
  "jornada": "M5 21V3m0 1c5-4 9 4 15 0l-2 6 2 3c-6 4-10-4-15 0",
  "banco": "M3 4c3-1 6 0 9 2 3-2 6-3 9-2v15c-4-1-6 0-9 2-3-2-6-3-9-2z M12 6v15",
  "simulado": "M6 3l14 9-14 9z",
  "prova": "M5 3h10l4 4v14H5z M14 3v5h5 M8 13h8m-8 4h5",
  "desempenho": "M3 3v18h18 M7 17v-5m5 5V6m5 11v-8",
  "ranking": "M7 3h10v6a5 5 0 0 1-10 0z M7 5H3v2a5 5 0 0 0 5 5m9-7h4v2a5 5 0 0 1-5 5 M12 15v5m-5 1h10",
  "raiox": "M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0z M6 10h8m-4-4v8",
  "pegadinhas": "M12 3l10 18H2z M12 9v5m0 3v1",
  "predicao": "M3 18l6-7 4 3 8-10m-6 0h6v6",
  "estrategias": "M12 2l9 10-9 10-9-10z M15 8l-2 6-5 2 2-6z",
  "perfil": "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z M4 21a8 8 0 0 1 16 0",
  "planos": "M2 5h20v14H2z M2 10h20 M6 15h4",
  "admin": "M12 2l8 3v6c0 5-4 8-8 11-4-3-8-6-8-11V5z M8 11l3 3 5-6",
  "primeiro-passo": "M21 12a9 9 0 1 1-9-9 M17 12a5 5 0 1 1-5-5 M12 12l8-8",
  "maratonista": "M3 17l6-10 4 7 3-5 5 8z M3 20h18",
  "veterano": "M6 2l3 7m9-7-3 7 M18 15a6 6 0 1 1-12 0 6 6 0 0 1 12 0z M10 15l2 2 3-4",
  "sequencia-7": "M12 2c2 6 6 7 7 12a7 7 0 1 1-14 0c0-2 1-5 3-7l1 5c1-2 3-5 3-10z",
  "sequencia-30": "M14 2L4 14h7l-1 8 10-13h-7z",
  "gestao-branco": "M12 2l9 5v10l-9 5-9-5V7z M3 7l9 5 9-5m-9 5v10",
  "nota-mil": "M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z",
  "coruja": "M4 3l5 4h6l5-4v10c0 5-4 8-8 9-4-1-8-4-8-9z M7 11h3m4 0h3m-7 3 2 3 2-3",
  "balanca": "M12 3v17m-6 1h12 M3 7h18 M6 7l-4 8h8z M18 7l-4 8h8z",
  "revisao": "M20 11a8 8 0 1 0-1 6 M20 4v7h-7",
  "recruta-dedicado": "M3 4c3-1 6 0 9 2 3-2 6-3 9-2v15c-4-1-6 0-9 2-3-2-6-3-9-2z M12 6v15",
  "batismo-fogo": "M5 21V3m0 1c5-4 9 4 15 0l-2 6 2 3c-6 4-10-4-15 0",
  "rotina-aprovado": "M3 6h18v15H3z M3 10h18 M7 3v5m10-5v5 M7 14h3m3 0h3",
  "mira-certeira": "M7 3h10v6a5 5 0 0 1-10 0z M7 5H3v2a5 5 0 0 0 5 5m9-7h4v2a5 5 0 0 1-5 5 M12 15v5m-5 1h10",
  "especialista": "M12 2l9 10-9 10-9-10z M15 8l-2 6-5 2 2-6z",
};

function atlasIcone(id) {
  const caminho = ATLAS_ICONES[id] || ATLAS_ICONES.estrategias;
  return `<svg class="atlas-icone" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${caminho}"/></svg>`;
}

function renderSidebar() {
  const nav = $("#nav");
  /* Seções pelo campo `secao`, não por índice: com slice(0,5) etc., inserir
     uma tela nova deslocava todas as seções seguintes. */
  const secoes = [...new Set(VIEWS.map(v => v.secao))];
  nav.innerHTML =
    secoes.map(s => `<div class="nav-sep">${s}</div>` +
      VIEWS.filter(v => v.secao === s).map(navBtn).join("")).join("") +
    (APP_STATE.config.isAdmin
      ? '<div class="nav-sep">Administração</div>' + navBtn({ id: "admin", nome: "Usuários & Convites", ico: "🛡" })
      : "");
  const acct = $("#acct");
  if (acct && CURRENT_USER) {
    const planoTag = APP_STATE.config.plano !== "completo"
      ? `<div style="margin-top:6px"><span class="tag">Plano Gratuito</span> <button class="link-btn" style="font-size:12px" onclick="navigate('planos')">ver planos</button></div>`
      : "";
    acct.innerHTML = `<div style="color:var(--text)">👤 ${escapeHtml(CURRENT_USER.email)}</div>${planoTag}<button class="btn ghost small" style="margin-top:6px;width:100%" onclick="sair()">Sair</button>`;
  }
}
function navBtn(v) {
  return `<button class="nav-btn ${v.id === (navDestaque || currentView) ? "active" : ""}" onclick="navigate('${v.id}')">
    <span class="ico">${atlasIcone(v.id)}</span>${v.nome}</button>`;
}

async function navigate(view, opts = {}) {
  const fromPopstate = !!opts.fromPopstate;
  if ((opts.reteste || (view === currentView && view === "banco")) && pendenciaEstudo()) return;
  /* Sessão guiada: o menu não pode pular a explicação obrigatória nem perder o texto. */
  if (currentView === "guiada" && pendenciaEstudo()) {
    closeSidebar();
    if (fromPopstate) history.pushState({ view: currentView }, "", "#" + currentView);
    return;
  }
  if (SIM && currentView === "simulado" && !SIM.finalizado) {
    if (pendenciaEstudo()) {
      if (fromPopstate) history.pushState({ view: currentView }, "", "#" + currentView);
      return;
    }
    if (view === "simulado") return;
    if (SIM.respostas.length > SIM.idx) SIM.idx++;
    SIM.saiu = Date.now();
  }
  /* Proteção: sair de uma prova em andamento encerra e corrige. */
  if (PROVA && !PROVA.finalizada && view !== "prova") {
    const ok = await mostrarConfirm("Você está com uma prova em andamento. Sair agora vai ENCERRAR e corrigir a prova. Deseja sair?", "Encerrar prova em andamento?");
    if (!ok) {
      /* Veio do botão voltar do navegador: desfaz o "voltar", mantendo a prova em foco. */
      if (fromPopstate) history.pushState({ view: "prova" }, "", "#prova");
      return;
    }
    pararTimerProva();
    PROVA = null;
  }
  /* Proteção: sair de um duelo em andamento descarta o progresso não enviado. */
  if (typeof DUELO !== "undefined" && DUELO && view !== "ranking") {
    const ok = await mostrarConfirm("Você está no meio de um duelo. Uma tentativa por duelo: sair agora encerra a sua vez, e os itens não respondidos contam como em branco. Deseja sair?", "Encerrar duelo?");
    if (!ok) {
      if (fromPopstate) history.pushState({ view: "ranking" }, "", "#ranking");
      return;
    }
    if (typeof pararTimerDuelo === "function") pararTimerDuelo();
    if (typeof abandonarDuelo === "function") abandonarDuelo();
    DUELO = null;
  }
  /* Entrar no Banco vindo de outra tela conta como visita nova: a lista é
     reembaralhada. Sem isto, `bancoListaCache` só caía quando a CHAVE mudava
     (filtros, plano, trilha, cargo), de modo que sair para o Dashboard e
     voltar reapresentava exatamente a mesma sequência — e o aluno passava a
     decorar a ordem em vez do conteúdo. O cache continua valendo dentro da
     visita, que é o que impede a lista de saltar a cada Anterior/Próxima,
     a cada troca de página e depois de responder. */
  if (view === "banco" && currentView !== "banco") {
    bancoListaCache = null;
    bancoIndice = 0;
    bancoPagina = 0;
  }
  currentView = view;
  navDestaque = (view === "banco" && opts.questaoDia) ? "dashboard" : null;
  if (!fromPopstate) {
    if (!historyInitialized) {
      history.replaceState({ view }, "", "#" + view);
      historyInitialized = true;
    } else if (!history.state || history.state.view !== view) {
      history.pushState({ view }, "", "#" + view);
    }
  }
  if (view === "raiox" || view === "perfil") marcarVisitaOnboarding(view);
  renderSidebar();
  closeSidebar();
  const fn = {
    dashboard: renderDashboard, planoestudo: renderPlanoEstudo, banco: renderBanco, caderno: renderCaderno, simulado: renderSimulado,
    prova: renderProva, ranking: renderRanking, raiox: renderRaioX, pegadinhas: renderPegadinhas,
    predicao: renderPredicao, estrategias: renderEstrategias, perfil: renderPerfil, admin: renderAdmin,
    planos: renderPlanos, jornada: renderJornada, guiada: renderGuiada, desempenho: renderDesempenho,
  }[view];
  if (view === "banco" && opts.reteste) renderReteste(opts.reteste, opts.voltar);
  else if (view === "banco" && opts.questaoDia && typeof renderQuestaoDoDia === "function") renderQuestaoDoDia();
  else fn();
  window.scrollTo(0, 0);
}

/* ================================================================
   MODAIS — substituem alert()/confirm() nativos do navegador por
   componentes do próprio design system (consistentes com o tema
   claro/escuro e a identidade visual da plataforma).
   ================================================================ */
function modal({ titulo, mensagem, botoes }) {
  return new Promise(resolve => {
    const overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    overlay.innerHTML = `
      <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="modal-titulo">
        ${titulo ? `<div class="modal-titulo" id="modal-titulo">${escapeHtml(titulo)}</div>` : ""}
        <div class="modal-msg">${escapeHtml(mensagem)}</div>
        <div class="modal-actions"></div>
      </div>`;
    const actions = overlay.querySelector(".modal-actions");
    let resolvido = false;
    function fechar(valor) {
      if (resolvido) return;
      resolvido = true;
      document.removeEventListener("keydown", onKey);
      overlay.remove();
      resolve(valor);
    }
    botoes.forEach(b => {
      const btn = document.createElement("button");
      btn.className = "btn small " + (b.cls || "ghost");
      btn.textContent = b.label;
      btn.onclick = () => fechar(b.value);
      actions.appendChild(btn);
    });
    function onKey(e) {
      if (e.key === "Escape") fechar(botoes.find(b => b.cancelavel)?.value ?? botoes[0].value);
    }
    document.addEventListener("keydown", onKey);
    overlay.addEventListener("click", e => {
      if (e.target === overlay) fechar(botoes.find(b => b.cancelavel)?.value ?? botoes[0].value);
    });
    document.body.appendChild(overlay);
    setTimeout(() => actions.querySelector(".btn:last-child")?.focus(), 20);
  });
}
function mostrarAlerta(mensagem, titulo) {
  return modal({ titulo, mensagem, botoes: [{ label: "Entendi", value: true, cls: "" }] });
}
function mostrarConfirm(mensagem, titulo) {
  return modal({ titulo, mensagem, botoes: [
    { label: "Cancelar", value: false, cls: "ghost", cancelavel: true },
    { label: "Confirmar", value: true, cls: "" },
  ] });
}
/* ---------------- Feedback sobre a explicação ----------------
   Botão discreto sob o comentário. Discreto de propósito: quem entendeu
   a questão não deve ser interrompido por um pedido de avaliação, e quem
   não entendeu vai procurar onde reclamar. */
function feedbackHtml(q) {
  if (MODO !== "cloud") return ""; /* sem login não há onde gravar */
  const ja = feedbackDaQuestao(q.id);
  /* Três estados, e não dois. O que faltava era o terceiro: sinalizado E
     JÁ REVISADO. Sem ele, quem escreveu o feedback via o mesmo aviso
     antes e depois da correção, e não tinha como saber se o relato tinha
     ido para algum lugar — o que desestimula o próximo relato, que é
     justamente a fonte mais barata de conserto que este banco tem. */
  return `<div class="fb-linha" id="fb-${q.id}">${
    ja && ja.resolvido
      ? `<span class="fb-ok fb-resolvido" title="Sua sinalização foi analisada e a questão foi revisada.">✓ Revisado após a sua sinalização</span>
         <button class="fb-btn" onclick="abrirFeedback('${q.id}')">sinalizar de novo</button>`
      : ja
        ? `<span class="fb-ok">✓ Você sinalizou esta explicação — em análise</span>
           <button class="fb-btn" onclick="desfazerFeedback('${q.id}')">desfazer</button>`
        : `<button class="fb-btn" onclick="abrirFeedback('${q.id}')">Esta explicação não ficou clara?</button>`
  }</div>`;
}

function repintarFeedback(qid) {
  const alvo = $("#fb-" + qid);
  if (alvo) alvo.outerHTML = feedbackHtml(QUESTOES_POR_ID.get(qid));
}

async function desfazerFeedback(qid) {
  try { await removerFeedback(qid); repintarFeedback(qid); }
  catch (e) { mostrarAlerta("Não foi possível desfazer agora: " + (e.message || e), "Erro"); }
}

async function abrirFeedback(qid) {
  const q = QUESTOES_POR_ID.get(qid); /* é Map, não objeto — colchete devolve undefined */
  const escolha = await mostrarPromptFeedback(q);
  if (!escolha) return;
  try {
    await enviarFeedback(qid, q.disciplina, escolha.motivo, escolha.comentario);
    repintarFeedback(qid);
  } catch (e) {
    mostrarAlerta("Não foi possível registrar agora: " + (e.message || e), "Erro");
  }
}

/* Motivo obrigatório, comentário opcional — resolve com {motivo, comentario}
   ou null se cancelado. Mesmo esqueleto de mostrarPromptNumero(). */
function mostrarPromptFeedback(q) {
  return new Promise(resolve => {
    const overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    overlay.innerHTML = `
      <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="modal-titulo">
        <div class="modal-titulo" id="modal-titulo">O que não ficou claro?</div>
        <div class="modal-msg">Questão ${escapeHtml(q.id)} — ${escapeHtml(q.disciplina)}. Isso entra numa fila de revisão; quanto mais gente aponta a mesma questão, antes ela é reescrita.</div>
        <div class="fb-motivos">
          ${FEEDBACK_MOTIVOS.map((m, i) => `
            <label class="fb-motivo">
              <input type="radio" name="fb-motivo" value="${m.slug}"${i === 0 ? " checked" : ""}>
              <span>${escapeHtml(m.rotulo)}</span>
            </label>`).join("")}
        </div>
        <textarea class="fb-texto" id="fb-comentario" rows="3" maxlength="500"
          placeholder="Quer detalhar? (opcional)"></textarea>
        <div class="modal-actions"></div>
      </div>`;
    const actions = overlay.querySelector(".modal-actions");
    let resolvido = false;
    function fechar(valor) {
      if (resolvido) return;
      resolvido = true;
      document.removeEventListener("keydown", onKey);
      overlay.remove();
      resolve(valor);
    }
    function enviar() {
      const marcado = overlay.querySelector('input[name="fb-motivo"]:checked');
      if (!marcado) return;
      fechar({ motivo: marcado.value, comentario: overlay.querySelector("#fb-comentario").value.trim() });
    }
    [{ label: "Cancelar", cls: "ghost", acao: () => fechar(null) },
     { label: "Enviar", cls: "", acao: enviar }].forEach(b => {
      const btn = document.createElement("button");
      btn.className = "btn small " + b.cls;
      btn.textContent = b.label;
      btn.onclick = b.acao;
      actions.appendChild(btn);
    });
    /* Enter não envia: o campo é textarea e quebrar linha tem de funcionar. */
    function onKey(e) { if (e.key === "Escape") fechar(null); }
    document.addEventListener("keydown", onKey);
    overlay.addEventListener("click", e => { if (e.target === overlay) fechar(null); });
    document.body.appendChild(overlay);
  });
}

/* Modal com campo numérico (ex.: definir uma meta) — retorna o número
   digitado, ou null se cancelado. */
function mostrarPromptNumero({ titulo, mensagem, valorInicial, min = 0, max = 100, sufixo = "" }) {
  return new Promise(resolve => {
    const overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    overlay.innerHTML = `
      <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="modal-titulo">
        ${titulo ? `<div class="modal-titulo" id="modal-titulo">${escapeHtml(titulo)}</div>` : ""}
        <div class="modal-msg">${escapeHtml(mensagem)}</div>
        <div class="modal-prompt-wrap">
          <input type="number" class="modal-prompt-input" id="modal-prompt-input" min="${min}" max="${max}" value="${valorInicial}">
          ${sufixo ? `<span class="modal-prompt-sufixo">${escapeHtml(sufixo)}</span>` : ""}
        </div>
        <div class="modal-actions"></div>
      </div>`;
    const input = overlay.querySelector("#modal-prompt-input");
    const actions = overlay.querySelector(".modal-actions");
    let resolvido = false;
    function fechar(valor) {
      if (resolvido) return;
      resolvido = true;
      document.removeEventListener("keydown", onKey);
      overlay.remove();
      resolve(valor);
    }
    function confirmar() {
      let v = Number(input.value);
      if (isNaN(v)) return input.focus();
      v = Math.min(max, Math.max(min, v));
      fechar(v);
    }
    [{ label: "Cancelar", value: null, cls: "ghost", cancelavel: true }, { label: "Salvar", value: "confirmar", cls: "" }].forEach(b => {
      const btn = document.createElement("button");
      btn.className = "btn small " + b.cls;
      btn.textContent = b.label;
      btn.onclick = () => b.value === "confirmar" ? confirmar() : fechar(null);
      actions.appendChild(btn);
    });
    function onKey(e) {
      if (e.key === "Escape") fechar(null);
      if (e.key === "Enter") confirmar();
    }
    document.addEventListener("keydown", onKey);
    overlay.addEventListener("click", e => { if (e.target === overlay) fechar(null); });
    document.body.appendChild(overlay);
    setTimeout(() => { input.focus(); input.select(); }, 20);
  });
}
/* Modal com campo de texto livre. Irmão de mostrarPromptNumero, criado
   para o convite poder registrar a quem se destina — sem isso, uma lista
   de códigos aleatórios não diz ao administrador quem é quem. */
function mostrarPromptTexto({ titulo, mensagem, valorInicial = "", placeholder = "", maxlength = 80, opcional = false }) {
  return new Promise(resolve => {
    const overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    overlay.innerHTML = `
      <div class="modal-box" role="dialog" aria-modal="true" aria-labelledby="modal-titulo">
        ${titulo ? `<div class="modal-titulo" id="modal-titulo">${escapeHtml(titulo)}</div>` : ""}
        <div class="modal-msg">${escapeHtml(mensagem)}</div>
        <div class="modal-prompt-wrap">
          <input type="text" class="modal-prompt-input" id="modal-prompt-txt"
                 maxlength="${maxlength}" placeholder="${escapeHtml(placeholder)}" autocomplete="off">
        </div>
        <div class="modal-actions"></div>
      </div>`;
    const input = overlay.querySelector("#modal-prompt-txt");
    input.value = valorInicial;
    const actions = overlay.querySelector(".modal-actions");
    let resolvido = false;
    function fechar(v) {
      if (resolvido) return;
      resolvido = true;
      document.removeEventListener("keydown", onKey);
      overlay.remove();
      resolve(v);
    }
    function confirmar() {
      const v = input.value.trim();
      if (!v && !opcional) return input.focus();
      fechar(v);
    }
    [{ label: "Cancelar", v: null, cls: "ghost" }, { label: "Confirmar", v: "ok", cls: "" }].forEach(b => {
      const btn = document.createElement("button");
      btn.className = "btn small " + b.cls;
      btn.textContent = b.label;
      btn.onclick = () => b.v === "ok" ? confirmar() : fechar(null);
      actions.appendChild(btn);
    });
    function onKey(e) {
      if (e.key === "Escape") fechar(null);
      if (e.key === "Enter") confirmar();
    }
    document.addEventListener("keydown", onKey);
    overlay.addEventListener("click", e => { if (e.target === overlay) fechar(null); });
    document.body.appendChild(overlay);
    setTimeout(() => { input.focus(); input.select(); }, 20);
  });
}

async function editarMetaTaxa() {
  const atual = Math.round((APP_STATE.config.metaTaxa ?? 0.75) * 100);
  const valor = await mostrarPromptNumero({
    titulo: "Meta do Radar de Aprovação",
    mensagem: "Defina a taxa de acerto que você quer atingir como meta de aprovação.",
    valorInicial: atual, min: 10, max: 100, sufixo: "% de acertos",
  });
  if (valor === null) return;
  definirMetaTaxa(valor / 100);
  renderDashboard();
}
async function confirmarApagarSimulados() {
  const ok = await mostrarConfirm("Apagar o histórico de simulados? Suas respostas, estatísticas do perfil, revisões, patente e conquistas continuam. Os simulados apagados não podem ser recuperados.", "Apagar simulados");
  if (!ok) return;
  if (await apagarSimulados()) navigate("perfil");
  else await modal({ titulo: "Simulados não apagados",
    mensagem: "Não foi possível apagar agora e nada foi alterado. Verifique a conexão e tente de novo.",
    botoes: [{ label: "Entendi", value: true, cls: "", cancelavel: true }] });
}

function toggleTheme() {
  const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = t;
  const metaCor = document.querySelector('meta[name="theme-color"]');
  if (metaCor) metaCor.setAttribute("content", t === "dark" ? "#0A1618" : "#F3ECDD");
  APP_STATE.config.tema = t; saveState();
}
function toggleSidebar() { $("#sidebar").classList.toggle("open"); $("#backdrop").classList.toggle("show"); }
function closeSidebar() { $("#sidebar").classList.remove("open"); $("#backdrop").classList.remove("show"); }

function topbar(titulo, sub, actionsHtml) {
  return `<div class="topbar">
    <div><h2>${titulo}</h2><div class="sub">${sub || ""}</div></div>
    <div class="top-actions">
      ${actionsHtml || ""}
      <button class="btn ghost small" onclick="toggleTheme()" title="Alternar tema">◐ Tema</button>
    </div></div>`;
}

const AVISO_ESTATISTICO = `<div class="aviso">⚠ As probabilidades e índices exibidos são <b>estimativas estatísticas</b> baseadas em frequência histórica, tendências legislativas e perfil da banca — não constituem garantia sobre o conteúdo de provas futuras.</div>`;

/* Bloco "Padrão da banca detectado", mostrado depois do gabarito.

   Antes ele imprimia "(incidência 82%)" cru ao lado do nome do padrão. O
   número é a `incidencia` do DNA_BANCA, que o comentário daquela constante
   descreve como ESTIMATIVA EDITORIAL — "não foi medida, e por isso não deve
   ser exibida como se fosse estatística apurada". O bloco violava essa regra
   justamente onde o aluno passa mais tempo: uma vez por questão respondida.

   Passa a seguir o mesmo modelo que o Dashboard já adotava — a estimativa
   nomeada como estimativa, e ao lado dela a composição MEDIDA deste banco,
   com o alerta quando o padrão for previsível demais aqui dentro. São
   grandezas de origem diferente e agora aparecem rotuladas como tais. */
function padraoDetectadoHtml(dna) {
  if (!dna) return "";
  const c = composicaoPadroes().find(x => x.slug === dna.slug);
  const r = incidenciaRealPadroes().find(x => x.slug === dna.slug);
  const viciado = c && c.total >= 30 && c.previsibilidade >= 0.85;
  /* Duas linhas, duas origens, nomeadas. A de cima é a banca; a de baixo
     somos nós. Elas discordarem é informação — é o alarme de viés de
     autoria funcionando. */
  const real = r
    ? `<div class="dna-origem">Em prova real: <b>${r.n} de ${totalProvaReal()}</b> itens da CEBRASPE que catalogamos usam este padrão (${dec1(r.pct)}%)${r.n === 0 ? " — <b>nunca observado</b> nos cadernos que medimos" : ""}. Frequência não prevê gabarito.</div>`
    : "";
  const medido = c
    ? `<div class="dna-comp">Neste banco: ${c.total} itens deste padrão · ${Math.round(c.previsibilidade * 100)}% caem em <b>${c.ladoDominante === "C" ? "CERTO" : "ERRADO"}</b>${viciado ? ` <span class="dna-alerta" title="Dentro deste banco o padrão é previsível demais. É característica do acervo, não da banca — não use como regra de chute.">⚠ previsível aqui</span>` : ""}</div>`
    : "";
  return `<div class="bloco"><b>Padrão da banca detectado: ${escapeHtml(dna.nome)}</b>${escapeHtml(dna.gatilho)}
    ${real}${medido}</div>`;
}

/* ---------------- Aviso de vigência normativa ----------------

   O campo `vigencia` existia em js/data-ruptura.js desde a entrada do
   relatório, o validador já exigia `vigenciaNota` quando ele não fosse
   "vigente"… e NENHUMA tela o desenhava. Metade do mecanismo, portanto:
   dava para marcar uma questão como apoiada em norma revogada e o aluno
   continuava sem enxergar isso.

   Aparece em dois lugares, com propósitos diferentes:
     • etiqueta no cabeçalho do card — ANTES de responder, porque quem
       estuda um cargo extinto precisa saber disso enquanto lê o item;
     • bloco completo depois do gabarito, junto da resolução, que é onde
       cabe a explicação da mudança.

   Não é o mesmo que `foraEdital`: aquele diz "não cai na sua prova", este
   diz "cai, mas a norma por trás mudou". */
function vigenciaDe(q) {
  if (!q.vigencia || q.vigencia === "vigente") return null;
  return VIGENCIA_STATUS.find(v => v.id === q.vigencia) || null;
}

/* Selo do edital que o aluno estuda. Na PC-PE só aparece em "Ver banco
   completo", porque a trilha já não traz essas questões. */
function foraDoEditalTagHtml(q) {
  const ed = editalDoFoco();
  if (ed && ed.assuntosForaDoEdital) {
    return foraDoConteudo(q, ed)
      ? `<span class="tag warn" title="Tema não consta do conteúdo programático do edital ${escapeHtml(ed.curto)} — mantido como treino complementar">fora do edital ${escapeHtml(ed.curto)}</span>` : "";
  }
  if (!q.foraEdital) return "";
  return q.disciplina === "Fisioterapia"
    ? '<span class="tag warn" title="Tema retirado do conteúdo de Fisioterapia pelo Edital nº 2 (retificação) da SESAU-AL — mantido como treino complementar">fora do edital retificado SESAU-AL</span>'
    : '<span class="tag warn" title="Tema não consta do conteúdo programático de Agente/Escrivão no edital PC-AL 2026 — mantido como treino complementar">fora do edital PC-AL 2026</span>';
}

function vigenciaTagHtml(q) {
  const v = vigenciaDe(q);
  if (!v) return "";
  return `<span class="tag warn vig-tag" title="${escapeHtml(q.vigenciaNota || v.desc)}">${v.ico} ${escapeHtml(v.rotulo)}</span>`;
}

function vigenciaBlocoHtml(q) {
  const v = vigenciaDe(q);
  if (!v) return "";
  return `<div class="bloco vig-bloco"><b>${v.ico} ${escapeHtml(v.rotulo)}</b>${escapeHtml(q.vigenciaNota || v.desc)}</div>`;
}

/* Uma casa decimal com vírgula. O app já escrevia preço e peso assim
   (`R$ 29,90`, `peso 12,7`); as porcentagens do DNA saíam com ponto e
   destoavam no meio da mesma frase. */
function dec1(n) { return n.toFixed(1).replace(".", ","); }

/* Ordena o radar lexical do marcador mais informativo para o menos. Sem
   isso a lista sugere que todos os termos têm o mesmo peso, que é
   justamente o erro que a calibração desfez. */
const ORDEM_FORCA = { forte: 4, moderado: 3, fraco: 2, nulo: 1 };

/* ================================================================
   ONBOARDING — checklist de primeiros passos (Dashboard)
   Calculado sobre dados já existentes (respostas/sessões) + flags de
   visita (Raio-X/Perfil), sincronizadas na nuvem via
   APP_STATE.config.onboardingVisitas (marcarVisitaOnboarding, em
   engine.js) — mesmo progresso aparece em qualquer dispositivo.
   ================================================================ */
const ONBOARDING_DISMISS_KEY = "questlab-onboarding-dismissed";
function onboardingPassos() {
  const totalRespondidas = Object.values(APP_STATE.respostas).reduce((a, h) => a + h.length, 0);
  const visitas = APP_STATE.config.onboardingVisitas || {};
  return [
    { label: "Responda sua primeira questão", done: totalRespondidas >= 1, view: "banco" },
    { label: "Complete um simulado ou o Modo Prova", done: APP_STATE.sessoes.length >= 1, view: "simulado" },
    { label: "Explore o Raio-X da Banca", done: !!visitas.raiox, view: "raiox" },
    { label: "Veja suas estatísticas no Perfil", done: !!visitas.perfil, view: "perfil" },
  ];
}
function onboardingCardHtml() {
  if (localStorage.getItem(ONBOARDING_DISMISS_KEY) === "1") return "";
  const passos = onboardingPassos();
  const feitos = passos.filter(p => p.done).length;
  if (feitos === passos.length) return "";
  return `<div class="card onboarding-card" style="margin-bottom:16px">
    <div class="onboarding-top">
      <div><h3>${atlasIcone("jornada")} Primeiros passos</h3><div class="hint">${feitos}/${passos.length} concluídos — ganhe XP e desbloqueie conquistas ao completar</div></div>
      <button class="btn ghost small" onclick="dispensarOnboarding()" aria-label="Dispensar primeiros passos" title="Dispensar">✕</button>
    </div>
    <div class="onboarding-lista">
      ${passos.map(p => `
        <button class="onboarding-item ${p.done ? "done" : ""}" onclick="navigate('${p.view}')">
          <span class="onboarding-check">${p.done ? "✔" : "○"}</span>${escapeHtml(p.label)}
        </button>`).join("")}
    </div>
  </div>`;
}
function dispensarOnboarding() {
  localStorage.setItem(ONBOARDING_DISMISS_KEY, "1");
  renderDashboard();
}

/* ================================================================
   GAMIFICAÇÃO — camada de engajamento (XP, patente, sequência, metas)
   ================================================================ */
function mostrarDetalheConquista(botao) {
  const painel = botao.closest(".atlas-selos");
  for (const selo of painel.querySelectorAll("button")) {
    selo.setAttribute("aria-pressed", String(selo === botao));
  }
  painel.querySelector(".atlas-selo-detalhe").textContent = botao.dataset.detalhe;
}

/* Linha sob o XP: posto reduzido, queda próxima ou distância do seguinte. */
function patenteLinhaHtml(nivel) {
  const dias = n => `${n} ${n === 1 ? "dia" : "dias"}`;
  const queda = nivel.diasParaCair !== null && nivel.diasInativo > 0 && nivel.diasParaCair <= PATENTE_INATIVIDADE.avisoDias
    ? ` · a patente cai ${nivel.rebaixo ? "de novo " : ""}em ${dias(nivel.diasParaCair)} se você não responder questões` : "";
  if (nivel.rebaixo) return ` · posto reduzido por inatividade: responda ao menos uma questão em ${dias(nivel.rebaixo)} para voltar a ${escapeHtml(nivel.nomePleno)}${queda}`;
  if (queda) return queda;
  return nivel.proximoNome
    ? ` · faltam ${nivel.xpProximo - nivel.xp} XP para ${escapeHtml(nivel.proximoNome)}` : " · patente máxima atingida";
}
function gamiCardHtml(gam) {
  const { nivel, streak, semana, conquistas } = gam;
  const destaque = conquistas.find(c => !c.desbloqueada) || conquistas[0];
  const detalhe = c => `${c.nome} · ${c.desbloqueada ? "Conquistada" : "Bloqueada"}. ${c.desc}`;
  /* A meta do dia é por trilha (ver metaDoDia, em engine.js) enquanto a
     semanal é global — as duas convivem aqui de propósito: a de hoje diz
     o que fazer agora, a da semana mede o hábito. */
  const encerrada = calendarioDaProva().fase.id === "encerrada";
  const dia = metaDoDia();
  return `<div class="card gami-card" style="margin-bottom:16px">
    <div class="gami-top">
      <div class="gami-patente">
        <div class="gami-badge">${atlasIcone("veterano")}</div>
        <div>
          <div class="gami-nome">${escapeHtml(nivel.nome)}</div>
          <div class="gami-xp">${nivel.xp} XP${patenteLinhaHtml(nivel)}</div>
        </div>
      </div>
      <div class="gami-streak ${streak.atual > 0 ? "on" : ""}">${atlasIcone("sequencia-7")} <b>${streak.atual}</b> dia(s) em sequência <span class="hint">recorde: ${streak.recorde}</span></div>
    </div>
    ${nivel.rebaixo ? "" : `<div class="gami-bar"><i style="width:${nivel.pct}%"></i></div>`}
    <div class="gami-bottom">
      <div class="gami-meta">
        ${encerrada ? `<div class="gami-meta-lbl">Prova encerrada · <a href="#" onclick="navigate('planoestudo');return false;">Escolher nova data</a></div>
        <div class="hint">${dia.feitas} questões hoje nesta trilha · ${semana.respondidas} na semana em todas as trilhas</div>` : `
        <div class="gami-meta-lbl">Meta de hoje: ${dia.feitas}/${dia.meta} questões ${dia.cumprida
          ? '<span class="tag ok">✓ batida</span>'
          : `<a href="#" onclick="navigate('planoestudo');return false;">faltam ${dia.restantes} →</a>`}</div>
        <div class="gami-bar small ${dia.cumprida ? "ok" : ""}"><i style="width:${dia.pct}%"></i></div>
        <div class="gami-meta-lbl" style="margin-top:8px">Meta semanal: ${semana.respondidas}/${semana.meta} questões <span class="hint">(${semana.diaria}/dia × 7)</span></div>
        <div class="gami-bar small"><i style="width:${semana.pct}%"></i></div>`}
      </div>
      <div class="atlas-selos"><h3>Conquistas <span>${conquistas.filter(c => c.desbloqueada).length}/${conquistas.length}</span></h3><div class="gami-conquistas">
        ${conquistas.map(c => `<button type="button" class="gami-badge-mini ${c.desbloqueada ? "" : "locked"}"
          aria-label="${escapeHtml(detalhe(c))}" aria-pressed="${c === destaque}" data-detalhe="${escapeHtml(detalhe(c))}"
          onclick="mostrarDetalheConquista(this)" onfocus="mostrarDetalheConquista(this)">${atlasIcone(c.id)}</button>`).join("")}</div>
        <p class="atlas-selo-detalhe" aria-live="polite">${destaque ? escapeHtml(detalhe(destaque)) : ""}</p>
      </div>
    </div>
  </div>`;
}

/* ================================================================
   DASHBOARD (Módulos 8 + 12)
   ================================================================ */
/* Card do corte oficial. Só aparece com trilha escolhida e com histórico
   suficiente para a projeção significar alguma coisa — sem isso mostraria
   uma barra vermelha assustadora para quem acabou de criar a conta. */
function corteHtml() {
  const p = projecaoCorte();
  if (!p) return "";
  const g = statsGerais();
  if (g.taxa === null || g.respondidasUnicas < 20) return "";

  const nome = { p1: "Básicos (P1)", p2: "Específicos (P2)", total: "Conjunto" };
  const CLS = { passa: "ok", reprova: "bad", incerto: "warn" };
  /* Nunca 0% nem 100%: o modelo não merece essa confiança, e um "100% de
     passar" a quatro meses da prova convida a parar de estudar. */
  const pctChance = c => Math.min(99, Math.max(1, Math.round(c * 100)));
  /* "A e B e C" não é português; com três blocos a lista aparecia assim. */
  const listar = ns => ns.length > 1
    ? ns.slice(0, -1).join(", ") + " e " + ns[ns.length - 1]
    : (ns[0] || "");
  /* A projeção trabalha em pontos líquidos (acerto − erro), que é como o
     edital define o corte; a barra continua em acertos porque é o que o
     aluno reconhece. Converter de volta mantém as duas coisas coerentes. */
  const acertosDe = (liquida, itens) => (liquida + itens) / 2;

  const linhas = p.blocos.map(b => {
    const cls = CLS[b.veredito];
    const pct = v => Math.max(0, Math.min(100, 100 * acertosDe(v, b.itens) / b.itens));
    const pctProj = pct(b.liquidaProjetada);
    const pctMin = pct(b.intervalo.min);
    const pctMax = pct(b.intervalo.max);
    const pctCorte = 100 * b.acertosExigidos / b.itens;
    return `
      <div class="corte-linha">
        <div class="corte-rot">${nome[b.chave] || b.chave}</div>
        <div class="corte-barra" title="faixa provável: ${Math.round(acertosDe(b.intervalo.min, b.itens))} a ${Math.round(acertosDe(b.intervalo.max, b.itens))} acertos">
          <i class="${cls}" style="width:${pctProj.toFixed(1)}%"></i>
          <span class="corte-faixa" style="left:${pctMin.toFixed(1)}%;width:${(pctMax - pctMin).toFixed(1)}%"></span>
          <span class="corte-marca" style="left:${pctCorte.toFixed(1)}%" title="corte: ${b.acertosExigidos} de ${b.itens} acertos"></span>
        </div>
        <div class="corte-num ${cls}">
          ${Math.round(b.acertosProjetados)}/${b.itens}
          <span class="hint">${pctChance(b.chance)}% de passar · corte ${b.acertosExigidos}</span>
        </div>
      </div>`;
  }).join("");

  /* Veredito em três estados. O booleano anterior afirmava com 40
     respostas o mesmo que afirmaria com 4.000 — e afirmava para cima,
     porque a taxa vinha inflada pelas revisões. */
  const reprova = p.blocos.filter(b => b.veredito === "reprova");
  const incertos = p.blocos.filter(b => b.veredito === "incerto");
  const total = p.blocos.find(b => b.chave === "total") || p.blocos[0];
  const chanceGeral = pctChance(total.chance);
  const veredito = reprova.length
    ? `<b class="bad">No ritmo atual você seria eliminado</b> em ${listar(reprova.map(b => nome[b.chave]))}. Chance de passar no conjunto: <b>${chanceGeral}%</b>.`
    : incertos.length
      ? `<b class="warn">Ainda está no limite</b> em ${listar(incertos.map(b => nome[b.chave]))} — chance de passar no conjunto: <b>${chanceGeral}%</b>. Numa prova de 120 itens a sorte sozinha vale muito; a margem some respondendo mais e acertando mais.`
      : `<b class="ok">Você passa do corte</b> nos três critérios (chance de <b>${chanceGeral}%</b> no conjunto) — mas o corte elimina, não aprova: a classificação depende do número de vagas.`;

  /* Explica por que este número difere do mostrado no resto do app. Sem
     isso, o aluno vê duas taxas diferentes e conclui que uma está errada. */
  const bruta = p.taxaComRevisoes;
  const notaTaxa = (bruta !== null && bruta - p.taxa > 0.02)
    ? `<div style="font-size:12.5px;color:var(--muted);margin-top:8px">
         A projeção usa sua taxa de <b>primeira tentativa</b> (${Math.round(p.taxa * 100)}%), não os
         ${Math.round(bruta * 100)}% que incluem revisões. Rever uma questão já respondida e acertar é
         reconhecimento, não memória — contaria a seu favor aqui e cobraria o preço no dia da prova.
       </div>`
    : "";

  const ob = orientacaoBranco();
  const arriscadas = ob.linhas.filter(l => l.recomendaBranco);
  const dicaBranco = !ob.temDados
    ? `Marque sua confiança ao responder: com histórico suficiente, mostro aqui em que situações vale mais deixar em branco.`
    : arriscadas.length
      ? `Quando você marca <b>${arriscadas.map(l => l.rotulo).join(" ou ")}</b>, acerta ${arriscadas.map(l => Math.round(l.taxa * 100) + "%").join(" e ")} — abaixo dos 50% em que o chute passa a compensar. <b>Nesses casos, deixar em branco rende mais que arriscar.</b>`
      : `Sua taxa fica acima de 50% em todas as faixas de confiança — vale marcar, mesmo em dúvida.`;

  return `
  <div class="card" style="margin-top:16px">
    <h3>${atlasIcone("primeiro-passo")} Nota de corte oficial <span class="hint">${escapeHtml(p.trilha)} · ${Math.round(p.taxa * 100)}% em ${p.respostasConsideradas} questões, ponderado pelo peso de cada disciplina</span></h3>
    <div class="corte-wrap">${linhas}</div>
    <div style="font-size:13px;color:var(--muted);margin-top:10px">${veredito}</div>
    ${notaTaxa}
    <div style="font-size:13px;color:var(--muted);margin-top:8px;padding-top:8px;border-top:1px solid var(--border)">
      <b>Erro anula acerto; branco vale zero.</b> ${dicaBranco}
    </div>
    ${AVISO_ESTATISTICO}
  </div>`;
}

/* Card de viés e ritmo. Duas coisas que o percentual de acerto esconde: a
   tendência sistemática para um dos lados no C/E e a velocidade de
   resolução. Ambas já eram medidas — só não eram mostradas. */
function viesRitmoHtml() {
  const v = viesResposta();
  const r = analiseRitmo();
  const tr = taxaRecente();
  if (!v && !r && !tr) return "";

  const pct = x => Math.round(x * 100) + "%";
  const blocos = [];

  if (tr) {
    const subiu = tr.delta > 0.02, caiu = tr.delta < -0.02;
    const cls = subiu ? "ok" : caiu ? "bad" : "";
    const seta = subiu ? "▲" : caiu ? "▼" : "▬";
    blocos.push(`
      <div class="vr-bloco">
        <div class="vr-titulo">Tendência recente</div>
        <div class="vr-num ${cls}">${seta} ${pct(tr.recente)}</div>
        <div class="vr-sub">últimas ${tr.n} respostas · acumulado ${pct(tr.acumulada)}</div>
      </div>`);
  }

  if (v) {
    const rotulo = { "aceita-demais": "Aceita demais", "rejeita-demais": "Rejeita demais", "equilibrado": "Equilibrado" }[v.tendencia];
    const cls = v.tendencia === "equilibrado" ? "ok" : "warn";
    blocos.push(`
      <div class="vr-bloco">
        <div class="vr-titulo">Viés de marcação</div>
        <div class="vr-num ${cls}">${rotulo}</div>
        <div class="vr-sub">marcou CERTO em ${pct(v.propMarcada)} · o gabarito pedia ${pct(v.propEsperada)}</div>
      </div>`);
  }

  if (r) {
    const cls = r.cabeNoTempo === false ? "bad" : "ok";
    blocos.push(`
      <div class="vr-bloco">
        <div class="vr-titulo">Ritmo</div>
        <div class="vr-num ${cls}">${Math.round(r.segMediano)}s <span class="vr-peq">por questão</span></div>
        <div class="vr-sub">${r.razaoMediana > 1 ? Math.round((r.razaoMediana - 1) * 100) + "% acima" : Math.round((1 - r.razaoMediana) * 100) + "% abaixo"} do tempo ideal dos itens</div>
      </div>`);
  }

  /* Leitura em texto: é onde o número vira conduta. */
  const notas = [];
  if (v && v.tendencia !== "equilibrado") {
    const lado = v.tendencia === "aceita-demais" ? "CERTO" : "ERRADO";
    const oposto = v.tendencia === "aceita-demais" ? "aceitar" : "rejeitar";
    notas.push(`Você marca <b>${lado}</b> com mais frequência do que o gabarito das questões que respondeu — ${pct(Math.abs(v.desvio))} de desvio. ${v.fracaoAceitando !== null ? `Dos seus erros, <b>${pct(v.tendencia === "aceita-demais" ? v.fracaoAceitando : 1 - v.fracaoAceitando)}</b> vieram de ${oposto} indevidamente. ` : ""}Na dúvida, esse é o lado para o qual você tende — desconfie dele antes de marcar.`);
  } else if (v) {
    notas.push(`Sua proporção de CERTO acompanha a das questões respondidas: sem viés relevante de marcação.`);
  }
  if (r && r.disponivelMin !== null) {
    notas.push(r.cabeNoTempo
      ? `No seu ritmo, os ${r.itens} itens levariam <b>≈ ${Math.round(r.projetadoMin)} min</b>, dentro dos ${r.disponivelMin} min estimados para a objetiva (reservando ${r.reservaDiscursivaMin} min para a discursiva). Folga de ${Math.round(r.folgaMin)} min.`
      : `No seu ritmo, os ${r.itens} itens levariam <b>≈ ${Math.round(r.projetadoMin)} min</b> — acima dos ${r.disponivelMin} min estimados para a objetiva. <b>Faltariam ${Math.round(-r.folgaMin)} min.</b>`);
  }
  const lentas = r && r.porDisciplina.filter(d => d.razao > 1.3).slice(0, 3);
  if (lentas && lentas.length) {
    notas.push(`Mais lento que o ideal em: ${lentas.map(d => `<b>${escapeHtml(d.disciplina)}</b> (${Math.round(d.razao * 100)}%)`).join(", ")}.`);
  }

  return `
  <div class="card" style="margin-top:16px">
    <h3>${atlasIcone("estrategias")} Viés, ritmo e tendência <span class="hint">o que a taxa de acerto não mostra</span></h3>
    <div class="vr-grid">${blocos.join("")}</div>
    ${notas.length ? `<div class="vr-notas">${notas.map(n => `<p>${n}</p>`).join("")}</div>` : ""}
  </div>`;
}

function renderDashboard() {
  const g = statsGerais();
  const radar = radarAprovacao();
  const devidas = questoesDevidas().length;
  const gam = gamificacao();
  const ed = editalDoFoco();

  /* Linha do diagnóstico: barra horizontal colorida por faixa de domínio.
     `idle` = disciplina ainda não respondida (barra neutra, sem peso negativo).

     A PORCENTAGEM EXIBIDA É A SUAVIZADA, e isso é uma correção. A tela
     mostrava a taxa BRUTA e classificava pela SUAVIZADA — dois números
     diferentes —, então a legenda acima ("⚠ Precisa melhorar, 60–79%")
     contradizia o que estava escrito ao lado. No histórico real usado
     para conferir isto, 2 das 15 disciplinas caíam nessa contradição:
     Crimes Cibernéticos aparecia com "56%" dentro da faixa 60–79 (a
     suavização levava 56% a 64% com n=9), e Direito Constitucional
     mostrava "80%" fora da faixa de domínio, porque 0,7996 arredonda para
     80 na exibição mas não alcança o corte.

     Quem decide a faixa é a taxa suavizada; portanto é ela que o aluno
     precisa ver. A bruta continua acessível no title, com o n, que é o
     que explica a diferença entre as duas. */
  const linha = (arr, cls, icone, idle) => arr.length
    ? arr.map(d => {
        const n = d.n;
        const pct = idle ? null : Math.round((d.taxaSuave ?? d.taxa) * 100);
        const bruta = idle || d.taxa === null ? null : Math.round(d.taxa * 100);
        const dica = idle ? `${n} questões julgadas na primeira tentativa · ${d.topicos} assuntos.`
          : `Taxa bruta: ${bruta}% em ${n} primeiras tentativas julgadas. ` +
            `O valor exibido (${pct}%) é suavizado — com poucas respostas ele é puxado para a sua média geral.`;
        return `<div class="diag-linha" title="${escapeHtml(dica)}">
        <span class="diag-nome">${icone} ${escapeHtml(d.disciplina)}</span>
        <span class="diag-pct">${idle ? "—" : pct + "%"}</span>
        <div class="diag-bar ${cls}"><i style="width:${idle ? 100 : pct}%"></i></div>
      </div>`;
      }).join("")
    : "";

  /* Alerta, questão do dia e frase (js/motivacao.js, plano de 05/12/2026). */
  const motivacaoHtml = typeof motivacaoDashboardHtml === "function" ? motivacaoDashboardHtml() : "";
  MAIN().innerHTML = topbar("Dashboard", "") + motivacaoHtml +
  `<div class="card hero-card atlas-cabecalho">
    <div class="hero-card-info">
      ${/* A trilha define o que o aluno vê em TODO o app — banco, filtros,
           plano, radar. Por isso o seletor deixou o Perfil e virou o primeiro
           controle do Dashboard, que é onde todo acesso novo começa. */""}
      <label class="trilha-seletor">
        <span class="trilha-seletor-lbl">Trilha de estudo</span>
        <select onchange="trocarTrilha(this.value)">
          <option value="" ${!APP_STATE.config.concursoFoco ? "selected" : ""}>Geral — todas as carreiras</option>
          ${Object.values(EDITAIS).map(e => `<option value="${e.id}" ${APP_STATE.config.concursoFoco === e.id ? "selected" : ""}>${escapeHtml(e.nome)}</option>`).join("")}
        </select>
      </label>
      <div class="hero-card-tags">
        ${ed
          ? `<span class="tag accent">${atlasIcone("prova")} ${escapeHtml(ed.fonte.split("(")[0].trim())}</span>
             <span class="tag ok">${g.totalBanco} questões no seu edital</span>`
          : `<span class="tag accent">${g.totalBanco} questões de todos os editais</span>`}
        <span class="tag accent">${atlasIcone("perfil")} Cargo de foco: ${escapeHtml(APP_STATE.config.cargoFoco)}</span>
      </div>
    </div>
    <button class="btn hero-card-cta" onclick="navigate('simulado')">${atlasIcone("simulado")} Iniciar simulado</button>
  </div>` +
  guiadaDashboardHtml() +
  conviteRetesteHtml(sugerirReteste(), "dashboard") +
  '<questlab-envelope id="envelope-atlas" tabindex="-1"></questlab-envelope>' +
  onboardingCardHtml() +
  gamiCardHtml(gam) +
  `<div class="grid cols-4 atlas-indicadores" style="margin-bottom:16px">
    <div class="card stat"><span class="ico">${atlasIcone("banco")}</span><span class="num">${g.respondidasUnicas}/${g.totalBanco}</span><span class="lbl">questões exploradas do banco</span></div>
    <div class="card stat"><span class="ico">${atlasIcone("primeiro-passo")}</span><span class="num ${radar.taxa >= .75 ? "ok" : radar.taxa >= .5 ? "warn" : radar.taxa === null ? "" : "bad"}">${radar.taxa === null ? "—" : Math.round(radar.taxa * 100) + "%"}</span><span class="lbl">acerto na primeira tentativa julgada</span></div>
    <div class="card stat"><span class="ico">${atlasIcone("balanca")}</span><span class="num ${g.liquida > 0 ? "ok" : g.liquida < 0 ? "bad" : ""}">${g.liquida > 0 ? "+" : ""}${g.liquida}</span><span class="lbl">pontuação líquida (C anula E)</span></div>
    <div class="card stat"><span class="ico">${atlasIcone("revisao")}</span><span class="num ${devidas ? "warn" : "ok"}">${devidas}</span><span class="lbl">revisões devidas (repetição espaçada)</span></div>
  </div>
  <div class="grid cols-2">
    <div class="card">
      <h3>${atlasIcone("primeiro-passo")} Radar de Aprovação <span class="hint">termômetro heurístico do seu preparo</span>
        <button class="btn ghost small" style="margin-left:auto" onclick="editarMetaTaxa()" title="Definir sua meta de aprovação">✎ Meta</button>
      </h3>
      ${radar.score === null ? "" : `<div style="display:flex;justify-content:center">${chartGauge(radar.score, { sub: "índice de preparo", meta: radar.metaTaxa * 100 })}</div>`}
      <div style="text-align:center;font-size:13px;color:var(--muted);margin-top:4px">
        ${radar.score === null ? `Aferindo o preparo. O índice aparece a partir de 4 questões diferentes julgadas na primeira tentativa em pelo menos 2 assuntos. Questões julgadas: <b>${radar.n}</b> · assuntos: <b>${radar.topicos}</b>.`
          : `Sua meta: <b>${Math.round(radar.metaTaxa * 100)}% de acertos</b>. ` +
            (radar.horasEstimadas === null
              ? `Responda mais algumas questões para eu estimar o tempo restante pelo seu ritmo real.`
              : radar.horasEstimadas > 0
                ? `Faltam <b>${radar.questoesRestantes}</b> questões do seu escopo — <b>≈ ${radar.horasEstimadas}h</b> no seu ritmo atual.`
                : `Você já percorreu o escopo inteiro da trilha. ✔`)}
      </div>
      ${AVISO_ESTATISTICO}
    </div>
    <div class="card">
      <h3>${atlasIcone("desempenho")} Diagnóstico por disciplina</h3>
      <div style="font-size:12px;color:var(--muted);margin-bottom:10px">✔ Domina (≥80%) · ⚠ Precisa melhorar (60–79%) · ✖ Maior risco (&lt;60%) · ◐ Aferindo · ○ Não iniciado</div>
      ${linha(radar.dominadas, "ok", "✔")}${linha(radar.atencao, "warn", "⚠")}${linha(radar.risco, "bad", "✖")}${linha(radar.emAferricao, "idle", "◐", true)}${linha(radar.naoIniciadas, "idle", "○", true)}
      ${radar.dominadas.length + radar.atencao.length + radar.risco.length + radar.emAferricao.length + radar.naoIniciadas.length ? "" : `<div style="color:var(--muted);font-size:13px">— ainda sem dados suficientes</div>`}
      <div style="font-size:11.5px;color:var(--muted);margin-top:8px">A faixa usa a <b>taxa suavizada</b> pela média geral das primeiras tentativas. Cada disciplina precisa de pelo menos 4 questões diferentes julgadas na primeira tentativa e 2 assuntos. Passe o mouse na linha para consultar a amostra.</div>
    </div>
  </div>
  ${corteHtml()}
  ${viesRitmoHtml()}
  <div class="grid cols-2" style="margin-top:16px">
    <div class="card card-dna">
      <h3>${atlasIcone("raiox")} DNA da banca — padrões de maior incidência</h3>
      ${(() => {
        /* A BARRA É A PROVA REAL. Até a 7.162 ela desenhava a fatia do
           padrão DENTRO DESTE BANCO — a estatística das questões que nós
           mesmos escrevemos, exibida sob o título "DNA da banca". Agora
           desenha a frequência medida nos itens de caderno aplicado da
           CEBRASPE, e a composição do banco desceu para a linha de baixo,
           onde serve ao que sempre serviu: denunciar viés de autoria.
           Ver DNA_BANCA em js/data.js. */
        const comp = new Map(composicaoPadroes().map(c => [c.slug, c]));
        const real = new Map(incidenciaRealPadroes().map(r => [r.slug, r]));
        const nReal = totalProvaReal();
        const escopo = new Set(dnaDoFoco().map(d => d.slug));
        return incidenciaRealPadroes().filter(r => escopo.has(r.slug)).slice(0, 5).map(r => {
          const d = DNA_BANCA.find(x => x.slug === r.slug);
          const c = comp.get(r.slug);
          const viciado = c && c.total >= 30 && c.previsibilidade >= 0.85;
          /* Escala relativa ao líder: com o maior padrão em ~40%, barras
             proporcionais ao absoluto ficariam todas rasteiras. */
          const topo = Math.max(...[...real.values()].map(x => x.pct), 1);
          return `
        <div class="dna-item">
          <h4>${d.nome}</h4>
          <div class="dna-medida">
          <span class="dna-atencao at-${d.atencao}">atenção ${d.atencao}</span>
          <div class="dna-bar" title="Medido em ${r.n} de ${nReal} itens de prova real da CEBRASPE"><i style="width:${Math.round(100 * r.pct / topo)}%"></i></div><span class="dna-pct">${dec1(r.pct)}% da prova real</span>
        </div>
          ${c ? `<div class="dna-comp">Neste banco: ${c.total} itens · ${Math.round(c.previsibilidade * 100)}% caem em <b>${c.ladoDominante === "C" ? "CERTO" : "ERRADO"}</b>${viciado ? ` <span class="dna-alerta" title="Dentro deste banco o padrão é previsível demais. Não conclua que a banca se comporta assim.">⚠ previsível aqui</span>` : ""}</div>` : ""}
        </div>`;
        }).join("");
      })()}
      <div class="dna-nota">A barra é <b>medida em ${totalProvaReal()} itens de prova aplicada</b> da CEBRASPE — enunciado e gabarito da banca. A linha "neste banco" mede o que <b>nós</b> escrevemos, e existe para você notar quando as duas discordam. Frequência não prevê gabarito.</div>
      <button class="btn ghost small" style="margin-top:12px" onclick="navigate('raiox')">Ver Raio-X completo →</button>
    </div>
    <div class="card card-pred">
      <h3>${atlasIcone("predicao")} Top predições de cobrança</h3>
      ${ordenarPredicoes(inteligenciaDoFoco().predicoes).slice(0, 5).map((p, i) => `
        <div class="pred-item">
          <div class="pred-rank">${i + 1}º</div>
          <div class="pred-body"><h4>${p.tema}</h4><div class="motivos">${p.disciplina}</div></div>
          ${predScoreHtml(p)}
        </div>`).join("")}
      <button class="btn ghost small" style="margin-top:12px" onclick="navigate('predicao')">Ranking completo →</button>
    </div>
  </div>`;
}

/* ================================================================
   BANCO DE QUESTÕES (Módulo 1)
   ================================================================ */
/* O formato do item entra no estado inicial das três telas com o valor
   FORMATO_PADRAO ("CE"). O pedido foi explícito: o banco abre em CERTO ou
   Errado e só troca por ação do usuário — múltipla escolha nunca é o
   estado de partida. */
let bancoFiltros = {};
/* Modo de visualização do Banco: "scroll" (lista, padrão) ou "unica"
   (uma questão por vez, card ampliado). Persistido para lembrar a
   preferência entre sessões. */
let bancoModoVisual = localStorage.getItem("questlab-banco-modo") || "scroll";
let bancoIndice = 0;
let bancoListaCache = null; /* {chave, lista} — evita reembaralhar a cada Anterior/Próxima */

/* Paginação do modo "Lista" — renderizar centenas de cards de uma vez
   (um banco com ~1000 questões) deixava a troca de filtro visivelmente
   lenta. Só o HTML da página atual é montado a cada render.

   No celular cada card ocupa muito mais altura: 10 questões davam mais de
   6.000px de rolagem, então a página cai para 5 em telas estreitas. */
function tamanhoPaginaBanco() {
  return window.innerWidth <= 640 ? 5 : 10;
}
let bancoPagina = 0;

/* null = ainda não houve escolha do usuário; decide pela largura da tela.
   Depois que ele abre ou fecha, a preferência sobrevive aos re-renders
   disparados por cada troca de filtro. */
let bancoFiltrosAbertos = null;
function irPaginaBanco(delta) {
  if (pendenciaEstudo()) return;
  bancoPagina += delta;
  renderBanco();
  window.scrollTo(0, 0);
}

/* Destaque vindo da aba Estratégias: {qid, trecho, estrategia} — faz o
   card da questão-exemplo realçar o recorte que materializa a técnica. */
let destaqueEstrategia = null;
function destaqueDaQuestao(qid) {
  return destaqueEstrategia && destaqueEstrategia.qid === qid ? destaqueEstrategia : null;
}
function limparDestaqueEstrategia() {
  destaqueEstrategia = null;
  renderBanco();
}

/* A chave inclui plano e trilha, não só os filtros.
   Sem o plano, um assinante que acabava de pagar continuava vendo as ~98
   questões do plano gratuito: `carregarEstadoNuvem` atualizava
   APP_STATE.config.plano no retorno do Mercado Pago, mas a lista já estava
   em cache e só se renovava se ele mexesse em algum filtro. Bug de cliente
   pagante, e silencioso — a tela não dava nenhum sinal de estar velha.

   Trilha e cargo entram pela mesma razão, embora hoje `trocarFoco` já
   limpe o cache: a chave passa a ser autossuficiente, e o cache deixa de
   depender de alguém lembrar de invalidá-lo. */
function chaveCacheBanco() {
  const c = APP_STATE.config;
  return JSON.stringify([bancoFiltros, c.plano, c.concursoFoco, c.cargoFoco]);
}
function listaBancoAtual() {
  const chave = chaveCacheBanco();
  if (!bancoListaCache || bancoListaCache.chave !== chave) {
    bancoListaCache = { chave, lista: embaralhar(filtrarQuestoes({ ...bancoFiltros, formato: bancoFiltros.formato || formatoPadrao() })) };
  }
  return bancoListaCache.lista;
}

function setBancoModoVisual(modo) {
  if (modo === bancoModoVisual) return;
  bancoModoVisual = modo;
  localStorage.setItem("questlab-banco-modo", modo);
  bancoIndice = 0;
  bancoPagina = 0;
  renderBanco();
}

function irQuestaoBanco(delta) {
  if (pendenciaEstudo()) return;
  bancoIndice += delta;
  renderBanco();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* O reteste abre um único card pelos controles normais do banco. Não cria
   sessão de simulado nem muda os filtros escolhidos para a lista. */
function conviteRetesteHtml(par, voltar) {
  if (!par) return "";
  const q = par.origem;
  // O nome de padrões como “restrição indevida” sugere um gabarito antes
  // da tentativa. A pergunta-guia deixa as duas conclusões em aberto.
  const guias = {
    "literalidade": "Qual detalhe da afirmação você precisa conferir na fonte?",
    "troca-conceito": "A definição corresponde ao nome usado?",
    "troca-numerica": "Qual valor e qual unidade se aplicam a este caso?",
    "termo-absoluto": "A regra vale em todos os casos mencionados?",
    "restricao-indevida": "Quais situações a regra realmente abrange?",
    "verdade-mais-falso": "Cada parte da afirmação se sustenta por conta própria?",
    "exigencia-inexistente": "Quais condições são exigidas aqui?",
    "generalizacao": "Até onde os dados permitem estender a conclusão?",
    "negacao-dupla": "Como ficaria a frase se você a reescrevesse na forma afirmativa?",
    "juris-mais-lei": "O que vem da lei e o que vem da decisão do tribunal?",
    "troca-sujeito": "A quem cabe cada ação mencionada?",
    "juris-inventada": "O entendimento citado se aplica a estes fatos?"
  };
  return `<section class="card reteste-convite">
    <div><span class="reteste-ref">${escapeHtml(q.id)} · ${escapeHtml(q.disciplina)}</span>
    <h3>Aplique em outra questão</h3>
    <p>Você errou um item sobre <b>${escapeHtml(q.assunto)}</b>. ${q.subassunto && q.subassunto === par.nova.subassunto
      ? "Volte ao mesmo tópico em uma questão que você ainda não respondeu."
      : "Pratique esse padrão de leitura em uma questão inédita para você, sobre outro tópico."}</p>
    ${guias[q.pegadinha] ? `<small>${escapeHtml(guias[q.pegadinha])}</small>` : ""}</div>
    <button class="btn" onclick="navigate('banco', {reteste:'${q.id}', voltar:'${voltar}'})">Fazer o reteste →</button>
  </section>`;
}

function renderReteste(id, voltar) {
  const par = sugerirReteste(id);
  const destino = voltar === "dashboard" ? "dashboard" : "banco";
  const retorno = `<button class="btn ghost small" onclick="navigate('${destino}')">Voltar ao ${destino === "dashboard" ? "Dashboard" : "Banco"}</button>`;
  MAIN().innerHTML = topbar("Reteste", "") + `<div id="reteste-ativo">
    ${par ? `<div class="reteste-contexto"><p>Você errou a questão <b>${escapeHtml(id)}</b>.
      Julgue este novo item sobre <b>${escapeHtml(par.nova.assunto)}</b>.</p>
      <details><summary>Relembrar a questão ${escapeHtml(id)}</summary>
        ${par.origem.textoApoio ? textoBaseHtml(par.origem) : ""}
        <p>${escapeHtml(par.origem.enunciado)}</p>
        <p><b>Gabarito</b> · ${escapeHtml(rotuloResposta(par.origem, par.origem.gabarito))}</p>
      </details></div>
      ${questaoCardHtml(par.nova, { modo: "reteste", ampliada: true, origemReteste: par.origem })}` :
      '<p>Este reteste já saiu da sua fila.</p>'}
    ${retorno}</div>`;
  if (par) iniciarTimersVisiveis();
  const inicio = MAIN().querySelector("#reteste-ativo p");
  inicio.tabIndex = -1;
  inicio.focus();
}

/* Setas navegam no modo "Questão única". O modo existe para treinar ritmo,
   e ter de buscar o mouse a cada item quebra exatamente isso.

   Só as setas: responder por teclado seria mais rápido ainda, mas uma tecla
   apertada sem querer grava resposta definitiva no histórico e contamina a
   taxa de acerto — velocidade não compensa esse risco.

   O guarda de foco evita sequestrar as setas de quem está escrevendo na
   busca ou navegando um select de filtro. */
document.addEventListener("keydown", e => {
  if (currentView !== "banco" || bancoModoVisual !== "unica" || document.getElementById("reteste-ativo")) return;
  if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
  if (e.ctrlKey || e.altKey || e.metaKey) return;
  const alvo = e.target;
  if (alvo && (alvo.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(alvo.tagName))) return;
  if (document.querySelector(".modal-overlay")) return;
  e.preventDefault();
  irQuestaoBanco(e.key === "ArrowRight" ? 1 : -1);
});

/* Barra de escopo da trilha. O escopo esconde ~90% do acervo de quem
   escolheu uma carreira, e esconder em silêncio é o modo de falha que este
   projeto combate — então o estado fica visível e a saída é um clique. */
function escopoBarraHtml() {
  const ed = editalDoFoco();
  if (!ed) return ""; /* sem trilha não há o que explicar: já é tudo */
  const noEscopoN = filtrarQuestoes({}).length;
  const totalN = filtrarQuestoes({ todoOBanco: true }).length;
  return bancoFiltros.todoOBanco
    ? `<div class="escopo-barra fora">
        <span>Vendo o <b>banco completo</b> (${totalN} questões) — inclui matéria que não cai em ${escapeHtml(ed.curto)}.</span>
        <button class="btn ghost small" onclick="setEscopoBanco(false)">Voltar à trilha</button>
      </div>`
    : `<div class="escopo-barra">
        <span>Trilha <b>${escapeHtml(ed.curto)}</b> · ${noEscopoN} questões do seu edital${totalN > noEscopoN ? ` (${totalN - noEscopoN} fora)` : ""}</span>
        <button class="btn ghost small" onclick="setEscopoBanco(true)">Ver banco completo</button>
      </div>`;
}
function setEscopoBanco(todo) {
  bancoFiltros = { ...bancoFiltros, todoOBanco: todo || undefined };
  bancoIndice = 0;
  bancoPagina = 0;
  renderBanco();
}

/* Troca a trilha ativa. Nada do histórico é perdido — APP_STATE.respostas é
   indexado por ID de questão, então voltar à trilha anterior restaura os
   números —, mas as estatísticas visivelmente mudam, porque passam a contar
   só o escopo novo. Avisa antes quando há histórico a "sumir". */
async function trocarTrilha(id) {
  const anterior = APP_STATE.config.concursoFoco;
  if (id === (anterior || "")) return;

  const novo = id || null;
  const respondidas = Object.keys(APP_STATE.respostas).length;
  if (respondidas > 0 && novo !== anterior) {
    const nome = novo ? EDITAIS[novo].nome : "Todas (sem trilha)";
    const ok = await mostrarConfirm(
      `Mudar para "${nome}"? Suas estatísticas de desempenho — taxa de acerto, radar, cobertura e plano de estudo — passam a contar apenas as disciplinas dessa trilha. Seu XP, patente e sequência de dias não mudam com a troca: eles medem esforço, não conteúdo. Nada é apagado; voltando à trilha anterior, os números reaparecem.`,
      "Trocar de trilha");
    /* Re-render devolve o <select> ao valor antigo — o seletor vive tanto no
       Dashboard quanto no Perfil, então volta para a view em que o usuário
       está, não para uma fixa. */
    if (!ok) { navigate(currentView); return; }
  }

  APP_STATE.config.concursoFoco = novo;
  /* Cargo-foco é do edital: "Escrivão" não existe em SESAU/AL. Ao trocar,
     cai no primeiro cargo válido da trilha nova em vez de virar órfão. */
  const cargos = cargosDoFoco();
  if (!cargos.includes(APP_STATE.config.cargoFoco)) APP_STATE.config.cargoFoco = cargos[0];
  /* Filtros do Banco guardam disciplinas que podem não existir na trilha
     nova — ficariam escondendo tudo em silêncio. */
  bancoFiltros = {};
  bancoListaCache = null;
  bancoIndice = 0;
  bancoPagina = 0;
  /* Simulado e Modo Prova guardam filtros de disciplina que podem não existir
     na trilha nova — ficariam escondendo tudo em silêncio, como os do Banco. */
  /* O formato volta ao padrão da trilha nova: quem sai da PC-AL (C/E) para
     a PM-BA (só múltipla escolha) ficaria com tudo filtrado. */
  simFiltros = {};
  pvFiltros = {};
  /* O Raio-X guarda a disciplina escolhida no gráfico de frequência, que
     pode não existir na tabela de inteligência da trilha nova. */
  raioxDisc = inteligenciaDoFoco().frequenciaTemas[0].disciplina;
  saveState();
  navigate(currentView);
}

function renderBanco() {
  const opcoesEscopo = { todoOBanco: bancoFiltros.todoOBanco };
  const discs = listaDisciplinas(opcoesEscopo);
  const assuntos = listaAssuntos(bancoFiltros.disciplina, opcoesEscopo);
  const lista = listaBancoAtual();

  const toggleVisual = `<div class="view-toggle" role="group" aria-label="Modo de visualização">
    <button class="vt-btn ${bancoModoVisual === "scroll" ? "active" : ""}" onclick="setBancoModoVisual('scroll')">📜 Lista</button>
    <button class="vt-btn ${bancoModoVisual === "unica" ? "active" : ""}" onclick="setBancoModoVisual('unica')">📄 Questão única</button>
  </div>`;

  /* Os 7 seletores empilhados empurravam a primeira questão para muito
     abaixo da dobra no celular. Ficam recolhidos lá, abertos no desktop —
     e o resumo informa quantos filtros estão ativos, para que o estado
     não fique escondido junto com os controles.
     `todoOBanco` fica fora da contagem: é chave de escopo, tem barra
     própria, e contá-la faria "ver banco completo" parecer um filtro a
     mais quando na verdade é um filtro a menos. */
  const nAtivos = Object.entries(bancoFiltros)
    .filter(([k, v]) => k !== "todoOBanco" && k !== "formato" && valorFiltroAtivo(v)).length;
  const filtrosAbertos = bancoFiltrosAbertos === null
    ? window.innerWidth > 640
    : bancoFiltrosAbertos;

  MAIN().innerHTML = topbar("Banco Inteligente de Questões",
    `${QUESTOES.filter(q => !questaoReservada(q)).length} questões inéditas em estilo CEBRASPE · filtros combinados`, toggleVisual) +
  escopoBarraHtml() +
  `<details class="card filtros-card" style="margin-bottom:18px" ${filtrosAbertos ? "open" : ""}
           ontoggle="bancoFiltrosAbertos = this.open">
    <summary class="filtros-resumo">
      <span>⚙ Filtros</span>
      ${/* No celular os filtros ficam recolhidos. Estar em múltipla escolha
           é a diferença mais visível que o painel pode produzir — some com
           99% do acervo —, então o estado sobe para o resumo em vez de
           ficar escondido junto com o controle. */""}
      ${(bancoFiltros.formato || formatoPadrao()) !== formatoPadrao()
        ? `<span class="tag warn">múltipla escolha</span>` : ""}
      ${nAtivos ? `<span class="tag accent">${nAtivos} ativo${nAtivos > 1 ? "s" : ""}</span>
        <button type="button" class="btn ghost small" style="margin-left:auto"
          onclick="event.preventDefault(); event.stopPropagation(); limparFiltrosBanco()">Limpar</button>` : ""}
    </summary>
    <div class="filters">
      ${formatoToggleHtml(bancoFiltros, opcoesEscopo, "setFormatoBanco")}
      ${/* Concurso e Cargo só aparecem quando têm o que oferecer. Dentro de
           uma trilha, "Concurso" é redundante com o escopo — e listaria
           carreiras que o candidato não presta; "Cargo" fica inútil quando o
           edital tem um só. Filtro que não filtra nada é ruído. */""}
      ${!editalDoFoco() || bancoFiltros.todoOBanco
        ? mselHtml(bancoFiltros, "concurso", "banco:concurso", "Concurso", CONCURSOS.map(c => ({ v: c.id, t: c.id })), "toggleFiltroBancoMulti") : ""}
      ${cargosDoFoco().length > 1
        ? mselHtml(bancoFiltros, "cargo", "banco:cargo", "Cargo", cargosDoFoco().map(c => ({ v: c, t: c })), "toggleFiltroBancoMulti") : ""}
      ${mselHtml(bancoFiltros, "disciplina", "banco:disciplina", "Disciplina", discs.map(d => ({ v: d, t: d })), "toggleFiltroBancoMulti")}
      ${mselHtml(bancoFiltros, "assunto", "banco:assunto", "Assunto", assuntos.map(a => ({ v: a, t: a })), "toggleFiltroBancoMulti")}
      ${mselHtml(bancoFiltros, "dificuldade", "banco:dificuldade", "Dificuldade", [{ v: 1, t: "● Fácil" }, { v: 2, t: "●● Média" }, { v: 3, t: "●●● Difícil" }], "toggleFiltroBancoMulti")}
      ${mselHtml(bancoFiltros, "pegadinha", "banco:pegadinha", "Padrão da banca", dnaDoFoco().map(d => ({ v: d.slug, t: d.nome })), "toggleFiltroBancoMulti")}
      <label class="f busca-f">Busca<input type="search" id="f-busca" value="${bancoFiltros.busca || ""}" placeholder="palavra-chave…" onchange="setFiltroBanco()"></label>
      <div class="f checks-f">
        <span class="f-lbl">Mostrar</span>
        <div class="checks-row">
          <label class="check"><input type="checkbox" id="f-erradas" ${bancoFiltros.somenteErradas ? "checked" : ""} onchange="setFiltroBanco()"> só as que errei</label>
          <label class="check"><input type="checkbox" id="f-novas" ${bancoFiltros.somenteNaoRespondidas ? "checked" : ""} onchange="setFiltroBanco()"> só não respondidas</label>
        </div>
      </div>
    </div>
  </details>
  ${bancoModoVisual === "unica" ? renderBancoUnica(lista) : renderBancoLista(lista)}`;
  iniciarTimersVisiveis();
}

/* Seletor de formato do item — o par CERTO/ERRADO × múltipla escolha.

   Não é um `msel` como os demais filtros por dois motivos. Primeiro,
   porque não é recorte e sim modo: as duas opções são excludentes e uma
   delas está sempre ativa, então caixa de seleção múltipla mentiria sobre
   o que o controle faz. Segundo, porque a contagem precisa aparecer no
   próprio botão: com 41 itens de múltipla escolha contra mais de 2.400 de
   C/E, trocar às cegas levaria a uma tela quase vazia sem explicação.

   `escopo` é o conjunto de filtros da tela, usado só para contar — a
   contagem respeita o escopo da trilha e o "ver banco completo". */
function formatoToggleHtml(estado, escopo, onSet, padrao = formatoPadrao()) {
  const atual = estado.formato || padrao;
  const contar = id => filtrarQuestoes({ ...escopo, formato: id }).length;
  return `<div class="f formato-f">
    <span class="formato-lbl">Formato da questão</span>
    <div class="formato-toggle" role="group" aria-label="Formato da questão">
      ${FORMATOS_ITEM.map(f => {
        const n = contar(f.id);
        return `<button type="button" class="fmt-btn ${atual === f.id ? "active" : ""}"
          ${n === 0 && atual !== f.id ? "disabled" : ""}
          aria-pressed="${atual === f.id}"
          title="${n} ${n === 1 ? "questão disponível" : "questões disponíveis"} neste formato"
          onclick="${onSet}('${f.id}')">${escapeHtml(f.nome)} <span class="fmt-n">${n}</span></button>`;
      }).join("")}
    </div>
  </div>`;
}

function setFormatoBanco(id) {
  if ((bancoFiltros.formato || formatoPadrao()) === id) return;
  bancoFiltros = { ...bancoFiltros, formato: id };
  bancoListaCache = null;
  bancoIndice = 0;
  bancoPagina = 0;
  renderBanco();
}
function setFormatoSim(id) { simFiltros = { ...simFiltros, formato: id }; renderSimulado(); }
function setFormatoProva(id) { pvFiltros = { ...pvFiltros, formato: id }; renderProva(); }

/* Um valor de filtro conta como "ativo" se for array não-vazio, ou um
   escalar não-vazio (compatibilidade com os atalhos que ainda escrevem
   um valor único direto em bancoFiltros, como "estudar esta disciplina"). */
function valorFiltroAtivo(v) {
  if (Array.isArray(v)) return v.length > 0;
  return v !== null && v !== undefined && v !== false && v !== "";
}

/* Chave do dropdown de filtro aberto no momento, ou null. Compartilhado
   entre as telas que usam mselHtml (Banco, Simulado, Modo Prova) — só uma
   tela é visível por vez, então um único estado basta. null = todos
   fechados (padrão) — mesma ideia de bancoFiltrosAbertos: sem isto, abrir
   um <details> e marcar uma opção nele fecharia o próprio dropdown, já
   que cada tela reconstrói o HTML do zero a cada clique. */
let mselAberto = null;
function onToggleMsel(el, chave) {
  if (el.open) {
    mselAberto = chave;
    /* só um aberto por vez — abrir um fecha os outros, feito direto no
       DOM (sem re-render) para não custar um redesenho inteiro da tela só
       por abrir/fechar, que é a interação mais frequente do painel. */
    document.querySelectorAll(".msel[open]").forEach(d => { if (d !== el) d.removeAttribute("open"); });
  } else if (mselAberto === chave) {
    mselAberto = null;
  }
}

/* Dropdown de marcação múltipla — visualmente do tamanho de um <select>,
   fechado por padrão. Reutilizado pelo Banco de Questões, Simulado
   Adaptativo e Modo Prova.
     estado    — objeto de filtros da tela (bancoFiltros/simFiltros/pvFiltros)
     campo     — chave dentro desse objeto
     chave     — identifica o dropdown para mselAberto; única entre telas,
                 por isso prefixada (ex. "banco:disciplina", "sim:disciplina")
     opcoes    — [{v: valor, t: texto}]
     fnAlternar — nome (string) da função de alternância daquela tela,
                 chamada pelo onchange de cada caixa
   Substituiu uma primeira versão (só no Banco) com todas as opções sempre
   visíveis como chips (até ~270 para Assunto), que pesava o layout a cada
   clique com 6 categorias abertas ao mesmo tempo. */
function mselHtml(estado, campo, chave, titulo, opcoes, fnAlternar) {
  if (!opcoes.length) return "";
  const atual = estado[campo];
  const marcados = Array.isArray(atual) ? atual : (valorFiltroAtivo(atual) ? [atual] : []);
  const aberto = mselAberto === chave;
  /* O título sobe para um rótulo acima do controle, como em label.f e no
     seletor de formato: com o título dentro do resumo, o dropdown ficava
     mais baixo que os vizinhos rotulados e a linha de filtros desalinhava. */
  const textoMarcados = marcados.length === 1
    ? (opcoes.find(o => o.v === marcados[0]) || { t: marcados[0] }).t
    : marcados.length ? `${marcados.length} selecionados` : "Todos";
  return `<div class="f msel-f">
    <span class="f-lbl">${escapeHtml(titulo)}</span>
    <details class="msel" ${aberto ? "open" : ""} ontoggle="onToggleMsel(this, '${chave}')">
    <summary class="${marcados.length ? "ativo" : ""}"><span class="msel-txt">${escapeHtml(String(textoMarcados))}</span></summary>
    <div class="msel-panel">
      ${opcoes.map(o => `<label class="msel-opt">
        <input type="checkbox" ${marcados.includes(o.v) ? "checked" : ""}
          onchange="${fnAlternar}('${campo}', ${typeof o.v === "number" ? o.v : `'${o.v}'`})">
        <span>${escapeHtml(o.t)}</span>
      </label>`).join("")}
    </div>
  </details>
  </div>`;
}

/* Liga/desliga um valor num filtro categórico do Banco. Aceita o campo já
   vir como escalar (setado por um atalho de navegação) ou array — sempre
   normaliza para array antes de alternar. */
function toggleFiltroBancoMulti(campo, valor) {
  const atual = bancoFiltros[campo];
  const lista = Array.isArray(atual) ? atual : (valorFiltroAtivo(atual) ? [atual] : []);
  const i = lista.indexOf(valor);
  const novo = i >= 0 ? lista.filter(v => v !== valor) : [...lista, valor];
  bancoFiltros = { ...bancoFiltros, [campo]: novo };

  if (campo === "disciplina") {
    /* Assunto pertence a uma disciplina; ao desmarcar uma, os assuntos que
       só existiam nela viram filtro órfão e escondem tudo em silêncio. */
    const validos = new Set(listaAssuntos(novo, { todoOBanco: bancoFiltros.todoOBanco }));
    if (Array.isArray(bancoFiltros.assunto)) {
      bancoFiltros.assunto = bancoFiltros.assunto.filter(a => validos.has(a));
    } else if (bancoFiltros.assunto && !validos.has(bancoFiltros.assunto)) {
      bancoFiltros.assunto = null;
    }
  }

  bancoIndice = 0;
  bancoPagina = 0;
  renderBanco();
}

function limparFiltrosBanco() {
  /* O formato sobrevive ao "Limpar". Ele não é um filtro de recorte, é o
     modo de prova em que o candidato está treinando — zerá-lo junto
     jogaria quem escolheu múltipla escolha de volta para C/E sem aviso,
     que é o mesmo tipo de mudança silenciosa que o botão deveria evitar. */
  bancoFiltros = { formato: bancoFiltros.formato || formatoPadrao() };
  /* Zera o cache explicitamente: se os filtros JÁ estavam vazios, a chave não
     muda e o clique não teria efeito nenhum — nem visual, nem de ordem. */
  bancoListaCache = null;
  bancoIndice = 0;
  bancoPagina = 0;
  renderBanco();
}

function renderBancoLista(lista) {
  if (!lista.length) {
    return `<div style="font-size:13px;color:var(--muted);margin-bottom:12px"><b>0</b> questão(ões) encontrada(s)</div>
    <div class="card empty"><div class="big">🔍</div>Nenhuma questão com esses filtros.</div>`;
  }
  const porPagina = tamanhoPaginaBanco();
  const totalPaginas = Math.max(1, Math.ceil(lista.length / porPagina));
  if (bancoPagina >= totalPaginas) bancoPagina = totalPaginas - 1;
  if (bancoPagina < 0) bancoPagina = 0;
  const inicio = bancoPagina * porPagina;
  const pagina = lista.slice(inicio, inicio + porPagina);
  const paginacao = totalPaginas > 1 ? `<div class="banco-nav">
    <button class="btn ghost small" onclick="irPaginaBanco(-1)" ${bancoPagina <= 0 ? "disabled" : ""}>← Anterior</button>
    <span class="banco-nav-pos">Página ${bancoPagina + 1} de ${totalPaginas}</span>
    <button class="btn ghost small" onclick="irPaginaBanco(1)" ${bancoPagina >= totalPaginas - 1 ? "disabled" : ""}>Próxima →</button>
  </div>` : "";
  return `<div style="font-size:13px;color:var(--muted);margin-bottom:12px">
    <b>${lista.length}</b> questão(ões) encontrada(s)${totalPaginas > 1 ? ` · exibindo ${inicio + 1}–${Math.min(inicio + porPagina, lista.length)}` : ""}
  </div>
  ${paginacao}
  <div id="q-lista">${pagina.map(q => questaoCardHtml(q, { modo: "banco" })).join("")}</div>
  ${paginacao}`;
}

function renderBancoUnica(lista) {
  if (!lista.length) return `<div class="card empty"><div class="big">🔍</div>Nenhuma questão com esses filtros.</div>`;
  if (bancoIndice > lista.length - 1) bancoIndice = lista.length - 1;
  if (bancoIndice < 0) bancoIndice = 0;
  const q = lista[bancoIndice];
  const pct = lista.length > 1 ? (bancoIndice / (lista.length - 1)) * 100 : 100;
  return `<div class="banco-nav">
    <button class="btn ghost small" onclick="irQuestaoBanco(-1)" ${bancoIndice <= 0 ? "disabled" : ""}>← Anterior</button>
    <span class="banco-nav-pos">
      <span><b>${bancoIndice + 1}</b> de ${lista.length}</span>
      <span class="banco-nav-prog"><i style="width:${pct}%"></i></span>
    </span>
    <button class="btn ghost small" onclick="irQuestaoBanco(1)" ${bancoIndice >= lista.length - 1 ? "disabled" : ""}>Próxima →</button>
  </div>
  <div class="banco-nav-dica">Use <kbd>←</kbd> e <kbd>→</kbd> para navegar entre as questões</div>
  <div id="q-lista">${questaoCardHtml(q, { modo: "banco", ampliada: true })}</div>`;
}

/* Só busca textual e as 3 caixas booleanas — os campos categóricos
   (concurso, cargo, disciplina, assunto, dificuldade, pegadinha) são
   chips de marcação múltipla e vivem em toggleFiltroBancoMulti(), que já
   escreve direto em bancoFiltros. Por isso aqui é merge, não substituição
   — reconstruir bancoFiltros do zero apagaria os arrays já marcados. */
function setFiltroBanco() {
  bancoFiltros = {
    ...bancoFiltros,
    busca: $("#f-busca").value.trim() || null,
    somenteErradas: $("#f-erradas").checked,
    somenteNaoRespondidas: $("#f-novas").checked,
  };
  bancoIndice = 0;
  bancoPagina = 0;

  /* A busca textual varre também a resolução do comentário, que vive nos
     arquivos de detalhe carregados sob demanda. Sem isto, procurar por um
     termo que só aparece na explicação não acharia nada. */
  if (bancoFiltros.busca) {
    carregarTodosDetalhes().then(renderBanco, renderBanco);
    return;
  }
  renderBanco();
}

/* ============ Componente de questão ============ */

/* Etiqueta de abrangência do card. Antes mostrava `q.concurso · q.cargo`, o
   que confundia procedência com pertinência: um item de Ética redigido a
   partir do edital da SESAU aparecia como "SESAU · Especialista em Saúde —
   Fisioterapia" para quem estuda para a PC-AL, embora o conteúdo (Lei
   estadual 6.754/2006) conste dos dois editais. Agora a etiqueta responde à
   pergunta que o candidato de fato faz — em que provas isto cai —, e os
   cargos só são listados quando a questão não vale para todos. */
function etiquetaAbrangencia(q) {
  const trilhas = trilhasDaQuestao(q);
  if (!trilhas.length) return `${escapeHtml(q.disciplina)} · treino complementar`;
  const rotulo = trilhas.map(t => escapeHtml(t.curto)).join(" + ");
  const cobreTodos = trilhas.every(t => t.cargos.every(c => q.cargo.includes(c)));
  return cobreTodos ? `${rotulo} · todos os cargos` : `${rotulo} · ${escapeHtml(q.cargo.join("/"))}`;
}

const qUI = {}; /* estado transitório por questão: {confianca, respondida, inicio} */
function questaoCardHtml(q, opts) {
  const s = statsQuestao(q.id);
  const modo = opts.modo || "banco";
  const diff = "●".repeat(q.dificuldade) + "○".repeat(3 - q.dificuldade);
  /* onRespondido: gancho genérico chamado ao fim de responder(), depois de
     a explicação estar na tela — é por ele que o Modo Campanha avança. */
  /* Sair e voltar à mesma questão, na mesma sessão, não apaga o que o aluno lembrou. */
  const sessao = sessaoDoCartao(modo);
  const antes = sessao && qUI[q.id]?.sessao === sessao && !qUI[q.id].respondida ? qUI[q.id] : null;
  const lembrar = pedeLembranca(q, modo) && !antes?.lembrou;
  qUI[q.id] = { confianca: null, respondida: false, inicio: Date.now(), lembranca: antes?.lembranca || "", lembrou: !!antes?.lembrou, sessao, modo, ocultarTema: opts.ocultarTema, origemReteste: opts.origemReteste,
    onRegistrado: opts.onRegistrado || null, onRespondido: opts.onRespondido || null };
  /* Reteste e questão do dia não mostram destaque de estratégia: seria dica
     ANTES da resposta, e ela entraria como primeira tentativa na medida do alvo. */
  const dest = opts.ocultarTema || modo === "reteste" || modo === "dia" ? null : destaqueDaQuestao(q.id);
  const e = dest && dest.estrategia;
  /* Atlas de prova: com texto-base, nos contextos de uma questão por vez
     (Questão única, Simulado, Campanha), o item fica fixo ao lado do texto
     (desktop) ou no topo, com a barra de resposta embaixo (celular). Na
     lista do Banco, vários cartões fixos ao mesmo tempo brigariam pela tela. */
  const ce = formatoDaQuestao(q) === "CE";
  const temTexto = !!q.textoApoio;
  const fixo = temTexto && ce && (opts.ampliada || modo === "simulado" || modo === "jornada");
  const enunciadoHtml = dest
    ? marcarTrechoEstrategia(q.enunciado, dest.trecho, "Trecho que materializa a estratégia: " + e.nome)
    : escapeHtml(q.enunciado);
  return `<div class="card q-card ${opts.ampliada ? "ampliada" : ""} ${dest ? "com-destaque" : ""} ${fixo ? "q-fixo" : ""} ${lembrar ? "lembrando" : ""}" id="qc-${q.id}">
    ${dest ? `<div class="estrategia-flag">
      <div class="ef-top">
        <span class="tag accent">✦ ${escapeHtml(e.nome)}</span>
        <button class="btn ghost small" onclick="limparDestaqueEstrategia()" title="Remover o destaque">✕ limpar destaque</button>
      </div>
      <p class="ef-why">${escapeHtml(e.porqueTrecho)}</p>
    </div>` : ""}
    <div class="q-head" ${opts.ocultarTema ? 'style="display:none"' : ""}>
      <span class="tag accent">${q.id}</span>
      <span class="tag" title="Provas em que este item cai, pelo conteúdo programático">${etiquetaAbrangencia(q)}</span>
      <span class="tag">${q.disciplina}</span>
      <span class="tag">${q.assunto}</span>
      <span class="tag diff" title="dificuldade">${diff}</span>
      ${foraDoEditalTagHtml(q)}
      ${vigenciaTagHtml(q)}
      ${s.tentativas && !opts.semHistorico ? `<span class="tag ${s.ultima.branco ? "" : s.ultima.correta ? "ok" : "bad"}">${s.ultima.branco ? "em branco" : s.ultima.correta ? "acertou" : "errou"} na última</span>` : ""}
      <span class="tag" title="tempo ideal de resolução">⏱ ideal: ${q.tempoIdealSeg}s</span>
    </div>
    <div class="q-corpo ${temTexto ? "tem-texto" : ""}">
      ${temTexto ? textoBaseHtml(q) : ""}
      <div class="q-item" id="qi-${q.id}">
        <div class="q-item-topo">
          ${temTexto ? `<div class="q-item-cab"><span class="q-rot">Item · ${ce ? "Certo ou errado?" : "Escolha a alternativa"}</span>${fixo
            ? `<button type="button" class="q-recolher" id="qrc-${q.id}" onclick="recolherItem('${q.id}')" aria-expanded="true" aria-controls="qe-${q.id}">Recolher ▴</button>` : ""}</div>` : ""}
          <div class="q-enunciado" id="qe-${q.id}">${ligarRefsTexto(q, enunciadoHtml)}</div>
        </div>
        ${lembrar ? lembrarHtml(q, qUI[q.id].lembranca) : ""}
        ${alternativasHtml(q)}
        <div class="q-escolha" id="qa-${q.id}">
          <div class="q-actions ${ce ? "" : "so-branco"}" role="group" aria-label="Sua resposta">
            ${ce ? `<button type="button" class="btn q-op" data-op="C" aria-pressed="false" onclick="escolherResposta('${q.id}','C')">Certo</button>
            <button type="button" class="btn q-op" data-op="E" aria-pressed="false" onclick="escolherResposta('${q.id}','E')">Errado</button>` : ""}
            <button type="button" class="btn ghost q-op q-op-branco" data-op="${tokenBranco(q)}" aria-pressed="false" onclick="escolherResposta('${q.id}','${tokenBranco(q)}')">Deixar em branco</button>
          </div>
          <div class="conf-bloco" id="qcb-${q.id}">
            <div class="conf" role="group" aria-label="Confiança (opcional)"><span>Confiança:</span>
              <button type="button" onclick="setConf('${q.id}',1,this)">chute</button>
              <button type="button" onclick="setConf('${q.id}',2,this)">dúvida</button>
              <button type="button" onclick="setConf('${q.id}',3,this)">certeza</button>
            </div>
            <div class="conf-feedback" id="qcf-${q.id}"></div>
          </div>
          <div class="q-confirma-linha">
            <button type="button" class="btn q-confirmar" id="qok-${q.id}" hidden onclick="confirmarResposta('${q.id}')">Confirmar</button>
            <span class="q-timer" id="qt-${q.id}" data-ideal="${q.tempoIdealSeg}">0:00</span>
          </div>
        </div>
      </div>
    </div>
    <div class="q-resultado" id="qr-${q.id}"></div>
  </div>`;
}

/* ---- Texto-base (Atlas de prova) ----
   Parágrafos separados por linha em branco, como no caderno. Os números
   "¶ n" ficam na margem só quando há 2+ parágrafos e nunca alteram a
   redação da banca. A última linha costuma ser a fonte ("Internet: …"),
   que não é parágrafo do texto e por isso não recebe número. O mesmo vale
   para o que vem antes do texto: rótulo ("Texto-base - CG1A4"), comando
   ("Leia o texto a seguir.") e título. Contá-los deslocava o "¶ n" e os
   links "segundo parágrafo" em relação ao caderno da banca. */
const RE_ROTULO_TEXTO = /^(?:texto(?:[ -]base)?(?:\s+(?:associado|de apoio|para (?:a|as|o|os) (?:quest(?:ão|ões)|ite(?:m|ns))))?(?:\s*[-–—:]?\s*(?:[IVX]+|\d{1,2}|(?=[A-Z\d]*\d|CG)[A-Z\d]{2,}(?:\s+[A-Z]\d+)?(?:-[IVX]+)?))?|situação hipotética\s+[A-Z\d]+(?:-[IVX]+)?)\s*[.:]?$/i;
const RE_COMANDO_TEXTO = /^(?:leia|considere|observe|atenção)\b[^\n]{0,90}\b(?:texto|trecho|fragmento|quest(?:ão|ões))\b[^\n]{0,70}[.:]$/i;
/* Trechos avulsos: a ordem deles não é a dos parágrafos do texto original. */
const RE_TRECHOS_AVULSOS = /^Trecho\(s\) citado\(s\) no item/i;
function ehTituloDoTexto(s) {
  return s.length <= 110 && !s.includes("\n") && /^[\p{Lu}\d]/u.test(s) && !/[.:;,…!"”»)]$/.test(s);
}
/* Autoria sem "Internet:"/"In:": URL solta, "[Autor]", "Texto autoral…",
   "Nome Sobrenome. Título. Ed. 310, 2021." */
const RE_NOME_PROPRIO = /^\p{Lu}[\p{L}.'’-]*(?:\s+(?:(?:d[aeo]s?|e)\s+)?\p{Lu}[\p{L}.'’-]*){1,7}(?:\s+et al)?\.(?:\s*\p{Lu}|\s*\d|$)/u;
function ehReferencia(s) {
  return s.length <= 220 && !s.includes("\n") && (/^\(?(?:fonte\s*:\s*)?https?:\/\/\S+$/i.test(s) || /^\[[^\].]+\]$/.test(s)
    || /^\(?texto (?:autoral|produzido|elaborado)\b/i.test(s) || /^idem, ibidem\.?$/i.test(s) || RE_NOME_PROPRIO.test(s));
}
/* "[...]" sozinho na linha é corte da banca, não parágrafo: fica junto do vizinho. */
function juntarOmissoes(partes) {
  const out = [];
  let pendente = "";
  for (const p of partes) {
    if (/^[\[(]\s*(?:\.{3}|…)\s*[\])]$/.test(p)) {
      if (out.length) out[out.length - 1] += "\n" + p; else pendente = p + "\n";
    } else { out.push(pendente + p); pendente = ""; }
  }
  return pendente ? [...out, pendente.trim()] : out;
}
function partesTextoBase(q) {
  const partes = juntarOmissoes(String(q.textoApoio || "").split(/\n\s*\n/).map(s => s.trim()).filter(Boolean));
  const fontes = [];
  const ult = k => partes[partes.length - k] || "";
  /* referência quebrada em duas linhas: "Autor. Título." + "Editora, ano." */
  if (partes.length > 2 && ult(1).length <= 110 && !ehFonteDoTexto(ult(1)) && !ehReferencia(ult(1)) && ehReferencia(ult(2))) fontes.unshift(partes.pop());
  while (partes.length > 1 && ((!fontes.length && ehFonteDoTexto(ult(1))) || ehReferencia(ult(1)))) fontes.unshift(partes.pop());
  const fonte = fontes.length ? fontes.join("\n") : null;
  const cabecalho = [];
  while (partes.length > 1 && (RE_ROTULO_TEXTO.test(partes[0]) || RE_COMANDO_TEXTO.test(partes[0]))) cabecalho.push(partes.shift());
  const avulsos = partes.length > 1 && RE_TRECHOS_AVULSOS.test(partes[0]);
  if (avulsos || (partes.length > 1 && ehTituloDoTexto(partes[0]))) cabecalho.push(partes.shift());
  return { cabecalho, paragrafos: partes, fonte, numerar: !avulsos && partes.length >= 2 };
}
function ehFonteDoTexto(s) {
  return s.length < 400 && /(Internet\s*:|\bIn\s*:|Dispon[íi]vel em|Acesso em|com adapta[çc][õo]es|adaptado|Adaptado de)/i.test(s);
}
/* Períodos de um parágrafo, para o link "último período do texto".
   Devolve os pontos de corte, ou null quando há fronteira duvidosa
   (abreviação, inicial, reticências, numeral seguidos de maiúscula): aí
   quem chama cai para o parágrafo inteiro — nunca chuta a frase. */
const ABREV_PERIODO = /(?:^|[\s(])(?:arts?|incs?|n|nº|n\.º|al|par|caps?|séc|sr|sra|srs|dr|dra|drs|prof|profa|p|pp|ex|cf|v|vol|etc|obs|fl|fls|min|ltda|av|apud|op|cit|id|ibid)\.$/i;
function periodosDoParagrafo(p) {
  const cortes = [];
  const re = /(\.{3}|…|[.!?])(["”»’')\]]*)(\s+)(["“«(—–-]?\s*)(\S)/gu;
  let m;
  while ((m = re.exec(p))) {
    const prox = m[5];
    re.lastIndex = m.index + m[1].length + m[2].length + m[3].length; /* não consome o início da frase seguinte */
    if (/\p{Ll}/u.test(prox)) continue;                       /* minúscula: abreviação no meio da frase, não é fim */
    if (!/\p{Lu}/u.test(prox)) return null;                   /* número ou símbolo depois do ponto: duvidoso */
    const fimPont = m.index + m[1].length + m[2].length;
    const antes = p.slice(Math.max(0, m.index - 12), m.index + m[1].length);
    if (m[1] === "..." || m[1] === "…") return null;          /* reticências: a banca nem sempre conta como fim */
    if (m[1] === "." && ABREV_PERIODO.test(antes)) return null;
    if (m[1] === "." && /(?:^|[\s(])\p{Lu}\.$/u.test(antes)) return null; /* inicial: "J. Silva" */    cortes.push(fimPont + m[3].length);
  }
  return cortes;
}
function textoBaseHtml(q) {
  const { cabecalho, paragrafos, fonte, numerar } = partesTextoBase(q);
  const corpo = (p, i) => {
    const cortes = periodosDoParagrafo(p);
    if (!cortes) return escapeHtml(p);
    const lim = [0, ...cortes, p.length];
    return lim.slice(0, -1).map((ini, j) =>
      `<span class="q-periodo" id="qtp-${q.id}-${i + 1}-s${j + 1}">${escapeHtml(p.slice(ini, lim[j + 1]))}</span>`).join("");
  };
  return `<div class="q-texto-apoio" id="qtx-${q.id}">
    <span class="q-rot">Texto</span>
    ${cabecalho.map(c => `<p class="q-texto-cab">${escapeHtml(c)}</p>`).join("")}
    ${paragrafos.map((p, i) => `<p id="qtp-${q.id}-${i + 1}" tabindex="-1">${numerar
      ? `<span class="q-par-n" aria-label="parágrafo ${i + 1}">¶ ${i + 1}</span>` : ""}${corpo(p, i)}</p>`).join("")}
    ${fonte ? `<p class="q-fonte">${escapeHtml(fonte)}</p>` : ""}
  </div>`;
}

/* "No segundo parágrafo…" vira um link que leva ao ¶ 2 e o realça: o
   candidato confere o trecho em um toque, em vez de contar parágrafos.
   Só atua em texto fora de tags (o enunciado pode já trazer <mark>), e só
   quando o número existe no texto — sem palpite. */
const ORDINAL_PARAGRAFO = { primeiro: 1, segundo: 2, terceiro: 3, quarto: 4, quinto: 5, sexto: 6,
  "sétimo": 7, setimo: 7, oitavo: 8, nono: 9, "décimo": 10, decimo: 10 };
/* Também "último período do texto", "segundo período do primeiro
   parágrafo" e "terceiro período do texto": levam à frase e realçam só
   ela. Se a divisão em períodos daquele parágrafo for duvidosa
   (periodosDoParagrafo → null), o link cai para o parágrafo inteiro, ou
   não aparece quando nem o parágrafo é certo. "Período do trecho" fala de
   um trecho citado no próprio item e fica sem link. */
const ORD_TEXTO = "primeiro|segundo|terceiro|quarto|quinto|sexto|s[ée]timo|oitavo|nono|d[ée]cimo|[úu]ltimo|pen[úu]ltimo";
const RE_REF_TEXTO = new RegExp(`(^|[^\\p{L}])((${ORD_TEXTO})\\s+per[íi]odo\\s+do\\s+(${ORD_TEXTO})\\s+par[áa]grafo|(${ORD_TEXTO})\\s+per[íi]odo\\s+do\\s+texto|(${ORD_TEXTO})\\s+par[áa]grafo)(?!\\p{L})`, "giu");
function ordinalParaNumero(ord, total) {
  const o = ord.toLowerCase();
  const k = o.startsWith("pen") ? total - 1 : /^[úu]ltimo$/.test(o) ? total : ORDINAL_PARAGRAFO[o.replace("é", "e")] || ORDINAL_PARAGRAFO[o];
  return k && k >= 1 && k <= total ? k : 0;
}
function ligarRefsTexto(q, html) {
  if (!q.textoApoio) return html;
  const { cabecalho, paragrafos: pars, numerar } = partesTextoBase(q);
  const n = pars.length;
  if (!n || RE_TRECHOS_AVULSOS.test(cabecalho[cabecalho.length - 1] || "")) return html;
  const periodos = pars.map(periodosDoParagrafo).map((c, i) => c ? c.length + 1 : 0); /* 0 = divisão duvidosa */
  const btn = (frase, onclick, destino) =>
    `<button type="button" class="q-ref" onclick="${onclick}" aria-label="${frase} (${destino})">${frase}</button>`;
  const linkPar = (frase, k) => numerar ? btn(frase, `irAoParagrafo('${q.id}',${k})`, `ir ao parágrafo ${k} do texto`) : null;
  const linkPer = (frase, k, s) => btn(frase, `irAoParagrafo('${q.id}',${k},${s})`, `ir ao período ${s} do parágrafo ${k}`);
  return html.split(/(<[^>]+>)/).map(parte => parte.startsWith("<") ? parte : parte.replace(RE_REF_TEXTO,
    (m, antes, frase, ordPerPar, ordPar1, ordPerTxt, ordPar2) => {
      let out = null;
      if (ordPerPar) {                                   /* "N período do M parágrafo" */
        const k = ordinalParaNumero(ordPar1, n);
        if (k) {
          const s = periodos[k - 1] ? ordinalParaNumero(ordPerPar, periodos[k - 1]) : 0;
          out = s ? linkPer(frase, k, s) : linkPar(frase, k);
        }
      } else if (ordPerTxt) {                            /* "N período do texto": conta através dos parágrafos */
        const ult = /^[úu]ltimo$/i.test(ordPerTxt);
        if (ult && periodos[n - 1]) out = linkPer(frase, n, periodos[n - 1]);
        else if (ult) out = linkPar(frase, n);
        else if (periodos.every(Boolean)) {
          const total = periodos.reduce((a, b) => a + b, 0);
          let g = ordinalParaNumero(ordPerTxt, total);
          if (g) for (let k = 1; k <= n; k++) { if (g <= periodos[k - 1]) { out = linkPer(frase, k, g); break; } g -= periodos[k - 1]; }
        }
      } else {                                           /* "N parágrafo" */
        const k = ordinalParaNumero(ordPar2, n);
        if (k) out = linkPar(frase, k);
      }
      return out ? antes + out : m;
    })).join("");
}
function telaEstreita() { return matchMedia("(max-width: 900px)").matches; }
function irAoParagrafo(qid, k, s) {
  const p = $(`#qtp-${qid}-${k}`);
  /* o Desafio não tem #qc-: o cartão é o .q-card que contém o texto */
  const card = $("#qc-" + qid) || (p && p.closest(".q-card"));
  if (!card || !p) return;
  card.querySelectorAll(".q-texto-apoio .realce").forEach(el => el.classList.remove("realce"));
  card.querySelectorAll(".q-texto-apoio .tem-realce").forEach(el => el.classList.remove("tem-realce"));
  const per = s ? $(`#qtp-${qid}-${k}-s${s}`) : null;
  if (per) { per.classList.add("realce"); p.classList.add("tem-realce"); }
  else p.classList.add("realce");
  const topoItem = card.querySelector(".q-item-topo");
  let folga = 96;
  if (card.classList.contains("q-fixo") && telaEstreita() && topoItem) {
    /* item longo na tela baixa: recolhe para o trecho caber */
    if (topoItem.offsetHeight > innerHeight * 0.3) recolherItem(qid, true);
    folga = topoItem.offsetHeight + 12;
  }
  const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const alvoRolagem = per || p; /* parágrafo longo: a frase citada pode estar bem abaixo do início dele */
  scrollTo({ top: Math.max(0, alvoRolagem.getBoundingClientRect().top + scrollY - folga), behavior: reduz ? "auto" : "smooth" });
  p.focus({ preventScroll: true });
}
function recolherItem(qid, forcar) {
  const card = $("#qc-" + qid);
  const b = $("#qrc-" + qid);
  if (!card || !b) return;
  const rec = typeof forcar === "boolean" ? forcar : !card.classList.contains("recolhido");
  card.classList.toggle("recolhido", rec);
  b.setAttribute("aria-expanded", String(!rec));
  b.textContent = rec ? "Abrir ▾" : "Recolher ▴";
}

/* Dois passos: escolher e confirmar. Um toque só gravava a tentativa —
   com −1 em jogo, um toque acidental custava caro. Tocar de novo na mesma
   opção desfaz a escolha; o branco continua sempre à mão. */
function rotuloEscolha(q, r) {
  if (respostaEmBranco(q, r)) return "em branco";
  if (formatoDaQuestao(q) === "CE") return r === "C" ? "Certo" : "Errado";
  return "alternativa " + r;
}
function escolherResposta(qid, resposta) {
  const ui = qUI[qid];
  if (!ui || ui.respondida) return;
  const q = QUESTOES.find(x => x.id === qid);
  ui.escolha = ui.escolha === resposta ? null : resposta;
  const card = $("#qc-" + qid);
  if (!card) return;
  card.querySelectorAll("[data-op]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.op === ui.escolha)));
  card.querySelectorAll(".q-alt").forEach(b => {
    const sel = b.id === `qalt-${qid}-${ui.escolha}`;
    b.classList.toggle("escolhida", sel);
    b.setAttribute("aria-pressed", String(sel));
  });
  card.classList.toggle("escolheu", !!ui.escolha);
  const ok = $("#qok-" + qid);
  ok.hidden = !ui.escolha;
  ok.textContent = ui.escolha ? "Confirmar: " + rotuloEscolha(q, ui.escolha) : "Confirmar";
}
function confirmarResposta(qid) {
  if (pendenciaEstudo()) return;
  const ui = qUI[qid];
  if (ui && ui.escolha && !ui.respondida) responder(qid, ui.escolha);
}
/* Alternativas de um item de múltipla escolha, uma por linha e clicáveis
   inteiras — a letra sozinha é alvo pequeno demais no celular, e a banca
   escreve alternativas longas o bastante para quebrarem em várias linhas.
   Em item CERTO/ERRADO devolve string vazia: os dois botões da barra de
   ação já são as opções. */
function alternativasHtml(q) {
  if (formatoDaQuestao(q) !== "ME") return "";
  return `<div class="q-alts" id="qalts-${q.id}">
    ${q.alternativas.map((texto, i) => {
      const letra = String.fromCharCode(65 + i);
      return `<button type="button" class="q-alt" id="qalt-${q.id}-${letra}" aria-pressed="false" onclick="escolherResposta('${q.id}','${letra}')">
        <span class="qa-letra">${letra}</span><span class="qa-texto">${escapeHtml(texto)}</span>
      </button>`;
    }).join("")}
  </div>`;
}

/* Bloco pós-resposta que substituiu a "Engenharia cognitiva".
   Em vez de reexplicar a questão — o que `comentario` já faz —, entrega a
   técnica que neutraliza o padrão daquele item, casada por `pegadinha`.
   Fica fechado por padrão: o candidato abre quando quiser treinar o
   método, sem empurrar mais texto logo após o gabarito. Exceção (andaime
   adaptativo, `aberto`): aluno iniciante no tema que errou, deixou em
   branco ou chutou. */
function estrategiasDaQuestaoHtml(q, aberto = false) {
  const lista = estrategiasDaQuestao(q);
  const motivo = q.cognitivo && q.cognitivo.motivo;
  const palavra = q.cognitivo && q.cognitivo.palavraCritica;
  if (!lista.length && !motivo) return "";

  return `<details class="cog"${aberto ? " open" : ""}><summary>🎯 Como não cair nessa de novo (${lista.length} ${lista.length === 1 ? "estratégia" : "estratégias"})</summary>
    <div class="estr-q">
      ${motivo ? `<div class="estr-q-motivo"><b>Por que esta questão existe</b>${escapeHtml(motivo)}</div>` : ""}
      ${palavra ? `<div class="estr-q-palavra"><b>Palavra que muda tudo</b><mark>${escapeHtml(palavra)}</mark></div>` : ""}
      ${lista.map(e => `
        <div class="estr-q-item">
          <div class="estr-q-nome">✦ ${escapeHtml(e.nome)}</div>
          <p class="estr-q-desc">${escapeHtml(e.desc)}</p>
          <ol class="estr-passos">${e.passos.map(p => `<li>${escapeHtml(p)}</li>`).join("")}</ol>
          <div class="estr-q-risco"><b>⚠ Quando a técnica falha</b> ${escapeHtml(e.armadilha)}</div>
        </div>`).join("")}
      <div class="estr-q-rodape">
        <span class="hint">Reaparecimento estimado: ≈ ${Math.round(q.probReaparecer * 100)}%</span>
        <button class="btn ghost small" onclick="navigate('estrategias')">Ver todas as estratégias →</button>
      </div>
    </div>
  </details>`;
}

/* Veredito da faixa, entregue no instante da decisão. O cálculo já existia
   em orientacaoBranco(), mas só aparecia como resumo no Dashboard — ou
   seja, depois de a questão ter sido marcada, quando não muda mais nada.
   Numa prova em que erro anula acerto, saber que "quando eu chuto acerto
   38%" só vale se a informação chegar ANTES do clique. */
function dicaConfiancaHtml(nivel) {
  const f = orientacaoBranco().porNivel[nivel];
  const rotulo = CONFIANCA_ROTULOS[nivel];
  if (!f) {
    return `<span class="hint">Sem histórico suficiente na faixa "${rotulo}" ainda. Continue marcando: a partir de 5 respostas eu calculo se, para você, arriscar compensa.</span>`;
  }
  const pct = Math.round(f.taxa * 100);
  const ve = f.valorEsperado;
  return f.recomendaBranco
    ? `<span class="conf-aviso bad">⚠ Quando você marca <b>${rotulo}</b>, acerta <b>${pct}%</b> (${f.n} itens). Abaixo de 50%, o erro anula mais do que o acerto rende — <b>em branco vale mais</b> (saldo esperado ${ve.toFixed(2)} por item arriscado).</span>`
    : `<span class="conf-aviso ok">✓ Quando você marca <b>${rotulo}</b>, acerta <b>${pct}%</b> (${f.n} itens) — acima dos 50% em que arriscar compensa (saldo esperado +${ve.toFixed(2)}).</span>`;
}

/* Fecha o laço da calibração: relaciona o que o candidato DECLAROU saber
   com o que de fato aconteceu. É a única forma de a confiança deixar de ser
   um dado que o app coleta e passar a ser uma habilidade que ele treina —
   perceber que "certeza" errada é o padrão mais caro da prova, e que chutar
   numa faixa perdedora custa pontos mesmo quando dá certo. */
function notaCalibracaoHtml(conf, branco, correta) {
  if (!conf) {
    /* O argumento para marcar a confiança é a conta do branco, que não
       existe sem desconto por erro. */
    if (editalDoFoco()?.descontoPorErro === false) return "";
    return `<div class="calib-nota hint">Você não marcou a confiança nesta. Marcar leva um clique e é o que me permite dizer, com o seu histórico, quando vale deixar em branco.</div>`;
  }
  const rotulo = CONFIANCA_ROTULOS[conf];
  const f = orientacaoBranco().porNivel[conf];
  /* Sem desconto por erro (PM-BA), a conta do branco não existe: qualquer
     palpite vale mais que zero. Fica só o alerta de excesso de confiança. */
  if (editalDoFoco()?.descontoPorErro === false) {
    if (branco) return `<div class="calib-nota warn">Nesta banca errar não desconta: deixar em branco só perde ponto. Na prova, marque sempre — elimine o que puder e escolha entre as que sobrarem.</div>`;
    if (!correta && conf === 3) {
      return `<div class="calib-nota bad">Atenção: você errou algo que marcou como <b>certeza</b>. Não é falta de conteúdo, é excesso de confiança. Vale reler a resolução com atenção redobrada.</div>`;
    }
    return "";
  }
  if (branco) {
    return conf === 3
      ? `<div class="calib-nota warn">Você deixou em branco algo que marcou como <b>${rotulo}</b>. Se a confiança se confirma no seu histórico, aqui você deixou ponto na mesa.</div>`
      : `<div class="calib-nota ok">Branco declarado como <b>${rotulo}</b> — decisão coerente: zero é melhor que arriscar o que você não domina.</div>`;
  }
  if (!correta && conf === 3) {
    return `<div class="calib-nota bad">Atenção: você errou algo que marcou como <b>certeza</b>. Esse é o padrão mais caro da prova — não é falta de conteúdo, é excesso de confiança, e nenhuma estratégia de branco protege contra ele. Vale reler a resolução com atenção redobrada.</div>`;
  }
  if (f && f.recomendaBranco) {
    return correta
      ? `<div class="calib-nota warn">Deu certo, mas foi aposta desfavorável: na faixa <b>${rotulo}</b> você acerta ${Math.round(f.taxa * 100)}%, e no saldo líquido esse hábito custa pontos. Em prova, o branco renderia mais.</div>`
      : `<div class="calib-nota bad">Erro na faixa <b>${rotulo}</b>, em que você acerta ${Math.round(f.taxa * 100)}%. Em prova este item custaria dois: o erro anula um acerto seu. O branco valeria zero — melhor que negativo.</div>`;
  }
  return "";
}

function setConf(qid, n, btn) {
  qUI[qid].confianca = n;
  btn.parentElement.querySelectorAll("button").forEach(b => b.classList.remove("sel"));
  btn.classList.add("sel");
  const alvo = $("#qcf-" + qid);
  if (alvo) alvo.innerHTML = dicaConfiancaHtml(n);
}
let timerInterval = null;
function iniciarTimersVisiveis() {
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    atualizarFoco();
    if (SIM?.pausa) return;
    document.querySelectorAll(".q-timer").forEach(el => {
      const qid = el.id.slice(3);
      const ui = qUI[qid];
      if (!ui || ui.respondida) return;
      const seg = Math.floor((Date.now() - ui.inicio) / 1000);
      el.textContent = Math.floor(seg / 60) + ":" + String(seg % 60).padStart(2, "0");
      el.classList.toggle("over", seg > +el.dataset.ideal);
    });
  }, 1000);
}

/* Em cerca de mil comentários de Português o "fundamento" é só a citação da
   fonte ("Edital SESAU-AL… Aula 10"): não ensina nada e, no modo compacto,
   era a única explicação à vista. Mesma regra da ficha (RE_CITACAO). */
function fundamentoUtil(c) {
  return !!(c && c.fundamento) && !RE_CITACAO.test(c.fundamento);
}
async function responder(qid, resposta) {
  const ui = qUI[qid];
  if (!ui || ui.respondida) return;
  ui.respondida = true;
  const tempoMs = Date.now() - ui.inicio;
  const q = QUESTOES.find(x => x.id === qid);
  const diagnostico = ui.modo === "simulado" && SIM?.modo === "diagnostico";
  const res = diagnostico ? { correta: resposta === q.gabarito, gabarito: q.gabarito }
    : registrarResposta(qid, resposta, tempoMs, ui.confianca);
  /* onRegistrado roda JÁ, antes do await da explicação: se a página cair
     nesse intervalo, quem acompanha a sessão (Modo Campanha) não perde a
     resposta que o histórico global já gravou. */
  if (typeof ui.onRegistrado === "function") {
    ui.onRegistrado({ qid, resposta, correta: res.correta, branco: respostaEmBranco(q, resposta), tempoMs, confianca: ui.confianca });
  }

  /* Reinicia a contagem das demais questões ainda não respondidas —
     evita que o tempo gasto nesta questão seja somado ao tempo
     registrado nas próximas (relevante na listagem do Banco, onde
     várias questões ficam visíveis e com o timer ativo ao mesmo tempo). */
  const agora = Date.now();
  for (const id in qUI) {
    if (id !== qid && qUI[id] && !qUI[id].respondida) qUI[id].inicio = agora;
  }

  /* revela destaques de palavras perigosas no enunciado, preservando o
     recorte da estratégia quando o usuário veio da aba Estratégias */
  const dest = ui.ocultarTema || ui.modo === "reteste" || ui.modo === "dia" ? null : destaqueDaQuestao(qid);
  $("#qe-" + qid).innerHTML = ligarRefsTexto(q, dest
    ? highlightEnunciado(q.enunciado, dest.trecho, "Trecho que materializa a estratégia: " + dest.estrategia.nome)
    : highlightPerigos(q.enunciado));
  const cardQ = $("#qc-" + qid);
  if (cardQ) { cardQ.classList.add("respondida"); cardQ.classList.remove("escolheu"); }
  if (ui.ocultarTema) cardQ.querySelector(".q-head").style.display = "";
  recolherItem(qid, false); /* reabre o item e acerta o botão (antes ficava "Abrir ▾" com o item aberto) */
  $("#qa-" + qid).style.display = "none";
  const blocoConf = $("#qcb-" + qid);
  if (blocoConf) blocoConf.style.display = "none";

  /* Em múltipla escolha as alternativas continuam na tela depois de
     respondidas — some com elas seria esconder o objeto de estudo. Ficam
     travadas, com a correta em verde e a marcada em vermelho quando
     errou, que é como o candidato relê a questão. */
  const branco = respostaEmBranco(q, resposta);
  if (formatoDaQuestao(q) === "ME") {
    for (const letra of letrasDaQuestao(q)) {
      const el = $(`#qalt-${qid}-${letra}`);
      if (!el) continue;
      el.disabled = true;
      if (letra === res.gabarito) el.classList.add("certa");
      else if (letra === resposta) el.classList.add("marcada-errada");
    }
  }

  const dna = DNA_BANCA.find(d => d.slug === q.pegadinha);
  const tSeg = Math.round(tempoMs / 1000);
  const cls = branco ? "neutro" : res.correta ? "ok" : "bad";
  const gabTxt = escapeHtml(rotuloResposta(q, res.gabarito));
  /* Veredito: gabarito e efeito na nota primeiro, numa linha que se lê
     sem esforço; o tempo vem depois, como detalhe. */
  const marcou = escapeHtml(rotuloEscolha(q, resposta));
  const titulo = branco ? `Em branco · gabarito: ${gabTxt}`
    : res.correta ? `Você acertou · gabarito: ${gabTxt}` : `Você errou · gabarito: ${gabTxt}`;
  /* XP desta tentativa, pela regra do engine (só a última tentativa entra no recorte) */
  const ultimaH = (APP_STATE.respostas[qid] || []).slice(-1)[0];
  const xpGanho = !diagnostico && ultimaH ? detalharXP({ qids: [qid], desde: ultimaH.data || 0 }).total : 0;
  const xpTxt = ` No treino: +${xpGanho} XP.`;
  /* Na PM-BA (FCC/IBFC) errar não desconta: o "−1 ponto" da CEBRASPE
     ensinaria a deixar em branco numa prova em que o branco só perde. */
  const semDesconto = editalDoFoco()?.descontoPorErro === false;
  const efeito = diagnostico ? "Pré-teste sem pontuação." : (branco
      ? (semDesconto ? "Na prova, branco vale 0 — e como errar não desconta, chutar nunca é pior que deixar em branco." : "Na prova, branco vale 0: não soma nem desconta.")
    : res.correta ? `Você marcou ${marcou}. Na prova: +1 ponto.`
    : semDesconto ? `Você marcou ${marcou}. Na prova: 0 ponto (errar não desconta nesta banca).`
    : `Você marcou ${marcou}. Na prova: −1 ponto (anula um acerto).`) + xpTxt;

  /* O acerto/erro aparece na hora; só a explicação espera, porque
     comentario/cognitivo vêm de um arquivo carregado sob demanda. */
  const alvo = $("#qr-" + qid);
  const resultadoHtml = `<div class="resultado veredito ${cls}" role="status"><strong>${titulo}</strong>
      <span>${efeito} <span class="veredito-tempo">Seu tempo: ${tSeg} s (ideal: ${q.tempoIdealSeg} s).</span></span></div>`
    + notaCalibracaoHtml(ui.confianca, branco, res.correta)
    + (precisaExplicar({ ...res, branco, confianca: ui.confianca }) ? microHtml(q,true) : "")
    + (!diagnostico && APP_STATE.srs[qid] ? `<p class="hint">${textoProximaRevisao(qid, res.correta && ui.confianca !== 1)}</p>` : "")
    + (ui.origemReteste ? `<section class="reteste-contexto"><h3>Compare as duas questões</h3><p>${branco
      ? "Você deixou o novo item em branco. Confira abaixo o que decide o gabarito."
      : res.correta ? "Você acertou a primeira tentativa em outro item do mesmo padrão."
      : "O segundo item também trouxe dificuldade. Compare seu raciocínio com a explicação abaixo."}</p>
      <dl class="reteste-pistas">${[ui.origemReteste, q].map(item =>
        `<div><dt>${escapeHtml(item.id)} · ponto de atenção</dt><dd>${escapeHtml(item.palavraChave)}</dd></div>`
      ).join("")}</dl></section>` : "")
    + compararLembrancaHtml(qid); /* por último: junto da resolução e depois do formulário obrigatório */

  /* O veredito entra e recebe o foco ANTES de esperar a explicação: em rede
     lenta o aluno via o texto parado, sem retorno, e o foco do teclado
     caía no <body> porque o botão Confirmar acabou de sumir. A explicação
     preenche depois só o espaço dela, sem recriar o veredito. */
  alvo.innerHTML = resultadoHtml + `<div class="q-comentario-slot" id="qcm-${qid}">${q.comentario ? "" : '<div class="comentario-carregando">Carregando a explicação…</div>'}</div>`;
  const veredito = alvo.querySelector(".veredito");
  if (veredito) veredito.setAttribute("tabindex", "-1");
  /* Com o item fixo, o resultado nasce abaixo do texto: leva o aluno até ele. */
  if (cardQ && cardQ.classList.contains("q-fixo")) {
    const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
    alvo.scrollIntoView({ behavior: reduz ? "auto" : "smooth", block: "start" });
  }
  if (veredito) veredito.focus({ preventScroll: true });
  const slot = $("#qcm-" + qid);

  /* Antes da espera pela explicação: mesmo sem ela (rede lenta ou falha),
     o aluno precisa do botão para seguir no simulado. insertAdjacentHTML,
     não innerHTML +=, que recriaria o veredito e tiraria o foco dele. */
  if (ui.modo === "simulado" && SIM) {
    const tentativa = { qid, resposta, correta: res.correta, branco, tempoMs, confianca: ui.confianca, data: Date.now() };
    SIM.respostas.push(tentativa);
    if (diagnostico && !gravarEstudo("diagnosticos", qid, tentativa))
      alvo.insertAdjacentHTML("beforeend", '<p role="alert">Não foi possível salvar o pré-teste neste navegador.</p>');
    atualizarFoco();
    alvo.insertAdjacentHTML("beforeend", `<div style="margin-top:14px">
      <button class="btn" onclick="proximaSimulado()">${SIM.idx + 1 >= SIM.questoes.length ? "Ver resultado →" : "Próxima questão →"}</button></div>`);
  }

  let falhouDetalhe = false;
  if (!q.comentario) {
    try { await carregarDetalhes(q.disciplina); }
    catch { falhouDetalhe = true; }
    if (!q.comentario) falhouDetalhe = true; /* arquivo carregou sem o item: aviso em vez de TypeError */
  }

  if (falhouDetalhe) {
    slot.innerHTML =
      `<div class="resultado bad">Não foi possível carregar a explicação desta questão. Verifique sua conexão e recarregue a página.</div>`;
  } else {
    const c = q.comentario;
    /* Andaime adaptativo (elo-engine.js, configAndaime): a densidade do
       comentário acompanha o rating Elo do tema já com esta resposta.
       Iniciante que errou, deixou em branco ou chutou vê também "Como não
       cair nessa de novo" aberto; nos demais casos vale o layout de sempre;
       avançado que acertou com certeza vê só o fundamento e a pegadinha,
       com a análise completa a um clique. */
    const andaime = typeof configAndaime === "function" && typeof eloDoAluno === "function"
      ? configAndaime(eloDoTema(eloDoAluno(), q), { correta: res.correta, branco, confianca: ui.confianca })
      : { nivel: "intermediario", abrirEstrategias: false, compacto: false };
    const nivel = andaime.nivel;
    /* Ordem do Atlas: por quê (com o fundamento citado) e a pegadinha à
       vista; o resto recolhido em "Mais sobre este item". Antes eram seis
       blocos com o mesmo peso, e o essencial se perdia entre eles. */
    const mais = [
      c.macete ? `<div class="bloco"><b>Macete</b>${escapeHtml(c.macete)}</div>` : "",
      c.comoBancaPensa ? `<div class="bloco"><b>Como a banca pensa</b>${escapeHtml(c.comoBancaPensa)}</div>` : "",
      c.jurisprudencia ? `<div class="bloco"><b>Jurisprudência</b>${escapeHtml(c.jurisprudencia)}</div>` : "",
      padraoDetectadoHtml(dna),
    ].join("");
    const completo = `
      <div class="comentario">
        ${vigenciaBlocoHtml(q)}
        <section class="bloco por-que"><b>Por quê</b><p>${escapeHtml(c.resolucao)}</p>
          ${fundamentoUtil(c) ? `<blockquote class="q-fund">${escapeHtml(c.fundamento)}<span class="src">Fundamento</span></blockquote>` : ""}
        </section>
        ${c.erroComum ? `<section class="bloco pegadinha"><b>A pegadinha</b><p>${escapeHtml(c.erroComum)}</p></section>` : ""}
        ${mais.trim() ? `<details class="mais-item"><summary>Mais sobre este item</summary><div class="mais-corpo">${mais}</div></details>` : ""}
      </div>
      ${estrategiasDaQuestaoHtml(q, andaime.abrirEstrategias)}`;
    slot.innerHTML = (andaime.compacto ? `
      <div class="comentario andaime-compacto" data-andaime="avancado">
        <div class="andaime-cab"><span class="andaime-selo">Domínio confirmado · Modo compacto</span><span class="hint">Acerto com certeza em tema forte</span></div>
        ${fundamentoUtil(c)
          ? `<blockquote class="q-fund">${escapeHtml(c.fundamento)}<span class="src">Fundamento</span></blockquote>`
          : `<section class="bloco por-que"><b>Por quê</b><p>${escapeHtml(c.resolucao)}</p></section>`}
        <div class="andaime-rodape">
          ${dna ? `<span class="tag warn" title="Padrão da banca neste item">Pegadinha: ${escapeHtml(dna.nome)}</span>` : ""}
          <button type="button" class="btn ghost small" onclick="expandirAnaliseCompleta('${qid}', this)">Expandir análise completa</button>
        </div>
      </div>
      <div class="andaime-completo" id="qcm-full-${qid}" hidden>${completo}</div>`
      : `<div data-andaime="${nivel}">${completo}</div>`) + feedbackHtml(q);
  }
  if (ui.modo === "banco" && !branco && !res.correta) {
    const par = sugerirReteste(qid);
    const revisao = textoProximaRevisao(qid, false);
    if (par) slot.insertAdjacentHTML("beforeend", conviteRetesteHtml(par, "banco"));
    else if (revisao) slot.insertAdjacentHTML("beforeend", `<p class="reteste-contexto">Sem outro item disponível para este reteste.
      ${revisao}</p>`);
  }
  if (typeof ui.onRespondido === "function") {
    ui.onRespondido({ qid, resposta, correta: res.correta, branco, tempoMs, confianca: ui.confianca });
  }
}

function expandirAnaliseCompleta(qid, btn) {
  const alvo = $("#qcm-full-" + qid);
  if (!alvo) return;
  alvo.hidden = false;
  btn?.closest(".andaime-compacto")?.remove();
  alvo.querySelector(".comentario")?.setAttribute("tabindex", "-1");
  alvo.querySelector(".comentario")?.focus({ preventScroll: false });
}

/* ================================================================
   SIMULADO ADAPTATIVO (Módulo 7)
   ================================================================ */
function renderSimulado() {
  if (SIM && !SIM.finalizado) {
    if (SIM.saiu) {
      const fora = Date.now() - SIM.saiu;
      SIM.inicio += fora;
      SIM.bloco += fora;
      SIM.saiu = null;
    }
    if (SIM.idx >= SIM.questoes.length) return finalizarSimulado();
    return renderQuestaoSimulado();
  }
  const modoAnterior = $("#sim-modo")?.value, nAnterior = $("#sim-n")?.value;
  const devidas = questoesDevidas().length;
  MAIN().innerHTML = topbar("Simulado Adaptativo",
    "Seleção inteligente: prioriza seus pontos fracos, revisões devidas e a dificuldade certa para o seu nível") +
  `<div class="card sim-setup">
    <h3>⚙ Montar simulado</h3>
    <div class="opts">
      <label class="f">Número de questões<select id="sim-n">
        <option value="5">5 (rápido)</option><option value="10" selected>10</option>
        <option value="20">20</option><option value="40">40</option><option value="60">60</option><option value="120">120 (prova completa)</option>
      </select></label>
      ${formatoToggleHtml(simFiltros, {}, "setFormatoSim", formatoPadraoSimulado())}
      ${mselHtml(simFiltros, "concurso", "sim:concurso", "Concurso", CONCURSOS.map(c => ({ v: c.id, t: c.id })), "toggleFiltroSimMulti")}
      ${mselHtml(simFiltros, "disciplina", "sim:disciplina", "Disciplina", listaDisciplinas().map(d => ({ v: d, t: d })), "toggleFiltroSimMulti")}
      <label class="f">Modo<select id="sim-modo" onchange="dicaSimulado()">
        <option value="adaptativo" selected>Adaptativo (recomendado)</option>
        <option value="intercalado">Intercalado · 3 a 4 assuntos</option>
        <option value="revisao">Revisão espaçada (${devidas} devidas)</option>
        <option value="erradas">Só questões que errei</option>
      </select></label>
    </div>
    <label id="sim-novatos-wrap" style="font-size:13px" hidden><input type="checkbox" id="sim-novatos" ${simEvitarNovatos ? "checked" : ""} onchange="simEvitarNovatos=this.checked;dicaSimulado()">
      Só assuntos que já treinei</label>
    <div class="hint" id="sim-dica" aria-live="polite"></div>
    <button class="btn" onclick="iniciarSimulado()">▶ Começar</button>
    <div class="aviso">${editalDoFoco()?.descontoPorErro === false
      ? `Nesta prova o erro não desconta e o branco vale zero: <b>marque sempre</b>, como faria na prova.`
      : `Correção estilo CEBRASPE: <b>cada erro anula um acerto</b>; em branco não pontua. Use o botão "Em branco" estrategicamente, como faria na prova.`}</div>
  </div>` + diagnosticoHtml();
  if (modoAnterior) $("#sim-modo").value = modoAnterior;
  if (nAnterior) $("#sim-n").value = nAnterior;
  dicaSimulado();
}
function dicaSimulado() {
  const modo = $("#sim-modo").value;
  const wrap = $("#sim-novatos-wrap");
  if (wrap) wrap.hidden = modo !== "intercalado";
  let extra = "";
  if (modo === "intercalado" && simEvitarNovatos) {
    const f = { concurso: simFiltros.concurso, disciplina: simFiltros.disciplina, formato: simFiltros.formato || formatoPadraoSimulado() };
    const zerados = assuntosNovatos(f).length;
    if (assuntosPraticados(f) < 3) extra = " Você ainda tem menos de 3 assuntos treinados: a sessão usa todos os assuntos. Se preferir, comece pelo Diagnóstico relâmpago.";
    else if (zerados) extra = ` Entram assuntos com 3 ou mais tentativas (ou 1, se o assunto tem itens de troca de conceitos). ${zerados} ${zerados === 1 ? "assunto ainda zerado fica" : "assuntos ainda zerados ficam"} de fora: comece por ${zerados === 1 ? "ele" : "eles"} no Diagnóstico relâmpago ou num bloco curto do Adaptativo.`;
  }
  $("#sim-dica").textContent = {
    adaptativo: "Prioriza pontos fracos e revisões. Deixe os filtros em branco para incluir toda a trilha.",
    intercalado: "Alterne entre 3 e 4 assuntos prioritários. O tema só aparece após a resposta. A sessão pode ser menor se faltarem itens.",
    erradas: "Refaça questões que você errou na última tentativa.",
    revisao: "Traz as revisões vencidas da sua trilha, com mais vagas para erros e questões em branco. Os filtros de concurso, disciplina e formato não valem neste modo.",
  }[modo] + extra;
}
/* Filtros do Simulado (concurso/disciplina) — persistem entre renders,
   mesmo padrão de bancoFiltros; sem isto, marcar uma caixa no dropdown
   fecharia o próprio dropdown a cada re-render. */
let simFiltros = {};
/* Escolha da caixa "Só assuntos que já treinei" do Intercalado: sobrevive
   aos re-renders da tela (trocar filtro ou formato redesenha tudo). */
let simEvitarNovatos = true;
function toggleFiltroSimMulti(campo, valor) {
  const atual = simFiltros[campo];
  const lista = Array.isArray(atual) ? atual : (valorFiltroAtivo(atual) ? [atual] : []);
  const i = lista.indexOf(valor);
  simFiltros = { ...simFiltros, [campo]: i >= 0 ? lista.filter(v => v !== valor) : [...lista, valor] };
  renderSimulado();
}
async function iniciarSimulado() {
  const n = +$("#sim-n").value;
  const modo = $("#sim-modo").value;
  /* simFiltros[campo] já vem como array (ou undefined) de toggleFiltroSimMulti;
     combina() trata array vazio/undefined como "sem restrição", então não
     há necessidade de normalizar para null aqui — []/undefined têm o
     mesmo efeito. */
  const filtros = { concurso: simFiltros.concurso, disciplina: simFiltros.disciplina, formato: simFiltros.formato || formatoPadraoSimulado() };
  let questoes;
  if (modo === "intercalado") {
    questoes = montarIntercalado(n, filtros, { evitarNovatos: simEvitarNovatos });
    if (!questoes.length) return mostrarAlerta("Amplie os filtros para incluir ao menos 5 questões de 3 assuntos diferentes.");
  } else if (modo === "revisao") {
    questoes = filaRevisao(n);
    if (!questoes.length) { await mostrarAlerta("Nenhuma revisão devida no momento. Bom sinal! Use o modo adaptativo."); return; }
  } else if (modo === "erradas") {
    questoes = montarSimulado(n, { ...filtros, somenteErradas: true });
    if (!questoes.length) { await mostrarAlerta("Você ainda não tem questões erradas registradas com esses filtros."); return; }
  } else {
    questoes = montarSimulado(n, filtros);
    if (!questoes.length) { await mostrarAlerta("Nenhuma questão encontrada com esses filtros."); return; }
  }
  SIM = { modo, questoes, idx: 0, respostas: [], inicio: Date.now(), finalizado: false };
  renderQuestaoSimulado();
}
function renderQuestaoSimulado() {
  const q = SIM.questoes[SIM.idx];
  const pct = (SIM.idx / SIM.questoes.length) * 100;
  const titulo = SIM.titulo || (SIM.modo === "diagnostico" ? "Diagnóstico relâmpago" : SIM.modo === "intercalado" ? "Sessão intercalada" : "Simulado Adaptativo");
  MAIN().innerHTML = topbar(titulo,
    `Questão ${SIM.idx + 1} de ${SIM.questoes.length}`,
    `<button class="btn ghost small" onclick="abandonarSimulado()">✕ Encerrar</button>`) +
  `<div class="sim-progress"><i style="width:${pct}%"></i></div>` +
  focoHtml() + questaoCardHtml(q, { modo: "simulado", ocultarTema: ["intercalado","diagnostico"].includes(SIM.modo) });
  atualizarFoco();
  iniciarTimersVisiveis();
}
function proximaSimulado() {
  if (pendenciaEstudo()) return;
  SIM.idx++;
  if (SIM.idx >= SIM.questoes.length) { finalizarSimulado(); return; }
  renderQuestaoSimulado();
  window.scrollTo(0, 0);
}
function abandonarSimulado() {
  if (pendenciaEstudo()) return;
  if (SIM && SIM.respostas.length) { finalizarSimulado(); }
  else { SIM = null; renderSimulado(); }
}
function finalizarSimulado() {
  SIM.finalizado = true;
  if (SIM.modo === "diagnostico") return resultadoDiagnostico(SIM);
  const r = SIM.respostas;
  const acertos = r.filter(x => x.correta && !x.branco).length;
  const erros = r.filter(x => !x.correta && !x.branco).length;
  const brancos = r.filter(x => x.branco).length;
  const liquida = acertos - erros;
  const tempoTotal = Math.round((Date.now() - SIM.inicio) / 1000);
  const taxa = (acertos + erros) ? acertos / (acertos + erros) : 0;
  registrarSessao({ data: Date.now(), n: r.length, acertos, erros, brancos, liquida, tempoTotal,
    formato: formatoDaSessao(SIM.questoes.filter(q => r.some(x => x.qid === q.id))) });

  /* desempenho por disciplina nesta sessão */
  const porDisc = {};
  for (const resp of r) {
    const q = QUESTOES.find(x => x.id === resp.qid);
    if (!porDisc[q.disciplina]) porDisc[q.disciplina] = { a: 0, e: 0 };
    if (!resp.branco) (resp.correta ? porDisc[q.disciplina].a++ : porDisc[q.disciplina].e++);
  }
  const discData = Object.entries(porDisc).map(([d, v]) => ({
    label: d, value: (v.a + v.e) ? Math.round(100 * v.a / (v.a + v.e)) : 0,
    display: `${v.a}✔ ${v.e}✖`, color: (v.a + v.e) && v.a / (v.a + v.e) >= .7 ? "#10b981" : "#ef4444",
  }));

  /* Sem desconto por erro (PM-BA, PC-PE), a nota é o número de acertos,
     como no resultado do Modo Prova. */
  const semDescontoSim = editalDoFoco()?.descontoPorErro === false;
  MAIN().innerHTML = topbar("Resultado do Simulado", semDescontoSim ? "Correção da sua trilha: erro não desconta" : "Correção estilo CEBRASPE (1 líquida)") +
  `<div class="grid cols-4" style="margin-bottom:16px">
    <div class="card stat"><span class="num ok">${acertos}</span><span class="lbl">acertos</span></div>
    <div class="card stat"><span class="num bad">${erros}</span><span class="lbl">${semDescontoSim ? "erros (não descontam)" : "erros"}</span></div>
    <div class="card stat"><span class="num">${brancos}</span><span class="lbl">${semDescontoSim ? "em branco (valem zero)" : "em branco"}</span></div>
    ${semDescontoSim
      ? `<div class="card stat"><span class="num">${acertos}/${acertos + erros + brancos}</span><span class="lbl">nota (acertos)</span></div>`
      : `<div class="card stat"><span class="num ${liquida > 0 ? "ok" : "bad"}">${liquida > 0 ? "+" : ""}${liquida}</span><span class="lbl">pontuação líquida</span></div>`}
  </div>
  <div class="grid cols-2">
    <div class="card">
      <h3>Desempenho da sessão</h3>
      <div style="display:flex;justify-content:center">${chartGauge(taxa * 100, { sub: "% de acerto" })}</div>
      <div style="text-align:center;color:var(--muted);font-size:13px">tempo total: ${Math.floor(tempoTotal / 60)}min ${tempoTotal % 60}s · média ${Math.round(tempoTotal / Math.max(r.length, 1))}s/questão</div>
    </div>
    <div class="card"><h3>Por disciplina</h3><div class="chart-scroll">${discData.length ? chartHBar(discData, { max: 100 }) : "<div class='empty'>—</div>"}</div></div>
  </div>
  <div style="margin-top:18px;display:flex;gap:10px;flex-wrap:wrap">
    <button class="btn" onclick="SIM=null;renderSimulado()">▶ Novo simulado</button>
    <button class="btn ghost" onclick="SIM=null;navigate('perfil')">Ver meu perfil →</button>
  </div>`;
  SIM = null;
}

/* ================================================================
   MODO PROVA — simulado em condições reais de prova (ENEM Digital)
   Cronômetro global · navegação livre · sem gabarito até o fim ·
   correção em lote · relatório de tempo e gestão do branco.
   ================================================================ */
let provaTimerInterval = null;

/* "oficial" segue a estrutura do edital; "livre" é o modo antigo, com
   quantidade e disciplinas à escolha. */
let pvModelo = "oficial";
function setProvaModelo(m) { pvModelo = m; renderProva(); }

/* Prévia da prova oficial: mostra ANTES de começar quantos itens cada
   disciplina vale e em que ordem vão cair, que é a informação que o
   modo livre nunca deu. */
function provaOficialHtml(p) {
  const nomeBloco = { p1: "Conhecimentos básicos", p2: "Conhecimentos específicos" };
  const blocos = p.estrutura.map(b => `
    <div class="pv-bloco">
      <div class="pv-bloco-tit">${nomeBloco[b.bloco] || b.bloco.toUpperCase()}
        <span class="hint">${b.disciplinas.reduce((s, d) => s + d.obtidos, 0)} de ${b.itensPrevistos} itens</span></div>
      <ol class="pv-discs">
        ${b.disciplinas.map(d => `<li${d.obtidos < d.previstos ? ' class="falta"' : ""}>
          <span>${escapeHtml(d.disciplina)}</span>
          <b>${d.obtidos}${d.obtidos < d.previstos ? ` <span class="hint">de ${d.previstos}</span>` : ""}</b>
        </li>`).join("")}
      </ol>
    </div>`).join("");

  const falta = p.faltantes.length
    ? `<div class="aviso" style="border-left-color:var(--warn)">
         O banco ainda não tem itens suficientes em
         ${escapeHtml(p.faltantes.map(f => f.disciplina).join(", "))}.
         A prova sai com ${p.questoes.length} itens em vez de ${p.itensPrevistos} — o
         restante da estrutura é respeitado.
       </div>`
    : "";

  return `
    <div class="pv-oficial">
      <div class="pv-resumo">
        <div><b>${p.questoes.length}</b><span>itens</span></div>
        <div><b>${Math.round(p.duracaoSeg / 60)}</b><span>minutos</span></div>
        <div><b>${p.estrutura.reduce((s, b) => s + b.disciplinas.length, 0)}</b><span>disciplinas</span></div>
      </div>
      ${blocos}
      ${falta}
      <div style="font-size:12px;color:var(--muted)">
        As disciplinas caem em blocos seguidos, na ordem do edital — como na prova real.
        Quais itens de cada disciplina aparecem é sorteio.
        ${p.reservaDiscursivaMin ? `O edital dá ${Math.round((p.duracaoSeg / 60) + p.reservaDiscursivaMin)} min para objetiva e discursiva juntas; aqui reservamos ${p.reservaDiscursivaMin} min para a discursiva.` : ""}
      </div>
    </div>`;
}

/* Caderno diagnóstico (EDITAIS.<id>.cadernoDiagnostico): o que é, quanto
   tempo dura e, se o aluno já fez, a nota da primeira vez. */
function cadernoSetupHtml(cad) {
  const ant = tentativaAnteriorCaderno(cad);
  const outroCargo = cad.cargoAluno && cad.cargoAluno !== cad.cargoDaProva;
  return `
    <div class="pv-oficial">
      <div class="pv-resumo">
        <div><b>${cad.questoes.length}</b><span>questões</span></div>
        <div><b>${Math.round(cad.duracaoSeg / 60)}</b><span>minutos</span></div>
        <div><b>A–E</b><span>sem desconto</span></div>
      </div>
      <div style="font-size:13px;color:var(--muted);line-height:1.5">
        As questões da prova real de ${escapeHtml(cad.cargoDaProva)}, na ordem do caderno, com o gabarito definitivo.
        As ${cad.nAnuladas} anuladas ficam de fora; no resultado elas voltam como ponto (valeram para todos em 2023),
        e a sua nota fica na escala de 60 para comparar com as notas daquele ano.
        Estas questões não aparecem no Banco nem no Simulado: faça de uma vez, como na prova, e deixe a discursiva para depois.
      </div>
      ${outroCargo ? `<div class="aviso" style="border-left-color:var(--warn)">Este é o caderno do ${escapeHtml(cad.cargoDaProva)}. A prova do ${escapeHtml(cad.cargoAluno)} troca Contabilidade por Arquivologia e tem 2 questões a menos de Raciocínio Lógico. Serve de diagnóstico para as disciplinas em comum; o resultado não compara com as notas de ${escapeHtml(cad.cargoDaProva)}.</div>` : ""}
      ${!ant && cad.vistasAntes ? `<div class="aviso" style="border-left-color:var(--warn)">Você já respondeu no Banco ${cad.vistasAntes} questão(ões) tiradas desta prova (antes de ela virar caderno). A nota pode sair um pouco acima do seu nível nessas partes.</div>` : ""}
      ${ant ? `<div class="aviso">Você fez este caderno em ${new Date(ant.data).toLocaleDateString("pt-BR")}: <b>${ant.nota} de ${cad.itensProva}</b> com as anuladas, <b>${ant.projecao}</b> espalhando seus acertos pelas 60. Refazer mede memória, não nível; a nota que vale é a da primeira vez.</div>` : ""}
    </div>`;
}
/* Resultado do caderno contra as notas de 2023. ESTIMATIVA de referência:
   uma prova só, com 250 vagas de Agente (em 2026 são 1.200). A faixa usa
   o menor entre a nota com anuladas e a projeção, e a frase cita esse
   número. Escrivão não é comparado com notas de Agente. Refação mostra a
   nota da 1ª vez ao lado (crítico, 07/12/2026). */
function cadernoResultadoHtml(cad, n, detalheCad, primeira) {
  const r = cad.referencia;
  const outroCargo = cad.cargoAluno && cad.cargoAluno !== cad.cargoDaProva;
  const pelo = n.base === n.nota ? `Com ${n.nota} (nota com as anuladas)` : `Pela projeção de ${n.projecao} (seus acertos espalhados pelas 60)`;
  const leitura = {
    "abaixo-piso": `${pelo}, abaixo do mínimo de ${cad.piso} do edital. É o retrato de hoje, a ${diasAteProvaTexto()} da prova: use a lista abaixo para decidir por onde começar.`,
    "piso-corte": `${pelo}, acima do mínimo de ${cad.piso}, mas em 2023 quem teve a discursiva corrigida (ampla concorrência) fez pelo menos ${r.corteRedacao}.`,
    "corte-mediana": `${pelo}, na faixa de quem teve a discursiva corrigida em 2023 (de ${r.corteRedacao} em diante), abaixo da mediana de ${r.mediana}.`,
    "mediana-acima": `${pelo}, na mediana de 2023 (${r.mediana}) ou acima, numa prova só. Agora a prioridade é a discursiva: vale 30 dos 90 pontos e elimina abaixo de 15.`,
  }[n.faixa];
  /* Onde os pontos foram perdidos, por disciplina (amostra de 3 a 11
     questões cada: serve para ordenar, não para medir nível). */
  const porDisc = {};
  for (const d of detalheCad) {
    const k = d.q.disciplina;
    porDisc[k] ||= { n: 0, a: 0 };
    porDisc[k].n++;
    if (!d.branco && d.correta) porDisc[k].a++;
  }
  const rot = editalDoFoco()?.rotulos || {};
  const perdas = Object.entries(porDisc).map(([k, v]) => ({ k, ...v, p: v.n - v.a }))
    .sort((x, y) => y.p - x.p || y.n - x.n);
  return `
    <div class="card" style="margin-bottom:16px">
      <h3>◈ ${primeira ? "Refação" : "Diagnóstico"}: ${escapeHtml(cad.titulo)}</h3>
      ${primeira ? `<div class="aviso" style="border-left-color:var(--warn)">Refação: mede memória, não nível. A nota do diagnóstico é a da 1ª vez (${new Date(primeira.data).toLocaleDateString("pt-BR")}): <b>${primeira.nota}</b> com as anuladas, <b>${primeira.projecao}</b> pela projeção.</div>` : ""}
      <div class="grid cols-3" style="margin:8px 0 12px">
        <div class="card stat"><span class="num">${n.nota}/${cad.itensProva}</span><span class="lbl">nota com as anuladas (${n.acertos} acertos + ${cad.nAnuladas} anuladas)</span></div>
        <div class="card stat"><span class="num">${n.p1}/${cad.p1Ate}</span><span class="lbl">P1 · Noções de Direito${outroCargo ? "" : ` (mediana 2023: ${r.medianaP1})`}</span></div>
        <div class="card stat"><span class="num">${n.p2}/${cad.itensProva - cad.p1Ate}</span><span class="lbl">P2 · Específicos${outroCargo ? "" : ` (mediana 2023: ${r.medianaP2})`}</span></div>
      </div>
      <div class="radar-linha">Projeção: seus acertos espalhados pelas 60 questões, sem as anuladas<span class="pct">${n.projecao}</span></div>
      <div class="radar-linha">Mínimo do edital<span class="pct">${cad.piso}</span></div>
      ${outroCargo
        ? `<div class="aviso" style="margin-top:12px">Este é o caderno do ${escapeHtml(cad.cargoDaProva)}: a nota não se compara com as do ${escapeHtml(cad.cargoAluno)}. Use a lista abaixo para ver as disciplinas em comum.</div>`
        : `<div class="radar-linha">Último com discursiva corrigida em 2023 (em 2026, com mais vagas, deve ser outro)<span class="pct">${r.corteRedacao}</span></div>
      <div class="radar-linha">Mediana desse grupo em 2023 (meta ESTIMATIVA do app)<span class="pct">${r.mediana}</span></div>
      <div class="aviso" style="margin-top:12px">${leitura}</div>`}
      <h4 style="margin:14px 0 6px">Onde você perdeu pontos</h4>
      ${perdas.map(x => `<div class="radar-linha">${escapeHtml(rot[x.k] || x.k)}<span class="pct">${x.a} de ${x.n}${x.p ? ` · −${x.p}` : ""}</span></div>`).join("")}
      <div style="font-size:12px;color:var(--muted);margin-top:6px">Cada disciplina tem de 3 a 11 questões aqui: a lista serve para decidir por onde começar, não mede o seu nível na disciplina. Por enquanto, este resultado ainda não entra nas estatísticas nem no plano dirigido; o gabarito comentado está logo abaixo.</div>
      <div style="font-size:12px;color:var(--muted);margin-top:8px">Referência, não previsão. Uma prova só tem margem de cerca de 3 questões para mais ou para menos (ESTIMATIVA, conta binomial), então 42 e 44 não se distinguem; e em 2023 havia 250 vagas de Agente (em 2026 são 1.200). Fonte: ${escapeHtml(r.fonte)}.</div>
    </div>`;
}
function diasAteProvaTexto() {
  const ed = editalDoFoco();
  if (!ed || !ed.dataProva) return "algumas semanas";
  const dias = Math.ceil((new Date(ed.dataProva + "T12:00:00") - Date.now()) / 86400000);
  return dias > 1 ? `${dias} dias` : "poucos dias";
}

function renderProva() {
  if (PROVA && !PROVA.finalizada) { renderProvaRunner(); return; }
  const discs = listaDisciplinas();
  const cad = cadernoDoFoco();
  if (pvModelo === "caderno" && !cad) pvModelo = "oficial"; /* trocou para trilha sem caderno */
  const oficial = pvModelo === "oficial" ? montarProvaOficial() : null;

  MAIN().innerHTML = topbar("Modo Prova",
    "Simulado em condições reais: cronômetro correndo, navegação livre e correção só no final — como na prova de verdade.") +
  `<div class="card sim-setup">
    <h3>◈ Configurar prova</h3>
    <div class="pv-modelo" role="radiogroup" aria-label="Modelo de prova">
      <button class="pv-modelo-op ${pvModelo === "oficial" ? "ativo" : ""}" role="radio"
        aria-checked="${pvModelo === "oficial"}" onclick="setProvaModelo('oficial')">
        <b>Prova oficial</b><span>Estrutura do edital: blocos por disciplina, na quantidade que cada uma vale</span>
      </button>
      <button class="pv-modelo-op ${pvModelo === "livre" ? "ativo" : ""}" role="radio"
        aria-checked="${pvModelo === "livre"}" onclick="setProvaModelo('livre')">
        <b>Livre</b><span>Você escolhe quantas questões e de quais disciplinas</span>
      </button>
      ${cad ? `<button class="pv-modelo-op ${pvModelo === "caderno" ? "ativo" : ""}" role="radio"
        aria-checked="${pvModelo === "caderno"}" onclick="setProvaModelo('caderno')">
        <b>${escapeHtml(cad.titulo)}</b><span>A prova real, inteira e na ordem: diagnóstico do seu nível hoje</span>
      </button>` : ""}
    </div>
    ${pvModelo === "caderno" && cad ? cadernoSetupHtml(cad) : ""}
    ${pvModelo === "oficial" && !oficial
      ? `<div class="aviso" style="border-left-color:var(--warn)">Escolha uma trilha no Dashboard para montar a prova oficial. Sem trilha, só o modo livre funciona.</div>`
      : ""}
    ${oficial && editalDoFoco()?.formatoProva === "ME" ? `<div class="aviso" style="border-left-color:var(--warn)">A prova real desta trilha é de múltipla escolha A–E, e o caderno sai em A–E. O banco ainda tem pouca questão A–E da própria banca: parte das questões vem de outras bancas ou foi adaptada de itens Certo/Errado, e as disciplinas sem questão A–E ficam de fora (veja abaixo).</div>` : ""}
    ${oficial ? provaOficialHtml(oficial) : ""}
    ${pvModelo === "livre" ? `
    <div class="opts">
      <label class="f">Número de questões<select id="pv-n">
        <option value="10">10 questões</option>
        <option value="20" selected>20 questões</option>
        <option value="30">30 questões</option>
        <option value="50">50 questões</option>
        ${(() => { /* "prova completa" = itens da trilha (60 na PC-PE, 120 na PC-AL) */
          const ed = editalDoFoco(), t = ed ? Object.values(ed.itensPorDisciplina || {}).reduce((s, n) => s + n, 0) : 0;
          return `<option value="${t || 120}">${t || 120} (prova completa)</option>`; })()}
      </select></label>
      <label class="f">Tempo de prova<select id="pv-tempo">
        <option value="auto" selected>Automático (≈2,5 min/questão)</option>
        <option value="30">30 minutos</option>
        <option value="60">1 hora</option>
        <option value="120">2 horas</option>
        <option value="180">3 horas</option>
        <option value="240">4 horas</option>
      </select></label>
      ${formatoToggleHtml(pvFiltros, {}, "setFormatoProva", formatoPadraoSimulado())}
      ${mselHtml(pvFiltros, "disciplina", "pv:disciplina", "Disciplina", discs.map(d => ({ v: d, t: d })), "toggleFiltroProvaMulti")}
    </div>
    <div style="font-size:12px;color:var(--muted);margin-top:2px">Sem marcar disciplina, a prova sai com mistura balanceada entre todas.</div>
    ` : ""}
    <button class="btn" onclick="iniciarProva()" ${pvModelo === "oficial" && !oficial ? "disabled" : ""}>◈ Iniciar prova${pvModelo === "oficial" && oficial ? ` — ${oficial.questoes.length} itens` : pvModelo === "caderno" && cad ? ` — ${cad.questoes.length} questões, ${Math.round(cad.duracaoSeg / 60)} min` : ""}</button>
    <div class="aviso">
      <b>Regras da prova:</b> o cronômetro não para; você navega livremente e pode marcar questões para revisar;
      <b>não há gabarito nem comentário até você finalizar</b>. ${editalDoFoco()?.descontoPorErro === false
        ? "Correção da sua trilha: erro não desconta e branco vale zero, então marque todas."
        : "Correção estilo CEBRASPE (cada erro anula um acerto; em branco não pontua)."} Ao esgotar o tempo, a prova é entregue automaticamente.
    </div>
  </div>`;
}
/* Filtro de disciplina do Modo Prova — persiste entre renders, mesmo
   padrão de bancoFiltros/simFiltros. */
let pvFiltros = {};
function toggleFiltroProvaMulti(campo, valor) {
  const atual = pvFiltros[campo];
  const lista = Array.isArray(atual) ? atual : (valorFiltroAtivo(atual) ? [atual] : []);
  const i = lista.indexOf(valor);
  pvFiltros = { ...pvFiltros, [campo]: i >= 0 ? lista.filter(v => v !== valor) : [...lista, valor] };
  renderProva();
}

function montarProva(n, filtros) {
  /* O filtro é sempre respeitado — se houver menos questões que o
     solicitado dentro do filtro, a prova sai menor, nunca completada
     com questões fora do filtro escolhido. */
  const pool = embaralhar(filtrarQuestoes(filtros || {}));
  return semPares(pool, n);
}

async function iniciarProva() {
  let questoes, duracaoSeg, estrutura = null, caderno = null, primeiraCaderno = null;

  if (pvModelo === "caderno") {
    const cad = cadernoDoFoco();
    if (!cad) { await mostrarAlerta("O caderno diagnóstico só existe na trilha PC-PE."); return; }
    primeiraCaderno = tentativaAnteriorCaderno(cad);
    if (primeiraCaderno) {
      const ok = await mostrarConfirm("Você já fez este caderno. Uma segunda vez mede memória, não nível, e a nota do diagnóstico continua sendo a da primeira. Refazer mesmo assim?", "Caderno já feito");
      if (!ok) return;
    }
    questoes = cad.questoes;
    duracaoSeg = cad.duracaoSeg;
    caderno = cad.id;
  } else if (pvModelo === "oficial") {
    const p = montarProvaOficial();
    if (!p) { await mostrarAlerta("Escolha uma trilha no Dashboard para montar a prova oficial."); return; }
    if (!p.questoes.length) { await mostrarAlerta("Não há questões suficientes no banco para montar esta prova."); return; }
    if (p.faltantes.length) {
      const lista = p.faltantes.map(f => `${f.disciplina} (${f.disponiveis} de ${f.previstos})`).join("; ");
      const ok = await mostrarConfirm(
        `O banco ainda não cobre a estrutura inteira: ${lista}. A prova sai com ${p.questoes.length} itens em vez de ${p.itensPrevistos}, mantendo a ordem e a proporção do edital. Começar assim?`,
        "Banco incompleto para a prova oficial");
      if (!ok) return;
    }
    questoes = p.questoes;
    duracaoSeg = p.duracaoSeg;
    estrutura = p.estrutura;
  } else {
    const n = +$("#pv-n").value;
    const tempoSel = $("#pv-tempo").value;
    const filtros = { disciplina: pvFiltros.disciplina, formato: pvFiltros.formato || formatoPadraoSimulado() };
    questoes = montarProva(n, filtros);
    if (!questoes.length) { await mostrarAlerta("Nenhuma questão encontrada com esses filtros."); return; }
    if (questoes.length < n) {
      const ok = await mostrarConfirm(`Apenas ${questoes.length} questão(ões) encontradas com esses filtros, sem contar as repetidas (menos que as ${n} solicitadas). Iniciar a prova mesmo assim com ${questoes.length} questões?`, "Menos questões que o solicitado");
      if (!ok) return;
    }
    duracaoSeg = tempoSel === "auto" ? Math.round(questoes.length * 150) : +tempoSel * 60;
  }

  PROVA = {
    questoes, respostas: {}, marcadas: {}, tempoPorQ: {},
    idx: 0, inicio: Date.now(), fim: Date.now() + duracaoSeg * 1000,
    duracaoSeg, desde: Date.now(), finalizada: false,
    modelo: pvModelo, estrutura, caderno, primeiraCaderno,
  };
  renderProvaRunner();
  iniciarTimerProva();
}

function iniciarTimerProva() {
  pararTimerProva();
  provaTimerInterval = setInterval(() => {
    const restante = Math.round((PROVA.fim - Date.now()) / 1000);
    const el = $("#pv-timer");
    if (!el) return;
    if (restante <= 0) { atualizarTimerProva(0); finalizarProva(true); return; }
    atualizarTimerProva(restante);
  }, 1000);
}
function pararTimerProva() { if (provaTimerInterval) { clearInterval(provaTimerInterval); provaTimerInterval = null; } }
function atualizarTimerProva(restante) {
  const el = $("#pv-timer"); if (!el) return;
  const h = Math.floor(restante / 3600), m = Math.floor((restante % 3600) / 60), s = restante % 60;
  el.textContent = (h ? h + ":" : "") + String(m).padStart(h ? 2 : 1, "0") + ":" + String(s).padStart(2, "0");
  el.classList.toggle("urgent", restante <= 300); /* últimos 5 min */
}

function provaAcumularTempo() {
  if (!PROVA) return;
  const q = PROVA.questoes[PROVA.idx];
  PROVA.tempoPorQ[q.id] = (PROVA.tempoPorQ[q.id] || 0) + (Date.now() - PROVA.desde);
  PROVA.desde = Date.now();
}

function renderProvaRunner() {
  const q = PROVA.questoes[PROVA.idx];
  const n = PROVA.questoes.length;
  const respondidas = Object.keys(PROVA.respostas).filter(k => PROVA.respostas[k]).length;
  const restanteSeg = Math.max(0, Math.round((PROVA.fim - Date.now()) / 1000));

  /* paleta de navegação (estilo ENEM Digital) */
  const palette = PROVA.questoes.map((qq, i) => {
    const resp = PROVA.respostas[qq.id];
    const cls = ["q-pal"];
    if (i === PROVA.idx) cls.push("cur");
    if (resp) cls.push("done");
    if (PROVA.marcadas[qq.id]) cls.push("mark");
    /* Marca onde uma disciplina termina e outra começa, para a paleta
       refletir os blocos da prova em vez de virar um bloco só de números. */
    const inicioDeBloco = i > 0 && PROVA.questoes[i - 1].disciplina !== qq.disciplina;
    if (inicioDeBloco) cls.push("nova-disc");
    return `<button class="${cls.join(" ")}" onclick="provaIr(${i})" title="Questão ${i + 1} · ${qq.disciplina}${resp ? " · respondida" : ""}${PROVA.marcadas[qq.id] ? " · marcada" : ""}">${i + 1}</button>`;
  }).join("");

  /* Posição dentro do bloco da disciplina atual. Na prova real o
     candidato sabe que está no 3º de 10 itens de Português; sem isso ele
     perde a noção de ritmo que o formato em blocos deveria dar. */
  const mesmaDisc = PROVA.questoes.filter(x => x.disciplina === q.disciplina);
  const posNoBloco = PROVA.questoes.slice(0, PROVA.idx + 1).filter(x => x.disciplina === q.disciplina).length;

  const sel = PROVA.respostas[q.id] || null;
  const btn = (val, label, cls) =>
    `<button class="btn ${cls} ${sel === val ? "" : "ghost"}" style="${sel && sel !== val ? "opacity:.55" : ""}" onclick="provaResp('${q.id}','${val}')">${label}</button>`;

  MAIN().innerHTML = `
  <div class="prova-bar">
    <div class="pv-meta">
      <span class="tag accent">Questão ${PROVA.idx + 1} / ${n}</span>
      <span class="tag">${escapeHtml(q.disciplina)} · ${posNoBloco} de ${mesmaDisc.length}</span>
      <span class="tag">${respondidas} respondidas · ${n - respondidas} em aberto</span>
    </div>
    <div class="pv-timerwrap">
      <span class="pv-timerlbl">⏱ tempo restante</span>
      <span class="pv-timer" id="pv-timer">–</span>
    </div>
    <button class="btn small" onclick="finalizarProvaConfirm()">Finalizar prova</button>
  </div>
  <div class="sim-progress" style="margin-top:14px"><i style="width:${(respondidas / n) * 100}%"></i></div>

  <div class="prova-layout">
    <aside class="card q-palette-card">
      <div class="q-palette-legend">
        <span><i class="lg-done"></i>respondida</span>
        <span><i class="lg-mark"></i>marcada</span>
        <span><i class="lg-cur"></i>atual</span>
      </div>
      <div class="q-palette">${palette}</div>
    </aside>

    <div class="card q-card" style="margin:0">
      <div class="q-head">
        <span class="tag accent">${q.id}</span>
        <span class="tag">${escapeHtml(q.disciplina)}</span>
        <span class="tag">${escapeHtml(q.assunto)}</span>
        <span class="tag diff">${"●".repeat(q.dificuldade) + "○".repeat(3 - q.dificuldade)}</span>
        <button class="btn ghost small" style="margin-left:auto" onclick="provaMarcar('${q.id}')">
          ${PROVA.marcadas[q.id] ? "★ Marcada" : "☆ Marcar p/ revisar"}</button>
      </div>
      ${q.textoApoio ? textoBaseHtml(q) : ""}
      <div class="q-enunciado">${escapeHtml(q.enunciado)}</div>
      ${formatoDaQuestao(q) === "ME" ? `<div class="q-alts">
        ${q.alternativas.map((texto, i) => {
          const letra = String.fromCharCode(65 + i);
          return `<button class="q-alt ${sel === letra ? "escolhida" : ""}" onclick="provaResp('${q.id}','${letra}')">
            <span class="qa-letra">${letra}</span><span class="qa-texto">${escapeHtml(texto)}</span></button>`;
        }).join("")}
      </div>` : ""}
      <div class="q-actions ${formatoDaQuestao(q) === "ME" ? "so-branco" : ""}">
        ${formatoDaQuestao(q) === "CE" ? btn("C", "CERTO", "ok") + btn("E", "ERRADO", "bad") : ""}
        ${btn(tokenBranco(q), "Em branco", "")}
        ${sel ? '<span class="tag ok" style="margin-left:4px">resposta registrada</span>' : '<span class="tag" style="margin-left:4px">sem resposta</span>'}
      </div>
      <div class="prova-nav">
        <button class="btn ghost small" ${PROVA.idx === 0 ? "disabled" : ""} onclick="provaNav(-1)">← Anterior</button>
        <button class="btn ghost small" ${PROVA.idx >= n - 1 ? "disabled" : ""} onclick="provaNav(1)">Próxima →</button>
      </div>
    </div>
  </div>`;
  atualizarTimerProva(restanteSeg);
}

function provaResp(qid, val) {
  PROVA.respostas[qid] = val;
  renderProvaRunner(); /* re-render para atualizar seleção e paleta */
}
function provaMarcar(qid) {
  PROVA.marcadas[qid] = !PROVA.marcadas[qid];
  renderProvaRunner();
}
function provaIr(i) {
  provaAcumularTempo();
  PROVA.idx = i;
  renderProvaRunner();
  window.scrollTo(0, 0);
}
function provaNav(delta) { provaIr(Math.max(0, Math.min(PROVA.questoes.length - 1, PROVA.idx + delta))); }

async function finalizarProvaConfirm() {
  const n = PROVA.questoes.length;
  /* "B" só é branco em CERTO/ERRADO — em múltipla escolha é a alternativa
     B, e o branco é "-". A prova customizada aceita o formato ME, então a
     comparação crua subnotificava quem marcasse B: o diálogo dizia
     "respondeu 7" para quem tinha respondido 10. */
  const respondidas = PROVA.questoes.filter(q => {
    const r = PROVA.respostas[q.id];
    return r && !respostaEmBranco(q, r);
  }).length;
  const emAberto = n - Object.keys(PROVA.respostas).filter(k => PROVA.respostas[k]).length;
  const msg = emAberto > 0
    ? `Você ainda tem ${emAberto} questão(ões) sem nenhuma marcação (serão consideradas EM BRANCO). Finalizar mesmo assim?`
    : `Finalizar a prova? Você respondeu ${respondidas} questão(ões). A correção será exibida em seguida.`;
  const ok = await mostrarConfirm(msg, "Finalizar prova");
  if (ok) finalizarProva(false);
}

function finalizarProva(porTempo) {
  provaAcumularTempo();
  pararTimerProva();
  PROVA.finalizada = true;
  const tempoTotal = Math.min(PROVA.duracaoSeg, Math.round((Date.now() - PROVA.inicio) / 1000));

  /* correção em lote — registra cada resposta (alimenta stats/SRS/nuvem) */
  const detalhe = PROVA.questoes.map(q => {
    /* Sem resposta = branco, e o token de branco depende do formato: "B"
       em CERTO/ERRADO, "-" em múltipla escolha (onde "B" é alternativa). */
    const resp = PROVA.respostas[q.id] || tokenBranco(q);
    const tempoMs = PROVA.tempoPorQ[q.id] || 0;
    const res = registrarResposta(q.id, resp, tempoMs, null);
    return { q, resp, correta: res.correta, gabarito: res.gabarito, branco: respostaEmBranco(q, resp), tempoMs };
  });

  const acertos = detalhe.filter(d => !d.branco && d.correta).length;
  const erros = detalhe.filter(d => !d.branco && !d.correta).length;
  const brancos = detalhe.filter(d => d.branco).length;
  const liquida = acertos - erros;
  const taxa = (acertos + erros) ? acertos / (acertos + erros) : 0;
  registrarSessao({ data: Date.now(), n: detalhe.length, acertos, erros, brancos, liquida, tempoTotal,
    formato: formatoDaSessao(detalhe.map(d => d.q)) });

  renderProvaResultado({ detalhe, acertos, erros, brancos, liquida, taxa, tempoTotal, porTempo, caderno: PROVA.caderno, primeiraCaderno: PROVA.primeiraCaderno });
}

async function renderProvaResultado(r) {
  const { detalhe, acertos, erros, brancos, liquida, taxa, tempoTotal, porTempo } = r;
  const n = detalhe.length;
  /* Caderno diagnóstico: nota desta tentativa na escala da prova. Se for
     refação, a tela de configuração já avisou que vale a da 1ª vez. */
  const cad = r.caderno ? cadernoDoFoco() : null;
  const cadHtml = cad && cad.id === r.caderno ? cadernoResultadoHtml(cad, notaCaderno(cad, detalhe), detalhe, r.primeiraCaderno) : "";

  /* No Modo Prova o usuário responde tudo sem ver comentário, então os
     detalhes destas disciplinas provavelmente ainda não foram carregados —
     e o gabarito comentado logo abaixo depende deles. */
  try { await carregarDetalhes(detalhe.map(d => d.q.disciplina)); }
  catch { /* provaRevisaoHtml degrada sozinho quando o detalhe não veio */ }

  /* desempenho por disciplina */
  const porDisc = {};
  for (const d of detalhe) {
    if (!porDisc[d.q.disciplina]) porDisc[d.q.disciplina] = { a: 0, e: 0, b: 0 };
    if (d.branco) porDisc[d.q.disciplina].b++;
    else (d.correta ? porDisc[d.q.disciplina].a++ : porDisc[d.q.disciplina].e++);
  }
  const discData = Object.entries(porDisc).map(([disc, v]) => ({
    label: disc, value: (v.a + v.e) ? Math.round(100 * v.a / (v.a + v.e)) : 0,
    display: `${v.a}✔ ${v.e}✖ ${v.b}⊘`,
    color: (v.a + v.e) && v.a / (v.a + v.e) >= .7 ? "#10b981" : (v.a + v.e) === 0 ? "#94a3b8" : "#ef4444",
  })).sort((a, b) => b.value - a.value);

  /* análise de tempo: questões que "comeram" mais tempo que o ideal */
  const tempoIdealTotal = detalhe.reduce((s, d) => s + d.q.tempoIdealSeg, 0);
  const sinks = detalhe.filter(d => d.tempoMs / 1000 > d.q.tempoIdealSeg * 1.5)
    .sort((a, b) => b.tempoMs - a.tempoMs).slice(0, 5);
  const mmss = seg => `${Math.floor(seg / 60)}min ${Math.round(seg % 60)}s`;

  /* Trilha sem desconto por erro (PM-BA, PC-PE): a nota é o número de
     acertos e o branco vale zero. Mostrar "líquida" e elogiar o branco ali
     ensinaria a regra da CEBRASPE clássica numa prova em que ela custa
     ponto. Na PC-PE o caderno oficial sai em A–E (formatoProva), mas com
     pouca questão A–E da própria banca: a nota serve de treino, não se
     compara com o piso de 30/60. */
  const edProva = editalDoFoco();
  const semDesconto = edProva?.descontoPorErro === false;
  const chuteMedio = detalhe.filter(d => d.branco)
    .reduce((s, d) => s + (formatoDaQuestao(d.q) === "ME" ? 1 / (edProva?.alternativas || 5) : 0.5), 0);
  const provaEmCE = semDesconto && edProva?.formatoProva === "ME" && detalhe.some(d => formatoDaQuestao(d.q) === "CE");

  MAIN().innerHTML = topbar("Resultado da Prova",
    `${porTempo ? "⏱ Tempo esgotado — prova entregue automaticamente. " : ""}${semDesconto
      ? "Correção sem desconto: nota = acertos" : "Correção estilo CEBRASPE (1 líquida)"}`) +
  (provaEmCE ? `<div class="aviso" style="margin-bottom:12px">Este caderno saiu com itens Certo/Errado, porque o banco ainda tem pouca múltipla escolha da CEBRASPE. A nota é de treino: não compare com o piso de ${edProva.corte?.total?.acertos ?? ""}/${edProva.corte?.total?.itens ?? ""} da prova A–E.</div>` : "") +
  cadHtml +
  `<div class="grid cols-4" style="margin-bottom:16px">
    <div class="card stat"><span class="num ok">${acertos}</span><span class="lbl">acertos</span></div>
    <div class="card stat"><span class="num bad">${erros}</span><span class="lbl">${semDesconto ? "erros (não descontam)" : "erros (cada um anula 1 acerto)"}</span></div>
    <div class="card stat"><span class="num">${brancos}</span><span class="lbl">${semDesconto ? "em branco (valem zero)" : "em branco"}</span></div>
    ${semDesconto
      ? `<div class="card stat"><span class="num">${acertos}/${n}</span><span class="lbl">nota (acertos)</span></div>`
      : `<div class="card stat"><span class="num ${liquida > 0 ? "ok" : liquida < 0 ? "bad" : ""}">${liquida > 0 ? "+" : ""}${liquida}</span><span class="lbl">pontuação líquida</span></div>`}
  </div>

  <div class="grid cols-2">
    <div class="card">
      <h3>🎯 Aproveitamento</h3>
      <div style="display:flex;justify-content:center">${chartGauge(taxa * 100, { sub: "% de acerto" })}</div>
      <div style="text-align:center;color:var(--muted);font-size:13px;margin-top:4px">
        Você acertou <b>${acertos}</b> de <b>${acertos + erros}</b> questões respondidas${brancos ? ` (${brancos} em branco)` : ""}.
      </div>
    </div>
    <div class="card"><h3>📊 Desempenho por disciplina</h3><div class="chart-scroll">${discData.length ? chartHBar(discData, { max: 100 }) : "<div class='empty'>—</div>"}</div></div>
  </div>

  <div class="grid cols-2" style="margin-top:16px">
    <div class="card">
      <h3>⏱ Gestão do tempo</h3>
      <div class="radar-linha">Tempo usado<span class="pct">${mmss(tempoTotal)}</span></div>
      <div class="radar-linha">Tempo ideal estimado<span class="pct">${mmss(tempoIdealTotal)}</span></div>
      <div class="radar-linha">Média por questão<span class="pct">${Math.round(tempoTotal / Math.max(n, 1))}s</span></div>
      ${sinks.length ? `<div style="margin-top:10px;font-size:12.5px;color:var(--muted)">Questões que mais consumiram tempo:</div>
        ${sinks.map(d => `<div class="radar-linha" style="font-size:13px">${d.q.id} · ${escapeHtml(d.q.disciplina)}
          <span class="pct ${d.branco ? "" : d.correta ? "" : ""}" style="color:${d.correta && !d.branco ? "var(--ok)" : d.branco ? "var(--muted)" : "var(--bad)"}">${Math.round(d.tempoMs / 1000)}s ${d.branco ? "⊘" : d.correta ? "✔" : "✖"}</span></div>`).join("")}`
        : `<div style="margin-top:10px;font-size:13px;color:var(--ok)">✔ Bom controle: nenhuma questão passou muito do tempo ideal.</div>`}
    </div>
    ${semDesconto ? `<div class="card">
      <h3>🎲 Branco vale zero</h3>
      <p style="font-size:13.5px;color:var(--muted);margin-bottom:10px">Nesta prova errar não desconta. Nunca deixe em branco: no pior caso o chute vale o mesmo que o branco.</p>
      <div class="radar-linha">Questões em branco<span class="pct">${brancos}</span></div>
      <div class="radar-linha">Acertos que o chute daria, em média<span class="pct" style="color:var(--ok)">+${chuteMedio.toFixed(1)}</span></div>
      <div class="aviso" style="margin-top:12px">${brancos
        ? `Você deixou ${brancos} em branco. Chutando, a nota esperada subiria cerca de ${chuteMedio.toFixed(1)} ponto(s), sem risco de perder nada.`
        : "Nenhum branco: é o certo numa prova sem desconto."}</div>
    </div>` : `<div class="card">
      <h3>🎲 Gestão do branco (1 líquida)</h3>
      <p style="font-size:13.5px;color:var(--muted);margin-bottom:10px">No CEBRASPE, cada erro anula um acerto. Deixar em branco quando não se tem convicção protege a nota.</p>
      <div class="radar-linha">Se tivesse chutado tudo (0 branco)<span class="pct">líquida seria pior a cada erro</span></div>
      <div class="radar-linha">Sua líquida atual<span class="pct ${liquida >= 0 ? "" : ""}" style="color:${liquida > 0 ? "var(--ok)" : liquida < 0 ? "var(--bad)" : "var(--muted)"}">${liquida > 0 ? "+" : ""}${liquida}</span></div>
      <div class="radar-linha">Custo dos ${erros} erro(s)<span class="pct" style="color:var(--bad)">−${erros}</span></div>
      <div class="aviso" style="margin-top:12px">
        ${erros > brancos && erros > 0
          ? `Você errou mais (${erros}) do que deixou em branco (${brancos}). Sem esses erros, sua líquida seria <b>+${acertos}</b>. Considere deixar em branco quando não conseguir reduzir o 50/50 com os padrões da banca.`
          : erros === 0
          ? `Excelente controle de risco: <b>zero erros</b>. ${brancos ? "Avalie se alguns brancos eram recuperáveis com as técnicas do Detector de Pegadinhas." : "Aproveitamento máximo."}`
          : `Boa gestão: você deixou em branco (${brancos}) mais do que errou (${erros}), protegendo a líquida.`}
      </div>
    </div>`}
  </div>

  <div style="margin-top:18px;display:flex;gap:10px;flex-wrap:wrap">
    <button class="btn" onclick="PROVA=null;renderProva()">◈ Nova prova</button>
    <button class="btn ghost" onclick="document.getElementById('pv-review').scrollIntoView({behavior:'smooth'})">Revisar questões ↓</button>
    <button class="btn ghost" onclick="PROVA=null;navigate('perfil')">Ver meu perfil →</button>
  </div>

  <h3 id="pv-review" style="margin:26px 0 12px;font-size:17px;font-weight:700">📖 Gabarito comentado (${n} questões)</h3>
  ${detalhe.map((d, i) => provaRevisaoHtml(d, i)).join("")}`;

  PROVA = null; /* prova concluída; estado liberado (relatório já renderizado) */
  window.scrollTo(0, 0);
}

function provaRevisaoHtml(d, i) {
  const q = d.q, c = q.comentario;
  const dna = DNA_BANCA.find(x => x.slug === q.pegadinha);
  const gabTxt = escapeHtml(rotuloResposta(q, d.gabarito));
  const suaTxt = escapeHtml(d.branco ? "Em branco" : rotuloResposta(q, d.resp));
  const cls = d.branco ? "neutro" : d.correta ? "ok" : "bad";
  const icone = d.branco ? "⊘" : d.correta ? "✔" : "✖";
  return `<div class="card q-card">
    <div class="q-head">
      <span class="tag ${cls === "ok" ? "ok" : cls === "bad" ? "bad" : ""}">${i + 1} · ${icone}</span>
      <span class="tag accent">${q.id}</span>
      <span class="tag">${escapeHtml(q.disciplina)}</span>
      <span class="tag">${escapeHtml(q.assunto)}</span>
      <span class="tag" title="seu tempo nesta questão">⏱ ${Math.round(d.tempoMs / 1000)}s</span>
    </div>
    ${q.textoApoio ? textoBaseHtml(q) : ""}
    <div class="q-enunciado">${highlightPerigos(q.enunciado)}</div>
    <div class="resultado ${cls}">
      Sua resposta: <b>${suaTxt}</b> · Gabarito: <b>${gabTxt}</b>${d.branco ? " (em branco não pontua nem desconta)" : d.correta ? " — você acertou" : (editalDoFoco()?.descontoPorErro === false ? " — erro vale 0, não desconta" : " — este erro anulou um acerto")}
    </div>
    ${precisaExplicar(d) ? microHtml(q,false) : ""}
    ${!c ? `<div class="comentario"><div class="bloco">Explicação indisponível — não foi possível carregar os comentários desta disciplina. Recarregue a página para tentar de novo.</div></div>` : `
    <div class="comentario">
      <div class="bloco"><b>Resolução</b><span class="pre">${escapeHtml(c.resolucao)}</span></div>
      ${fundamentoUtil(c) ? `<div class="bloco"><b>Fundamento legal</b><span class="pre">${escapeHtml(c.fundamento)}</span></div>` : ""}
      ${c.jurisprudencia ? `<div class="bloco"><b>Jurisprudência</b>${escapeHtml(c.jurisprudencia)}</div>` : ""}
      <div class="bloco"><b>Macete</b>${escapeHtml(c.macete)}</div>
      <div class="bloco"><b>Como a banca pensa</b>${escapeHtml(c.comoBancaPensa)}</div>
      ${padraoDetectadoHtml(dna)}
    </div>
    ${estrategiasDaQuestaoHtml(q)}
    ${feedbackHtml(q)}`}
  </div>`;
}

/* ================================================================
   RAIO-X DA BANCA (Módulos 2 + 4)
   ================================================================ */
let raioxDisc = "Direito Penal";
function renderRaioX() {
  const intel = inteligenciaDoFoco();
  const dna = dnaDoFoco();
  const ed = editalDoFoco();
  const tabela = intel.frequenciaTemas;
  const freq = tabela.find(f => f.disciplina === raioxDisc) || tabela[0];
  /* Três formatos convivem, e cada um se identifica pelo campo que tem:
       `itens` — contagem no caderno da PC/AL 2021 (trilha PC-AL);
       `freq`  — peso programático do edital (trilha SESAU, primeira edição);
       nenhum  — disciplina que estreia em 2026, sem histórico.
     O gráfico só é desenhado nos dois primeiros; no terceiro a tela lista
     o conteúdo programático e diz por que não há número. */
  const medido = freq.temas.some(t => t.itens != null);
  const freqData = freq.estreia ? [] : freq.temas.slice()
    .sort((a, b) => (b.itens ?? b.freq ?? 0) - (a.itens ?? a.freq ?? 0))
    .map(t => (medido
      ? { label: t.tema, value: t.itens, display: `${t.itens} ${t.itens === 1 ? "item" : "itens"}` }
      : { label: t.tema, value: t.freq, display: `${t.freq}` }));

  /* heatmap: disciplina × padrão. Escopado por trilha nos dois eixos —
     mostrar Direito Penal a candidato de Fisioterapia era exatamente o
     "conteúdo de outra carreira" que a tela não deve ter. */
  const discs = listaDisciplinas();
  const idsEscopo = new Set(questoesDoEscopo().map(q => q.id));
  const padroes = dna.map(d => d.slug);
  const matrix = discs.map(disc => padroes.map(p => {
    const qs = QUESTOES.filter(q => q.disciplina === disc && idsEscopo.has(q.id));
    if (!qs.length) return null;
    const c = qs.filter(q => q.pegadinha === p).length;
    return c ? c / qs.length : null;
  }));

  MAIN().innerHTML = topbar("Raio-X da Banca",
    "Engenharia reversa do CEBRASPE: padrões medidos em prova real, incidência por tema e o que muda em 2026") +
  `<div class="card" style="margin-bottom:16px">
    <h3>🧬 DNA da CEBRASPE <span class="hint">frequência medida em ${totalProvaReal()} itens de prova aplicada</span></h3>
    ${(() => {
      /* Duas grandezas, duas origens, sempre rotuladas: a barra mede
         PROVA REAL da banca; a linha "neste banco" mede o que nós
         escrevemos. Elas divergirem é o alarme de viés de autoria. */
      const comp = new Map(composicaoPadroes().map(c => [c.slug, c]));
      const reais = incidenciaRealPadroes();
      const escopo = new Set(dna.map(d => d.slug));
      const topo = Math.max(...reais.map(r => r.pct), 1);
      return reais.filter(r => escopo.has(r.slug)).map(r => {
        const d = DNA_BANCA.find(x => x.slug === r.slug);
        const c = comp.get(r.slug);
        const viciado = c && c.total >= 30 && c.previsibilidade >= 0.85;
        return `
      <div class="dna-item${r.n === 0 ? " dna-ausente" : ""}">
        <h4>${d.nome}</h4>
        <div class="dna-medida">
          <span class="dna-atencao at-${d.atencao}">atenção ${d.atencao}</span>
          <div class="dna-bar" title="Medido em ${r.n} de ${totalProvaReal()} itens de prova real"><i style="width:${Math.round(100 * r.pct / topo)}%"></i></div>
          <span class="dna-pct">${r.n === 0 ? "não observado" : `${dec1(r.pct)}% · ${r.n} itens`}</span>
        </div>
        ${c ? `<div class="dna-comp">Neste banco: ${c.total} itens · ${Math.round(c.previsibilidade * 100)}% caem em <b>${c.ladoDominante === "C" ? "CERTO" : "ERRADO"}</b>${viciado ? ` <span class="dna-alerta" title="Previsível demais dentro deste acervo — característica do banco, não da banca.">⚠ previsível aqui</span>` : ""}</div>` : ""}
        <p>${d.desc}</p>
        <div class="gatilho">⚡ Gatilho mental: ${d.gatilho}</div>
      </div>`;
      }).join("");
    })()}
    <div class="dna-nota">A barra mede <b>itens de caderno aplicado</b> da CEBRASPE (PC-AL 2021, PC-DF 2021, PF 2025, PC-PE 2024) — enunciado e gabarito da banca. A linha "neste banco" mede o que <b>nós</b> escrevemos. <b>Ressalva:</b> o enunciado é da banca, mas a classificação do mecanismo é nossa leitura, e a amostra é a que conseguimos obter — o número sustenta a <b>ordem</b> entre padrões, não a precisão decimal.</div>
    ${dna.length < DNA_BANCA.length ? `<div style="font-size:12.5px;color:var(--muted);margin-top:10px">
      Exibindo os ${dna.length} padrões que ocorrem nas questões da sua trilha. Os demais existem no banco, mas em disciplinas que não caem na sua prova — <b>jurisprudência inventada</b>, por exemplo, não tem como aparecer em conteúdo clínico.</div>` : ""}
    ${AVISO_ESTATISTICO}
  </div>
  <div class="card" style="margin-bottom:16px">
    <h3>📈 Frequência de temas
      <select style="margin-left:auto" onchange="raioxDisc=this.value;renderRaioX()">
        ${tabela.map(f => `<option ${f.disciplina === raioxDisc ? "selected" : ""}>${escapeHtml(f.disciplina)}${f.estreia ? " (estreia)" : ""}</option>`).join("")}
      </select></h3>
    ${freq.estreia
      ? `<div class="empty" style="padding:20px 12px">
           <div class="big">🆕</div>
           <b>${escapeHtml(freq.disciplina)}</b> estreia no edital de 2026.
           <div style="font-size:12.5px;color:var(--muted);margin-top:8px;max-width:52ch;margin-inline:auto">
             ${escapeHtml(freq.nota || "")} Sem prova anterior, não há incidência para medir — e atribuir uma seria inventar histórico.
             O que dá para mostrar é o conteúdo programático do edital:
           </div>
           <div style="margin-top:14px;display:grid;gap:6px;max-width:46ch;margin-inline:auto;text-align:left">
             ${freq.temas.map(t => `<div class="bloco" style="background:var(--surface2);border-radius:8px;padding:8px 12px;font-size:13px">${escapeHtml(t.tema)}</div>`).join("")}
           </div>
         </div>`
      : `<div class="chart-scroll">${chartHBar(freqData)}</div>
         <div style="font-size:12px;color:var(--muted)">${intel.notaFreq ? escapeHtml(intel.notaFreq) : medido
           ? `itens que cada tema teve no caderno <b>PC/AL 2021 (Agente)</b> — ${freq.itens2021} itens na disciplina, 120 na prova. Contagem, não estimativa.`
           : "peso derivado do conteúdo programático do edital — não há prova anterior deste concurso para medir"}</div>`}
  </div>
  <div class="grid cols-2">
    <div class="card">
      <h3>⏳ O que mudou de 2021 para 2026 <span class="hint">itens medidos × peso de estudo</span></h3>
      ${intel.comparacao ? comparacao2021x2026Html(ed) : `
           ${/* Sem prova anterior é melhor dizer por quê do que desenhar uma
                curva inventada — a honestidade sobre a lacuna é o próprio dado. */""}
           <div class="empty" style="padding:22px 12px">
             <div class="big">📉</div>
             Sem prova anterior para comparar.
             <div style="font-size:12.5px;color:var(--muted);margin-top:8px;max-width:44ch;margin-inline:auto">
               ${intel.semComparacao ? escapeHtml(intel.semComparacao) : `${escapeHtml(ed ? ed.nome : "")} é primeira edição — o Edital nº 1 não tem certame anterior.
               Traçar uma curva de anos passados aqui seria inventar dado.
               A <b>Frequência de temas</b> acima usa o peso programático do edital, que é informação real.`}
             </div>
           </div>`}
    </div>
    <div class="card">
      <h3>🔥 Heatmap: onde cada padrão aparece <span class="hint">% das questões da disciplina</span></h3>
      <div class="chart-scroll">${chartHeatmap(discs, dna.map(d => d.nome), matrix)}</div>
    </div>
  </div>
  <div class="card" style="margin-top:16px">
    <h3>✍ Perfil de redação da banca</h3>
    <div class="grid cols-4">
      <div class="stat"><span class="num">${perfilRedacao().mediaPalavras}</span><span class="lbl">palavras por item (média do banco)</span></div>
      <div class="stat"><span class="num">${perfilRedacao().pctComPerigosas}%</span><span class="lbl">dos itens contêm palavras-sensíveis</span></div>
      <div class="stat"><span class="num">${perfilRedacao().pctCerto}%</span><span class="lbl">de itens CERTOS (equilíbrio C/E)</span></div>
      <div class="stat"><span class="num">${perfilRedacao().tempoMedioIdeal}s</span><span class="lbl">tempo ideal médio por item</span></div>
    </div>
    <div style="font-size:13px;color:var(--muted);margin-top:12px">
      ${APP_STATE.config.concursoFoco === "SESAUAL_FISIO"
        ? `Perfil observado em prova CERTO/ERRADO de Fisioterapia do próprio Cebraspe (HUB/UnB, Residência Multiprofissional): a maioria dos itens
           pendura-se em <b>vinheta clínica</b> — "Considerando esse caso clínico, julgue..." —, e o edital do SESAU/AL prevê a estrutura
           <b>Situação hipotética / Assertiva</b>. Os padrões de armadilha são os mesmos das provas jurídicas, com conteúdo clínico no lugar do legal:
           troca de conceito (laser coerente descrito como "incoerente"), premissa verdadeira com conclusão invertida, troca de sujeito
           (ombro caído atribuído ao manguito rotador em vez do trapézio) e troca de rótulo entre escalas (Katz e Barthel apresentados como
           instrumentais quando medem AVD básicas). Espere <b>contraindicação</b> como armadilha recorrente.`
        : `Características típicas: períodos longos com orações intercaladas; linguagem técnico-normativa; alta densidade de remissões a dispositivos legais;
           preferência por reescrituras e substituições em Português; uso de jurisprudência do STF/STJ combinada ao texto legal nas disciplinas jurídicas.`}
    </div>
  </div>`;
}
/* Comparação 2021 → 2026, no lugar da antiga "evolução histórica".

   A curva anterior ia de 2018 a 2025 com um número de itens por
   disciplina em cada ano. Nenhum daqueles pontos veio de caderno: era
   série inventada, e a tela ainda extraía dela uma conclusão ("Legislação
   Especial é a disciplina em maior expansão") que nada sustentava.

   Esta comparação tem os dois lados verificáveis. À esquerda, a contagem
   item a item da PC/AL 2021. À direita, o peso de estudo de 2026,
   derivado das faixas de prioridade do Relatório Consolidado. O que ela
   mostra é aritmética do edital: o total continua 120, entram seis
   disciplinas novas, logo tudo o que já existia encolhe. */
/* Selo que diz de onde veio o peso. Só aparece quando o peso NÃO foi
   contado numa prova: marcar o que é sólido em toda linha vira ruído, e o
   que precisa de ressalva é justamente a minoria estimada. */
function seloProcedencia(disciplina, ed) {
  const p = procedenciaDoPeso(disciplina, ed);
  if (!p || p.chave === "medido") return "";
  return ` <span class="selo-proc selo-${p.chave}" title="${escapeHtml(p.explica)}">${escapeHtml(p.rotulo)}</span>`;
}

function comparacao2021x2026Html(ed) {
  if (!ed || !ed.itensPorDisciplina) return "";
  const de2021 = new Map();
  for (const d of INCIDENCIA_PCAL2021.disciplinas) de2021.set(d.nome2026, d.itens);

  const linhas = Object.entries(ed.itensPorDisciplina)
    .map(([disc, peso2026]) => ({ disc, peso2026, itens2021: de2021.get(disc) ?? null }))
    .sort((a, b) => b.peso2026 - a.peso2026);

  const topo = Math.max(...linhas.map(l => Math.max(l.peso2026, l.itens2021 || 0)));
  const larg = v => Math.round(100 * v / topo);

  /* O parágrafo de leitura trazia "20 itens para peso 12,7" e "de 15 para
     9,6" escritos à mão, e a revisão de pesos de 2026 os deixou para trás:
     a tabela logo acima dizia 14,3 e 10,4 na mesma tela. Número em prosa
     não tem validador — então ele passa a sair da mesma fonte da tabela. */
  const exemplo = disc => {
    const l = linhas.find(x => x.disc === disc);
    return l ? { de: l.itens2021, para: dec1(l.peso2026) } : null;
  };
  const exLP = exemplo("Língua Portuguesa");
  const exDP = exemplo("Direito Penal");
  const novas = linhas.filter(l => l.itens2021 === null).length;
  const POREXTENSO = ["nenhuma", "uma", "duas", "três", "quatro", "cinco", "seis", "sete", "oito", "nove"];

  return `
    <div class="cmp-legenda"><span class="cmp-chip cmp-a"></span>2021 (medido) <span class="cmp-chip cmp-b"></span>2026 (peso de estudo)</div>
    <div class="cmp-tabela">
      ${linhas.map(l => `
        <div class="cmp-linha">
          <div class="cmp-nome">${escapeHtml(l.disc)}</div>
          <div class="cmp-barras">
            <div class="cmp-barra cmp-a" style="width:${l.itens2021 ? larg(l.itens2021) : 0}%"></div>
            <div class="cmp-barra cmp-b" style="width:${larg(l.peso2026)}%"></div>
          </div>
          <div class="cmp-num">${l.itens2021 !== null
            ? `${l.itens2021} → ${dec1(l.peso2026)}`
            : `<span class="cmp-novo">nova</span> ${dec1(l.peso2026)}`}${seloProcedencia(l.disc, ed)}</div>
        </div>`).join("")}
    </div>
    <div style="font-size:12.5px;color:var(--muted);margin-top:12px">
      Leitura: a prova continua com <b>120 itens</b> (50 + 70), e o edital de 2026 acrescenta
      <b>${POREXTENSO[novas] || novas} disciplinas</b>. Como o total não cresce, tudo o que já existia cede espaço —
      ${exLP ? `Língua Portuguesa sai de ${exLP.de} itens para peso ${exLP.para}` : ""}${exLP && exDP ? "; " : ""}${exDP ? `Direito Penal, de ${exDP.de} para ${exDP.para}` : ""}.
      Não é leitura sobre a banca, é aritmética do edital.
      <br>O lado de 2021 é contagem no caderno oficial; o de 2026 é peso de <b>estudo</b>
      derivado das faixas de prioridade — o edital define objetos de avaliação, não quota por disciplina.
    </div>`;
}

/* Memoizado por tamanho do banco: são quatro varreduras completas de
   QUESTOES, e o Raio-X chama esta função quatro vezes seguidas dentro do
   mesmo template (uma por número exibido) — dezesseis passagens pelo banco
   para produzir quatro inteiros que não mudam entre elas. É o perfil do
   BANCO, não do aluno, então só se altera quando entra lote novo, e
   `QUESTOES.length` já detecta isso. */
let perfilRedacaoMemo = null;
let perfilRedacaoMemoN = -1;

function perfilRedacao() {
  if (perfilRedacaoMemo && perfilRedacaoMemoN === QUESTOES.length) return perfilRedacaoMemo;
  perfilRedacaoMemo = perfilRedacaoCalcular();
  perfilRedacaoMemoN = QUESTOES.length;
  return perfilRedacaoMemo;
}

function perfilRedacaoCalcular() {
  const nPal = QUESTOES.map(q => q.enunciado.split(/\s+/).length);
  const mediaPalavras = Math.round(nPal.reduce((a, b) => a + b, 0) / nPal.length);
  const comPerig = QUESTOES.filter(q => detectarPalavrasPerigosas(q.enunciado).length).length;
  /* Só itens C/E: múltipla escolha não tem lado, e contá-la aqui
     rebaixaria o percentual de CERTO sem que nada tenha mudado. */
  const itensCE = QUESTOES.filter(q => formatoDaQuestao(q) === "CE");
  const certos = itensCE.filter(q => q.gabarito === "C").length;
  const tmi = Math.round(QUESTOES.reduce((a, q) => a + q.tempoIdealSeg, 0) / QUESTOES.length);
  return {
    mediaPalavras,
    pctComPerigosas: Math.round(100 * comPerig / QUESTOES.length),
    pctCerto: Math.round(100 * certos / QUESTOES.length),
    tempoMedioIdeal: tmi,
  };
}

/* ================================================================
   DETECTOR DE PEGADINHAS (Módulo 5)
   ================================================================ */
function renderPegadinhas() {
  const fraquezas = statsPorPegadinha();
  MAIN().innerHTML = topbar("Detector de Pegadinhas",
    "Glossário de palavras-perigosas + laboratório de análise de enunciados") +
  `<div class="card" style="margin-bottom:16px">
    <h3>🧪 Laboratório: cole um enunciado para análise</h3>
    <textarea id="lab-texto" rows="4" style="width:100%;font:inherit;font-size:14px;background:var(--surface2);color:var(--text);border:1px solid var(--border);border-radius:10px;padding:12px" placeholder="Cole aqui o enunciado de qualquer questão CEBRASPE…"></textarea>
    <div style="margin-top:10px;display:flex;gap:10px"><button class="btn small" onclick="analisarTexto()">Analisar</button></div>
    <div id="lab-resultado" style="margin-top:12px"></div>
  </div>
  ${fraquezas.length ? `<div class="card" style="margin-bottom:16px">
    <h3>🎯 Seus pontos cegos <span class="hint">padrões em que você mais erra</span></h3>
    <div class="chart-scroll">${chartHBar(fraquezas.map(f => ({
      label: f.nome, value: Math.round(f.taxa * 100), display: Math.round(f.taxa * 100) + "% de acerto",
      color: f.taxa >= .7 ? "#10b981" : f.taxa >= .5 ? "#f59e0b" : "#ef4444",
    })), { max: 100 })}</div>
  </div>` : ""}
  <div class="card">
    <h3>⚠ Palavras perigosas <span class="hint">ordenadas por força medida — marcador é ponto de parada, não gabarito</span></h3>
    <div class="radar-aviso">
      <b>Leia isto antes da lista.</b> Testamos estes marcadores contra <b>372 itens de provas reais da CEBRASPE</b>
      com gabarito oficial — 257 deles de carreira policial (PC-DF, PC-SE e PF, todas de Agente). O resultado foi duro:
      <b>nenhum marcador mostrou poder preditivo distinguível da taxa-base</b>.
      Os termos absolutos aparecem em só <b>14% dos itens reais</b>, e ali a taxa é 55,6% contra 53,8% de quando estão ausentes — <b>1,8 ponto</b>, ou seja, nada.
      E “exclusivamente”, líder da nossa medição interna com 80%, aparece <b>zero vezes</b> em 492 itens reais.
      <br><br>
      Então use a lista como <b>localizador</b>, não como preditor: ela aponta <b>onde parar dentro do item</b> —
      a restrição, a condicionante, o quantificador — e a resposta tem de vir do conteúdo.
      As porcentagens abaixo são do <b>nosso acervo</b>, servem para você entender como estas questões foram construídas,
      e <b>não se transferem para a prova</b>. Detalhes em AUDITORIA-PROVA-REAL-2021.md.
      <br><br>
      <b>Atualização — agosto/2026.</b> Um compilado de <b>2.474 itens com gabarito oficial</b>, de 36 cadernos de
      carreiras policiais, mediu a taxa-base real em <b>49,2% ERRADO</b> (IC 95%: 47,3% a 51,2%) — ou seja,
      essencialmente <b>meio a meio</b>. A auditoria de 2021 estimava 54% ERRADO a partir de 372 itens; com um corpus
      6,6 vezes maior, aquele número ficou <b>fora do intervalo de confiança</b> e foi abandonado.
      Consequência prática para você: <b>não existe lado “mais provável” para chutar</b>. Entre os 36 cadernos, o
      mínimo foi 44,8% e o máximo 56,1% de CERTO — variação de prova para prova, sem tendência.
    </div>
    <div style="font-size:12px;margin:10px 0 8px">
      <span class="tag bad">tende a ERRADO</span> <span class="tag ok">tende a CERTO</span> <span class="tag warn">neutra — exige atenção</span>
      <span class="tag">força: forte &gt; moderado &gt; fraco &gt; nulo</span>
    </div>
    ${[...PALAVRAS_PERIGOSAS]
      .sort((a, b) => (ORDEM_FORCA[b.forca] ?? 0) - (ORDEM_FORCA[a.forca] ?? 0))
      .map(p => `
      <div class="palavra-item">
        <span class="termo">${p.termo}
          <span class="tag ${p.vies === "E" ? "bad" : p.vies === "C" ? "ok" : "warn"}">${p.vies === "E" ? "→ E" : p.vies === "C" ? "→ C" : "atenção"}</span>
          ${p.forca ? `<span class="tag forca-${p.forca}">${p.forca}</span>` : ""}</span>
        <p>${p.explica}</p>
      </div>`).join("")}
    ${AVISO_ESTATISTICO}
  </div>`;
}
function analisarTexto() {
  const txt = $("#lab-texto").value.trim();
  const out = $("#lab-resultado");
  if (!txt) { out.innerHTML = ""; return; }
  const encontradas = detectarPalavrasPerigosas(txt);
  out.innerHTML = `
    <div class="q-enunciado" style="background:var(--surface2);border-radius:10px;padding:14px">${highlightPerigos(txt)}</div>
    ${encontradas.length ? `<div class="comentario">${encontradas.map(p => `
      <div class="bloco"><b>“${escapeHtml(p.termo)}” — ${p.vies === "E" ? "tende a item ERRADO" : p.vies === "C" ? "tende a item CERTO" : "sinal de atenção"}</b>${escapeHtml(p.explica)}</div>`).join("")}</div>`
    : `<div class="resultado neutro">Nenhuma palavra-sensível catalogada — julgue pelo conteúdo técnico e pelos padrões do DNA da banca.</div>`}`;
}

/* ================================================================
   PREDIÇÃO (Módulo 9)
   ================================================================ */

/* As predições têm DUAS naturezas, e ordená-las juntas por um único
   número seria voltar a misturá-las.

   MEDIDAS (`itens2021`) — trilha PC-AL. Quantos itens o tema teve na
   última prova da PC/AL. Ordenam entre si pelo próprio número.

   DE ESTREIA (`estreia`) — o que o edital de 2026 cria. Não têm zero
   itens por serem irrelevantes; não têm número nenhum porque não havia
   onde cair. Vão depois das medidas, sem número inventado no lugar.

   ESTIMADAS (`score`) — trilha SESAU/AL, que é primeira edição do
   concurso e não tem prova anterior para contar. Ali o score continua
   sendo o que sempre foi, uma leitura do peso programático do edital, e
   segue rotulado como estimativa na própria tela. */
function ordenarPredicoes(lista) {
  const val = p => (p.itens2021 != null ? p.itens2021 : (p.score != null ? p.score : -1));
  return lista.slice().sort((a, b) => {
    const ea = a.estreia ? 1 : 0, eb = b.estreia ? 1 : 0;
    if (ea !== eb) return ea - eb;
    return val(b) - val(a);
  });
}

function predScoreHtml(p) {
  if (p.itens2021 != null) {
    return `<div class="pred-score pred-medido" title="Itens que este tema teve na prova PC/AL 2021 (Agente)"><b>${p.itens2021}</b><span>itens<br>em 2021</span></div>`;
  }
  if (p.estreia) {
    return `<div class="pred-score pred-estreia" title="Disciplina ou tema que entra no edital de 2026 — sem prova anterior para contar">estreia<span>sem histórico</span></div>`;
  }
  return `<div class="pred-score">${p.score}%</div>`;
}

function renderPredicao() {
  const rank = ordenarPredicoes(inteligenciaDoFoco().predicoes);
  const medidos = rank.filter(p => p.itens2021 != null);
  MAIN().innerHTML = topbar("Predição de Cobrança",
    medidos.length
      ? "Temas ordenados por quantos itens tiveram na última prova da PC/AL — contagem no caderno oficial, não estimativa"
      : "Ranking de temas por peso programático do edital") +
  `<div class="card">
    <h3>🏆 Ranking de temas por incidência medida</h3>
    ${medidos.length ? `<div class="dna-nota" style="margin-bottom:14px">Os ${medidos.length} primeiros vêm da contagem item a item do caderno <b>PC/AL 2021, cargo de Agente</b> — 120 itens. O campo à direita é o número de itens que o tema teve, e <b>onde</b> ele caiu está no detalhe de cada linha. Os temas de <b>estreia</b> vêm depois, sem número: são o que o edital de 2026 cria, e por isso não têm prova anterior para contar.</div>` : ""}
    ${rank.map((p, i) => `
      <div class="pred-item">
        <div class="pred-rank">${i + 1}º</div>
        <div class="pred-body">
          <h4>${p.tema}</h4>
          <div class="motivos"><span class="tag">${p.disciplina}</span></div>
          ${p.base ? `<div class="motivos" style="color:var(--texto);opacity:.85">📄 ${escapeHtml(p.base)}</div>` : ""}
          <div class="motivos">${p.motivos.map(m => "· " + m).join("<br>")}</div>
        </div>
        ${predScoreHtml(p)}
      </div>`).join("")}
    ${AVISO_ESTATISTICO}
  </div>
  <div class="card" style="margin-top:16px">
    <h3>📡 Radar de novidades legislativas e jurisprudenciais</h3>
    <div style="font-size:13.5px;display:grid;gap:8px">
      <div class="bloco" style="background:var(--surface2);border-radius:9px;padding:11px 14px">📜 <b>Lei 14.994/2024</b> — feminicídio vira tipo autônomo (CP, art. 121-A, 20–40 anos, hediondo).</div>
      <div class="bloco" style="background:var(--surface2);border-radius:9px;padding:11px 14px">📜 <b>Lei 14.550/2023</b> — medidas protetivas autônomas na Lei Maria da Penha (art. 19, §§ 4º–6º).</div>
      <div class="bloco" style="background:var(--surface2);border-radius:9px;padding:11px 14px">⚖ <b>STF, Tema 506 (RE 635.659)</b> — porte de maconha para consumo: parâmetro de 40g / 6 plantas fêmeas.</div>
      <div class="bloco" style="background:var(--surface2);border-radius:9px;padding:11px 14px">⚖ <b>STF, HC 185.913</b> — retroatividade do ANPP a processos sem trânsito em julgado.</div>
      <div class="bloco" style="background:var(--surface2);border-radius:9px;padding:11px 14px">⚖ <b>STF, Tema 1.199 (ARE 843.989)</b> — aplicação no tempo da reforma da improbidade (Lei 14.230/2021).</div>
      <div class="bloco" style="background:var(--surface2);border-radius:9px;padding:11px 14px">📜 <b>Lei 14.245/2021 (Lei Mariana Ferrer)</b> — proteção da vítima em audiências; conecta-se à vitimização secundária.</div>
    </div>
  </div>`;
}

/* ================================================================
   PLANO DE ESTUDO DIRIGIDO
   Cruza dias até a prova + Predição de Cobrança + desempenho por
   disciplina (radar/diagnóstico) numa lista única do que priorizar
   hoje, com cota sugerida de questões por disciplina.
   ================================================================ */
function salvarDataProva() {
  const campo = $("#pe-data-input");
  if (!campo.reportValidity()) return;
  definirDataProva(campo.value);
  renderPlanoEstudo();
}
function limparDataProva() {
  definirDataProva(null);
  renderPlanoEstudo();
}
function estudarDisciplinaAgora(disciplina, modo) {
  bancoFiltros = { disciplina };
  if (modo === "revisar") bancoFiltros.somenteErradas = true;
  else if (modo === "explorar") bancoFiltros.somenteNaoRespondidas = true;
  bancoIndice = 0;
  bancoPagina = 0;
  navigate("banco");
}
/* Fecha a meta do dia em um clique: monta a fila já priorizada pelo plano
   e a roda pelo simulado, que é a única tela que aceita uma lista pronta
   de questões. Sem isso, cumprir a cota exigia entrar disciplina por
   disciplina e contar de cabeça quantas ainda faltavam. */
async function iniciarMetaDoDia() {
  const plano = planoEstudoDirigido();
  if (plano.fase.id === "encerrada") { renderPlanoEstudo(); return; }
  /* Com a meta já cumprida a fila vem vazia (restantes = 0), então
     remonta-se uma rodada extra do tamanho da própria cota. */
  const fila = plano.fila.length
    ? plano.fila
    : montarFilaDoDia(plano.foco.map(it => ({ ...it, restantesHoje: it.questoesSugeridas })), plano.metaDiaria);
  if (!fila.length) {
    await mostrarAlerta("Não há questões pendentes nas disciplinas prioritárias para montar a fila de hoje. Use a revisão de erros ou o Simulado Adaptativo.");
    return;
  }
  /* Navega antes de montar o SIM porque renderSimulado() desenha o
     formulário de configuração e sobrescreveria a fila; e sai fora se a
     navegação for barrada (prova ou duelo em andamento). */
  await navigate("simulado");
  if (currentView !== "simulado") return;
  SIM = { questoes: fila, idx: 0, respostas: [], inicio: Date.now(), finalizado: false };
  renderQuestaoSimulado();
}

/* Editor da meta diária. O número deixou de ser fixo em META_SEMANAL/7
   porque rotina de estudo é pessoal — e porque, com data de prova
   marcada, o ritmo que fecha o edital é calculável e vira sugestão. */
async function abrirEditorMetaDiaria() {
  const valor = await mostrarPromptNumero({
    titulo: "Meta diária de questões",
    mensagem: `Quantas questões você quer resolver por dia? O padrão é ${metaDiariaPadrao()}. A meta da semana acompanha: são sete dias do que você escolher aqui.`,
    valorInicial: metaDiariaConfigurada(),
    min: META_DIARIA_MIN, max: META_DIARIA_MAX, sufixo: "questões/dia",
  });
  if (valor === null) return;
  definirMetaDiaria(valor);
  renderPlanoEstudo();
}

/* Revisão agregada: manda ao Banco só os itens que o usuário errou, em
   todas as disciplinas — é o modo mais direto de atacar os erros. */
function revisarErrosAgora() {
  bancoFiltros = { formato: bancoFiltros.formato || formatoPadrao(), somenteErradas: true };
  bancoIndice = 0;
  bancoPagina = 0;
  navigate("banco");
}
/* Plano de reta final (js/data-*-plano-reta-final.js): roteiro dia a dia
   escrito para a trilha, com check por bloco. Só aparece na trilha a que
   pertence, e some depois da prova. */
function planoRetaFinalAtivo() {
  const planos = [
    typeof PLANO_RETA_FINAL_PCAL !== "undefined" ? PLANO_RETA_FINAL_PCAL : null,
    typeof PLANO_RETA_FINAL_SESAU !== "undefined" ? PLANO_RETA_FINAL_SESAU : null,
  ];
  const { dataProva } = calendarioDaProva();
  return planos.find(P => P && P.trilha === APP_STATE.config.concursoFoco && P.dataProva === dataProva) || null;
}
/* Os checks ficavam em APP_STATE.retaFinal, mas saveState() só grava
   tema/foco/cargo (nuvem) e loadLocalState() não restaura o campo: tudo
   sumia no F5. Agora têm chave própria no localStorage, por usuário, no
   mesmo padrão da campanha (chaveJornada). Ficam neste aparelho. */
function chaveRetaFinal() {
  return STORAGE_KEY + ":retaFinal:" + (CURRENT_USER && CURRENT_USER.id ? CURRENT_USER.id : "local");
}
function lerRetaFinal() {
  try {
    const v = JSON.parse(localStorage.getItem(chaveRetaFinal()) || "null");
    return v && typeof v === "object" && !Array.isArray(v) ? v : {};
  } catch (e) { return {}; }
}
function gravarRetaFinal(feitos) {
  try { localStorage.setItem(chaveRetaFinal(), JSON.stringify(feitos)); }
  catch (e) { console.error("Não foi possível gravar a reta final:", e); }
}
function cardRetaFinal() {
  const P = planoRetaFinalAtivo();
  if (!P) return "";
  const hoje = new Date().toLocaleDateString("sv-SE"); /* AAAA-MM-DD no fuso local; toISOString viraria o dia às 21h em Alagoas */
  if (hoje > P.dataProva) return "";
  const feitos = lerRetaFinal();
  const rotuloAcao = { simulado: "Abrir simulado →", prova: "Abrir Modo Prova →", erros: "Revisar meus erros →" };
  const todos = P.dias.flatMap(d => d.blocos);
  const nFeitos = todos.filter(b => feitos[b.id]).length;
  const diaAtual = P.dias.find(d => d.data === hoje) || P.dias.find(d => d.data > hoje) || P.dias[P.dias.length - 1];
  const bloco = b => `
    <div class="pe-item ${feitos[b.id] ? "cumprida" : ""}" style="padding:8px 0">
      <label style="display:flex;gap:10px;align-items:flex-start;cursor:pointer">
        <input type="checkbox" ${feitos[b.id] ? "checked" : ""} onchange="marcarRetaFinal('${b.id}', this.checked)" style="margin-top:4px">
        <span>${b.h ? `<b>${String(b.h).replace(".", ",")} h</b> · ` : ""}${escapeHtml(b.txt)}</span>
      </label>
      ${b.disc || b.acao ? `<div style="text-align:right"><button class="btn ghost small" onclick="abrirBlocoRetaFinal('${b.id}')">${rotuloAcao[b.acao] || "Questões deste bloco →"}</button></div>` : ""}
    </div>`;
  const dia = d => `
    <details ${d === diaAtual ? "open" : ""} style="margin:6px 0">
      <summary style="cursor:pointer"><b>${escapeHtml(d.titulo)}</b>
        <span class="hint">${d.blocos.filter(b => feitos[b.id]).length}/${d.blocos.length} · ${String(d.blocos.reduce((s, b) => s + b.h, 0)).replace(".", ",")} h</span>
        ${d.data === hoje ? '<span class="tag warn">hoje</span>' : ""}</summary>
      ${d.blocos.map(bloco).join("")}
    </details>`;
  return `
  <div class="card" style="margin-bottom:16px">
    <h3>🏁 ${escapeHtml(P.titulo)} <span class="hint">${nFeitos}/${todos.length} blocos feitos</span></h3>
    <div class="gami-bar" style="margin:6px 0 10px"><i style="width:${Math.round(100 * nFeitos / todos.length)}%"></i></div>
    ${P.aviso ? `<p class="hint" style="margin:0 0 8px">${escapeHtml(P.aviso)}</p>` : ""}
    ${P.dias.map(dia).join("")}
    <details style="margin-top:10px"><summary style="cursor:pointer"><b>🎯 Estratégia de prova (CEBRASPE)</b></summary>
      <ul>${P.estrategiaProva.map(t => `<li>${escapeHtml(t)}</li>`).join("")}</ul></details>
    <details style="margin-top:6px"><summary style="cursor:pointer"><b>✍ ${escapeHtml(P.discursiva.titulo || "Discursiva de Atualidades")}</b></summary>
      <p class="hint" style="margin:6px 0">Estrutura</p>
      <ol>${P.discursiva.estrutura.map(t => `<li>${escapeHtml(t)}</li>`).join("")}</ol>
      <p class="hint" style="margin:6px 0">Temas prováveis para treino</p>
      <ul>${P.discursiva.temas.map(t => `<li>${escapeHtml(t)}</li>`).join("")}</ul></details>
  </div>`;
}
function marcarRetaFinal(id, feito) {
  const feitos = lerRetaFinal();
  if (feito) feitos[id] = true; else delete feitos[id];
  gravarRetaFinal(feitos);
  renderPlanoEstudo();
}
function abrirBlocoRetaFinal(id) {
  const P = planoRetaFinalAtivo();
  const b = P && P.dias.flatMap(d => d.blocos).find(x => x.id === id);
  if (!b) return;
  if (b.acao === "simulado") { navigate("simulado"); return; }
  if (b.acao === "prova") { pvModelo = "oficial"; navigate("prova"); return; }
  if (b.acao === "erros") {
    /* `discs` restringe a revisão às disciplinas do bloco (revisão de 24 h). */
    bancoFiltros = { formato: formatoPadrao(), somenteErradas: true };
    if (b.discs && b.discs.length) bancoFiltros.disciplina = b.discs.slice();
    bancoIndice = 0;
    bancoPagina = 0;
    navigate("banco");
    return;
  }
  /* Sem `formato` o Banco mistura itens ME enquanto o seletor mostra C/E. */
  bancoFiltros = { formato: formatoPadrao(), disciplina: b.disc };
  if (b.assuntos && b.assuntos.length) bancoFiltros.assunto = b.assuntos;
  bancoIndice = 0;
  bancoPagina = 0;
  navigate("banco");
}
/* CARTÃO DO ALVO (decisões de 05/12/2026, js/alvo-engine.js).
   Só aparece em trilha com régua de alvo (hoje, PC-PE). Mostra a régua do
   edital (piso legal, corte por classificação e meta de estudo), a projeção
   no formato da prova com o rótulo de onde veio o número, o estado de cada
   disciplina contra a meta — inclusive as que o banco ainda não cobre — e a
   discursiva, que o app não corrige mas o plano não pode esquecer. */
const ALVO_CLS = { semQuestoes: "idle", naoIniciada: "idle", aferindo: "idle", reforco: "bad", perto: "warn", noNivel: "ok" };
function seletorCargoAlvo(ed, destaque) {
  return `<label class="f" style="min-width:160px">${destaque ? "<b>Qual é o seu cargo?</b>" : "Cargo"}
      <select onchange="escolherCargoAlvo(this.value)">
        ${destaque ? `<option value="" selected disabled>Escolha…</option>` : ""}
        ${ed.cargos.map(c => `<option value="${escapeHtml(c)}" ${!destaque && APP_STATE.config.cargoFoco === c ? "selected" : ""}>${escapeHtml(c)}</option>`).join("")}
      </select></label>`;
}
function escolherCargoAlvo(cargo) {
  const ed = EDITAIS[APP_STATE.config.concursoFoco];
  if (!ed || !ed.cargos.includes(cargo)) return;
  confirmarCargoDoAlvo(ed.id, cargo);
  APP_STATE.config.cargoFoco = cargo;
  saveState();
  renderPlanoEstudo();
}
function cardAlvo(plano) {
  const ed = editalDoFoco();
  if (plano.alvoCargoPendente) {
    return `<div class="card" style="margin-bottom:16px">
      <h3>🎯 Seu alvo: ${escapeHtml(ed.curto || ed.id)}</h3>
      <p>Agente e Escrivão fazem provas diferentes nesta trilha. Escolha o cargo para o plano montar a prova certa.</p>
      ${seletorCargoAlvo(ed, true)}
    </div>`;
  }
  const a = plano.alvo;
  if (!a) return "";
  const r = a.regua;
  const pct = x => x === null || x === undefined ? "—" : Math.round(x * 100) + "%";
  const mil = x => Number(x).toLocaleString("pt-BR");
  const pj = a.projecao;
  const editorMeta = `<form class="pe-sem-data" onsubmit="salvarMetaAcertos();return false;">
      <label class="f">Sua meta (acertos de ${r.itens})
        <input type="number" id="alvo-meta-input" min="${r.piso}" max="${r.itens}" value="${r.meta}" required></label>
      <button class="btn small" type="submit">Salvar meta</button>
      ${r.rotulo === "SUA META"
        ? `<button class="btn ghost small" type="button" onclick="salvarMetaAcertos(null)">Voltar à estimativa</button>` : ""}
    </form>`;
  const linhas = a.disciplinas.map(d => {
    const st = ALVO_STATUS[d.statusId];
    const nivel = d.fonte
      ? `${pct(d.nivel)}${d.fonte === "CE-convertido" ? ` <span class="hint" title="Acerto em Certo/Errado convertido para 5 alternativas. HIPÓTESE: o app ainda não mediu essa conversão.">(C/E convertido)</span>` : ""}`
      : d.statusId === "aferindo" ? `<span class="hint">${d.amostra || 0} de ${ALVO_AMOSTRA_MIN}</span>` : "—";
    return `<tr>
      <td>${escapeHtml(d.rotulo)}</td>
      <td class="num">${d.itens}</td>
      <td><span class="tag ${ALVO_CLS[d.statusId]}" title="${escapeHtml(st.desc)}">${escapeHtml(st.nome)}</span></td>
      <td class="num">${nivel}</td>
      <td class="num" title="Questões de prova que faltam para a sua meta nesta disciplina">${d.deficit > 0 ? d.deficit.toFixed(1) : "0"}</td>
    </tr>`;
  }).join("");
  const semQuestoes = a.disciplinas.filter(d => d.statusId === "semQuestoes");
  const disc = r.discursiva;
  const avisos = [...(ed.lacunas || []), ...(ed.avisos || [])];
  const projecaoHtml = pj.confiavel
    ? `Projeção da objetiva: <b>${pj.esperado.toFixed(1)}</b> acertos (faixa ${Math.round(pj.intervalo.min)}–${Math.round(pj.intervalo.max)}) ·
       chance de passar do piso ${pct(pj.chancePiso)} · de bater a meta ${pct(pj.chanceMeta)}
       <span class="tag">${escapeHtml(pj.rotulo)}</span>`
    : `Projeção da objetiva: ainda sem base. Só ${pj.disciplinasMedidas} de ${pj.disciplinasTotal} disciplinas têm medida
       (${ALVO_AMOSTRA_MIN} primeiras tentativas em ${ALVO_ASSUNTOS_MIN} assuntos). A projeção aparece quando metade do edital estiver medida.`;
  return `<div class="card pe-alvo" style="margin-bottom:16px">
    <h3>🎯 Seu alvo: ${escapeHtml(ed.curto || ed.id)}${ed.cargoAplicado ? " · " + escapeHtml(ed.cargoAplicado) : ""}
      <span class="hint">${ed.versaoEdital ? `edital na versão de ${new Date(ed.versaoEdital + "T00:00:00").toLocaleDateString("pt-BR")}, ` : ""}${r.formato === "ME" ? `múltipla escolha A–E, sem desconto` : "Certo/Errado"}</span></h3>
    ${ed.cargosDetalhe ? seletorCargoAlvo(ed, false) : ""}
    <div class="pe-prog-nums" style="margin:8px 0">
      <span class="tag bad" title="Abaixo disso, eliminado">Piso: ${r.piso}/${r.itens}</span>
      <span class="tag accent" title="${escapeHtml(r.fonte || "")}">Meta: ${r.meta}/${r.itens} · ${escapeHtml(r.rotulo)}</span>
      ${r.formato === "ME" ? `<span class="tag" title="Saída de um modelo: fração do conteúdo que você precisa dominar, contando o chute de 1 em ${Math.round(1 / r.chute)} no resto">domínio exigido ≈ ${pct(r.dominioMeta)} (modelo)</span>` : ""}
    </div>
    ${r.aprovadosObjetiva ? `<div class="hint">O piso só evita a eliminação direta. Para ter a redação corrigida, é preciso estar entre os ${mil(r.aprovadosObjetiva)} mais bem classificados na objetiva, somadas todas as listas (item 8.11.7).</div>` : ""}
    ${r.descontoPorErro ? "" : `<div class="hint">Nesta prova o erro não desconta e o branco vale zero: <b>nunca deixe questão em branco</b>.</div>`}
    <div class="pe-ritmo ${pj.confiavel ? (pj.chancePiso >= 0.9 ? "ok" : "bad") : ""}" style="margin-top:10px">${projecaoHtml}</div>
    <div class="table-wrap" style="margin-top:10px"><table class="tbl">
      <thead><tr><th>Disciplina</th><th class="num" title="ESTIMATIVA: contagem da prova de 2023; o edital de 2026 fixa só 20 + 40">Questões na prova (≈)</th><th>Estado</th><th class="num">Seu nível</th><th class="num">Déficit</th></tr></thead>
      <tbody>${linhas}</tbody>
    </table></div>
    <div class="hint" style="margin-top:6px">Nível = primeira tentativa em questões novas, nas ${ALVO_JANELA_N} mais recentes (ou nos últimos ${ALVO_JANELA_DIAS} dias); revisão e respostas de menos de 3 s não contam. Em Certo/Errado, o branco vale meio ponto (o chute que você deixou de dar). O reforço só liga com ${ALVO_AMOSTRA_MIN} respostas em ${ALVO_ASSUNTOS_MIN} assuntos.</div>
    ${semQuestoes.length ? `<div class="pe-hoje-sugestao">📚 Sem questões no app: ${semQuestoes.map(d => `<b>${escapeHtml(d.rotulo)}</b> (${d.itens} na prova)`).join(", ")}. Estude por material e lei seca; essas disciplinas entram na projeção valendo o chute.</div>` : ""}
    ${avisos.length ? `<ul class="hint" style="margin:8px 0 0 18px">${avisos.map(t => `<li>${escapeHtml(t)}</li>`).join("")}</ul>` : ""}
    ${disc ? `<div class="pe-hoje-sugestao">✍️ Redação: ${disc.pontos} pontos, mínimo ${disc.minimo} (abaixo disso, eliminado)${disc.linhas ? `, até ${disc.linhas} linhas` : ""}. Soma com a objetiva na nota final; cada erro de português desconta 6 ÷ linhas escritas, então texto curto perde mais. O app não corrige texto: escreva sobre segurança pública ao menos uma vez por semana, com hora marcada, e duas por semana no último mês.</div>` : ""}
    <details style="margin-top:8px"><summary>Ajustar meta</summary>${editorMeta}</details>
    ${typeof compromissoHtml === "function" ? compromissoHtml(ed) : ""}
  </div>`;
}
function salvarMetaAcertos(valor) {
  const ed = editalDoFoco();
  if (!ed) return;
  const v = valor === null ? null : Number(document.getElementById("alvo-meta-input")?.value);
  gravarPrefsAlvo(ed.id, { ...lerPrefsAlvo(ed.id), metaAcertos: Number.isFinite(v) ? v : null });
  renderPlanoEstudo();
}

function renderPlanoEstudo() {
  const plano = planoEstudoDirigido();
  const statusCls = { naoIniciada: "idle", aferindo: "idle", risco: "bad", atencao: "warn", dominada: "ok" };
  const statusIco = { naoIniciada: "○", aferindo: "◐", risco: "✖", atencao: "⚠", dominada: "✔" };

  const encerrada = plano.fase.id === "encerrada";
  const editorData = `<form class="pe-sem-data" onsubmit="salvarDataProva();return false;">
    <label class="f">Data da sua prova
      <input type="date" id="pe-data-input" required min="${new Date().toLocaleDateString("sv-SE")}" value="${escapeHtml(encerrada ? "" : plano.dataProva || "")}"></label>
    <button class="btn small" type="submit">Salvar data</button>
    ${APP_STATE.config.dataProva ? `<button class="btn ghost small" type="button" onclick="limparDataProva()">${editalDoFoco()?.dataProva ? "Voltar à data do edital" : "Remover data"}</button>` : ""}
  </form>`;
  const contagemHtml = plano.dataProva
    ? `${encerrada ? "" : `<div class="pe-contagem">
        <div class="pe-dias ${plano.diasRestantes <= 7 ? "urgente" : ""}">${plano.diasRestantes}</div>
        <div class="pe-dias-lbl">dia${plano.diasRestantes === 1 ? "" : "s"} até a prova</div>
      </div>`}
      <div class="hint">${APP_STATE.config.dataProva ? "Data escolhida" : "Data do edital"} · ${new Date(plano.dataProva + "T00:00:00").toLocaleDateString("pt-BR")}</div>
      <details${encerrada ? " open" : ""}><summary>${encerrada ? "Escolher nova data" : "Alterar data"}</summary>${editorData}</details>`
    : editorData;
  const calendarioHtml = `<div class="card" style="margin-bottom:16px">
    <h3>📅 ${encerrada ? "Prova encerrada" : "Contagem regressiva"}</h3>
    ${contagemHtml}
    <div class="pe-fase pe-fase-${plano.fase.id}">
      <span class="pe-fase-nome">Fase: ${plano.fase.nome}</span>
      <span class="pe-fase-desc">${plano.fase.desc}</span>
    </div>
  </div>`;

  const modoBadge = { revisar: '<span class="tag warn">↻ revisar erros</span>', explorar: '<span class="tag">＋ conteúdo novo</span>' };
  const modoBottom = it => it.modo === "revisar"
    ? `${it.erros} ${it.erros === 1 ? "questão errada para revisar" : "questões erradas para revisar"}`
    : `${it.novas} ${it.novas === 1 ? "questão não explorada" : "questões não exploradas"}`;
  const modoBtn = it => it.modo === "revisar" ? "Revisar erros →" : "Estudar agora →";

  /* Card de progresso (item 4) + linha de ritmo (item 3). */
  const pg = plano.progresso;
  const rt = plano.ritmo;
  const coberturaPct = Math.round(pg.cobertura * 100);
  const ritmoHtml = rt ? (rt.noRitmo
    ? `<div class="pe-ritmo ok">✓ No ritmo: com ${plano.metaDiaria} questões/dia, você cobre as ${rt.novasRestantes} não vistas, já contando as revisões, em ~${rt.diasParaCobrir} dia${rt.diasParaCobrir === 1 ? "" : "s"}, dentro do prazo.</div>`
    : `<div class="pe-ritmo bad">⚠ Fora do ritmo: no passo atual (${plano.metaDiaria}/dia) as ${rt.novasRestantes} não vistas levariam ~${rt.diasParaCobrir} dias, mas faltam ${plano.diasRestantes}. Para cobrir tudo, faça ~${rt.ritmoNecessario}/dia — ou priorize pelo peso e aceite deixar o menos cobrado de fora.</div>`)
    : "";
  const progressoHtml = pg.total ? `
  <div class="card pe-progresso" style="margin-bottom:16px">
    <h3>📈 Sua trajetória</h3>
    <div class="pe-prog-top">
      <span class="pe-prog-pct">${coberturaPct}%</span>
      <span class="hint">do banco já visto ao menos uma vez · ${pg.vistas} de ${pg.total} questões</span>
    </div>
    <div class="gami-bar" style="margin-top:8px"><i style="width:${coberturaPct}%"></i></div>
    <div class="pe-prog-nums">
      <span class="tag ${pg.emRisco ? "bad" : ""}">${pg.emRisco} em risco</span>
      <span class="tag ${pg.dominadas ? "ok" : ""}">${pg.dominadas} dominada${pg.dominadas === 1 ? "" : "s"}</span>
    </div>
    ${ritmoHtml}
  </div>` : "";

  if (encerrada) {
    const depoisHtml = typeof cardDepoisDaProvaHtml === "function" ? cardDepoisDaProvaHtml(plano) : "";
    MAIN().innerHTML = topbar("Plano de Estudo Dirigido", "Seu histórico nesta trilha") + depoisHtml + calendarioHtml + progressoHtml;
    return;
  }

  /* Card da meta do dia. É o primeiro da tela por ser a única resposta que
     o candidato precisa antes de qualquer outra: quantas já fiz hoje e
     quantas faltam. Antes disso, a cota por disciplina aparecia sem placar
     nenhum e não dava para saber se o dia estava cumprido. */
  const hj = plano.hoje;
  const podeFechar = plano.fila.length > 0;
  const revisoesNaFila = plano.fila.filter(q => (APP_STATE.respostas[q.id] || []).length).length;
  const streakAtual = calcularStreak().atual;
  /* Ritmo necessário só vira sugestão quando de fato aperta o passo atual —
     oferecer "ajuste para 9/dia" a quem já faz 14 seria ruído. */
  const sugestaoRitmo = plano.ritmo && !plano.ritmo.noRitmo && plano.ritmo.ritmoNecessario > hj.meta && plano.ritmo.ritmoNecessario <= META_DIARIA_MAX
    ? plano.ritmo.ritmoNecessario : null;
  const taxaHoje = hj.taxa === null ? null : Math.round(hj.taxa * 100);
  const metaDiaHtml = `
  <div class="card pe-hoje ${hj.cumprida ? "cumprida" : ""}" style="margin-bottom:16px">
    <h3>🎯 Meta de hoje</h3>
    <div class="pe-hoje-top">
      <div class="pe-hoje-placar">
        <b>${hj.feitas}</b><span class="pe-hoje-sep">/</span><span class="pe-hoje-meta">${hj.meta}</span>
      </div>
      <div class="pe-hoje-txt">
        <div class="pe-hoje-falta">${hj.cumprida
          ? `✓ Meta batida${hj.feitas > hj.meta ? ` — e você passou ${hj.feitas - hj.meta}` : ""}.`
          : `Faltam <b>${hj.restantes}</b> ${hj.restantes === 1 ? "questão" : "questões"} para fechar o dia.`}</div>
        <div class="hint">${hj.feitas === 0
          ? "Nenhuma questão respondida hoje nesta trilha."
          : `Hoje: ${hj.acertos} ${hj.acertos === 1 ? "certa" : "certas"} · ${hj.erros} ${hj.erros === 1 ? "errada" : "erradas"}${hj.brancos ? ` · ${hj.brancos} em branco` : ""}${taxaHoje === null ? "" : ` · ${taxaHoje}% de acerto`}`}</div>
      </div>
    </div>
    <div class="gami-bar" style="margin-top:10px"><i style="width:${hj.pct}%"></i></div>
    <div class="pe-hoje-acoes">
      ${hj.cumprida
        ? `<button class="btn ghost small" onclick="iniciarMetaDoDia()" ${podeFechar ? "" : "disabled"}>Continuar estudando →</button>`
        : `<button class="btn small" onclick="iniciarMetaDoDia()" ${podeFechar ? "" : "disabled"}>▶ Fazer ${podeFechar ? `as ${plano.fila.length}` : "as"} que faltam</button>`}
      <button class="btn ghost small" onclick="abrirEditorMetaDiaria()">Ajustar meta (${hj.meta}/dia)</button>
    </div>
    ${revisoesNaFila && !hj.cumprida
      ? `<div class="hint" style="margin-top:8px">Nesta fila: ${revisoesNaFila} ${revisoesNaFila === 1 ? "questão já vista" : "questões já vistas"} para rever, com prioridade para os erros, e ${plano.fila.length - revisoesNaFila} de conteúdo novo, misturadas. As revisões podem passar da cota de uma disciplina.</div>` : ""}
    ${!podeFechar && !hj.cumprida
      ? `<div class="hint" style="margin-top:8px">Sem questões pendentes nas disciplinas prioritárias para montar a fila — use a revisão abaixo ou o Simulado Adaptativo.</div>` : ""}
    ${sugestaoRitmo
      ? `<div class="pe-hoje-sugestao">Para ver todas as questões novas do banco até a prova, já contando as revisões, seriam <b>${sugestaoRitmo}/dia</b>. Não é preciso ver todas.
         <a href="#" onclick="definirMetaDiaria(${sugestaoRitmo});renderPlanoEstudo();return false;">Adotar esse ritmo</a></div>` : ""}
    ${hj.feitas === 0 && streakAtual > 0
      ? `<div class="pe-hoje-sugestao">🔥 Sua sequência de ${streakAtual} dia${streakAtual === 1 ? "" : "s"} se mantém com pelo menos uma questão hoje.</div>` : ""}
  </div>`;

  /* Card de revisão do dia — só aparece se há o que revisar. */
  const revisaoHtml = (plano.totalErros > 0 || plano.devidasSRS > 0) ? `
  <div class="card pe-revisao" style="margin-bottom:16px">
    <h3>↻ Revisão de hoje</h3>
    <div class="pe-revisao-nums">
      ${plano.totalErros > 0 ? `<div class="pe-rev-num"><b>${plano.totalErros}</b><span>${plano.totalErros === 1 ? "questão errada" : "questões erradas"} acumulada(s)</span></div>` : ""}
      ${plano.devidasSRS > 0 ? `<div class="pe-rev-num"><b>${plano.devidasSRS}</b><span>vencida(s) na repetição espaçada</span></div>` : ""}
    </div>
    <div class="pe-revisao-acoes">
      ${plano.totalErros > 0 ? `<button class="btn small" onclick="revisarErrosAgora()">Revisar meus erros →</button>` : ""}
      ${plano.devidasSRS > 0 ? `<button class="btn ghost small" onclick="navigate('simulado')">Simulado de revisão (SRS) →</button>` : ""}
    </div>
  </div>` : "";

  MAIN().innerHTML = topbar("Plano de Estudo Dirigido",
    "O que priorizar hoje, cruzando dias até a prova, peso do edital e seu desempenho por disciplina") +
  calendarioHtml + `${typeof cardVesperaHtml === "function" ? cardVesperaHtml(plano) : ""}${cardRetaFinal()}
  ${cardAlvo(plano)}
  ${metaDiaHtml}
  ${progressoHtml}
  ${revisaoHtml}
  <div class="card">
    <h3>📌 Prioridades de hoje <span class="hint">a meta de ${plano.metaDiaria}/dia, redistribuída pelo peso no edital e pelo seu desempenho${plano.metaPersonalizada ? "" : " (valor padrão)"}</span></h3>
    ${plano.foco.length ? plano.foco.map(it => `
      <div class="pe-item ${it.cumprida ? "cumprida" : ""}">
        <div class="pe-item-top">
          <span class="tag ${statusCls[it.statusId]}">${statusIco[it.statusId]} ${escapeHtml(it.statusNome)}</span>
          ${faixaPrioridadeTag(it.disciplina)}
          <span class="tag" title="Peso de estudo desta disciplina: repartição do bloco pela faixa de prioridade. NÃO é previsão de quantos itens a prova terá — o edital define objetos de avaliação, não quota por disciplina.">peso ${it.peso}</span>
          ${modoBadge[it.modo] || ""}
          <b class="pe-disc">${escapeHtml(rotuloDisciplina(editalDoFoco(), it.disciplina))}</b>
          <span class="pe-cota ${it.cumprida ? "ok" : ""}" title="Feitas hoje nesta disciplina / cota do dia">${it.cumprida
            ? `✓ ${it.feitasHoje} hoje`
            : `${it.feitasHoje}/${it.questoesSugeridas} hoje`}</span>
        </div>
        <div class="diag-bar ${statusCls[it.statusId]}"><i style="width:${it.taxa === null ? 100 : Math.round(it.taxa * 100)}%"></i></div>
        <div class="pe-item-bottom">
          <span class="hint">${it.alvoStatusId
            ? (it.taxa === null ? `Nível ainda sem medida: precisa de ${ALVO_AMOSTRA_MIN} primeiras tentativas em ${ALVO_ASSUNTOS_MIN} assuntos` : `nível ${Math.round(it.taxa * 100)}%${it.fonteNivel === "CE-convertido" ? " (C/E convertido, hipótese)" : ""} · meta ${Math.round(plano.alvo.regua.rMeta * 100)}%`)
            : it.taxa === null ? "A faixa exige 4 questões julgadas na primeira tentativa em 2 assuntos" : Math.round(it.taxa * 100) + "% de acerto (taxa suavizada)"} · ${modoBottom(it)} · ${it.cumprida ? "cota do dia cumprida" : `${it.restantesHoje === 1 ? "falta 1" : `faltam ${it.restantesHoje}`} para a cota`}</span>
          <button class="btn ghost small" onclick="estudarDisciplinaAgora('${it.disciplina}','${it.modo}')">${modoBtn(it)}</button>
        </div>
      </div>`).join("")
    : plano.devidasSRS > 0
      ? `<div class="empty"><div class="big">↻</div>Sem novas nem erros pendentes — mas você tem <b>${plano.devidasSRS}</b> questão(ões) vencida(s) na repetição espaçada. Faça o simulado de revisão (SRS) acima para não esquecer o que já domina.</div>`
      : plano.fase.id === "reta"
        ? `<div class="empty"><div class="big">✅</div>Nada pendente para revisar hoje. Você está com tudo em dia para a reta final — mantenha o descanso e revise pontos-chave.</div>`
        : `<div class="empty"><div class="big">🎉</div>Você já explorou todo o banco disponível e não há erros nem revisões pendentes. Continue mantendo o ritmo pelo Simulado Adaptativo!</div>`}
    ${plano.totalDisciplinasPendentes > plano.foco.length ? `<div class="hint" style="margin-top:10px">+ ${plano.totalDisciplinasPendentes - plano.foco.length} outra(s) disciplina(s) pendente(s), de menor prioridade agora.</div>` : ""}
  </div>
  ${AVISO_ESTATISTICO}`;
}

/* ================================================================
   ESTRATÉGIAS (Módulo 10)
   ================================================================ */
let estrategiaCat = null; /* null = todas as categorias */
function setEstrategiaCat(cat) { estrategiaCat = cat || null; renderEstrategias(); }

/* Bloco da questão-exemplo com o recorte da estratégia já destacado —
   é a demonstração central da aba: mostra, no texto real do item, qual
   oração dispara a técnica. */
function exemploEstrategiaHtml(e) {
  const q = QUESTOES.find(x => x.id === e.exemplo);
  if (!q) return "";
  const liberada = questaoLiberada(q);
  const gabTxtEx = rotuloResposta(q, q.gabarito);
  const gabOk = q.gabarito === "C";
  return `<div class="estr-exemplo">
    <div class="ee-head">
      <span class="tag accent">${q.id}</span>
      <span class="tag">${escapeHtml(q.disciplina)}</span>
      <span class="tag">${escapeHtml(q.assunto)}</span>
      <span class="tag ${formatoDaQuestao(q) === "ME" ? "accent" : gabOk ? "ok" : "bad"}">gabarito: ${escapeHtml(gabTxtEx)}</span>
    </div>
    <blockquote class="ee-enunciado">${marcarTrechoEstrategia(q.enunciado, e.trecho, "Trecho que materializa a estratégia")}</blockquote>
    <p class="ee-porque"><b>Por que este trecho:</b> ${escapeHtml(e.porqueTrecho)}</p>
    ${liberada
      ? `<button class="btn ghost small" onclick="verExemploEstrategia('${e.id}')">Resolver esta questão no banco →</button>`
      : `<p class="ee-bloqueio">🔒 Esta questão faz parte do banco completo. <a href="#" onclick="navigate('planos');return false;">Ver planos</a> para resolvê-la com comentário e estratégias da banca.</p>`}
  </div>`;
}

/* Cada estratégia é um <details> fechado: as 16 técnicas somavam mais de
   23.000px de rolagem no celular, o equivalente a ~29 telas. Fechadas,
   viram uma lista escaneável e o candidato abre só a que interessa —
   mesmo padrão já usado no bloco "Engenharia cognitiva" das questões. */
function estrategiaCardHtml(e) {
  const dnas = (e.contraDNA || []).map(slug => DNA_BANCA.find(d => d.slug === slug)).filter(Boolean);
  return `<details class="estrategia">
    <summary class="estr-top">
      <h4>✦ ${escapeHtml(e.nome)}</h4>
      ${dnas.map(d => `<span class="tag dna" title="${escapeHtml(d.desc)}">neutraliza: ${escapeHtml(d.nome)}</span>`).join("")}
    </summary>
    <p class="estr-desc">${escapeHtml(e.desc)}</p>

    <div class="estr-bloco padrao">
      <b>📐 Padrão observado nas provas</b>
      <p>${escapeHtml(e.padrao)}</p>
    </div>

    <div class="estr-bloco">
      <b>▸ Como aplicar</b>
      <ol class="estr-passos">${e.passos.map(p => `<li>${escapeHtml(p)}</li>`).join("")}</ol>
    </div>

    <div class="estr-duo">
      <div class="estr-bloco ganho"><b>✔ O que você ganha</b><p>${escapeHtml(e.ganho)}</p></div>
      <div class="estr-bloco risco"><b>⚠ Quando a técnica falha</b><p>${escapeHtml(e.armadilha)}</p></div>
    </div>

    <div class="aplicar">Quando aplicar: ${escapeHtml(e.aplicar)}</div>
    ${e.exemplo ? exemploEstrategiaHtml(e) : ""}
  </details>`;
}

/* Etiqueta da faixa de prioridade da disciplina na trilha escolhida.
   Devolve "" quando a trilha não tem faixas declaradas — só a PC-AL tem,
   porque só ela foi objeto do relatório consolidado. */
function faixaPrioridadeTag(disciplina) {
  const ed = editalDoFoco();
  const faixa = ed && ed.prioridade && ed.prioridade[disciplina];
  if (!faixa) return "";
  const cls = faixa.startsWith("S") ? "pri-s" : (faixa.startsWith("A+") ? "pri-a-mais" : "pri-a");
  return `<span class="tag pri ${cls}" title="Faixa de prioridade no Relatório Consolidado CEBRASPE — PC/AL 2026: S++ é o núcleo de prioridade máxima, A/B o de menor peso.">${escapeHtml(faixa)}</span>`;
}

/* O protocolo de resolução: oito perguntas que localizam o ponto de
   ruptura ANTES de o padrão entrar em cena. A ordem importa — a última
   pergunta é a do qualificador, justamente para que o candidato não
   comece por ela e decida a questão pela forma. */
function protocoloResolucaoHtml() {
  const porCod = Object.fromEntries(PONTOS_RUPTURA.map(r => [r.cod, r]));
  return `<div class="card protocolo">
    <h3>◎ Protocolo de resolução — onde o item se rompe</h3>
    <p>A banca costuma preservar o núcleo verdadeiro da proposição e alterar <b>um</b> elemento determinante.
    Resolver é localizar esse elemento. As perguntas abaixo varrem os pontos onde a alteração cabe.</p>
    <ol class="proto-lista">
      ${CHECKLIST_RESOLUCAO.map(c => `<li>
        <b>${escapeHtml(c.p)}</b> <span class="proto-para">${escapeHtml(c.para)}</span>
        <span class="proto-rup">${c.rup.map(r => `<abbr title="${escapeHtml((porCod[r] || {}).nome || r)}">${r}</abbr>`).join(" ")}</span>
      </li>`).join("")}
    </ol>
    <details class="proto-det">
      <summary>Os 12 pontos de ruptura, com um exemplo do banco em cada</summary>
      <div class="rup-grade">
        ${PONTOS_RUPTURA.map(r => `<div class="rup-item">
          <div class="rup-cab"><span class="rup-cod">${r.cod}</span> <b>${escapeHtml(r.nome)}</b></div>
          <div class="rup-perg">${escapeHtml(r.pergunta)}</div>
          <div class="rup-desc">${escapeHtml(r.desc)}</div>
          <button class="btn-link rup-ex" onclick="abrirQuestaoPorId('${r.exemplo}')">ver ${r.exemplo} no banco →</button>
        </div>`).join("")}
      </div>
    </details>
    <p class="regra-ouro"><b>${escapeHtml(REGRA_DE_OURO.texto)}</b> ${escapeHtml(REGRA_DE_OURO.detalhe)}</p>
  </div>`;
}

/* O contrapeso da biblioteca de estratégias: o que NÃO funciona, e a
   medição que derruba cada crença. Sem isso, uma tela cheia de padrões
   convida exatamente ao erro que o sistema deveria evitar. */
function heuristicasRejeitadasHtml() {
  return `<div class="card heur-rej">
    <h3>⊘ Heurísticas que não se sustentam</h3>
    <p>Todo cursinho repete alguma destas. Cada uma foi testada contra gabaritos oficiais — e nenhuma sobreviveu
    como <b>decisão</b>. Onde o número aparece, ele é auditável e vem do corpus indicado.</p>
    ${HEURISTICAS_REJEITADAS.map(h => `<div class="heur-item">
      <div class="heur-cab">
        <span class="heur-nome">${escapeHtml(h.heuristica)}</span>
        <span class="heur-status heur-${h.status.includes("NÃO") ? "nv" : "rej"}">${escapeHtml(h.status)}</span>
      </div>
      <div class="heur-med"><b>O que medimos:</b> ${escapeHtml(h.medicao)}</div>
      ${h.ressalva ? `<div class="heur-res"><b>Ressalva:</b> ${escapeHtml(h.ressalva)}</div>` : ""}
      <div class="heur-uso"><b>Uso permitido:</b> ${escapeHtml(h.usoPermitido)}</div>
    </div>`).join("")}
  </div>`;
}

function renderEstrategias() {
  const cats = estrategiaCat ? ESTRATEGIA_CATEGORIAS.filter(c => c.id === estrategiaCat) : ESTRATEGIA_CATEGORIAS;
  const nTotal = ESTRATEGIAS.length;
  const nExemplos = ESTRATEGIAS.filter(e => e.exemplo).length;

  MAIN().innerHTML = topbar("Estratégias CEBRASPE",
    `${nTotal} técnicas de resolução derivadas de padrões recorrentes da banca — com o trecho exato que dispara cada uma`) +
  `<div class="card estr-intro">
    <h3>🔬 Como esta biblioteca foi construída</h3>
    <p>Cada técnica abaixo parte de um <b>comportamento recorrente e verificável</b> nas provas CEBRASPE de domínio público
    (cadernos e gabaritos oficiais divulgados pela banca). Para cada uma você encontra o padrão explorado, o procedimento
    de aplicação, o ganho esperado e — igualmente importante — <b>em que situação a própria técnica falha</b>.</p>
    <p>Em ${nExemplos} das ${nTotal} estratégias há uma questão-exemplo do banco com o <mark class="trecho-estrategia">trecho
    destacado</mark> que materializa o padrão: é ali que a banca age.</p>
    <p class="hint">Os percentuais de incidência são estimativas do QuestLab a partir do perfil histórico da banca —
    servem para priorizar estudo, não como previsão de prova.</p>
  </div>

  ${protocoloResolucaoHtml()}
  ${heuristicasRejeitadasHtml()}

  <div class="estr-filtros">
    <button class="chip ${!estrategiaCat ? "active" : ""}" onclick="setEstrategiaCat(null)">Todas (${nTotal})</button>
    ${ESTRATEGIA_CATEGORIAS.map(c => {
      const n = ESTRATEGIAS.filter(e => e.categoria === c.id).length;
      return `<button class="chip ${estrategiaCat === c.id ? "active" : ""}" onclick="setEstrategiaCat('${c.id}')">${c.ico} ${escapeHtml(c.nome)} (${n})</button>`;
    }).join("")}
  </div>

  ${cats.map(c => {
    const lista = ESTRATEGIAS.filter(e => e.categoria === c.id);
    if (!lista.length) return "";
    return `<div class="card estr-cat">
      <h3>${c.ico} ${escapeHtml(c.nome)}</h3>
      <p class="hint estr-cat-desc">${escapeHtml(c.desc)}</p>
      ${lista.map(estrategiaCardHtml).join("")}
    </div>`;
  }).join("")}`;
}

/* Abre uma questão qualquer no Banco pelo ID. Mesmo caminho de
   verExemploEstrategia(), sem o destaque de trecho — usado pelos
   exemplos dos pontos de ruptura. */
function abrirQuestaoPorId(id) {
  const q = QUESTOES.find(x => x.id === id);
  if (!q) return;
  if (!questaoLiberada(q)) { navigate("planos"); return; }

  destaqueEstrategia = null;
  bancoFiltros = { disciplina: q.disciplina, assunto: q.assunto };
  bancoListaCache = null;
  const idx = listaBancoAtual().findIndex(x => x.id === q.id);
  bancoIndice = idx >= 0 ? idx : 0;
  bancoPagina = idx >= 0 ? Math.floor(idx / tamanhoPaginaBanco()) : 0;
  navigate("banco");
}

/* Abre a questão-exemplo no Banco com o trecho da estratégia destacado. */
function verExemploEstrategia(idEstrategia) {
  const e = ESTRATEGIAS.find(x => x.id === idEstrategia);
  if (!e || !e.exemplo) return;
  const q = QUESTOES.find(x => x.id === e.exemplo);
  if (!q) return;
  if (!questaoLiberada(q)) { navigate("planos"); return; }

  destaqueEstrategia = { qid: q.id, trecho: e.trecho, estrategia: e };
  bancoFiltros = { disciplina: q.disciplina, assunto: q.assunto };
  const idx = listaBancoAtual().findIndex(x => x.id === q.id);
  bancoIndice = idx >= 0 ? idx : 0;
  bancoPagina = idx >= 0 ? Math.floor(idx / tamanhoPaginaBanco()) : 0;
  navigate("banco");

  if (bancoModoVisual !== "unica") {
    setTimeout(() => {
      const el = document.getElementById("qc-" + q.id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  }
}

/* ================================================================
   PERFIL DO ESTUDANTE (Módulo 8)
   ================================================================ */
async function submitAtivarConvitePerfil() {
  const codigo = $("#perfil-convite-input").value.trim();
  const msg = $("#perfil-convite-msg");
  const btn = $("#perfil-convite-btn");
  if (!codigo) { msg.style.color = "var(--bad)"; msg.textContent = "Informe um código de convite."; return; }
  const ok = await resgatarConvite(codigo, msg, btn);
  if (ok) renderPerfil();
}
/* ================================================================
   DESEMPENHO (Atlas de prova)
   Responde duas perguntas antes de qualquer tabela — "em que melhorei?" e
   "o que vale revisar agora?" — e separa inéditas (aprendizado) de
   repetições (memória do item). Recompensas com papéis distintos: XP mede
   prática, medalha mede retenção, troféu mede colocação em campeonato.
   Conquistas históricas são globais. A próxima medalha depende das
   questões disponíveis no plano e na trilha ativa.
   ================================================================ */
let desempFiltro = { dias: 28, disciplina: "", sel: null };
const DS_PEQUENA = 10;   /* menos inéditas que isto: amostra pequena */
const DS_COMPARA = 15;   /* mínimo em cada período para dizer "melhorou" */

function dsPct([a, n]) { return n ? Math.round((a / n) * 100) : 0; }
function dsData(t) { return new Date(t).toLocaleDateString("pt-BR", { day: "2-digit", month: "2-digit" }); }
function dsDelta(d) {
  if (d === null || d === undefined) return `<span class="ds-sem">sem comparação</span>`;
  const s = d > 0 ? "+" : d < 0 ? "−" : "";
  return `<span class="ds-delta ${d >= 0 ? "up" : "down"}">${s}${Math.abs(d)} p.p.</span>`;
}
function setDesempFiltro(campo, valor) {
  desempFiltro = { ...desempFiltro, [campo]: campo === "dias" ? +valor : valor, sel: campo === "sel" ? valor : desempFiltro.sel };
  renderDesempenho();
  if (campo === "sel") { const d = $("#ds-detalhe"); if (d) d.scrollIntoView({ behavior: "smooth", block: "start" }); }
}
function estudarAssunto(disciplina, assunto) {
  bancoFiltros = { formato: bancoFiltros.formato || formatoPadrao(), disciplina, assunto, somenteNaoRespondidas: true };
  bancoListaCache = null; bancoIndice = 0; bancoPagina = 0;
  bancoModoVisual = "unica";
  navigate("banco");
}

async function abrirEnvelopeAtlasDoDesempenho() {
  await navigate('dashboard');
  const envelope = document.getElementById("envelope-atlas");
  if (envelope) {
    envelope.tabIndex = -1;
    envelope.focus({ preventScroll: true });
    envelope.scrollIntoView({ block: "start" });
  }
}

function renderDesempenho() {
  const agora = Date.now(), dia = 864e5, f = desempFiltro;
  const todas = desempenhoPorAssunto({ agora, dias: f.dias });
  const disciplinas = [...new Set(todas.map(r => r.disciplina))].sort((a, b) => a.localeCompare(b, "pt-BR"));
  const linhas = f.disciplina ? todas.filter(r => r.disciplina === f.disciplina) : todas;
  const rotPeriodo = { 7: "Última semana", 28: "Últimas 4 semanas", 3650: "Desde o início" }[f.dias] || `${f.dias} dias`;
  const periodoTxt = f.dias >= 3650 ? "desde o início" : `${dsData(agora - f.dias * dia)} – ${dsData(agora)}`;

  const melhorou = linhas.filter(r => r.ined[1] >= DS_COMPARA && r.inedAnt[1] >= DS_COMPARA && r.delta > 0)
    .sort((a, b) => b.delta - a.delta)[0];
  const revisar = linhas.filter(r => r.ined[1] >= DS_PEQUENA)
    .sort((a, b) => (a.delta ?? 0) - (b.delta ?? 0) || a.pct - b.pct)[0];
  const sel = linhas.find(r => r.disciplina + "|" + r.assunto === f.sel) || revisar || linhas[0];

  const med = medalhasRetencao({ agora });
  const ultimaMed = med.conquistadas[0];
  const xpP = detalharXP({ desde: f.dias >= 3650 ? -Infinity : agora - f.dias * dia });
  const xpTotal = calcularXP();
  const nivel = patenteAtual();
  const R = XP_REGRA;

  const perguntaMelhorou = melhorou
    ? `<div class="ds-grande">${escapeHtml(melhorou.assunto)}</div>
       <p class="tnum">Inéditas: ${melhorou.inedAnt[0]} de ${melhorou.inedAnt[1]} (${melhorou.pctAnt}%) no período anterior → ${melhorou.ined[0]} de ${melhorou.ined[1]} (${melhorou.pct}%) agora. Só entra assunto com ≥ ${DS_COMPARA} inéditas em cada período.</p>
       <button class="btn ghost small" onclick="setDesempFiltro('sel', ${JSON.stringify(melhorou.disciplina + "|" + melhorou.assunto).replace(/"/g, "&quot;")})">Ver evolução</button>`
    : `<p class="ds-vazio">Ainda não há assunto com ${DS_COMPARA} inéditas em cada período para comparar. Continue respondendo inéditas: a comparação aparece sozinha.</p>`;
  const perguntaRevisar = revisar
    ? `<div class="ds-grande">${escapeHtml(revisar.assunto)}</div>
       <p class="tnum">Inéditas: ${revisar.ined[0]} de ${revisar.ined[1]} (${revisar.pct}%) no período${revisar.delta !== null ? `, ${revisar.delta < 0 ? `${Math.abs(revisar.delta)} p.p. abaixo` : revisar.delta > 0 ? `${revisar.delta} p.p. acima` : "igual"} do período anterior` : ""}. ${escapeHtml(revisar.disciplina)}.</p>
       <button class="btn small" onclick="estudarAssunto(${JSON.stringify(revisar.disciplina).replace(/"/g, "&quot;")}, ${JSON.stringify(revisar.assunto).replace(/"/g, "&quot;")})">Fazer inéditas de ${escapeHtml(revisar.assunto)}</button>`
    : `<p class="ds-vazio">Nenhum assunto com ${DS_PEQUENA} inéditas no período ainda. Abaixo disso, a taxa oscila demais para orientar a revisão.</p>`;

  const semanasRot = Array.from({ length: 8 }, (_, i) => dsData(agora - (8 - i) * 7 * dia + dia));
  const detalhe = sel ? `
    <span class="q-rot">Evolução em inéditas, por semana</span>
    <h3 class="ds-det-h">${escapeHtml(sel.assunto)} <span class="hint">${escapeHtml(sel.disciplina)}</span></h3>
    <p class="tnum ds-sub">${sel.ined[0]} de ${sel.ined[1]} inéditas (${sel.pct}%) · ${sel.rep[0]} de ${sel.rep[1]} repetições, fora do gráfico · ${periodoTxt}</p>
    <div class="ds-graf" role="img" aria-label="Taxa de acerto em inéditas por semana: ${sel.semanas.map((s, i) => `${semanasRot[i]}, ${s[0]} de ${s[1]}`).join("; ")}">
      ${sel.semanas.map((s, i) => `<div class="ds-col${i === 4 ? " corte" : ""}"><b class="tnum">${s[1] ? dsPct(s) + "%" : "—"}</b><i class="${s[1] && s[1] < 5 ? "peq" : ""}" style="height:${s[1] ? Math.max(4, dsPct(s) * 1.3) : 0}px"></i><span class="tnum">${s[0]}/${s[1]}</span></div>`).join("")}
    </div>
    <div class="ds-graf-leg" aria-hidden="true">${semanasRot.map(s => `<span>${s}</span>`).join("")}</div>
    <p class="hint">Linha tracejada: à esquerda, as 4 semanas anteriores; à direita, as 4 últimas. Barras listradas: semana com menos de 5 inéditas, que não sustenta conclusão sozinha.</p>
    <div style="margin-top:12px"><button class="btn small" onclick="estudarAssunto(${JSON.stringify(sel.disciplina).replace(/"/g, "&quot;")}, ${JSON.stringify(sel.assunto).replace(/"/g, "&quot;")})">Fazer inéditas deste assunto</button></div>` : "";

  const medalhaSvg = `<svg width="72" height="82" viewBox="0 0 84 96" role="img" aria-label="Medalha de cobre com uma lente sobre uma linha de texto">
      <path d="M28 0h10l6 22H34zM46 0h10l-6 22H40z" fill="#113E40"/>
      <circle cx="42" cy="56" r="34" fill="#C98A5B"/><circle cx="42" cy="56" r="34" fill="none" stroke="#6E3714" stroke-width="3"/>
      <circle cx="42" cy="56" r="26" fill="#F3ECDD" stroke="#8A4519" stroke-width="2"/>
      <path d="M22 50h40M22 58h18M50 58h12M22 66h40" stroke="#9AA6A1" stroke-width="3" stroke-linecap="round"/>
      <circle cx="45" cy="58" r="9" fill="#FBF7EE" stroke="#113E40" stroke-width="3"/><path d="M40 58h10" stroke="#113E40" stroke-width="3" stroke-linecap="round"/>
      <path d="M51 64l7 7" stroke="#113E40" stroke-width="4" stroke-linecap="round"/></svg>`;
  const pend = med.emAndamento[0];
  const meta = med.elegiveis[0];
  const historicoMedalha = ultimaMed
    ? `<div class="ds-med">${medalhaSvg}<div><div class="ds-tipo">Medalha de retenção</div><div class="ds-nome">${escapeHtml(ultimaMed.assunto)} · retenção consolidada</div></div></div>
       <p class="ds-motivo">Em ${dsData(ultimaMed.d1)} você acertou ${ultimaMed.a1} de 10 inéditas de ${escapeHtml(ultimaMed.assunto)}. Em ${dsData(ultimaMed.d2)}, ${Math.round((ultimaMed.d2 - ultimaMed.d1) / dia)} dias depois, acertou ${ultimaMed.a2} de 5 inéditas novas do mesmo assunto.</p>
       ${med.conquistadas.length > 1 ? `<p class="hint">Você tem ${med.conquistadas.length} medalhas de retenção: ${med.conquistadas.slice(1, 6).map(m => escapeHtml(m.assunto)).join(", ")}${med.conquistadas.length > 6 ? "…" : ""}.</p>` : ""}`
    : "";
  const objetivoMedalha = pend
      ? `<p class="ds-motivo">Primeira etapa cumprida em <b>${escapeHtml(pend.assunto)}</b>: ${pend.a1} de 10 inéditas em ${dsData(pend.d1)}. O teste de retenção abre em ${dsData(pend.abre)} e fecha em ${dsData(pend.fecha)}: acerte 4 das 5 primeiras inéditas do assunto nessa janela${pend.feitas ? ` (até agora: ${pend.acertos} de ${pend.feitas})` : ""}.</p>`
      : meta ? `<p class="ds-motivo">Próxima medalha em <b>${escapeHtml(meta.assunto)}</b> · ${escapeHtml(meta.disciplina)}.</p>`
      : `<button type="button" class="btn small" onclick="abrirEnvelopeAtlasDoDesempenho()">Abrir missões do Atlas</button>`;

  MAIN().innerHTML = topbar("Desempenho",
    "Só questões inéditas medem aprendizado. Repetições aparecem separadas: acertar de novo a mesma questão em poucos dias mede memória do item, não domínio do assunto.") +
  `${escopoBarraHtml()}
  ${ultimaMed ? `<p class="ds-recente"><span class="q-rot">Última recompensa</span> Medalha “${escapeHtml(ultimaMed.assunto)} · retenção consolidada” · <a href="#ds-medalha" class="ds-lnk" onclick="event.preventDefault();const m=document.getElementById('ds-medalha');m.scrollIntoView({behavior:'smooth',block:'start'});m.focus({preventScroll:true});m.classList.remove('destaque');void m.offsetWidth;m.classList.add('destaque')">ver o motivo</a></p>` : ""}
  <div class="ds-perguntas">
    <section class="card" aria-labelledby="dsq1"><h3 id="dsq1">Em que assunto melhorei?</h3>${perguntaMelhorou}</section>
    <section class="card" aria-labelledby="dsq2"><h3 id="dsq2">O que vale revisar agora?</h3>${perguntaRevisar}</section>
  </div>
  <div class="ds-filtros">
    <label class="f">Período<select onchange="setDesempFiltro('dias', this.value)">
      ${[[28, "Últimas 4 semanas"], [7, "Última semana"], [3650, "Desde o início"]].map(([v, t]) => `<option value="${v}" ${f.dias === v ? "selected" : ""}>${t}</option>`).join("")}
    </select></label>
    <label class="f">Disciplina<select onchange="setDesempFiltro('disciplina', this.value)">
      <option value="">Todas da trilha</option>
      ${disciplinas.map(d => `<option ${f.disciplina === d ? "selected" : ""}>${escapeHtml(d)}</option>`).join("")}
    </select></label>
  </div>
  ${medidasHtml({ dias: f.dias, disciplina: f.disciplina, periodo: rotPeriodo })}
  ${linhas.length ? `<div class="ds-tab-wrap"><table class="ds-tab">
    <caption class="sr-only">Desempenho por assunto, ${escapeHtml(rotPeriodo.toLowerCase())}</caption>
    <thead><tr><th scope="col">Assunto</th><th scope="col" class="num">Inéditas</th><th scope="col" class="num">Repetições</th><th scope="col" class="ds-col-tend">vs. período anterior</th></tr></thead>
    <tbody>${linhas.slice(0, 40).map(r => {
      const k = r.disciplina + "|" + r.assunto;
      const peq = r.ined[1] < DS_PEQUENA;
      return `<tr class="${sel && k === sel.disciplina + "|" + sel.assunto ? "sel" : ""}">
        <td><button class="ds-ass" onclick="setDesempFiltro('sel', ${JSON.stringify(k).replace(/"/g, "&quot;")})">${escapeHtml(r.assunto)}</button><span class="ds-disc">${escapeHtml(r.disciplina)}</span></td>
        <td class="num tnum" data-rot="Inéditas">${r.ined[1] ? `${r.ined[0]} de ${r.ined[1]} (${r.pct}%)<span class="ds-barra" aria-hidden="true"><i style="width:${r.pct}%"></i></span>` : "—"}${peq && r.ined[1] ? ' <span class="tag warn ds-peq">amostra pequena</span>' : ""}</td>
        <td class="num tnum" data-rot="Repetições">${r.rep[1] ? `${r.rep[0]} de ${r.rep[1]}` : "—"}</td>
        <td class="ds-col-tend" data-rot="vs. anterior">${dsDelta(r.delta)}</td></tr>`;
    }).join("")}</tbody></table></div>
    <p class="hint">${linhas.length > 40 ? `Mostrando os 40 assuntos com mais inéditas de ${linhas.length}. ` : ""}${escapeHtml(rotPeriodo)} (${periodoTxt}). p.p. = pontos percentuais.</p>
    <section class="card ds-detalhe" id="ds-detalhe" aria-live="polite">${detalhe}</section>`
  : `<div class="card empty"><div class="big">◐</div>Nenhuma resposta no período. Responda questões no Banco ou no Simulado e o desempenho aparece aqui.</div>`}

  <section class="ds-secao" aria-labelledby="ds-rc">
    <h3 id="ds-rc" class="ds-secao-h">Recompensas: o que cada uma mede</h3>
    <div class="ds-recomp">
      <article class="card">
        <h3>XP · prática</h3>
        <p class="ds-papel">Mede quanto você treinou e se voltou para revisar. Fica fora do placar de duelos e campeonatos.</p>
        <table class="ds-conta tnum"><tbody>
          <tr><td>${xpP.acertos} acertos em inéditas × ${R.acerto}</td><td>${xpP.acertos * R.acerto}</td></tr>
          <tr><td>${xpP.erros} erros em inéditas × ${R.erro}</td><td>${xpP.erros * R.erro}</td></tr>
          <tr><td>${xpP.brancos} inéditas em branco × ${R.branco}</td><td>${xpP.brancos * R.branco}</td></tr>
          <tr><td>${xpP.revisoes} revisões corretas após ${R.diasRevisao}+ dias × ${R.revisao}</td><td>${xpP.revisoes * R.revisao}</td></tr>
          <tr><td>${xpP.outras} outras repetições × 0</td><td>0</td></tr>
          <tr class="tot"><td>${xpP.respostas} respostas · ${escapeHtml(rotPeriodo.toLowerCase())}</td><td>${xpP.total.toLocaleString("pt-BR")} XP</td></tr>
        </tbody></table>
        <p class="hint">Inédita conta na primeira decisão confirmada. Confirmar em branco vale ${R.branco} XP, a média entre acerto e erro no C/E. O bônus de revisão vale uma vez por item. Total geral: <b>${xpTotal.toLocaleString("pt-BR")} XP</b> · ${escapeHtml(nivel.nome)}.</p>
      </article>
      <article class="card" id="ds-medalha" tabindex="-1">
        <h3>${ultimaMed || meta ? "Medalha · retenção" : "Missões do Atlas"}</h3>
        ${historicoMedalha}
        ${objetivoMedalha}
        ${meta ? `<p class="hint">São 15 questões do mesmo assunto com IDs e enunciados distintos. Na primeira tentativa, acerte pelo menos 8 de 10 em até 3 dias. Entre 7 e 14 dias depois, acerte pelo menos 4 das 5 primeiras inéditas dessa janela.</p>` : ""}
      </article>
      <article class="card">
        <h3>Troféu · colocação</h3>
        <p class="ds-papel">Mede posição numa competição com regras iguais para todos. Só existe em campeonato.</p>
        <p class="ds-motivo">Nenhum troféu ainda. Ele vem da colocação numa rodada de campeonato, nunca de XP.</p>
      </article>
    </div>
  </section>`;
}

/* Brier Score no Meu Perfil, ao lado do índice de confiança calibrada.
   Sem selo de "bom"/"ruim": o Brier mistura calibração com incerteza (quem
   marca "chute" e acerta 50% está calibrado e soma 0,25). O que diz se a
   confiança prevê o acerto é a comparação por faixa, declarado × real. */
function brierPerfilHtml(g) {
  const geral = calcularBrierScore();
  if (!geral.n) return "";
  const fmt = b => b === null ? "—" : b.toFixed(3).replace(".", ",");
  const pct = v => Math.round(v * 100) + "%";
  const faixa = f => {
    const realPct = Math.round(f.real * 100);
    const declPct = Math.round(f.declarado * 100);
    const dif = realPct - declPct;
    const alerta = f.n >= 5 && f.confianca === 3 && dif <= -10;
    const comp = f.n < 5 ? "poucos dados" : dif === 0 ? "igual ao declarado"
      : `${Math.abs(dif)} p.p. ${dif < 0 ? "abaixo" : "acima"} do declarado`;
    return `<div class="brier-faixa${alerta ? " brier-alerta" : ""}">
      <div class="brier-faixa-cab">
        <span>Marcou <b>${escapeHtml(f.rotulo)}</b> <span class="hint">(alvo ${pct(f.declarado)})</span></span>
        <span class="pct tnum">real ${pct(f.real)} · ${comp} · ${f.n}</span>
      </div>
      <div class="brier-trilha" role="img" aria-label="${escapeHtml(f.rotulo)}: real ${realPct}%, declarado ${declPct}%">
        <span class="brier-real" style="width:${realPct}%"></span>
        <span class="brier-alvo" style="left:${declPct}%" title="Declarado: ${declPct}%"></span>
      </div>
    </div>`;
  };
  const linhas = g.porDisc.map(d => ({ d: d.disciplina, ...calcularBrierScore(d.disciplina) }))
    .filter(x => x.n > 0)
    .sort((a, b) => (b.brier ?? 0) - (a.brier ?? 0));
  return `<div class="card brier-card">
    <div class="brier-topo">
      <div><h3>🎯 Calibração da confiança <span class="hint">trilha atual</span></h3></div>
      <div class="brier-kpi"><span class="brier-rot">Brier Score</span><b class="brier-num tnum">${fmt(geral.brier)}</b><small class="hint">${geral.n} respostas${geral.nivel === "insuficiente" ? ` · mín. ${BRIER_MIN_RESPOSTAS}` : ""}</small></div>
    </div>
    <div class="brier-lista">${geral.faixas.map(faixa).join("")}</div>
    ${errosCertezaHtml()}
    ${linhas.length > 1 ? `<details class="brier-detalhes"><summary>Brier por disciplina (${linhas.length})</summary><div class="brier-disc-lista">${linhas.map(x => `<div class="radar-linha"><span>${escapeHtml(x.d)}</span>
      <span class="pct tnum">${fmt(x.brier)} · ${x.n}</span></div>`).join("")}</div></details>` : ""}
    <p class="hint brier-nota">"Chute" equivale ao acerto ao acaso (50% em Certo/Errado; 20% ou 25% em A–E), "dúvida" a 70% e "certeza" a 95%. O traço vertical indica o percentual declarado; real bem abaixo na faixa "certeza" sinaliza excesso de confiança. O Brier (0 a 1, menor é melhor) também sobe com a incerteza.</p>
  </div>`;
}

/* Quadrantes de tempo por disciplina (engine.js, quadrantesPorDisciplina)
   com a ação do quadrante-problema mais frequente. Os botões levam a uma
   prática concreta: refazer os erros rápidos, revisar os erros lentos no
   Caderno ou um bloco cronometrado para os acertos lentos. */
const QUADRANTE_CORES = { "rapido-certo": "ok", "lento-certo": "warn", "rapido-errado": "peg", "lento-errado": "bad" };
const QUADRANTE_CURTO = { "rapido-certo": "rápido e certo", "lento-certo": "lento e certo", "rapido-errado": "rápido e errado", "lento-errado": "lento e errado" };
function quadrantesPerfilHtml() {
  const lista = quadrantesPorDisciplina();
  if (!lista.length) return "";
  const comDados = lista.filter(d => d.n >= QUADRANTE_MIN_RESPOSTAS);
  const poucos = lista.length - comDados.length;
  const linha = d => {
    const pct = k => Math.round(d.contagem[k] / d.n * 100);
    const pctExato = k => (d.contagem[k] / d.n * 100).toFixed(2);
    const acao = d.foco ? QUADRANTE_ACOES[d.foco] : null;
    const barra = Object.keys(QUADRANTE_CURTO)
      .filter(k => d.contagem[k] > 0)
      .map(k => `<span class="quad-seg ${QUADRANTE_CORES[k]}" style="width:${pctExato(k)}%" title="${QUADRANTE_CURTO[k]}: ${pct(k)}% (${d.contagem[k]})"></span>`)
      .join("");
    return `<div class="quad-disc">
      <div class="quad-cab"><b>${escapeHtml(d.disciplina)}</b> <span class="hint tnum">${d.n} questões com tempo medido</span></div>
      <div class="quad-barra" aria-hidden="true">${barra}</div>
      <div class="quad-tags">${Object.keys(QUADRANTE_CURTO).map(k =>
        `<span class="tag ${d.contagem[k] ? QUADRANTE_CORES[k] : ""}" title="${QUADRANTES_TEMPO[k]}">${QUADRANTE_CURTO[k]}: ${pct(k)}% (${d.contagem[k]})</span>`).join("")}</div>
      ${acao ? `<div class="quad-acao"><p><b>${acao.titulo}:</b> ${acao.dica}</p>
        <button type="button" class="btn small" data-disc="${escapeHtml(d.disciplina)}" data-quad="${d.foco}"
          onclick="acaoQuadrante(this.dataset.disc, this.dataset.quad)">${acao.botao}</button></div>`
        : `<p class="hint quad-neutro">Nenhum padrão de tempo pede ação agora.</p>`}
    </div>`;
  };
  return `<div class="card quad-card">
    <h3>⏱ Tempo × acerto por disciplina <span class="hint">trilha atual · última tentativa de cada questão</span></h3>
    ${comDados.length ? comDados.map(linha).join("")
      : `<p class="hint">Responda ao menos ${QUADRANTE_MIN_RESPOSTAS} questões de uma disciplina para ver o seu padrão de tempo.</p>`}
    ${poucos && comDados.length ? `<p class="hint quad-nota">${poucos} ${poucos === 1 ? "disciplina ainda tem" : "disciplinas ainda têm"} menos de ${QUADRANTE_MIN_RESPOSTAS} questões com tempo medido.</p>` : ""}
    <p class="hint quad-nota">"Rápido" é até o tempo ideal da questão, que é uma estimativa. Use a sugestão como orientação, não como diagnóstico.</p>
  </div>`;
}

/* Botão "Revisar erros com certeza" no cartão de calibração. */
function errosCertezaHtml() {
  const n = errosComCerteza().length;
  if (!n) return "";
  const sessao = Math.min(n, ERROS_CERTEZA_MAX_SESSAO);
  return `<div class="quad-acao brier-erros-certeza">
    <p><b>${n} ${n === 1 ? "erro marcado" : "erros marcados"} com certeza.</b> São os enganos que você não percebe na hora da prova: refaça e leia o comentário de cada um.</p>
    <button type="button" class="btn small" onclick="revisarErrosComCerteza()">Revisar erros com certeza (${sessao === n ? sessao : `${sessao} de ${n}`})</button>
  </div>`;
}

async function revisarErrosComCerteza() {
  const fila = errosComCerteza().map(id => QUESTOES_POR_ID.get(id)).filter(Boolean).slice(0, ERROS_CERTEZA_MAX_SESSAO);
  if (!fila.length) { await mostrarAlerta("Você não tem erros marcados com certeza nesta trilha."); return; }
  if (typeof podeTrocarSimulado === "function" && !(await podeTrocarSimulado())) return;
  await navigate("simulado");
  if (currentView !== "simulado") return;
  SIM = { questoes: embaralhar(fila), idx: 0, respostas: [], inicio: Date.now(), finalizado: false, titulo: "Erros com certeza" };
  renderQuestaoSimulado();
}

async function acaoQuadrante(disciplina, quad) {
  const d = quadrantesPorDisciplina().find(x => x.disciplina === disciplina);
  if (!d) return;
  if (quad === "lento-errado") {
    await navigate("caderno");
    if (currentView !== "caderno") return;
    const sel = $("#cad-disc");
    if (sel && [...sel.options].some(o => o.value === disciplina)) { sel.value = disciplina; listarCaderno(); }
    return;
  }
  let fila;
  if (quad === "rapido-errado") {
    fila = semPares(embaralhar(d.ids["rapido-errado"].map(id => QUESTOES_POR_ID.get(id)).filter(Boolean)), 10);
  } else if (quad === "lento-certo") {
    /* Prioriza o formato da prova; se faltar item nele (o banco é quase todo
       C/E), completa com o outro formato da mesma disciplina. */
    fila = montarSimulado(10, { disciplina, formato: formatoPadraoSimulado() });
    if (fila.length < 10) {
      fila = fila.concat(semPares(montarSimulado(30, { disciplina }), 10 - fila.length, fila));
    }
  }
  if (!fila?.length) { await mostrarAlerta("Não há questões disponíveis para esta ação agora."); return; }
  if (typeof podeTrocarSimulado === "function" && !(await podeTrocarSimulado())) return;
  await navigate("simulado");
  if (currentView !== "simulado") return;
  /* Título próprio: sem ele a sessão aparecia como "Simulado Adaptativo". */
  const titulo = quad === "rapido-errado" ? `Erros rápidos · ${disciplina}` : `Bloco cronometrado · ${disciplina}`;
  SIM = { questoes: fila, idx: 0, respostas: [], inicio: Date.now(), finalizado: false, titulo };
  renderQuestaoSimulado();
}

function renderPerfil() {
  const g = statsGerais();
  const evo = evolucaoDiaria();
  const fraq = statsPorPegadinha();
  const gam = gamificacao();
  const discData = g.porDisc.filter(d => d.acertos + d.erros > 0).map(d => ({
    label: d.disciplina, value: Math.round((d.taxa || 0) * 100),
    display: `${Math.round((d.taxa || 0) * 100)}% (${d.acertos}✔/${d.erros}✖)`,
    color: d.taxa >= .8 ? "#10b981" : d.taxa >= .6 ? "#f59e0b" : "#ef4444",
  })).sort((a, b) => b.value - a.value);

  MAIN().innerHTML = topbar("Meu Perfil",
    "Seu retrato estatístico como candidato",
    /* A lista sai de EDITAIS, não de CONCURSOS: trilha é carreira com edital
       mapeado, e só essas escopam de verdade o banco e pesam o Plano de
       Estudo. PF/PRF/PCDF/PCE continuam existindo como procedência das
       questões, mas oferecê-las aqui prometeria um escopo que não existe. */
    `<label class="f" style="min-width:150px">Trilha<select onchange="trocarTrilha(this.value)">
      <option value="" ${!APP_STATE.config.concursoFoco ? "selected" : ""}>Todas (sem trilha)</option>
      ${Object.values(EDITAIS).map(e => `<option value="${e.id}" ${APP_STATE.config.concursoFoco === e.id ? "selected" : ""}>${escapeHtml(e.nome)}</option>`).join("")}
    </select></label>
    <label class="f" style="min-width:130px">Cargo-foco<select onchange="APP_STATE.config.cargoFoco=this.value;saveState();renderPerfil()">
      ${cargosDoFoco().map(c => `<option ${APP_STATE.config.cargoFoco === c ? "selected" : ""}>${escapeHtml(c)}</option>`).join("")}
    </select></label>`) +
  (APP_STATE.config.plano !== "completo" ? `<div class="card" style="margin-bottom:16px">
    <h3>🔓 Ativar código de convite</h3>
    <p class="hint" style="margin-bottom:10px">Você está no plano gratuito, com acesso a uma amostra do banco de questões. Um código de convite libera acesso completo, a qualquer momento.</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end">
      <label class="f" style="flex:1;min-width:200px">Código de convite
        <input type="text" id="perfil-convite-input" autocomplete="off" placeholder="ex.: A1B2C3D4" style="text-transform:uppercase"></label>
      <button class="btn" id="perfil-convite-btn" onclick="submitAtivarConvitePerfil()">Ativar</button>
    </div>
    <div id="perfil-convite-msg" style="margin-top:8px;font-size:13px;min-height:18px" role="status" aria-live="polite"></div>
  </div>` : "") +
  `<div class="grid cols-4" style="margin-bottom:16px">
    <div class="card stat"><span class="num">${g.nRespostas}</span><span class="lbl">respostas registradas</span></div>
    <div class="card stat"><span class="num ${g.taxa >= .75 ? "ok" : g.taxa === null ? "" : g.taxa >= .5 ? "warn" : "bad"}">${g.taxa === null ? "—" : Math.round(g.taxa * 100) + "%"}</span><span class="lbl">taxa de acerto geral</span></div>
    <div class="card stat"><span class="num">${g.tempoMedioSeg ? Math.round(g.tempoMedioSeg) + "s" : "—"}</span><span class="lbl">tempo médio por questão</span></div>
    <div class="card stat"><span class="num ${g.calibracao === null ? "" : g.calibracao >= .85 ? "ok" : "warn"}">${g.calibracao === null ? "—" : Math.round(g.calibracao * 100) + "%"}</span><span class="lbl">índice de confiança calibrada*</span></div>
  </div>
  ${brierPerfilHtml(g)}
  ${quadrantesPerfilHtml()}
  <div class="grid cols-2">
    <div class="card">
      <h3>📈 Evolução diária</h3>
      ${evo.length >= 2 ? `<div class="chart-scroll">${chartLines(evo.map(e => e.dia.slice(5)), [{ nome: "% acerto", valores: evo.map(e => Math.round(e.taxa * 100)) }])}</div>`
      : `<div class="empty"><div class="big">📅</div>Responda questões em dias diferentes para ver sua curva de evolução.</div>`}
    </div>
    <div class="card">
      <h3>📊 Disciplinas fortes × fracas</h3>
      ${discData.length ? `<div class="chart-scroll">${chartHBar(discData, { max: 100 })}</div>`
      : `<div class="empty"><div class="big">🎯</div>Sem dados ainda — comece pelo simulado adaptativo.</div>`}
    </div>
  </div>
  ${fraq.length ? `<div class="card" style="margin-top:16px">
    <h3>🕳 Vulnerabilidade por padrão da banca <span class="hint">menor barra = ponto cego</span></h3>
    <div class="chart-scroll">${chartHBar(fraq.map(f => ({
      label: f.nome, value: Math.round(f.taxa * 100), display: `${Math.round(f.taxa * 100)}% (${f.acertos}✔/${f.erros}✖)`,
      color: f.taxa >= .7 ? "#10b981" : f.taxa >= .5 ? "#f59e0b" : "#ef4444",
    })), { max: 100 })}</div>
  </div>` : ""}
  <div class="card" style="margin-top:16px">
    <h3>🎖️ Patente e Conquistas</h3>
    <div class="gami-perfil-top">
      <div class="gami-badge lg">${atlasIcone("veterano")}</div>
      <div style="flex:1">
        <div class="gami-nome lg">${escapeHtml(gam.nivel.nome)}</div>
        <div class="gami-xp">${gam.nivel.xp} XP total${patenteLinhaHtml(gam.nivel)}</div>
        ${gam.nivel.rebaixo ? "" : `<div class="gami-bar"><i style="width:${gam.nivel.pct}%"></i></div>`}
      </div>
    </div>
    <p class="hint" style="margin-top:8px">A patente cai um posto a cada ${PATENTE_INATIVIDADE.dias} dias sem responder questões, e cada dia com ao menos uma questão respondida devolve um. O XP e as conquistas não se perdem.</p>
    <div style="font-size:12px;color:var(--muted);margin:14px 0 8px">${gam.desbloqueadas}/${gam.totalConquistas} conquistas desbloqueadas</div>
    <div class="conquistas-grid">
      ${gam.conquistas.map(c => `
        <div class="conquista-item ${c.desbloqueada ? "unlocked" : "locked"}">
          <div class="conquista-ico">${atlasIcone(c.id)}</div>
          <div><div class="conquista-nome">${escapeHtml(c.nome)}</div><div class="conquista-desc">${escapeHtml(c.desc)}</div></div>
        </div>`).join("")}
    </div>
  </div>
  ${typeof medalhasPerfilHtml === "function" ? `<div style="margin-top:16px">${medalhasPerfilHtml()}</div>` : ""}
  <div class="card" style="margin-top:16px">
    <h3>🗂 Histórico de simulados</h3>
    ${APP_STATE.sessoes.length ? APP_STATE.sessoes.slice(-8).reverse().map(s => `
      <div class="radar-linha">${new Date(s.data).toLocaleDateString("pt-BR")} · ${s.n} questões
        <span class="tag ok">${s.acertos}✔</span><span class="tag bad">${s.erros}✖</span><span class="tag">${s.brancos}⊘</span>
        <span class="pct ${s.liquida > 0 ? "" : ""}">${s.liquida > 0 ? "+" : ""}${s.liquida} líquida</span></div>`).join("")
    : `<div class="empty">Nenhum simulado concluído ainda.</div>`}
  </div>
  <div style="font-size:12px;color:var(--muted);margin-top:14px">* Confiança calibrada: % de acerto nas questões em que você marcou confiança "alta". Abaixo de 85% indica excesso de confiança — o perfil de candidato que mais perde pontos líquidos no CEBRASPE.</div>
  <div style="margin-top:18px">
    <button class="btn ghost small" onclick="confirmarApagarSimulados()">🗑 Apagar histórico de simulados</button>
  </div>`;
}

/* ================================================================
   PLANOS — assinatura paga recorrente via Mercado Pago (Preapproval)
   ================================================================ */
const PLANOS_PRECO = {
  mensal:     { label: "Mensal",     preco: 19.90,  periodo: "mês" },
  trimestral: { label: "Trimestral", preco: 49.90,  periodo: "3 meses" },
  semestral:  { label: "Semestral",  preco: 89.90,  periodo: "6 meses" },
  anual:      { label: "Anual",      preco: 159.90, periodo: "ano" },
};

function renderPlanos() {
  const planoAtual = APP_STATE.config.assinaturaTipo;
  const completo = APP_STATE.config.plano === "completo";
  MAIN().innerHTML = topbar("Planos", "Acesso completo ao banco de questões, sem limites") +
  (completo && !planoAtual ? `<div class="card" style="margin-bottom:16px">
    <p>✅ Sua conta já tem <strong>acesso completo</strong> (ativado por convite).</p>
  </div>` : "") +
  `<div class="grid cols-4">
    ${Object.entries(PLANOS_PRECO).map(([id, p]) => `
      <div class="card ${planoAtual === id ? "stat" : ""}">
        <h3>${p.label}</h3>
        <div style="font-size:26px;font-weight:700;margin:8px 0">R$ ${p.preco.toFixed(2).replace(".", ",")}</div>
        <div class="lbl" style="margin-bottom:14px">cobrado a cada ${p.periodo}</div>
        ${planoAtual === id
          ? `<span class="tag ok">Plano atual</span>`
          : `<button class="btn" style="width:100%" onclick="assinar('${id}')" id="assinar-${id}">Assinar</button>`}
      </div>`).join("")}
  </div>
  <div id="planos-msg" style="margin-top:14px;font-size:13px;min-height:18px" role="status" aria-live="polite"></div>
  <div style="font-size:12px;color:var(--muted);margin-top:14px">Cobrança recorrente automática via Mercado Pago. Cancele quando quiser diretamente pelo Mercado Pago.</div>`;
}

async function assinar(planoTipo) {
  const msg = $("#planos-msg");
  const btn = $(`#assinar-${planoTipo}`);
  if (btn) btn.disabled = true;
  msg.style.color = "var(--muted)";
  msg.textContent = "Redirecionando para o Mercado Pago…";
  try {
    /* supa.functions.invoke() falha com "Failed to send a request to the
       Edge Function" em alguns navegadores/versões do supabase-js — um
       fetch() direto para o mesmo endpoint funciona normalmente, então
       chamamos a function assim em vez de usar o wrapper da lib. */
    const { data: { session } } = await supa.auth.getSession();
    const res = await fetch(`${SUPABASE_URL}/functions/v1/mp-criar-assinatura`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${session.access_token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ plano_tipo: planoTipo }),
    });
    const data = await res.json();
    if (!res.ok || data?.error) throw new Error(data?.error || "Não foi possível iniciar a assinatura no Mercado Pago.");
    if (!data?.init_point) throw new Error("Resposta inesperada do servidor de pagamentos.");
    window.location.href = data.init_point;
  } catch (err) {
    msg.style.color = "var(--bad)";
    msg.textContent = err.message || "Não foi possível iniciar a assinatura. Tente novamente.";
    if (btn) btn.disabled = false;
  }
}
