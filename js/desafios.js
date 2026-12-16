/* =====================================================================
   QUESTLAB — Ranking & Desafios (duelos assíncronos)
   - Ranking público dos maiores vencedores (via função SECURITY DEFINER
     no Supabase; nunca expõe e-mail — só o nickname escolhido).
   - Desafio direcionado: o desafiante joga N questões; o adversário
     responde EXATAMENTE as mesmas e vence a maior pontuação líquida.
   ===================================================================== */

let DUELO = null; /* estado do duelo em andamento */

/* Período do ranking exibido: "semana" (desde segunda 00h, mesmo corte
   de calcularMetaSemanal()), "mes" (desde o dia 1) ou "geral" (histórico
   completo). Mantém competição viva para quem chegou depois do início
   da plataforma, sem exigir nenhum job de reset — é só um filtro de
   data no RPC. */
let rankingPeriodo = "semana";
function setRankingPeriodo(p) { rankingPeriodo = p; renderRanking(); }

/* ---------------- Wrappers de dados (Supabase) ---------------- */
/* Devolvem null quando a leitura FALHA, e [] quando ela deu certo e não há
   ninguém. A distinção existe porque as duas situações produziam a mesma
   tela — "Ainda não há duelos concluídos" —, e uma delas é mentira: sessão
   expirada, rede caída ou permissão negada viravam "o ranking está vazio".
   É a mesma degradação silenciosa que carregarEstadoNuvem já corrigiu. */
async function carregarRanking(periodo) {
  const { data, error } = await supa.rpc("ranking_desafios", { p_periodo: periodo });
  if (error) { console.error("Erro ao carregar ranking:", error); return null; }
  return data || [];
}
async function carregarRankingPontuadores(periodo) {
  const { data, error } = await supa.rpc("ranking_pontuadores_desafios", { p_periodo: periodo });
  if (error) { console.error("Erro ao carregar ranking de pontuadores:", error); return null; }
  return data || [];
}
/* Sessão pode ter caído entre abrir a tela e a consulta sair — o logout por
   inatividade é de 30 minutos e a aba costuma ficar aberta. Sem esta guarda,
   `CURRENT_USER.id` lançava TypeError de dentro do Promise.all de
   renderRanking, a exceção escapava e o loader "Carregando ranking…" nunca
   era removido: a tela ficava parada para sempre, sem erro visível. */
function semSessao() { return !CURRENT_USER || !CURRENT_USER.id; }

/* Duelos do aluno via RPC meus_desafios (v7.286): o servidor devolve "meu"
   e "dele" e só preenche o placar do adversário quando os dois terminaram —
   o placar fechado não depende de o cliente se comportar. Uma chamada só
   alimenta as três listas. */
let _meusDesafiosPromessa = null;
function carregarMeusDesafios() {
  if (semSessao()) return Promise.resolve(null);
  if (!_meusDesafiosPromessa) {
    _meusDesafiosPromessa = supa.rpc("meus_desafios").then(({ data, error }) => {
      if (error) { console.error("Erro ao carregar duelos:", error); return null; }
      return data || [];
    });
    setTimeout(() => { _meusDesafiosPromessa = null; }, 1500);
  }
  return _meusDesafiosPromessa;
}
async function carregarDesafiosPendentes() {
  const l = await carregarMeusDesafios();
  return l && l.filter(d => d.papel === "desafiado" && d.status === "pendente");
}
async function carregarDesafiosEnviados() {
  const l = await carregarMeusDesafios();
  return l && l.filter(d => d.papel === "desafiante" && d.status === "pendente");
}
async function carregarHistoricoDesafios() {
  const l = await carregarMeusDesafios();
  return l && l.filter(d => d.status === "concluido").slice(0, 12);
}

async function salvarNickname() {
  const val = ($("#nick-input").value || "").trim();
  const msg = $("#nick-msg");
  if (!/^[0-9A-Za-zÀ-ÿ_. ]{3,20}$/.test(val)) {
    msg.style.color = "var(--bad)";
    msg.textContent = "Use de 3 a 20 caracteres (letras, números, espaço, _ ou .).";
    return;
  }
  msg.style.color = "var(--muted)"; msg.textContent = "Salvando…";
  const { error } = await supa.from("profiles")
    .update({ nickname: val, updated_at: new Date().toISOString() })
    .eq("id", CURRENT_USER.id);
  if (error) {
    msg.style.color = "var(--bad)";
    msg.textContent = /duplicate|unique/i.test(error.message)
      ? "Esse nickname já está em uso. Escolha outro."
      : "Não foi possível salvar: " + error.message;
    return;
  }
  APP_STATE.config.nickname = val;
  renderRanking();
}

