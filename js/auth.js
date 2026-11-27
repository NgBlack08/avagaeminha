/* =====================================================================
   QUESTLAB — Autenticação (Supabase Auth)
   Acesso exclusivo por login (e-mail e senha, ou Google). Não há modo
   local/sem conta: é preciso estar autenticado para usar a plataforma,
   e todo o progresso é sincronizado na nuvem (Supabase).
   ===================================================================== */
let authTab = "entrar";

/* Ícones inline (SVG autoral/genérico) — sem dependência de rede. */
const EYE_ICON = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8Z"/><circle cx="12" cy="12" r="3"/></svg>`;
const EYE_OFF_ICON = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19M6.61 6.61A18.5 18.5 0 0 0 1 12s4 8 11 8a9.26 9.26 0 0 0 5.39-1.61M14.12 14.12a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;
const GOOGLE_ICON = `<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.615Z"/><path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18Z"/><path fill="#FBBC05" d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332Z"/><path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58Z"/></svg>`;

function authRedirectUrl() {
  return window.location.origin + window.location.pathname;
}

/* Lê error/error_description da URL (ex.: usuário cancelou o consentimento
   do Google) e limpa a URL, devolvendo a mensagem já decodificada. */
function checkAuthRedirectError() {
  const params = new URLSearchParams(window.location.search);
  const hashParams = new URLSearchParams((window.location.hash || "").replace(/^#/, ""));
  const err = params.get("error_description") || hashParams.get("error_description") ||
              params.get("error") || hashParams.get("error");
  if (err) {
    const url = new URL(window.location.href);
    url.search = "";
    url.hash = "";
    window.history.replaceState({}, document.title, url.toString());
    return decodeURIComponent(String(err).replace(/\+/g, " "));
  }
  return null;
}

/* Lê mp_status da URL (retorno do checkout de assinatura do Mercado Pago,
   ver back_url em mp-criar-assinatura/index.ts) e limpa a URL. O valor em
   si não importa muito — quem manda é o webhook, que confirma o status
   real de forma assíncrona — isso só sinaliza "o usuário acabou de voltar
   do Mercado Pago" pra iniciarApp() (js/app.js) decidir mostrar a tela de
   Planos e tentar recarregar o estado. */
function checkMpRedirectStatus() {
  const params = new URLSearchParams(window.location.search);
  const status = params.get("mp_status");
  if (status) {
    const url = new URL(window.location.href);
    url.searchParams.delete("mp_status");
    window.history.replaceState({}, document.title, url.toString());
    return status;
  }
  return null;
}

async function bootstrapAuth() {
  const oauthErro = checkAuthRedirectError();
  let recuperandoSenha = false;

  /* Registrado ANTES do await getSession(): o cliente Supabase troca
     tokens da URL (OAuth/recuperação de senha) durante sua inicialização
     interna, que getSession() aguarda. Se o listener fosse registrado só
     depois desse await, o evento PASSWORD_RECOVERY já teria disparado e
     seria perdido — por isso a ordem aqui importa. */
  supa.auth.onAuthStateChange((event) => {
    if (event === "SIGNED_OUT") {
      pararMonitorInatividade();
      voltarModoLocal();
      renderAuthScreen();
    } else if (event === "PASSWORD_RECOVERY") {
      recuperandoSenha = true;
      renderRedefinirSenhaScreen();
    }
  });

  const { data: { session } } = await supa.auth.getSession();
  if (recuperandoSenha) return; /* já mostrando a tela de redefinição de senha */
  if (session && session.user) {
    await carregarEstadoNuvem(session.user);
    iniciarApp();
  } else {
    renderAuthScreen(oauthErro || undefined);
  }
}

async function sair() {
  await supa.auth.signOut();
}

/* ============ Logout automático por inatividade ============
   Depois de 30min sem nenhuma interação (mouse, teclado, toque ou scroll),
   a sessão é encerrada por segurança — importante numa plataforma acessada
   de dispositivos compartilhados/públicos. Os listeners de atividade são
   registrados uma única vez (monitorInatividadeAtivo); o que liga e
   desliga o relógio é iniciarMonitorInatividade()/pararMonitorInatividade(),
   chamados a cada acesso autenticado (iniciarApp(), js/app.js) e no
   SIGNED_OUT (bootstrapAuth(), acima). */
const INATIVIDADE_LIMITE_MS = 30 * 60 * 1000;
let inatividadeTimer = null;
let monitorInatividadeAtivo = false;

function iniciarMonitorInatividade() {
  resetInatividadeTimer();
  if (monitorInatividadeAtivo) return;
  monitorInatividadeAtivo = true;
  ["mousemove", "mousedown", "keydown", "touchstart", "scroll"].forEach(evento =>
    document.addEventListener(evento, resetInatividadeTimer, { passive: true })
  );
}

function pararMonitorInatividade() {
  clearTimeout(inatividadeTimer);
  inatividadeTimer = null;
}

function resetInatividadeTimer() {
  if (!CURRENT_USER) return;
  clearTimeout(inatividadeTimer);
  inatividadeTimer = setTimeout(logoutPorInatividade, INATIVIDADE_LIMITE_MS);
}

async function logoutPorInatividade() {
  if (!CURRENT_USER) return;
  pararMonitorInatividade();
  await supa.auth.signOut();
  await mostrarAlerta(
    "Por segurança, sua sessão foi encerrada após 30 minutos sem atividade. Entre novamente para continuar de onde parou.",
    "Sessão encerrada por inatividade"
  );
}

function renderAuthScreen(erro) {
  const root = document.getElementById("approot");
  if (root) root.classList.add("no-sidebar");
  historyInitialized = false; /* reinicia o controle de histórico do navegador (app.js) */

  /* Prova social HONESTA: números reais computados da própria plataforma
     (nunca métricas inventadas). */
  const nQ = QUESTOES.length;
  const nDisc = new Set(QUESTOES.map(q => q.disciplina)).size;
  const nBlocos = new Set(QUESTOES.filter(q => q.textoApoio).map(q => q.textoApoio)).size;
  const nPadroes = DNA_BANCA.length;

  const fmt = n => n.toLocaleString("pt-BR");

  /* Atlas de prova: a tela de entrada é sempre o papel marfim — quem usa o
     tema escuro volta a ele ao entrar (iniciarApp aplica o tema salvo). */
  document.documentElement.dataset.theme = "light";
  document.documentElement.dataset.visual = "atlas";

  MAIN().innerHTML = `
  <div class="atlas-login">
    <section class="al-painel" aria-labelledby="al-h">
      <div class="al-marca">Quest<span>Lab</span></div>
      <h1 id="al-h">Decifre o <u>padrão</u> da banca</h1>
      <p class="al-lead">Questões no estilo CEBRASPE, com o porquê de cada pegadinha.</p>
      <div class="al-form">
        <section class="auth-card" aria-label="Acesso à plataforma">
          ${erro ? `<div class="resultado bad" style="margin-bottom:12px">${escapeHtml(erro)}</div>` : ""}
          <div id="auth-offline" class="auth-offline" role="status" aria-live="polite" hidden></div>
          <div class="auth-tabs" role="tablist" aria-label="Entrar ou criar conta">
            <button class="auth-tab" id="tab-entrar" role="tab" aria-selected="true" aria-controls="auth-form" onclick="setAuthTab('entrar')">Tenho conta</button>
            <button class="auth-tab" id="tab-criar" role="tab" aria-selected="false" aria-controls="auth-form" onclick="setAuthTab('criar')">Criar conta</button>
          </div>
          <form id="auth-form" role="tabpanel" onsubmit="return submitAuthForm(event)">
            <label class="f">E-mail<input type="email" id="auth-email" required autocomplete="email" placeholder="voce@email.com"></label>
            <label class="f" style="margin-top:12px">Senha
              <div class="pw-wrap">
                <input type="password" id="auth-senha" required minlength="6" autocomplete="current-password" placeholder="mínimo 6 caracteres">
                <button type="button" class="pw-toggle" id="pw-toggle-btn" onclick="toggleSenhaVisivel()" aria-label="Mostrar senha" aria-pressed="false">${EYE_ICON}</button>
              </div>
            </label>
            <div class="auth-forgot" id="auth-forgot-wrap">
              <button type="button" class="link-btn" onclick="esqueciSenha()">Esqueci minha senha</button>
            </div>
            <div id="auth-cadastro-wrap" style="display:none">
              <label class="f" style="margin-top:12px">Nome completo
                <input type="text" id="auth-nome" autocomplete="name" placeholder="Seu nome completo"></label>
              <label class="f" style="margin-top:12px">Telefone/WhatsApp
                <input type="tel" id="auth-telefone" autocomplete="tel" placeholder="(82) 90000-0000"></label>
              <label class="f" style="margin-top:12px">Cargo pretendido
                <select id="auth-cargo-foco">
                  ${/* Ainda não há trilha escolhida no cadastro, então
                       cargosDoFoco() devolve a união dos editais — inclui
                       tanto as carreiras policiais quanto as de saúde. */""}
                  ${cargosDoFoco().map(c => `<option>${escapeHtml(c)}</option>`).join("")}
                </select></label>
              <label class="f" id="auth-convite-wrap" style="margin-top:12px">Código de convite (opcional — libera acesso completo)
                <input type="text" id="auth-convite" autocomplete="off" placeholder="ex.: A1B2C3D4" style="text-transform:uppercase"></label>
            </div>
            <button class="btn" type="submit" style="margin-top:18px;width:100%" id="auth-submit">Entrar</button>
          </form>
          <div class="auth-divider" role="separator"><span></span>ou<span></span></div>
          <button type="button" class="btn btn-google" id="btn-google" onclick="loginComGoogle()">${GOOGLE_ICON}<span>Continuar com Google</span></button>
          <div id="auth-msg" style="margin-top:10px;font-size:13px;min-height:18px" role="status" aria-live="polite"></div>
          <div class="auth-foot">
            Seu progresso fica salvo e sincronizado entre seus dispositivos.
          </div>
        </section>
      </div>
      <p class="al-numeros">${fmt(nQ)} questões inéditas · ${fmt(nDisc)} disciplinas · ${fmt(nBlocos)} textos-base · ${fmt(nPadroes)} padrões da banca mapeados</p>
    </section>
    <div class="al-prancha" id="al-prancha" aria-hidden="true">
      <div class="al-marca al-marca-m">Quest<span>Lab</span></div>
      <div class="al-pagina" id="al-pg"></div>
      <div class="al-cabo" id="al-cabo"></div>
      <div class="al-lente" id="al-lente"></div>
      <div class="al-etiqueta" id="al-etq">Quem é a turma?</div>
    </div>
  </div>`;
  setAuthTab("entrar");
  atualizarAvisoAuthOffline();
  montarPranchaLogin();
}

/* ---- Arte da entrada: lente parada sobre "turma" ----
   A página ao fundo é o texto-base real da PT-445; a lente amplia a palavra
   cujo referente o aluno precisa achar naquela questão. Parada de propósito
   (decisão do redesenho): a ampliação já diz o que o QuestLab faz, sem
   disputar atenção com o formulário. Sem a PT-445 no banco, fica só o papel. */
const LENTE_ID = "PT-445";
function montarPranchaLogin() {
  const pg = document.getElementById("al-pg");
  const q = (typeof QUESTOES !== "undefined") && QUESTOES.find(x => x.id === LENTE_ID);
  if (!pg || !q || !q.textoApoio) return;
  const partes = q.textoApoio.split(/\n\s*\n/).slice(0, 4);
  const ultimo = partes.pop();
  const i = ultimo.lastIndexOf("turma");
  if (i < 0) return;
  pg.innerHTML = escapeHtml(partes.join(" ") + " " + ultimo.slice(0, i)) +
    '<span class="t" id="al-alvo">turma</span>' + escapeHtml(ultimo.slice(i + 5) + " " + partes[0]);
  const desenhar = () => posicionarLenteLogin();
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
    desenhar();
    const pr = document.getElementById("al-prancha");
    const reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (pr && !reduz) requestAnimationFrame(() => pr.classList.add("anim"));
  });
  if (!montarPranchaLogin.ouvindo) {
    montarPranchaLogin.ouvindo = true;
    addEventListener("resize", () => { if (document.getElementById("al-prancha")) posicionarLenteLogin(); });
  }
}
function posicionarLenteLogin() {
  const pr = document.getElementById("al-prancha"), alvo = document.getElementById("al-alvo");
  const lente = document.getElementById("al-lente"), pg = document.getElementById("al-pg");
  if (!pr || !alvo || !lente || !pr.offsetWidth) return;
  const estreita = matchMedia("(max-width: 900px)").matches;
  const D = estreita ? 150 : Math.min(320, pr.offsetWidth * 0.34);
  pr.style.setProperty("--D", D + "px");
  /* desloca a página para "turma" cair no ponto focal da arte */
  const p = pr.getBoundingClientRect();
  const fx = p.width * (estreita ? 0.42 : 0.46), fy = p.height * (estreita ? 0.58 : 0.44);
  pg.style.left = "0px"; pg.style.top = "0px";
  let a = alvo.getBoundingClientRect();
  pg.style.left = (fx - (a.left + a.width / 2 - p.left)) + "px";
  pg.style.top = (fy - (a.top + a.height / 2 - p.top)) + "px";
  a = alvo.getBoundingClientRect();
  const cx = a.left + a.width / 2 - p.left, cy = a.top + a.height / 2 - p.top;
  lente.style.left = (cx - D / 2) + "px"; lente.style.top = (cy - D / 2) + "px";
  lente.innerHTML = "";
  const zoom = document.createElement("div");
  zoom.className = "al-zoom";
  zoom.style.cssText = `position:absolute;left:${-(cx - D / 2)}px;top:${-(cy - D / 2)}px;width:${p.width}px;height:${p.height}px;transform-origin:${cx}px ${cy}px;transform:scale(1.7)`;
  const clone = pg.cloneNode(true);
  clone.removeAttribute("id");
  const t = clone.querySelector(".t"); if (t) t.removeAttribute("id");
  zoom.appendChild(clone); lente.appendChild(zoom);
  const cabo = document.getElementById("al-cabo");
  cabo.style.left = (cx + D * 0.3) + "px"; cabo.style.top = (cy + D * 0.33) + "px";
  const et = document.getElementById("al-etq");
  et.style.left = Math.min(cx + D / 2 + 16, p.width - (estreita ? 118 : 160)) + "px";
  et.style.top = (estreita ? cy + 6 : cy - D / 2 + 8) + "px";
}

