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

async function carregarDesafiosPendentes() {
  if (semSessao()) return null;
  const { data, error } = await supa.from("desafios").select("*")
    .eq("desafiado_id", CURRENT_USER.id).eq("status", "pendente")
    .order("created_at", { ascending: false });
  if (error) { console.error("Erro ao carregar pendentes:", error); return null; }
  return data || [];
}
async function carregarDesafiosEnviados() {
  if (semSessao()) return null;
  const { data, error } = await supa.from("desafios").select("*")
    .eq("desafiante_id", CURRENT_USER.id).eq("status", "pendente")
    .order("created_at", { ascending: false });
  if (error) { console.error("Erro ao carregar enviados:", error); return null; }
  return data || [];
}
async function carregarHistoricoDesafios() {
  if (semSessao()) return null;
  const uid = CURRENT_USER.id;
  const { data, error } = await supa.from("desafios").select("*")
    .or(`desafiante_id.eq.${uid},desafiado_id.eq.${uid}`).eq("status", "concluido")
    .order("concluido_at", { ascending: false }).limit(12);
  if (error) { console.error("Erro ao carregar histórico:", error); return null; }
  return data || [];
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
            <div class="hint">Pontuação a superar: <b>${d.desafiante_liquida} líquida</b> (${d.desafiante_acertos}✔/${d.desafiante_erros}✖)</div>
          </div>
          <div class="desafio-acoes">
            <button class="btn small" onclick="aceitarDesafio('${d.id}')">⚔ Aceitar</button>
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
        <span class="pct">sua marca: ${d.desafiante_liquida} líquida</span></div>`).join("")}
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
  const souDesafiante = d.desafiante_id === uid;
  const meu = souDesafiante ? d.desafiante_liquida : d.desafiado_liquida;
  const dele = souDesafiante ? d.desafiado_liquida : d.desafiante_liquida;
  const oponente = souDesafiante ? d.nickname_desafiado : d.nickname_desafiante;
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
      <div class="aviso">Você responde primeiro. O adversário receberá exatamente as mesmas questões e precisará superar a sua pontuação líquida (cada erro anula um acerto). Sem gabarito durante o duelo.</div>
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
  DUELO = {
    modo: "criar", oponente, disciplina, desafioId: null,
    questoes, qids: questoes.map(q => q.id),
    idx: 0, respostas: [], inicioQ: Date.now(), inicioTotal: Date.now(),
  };
  renderDueloRunner();
}

/* ---------------- Aceitar / responder desafio ---------------- */
async function aceitarDesafio(id) {
  const { data, error } = await supa.from("desafios").select("*").eq("id", id).single();
  if (error || !data) { await mostrarAlerta("Não foi possível carregar o desafio."); return; }
  const questoes = data.qids.map(qid => QUESTOES.find(q => q.id === qid)).filter(Boolean);
  if (!questoes.length) { await mostrarAlerta("As questões deste desafio não estão mais disponíveis."); return; }
  DUELO = {
    modo: "responder", oponente: data.nickname_desafiante, desafioId: data.id,
    alvoLiquida: data.desafiante_liquida, disciplina: data.disciplina,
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
        ${DUELO.modo === "responder" ? `<span class="tag">superar: ${DUELO.alvoLiquida} líquida</span>` : ""}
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
      <div class="q-enunciado">${escapeHtml(q.enunciado)}</div>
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

async function finalizarDuelo() {
  pararTimerDuelo();
  const r = DUELO.respostas;
  const acertos = r.filter(x => x.correta && !x.branco).length;
  const erros = r.filter(x => !x.correta && !x.branco).length;
  const brancos = r.filter(x => x.branco).length;
  const tempo = Math.round((Date.now() - DUELO.inicioTotal) / 1000);
  const liquida = acertos - erros;

  MAIN().innerHTML = `<div class="empty"><div class="big">⏳</div>Registrando o duelo…</div>`;

  if (DUELO.modo === "criar") {
    const { error } = await supa.rpc("criar_desafio", {
      p_desafiado_nickname: DUELO.oponente, p_n: DUELO.questoes.length, p_qids: DUELO.qids,
      p_disciplina: DUELO.disciplina, p_acertos: acertos, p_erros: erros, p_brancos: brancos, p_tempo: tempo,
    });
    const oponente = DUELO.oponente; DUELO = null;
    if (error) {
      await mostrarAlerta("Não foi possível enviar o desafio: " + traduzErroDesafio(error.message));
      renderRanking(); return;
    }
    MAIN().innerHTML = topbar("Desafio enviado!", "", `<button class="btn small" onclick="navigate('ranking')">Ver ranking</button>`) +
      `<div class="card" style="text-align:center">
        <div style="font-size:44px">📨</div>
        <h3>Desafio enviado para ${escapeHtml(oponente)}</h3>
        <p style="color:var(--muted)">Sua marca: <b>${liquida} líquida</b> (${acertos}✔ / ${erros}✖ / ${brancos}⊘) em ${tempo}s.</p>
        <p style="color:var(--muted)">Assim que ${escapeHtml(oponente)} responder, o resultado aparece no seu histórico.</p>
        <button class="btn" style="margin-top:12px" onclick="navigate('ranking')">Voltar ao ranking</button>
      </div>`;
    return;
  }

  /* modo responder */
  const { data, error } = await supa.rpc("responder_desafio", {
    p_id: DUELO.desafioId, p_acertos: acertos, p_erros: erros, p_brancos: brancos, p_tempo: tempo,
  });
  const st = DUELO; DUELO = null;
  if (error) {
    await mostrarAlerta("Não foi possível registrar sua resposta: " + traduzErroDesafio(error.message));
    renderRanking(); return;
  }
  renderResultadoDuelo(data, { acertos, erros, brancos, tempo, liquida, oponente: st.oponente });
}

function renderResultadoDuelo(d, meu) {
  const venci = d.vencedor_id === CURRENT_USER.id;
  const empate = d.vencedor_id === null;
  const cls = venci ? "ok" : empate ? "neutro" : "bad";
  const titulo = venci ? "Você venceu o duelo" : empate ? "Empate" : "Você perdeu o duelo";
  /* A conta escrita e os critérios na ordem em que o servidor os aplica
     hoje: 1) maior líquida; 2) menor tempo; tempo igual = empate. */
  const plural = (n, s, p) => `${n} ${n === 1 ? s : p}`;
  const conta = (a, e, b, t) => `${plural(a, "acerto", "acertos")} − ${plural(e, "erro", "erros")} = <b>${a - e}</b><br>${plural(b, "em branco", "em branco")} × 0 = 0<br>Tempo: ${t} s`;
  const mesmaLiq = meu.liquida === d.desafiante_liquida;
  const criterio = !mesmaLiq
    ? `<b>Critério 1</b>, maior líquida: ${meu.liquida} × ${d.desafiante_liquida}. O critério 2 (menor tempo) não foi necessário.`
    : meu.tempo !== d.desafiante_tempo
      ? `<b>Critério 1</b>, maior líquida: empate (${meu.liquida} = ${d.desafiante_liquida}). <b>Critério 2</b>, menor tempo: você ${meu.tempo} s, ${escapeHtml(meu.oponente)} ${d.desafiante_tempo} s.`
      : `<b>Critério 1</b>, maior líquida: empate. <b>Critério 2</b>, menor tempo: empate. Resultado: empate.`;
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
          <div class="dp-nome">${escapeHtml(meu.oponente)} ${!venci && !empate ? '<span class="selo-venc">Vencedor</span>' : ""}</div>
          <div class="dp-liq">${d.desafiante_liquida}</div>
          <div class="dp-det">${conta(d.desafiante_acertos, d.desafiante_erros, d.desafiante_brancos, d.desafiante_tempo)}</div>
        </div>
      </div>
      <p style="font-size:14.5px;margin-top:10px">${criterio}</p>
      <p class="hint" style="margin-top:6px">Regra atual: maior pontuação líquida (cada erro anula um acerto); empate na líquida, vence o menor tempo.</p>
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
  return m;
}