/* ---------------- Tela: Ranking & Desafios ---------------- */
async function renderRanking() {
  MAIN().innerHTML = topbar("Ranking & Desafios",
    "Os maiores vencedores da plataforma — desafie outros candidatos em duelos de questões",
    APP_STATE.config.nickname ? `<button class="btn small" onclick="abrirNovoDesafio()">⚔ Novo desafio</button>` : "") +
    `<div class="empty" id="ranking-load"><div class="big">🏆</div>Carregando ranking…</div>`;

  /* Sem nickname: precisa criar para participar */
  if (!APP_STATE.config.nickname) {
    const [ranking, pontuadores] = await Promise.all([carregarRanking(rankingPeriodo), carregarRankingPontuadores(rankingPeriodo)]);

    /* Mesma guarda de renderAdmin: se o usuário trocou de tela enquanto o
       ranking carregava, o insertAdjacentHTML abaixo colaria o conteúdo no
       fim da view errada. */
    if (currentView !== "ranking") return;
    MAIN().querySelector("#ranking-load")?.remove();
    MAIN().insertAdjacentHTML("beforeend", `
      <div class="card" style="margin-bottom:16px">
        <h3>🎭 Crie seu nickname para competir</h3>
        <p style="color:var(--muted);font-size:14px;margin:6px 0 12px">
          Para aparecer no ranking e desafiar outros candidatos, escolha um nickname público.
          Seu e-mail nunca é exibido para ninguém.</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:flex-end">
          <label class="f" style="flex:1;min-width:200px">Nickname
            <input type="text" id="nick-input" maxlength="20" placeholder="ex.: FuturoDelegado_AL" autocomplete="off"></label>
          <button class="btn" onclick="salvarNickname()">Salvar nickname</button>
        </div>
        <div id="nick-msg" style="margin-top:8px;font-size:13px;min-height:18px" role="status" aria-live="polite"></div>
      </div>
      ${periodoFiltroHtml()}
      ${podiosHtml(ranking, pontuadores, null)}
      ${rankingTabelaHtml(ranking, null)}`);
    return;
  }

  /* allSettled em vez de all: com `all`, uma única rejeição abortava o
     render inteiro e o loader "Carregando ranking…" ficava na tela para
     sempre. Aqui cada fonte falha por conta própria e a tela ainda sai. */
  const partes = await Promise.allSettled([
    carregarRanking(rankingPeriodo), carregarRankingPontuadores(rankingPeriodo), carregarDesafiosPendentes(), carregarDesafiosEnviados(), carregarHistoricoDesafios()
  ]);
  const [ranking, pontuadores, pendentes, enviados, historico] =
    partes.map(r => (r.status === "fulfilled" ? r.value : null));
  const eu = APP_STATE.config.nickname;
  if (currentView !== "ranking") return;
  MAIN().querySelector("#ranking-load")?.remove();

  let html = "";

  /* Desafios pendentes recebidos */
  if (pendentes && pendentes.length) {
    html += `<div class="card" style="margin-bottom:16px">
      <h3>📥 Desafios esperando por você <span class="tag bad">${pendentes.length}</span></h3>
      ${pendentes.map(d => `
        <div class="desafio-item">
          <div class="desafio-info">
            <b>${escapeHtml(d.nickname_desafiante)}</b> te desafiou · ${d.n} questões${d.disciplina ? " · " + escapeHtml(d.disciplina) : ""}
            <div class="hint">${d.tentativa_iniciada
              ? "Você já abriu este duelo. Uma tentativa por duelo: abrir de novo encerra com o que faltava em branco."
              : "Placar fechado: a marca do adversário só aparece quando você terminar."}</div>
          </div>
          <div class="desafio-acoes">
            <button class="btn small" onclick="aceitarDesafio('${d.id}')">${d.tentativa_iniciada ? "Encerrar tentativa" : "⚔ Aceitar"}</button>
            <button class="btn ghost small" onclick="recusarDesafio('${d.id}')">Recusar</button>
          </div>
        </div>`).join("")}
    </div>`;
  }

  /* Filtro de período + pódios em destaque: top 3 vencedores e top 3 maiores pontuadores */
  html += periodoFiltroHtml();
  html += podiosHtml(ranking, pontuadores, eu);

  /* Ranking completo (tabela) */
  html += rankingTabelaHtml(ranking, eu);

  /* Enviados aguardando resposta */
  if (enviados && enviados.length) {
    html += `<div class="card" style="margin-top:16px">
      <h3>📤 Seus desafios aguardando resposta</h3>
      ${enviados.map(d => `<div class="radar-linha">⏳ Você desafiou <b>${escapeHtml(d.nickname_desafiado)}</b> · ${d.n} questões
        <span class="pct">sua marca: ${d.meu_liquida} líquida</span></div>`).join("")}
    </div>`;
  }

  /* Histórico de duelos concluídos */
  if (historico && historico.length) {
    html += `<div class="card" style="margin-top:16px">
      <h3>🗡 Histórico de duelos</h3>
      ${historico.map(d => desafioHistoricoLinha(d)).join("")}
    </div>`;
  }

  MAIN().insertAdjacentHTML("beforeend", html);
}