/* Antes do service worker, ficar sem rede simplesmente não carregava a
   página — não havia o que avisar. Agora a casca abre offline, então dá
   para chegar a um formulário de login que não tem como funcionar.
   Melhor dizer isso de saída do que deixar o aluno digitar a senha,
   esperar e receber um erro. */
function atualizarAvisoAuthOffline() {
  const el = document.getElementById("auth-offline");
  if (!el) return;
  const offline = navigator.onLine === false;
  el.hidden = !offline;
  el.textContent = offline
    ? "Você está sem conexão. Entrar exige internet — reconecte para continuar."
    : "";
  for (const id of ["auth-submit", "btn-google"]) {
    const b = document.getElementById(id);
    if (b) b.disabled = offline;
  }
}

window.addEventListener("online", atualizarAvisoAuthOffline);
window.addEventListener("offline", atualizarAvisoAuthOffline);

/* Tela de redefinição de senha — chegada por link de e-mail (evento
   PASSWORD_RECOVERY). Não faz parte do fluxo normal de login: o
   Supabase já concede uma sessão válida ao clicar no link, então aqui
   só coletamos a nova senha antes de liberar o acesso ao app. */
function renderRedefinirSenhaScreen() {
  const root = document.getElementById("approot");
  if (root) root.classList.add("no-sidebar");
  MAIN().innerHTML = `
  <div class="landing-reset">
    <section class="card auth-card fx-stagger" aria-label="Redefinir senha">
      <h2 style="margin-bottom:6px;font-size:20px">Defina sua nova senha</h2>
      <p class="lead" style="font-size:13.5px;margin-bottom:20px">Você acessou por um link de redefinição de senha. Escolha uma nova senha para continuar.</p>
      <form onsubmit="return submitNovaSenha(event)">
        <label class="f">Nova senha
          <div class="pw-wrap">
            <input type="password" id="nova-senha" required minlength="6" autocomplete="new-password" placeholder="mínimo 6 caracteres">
            <button type="button" class="pw-toggle" id="nova-senha-toggle-btn" onclick="toggleNovaSenhaVisivel()" aria-label="Mostrar senha" aria-pressed="false">${EYE_ICON}</button>
          </div>
        </label>
        <button class="btn" type="submit" style="margin-top:18px;width:100%" id="nova-senha-submit">Salvar nova senha</button>
      </form>
      <div id="nova-senha-msg" style="margin-top:10px;font-size:13px;min-height:18px" role="status" aria-live="polite"></div>
    </section>
  </div>`;
}

