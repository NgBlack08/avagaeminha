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
  /* Caderno reservado ao diagnóstico fica fora: não está no Banco. */
  const abertas = QUESTOES.filter(q => !questaoReservada(q));
  const nQ = abertas.length;
  const nDisc = new Set(abertas.map(q => q.disciplina)).size;
  const nBlocos = new Set(abertas.filter(q => q.textoApoio).map(q => q.textoApoio)).size;
  const nPadroes = DNA_BANCA.length;

  const fmt = n => n.toLocaleString("pt-BR");

  /* Atlas de prova: respeita o tema salvo (Atlas Diurno por padrão,
     Atlas Noturno quando o usuário optou pelo modo escuro). */
  const temaEntrada = (typeof APP_STATE !== "undefined" && APP_STATE?.config?.tema === "dark") ? "dark" : "light";
  document.documentElement.dataset.theme = temaEntrada;
  document.documentElement.dataset.visual = "atlas";
  const metaCor = document.querySelector('meta[name="theme-color"]');
  if (metaCor) metaCor.setAttribute("content", temaEntrada === "dark" ? "#0A1618" : "#F3ECDD");

  MAIN().innerHTML = `
  <div class="atlas-login">
    <section class="al-painel" aria-labelledby="al-h">
      <header class="al-intro">
        <div class="al-marca">Quest<span>Lab</span></div>
        <h1 id="al-h"><span>Decifre o</span> <span>padrão da banca</span></h1>
        <p class="al-lead">Marque a evidência. Julgue um item no estilo CEBRASPE, sem conta.</p>
        <button type="button" class="al-atalho">Experimentar o desafio <span aria-hidden="true">↓</span></button>
      </header>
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
      <p class="al-numeros">${fmt(nQ)} questões no banco · ${fmt(nDisc)} disciplinas · ${fmt(nBlocos)} textos-base · ${fmt(nPadroes)} padrões da banca mapeados</p>
    </section>
    <section class="al-prancha" aria-labelledby="al-desafio">
      <div class="al-cenario" aria-hidden="true">
        <div class="al-efeitos-cenario">
          <div class="al-reflexo-vela"></div>
          <div class="al-poeira-vela"></div>
          <div class="al-chama"></div>
        </div>
      </div>
      <div class="al-prova">
        <p class="al-rubrica">Interpretação de texto · Certo ou errado</p>
        <h2 id="al-desafio" tabindex="-1"></h2>
        <div class="al-item-proposto">
          <span>Item para julgamento</span>
          <p id="al-afirmacao"></p>
        </div>
        <p id="al-instrucao" class="al-instrucao"></p>
        <div class="al-mesa">
          <div class="al-experimento fechado">
            <button type="button" class="al-abrir" aria-controls="al-palavras" aria-describedby="al-desafio" aria-expanded="false"><span>Abrir pergaminho</span></button>
            <div id="al-palavras" class="al-folha" role="group" aria-label="Trechos do pergaminho" aria-describedby="al-afirmacao al-instrucao" hidden></div>
            <div class="al-lente" aria-hidden="true"><div class="al-vidro"></div></div>
          </div>
          <div class="al-reflexo-abertura" aria-hidden="true"></div>
        </div>
        <p id="al-selecao" class="sr-only" role="status" aria-atomic="true"></p>
        <section class="al-item" aria-labelledby="al-item-titulo" hidden>
          <h3 id="al-item-titulo" tabindex="-1">2. Julgue a afirmação</h3>
          <p class="al-item-repetido"></p>
          <p id="al-criterio" class="al-criterio">
            Marque <strong>Certo</strong> se dá para chegar a essa conclusão pelo texto.
            Marque <strong>Errado</strong> se o texto contradiz a afirmação ou não dá informação suficiente.
          </p>
          <p class="al-resposta">Marque um trecho no pergaminho para liberar as respostas.</p>
          <div class="al-escolhas" role="group" aria-label="Julgamento do item" aria-describedby="al-afirmacao al-criterio">
            <button type="button" value="C" disabled><span aria-hidden="true">C</span>Certo</button>
            <button type="button" value="E" disabled><span aria-hidden="true">E</span>Errado</button>
          </div>
          <div class="al-comentario" role="status" aria-atomic="true">
            <strong class="al-gabarito"></strong>
            <p class="al-retorno"></p>
            <p class="al-evidencia-retorno"></p>
            <p class="al-explicacao"></p>
          </div>
          <button type="button" class="al-cadastrar" hidden>Criar conta para continuar treinando</button>
        </section>
        <div class="al-legenda">
          <button type="button" class="al-fechar" hidden>Fechar pergaminho</button>
          <button type="button" class="al-proximo">Outro caso →</button>
          <button type="button" class="al-pausa-cenario">Pausar cenário</button>
        </div>
      </div>
    </section>
  </div>`;
  setAuthTab("entrar");
  document.querySelector(".atlas-login .auth-tabs").onkeydown = e => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    const inicial = e.key === "Home" || (e.key !== "End" && authTab === "criar");
    const tab = inicial ? "entrar" : "criar";
    setAuthTab(tab);
    document.getElementById("tab-" + tab).focus();
  };
  atualizarAvisoAuthOffline();
  montarPranchaLogin();
}