/* ---------------- Filtro de período ---------------- */
const RANKING_PERIODOS = [
  { id: "semana", nome: "Esta semana", prep: "nesta semana" },
  { id: "mes", nome: "Este mês", prep: "neste mês" },
  { id: "geral", nome: "Geral", prep: "" },
];
function periodoLabel(periodo) {
  return (RANKING_PERIODOS.find(p => p.id === periodo) || {}).nome || "";
}
function periodoPrep(periodo) {
  return (RANKING_PERIODOS.find(p => p.id === periodo) || {}).prep || "";
}
function periodoFiltroHtml() {
  return `<div class="estr-filtros" style="margin-bottom:16px">
    ${RANKING_PERIODOS.map(p => `<button class="chip ${rankingPeriodo === p.id ? "active" : ""}" onclick="setRankingPeriodo('${p.id}')">${escapeHtml(p.nome)}</button>`).join("")}
  </div>`;
}

/* ---------------- Pódios em destaque (top 3) ---------------- */
/* Alturas fixas (visual clássico de pódio: 1º ao centro e mais alto),
   a magnitude real de cada um fica no número exibido, não na barra —
   evita barras desproporcionais quando os valores são pequenos ou empatados. */
const PODIO_POSICOES = [
  { idx: 1, medalha: "🥈", cls: "p2", alturaPx: 84 },
  { idx: 0, medalha: "🥇", cls: "p1", alturaPx: 116 },
  { idx: 2, medalha: "🥉", cls: "p3", alturaPx: 62 },
];
function podioHtml(lista, { titulo, icone, sufixo, vazio }) {
  if (!lista.length) {
    return `<div class="card podio-card">
      <h3>${icone} ${escapeHtml(titulo)}</h3>
      <div class="empty"><div class="big">🏅</div>${escapeHtml(vazio)}</div>
    </div>`;
  }
  const posicoes = PODIO_POSICOES.filter(p => lista[p.idx]);
  return `<div class="card podio-card">
    <h3>${icone} ${escapeHtml(titulo)}</h3>
    <div class="podio">
      ${posicoes.map(p => {
        const r = lista[p.idx];
        return `<div class="podio-col ${p.cls} ${r.souEu ? "souEu" : ""}">
          <div class="podio-nome" title="${escapeHtml(r.nickname)}">${escapeHtml(r.nickname)}${r.souEu ? ' <span class="tag accent">você</span>' : ""}</div>
          <div class="podio-valor">${r.valor}${sufixo || ""}</div>
          <div class="podio-barra" style="height:${p.alturaPx}px">
            <span class="podio-medalha">${p.medalha}</span>
          </div>
          <div class="podio-sub">${escapeHtml(r.sub)}</div>
        </div>`;
      }).join("")}
    </div>
  </div>`;
}
function podiosHtml(ranking, pontuadores, eu) {
  /* null em qualquer das duas listas = leitura falhou. Quem avisa é a
     tabela, logo abaixo; pódio vazio aqui apenas reforçaria o engano. */
  if (ranking === null || pontuadores === null) return "";
  const rotulo = periodoLabel(rankingPeriodo);
  const vencedores = ranking.filter(r => Number(r.vitorias) > 0).slice(0, 3)
    .map(r => ({ nickname: r.nickname, valor: r.vitorias, sub: `${r.derrotas}D · ${r.empates}E`, souEu: eu && r.nickname === eu }));
  const pontuadoresTop = pontuadores.slice(0, 3)
    .map(r => ({ nickname: r.nickname, valor: r.pontos, sub: `${r.duelos} duelo${r.duelos == 1 ? "" : "s"}`, souEu: eu && r.nickname === eu }));
  const vazioPeriodo = rankingPeriodo === "geral" ? "" : ` (${rotulo.toLowerCase()})`;
  return `<div class="grid cols-2 podios-grid" style="margin-bottom:16px">
    ${podioHtml(vencedores, {
      titulo: `Top 3 vencedores de confronto — ${rotulo}`, icone: "⚔",
      sufixo: " vit.", vazio: `Ainda não há vencedores de duelos${vazioPeriodo}. Desafie alguém!`,
    })}
    ${podioHtml(pontuadoresTop, {
      titulo: `Top 3 maiores pontuadores em questões — ${rotulo}`, icone: "💯",
      sufixo: " ✔", vazio: `Ainda não há questões respondidas em desafios${vazioPeriodo}.`,
    })}
  </div>`;
}