function toggleNovaSenhaVisivel() {
  const input = $("#nova-senha");
  const btn = $("#nova-senha-toggle-btn");
  const visivel = input.type === "text";
  input.type = visivel ? "password" : "text";
  btn.innerHTML = visivel ? EYE_ICON : EYE_OFF_ICON;
  btn.setAttribute("aria-label", visivel ? "Mostrar senha" : "Ocultar senha");
  btn.setAttribute("aria-pressed", String(!visivel));
}

async function submitNovaSenha(ev) {
  ev.preventDefault();
  const senha = $("#nova-senha").value;
  const msg = $("#nova-senha-msg");
  const btn = $("#nova-senha-submit");
  btn.disabled = true;
  msg.style.color = "var(--muted)";
  msg.textContent = "Salvando…";
  try {
    const { data, error } = await supa.auth.updateUser({ password: senha });
    if (error) throw error;
    msg.style.color = "var(--ok)";
    msg.textContent = "Senha atualizada! Entrando…";
    await carregarEstadoNuvem(data.user);
    iniciarApp({ novoAcesso: true });
  } catch (err) {
    msg.style.color = "var(--bad)";
    msg.textContent = traduzErroAuth(err.message);
    btn.disabled = false;
  }
  return false;
}

/* Upgrade de plano gratuito → completo via código de convite, chamável a
   qualquer momento (não bloqueia nada — convite é opcional). Reaproveitada
   pelo card "Ativar código de convite" no Perfil (js/app.js). */