/* A lente amplia a mesma página sob o vidro. */
function montarPranchaLogin() {
  const casos = [
    {
      titulo: "O relatório das 48 horas",
      afirmacao: "A triagem digital, sozinha, foi responsável pela redução do tempo de atendimento.",
      trechos: [
        "No mês anterior à triagem digital, o tempo mediano de atendimento foi de 48 horas. No primeiro mês com a triagem, caiu para 30 horas.",
        "No mesmo mês, a equipe também passou a contar com dois servidores a mais. O relatório não isolou o efeito de cada mudança.",
        "A medição adotou o mesmo procedimento nos dois meses e excluiu os pedidos cancelados pelo próprio solicitante."
      ],
      evidencia: 1,
      gabarito: "E",
      comentario: "A comparação registra uma queda, mas houve duas mudanças ao mesmo tempo. Como o relatório não isolou seus efeitos, não é possível atribuir a redução exclusivamente à triagem."
    },
    {
      titulo: "A chave do arquivo",
      afirmacao: "A norma prevê que o registro da solicitação é necessário para o acesso antecipado, ainda que ele não assegure, por si só, a liberação.",
      trechos: [
        "Antes da publicação do índice, o acesso ao acervo depende de solicitação registrada e de autorização expressa da chefia.",
        "Após a publicação, os documentos de consulta pública passam a ser acessíveis sem autorização individual.",
        "O registro eletrônico permite acompanhar a tramitação, e a resposta da chefia é enviada ao endereço informado no formulário."
      ],
      evidencia: 0,
      gabarito: "C",
      comentario: "Antes da publicação, a regra exige tanto o registro quanto a autorização. Um pedido registrado pode, portanto, terminar sem acesso se faltar a autorização."
    },
    {
      titulo: "A contagem de atendimentos",
      afirmacao: "Mesmo com o aumento no total de atendimentos, o número de pessoas atendidas pode ter permanecido o mesmo.",
      trechos: [
        "A central registrou 120 atendimentos em abril e 180 em maio. Ambos os totais incluem apenas atendimentos concluídos.",
        "O horário da central permaneceu o mesmo nos dois meses. Os atendimentos passaram a poder ser agendados também por telefone.",
        "Cada atendimento concluído gera um registro próprio. O sistema mantém registros separados mesmo quando uma pessoa retorna."
      ],
      evidencia: 2,
      gabarito: "C",
      comentario: "Os números contam atendimentos, não pessoas. Os mesmos 60 usuários, atendidos duas vezes em abril e três em maio, produziriam os dois totais informados."
    },
    {
      titulo: "O intervalo sem imagens",
      afirmacao: "O parecer permite concluir que ninguém entrou pelo acesso lateral entre as 19 h e as 21 h.",
      trechos: [
        "A equipe examinou a gravação do acesso lateral entre as 19 h e as 21 h. Nenhuma entrada foi identificada nos trechos disponíveis.",
        "Entre 19 h 42 min e 19 h 58 min, uma falha interrompeu a gravação. A equipe não dispunha de outra fonte para esse intervalo.",
        "A câmera da entrada principal registrou três acessos no mesmo período. O parecer apresenta esses registros em apêndice."
      ],
      evidencia: 1,
      gabarito: "E",
      comentario: "A conclusão do parecer alcança apenas os trechos gravados. Durante os 16 minutos sem imagem, uma entrada continuou possível."
    },
    {
      titulo: "A melhora no indicador",
      afirmacao: "A proporção de solicitações concluídas no prazo aumentou, embora o número absoluto de conclusões no prazo tenha diminuído.",
      trechos: [
        "Em março, o setor concluiu 96 das 120 solicitações no prazo. Em abril, concluiu no prazo 81 das 90 solicitações.",
        "O prazo regulamentar e os critérios de contagem foram mantidos nos dois meses. Solicitações em duplicidade ficaram fora da apuração.",
        "O painel publica os totais mensais ao lado dos percentuais, para permitir a comparação entre períodos com volumes diferentes."
      ],
      evidencia: 0,
      gabarito: "C",
      comentario: "O total de conclusões no prazo caiu de 96 para 81. Como o volume de solicitações também diminuiu, a proporção subiu de 80% para 90%."
    }
  ];
  const prancha = document.querySelector(".al-prancha");
  const cenario = prancha.querySelector(".al-cenario");
  const area = prancha.querySelector(".al-experimento");
  const reflexoAbertura = prancha.querySelector(".al-reflexo-abertura");
  const folha = area.querySelector(".al-folha");
  const abrir = area.querySelector(".al-abrir");
  const lente = area.querySelector(".al-lente");
  const vidro = lente.querySelector(".al-vidro");
  const fechar = prancha.querySelector(".al-fechar");
  const proximo = prancha.querySelector(".al-proximo");
  const titulo = prancha.querySelector("#al-desafio");
  const afirmacao = prancha.querySelector("#al-afirmacao");
  const instrucao = prancha.querySelector(".al-instrucao");
  const selecao = prancha.querySelector("#al-selecao");
  const item = prancha.querySelector(".al-item");
  const tituloJulgamento = item.querySelector("#al-item-titulo");
  const pista = item.querySelector(".al-resposta");
  const escolhas = item.querySelectorAll(".al-escolhas button");
  const gabarito = item.querySelector(".al-gabarito");
  const retorno = item.querySelector(".al-retorno");
  const retornoEvidencia = item.querySelector(".al-evidencia-retorno");
  const explicacao = item.querySelector(".al-explicacao");
  const cadastrar = item.querySelector(".al-cadastrar");
  const reduz = matchMedia("(prefers-reduced-motion: reduce)");
  const somAbertura = new Audio("audio/pergaminho-abrir.wav?v=6f4cb0fc");
  somAbertura.volume = .55;
  const irJulgamento = document.createElement("button");
  irJulgamento.type = "button";
  irJulgamento.className = "al-ir-julgamento";
  irJulgamento.textContent = "Ir para o julgamento ↓";
  irJulgamento.onclick = () => {
    tituloJulgamento.focus({ preventScroll: true });
    item.scrollIntoView({ block: "start", behavior: "instant" });
  };
  const copiaIrJulgamento = document.createElement("div");
  copiaIrJulgamento.className = irJulgamento.className;
  copiaIrJulgamento.textContent = irJulgamento.textContent;
  let indice = 0;
  let selecionado = -1;
  let julgado = false;
  let copia = null;

  function preparar() {
    const caso = casos[indice];
    somAbertura.pause();
    somAbertura.currentTime = 0;
    reflexoAbertura.classList.remove("aceso");
    selecionado = -1;
    julgado = false;
    copia = null;
    titulo.textContent = caso.titulo;
    afirmacao.textContent = caso.afirmacao;
    item.querySelector(".al-item-repetido").textContent = caso.afirmacao;
    instrucao.textContent = "Abra o pergaminho para verificar se dá para chegar a essa conclusão com base no texto.";
    area.classList.add("fechado");
    area.classList.remove("revelado");
    item.removeAttribute("data-gabarito");
    abrir.setAttribute("aria-expanded", "false");
    abrir.hidden = false;
    fechar.hidden = folha.hidden = item.hidden = cadastrar.hidden = true;
    folha.replaceChildren();
    vidro.replaceChildren();
    lente.style.translate = "";
    lente.style.left = lente.style.top = "";
    pista.hidden = false;
    selecao.textContent = gabarito.textContent = retorno.textContent = retornoEvidencia.textContent = explicacao.textContent = "";
    escolhas.forEach(botao => {
      botao.disabled = true;
      botao.removeAttribute("aria-disabled");
      botao.classList.remove("marcada", "gabarito");
    });
  }

  function mover(x, y) {
    const raio = lente.offsetWidth / 2;
    const cx = Math.max(raio, Math.min(area.clientWidth - raio, x));
    const cy = Math.max(raio, Math.min(area.clientHeight - raio, y));
    lente.style.left = lente.style.top = "0px";
    lente.style.translate = `${cx - raio}px ${cy - raio}px`;
    area.style.setProperty("--al-luz-x", cx + "px");
    area.style.setProperty("--al-luz-y", cy + "px");
    if (!copia) return;
    const zoom = 1.3;
    copia.style.width = folha.offsetWidth + "px";
    copia.style.transform = `translate(${raio + (folha.offsetLeft - cx) * zoom}px, ${raio + (folha.offsetTop - cy) * zoom}px) scale(${zoom})`;
  }

  function estacionarLupa() {
    mover(area.clientWidth - lente.offsetWidth - 8, area.clientHeight - lente.offsetWidth / 2 - 15);
  }

  function centroTrecho(trecho) {
    const caixa = trecho.getBoundingClientRect();
    const papel = area.getBoundingClientRect();
    return { x: caixa.left - papel.left + caixa.width / 2, y: caixa.top - papel.top + caixa.height / 2 };
  }

  function escolher(posicao) {
    if (julgado || posicao === selecionado) return;
    selecionado = posicao;
    const trechos = folha.querySelectorAll(".al-fragmento");
    const trechosCopia = copia.querySelectorAll(".al-fragmento");
    trechos.forEach((botao, i) => {
      const marcado = i === posicao;
      botao.setAttribute("aria-pressed", String(marcado));
      trechosCopia[i].classList.toggle("marcada", marcado);
    });
    trechos[posicao].after(irJulgamento);
    trechosCopia[posicao].after(copiaIrJulgamento);
    escolhas.forEach(botao => { botao.disabled = false; });
    pista.hidden = true;
    selecao.textContent = `Trecho ${posicao + 1} marcado. Você pode trocar de trecho ou ir para o julgamento.`;
    irJulgamento.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
  }

  function criarTrecho(texto, posicao, interativo) {
    const trecho = document.createElement(interativo ? "button" : "div");
    const numero = document.createElement("span");
    numero.className = "al-fragmento-numero";
    numero.setAttribute("aria-hidden", "true");
    numero.textContent = String(posicao + 1).padStart(2, "0");
    const conteudo = document.createElement("span");
    conteudo.textContent = texto;
    trecho.className = "al-fragmento";
    trecho.append(numero, conteudo);
    if (interativo) {
      trecho.type = "button";
      trecho.setAttribute("aria-label", `Trecho ${posicao + 1}. ${texto}`);
      trecho.setAttribute("aria-pressed", "false");
      trecho.onclick = () => escolher(posicao);
    }
    return trecho;
  }

  function desenrolar(e) {
    if (!folha.hidden) return;
    somAbertura.play().catch(() => {});
    if (!reduz.matches && !prancha.classList.contains("al-cenario-pausado")) {
      reflexoAbertura.classList.add("aceso");
    }
    const caso = casos[indice];
    copia = document.createElement("div");
    copia.className = "al-folha";
    caso.trechos.forEach((texto, posicao) => {
      folha.append(criarTrecho(texto, posicao, true));
      copia.append(criarTrecho(texto, posicao, false));
    });
    vidro.append(copia);
    area.classList.remove("fechado");
    abrir.setAttribute("aria-expanded", "true");
    abrir.hidden = true;
    folha.hidden = fechar.hidden = item.hidden = false;
    instrucao.textContent = "1. Marque o trecho que mais ajuda a decidir se a afirmação é certa ou errada.";
    estacionarLupa();
    if (e.detail === 0) folha.firstElementChild.focus();
  }

  escolhas.forEach(botao => {
    botao.onclick = () => {
      if (julgado || selecionado < 0) return;
      julgado = true;
      const caso = casos[indice];
      const acertou = botao.value === caso.gabarito;
      irJulgamento.remove();
      copiaIrJulgamento.remove();
      const trechos = folha.querySelectorAll(".al-fragmento");
      const evidencia = trechos[caso.evidencia];
      const { x, y } = centroTrecho(evidencia);
      area.style.setProperty("--al-pista-x", x + "px");
      area.style.setProperty("--al-pista-y", y + "px");
      area.classList.add("revelado");
      instrucao.textContent = "O trecho decisivo está destacado no documento.";
      evidencia.classList.add("encontrada");
      copia.querySelectorAll(".al-fragmento")[caso.evidencia].classList.add("encontrada");
      trechos.forEach(trecho => trecho.setAttribute("aria-disabled", "true"));
      escolhas.forEach(opcao => {
        opcao.setAttribute("aria-disabled", "true");
        opcao.classList.toggle("gabarito", opcao.value === caso.gabarito);
      });
      botao.classList.add("marcada");
      item.dataset.gabarito = caso.gabarito;
      gabarito.textContent = caso.gabarito === "C" ? "Gabarito: certo" : "Gabarito: errado";
      retorno.textContent = acertou ? "Você acertou o julgamento." : `Você marcou ${botao.value === "C" ? "Certo" : "Errado"} e errou o julgamento.`;
      retornoEvidencia.textContent = selecionado === caso.evidencia
        ? `Você identificou o trecho decisivo, o trecho ${caso.evidencia + 1}.`
        : `Você marcou o trecho ${selecionado + 1}. O decisivo era o trecho ${caso.evidencia + 1}.`;
      explicacao.textContent = caso.comentario;
      cadastrar.hidden = false;
      estacionarLupa();
    };
  });
  cadastrar.onclick = () => {
    setAuthTab("criar");
    const form = document.getElementById("auth-form");
    (Array.from(form.querySelectorAll("input[required]")).find(campo => !campo.validity.valid)
      || document.getElementById("auth-email")).focus();
  };

  function centralizarCenario() {
    cenario.style.removeProperty("--al-cenario-x");
    cenario.style.removeProperty("--al-cenario-y");
  }
  const pausaCenario = prancha.querySelector(".al-pausa-cenario");
  pausaCenario.onclick = () => {
    const pausado = prancha.classList.toggle("al-cenario-pausado");
    pausaCenario.textContent = pausado ? "Retomar cenário" : "Pausar cenário";
    if (pausado) centralizarCenario();
  };
  prancha.addEventListener("pointermove", e => {
    if (reduz.matches || prancha.classList.contains("al-cenario-pausado") ||
      (e.pointerType !== "mouse" && !e.buttons)) return;
    const caixa = prancha.getBoundingClientRect();
    const x = (e.clientX - caixa.left) / caixa.width - .5;
    const y = (e.clientY - caixa.top) / caixa.height - .5;
    cenario.style.setProperty("--al-cenario-x", Math.max(-10, Math.min(10, x * -20)) + "px");
    cenario.style.setProperty("--al-cenario-y", Math.max(-8, Math.min(8, y * -16)) + "px");
  }, { passive: true });
  prancha.addEventListener("pointerleave", centralizarCenario);
  prancha.addEventListener("pointercancel", centralizarCenario);
  prancha.addEventListener("pointerup", e => {
    if (e.pointerType !== "mouse") centralizarCenario();
  });
  area.addEventListener("pointermove", e => {
    if (julgado || reduz.matches) return;
    const caixa = area.getBoundingClientRect();
    mover(e.clientX - caixa.left, e.clientY - caixa.top);
  }, { passive: true });
  area.addEventListener("pointerleave", () => {
    if (copia && !julgado) estacionarLupa();
  });
  folha.addEventListener("focusin", e => {
    if (julgado || !e.target.matches(".al-fragmento:focus-visible")) return;
    const { x, y } = centroTrecho(e.target);
    mover(x, y);
  });
  abrir.onclick = desenrolar;
  document.querySelector(".al-atalho").onclick = () => titulo.focus();
  fechar.onclick = () => { preparar(); abrir.focus(); };
  prancha.onkeydown = e => { if (e.key === "Escape" && !folha.hidden) fechar.click(); };
  proximo.onclick = () => {
    indice = (indice + 1) % casos.length;
    preparar();
    titulo.focus();
  };
  preparar();
  const tamanho = new ResizeObserver(() => {
    if (!area.isConnected) tamanho.disconnect();
    else if (copia) estacionarLupa();
  });
  tamanho.observe(area);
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
  $("#tab-entrar").tabIndex = entrar ? 0 : -1;
  $("#tab-criar").tabIndex = entrar ? -1 : 0;
  $("#auth-form").setAttribute("aria-labelledby", entrar ? "tab-entrar" : "tab-criar");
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