function rankingTabelaHtml(rankingCompleto, eu) {
  const rotulo = periodoLabel(rankingPeriodo);
  /* null = a leitura falhou. Dizer isso é obrigatório: o aluno precisa saber
     que o que está vendo não é o estado real da competição. */
  if (rankingCompleto === null) {
    return `<div class="card"><h3>🏆 Ranking dos maiores vencedores — ${rotulo}</h3>
      <div class="aviso" style="border-left-color:var(--warn)">Não foi possível carregar o ranking agora.
      Isso costuma ser sessão expirada ou falha de rede — <b>não</b> quer dizer que não há duelos.
      Entre novamente ou tente daqui a pouco.</div></div>`;
  }
  const vazioPeriodo = rankingPeriodo === "geral" ? "" : ` ${periodoPrep(rankingPeriodo)}`;
  /* Fora do "geral", esconde quem não jogou no período — senão a tabela
     vira a lista inteira de nicknames cadastrados, quase toda zerada. */
  const ranking = rankingPeriodo === "geral" ? rankingCompleto : rankingCompleto.filter(r => Number(r.total) > 0);
  if (!ranking.length) {
    return `<div class="card"><h3>🏆 Ranking dos maiores vencedores — ${rotulo}</h3>
      <div class="empty"><div class="big">🥇</div>Ainda não há duelos concluídos${vazioPeriodo}. Seja o primeiro a desafiar alguém!</div></div>`;
  }
  const medalha = i => i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : `${i + 1}º`;
  return `<div class="card">
    <h3>🏆 Ranking dos maiores vencedores — ${rotulo}</h3>
    <div class="chart-scroll">
    <table class="ranking-tab">
      <thead><tr><th>#</th><th>Nickname</th><th>Vitórias</th><th>Derrotas</th><th>Empates</th><th>Aproveit.</th></tr></thead>
      <tbody>
        ${ranking.map((r, i) => {
          const jogos = Number(r.total) || 0;
          const aprov = jogos ? Math.round((Number(r.vitorias) / jogos) * 100) : 0;
          const souEu = eu && r.nickname === eu;
          return `<tr class="${souEu ? "me" : ""}">
            <td class="rk-pos">${medalha(i)}</td>
            <td class="rk-nome">${escapeHtml(r.nickname)}${souEu ? ' <span class="tag accent">você</span>' : ""}</td>
            <td class="rk-v">${r.vitorias}</td>
            <td>${r.derrotas}</td>
            <td>${r.empates}</td>
            <td>${jogos ? aprov + "%" : "—"}</td>
          </tr>`;
        }).join("")}
      </tbody>
    </table></div>
    <div style="font-size:12px;color:var(--muted);margin-top:8px">Ordenado por vitórias e, em caso de empate, por aproveitamento.</div>
  </div>`;
}

function desafioHistoricoLinha(d) {
  const uid = CURRENT_USER.id;
  const meu = d.meu_liquida, dele = d.dele_liquida;
  const oponente = d.papel === "desafiante" ? d.nickname_desafiado : d.nickname_desafiante;
  let tag;
  if (d.vencedor_id === uid) tag = '<span class="tag ok">vitória</span>';
  else if (d.vencedor_id === null) tag = '<span class="tag">empate</span>';
  else tag = '<span class="tag bad">derrota</span>';
  return `<div class="radar-linha">🆚 <b>${escapeHtml(oponente)}</b> · ${d.n} questões
    <span class="pct">${meu} × ${dele} líquida</span> ${tag}</div>`;
}