async function resgatarConvite(codigo, msgEl, btnEl) {
  btnEl.disabled = true;
  msgEl.style.color = "var(--muted)";
  msgEl.textContent = "Validando…";
  try {
    const { error } = await supa.rpc("resgatar_convite", { p_code: codigo });
    if (error) throw error;
    await carregarEstadoNuvem(CURRENT_USER);
    msgEl.style.color = "var(--ok)";
    msgEl.textContent = "Convite ativado! Acesso completo liberado.";
    return true;
  } catch (err) {
    msgEl.style.color = "var(--bad)";
    msgEl.textContent = traduzErroAuth(err.message);
    return false;
  } finally {
    btnEl.disabled = false;
  }
}

/* Microinterações da landing: contagem progressiva dos números reais da
   plataforma e leve efeito de paralaxe no plano de fundo (ambos
   desativados quando o usuário prefere movimento reduzido). */
function initLandingFX() {
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll(".cnum[data-count]").forEach(el => {
    const target = parseInt(el.dataset.count, 10) || 0;
    if (reduceMotion || target === 0) { el.textContent = target; return; }
    const dur = 900;
    const t0 = performance.now();
    const step = now => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

function setAuthTab(tab) {
  authTab = tab;
  const entrar = tab === "entrar";
  $("#tab-entrar").className = entrar ? "auth-tab active" : "auth-tab";
  $("#tab-criar").className = entrar ? "auth-tab" : "auth-tab active";
  /* A cor de fundo dizia qual aba está ativa; para quem usa leitor de
     tela, não dizia nada. */
  $("#tab-entrar").setAttribute("aria-selected", String(entrar));
  $("#tab-criar").setAttribute("aria-selected", String(!entrar));
  $("#auth-submit").textContent = entrar ? "Entrar" : "Criar conta";
  /* O campo de senha é o mesmo nas duas abas, e ficava sempre como
     "current-password": ao criar conta, o gerenciador oferecia a senha
     já salva em vez de sugerir uma nova. */
  $("#auth-senha").setAttribute("autocomplete", entrar ? "current-password" : "new-password");
  $("#auth-msg").textContent = "";
  const cadastro = $("#auth-cadastro-wrap");
  if (cadastro) {
    cadastro.style.display = tab === "criar" ? "" : "none";
    $("#auth-nome").required = tab === "criar";
    $("#auth-telefone").required = tab === "criar";
  }
  const forgotWrap = $("#auth-forgot-wrap");
  if (forgotWrap) forgotWrap.style.display = tab === "entrar" ? "" : "none";
}

function toggleSenhaVisivel() {
  const input = $("#auth-senha");
  const btn = $("#pw-toggle-btn");
  const visivel = input.type === "text";
  input.type = visivel ? "password" : "text";
  btn.innerHTML = visivel ? EYE_ICON : EYE_OFF_ICON;
  btn.setAttribute("aria-label", visivel ? "Mostrar senha" : "Ocultar senha");
  btn.setAttribute("aria-pressed", String(!visivel));
}

async function esqueciSenha() {
  const email = $("#auth-email").value.trim();
  const msg = $("#auth-msg");
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    msg.style.color = "var(--bad)";
    msg.textContent = "Informe seu e-mail no campo acima para receber o link de redefinição.";
    return;
  }
  msg.style.color = "var(--muted)";
  msg.textContent = "Enviando…";
  try {
    const { error } = await supa.auth.resetPasswordForEmail(email, { redirectTo: authRedirectUrl() });
    if (error) throw error;
    msg.style.color = "var(--ok)";
    msg.textContent = "Se este e-mail estiver cadastrado, enviamos um link de redefinição de senha.";
  } catch (err) {
    msg.style.color = "var(--bad)";
    msg.textContent = traduzErroAuth(err.message);
  }
}

async function loginComGoogle() {
  const btn = $("#btn-google");
  const msg = $("#auth-msg");
  /* Convite é opcional (upgrade, não gate): login com Google nunca precisa
     dele. Quem quiser acesso completo pode resgatar um código depois, a
     qualquer momento, direto no Perfil (resgatarConvite() em js/auth.js). */
  btn.disabled = true;
  msg.style.color = "var(--muted)";
  msg.textContent = "Redirecionando para o Google…";
  try {
    /* signInWithOAuth redireciona a página inteira para o Supabase antes de
       qualquer resposta chegar ao nosso JS: a checagem "provider habilitado?"
       acontece no servidor, depois do redirect, quando este script já não
       está mais na página. Por isso consultamos antes o endpoint público
       /auth/v1/settings (o mesmo que os componentes oficiais de Auth UI
       usam para exibir/ocultar botões de provedor) — só assim conseguimos
       mostrar a mensagem amigável em vez do JSON cru de erro do Supabase. */
    const settingsRes = await fetch(`${SUPABASE_URL}/auth/v1/settings`, { headers: { apikey: SUPABASE_ANON_KEY } });
    if (settingsRes.ok) {
      const settings = await settingsRes.json();
      if (!settings || !settings.external || !settings.external.google) {
        msg.style.color = "var(--bad)";
        msg.textContent = "Login com Google ainda não está disponível. Use e-mail e senha.";
        btn.disabled = false;
        return;
      }
    }
    const { error } = await supa.auth.signInWithOAuth({ provider: "google", options: { redirectTo: authRedirectUrl() } });
    if (error) throw error;
    /* Sucesso: o navegador está saindo da página agora — nada mais a fazer aqui. */
  } catch (err) {
    msg.style.color = "var(--bad)";
    msg.textContent = traduzErroAuth(err.message);
    btn.disabled = false;
  }
}

async function submitAuthForm(ev) {
  ev.preventDefault();
  const email = $("#auth-email").value.trim();
  const senha = $("#auth-senha").value;
  const msg = $("#auth-msg");
  const btn = $("#auth-submit");
  btn.disabled = true;
  msg.style.color = "var(--muted)";
  msg.textContent = "Processando…";
  try {
    if (authTab === "criar") {
      const convite = $("#auth-convite").value.trim();
      const nome = $("#auth-nome").value.trim();
      const telefone = $("#auth-telefone").value.trim();
      const cargoFoco = $("#auth-cargo-foco").value;
      const { data, error } = await supa.auth.signUp({
        email, password: senha,
        options: { data: {
          nome_completo: nome, telefone, cargo_foco: cargoFoco,
          ...(convite ? { invite_code: convite } : {}),
        } },
      });
      if (error) throw error;
      if (data.session) {
        await carregarEstadoNuvem(data.user);
        iniciarApp({ novoAcesso: true });
        return false;
      }
      msg.style.color = "var(--ok)";
      msg.textContent = "Conta criada! Verifique seu e-mail para confirmar antes de entrar.";
    } else {
      const { data, error } = await supa.auth.signInWithPassword({ email, password: senha });
      if (error) throw error;
      await carregarEstadoNuvem(data.user);
      iniciarApp({ novoAcesso: true });
      return false;
    }
  } catch (err) {
    msg.style.color = "var(--bad)";
    /* No cadastro, falhas de validação de convite (trigger no banco) chegam
       como HTTP 500 e a supabase-js embrulha a mensagem real de forma
       inutilizável (AuthRetryableFetchError, message vazio) — tratamos esse
       caso à parte em vez de depender do texto do erro. */
    msg.textContent = (authTab === "criar" && err.status === 500)
      ? "Não foi possível criar a conta. Verifique o código de convite: ele pode estar incorreto, já ter sido utilizado, ou o e-mail já pode estar cadastrado. Confirme com quem te convidou."
      : traduzErroAuth(err.message);
  } finally {
    btn.disabled = false;
  }
  return false;
}

function traduzErroAuth(msg) {
  /* Primeiro de todos: sem rede, o supabase-js devolve a mensagem crua do
     fetch ("Failed to fetch", "NetworkError...", "Load failed" no Safari),
     e ela caía no `return msg` do fim — o aluno via erro técnico em inglês
     e não entendia que o problema era a conexão dele.

     Ficou mais provável desde que o service worker passou a abrir o app
     sem rede: dá para chegar à tela de login offline, coisa que antes nem
     acontecia. */
  if (/failed to fetch|networkerror|load failed|network ?request ?failed|err_internet/i.test(msg)) {
    return "Sem conexão com o servidor. Verifique sua internet e tente de novo.";
  }
  if (/already registered|already exists/i.test(msg)) return "Este e-mail já está cadastrado. Tente entrar.";
  if (/invalid login credentials/i.test(msg)) return "E-mail ou senha incorretos.";
  if (/password should be|at least 6/i.test(msg)) return "A senha deve ter pelo menos 6 caracteres.";
  if (/rate limit/i.test(msg)) return "Muitas tentativas. Aguarde um instante e tente de novo.";
  if (/convite.*ausente/i.test(msg)) return "É necessário informar um código de convite para criar sua conta.";
  if (/convite invalido/i.test(msg)) return "Código de convite inválido. Confira e tente novamente.";
  if (/convite ja utilizado|convite.*inativo/i.test(msg)) return "Este código de convite já foi utilizado ou está inativo.";
  if (/database error saving new user/i.test(msg)) return "Não foi possível criar a conta. Verifique o código de convite.";
  if (/provider is not enabled|unsupported provider|validation_failed/i.test(msg)) return "Login com Google ainda não está disponível. Use e-mail e senha.";
  return msg;
}
