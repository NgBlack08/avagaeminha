/* =====================================================================
   QUESTLAB — Modo Campanha: interface
   Regras e motivos das decisões em js/jornada-engine.js.
   A rodada em andamento vive no localStorage a cada passo: sair da tela,
   recarregar ou fechar a aba não perde a fase — ela continua de onde parou.

   Tema: carreira policial (PC-AL), no mesmo registro das patentes do app.
   Disciplina = Operação, briefing = Dossiê, chefão = Alvo principal. Os
   rótulos temáticos vêm sempre com o texto que diz o que a etapa faz.
   ===================================================================== */

let jornadaVerMapa = false;   /* true = usuário pediu o mapa com uma fase pausada */
let jornadaAvisoMapa = null;  /* medalhas novas a anunciar no mapa (derivadas) */

const RARIDADE = {
  comum:    { nome: "Comum",    cls: "r-comum" },
  rara:     { nome: "Rara",     cls: "r-rara" },
  epica:    { nome: "Épica",    cls: "r-epica" },
  lendaria: { nome: "Lendária", cls: "r-lendaria" },
};

function renderJornada() {
  const est = lerJornada();
  if (est.run && !jornadaVerMapa) {
    if (!indiceJornada().fasesPorId.get(est.run.faseId) || !rodadaValida(est.run)) {
      /* banco ou trilha mudou e a fase deixou de existir: o progresso por
         assunto continua salvo; só a rodada em curso é descartada */
      est.run = null; gravarJornada(est);
      jornadaAvisoMapa = { texto: "A fase em andamento mudou com a atualização do banco de questões. Seu progresso foi mantido; escolha a fase de novo no mapa." };
    } else { renderRodadaJornada(est); return; }
  }
  jornadaVerMapa = false;
  renderMapaJornada(est);
}

/* ---------------- Peças visuais ---------------- */
function estrelasHtml(n, total = 3, animar = false) {
  const s = Array.from({ length: total }, (_, i) =>
    `<span class="jn-estrela ${i < n ? "on" : ""} ${animar && i < n ? "jn-acende" : ""}" style="${animar ? `animation-delay:${200 + i * 220}ms` : ""}" aria-hidden="true">★</span>`).join("");
  return `<span class="jn-estrelas" role="img" aria-label="${n} de ${total} estrelas">${s}</span>`;
}

function medalhaHtml(m, { nova = false } = {}) {
  const r = RARIDADE[m.raridade] || RARIDADE.comum;
  const pct = Math.round((m.atual / m.total) * 100);
  return `<div class="jn-medalha ${r.cls} ${m.desbloqueada ? "on" : "off"} ${nova ? "nova" : ""}" title="${escapeHtml(m.desc)}">
    <div class="jn-med-ico">${m.desbloqueada ? m.icone : "🔒"}</div>
    <div class="jn-med-txt">
      <div class="jn-med-nome">${escapeHtml(m.nome)} <span class="jn-rar">${r.nome}</span></div>
      <div class="jn-med-desc">${escapeHtml(m.desc)}${m.detalhe && !m.desbloqueada ? ` <i>Mais perto: ${escapeHtml(m.detalhe)}.</i>` : ""}</div>
      ${m.desbloqueada
        ? `<div class="jn-med-data">Conquistada em ${new Date(m.data).toLocaleDateString("pt-BR")}</div>`
        : `<div class="jn-med-prog" role="progressbar" aria-valuemin="0" aria-valuemax="${m.total}" aria-valuenow="${m.atual}"><i style="width:${pct}%"></i></div><div class="jn-med-num">${m.atual}/${m.total}</div>`}
    </div>
  </div>`;
}

/* Comemoração na tela de resultado — nunca no meio do teste. Comum e rara
   entram como cartão; épica e lendária ganham destaque animado (≤1,2s,
   desligado em prefers-reduced-motion). */