/* ---------------- Criar desafio ---------------- */
async function abrirNovoDesafio() {
  const ranking = await carregarRanking();
  if (ranking === null) {
    await mostrarAlerta("Não foi possível carregar a lista de adversários agora. Verifique sua conexão ou entre novamente.", "Falha ao abrir o desafio");
    navigate("ranking");
    return;
  }
  const eu = APP_STATE.config.nickname;
  const oponentes = ranking.filter(r => r.nickname !== eu);
  MAIN().innerHTML = topbar("Novo desafio", "Escolha o adversário e o tamanho do duelo", `<button class="btn ghost small" onclick="navigate('ranking')">← Voltar</button>`) +
    `<div class="card sim-setup">
      <h3>⚔ Montar duelo</h3>
      <div class="opts">
        <label class="f">Nickname do adversário
          <input type="text" id="dz-oponente" list="dz-lista" maxlength="20" placeholder="digite o nickname" autocomplete="off">
          <datalist id="dz-lista">${oponentes.map(o => `<option value="${escapeHtml(o.nickname)}">`).join("")}</datalist>
        </label>
        <label class="f">Número de questões<select id="dz-n">
          <option value="5">5 (rápido)</option><option value="10" selected>10</option><option value="20">20</option>
        </select></label>
        <label class="f">Disciplina<select id="dz-disc">
          <option value="">Todas</option>${listaDisciplinas().map(d => `<option>${escapeHtml(d)}</option>`).join("")}
        </select></label>
      </div>
      <button class="btn" onclick="iniciarDueloCriar()">Começar a responder →</button>
      <div class="aviso"><b>Regras, antes de começar.</b> Você responde primeiro; o adversário recebe as mesmas questões, na mesma ordem.
        Pontuação líquida = acertos − erros (branco vale 0), calculada no servidor a partir das respostas.
        Empate na líquida: vence quem errou menos; persistindo, o menor tempo; se tudo coincidir, empate.
        Uma tentativa por duelo: sair no meio conta o que faltou como em branco.
        Placar fechado: ninguém vê a marca do outro até os dois terminarem. Gabarito e comentários só no fim.</div>
    </div>`;
}

async function iniciarDueloCriar() {
  const oponente = ($("#dz-oponente").value || "").trim();
  const n = +$("#dz-n").value;
  const disciplina = $("#dz-disc").value || null;
  const eu = APP_STATE.config.nickname;
  if (!oponente) { await mostrarAlerta("Digite o nickname do adversário."); return; }
  if (oponente === eu) { await mostrarAlerta("Você não pode desafiar a si mesmo."); return; }
  /* Duelo é CERTO/ERRADO, como o Modo Prova oficial. A tela do duelo
     desenha só os três botões (CERTO/ERRADO/Em branco): um item de
     múltipla escolha sorteado aqui chegaria ao aluno sem as próprias
     alternativas na tela — "assinale a correta" sem nada para assinalar,
     e o acerto viraria sorte de o gabarito ser C ou E. A pontuação
     líquida do duelo (cada erro anula um acerto) também pressupõe C/E. */
  const questoes = montarProva(n, { ...(disciplina ? { disciplina } : {}), formato: "CE" });
  if (!questoes.length) { await mostrarAlerta("Nenhuma questão encontrada com esse filtro."); return; }
  /* O desafio nasce no servidor ANTES de jogar, com o horário de início de
     lá: não dá para refazer e mandar só a melhor marca. */
  const { data: desafioId, error } = await supa.rpc("iniciar_duelo", {
    p_desafiado_nickname: oponente, p_qids: questoes.map(q => q.id), p_disciplina: disciplina,
  });
  if (error || !desafioId) { await mostrarAlerta("Não foi possível iniciar o duelo: " + traduzErroDesafio(error ? error.message : "")); return; }
  DUELO = {
    modo: "criar", oponente, disciplina, desafioId,
    questoes, qids: questoes.map(q => q.id),
    idx: 0, respostas: [], inicioQ: Date.now(), inicioTotal: Date.now(),
  };
  renderDueloRunner();
}

/* ---------------- Aceitar / responder desafio ---------------- */
async function aceitarDesafio(id) {
  /* Marca no servidor o início da tentativa. Se já tinha começado (recarregou,
     abriu em outra aba), o servidor encerra com o restante em branco. */
  const { data, error } = await supa.rpc("iniciar_resposta_duelo", { p_id: id });
  if (error || !data) { await mostrarAlerta("Não foi possível abrir o desafio: " + traduzErroDesafio(error ? error.message : "")); renderRanking(); return; }
  if (data.encerrado) {
    await mostrarAlerta("Este duelo já tinha sido aberto. Uma tentativa por duelo: ele foi encerrado com os itens não respondidos em branco.", "Tentativa encerrada");
    renderRanking(); return;
  }
  const questoes = (data.qids || []).map(qid => QUESTOES.find(q => q.id === qid)).filter(Boolean);
  if (questoes.length !== data.n) { await mostrarAlerta("As questões deste desafio não estão disponíveis nesta versão do app. Atualize a página e tente de novo."); return; }
  DUELO = {
    modo: "responder", oponente: data.nickname_desafiante, desafioId: id,
    disciplina: data.disciplina,
    questoes, qids: questoes.map(q => q.id),
    idx: 0, respostas: [], inicioQ: Date.now(), inicioTotal: Date.now(),
  };
  renderDueloRunner();
}

