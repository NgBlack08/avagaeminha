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

  /* Atlas de prova: a tela de entrada é sempre o papel marfim — quem usa o
     tema escuro volta a ele ao entrar (iniciarApp aplica o tema salvo). */
  document.documentElement.dataset.theme = "light";
  document.documentElement.dataset.visual = "atlas";

  MAIN().innerHTML = `
  <div class="atlas-login">
    <section class="al-painel" aria-labelledby="al-h">
      <div class="al-marca">Quest<span>Lab</span></div>
      <h1 id="al-h">Decifre o <u>padrão</u> da banca</h1>
      <p class="al-lead">Encontre a pista no pergaminho. Depois, julgue outro caso no estilo CEBRASPE e descubra se o seu raciocínio se sustenta. Experimente sem conta.</p>
      <button type="button" class="al-atalho">Experimentar o desafio ↓</button>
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
      <div class="al-prova">
        <p class="al-rubrica">Interpretação de texto</p>
        <h2 id="al-desafio"></h2>
        <p id="al-instrucao" class="al-instrucao"></p>
        <div class="al-experimento fechado">
          <button type="button" class="al-abrir" aria-controls="al-palavras" aria-describedby="al-desafio" aria-expanded="false"><span>Abrir pergaminho</span></button>
          <div id="al-palavras" class="al-folha" role="group" aria-describedby="al-desafio al-instrucao" hidden></div>
          <div class="al-lente" aria-hidden="true"><div class="al-vidro"></div><svg class="al-anel" viewBox="0 0 100 100"><circle cx="50" cy="50" r="46" pathLength="1"/></svg></div>
        </div>
        <div id="al-pista" class="al-resposta" role="status" aria-atomic="true"></div>
        <section class="al-item" aria-labelledby="al-item-titulo" hidden>
          <h3 id="al-item-titulo">Julgue o novo item</h3>
          <blockquote id="al-trecho" class="al-trecho"></blockquote>
          <p id="al-afirmacao"></p>
          <div class="al-escolhas" role="group" aria-label="Julgamento do item" aria-describedby="al-trecho al-afirmacao">
            <button type="button" value="C">Certo</button>
            <button type="button" value="E">Errado</button>
          </div>
          <p class="al-comentario" role="status" aria-atomic="true"></p>
          <button type="button" class="al-cadastrar" hidden>Criar conta para continuar treinando</button>
        </section>
        <div class="al-legenda">
          <button type="button" class="al-fechar" hidden>Fechar pergaminho</button>
          <button type="button" class="al-proximo">Outro enigma →</button></div>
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

/* A lente recorta a mesma página, na mesma posição, ampliada sob o vidro. */
function montarPranchaLogin() {
  const area = document.querySelector(".al-experimento");
  const folha = area.querySelector(".al-folha");
  const enigmas = [
    {
      pergunta: "O relatório permite afirmar que todos os pedidos foram aprovados?",
      texto: "Após a reunião de sexta-feira, a comissão informou que alguns pedidos de revisão foram aprovados pelo conselho durante a sessão.",
      alvo: "alguns", dica: "Que palavra indica a quantidade de pedidos aprovados?",
      leitura: "“Alguns” confirma que houve aprovações. O relatório deixa em aberto se todos os pedidos foram aprovados.",
      trecho: "Parte das mudas floresceu em agosto.",
      afirmacao: "O registro permite concluir que houve ao menos uma muda com flores em agosto.",
      gabarito: "C", comentario: "Se parte das mudas floresceu, pelo menos uma floresceu. É só isso que o item afirma."
    },
    {
      pergunta: "A nota confirma a data da vistoria?",
      texto: "Em nota publicada nesta manhã, a equipe informou que a vistoria da ponte poderá ocorrer na sexta-feira, durante o turno da tarde.",
      alvo: "poderá", dica: "Qual verbo indica o grau de certeza sobre a data?",
      leitura: "“Poderá” apresenta a sexta-feira como uma data possível. A nota ainda deixa a data em aberto.",
      trecho: "Há chance de geada na serra nesta noite.",
      afirmacao: "A previsão garante que haverá geada na serra nesta noite.",
      gabarito: "E", comentario: "“Há chance” admite uma noite com ou sem geada. Ao usar “garante”, o item transforma a possibilidade em certeza."
    },
    {
      pergunta: "Quando a recepção registrou o chamado?",
      texto: "Segundo o livro de ocorrências, a recepção iniciou o plantão às oito horas e registrou o chamado da oficina após o meio-dia.",
      alvo: "após", dica: "Qual palavra situa o registro em relação ao meio-dia?",
      leitura: "“Após” situa o registro em um momento posterior ao meio-dia. A hora exata continua desconhecida.",
      trecho: "A cortina subiu depois do terceiro sinal.",
      afirmacao: "Quando a cortina subiu, o terceiro sinal já havia soado.",
      gabarito: "C", comentario: "“Depois” fixa a ordem dos acontecimentos. Primeiro soou o terceiro sinal. Em seguida, a cortina subiu."
    },
    {
      pergunta: "A revisão, por si só, garante a aprovação?",
      texto: "Segundo o parecer da comissão, o conselho exige uma revisão do orçamento para aprovar o projeto de reforma da biblioteca.",
      alvo: "exige", dica: "Qual verbo torna a revisão obrigatória?",
      leitura: "“Exige” torna a revisão uma condição para aprovar o projeto. Mesmo revisado, ele ainda pode ser rejeitado.",
      trecho: "Só embarca no barco quem apresenta um bilhete.",
      afirmacao: "Pela regra, apresentar um bilhete basta para garantir o embarque.",
      gabarito: "E", comentario: "Todo passageiro precisa apresentar o bilhete. A regra ainda permite outras exigências para embarcar."
    },
    {
      pergunta: "A consulta pública abrange todos os documentos?",
      texto: "Durante o horário de atendimento, o arquivo libera todos os documentos do acervo para consulta pública, exceto os classificados como sigilosos.",
      alvo: "exceto", dica: "Qual palavra retira um grupo da regra geral?",
      leitura: "“Exceto” retira os documentos sigilosos do conjunto liberado para consulta pública.",
      trecho: "O museu abre todos os dias, salvo às terças-feiras.",
      afirmacao: "De acordo com esse horário, o museu abre às quartas-feiras.",
      gabarito: "C", comentario: "“Salvo” exclui apenas as terças-feiras. A quarta-feira continua entre os dias de abertura."
    }
  ];
  const prancha = area.closest(".al-prancha");
  const abrir = area.querySelector(".al-abrir");
  const lente = area.querySelector(".al-lente");
  const vidro = lente.querySelector(".al-vidro");
  const proximo = prancha.querySelector(".al-proximo");
  const fechar = prancha.querySelector(".al-fechar");
  const resposta = prancha.querySelector(".al-resposta");
  const instrucao = prancha.querySelector(".al-instrucao");
  let indice = Math.floor(Date.now() / 45000) % enigmas.length;
  let alvo, copia, descoberta, espera, aproximacao;
  const item = prancha.querySelector(".al-item");
  const trecho = item.querySelector(".al-trecho");
  const afirmacao = item.querySelector("#al-afirmacao");
  const escolhas = item.querySelectorAll(".al-escolhas button");
  const comentario = item.querySelector(".al-comentario");
  const cadastrar = item.querySelector(".al-cadastrar");
  const reduz = matchMedia("(prefers-reduced-motion: reduce)");
  const tempoLeitura = 1000;
  const anel = lente.querySelector(".al-anel circle");
  let emLeitura, volta, ponteiro;
  let arraste, ignorarClique = false;
  function cancelarLeitura() {
    clearTimeout(espera);
    emLeitura = null;
    ponteiro = null;
    volta?.cancel();
    lente.classList.remove("lendo");
  }
  function ler(palavra, posicao) {
    ponteiro = posicao;
    if (emLeitura === palavra || descoberta) return;
    cancelarLeitura();
    if (!palavra) return;
    emLeitura = palavra;
    ponteiro = posicao;
    lente.classList.add("lendo");
    if (!reduz.matches) {
      volta = anel.animate([{ strokeDashoffset: "1" }, { strokeDashoffset: "0" }], tempoLeitura);
    }
    espera = setTimeout(() => {
      const aindaSobre = !ponteiro || palavra.contains(document.elementFromPoint(ponteiro.x, ponteiro.y));
      cancelarLeitura();
      if (aindaSobre && area.isConnected && !document.hidden) escolher(palavra);
    }, tempoLeitura);
  }
  function preparar() {
    cancelarLeitura();
    clearTimeout(aproximacao);
    descoberta = false;
    alvo = copia = null;
    area.classList.add("fechado");
    area.classList.remove("revelado");
    folha.hidden = true;
    abrir.hidden = false;
    abrir.setAttribute("aria-expanded", "false");
    fechar.hidden = true;
    resposta.textContent = "";
    item.hidden = cadastrar.hidden = true;
    comentario.textContent = "";
    escolhas.forEach(botao => {
      botao.removeAttribute("aria-disabled");
      botao.classList.remove("marcada");
    });
    prancha.querySelector("h2").textContent = enigmas[indice].pergunta;
    instrucao.textContent = "Abra o pergaminho e encontre a palavra que decide a resposta.";
    lente.style.transform = "";
    lente.style.left = lente.style.top = "";
    folha.replaceChildren();
    vidro.replaceChildren();
  }
  function mover(x,y) {
    const r = lente.offsetWidth / 2;
    const cx = Math.max(r,Math.min(area.clientWidth-r,x));
    const cy = Math.max(r,Math.min(area.clientHeight-r,y));
    lente.style.left = lente.style.top = "0px";
    lente.style.transform = `translate(${cx-r}px,${cy-r}px)`;
    if (!copia) return;
    const z = 1.3;
    copia.style.width = folha.offsetWidth+"px";
    copia.style.transform = `translate(${r+(folha.offsetLeft-cx)*z}px,${r+(folha.offsetTop-cy)*z}px) scale(${z})`;
  }
  function descobrir() {
    if (descoberta) return;
    descoberta = true;
    area.classList.add("revelado");
    alvo.classList.add("encontrada");
    copia.children[Array.from(folha.children).indexOf(alvo)].classList.add("encontrada");
    const titulo = document.createElement("strong");
    const enigma = enigmas[indice];
    titulo.textContent = "Pista encontrada · “" + enigma.alvo + "”";
    resposta.replaceChildren(titulo, document.createTextNode(enigma.leitura));
    trecho.textContent = enigma.trecho;
    afirmacao.textContent = enigma.afirmacao;
    item.hidden = false;
    instrucao.textContent = "Aplique a mesma leitura ao item abaixo.";
  }
  escolhas.forEach(botao => {
    botao.onclick = () => {
      if (item.hidden || !cadastrar.hidden) return;
      const enigma = enigmas[indice];
      const gabarito = enigma.gabarito === "C" ? "Certo" : "Errado";
      const titulo = document.createElement("strong");
      titulo.textContent = botao.value === enigma.gabarito
        ? "Você acertou. " + gabarito + ". "
        : "Você marcou " + botao.textContent + ". Gabarito: " + gabarito + ". ";
      comentario.replaceChildren(titulo, document.createTextNode(enigma.comentario));
      botao.classList.add("marcada");
      escolhas.forEach(opcao => opcao.setAttribute("aria-disabled", "true"));
      cadastrar.hidden = false;
    };
  });
  cadastrar.onclick = () => {
    setAuthTab("criar");
    const form = document.getElementById("auth-form");
    (Array.from(form.querySelectorAll("input[required]")).find(campo => !campo.validity.valid)
      || document.getElementById("auth-email")).focus();
  };
  function escolher(palavra) {
    if (palavra === alvo) descobrir();
    else if (!descoberta) resposta.textContent = enigmas[indice].dica;
  }
  function desenrolar(teclado) {
    if (!folha.hidden) return;
    area.classList.remove("fechado");
    abrir.setAttribute("aria-expanded","true");
    abrir.hidden = true;
    fechar.hidden = false;
    folha.hidden = false;
    instrucao.textContent = "Deslize a lupa e pare por 1 segundo sobre a palavra. Toque para fixar a lupa ou use as setas e Enter. A leitura leva o mesmo tempo.";
    enigmas[indice].texto.split(" ").forEach((termo,i) => {
      if(i) folha.append(" ");
      const btn=document.createElement("button");
      btn.type="button"; btn.textContent=termo; btn.tabIndex=i===0?0:-1;
      if(termo.replace(/[.,]/g,"")===enigmas[indice].alvo) alvo=btn;
      folha.append(btn);
    });
    copia=document.createElement("p");
    copia.className="al-folha";
    for(const palavra of folha.children) {
      if(copia.children.length) copia.append(" ");
      const span=document.createElement("span"); span.textContent=palavra.textContent; copia.append(span);
    }
    vidro.replaceChildren(copia);
    estacionarLupa();
    if(teclado) folha.firstElementChild.focus();
  }
  abrir.onclick=e=>desenrolar(e.detail===0);
  document.querySelector(".al-atalho").onclick = () => {
    (folha.hidden ? abrir : folha.querySelector('[tabindex="0"]')).focus();
  };
  function focalizarPalavra(palavra) {
    const p = palavra.getBoundingClientRect(), a = area.getBoundingClientRect();
    mover(p.left-a.left+p.width/2,p.top-a.top+p.height/2);
  }
  function estacionarLupa() {
    mover(area.clientWidth - lente.offsetWidth, area.clientHeight - lente.offsetWidth / 2 - 8);
  }
  function seguir(e) {
    const caixa=area.getBoundingClientRect();
    const x=e.clientX-caixa.left-area.clientLeft,y=e.clientY-caixa.top-area.clientTop;
    clearTimeout(aproximacao);
    if(folha.hidden && abrir.matches(":hover")) aproximacao=setTimeout(()=>desenrolar(false),320);
    const elemento = document.elementFromPoint(e.clientX, e.clientY);
    const palavra = folha.contains(elemento) ? elemento.closest("button") : null;
    if (!reduz.matches || e.pointerType !== "mouse") mover(x,y);
    else if (palavra && palavra !== emLeitura) focalizarPalavra(palavra);
    ler(palavra, {x:e.clientX, y:e.clientY});
  }
  area.onpointerdown=e=>{
    if (e.pointerType === "mouse") { ignorarClique = false; return; }
    if (folha.hidden || !e.isPrimary || arraste) return;
    ignorarClique = false;
    arraste = { id:e.pointerId, x:e.clientX, y:e.clientY };
    area.setPointerCapture(e.pointerId);
    seguir(e);
  };
  area.onpointermove=e=>{
    if (e.pointerType === "mouse") { seguir(e); return; }
    if (arraste?.id !== e.pointerId) return;
    if (Math.hypot(e.clientX-arraste.x, e.clientY-arraste.y) > 6) ignorarClique = true;
    seguir(e);
  };
  area.onpointerup=e=>{
    if (arraste?.id !== e.pointerId) return;
    seguir(e);
    arraste = null;
    area.releasePointerCapture(e.pointerId);
  };
  area.onpointercancel=area.onlostpointercapture=e=>{
    if (arraste?.id !== e.pointerId) return;
    arraste = null;
    ignorarClique = true;
    cancelarLeitura();
  };
  area.onpointerleave=e=>{if(e.pointerType==="mouse") cancelarLeitura();clearTimeout(aproximacao);};
  folha.onclick=e=>{
    if (ignorarClique && e.detail !== 0) return;
    if(e.target.tagName!=="BUTTON") return;
    focalizarPalavra(e.target);
    ler(e.target, e.detail ? {x:e.clientX, y:e.clientY} : null);
  };
  folha.addEventListener("focusout", cancelarLeitura);
  folha.addEventListener("focusin", e=>{
    if(e.target.tagName!=="BUTTON")return;
    const anterior=folha.querySelector('[tabindex="0"]');
    if(anterior) anterior.tabIndex=-1;
    e.target.tabIndex=0;
    focalizarPalavra(e.target);
  });
  folha.onkeydown=e=>{
    const ir={"ArrowRight":"nextElementSibling","ArrowLeft":"previousElementSibling"}[e.key];
    if(ir){e.preventDefault();e.target[ir]?.focus();}
  };
  folha.setAttribute("aria-label","Palavras do pergaminho");
  fechar.onclick=()=>{preparar();abrir.focus();};
  prancha.onkeydown=e=>{if(e.key==="Escape" && !folha.hidden) fechar.click();};
  proximo.onclick=()=>{indice=(indice+1)%enigmas.length;preparar();abrir.focus();};
  preparar();
  const ocultar = () => {
    if (document.hidden) { cancelarLeitura(); clearTimeout(aproximacao); }
  };
  const interromperFora = e => {
    if (!area.contains(e.target)) cancelarLeitura();
  };
  document.addEventListener("pointerdown", interromperFora, true);
  window.addEventListener("blur", cancelarLeitura);
  document.addEventListener("visibilitychange", ocultar);
  const relogio=setInterval(()=>{
    if(!area.isConnected){
      clearInterval(relogio); cancelarLeitura(); tamanho.disconnect();
      document.removeEventListener("pointerdown", interromperFora, true);
      window.removeEventListener("blur", cancelarLeitura);
      document.removeEventListener("visibilitychange", ocultar);
      return;
    }
    if(folha.hidden && !document.hidden && !prancha.matches(":hover, :focus-within")){
      indice=(indice+1)%enigmas.length;preparar();
    }
  },45000);
  const tamanho=new ResizeObserver(()=>{
    if (!copia) return;
    if (emLeitura && !ponteiro) focalizarPalavra(emLeitura);
    else {
      cancelarLeitura();
      estacionarLupa();
    }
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