function comemoracaoHtml(novas) {
  if (!novas || !novas.length) return "";
  const grande = novas.some(m => m.raridade === "epica" || m.raridade === "lendaria");
  return `<div class="jn-comemora ${grande ? "grande" : ""}" role="status" aria-live="polite">
    ${grande ? `<div class="jn-confete" aria-hidden="true">${Array.from({ length: 18 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</div>` : ""}
    <div class="jn-comemora-tit">🏅 ${novas.length === 1 ? "MEDALHA DESBLOQUEADA" : novas.length + " MEDALHAS DESBLOQUEADAS"}</div>
    <div class="jn-medalhas">${novas.map(m => medalhaHtml(m, { nova: true })).join("")}</div>
  </div>`;
}

/* ---------------- Mapa ---------------- */
function renderMapaJornada(est) {
  const idx = indiceJornada();
  const doDia = faseDoDia(est);
  const emAndamento = est.run ? idx.fasesPorId.get(est.run.faseId) : null;
  const dias = diasParaProva();
  let fasesTotal = 0, fasesFeitas = 0, estrelas = 0;

  const mundosHtml = idx.mundos.map((m, mi) => {
    if (!m.fases.length) {
      const motivo = APP_STATE.config.plano !== "completo"
        ? `🔒 Liberada no plano completo · <button class="link-btn" onclick="navigate('planos')">ver planos</button>`
        : "Ainda não há questões suficientes para montar fases nesta operação.";
      return `<div class="card jn-mundo jn-mundo-off"><div class="jn-mundo-top">
        <span class="jn-mundo-num">${mi + 1}</span><div><h3>${escapeHtml(m.disciplina)}</h3>
        <div class="hint">${motivo}</div></div></div></div>`;
    }
    const s = situacaoMundo(m, est);
    fasesTotal += s.total;
    fasesFeitas += s.feitos;
    estrelas += s.fases.reduce((a, x) => a + x.estrelas, 0) + (s.chefao ? s.chefao.estrelas : 0);
    const no = (x, rotulo) => {
      const f = x.fase;
      const ico = x.status === "concluida" ? "✓" : x.status === "bloqueada" ? "🔒" : rotulo;
      const tip = `${f.tipo === "chefao" ? "Alvo principal: " + f.assuntos.length + " assuntos" : f.nome} — ${f.qids.length} questões${f.tipo === "mista" ? " (missão mista: " + f.assuntos.join(", ") + ")" : ""}`
        + (x.origem === "historico" ? " · dominada pelo seu histórico de respostas" : "");
      const ehDoDia = doDia && doDia.id === f.id;
      return `<button class="jn-no jn-${x.status} ${f.tipo === "chefao" ? "jn-chefe" : ""} ${ehDoDia ? "jn-dodia" : ""} ${emAndamento && emAndamento.id === f.id ? "jn-atual" : ""}"
        ${x.status === "bloqueada" ? "disabled" : ""} data-fase="${escapeHtml(f.id)}" onclick="jornadaJogar(this.dataset.fase)" title="${escapeHtml(tip)}">
        <span class="jn-no-ico">${ico}</span>
        <span class="jn-no-nome">${f.tipo === "chefao" ? "Alvo principal" : escapeHtml(f.nome)}</span>
        ${x.status === "concluida" ? (x.origem === "historico" ? '<span class="jn-hist">📚 histórico</span>' : estrelasHtml(x.estrelas)) : ""}
      </button>`;
    };
    return `<div class="card jn-mundo">
      <div class="jn-mundo-top">
        <span class="jn-mundo-num">${s.feitos === s.total ? "👑" : mi + 1}</span>
        <div style="flex:1"><h3><span class="jn-op">Operação</span> ${escapeHtml(m.disciplina)}</h3>
          <div class="hint">${s.fases.length} fases${s.chefao ? " + alvo principal" : ""} · ${m.total} questões · peso ${dec1(m.peso)} itens na prova</div></div>
        <span class="jn-mundo-pct">${s.pct}%</span>
      </div>
      <div class="jn-barra"><i style="width:${s.pct}%"></i></div>
      <div class="jn-trilha">
        ${s.fases.map((x, i) => no(x, i + 1)).join('<span class="jn-elo"></span>')}
        ${s.chefao ? '<span class="jn-elo"></span>' + no(s.chefao, "👹") : ""}
      </div>
    </div>`;
  }).join("");

  /* Medalhas derivadas (Operação Encerrada, Certeza Calibrada) podem
     destravar fora de uma vitória: anuncia no mapa, uma vez. */
  const med = avaliarMedalhas(est);
  if (est._sujo) { delete est._sujo; gravarJornada(est); }
  const aviso = jornadaAvisoMapa; jornadaAvisoMapa = null;

  MAIN().innerHTML = topbar("Modo Campanha",
    "Cada disciplina é uma operação. Cada fase: dossiê → teste → só avança quem prova que aprendeu.") +
  `${aviso ? `<div class="card jn-pausa"><div>ℹ ${escapeHtml(aviso.texto)}</div></div>` : ""}
  ${med.novas.length ? comemoracaoHtml(med.novas) : ""}
  ${emAndamento ? `<div class="card jn-pausa">
      <div>⏸ Fase em andamento: <b>${escapeHtml(emAndamento.nome)}</b> <span class="hint">(${escapeHtml(emAndamento.mundo)})</span></div>
      <div style="display:flex;gap:8px"><button class="btn small" onclick="jornadaContinuar()">▶ Continuar</button>
      <button class="btn ghost small" onclick="jornadaAbandonar()">Abandonar</button></div></div>` : ""}
  <div class="card jn-hero">
    <div class="jn-hero-stats">
      ${dias !== null && dias >= 0 ? `<div class="jn-dmenos"><b>D-${dias}</b><span>${dias === 0 ? "é hoje!" : "para a prova"}</span></div>` : ""}
      <div><b>${fasesFeitas}</b><span>de ${fasesTotal} fases</span></div>
      <div><b>${estrelas}</b><span>★ estrelas</span></div>
      <div><b>${med.desbloqueadas}/${med.total}</b><span>🏅 medalhas</span></div>
    </div>
    ${doDia ? `<button class="btn jn-cta" data-fase="${escapeHtml(doDia.id)}" onclick="jornadaJogar(this.dataset.fase)">⚡ Fase do dia: ${escapeHtml(doDia.tipo === "chefao" ? "Alvo principal" : doDia.nome)} <span style="opacity:.8;font-weight:500">(${escapeHtml(doDia.mundo)})</span></button>
      <div class="hint" style="margin-top:-8px">Escolhida pelo peso da disciplina na prova e pelo que ainda falta dominar.</div>` : ""}
    <details class="jn-regras">
      <summary>📜 Regras de engajamento</summary>
      <ul>
        <li>📁 <b>Dossiê</b> (briefing): antes do teste, fichas com o ponto-chave, o macete e a armadilha do conteúdo.</li>
        <li>⚔ <b>Teste</b>: ${JORNADA.teste} questões inéditas, da mais fácil (●) à mais difícil (●●●). Correção CEBRASPE: <b>o erro anula um acerto</b>.</li>
        <li>❤ <b>Vidas</b>: cada erro custa uma. <b>Em branco</b> vale zero e não custa vida.</li>
        <li>🔥 <b>Combo</b>: conta decisões sem erro. Acertar soma; deixar em branco o que você marcou como chute ou dúvida também soma.</li>
        <li>🏁 <b>Para avançar</b>: nota líquida de pelo menos ${Math.round(JORNADA.limiar * 100)}% (${metaDoTeste(JORNADA.teste)} de ${JORNADA.teste}). 3★ = nenhum erro.</li>
        <li>🔁 <b>Reprovou?</b> Reforço sobre o que você errou e revanche com questões novas.</li>
        <li>👹 <b>Alvo principal</b>: ${JORNADA.chefao} questões da operação inteira, as mais difíceis, sem dossiê.</li>
        <li>⏳ Questões vistas nas últimas 48h não voltam: o intervalo é o que fixa a memória.</li>
      </ul>
    </details>
  </div>
  <details class="card jn-medalhas-box" ${med.desbloqueadas ? "" : "open"}>
    <summary><b>🏅 Medalhas da Operação</b> <span class="hint">${med.desbloqueadas} de ${med.total} · premiam competência CEBRASPE, não volume</span></summary>
    <div class="jn-medalhas">${med.exibidas.map(m => medalhaHtml(m)).join("")}</div>
  </details>
  ${mundosHtml || `<div class="empty"><div class="big">🎮</div>Escolha uma trilha no seu perfil para montar a campanha.</div>`}`;
}

async function jornadaJogar(faseId) {
  const est = lerJornada();
  if (est.run && est.run.faseId === faseId) { jornadaContinuar(); return; }
  if (est.run) {
    const ok = await mostrarConfirm("Você tem outra fase em andamento. Começar esta abandona a anterior (as respostas já dadas continuam contando nas suas estatísticas). Continuar?", "Trocar de fase?");
    if (!ok) return;
  }
  const run = novaRodada(faseId, est);
  if (run.erro) { await mostrarAlerta(run.erro, "Fase em intervalo"); return; }
  est.run = run;
  marcarVistos(est, run.briefing);
  gravarJornada(est);
  jornadaVerMapa = false;
  renderJornada();
  window.scrollTo(0, 0);
}
function jornadaContinuar() { jornadaVerMapa = false; renderJornada(); window.scrollTo(0, 0); }
function jornadaPausar() { jornadaVerMapa = true; renderJornada(); window.scrollTo(0, 0); }
async function jornadaAbandonar() {
  const ok = await mostrarConfirm("Abandonar a fase em andamento? As respostas já dadas continuam nas suas estatísticas, mas a fase não é concluída.", "Abandonar fase?");
  if (!ok) return;
  const est = lerJornada(); est.run = null; gravarJornada(est);
  jornadaVerMapa = false; renderJornada();
}

/* ---------------- Rodada ---------------- */
function renderRodadaJornada(est) {
  const run = est.run;
  const fase = indiceJornada().fasesPorId.get(run.faseId);
  if (run.etapa === "briefing" || run.etapa === "reforco") { renderBriefingJornada(run, fase); return; }
  if (run.etapa === "resultado") { renderResultadoJornada(est, fase); return; }
  renderTesteJornada(est, fase);
}

function topoFase(fase, sub) {
  const rotulo = fase.tipo === "chefao" ? "👹 Alvo principal" : `Fase ${fase.indice + 1}`;
  return topbar(`${rotulo} · ${fase.tipo === "chefao" ? fase.mundo : fase.nome}`, `Operação ${fase.mundo}${sub ? " · " + sub : ""}`,
    `<button class="btn ghost small" onclick="jornadaPausar()">⏸ Mapa</button>`);
}

/* Em ~39% dos comentários o `fundamento` é só a citação da fonte ("Edital
   SESAU-AL… Base: Estratégia, Aula 10") — não ensina nada. Nesses casos o
   ponto-chave vem da resolução, sem o veredito inicial (CERTO/ERRADO), e a
   citação desce para uma linha de fonte. O item da ficha nunca está no
   teste e itens parecidos com os do teste já foram excluídos. */
const RE_CITACAO = /^(Edital|Base:)|Base: Estrat|Aula \d+/i;
/* Armadilha que cita a letra ("Marcar E por...") não faz sentido sem a questão. */
const RE_ARMADILHA_LETRA = /^\s*Marcar\s+[A-E]\b/;
function pontoChave(c) {
  /* Comentário v2 (15/12/2026): fundamento = citação + "\n\n" + trecho literal da lei, e a
     resolução traz "Alternativa por alternativa". Na ficha vai só o núcleo; a citação é a fonte. */
  const fund = String(c.fundamento || "");
  if (fund.includes("\n\n")) {
    const nucleo = String(c.resolucao || "").split("\n\nAlternativa por alternativa:")[0].replace(/^\s*[A-E]\.\s*/, "");
    /* Núcleo que remete à questão (itens, opções, letras) não serve de ficha: fica só a fonte. */
    const remeteQuestao = /\b(itens?|opç(ão|ões)|alternativas?|gabarito)\b|\b[IV]{1,3} e [IV]{1,3}\b|^Certos?:/i.test(nucleo);
    return { texto: remeteQuestao ? "" : nucleo, fonte: fund.split("\n\n")[0] };
  }
  if (c.fundamento && !RE_CITACAO.test(c.fundamento)) return { texto: c.fundamento, fonte: null };
  const res = String(c.resolucao || "").replace(/^\s*(CERTO|ERRADO|CORRETO|INCORRETO|Gabarito:?\s*[A-E])\s*[.:—–-]\s*/i, "");
  return { texto: res, fonte: c.fundamento || null };
}
/* Subassunto às vezes é um trecho literal da questão (entre aspas). */
function tituloFicha(q) {
  const s = q.subassunto || "";
  return !s || /["'“”‘’]/.test(s) || s.length > 70 ? q.assunto : s;
}
/* Ficha do dossiê: ensina o PONTO, não a questão. Nada de enunciado nem
   gabarito — só fundamento, macete, armadilha e o jeito da banca cobrar. */
function fichaHtml(q, n) {
  const c = q.comentario;
  if (!c) return "";
  const pc = pontoChave(c);
  return `<div class="jn-ficha" style="animation-delay:${n * 60}ms">
    <div class="jn-ficha-tit"><span class="jn-ficha-n">${n + 1}</span>${escapeHtml(tituloFicha(q))}</div>
    ${pc.texto ? `<div class="jn-ficha-b"><b>📌 Ponto-chave</b>${escapeHtml(pc.texto)}</div>` : ""}
    ${c.jurisprudencia ? `<div class="jn-ficha-b"><b>⚖ Jurisprudência</b>${escapeHtml(c.jurisprudencia)}</div>` : ""}
    ${c.macete ? `<div class="jn-ficha-b"><b>💡 Macete</b>${escapeHtml(c.macete)}</div>` : ""}
    ${c.erroComum && !RE_ARMADILHA_LETRA.test(c.erroComum) ? `<div class="jn-ficha-b"><b>⚠ Armadilha</b>${escapeHtml(c.erroComum)}</div>` : ""}
    ${c.comoBancaPensa ? `<div class="jn-ficha-b"><b>🎯 Como a banca cobra</b>${escapeHtml(c.comoBancaPensa)}</div>` : ""}
    ${pc.fonte ? `<div class="jn-ficha-fonte">Fonte: ${escapeHtml(pc.fonte)}</div>` : ""}
  </div>`;
}

/* Reforço: a questão errada (ou deixada em branco) inteira, com a resolução. */
function erroRevistoHtml(q, branco) {
  const c = q.comentario || {};
  return `<div class="jn-erro ${branco ? "jn-erro-branco" : ""}">
    <div class="jn-erro-tit">${escapeHtml(tituloFicha(q))} <span class="tag">gabarito: ${escapeHtml(rotuloResposta(q, q.gabarito))}</span></div>
    <div class="jn-erro-enun">${escapeHtml(q.enunciado)}</div>
    ${c.resolucao ? `<div class="jn-ficha-b"><b>Por quê</b>${escapeHtml(c.resolucao)}</div>` : ""}
    ${c.macete ? `<div class="jn-ficha-b"><b>💡 Para acertar da próxima vez</b>${escapeHtml(c.macete)}</div>` : ""}
  </div>`;
}

async function renderBriefingJornada(run, fase) {
  const reforco = run.etapa === "reforco";
  const sub = reforco ? `Reforço · tentativa ${run.tentativa}` : "Dossiê";
  MAIN().innerHTML = topoFase(fase, sub) + `<div class="empty"><div class="big">📁</div>Abrindo o dossiê…</div>`;
  try { await carregarDetalhes(fase.mundo); }
  catch {
    if (currentView !== "jornada") return;
    MAIN().innerHTML = topoFase(fase, sub) + `<div class="card"><div class="resultado bad">Não foi possível carregar as explicações desta disciplina. Verifique a conexão e tente de novo.</div>
      <button class="btn" style="margin-top:12px" onclick="renderJornada()">Tentar de novo</button></div>`;
    return;
  }
  if (currentView !== "jornada") return;

  const vistos = new Set();
  const fichas = run.briefing.map(questaoPorId).filter(q => {
    if (!q || !q.comentario) return false;
    const k = pontoChave(q.comentario).texto + "|" + (q.comentario.macete || "");
    if (vistos.has(k)) return false;
    vistos.add(k); return true;
  });
  const errados = reforco ? (run.reforcoDe || []).map(questaoPorId).filter(Boolean) : [];
  const brancos = reforco ? (run.reforcoBrancos || []).map(questaoPorId).filter(Boolean) : [];
  const meta = metaDoTeste(run.n);

  MAIN().innerHTML = topoFase(fase, sub) + `
    <div class="card jn-brief-hero ${reforco ? "jn-reforco" : ""}">
      ${reforco
        ? `<h3>🔁 Reforço antes da revanche</h3><p>Primeiro, o que derrubou você na tentativa anterior. Depois, novas fichas sobre esses pontos. A revanche vem com questões que você ainda não viu.</p>`
        : `<h3>📁 Dossiê da missão</h3><p>Leia as fichas: elas explicam os pontos que mais caem em <b>${escapeHtml(fase.assuntos.slice(0, 3).join(", "))}${fase.assuntos.length > 3 ? "…" : ""}</b>. O teste não repete estas questões, ele cobra o mesmo raciocínio.</p>`}
    </div>
    ${errados.length ? `<h3 class="jn-sec">❌ Onde você errou</h3>${errados.map(q => erroRevistoHtml(q, false)).join("")}` : ""}
    ${brancos.length ? `<h3 class="jn-sec">⊘ O que você deixou em branco</h3>${brancos.map(q => erroRevistoHtml(q, true)).join("")}` : ""}
    ${fichas.length ? `<h3 class="jn-sec">${reforco ? "📁 Explicando de novo" : "📁 Fichas"}</h3><div class="jn-fichas">${fichas.map(fichaHtml).join("")}</div>` : ""}
    <div class="card jn-pronto">
      <div><b>Pronto?</b> ${run.n} questões · ${JORNADA.vidas} vidas · meta: líquido ${meta}</div>
      <button class="btn jn-cta" onclick="jornadaIniciarTeste()">⚔ ${reforco ? "Começar a revanche" : "Iniciar teste"}</button>
    </div>`;
}

function jornadaIniciarTeste() {
  const est = lerJornada();
  if (!est.run) { renderJornada(); return; }
  est.run.etapa = "teste"; est.run.idx = 0; est.run.inicio = Date.now();
  gravarJornada(est);
  renderJornada();
  window.scrollTo(0, 0);
}

function hudHtml(run, efeito) {
  const a = avaliarTeste(run.respostas, run.n);
  const coracoes = Array.from({ length: JORNADA.vidas }, (_, i) =>
    `<span class="jn-vida ${i < a.vidas ? "" : "perdida"} ${efeito === "dano" && i === a.vidas ? "jn-dano" : ""}">${i < a.vidas ? "❤" : "🖤"}</span>`).join("");
  const segs = Array.from({ length: run.n }, (_, i) => {
    const r = run.respostas[i];
    const cls = !r ? (i === run.respostas.length ? "atual" : "") : r.branco ? "branco" : r.correta ? "ok" : "bad";
    return `<i class="${cls}"></i>`;
  }).join("");
  const q = questaoPorId(run.teste[Math.min(run.idx, run.n - 1)]);
  const diff = q ? "●".repeat(q.dificuldade) + "○".repeat(3 - q.dificuldade) : "";
  return `<div class="jn-hud" id="jn-hud" aria-label="Situação do teste">
    <div class="jn-vidas" aria-label="${a.vidas} vidas">${coracoes}</div>
    <div class="jn-placar"><span>Líquido</span><b class="${a.liquida >= a.meta ? "ok" : ""}">${a.liquida}</b><span>/ ${a.meta}</span></div>
    <div class="jn-combo ${run.combo >= 2 ? "on" : ""} ${efeito === "combo" ? "jn-pop" : ""}">🔥 ×${run.combo}</div>
    <div class="jn-nivel" title="dificuldade da questão atual">${diff}</div>
    <div class="jn-segs">${segs}</div>
  </div>`;
}

function renderTesteJornada(est, fase) {
  const run = est.run;
  /* Respondeu e recarregou antes de clicar em "Próxima": retoma adiante. */
  if (run.respostas.length > run.idx) run.idx = run.respostas.length;
  const a = avaliarTeste(run.respostas, run.n);
  if (a.encerrado || run.idx >= run.teste.length) {
    run.etapa = "resultado"; gravarJornada(est); renderResultadoJornada(est, fase); return;
  }
  gravarJornada(est);
  const q = questaoPorId(run.teste[run.idx]);
  MAIN().innerHTML = topoFase(fase, `Teste · ${run.idx + 1} de ${run.n}${run.tentativa > 1 ? ` · revanche ${run.tentativa - 1}` : ""}`) +
    hudHtml(run) +
    questaoCardHtml(q, { modo: "jornada", semHistorico: true, onRegistrado: jornadaRegistrar, onRespondido: jornadaAposResponder });
  iniciarTimersVisiveis();
}

/* Estado primeiro (antes de a explicação carregar), interface depois. */
function jornadaRegistrar({ qid, correta, branco, confianca }) {
  const est = lerJornada();
  if (!est.run || est.run.etapa !== "teste") return;
  est.run = registrarRespostaNaRodada(est.run, qid, correta, branco, confianca);
  gravarJornada(est);
}

function jornadaAposResponder({ qid, correta, branco }) {
  const est = lerJornada();
  if (!est.run || est.run.etapa !== "teste" || !est.run.respostas.some(r => r.qid === qid)) return;
  const run = est.run;
  const a = avaliarTeste(run.respostas, run.n);
  const ult = run.respostas[run.respostas.length - 1];
  const brancoSabio = ult && ult.branco && (ult.confianca === 1 || ult.confianca === 2);
  const efeito = branco ? (brancoSabio && run.combo >= 2 ? "combo" : null) : correta ? (run.combo >= 2 ? "combo" : null) : "dano";
  const hud = $("#jn-hud");
  if (hud) hud.outerHTML = hudHtml(run, efeito);

  let aviso = "";
  if (a.semVidas) aviso = `<div class="jn-alerta bad">💀 Sem vidas! A fase acabou aqui.</div>`;
  else if (a.semChance) aviso = `<div class="jn-alerta bad">📉 A meta ficou matematicamente inalcançável nesta tentativa.</div>`;
  else if (a.encerrado && a.aprovado) aviso = `<div class="jn-alerta ok">🏁 Meta batida!</div>`;
  else if (brancoSabio) aviso = `<div class="jn-alerta ok">🧊 Branco consciente: zero risco, combo mantido em ×${run.combo}.</div>`;
  else if (!branco && correta && run.combo >= 3) aviso = `<div class="jn-alerta ok">🔥 ${run.combo} decisões seguidas sem erro!</div>`;
  else if (!branco && !correta && a.vidas === 1) aviso = `<div class="jn-alerta warn">⚠ Última vida. Na dúvida, o branco não custa nada.</div>`;

  /* Alerta e botão logo abaixo do veredito, não depois do comentário
     inteiro: no celular o "Próxima" ficava a várias telas de distância. */
  const alvo = $("#qr-" + qid);
  if (!alvo) return;
  const html = `${aviso}<div class="jn-prox"><button class="btn" onclick="jornadaProxima()">${a.encerrado ? "Ver resultado →" : "Próxima questão →"}</button>
    <span class="hint">a explicação completa está logo abaixo</span></div>`;
  const veredito = alvo.querySelector(".resultado");
  if (veredito) veredito.insertAdjacentHTML("afterend", html);
  else alvo.insertAdjacentHTML("afterbegin", html);
}

function jornadaProxima() {
  if (pendenciaEstudo()) return;
  const est = lerJornada();
  if (!est.run) { renderJornada(); return; }
  est.run.idx = est.run.respostas.length;
  gravarJornada(est);
  renderJornada();
  window.scrollTo(0, 0);
}

/* ---------------- Resultado ---------------- */
function renderResultadoJornada(est, fase) {
  const run = est.run;
  const a = avaliarTeste(run.respostas, run.n);
  const mundo = indiceJornada().mundos.find(m => m.disciplina === fase.mundo);

  let novas = [];
  if (a.aprovado && !run.registrado) {
    concluirFase(est, fase.id, a, run);
    run.registrado = true;
    novas = avaliarMedalhas(est).novas;
    run.medalhasNovas = novas.map(m => m.id);
    if (est._sujo) delete est._sujo;
    gravarJornada(est);
  } else if (run.medalhasNovas && run.medalhasNovas.length) {
    /* recarregou na tela de resultado: mostra de novo o que foi ganho */
    const todas = avaliarMedalhas(est).todas;
    novas = run.medalhasNovas.map(id => todas.find(m => m.id === id)).filter(Boolean);
  }

  let proxima = null, situ = null;
  if (a.aprovado && mundo) {
    situ = situacaoMundo(mundo, est);
    const p = situ.fases.find(x => x.status === "disponivel") || (situ.chefao && situ.chefao.status === "disponivel" ? situ.chefao : null);
    proxima = p ? p.fase : null;
  }

  const resumo = `<div class="jn-res-nums">
      <div><b>${a.acertos}</b><span>acertos</span></div>
      <div><b>${a.erros}</b><span>erros</span></div>
      <div><b>${a.brancos}</b><span>brancos</span></div>
      <div><b>${a.liquida}</b><span>líquido (meta ${a.meta})</span></div>
      <div><b>×${run.comboMax}</b><span>maior combo</span></div>
    </div>`;

  if (a.aprovado) {
    const operacaoFechada = situ && situ.feitos === situ.total && fase.tipo === "chefao";
    MAIN().innerHTML = topoFase(fase, "Resultado") + `
      <div class="card jn-vitoria">
        <div class="jn-vit-tit">${operacaoFechada ? "👑 OPERAÇÃO ENCERRADA!" : fase.tipo === "chefao" ? "🎯 ALVO NEUTRALIZADO!" : "🏆 FASE CONCLUÍDA!"}</div>
        <div class="jn-vit-estrelas">${estrelasHtml(a.estrelas, 3, true)}</div>
        <p>${a.estrelas === 3 ? "Perfeito: nenhum erro." : a.estrelas === 2 ? "Muito bem. Para 3 estrelas, zere os erros: o branco não tira estrela." : "Passou. Rejogue a fase depois para buscar mais estrelas."}
        ${run.tentativa > 1 ? ` Venceu na revanche: o reforço funcionou.` : ""}</p>
        ${resumo}
        ${situ ? `<div class="jn-res-op">Operação ${escapeHtml(fase.mundo)}: <b>${situ.feitos}/${situ.total}</b> <div class="jn-barra"><i style="width:${situ.pct}%"></i></div></div>` : ""}
        <div class="jn-res-acoes">
          ${proxima ? `<button class="btn jn-cta" data-fase="${escapeHtml(proxima.id)}" onclick="jornadaFecharEJogar(this.dataset.fase)">${proxima.tipo === "chefao" ? "👹 Enfrentar o alvo principal" : "▶ Próxima fase: " + escapeHtml(proxima.nome)}</button>` : ""}
          <button class="btn ghost" onclick="jornadaFecharEMapa()">🗺 Voltar ao mapa</button>
        </div>
      </div>
      ${comemoracaoHtml(novas)}`;
    return;
  }

  const motivo = a.semVidas ? "Você perdeu as 3 vidas."
    : a.semChance ? "A meta ficou inalcançável antes do fim."
    : `Faltaram ${a.meta - a.liquida} ponto(s) líquido(s) para a meta.`;
  MAIN().innerHTML = topoFase(fase, "Resultado") + `
    <div class="card jn-derrota">
      <div class="jn-vit-tit">💥 FASE NÃO SUPERADA</div>
      <p>${motivo} Para avançar, mostre que aprendeu: agora vem o reforço sobre o que você errou e uma revanche com questões novas.
      ${run.respostas.filter(r => !r.branco).length >= 3 ? " Vencer a revanche vale a medalha <b>🔥 Fênix</b>." : ""}</p>
      ${resumo}
      <div class="jn-res-acoes">
        <button class="btn jn-cta" onclick="jornadaReforco()">🔁 Ver reforço e pedir revanche</button>
        <button class="btn ghost" onclick="jornadaFecharEMapa()">🗺 Voltar ao mapa</button>
      </div>
    </div>`;
}

async function jornadaReforco() {
  const est = lerJornada();
  if (!est.run) { renderJornada(); return; }
  const r = rodadaDeReforco(est.run, est);
  if (r.erro) {
    await mostrarAlerta(r.erro, "Pausa estratégica");
    est.run = null; gravarJornada(est); renderJornada(); return;
  }
  est.run = r;
  marcarVistos(est, r.briefing);
  gravarJornada(est);
  renderJornada(); window.scrollTo(0, 0);
}
function jornadaFecharEMapa() {
  const est = lerJornada(); est.run = null; gravarJornada(est);
  jornadaVerMapa = false; renderJornada(); window.scrollTo(0, 0);
}
function jornadaFecharEJogar(faseId) {
  const est = lerJornada(); est.run = null; gravarJornada(est);
  jornadaJogar(faseId);
}

/* Bloco do Perfil: separado das conquistas globais, rotulado "Campanha". */
function medalhasPerfilHtml() {
  const med = avaliarMedalhas(lerJornada());
  return `<div class="card" style="margin-bottom:16px">
    <h3>🏅 Medalhas da Campanha</h3>
    <div style="font-size:12px;color:var(--muted);margin:6px 0 10px">${med.desbloqueadas}/${med.total} desbloqueadas · <button class="link-btn" onclick="navigate('jornada')">abrir o Modo Campanha</button></div>
    <div class="jn-medalhas">${med.exibidas.map(m => medalhaHtml(m)).join("")}</div>
  </div>`;
}