async function recusarDesafio(id) {
  const ok = await mostrarConfirm("Recusar este desafio? Ele será descartado.", "Recusar desafio");
  if (!ok) return;
  const { error } = await supa.rpc("recusar_desafio", { p_id: id });
  if (error) { await mostrarAlerta("Não foi possível recusar: " + error.message); return; }
  renderRanking();
}

/* ---------------- Runner do duelo (sequencial, sem feedback) ---------------- */
function renderDueloRunner() {
  const q = DUELO.questoes[DUELO.idx];
  const n = DUELO.questoes.length;
  const pct = (DUELO.idx / n) * 100;
  DUELO.inicioQ = Date.now();
  DUELO.escolha = null;
  const ultimo = DUELO.idx + 1 >= n;
  /* Atlas de prova: mesmo padrão da Questão única — escolher (contorno + ✓)
     e confirmar (único botão cheio); a confirmação grava e avança. As
     REGRAS do duelo continuam as do servidor de hoje (ver o alvo "superar"
     e o desempate por tempo): placar fechado e desempate novo dependem da
     migração no Supabase que calcula o placar a partir das respostas. */
  MAIN().innerHTML =
    `<div class="duelo-bar">
      <div class="pv-meta">
        <span class="q-rot">Duelo com ${escapeHtml(DUELO.oponente)} · item ${DUELO.idx + 1} de ${n}</span>
        <span class="tag">🔒 placar fechado</span>
      </div>
      <span class="duelo-timer tnum" id="duelo-timer" aria-label="Tempo decorrido">0:00</span>
    </div>
    <div class="duelo-prog" aria-hidden="true">${DUELO.questoes.map((_, i) => `<i class="${i < DUELO.idx ? "f" : i === DUELO.idx ? "a" : ""}"></i>`).join("")}</div>
    <div class="sr-only">Progresso: ${Math.round(pct)}%</div>
    <div class="card q-card duelo-card" style="margin-top:14px">
      <div class="q-head">
        <span class="tag accent">${q.id}</span>
        <span class="tag">${escapeHtml(q.disciplina)}</span>
        <span class="tag">${escapeHtml(q.assunto)}</span>
        <span class="tag diff">${"●".repeat(q.dificuldade) + "○".repeat(3 - q.dificuldade)}</span>
      </div>
      ${q.textoApoio ? textoBaseHtml(q) : ""}
      <div class="q-enunciado">${ligarRefsTexto(q, escapeHtml(q.enunciado))}</div>
      <div class="q-actions" role="group" aria-label="Sua resposta">
        <button type="button" class="btn q-op" data-op="C" aria-pressed="false" onclick="dueloEscolher('C')">Certo</button>
        <button type="button" class="btn q-op" data-op="E" aria-pressed="false" onclick="dueloEscolher('E')">Errado</button>
        <button type="button" class="btn ghost q-op q-op-branco" data-op="B" aria-pressed="false" onclick="dueloEscolher('B')">Deixar em branco</button>
      </div>
      <div class="q-confirma-linha">
        <button type="button" class="btn q-confirmar" id="duelo-ok" hidden onclick="dueloConfirmar()">Confirmar</button>
      </div>
      <p class="hint" style="margin-top:12px">Escolha e confirme: a confirmação registra a resposta e ${ultimo ? "encerra o duelo" : "avança ao próximo item"}. Gabarito e comentários só no fim.</p>
    </div>`;
  iniciarTimerDuelo();
}

function dueloEscolher(resp) {
  if (!DUELO) return;
  DUELO.escolha = DUELO.escolha === resp ? null : resp;
  document.querySelectorAll(".duelo-card [data-op]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.op === DUELO.escolha)));
  const ok = $("#duelo-ok");
  ok.hidden = !DUELO.escolha;
  if (DUELO.escolha) {
    const rot = { C: "Certo", E: "Errado", B: "em branco" }[DUELO.escolha];
    const ultimo = DUELO.idx + 1 >= DUELO.questoes.length;
    ok.textContent = `Confirmar: ${rot} ${ultimo ? "e encerrar" : `e ir ao item ${DUELO.idx + 2}`}`;
  } else {
    ok.textContent = "Confirmar";
  }
}
function dueloConfirmar() {
  if (DUELO && DUELO.escolha) dueloResponder(DUELO.escolha);
}

let dueloTimerInterval = null;
function iniciarTimerDuelo() {
  pararTimerDuelo();
  dueloTimerInterval = setInterval(() => {
    const el = $("#duelo-timer"); if (!el || !DUELO) return;
    const seg = Math.floor((Date.now() - DUELO.inicioTotal) / 1000);
    el.textContent = Math.floor(seg / 60) + ":" + String(seg % 60).padStart(2, "0");
  }, 1000);
}
function pararTimerDuelo() { if (dueloTimerInterval) { clearInterval(dueloTimerInterval); dueloTimerInterval = null; } }

function dueloResponder(resp) {
  if (!DUELO) return;
  const q = DUELO.questoes[DUELO.idx];
  const tempoMs = Date.now() - DUELO.inicioQ;
  const res = registrarResposta(q.id, resp, tempoMs, null); /* alimenta stats/SRS/XP também */
  /* Pelo helper, e não por `resp === "B"`: "B" só significa branco em
     CERTO/ERRADO. O duelo é C/E hoje, mas a comparação crua era uma
     armadilha esperando o dia em que deixasse de ser. */
  DUELO.respostas.push({ qid: q.id, resp, correta: res.correta, branco: respostaEmBranco(q, resp), tempoMs });
  DUELO.idx++;
  if (DUELO.idx >= DUELO.questoes.length) { finalizarDuelo(); return; }
  renderDueloRunner();
  window.scrollTo(0, 0);
}

/* Respostas na ordem dos itens; o que não foi respondido vai como branco. */
function respostasDoDuelo(st) {
  return st.questoes.map((q, i) => {
    const r = st.respostas[i];
    return !r || r.branco ? "B" : r.resp;
  });
}

/* Sair no meio: envia o que foi respondido e o resto em branco. Sem isto,
   o duelo do desafiante ficaria "jogando" até ele iniciar outro (o servidor
   encerra do mesmo jeito) e o do desafiado ficaria aberto. */
function abandonarDuelo() {
  const st = DUELO;
  if (!st || !st.desafioId || typeof supa === "undefined") return;
  supa.rpc("enviar_respostas_duelo", { p_id: st.desafioId, p_respostas: respostasDoDuelo(st) })
    .then(({ error }) => { if (error) console.warn("Duelo abandonado não registrado:", error.message); });
}

async function finalizarDuelo() {
  pararTimerDuelo();
  MAIN().innerHTML = `<div class="empty"><div class="big">⏳</div>Registrando o duelo…</div>`;
  const st = DUELO;
  /* O placar e o tempo vêm do servidor, calculados das respostas contra os
     gabaritos de lá — o navegador só manda o que o aluno marcou. */
  const { data, error } = await supa.rpc("enviar_respostas_duelo", { p_id: st.desafioId, p_respostas: respostasDoDuelo(st) });
  DUELO = null;
  if (error || !data) {
    await mostrarAlerta("Não foi possível registrar o duelo: " + traduzErroDesafio(error ? error.message : ""));
    renderRanking(); return;
  }
  const revisao = st.respostas.map((r,i) => {
    if (!precisaExplicar(r)) return "";
    const q = st.questoes[i];
    return '<section class="card estudo-painel"><p>' + escapeHtml(q.enunciado) +
      '</p><b>Gabarito · ' + escapeHtml(rotuloResposta(q,q.gabarito)) + '</b>' + microHtml(q,false) + '</section>';
  }).join("");
  if (st.modo === "criar") {
    MAIN().innerHTML = topbar("Desafio enviado", "", `<button class="btn small" onclick="navigate('ranking')">Ver ranking</button>`) +
      `<div class="card" style="text-align:center">
        <h3>Desafio enviado para ${escapeHtml(st.oponente)}</h3>
        <p class="tnum">Sua marca: <b>${data.liquida} líquida</b> (${data.acertos} acertos − ${data.erros} erros; ${data.brancos} em branco) em ${data.tempo} s.</p>
        <p style="color:var(--muted)">Placar fechado: ${escapeHtml(st.oponente)} só vê a sua marca quando terminar. O resultado aparece no seu histórico.</p>
        <button class="btn" style="margin-top:12px" onclick="navigate('ranking')">Voltar ao ranking</button>
      </div>`;
    MAIN().insertAdjacentHTML("beforeend", revisao);
    return;
  }
  renderResultadoDuelo(data, {
    acertos: data.desafiado_acertos, erros: data.desafiado_erros, brancos: data.desafiado_brancos,
    tempo: data.desafiado_tempo, liquida: data.desafiado_liquida, oponente: st.oponente,
  });
  MAIN().insertAdjacentHTML("beforeend", revisao);
}

function renderResultadoDuelo(d, meu) {
  const venci = d.vencedor_id === CURRENT_USER.id;
  const empate = d.vencedor_id === null;
  const cls = venci ? "ok" : empate ? "neutro" : "bad";
  const titulo = venci ? "Você venceu o duelo" : empate ? "Empate" : "Você perdeu o duelo";
  /* A conta escrita e os critérios na ordem do servidor:
     1) maior líquida; 2) menos erros; 3) menor tempo; tudo igual = empate. */
  const plural = (n, s, p) => `${n} ${n === 1 ? s : p}`;
  const conta = (a, e, b, t) => `${plural(a, "acerto", "acertos")} − ${plural(e, "erro", "erros")} = <b>${a - e}</b><br>${plural(b, "em branco", "em branco")} × 0 = 0<br>Tempo: ${t} s`;
  const op = escapeHtml(meu.oponente);
  let criterio;
  if (meu.liquida !== d.desafiante_liquida) {
    criterio = `<b>Critério 1</b>, maior líquida: ${meu.liquida} × ${d.desafiante_liquida}. Os critérios 2 e 3 não foram necessários.`;
  } else if (meu.erros !== d.desafiante_erros) {
    criterio = `<b>Critério 1</b>, maior líquida: empate (${meu.liquida} = ${d.desafiante_liquida}). <b>Critério 2</b>, menos erros: você ${meu.erros}, ${op} ${d.desafiante_erros}. O critério 3 (menor tempo) não foi necessário.`;
  } else if (meu.tempo !== d.desafiante_tempo) {
    criterio = `<b>Critério 1</b>, maior líquida: empate. <b>Critério 2</b>, menos erros: empate (${meu.erros} = ${d.desafiante_erros}). <b>Critério 3</b>, menor tempo: você ${meu.tempo} s, ${op} ${d.desafiante_tempo} s.`;
  } else {
    criterio = `Líquida, erros e tempo coincidiram: empate, e vocês dividem a colocação.`;
  }
  MAIN().innerHTML = topbar("Resultado do duelo", "", `<button class="btn small" onclick="navigate('ranking')">Ver ranking</button>`) +
    `<div class="card">
      <div class="resultado veredito ${cls}"><strong>${titulo}</strong></div>
      <div class="duelo-placar tnum">
        <div class="dp-lado ${venci ? "vencedor" : ""}">
          <div class="dp-nome">Você ${venci ? '<span class="selo-venc">Vencedor</span>' : ""}</div>
          <div class="dp-liq">${meu.liquida}</div>
          <div class="dp-det">${conta(meu.acertos, meu.erros, meu.brancos, meu.tempo)}</div>
        </div>
        <div class="dp-x">×</div>
        <div class="dp-lado ${!venci && !empate ? "vencedor" : ""}">
          <div class="dp-nome">${op} ${!venci && !empate ? '<span class="selo-venc">Vencedor</span>' : ""}</div>
          <div class="dp-liq">${d.desafiante_liquida}</div>
          <div class="dp-det">${conta(d.desafiante_acertos, d.desafiante_erros, d.desafiante_brancos, d.desafiante_tempo)}</div>
        </div>
      </div>
      <p style="font-size:14.5px;margin-top:10px">${criterio}</p>
      <p class="hint" style="margin-top:6px">Placar calculado no servidor a partir das respostas. Tempo contado pelo servidor, do início de cada vez até o envio.</p>
      <div style="text-align:center;margin-top:12px">
        <button class="btn" onclick="navigate('ranking')">Voltar ao ranking</button>
      </div>
    </div>`;
}

function traduzErroDesafio(m) {
  if (/nickname/i.test(m) && /desafiar/i.test(m)) return "você precisa definir um nickname.";
  if (/nao encontrado|não encontrado/i.test(m)) return "adversário não encontrado (confira o nickname).";
  if (/si mesmo/i.test(m)) return "você não pode desafiar a si mesmo.";
  if (/ja finalizado|já finalizado/i.test(m)) return "este desafio já foi finalizado.";
  if (/fora do servidor/i.test(m)) return "algumas questões ainda não estão no servidor do duelo. Tente outra disciplina ou avise o suporte.";
  if (/tentativa nao iniciada/i.test(m)) return "a tentativa não foi iniciada no servidor. Abra o desafio de novo.";
  return m;
}
