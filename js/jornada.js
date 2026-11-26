/* =====================================================================
   QUESTLAB — Modo Campanha: interface
   Regras e motivos das decisões em js/jornada-engine.js.
   A rodada em andamento vive no localStorage a cada passo: sair da tela,
   recarregar ou fechar a aba não perde a fase — ela continua de onde parou.
   ===================================================================== */

let jornadaVerMapa = false; /* true = usuário pediu o mapa com uma fase pausada */

function renderJornada() {
  const est = lerJornada();
  if (est.run && !jornadaVerMapa) {
    if (!indiceJornada().fasesPorId.get(est.run.faseId)) {
      /* banco ou trilha mudou e a fase deixou de existir */
      est.run = null; gravarJornada(est);
    } else { renderRodadaJornada(est); return; }
  }
  jornadaVerMapa = false;
  renderMapaJornada(est);
}

/* ---------------- Mapa ---------------- */
function estrelasHtml(n, total = 3) {
  return `<span class="jn-estrelas" aria-label="${n} de ${total} estrelas">${"★".repeat(n)}<i>${"★".repeat(total - n)}</i></span>`;
}

function renderMapaJornada(est) {
  const idx = indiceJornada();
  const doDia = faseDoDia();
  const emAndamento = est.run ? idx.fasesPorId.get(est.run.faseId) : null;
  let fasesTotal = 0, fasesFeitas = 0, estrelas = 0;

  const mundosHtml = idx.mundos.map((m, mi) => {
    if (!m.fases.length) {
      const motivo = APP_STATE.config.plano !== "completo"
        ? `🔒 Liberado no plano completo · <button class="link-btn" onclick="navigate('planos')">ver planos</button>`
        : "Ainda não há questões suficientes para montar fases neste mundo.";
      return `<div class="card jn-mundo jn-mundo-off"><div class="jn-mundo-top">
        <span class="jn-mundo-num">${mi + 1}</span><div><h3>${escapeHtml(m.disciplina)}</h3>
        <div class="hint">${motivo}</div></div></div></div>`;
    }
    const s = situacaoMundo(m, est);
    fasesTotal += s.total;
    fasesFeitas += s.fases.filter(x => x.status === "concluida").length + (s.chefao && s.chefao.status === "concluida" ? 1 : 0);
    estrelas += s.fases.reduce((a, x) => a + x.estrelas, 0) + (s.chefao ? s.chefao.estrelas : 0);
    const no = (x, rotulo) => {
      const f = x.fase;
      const ico = x.status === "concluida" ? "✓" : x.status === "bloqueada" ? "🔒" : rotulo;
      const tip = `${f.nome} — ${f.qids.length} questões${f.tipo === "mista" ? " (missão mista: " + f.assuntos.join(", ") + ")" : ""}`
        + (x.origem === "historico" ? " · dominada pelo seu histórico de respostas" : "");
      return `<button class="jn-no jn-${x.status} ${f.tipo === "chefao" ? "jn-chefe" : ""} ${emAndamento && emAndamento.id === f.id ? "jn-atual" : ""}"
        ${x.status === "bloqueada" ? "disabled" : ""} data-fase="${escapeHtml(f.id)}" onclick="jornadaJogar(this.dataset.fase)" title="${escapeHtml(tip)}">
        <span class="jn-no-ico">${ico}</span>
        <span class="jn-no-nome">${escapeHtml(f.nome)}</span>
        ${x.status === "concluida" ? (x.origem === "historico" ? '<span class="jn-hist">📚 histórico</span>' : estrelasHtml(x.estrelas)) : ""}
      </button>`;
    };
    return `<div class="card jn-mundo">
      <div class="jn-mundo-top">
        <span class="jn-mundo-num">${mi + 1}</span>
        <div style="flex:1"><h3>${escapeHtml(m.disciplina)}</h3>
          <div class="hint">${s.fases.length} fases${s.chefao ? " + chefão" : ""} · ${m.total} questões</div></div>
        <span class="jn-mundo-pct">${s.pct}%</span>
      </div>
      <div class="jn-barra"><i style="width:${s.pct}%"></i></div>
      <div class="jn-trilha">
        ${s.fases.map((x, i) => no(x, i + 1)).join('<span class="jn-elo"></span>')}
        ${s.chefao ? '<span class="jn-elo"></span>' + no(s.chefao, "👹") : ""}
      </div>
    </div>`;
  }).join("");

  MAIN().innerHTML = topbar("Modo Campanha",
    "Cada disciplina é um mundo. Cada fase: briefing → teste → só avança quem prova que aprendeu.") +
  `${emAndamento ? `<div class="card jn-pausa">
      <div>⏸ Fase em andamento: <b>${escapeHtml(emAndamento.nome)}</b> <span class="hint">(${escapeHtml(emAndamento.mundo)})</span></div>
      <div style="display:flex;gap:8px"><button class="btn small" onclick="jornadaContinuar()">▶ Continuar</button>
      <button class="btn ghost small" onclick="jornadaAbandonar()">Abandonar</button></div></div>` : ""}
  <div class="card jn-hero">
    <div class="jn-hero-stats">
      <div><b>${fasesFeitas}</b><span>de ${fasesTotal} fases</span></div>
      <div><b>${estrelas}</b><span>★ estrelas</span></div>
      <div><b>${JORNADA.vidas}</b><span>❤ vidas por teste</span></div>
    </div>
    <div class="jn-regras">
      <b>Regras do jogo</b>
      <ul>
        <li>📖 <b>Briefing</b>: antes do teste, as fichas explicam o ponto-chave, o macete e a armadilha do conteúdo.</li>
        <li>⚔ <b>Teste</b>: ${JORNADA.teste} questões inéditas, da mais fácil (●) à mais difícil (●●●). Correção CEBRASPE: <b>o erro anula um acerto</b>.</li>
        <li>❤ <b>Vidas</b>: cada erro custa uma vida. Deixar <b>em branco</b> vale zero e não custa vida.</li>
        <li>🏁 <b>Para avançar</b>: nota líquida de pelo menos ${Math.round(JORNADA.limiar * 100)}% (${metaDoTeste(JORNADA.teste)} de ${JORNADA.teste}).</li>
        <li>🔁 <b>Reprovou?</b> Você recebe um reforço sobre o que errou e um teste com questões novas.</li>
        <li>👹 <b>Chefão</b>: ${JORNADA.chefao} questões do mundo inteiro, sem briefing. É a prova final do mundo.</li>
      </ul>
    </div>
    ${doDia ? `<button class="btn jn-cta" data-fase="${escapeHtml(doDia.id)}" onclick="jornadaJogar(this.dataset.fase)">⚡ Fase do dia: ${escapeHtml(doDia.nome)} <span class="hint" style="color:inherit;opacity:.8">(${escapeHtml(doDia.mundo)})</span></button>` : ""}
  </div>
  ${mundosHtml || `<div class="empty"><div class="big">🎮</div>Escolha uma trilha no seu perfil para montar a campanha.</div>`}`;
}

async function jornadaJogar(faseId) {
  const est = lerJornada();
  if (est.run && est.run.faseId === faseId) { jornadaContinuar(); return; }
  if (est.run) {
    const ok = await mostrarConfirm("Você tem outra fase em andamento. Começar esta abandona a anterior (as respostas já dadas continuam contando nas suas estatísticas). Continuar?", "Trocar de fase?");
    if (!ok) return;
  }
  const run = novaRodada(faseId);
  if (run.erro) { await mostrarAlerta(run.erro, "Fase indisponível"); return; }
  est.run = run;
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
  const rotulo = fase.tipo === "chefao" ? "👹 Chefão" : `Fase ${fase.indice + 1}`;
  return topbar(`${rotulo} · ${fase.nome}`, `${fase.mundo}${sub ? " · " + sub : ""}`,
    `<button class="btn ghost small" onclick="jornadaPausar()">⏸ Mapa</button>`);
}

/* Ficha de briefing: ensina o PONTO, não a questão. Nada de enunciado nem
   gabarito — só fundamento, macete, armadilha e o jeito da banca cobrar. */
/* Em ~39% dos comentários o `fundamento` é só a citação da fonte ("Edital
   SESAU-AL… Base: Estratégia, Aula 10") — não ensina nada. Nesses casos o
   ponto-chave vem da resolução, sem o veredito inicial (CERTO/ERRADO), e a
   citação desce para uma linha de fonte. O item da ficha nunca está no
   teste e itens parecidos com os do teste já foram excluídos. */
const RE_CITACAO = /^(Edital|Base:)|Base: Estrat|Aula \d+/i;
function pontoChave(c) {
  if (c.fundamento && !RE_CITACAO.test(c.fundamento)) return { texto: c.fundamento, fonte: null };
  const res = String(c.resolucao || "").replace(/^\s*(CERTO|ERRADO|CORRETO|INCORRETO|Gabarito:?\s*[A-E])\s*[.:—–-]\s*/i, "");
  return { texto: res, fonte: c.fundamento || null };
}
/* Subassunto às vezes é um trecho literal da questão (entre aspas). */
function tituloFicha(q) {
  const s = q.subassunto || "";
  return !s || /["'“”‘’]/.test(s) || s.length > 70 ? q.assunto : s;
}
function fichaHtml(q, n) {
  const c = q.comentario;
  if (!c) return "";
  const pc = pontoChave(c);
  return `<div class="jn-ficha" style="animation-delay:${n * 60}ms">
    <div class="jn-ficha-tit"><span class="jn-ficha-n">${n + 1}</span>${escapeHtml(tituloFicha(q))}</div>
    ${pc.texto ? `<div class="jn-ficha-b"><b>📌 Ponto-chave</b>${escapeHtml(pc.texto)}</div>` : ""}
    ${c.jurisprudencia ? `<div class="jn-ficha-b"><b>⚖ Jurisprudência</b>${escapeHtml(c.jurisprudencia)}</div>` : ""}
    ${c.macete ? `<div class="jn-ficha-b"><b>💡 Macete</b>${escapeHtml(c.macete)}</div>` : ""}
    ${c.erroComum ? `<div class="jn-ficha-b"><b>⚠ Armadilha</b>${escapeHtml(c.erroComum)}</div>` : ""}
    ${c.comoBancaPensa ? `<div class="jn-ficha-b"><b>🎯 Como a banca cobra</b>${escapeHtml(c.comoBancaPensa)}</div>` : ""}
    ${pc.fonte ? `<div class="jn-ficha-fonte">Fonte: ${escapeHtml(pc.fonte)}</div>` : ""}
  </div>`;
}

/* Reforço: a questão errada inteira, agora com a resolução. */
function erroRevistoHtml(q) {
  const c = q.comentario || {};
  return `<div class="jn-erro">
    <div class="jn-erro-tit">${escapeHtml(tituloFicha(q))} <span class="tag">gabarito: ${escapeHtml(rotuloResposta(q, q.gabarito))}</span></div>
    <div class="jn-erro-enun">${escapeHtml(q.enunciado)}</div>
    ${c.resolucao ? `<div class="jn-ficha-b"><b>Por quê</b>${escapeHtml(c.resolucao)}</div>` : ""}
    ${c.macete ? `<div class="jn-ficha-b"><b>💡 Para não errar de novo</b>${escapeHtml(c.macete)}</div>` : ""}
  </div>`;
}

async function renderBriefingJornada(run, fase) {
  const reforco = run.etapa === "reforco";
  MAIN().innerHTML = topoFase(fase, reforco ? `Reforço · tentativa ${run.tentativa}` : "Briefing") +
    `<div class="empty"><div class="big">📖</div>Preparando o briefing…</div>`;
  try { await carregarDetalhes(fase.mundo); }
  catch {
    if (currentView !== "jornada") return;
    MAIN().innerHTML = topoFase(fase, "Briefing") + `<div class="card"><div class="resultado bad">Não foi possível carregar as explicações desta disciplina. Verifique a conexão e tente de novo.</div>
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
  const meta = metaDoTeste(run.n);

  MAIN().innerHTML = topoFase(fase, reforco ? `Reforço · tentativa ${run.tentativa}` : "Briefing") + `
    <div class="card jn-brief-hero ${reforco ? "jn-reforco" : ""}">
      ${reforco
        ? `<h3>🔁 Reforço antes da revanche</h3><p>Primeiro, o que derrubou você na tentativa anterior. Depois, novas fichas sobre esses pontos. O próximo teste vem com questões que você ainda não viu nesta fase.</p>`
        : `<h3>📖 Briefing da missão</h3><p>Leia as fichas com atenção: elas cobrem os pontos que mais caem em <b>${escapeHtml(fase.assuntos.slice(0, 3).join(", "))}${fase.assuntos.length > 3 ? "…" : ""}</b>. O teste não repete estas questões, ele cobra o mesmo raciocínio.</p>`}
    </div>
    ${errados.length ? `<h3 class="jn-sec">❌ Onde você errou</h3>${errados.map(erroRevistoHtml).join("")}` : ""}
    ${fichas.length ? `<h3 class="jn-sec">${reforco ? "📖 Explicando de novo" : "📖 Fichas"}</h3><div class="jn-fichas">${fichas.map(fichaHtml).join("")}</div>` : ""}
    <div class="card jn-pronto">
      <div><b>Pronto?</b> ${run.n} questões · ${JORNADA.vidas} vidas · meta: líquido ${meta}</div>
      <button class="btn jn-cta" onclick="jornadaIniciarTeste()">⚔ Iniciar teste</button>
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
    const cls = !r ? (i === run.idx ? "atual" : "") : r.branco ? "branco" : r.correta ? "ok" : "bad";
    return `<i class="${cls}"></i>`;
  }).join("");
  const q = questaoPorId(run.teste[Math.min(run.idx, run.n - 1)]);
  const diff = q ? "●".repeat(q.dificuldade) + "○".repeat(3 - q.dificuldade) : "";
  return `<div class="jn-hud" id="jn-hud">
    <div class="jn-vidas">${coracoes}</div>
    <div class="jn-placar"><span>Líquido</span><b class="${a.liquida >= a.meta ? "ok" : ""}">${a.liquida}</b><span>/ meta ${a.meta}</span></div>
    <div class="jn-combo ${run.combo >= 2 ? "on" : ""} ${efeito === "combo" ? "jn-pop" : ""}">🔥 combo ×${run.combo}</div>
    <div class="jn-nivel" title="dificuldade da questão atual">nível ${diff}</div>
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
  MAIN().innerHTML = topoFase(fase, `Teste · questão ${run.idx + 1} de ${run.n}${run.tentativa > 1 ? ` · tentativa ${run.tentativa}` : ""}`) +
    hudHtml(run) +
    questaoCardHtml(q, { modo: "jornada", semHistorico: true, onRespondido: jornadaAposResponder });
  iniciarTimersVisiveis();
}

function jornadaAposResponder({ qid, correta, branco }) {
  const est = lerJornada();
  if (!est.run || est.run.etapa !== "teste") return;
  est.run = registrarRespostaNaRodada(est.run, qid, correta, branco);
  gravarJornada(est);
  const run = est.run;
  const a = avaliarTeste(run.respostas, run.n);
  const efeito = branco ? null : correta ? (run.combo >= 2 ? "combo" : null) : "dano";
  const hud = $("#jn-hud");
  if (hud) hud.outerHTML = hudHtml(run, efeito);

  let aviso = "";
  if (a.semVidas) aviso = `<div class="jn-alerta bad">💀 Sem vidas! A fase acabou aqui.</div>`;
  else if (a.semChance) aviso = `<div class="jn-alerta bad">📉 A meta ficou matematicamente inalcançável nesta tentativa.</div>`;
  else if (a.encerrado && a.aprovado) aviso = `<div class="jn-alerta ok">🏁 Meta batida!</div>`;
  else if (!branco && correta && run.combo >= 3) aviso = `<div class="jn-alerta ok">🔥 ${run.combo} seguidas!</div>`;
  else if (!branco && !correta && a.vidas === 1) aviso = `<div class="jn-alerta warn">⚠ Última vida. Na dúvida, o branco não custa nada.</div>`;

  const alvo = $("#qr-" + qid);
  if (alvo) alvo.insertAdjacentHTML("beforeend", `${aviso}<div style="margin-top:14px">
    <button class="btn" onclick="jornadaProxima()">${a.encerrado ? "Ver resultado →" : "Próxima questão →"}</button></div>`);
}

function jornadaProxima() {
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

  if (a.aprovado && !run.registrado) {
    concluirFase(est, fase.id, a);
    run.registrado = true;
    gravarJornada(est);
  }

  let proxima = null;
  if (a.aprovado && mundo) {
    const s = situacaoMundo(mundo, est);
    const p = s.fases.find(x => x.status === "disponivel") || (s.chefao && s.chefao.status === "disponivel" ? s.chefao : null);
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
    MAIN().innerHTML = topoFase(fase, "Resultado") + `
      <div class="card jn-vitoria">
        <div class="jn-vit-tit">${fase.tipo === "chefao" ? "👑 CHEFÃO DERROTADO!" : "🏆 FASE CONCLUÍDA!"}</div>
        <div class="jn-vit-estrelas">${estrelasHtml(a.estrelas)}</div>
        <p>${a.estrelas === 3 ? "Perfeito: nenhum erro." : a.estrelas === 2 ? "Muito bem. Para 3 estrelas, zere os erros (o branco não tira estrela)." : "Passou. Rejogue a fase depois para buscar mais estrelas."}
        ${run.tentativa > 1 ? ` Venceu na ${run.tentativa}ª tentativa: o reforço funcionou.` : ""}</p>
        ${resumo}
        <div class="jn-res-acoes">
          ${proxima ? `<button class="btn jn-cta" data-fase="${escapeHtml(proxima.id)}" onclick="jornadaFecharEJogar(this.dataset.fase)">${proxima.tipo === "chefao" ? "👹 Enfrentar o chefão" : "▶ Próxima fase: " + escapeHtml(proxima.nome)}</button>` : ""}
          <button class="btn ghost" onclick="jornadaFecharEMapa()">🗺 Voltar ao mapa</button>
        </div>
      </div>`;
    return;
  }

  const motivo = a.semVidas ? "Você perdeu as 3 vidas."
    : a.semChance ? "A meta ficou inalcançável antes do fim."
    : `Faltaram ${a.meta - a.liquida} ponto(s) líquido(s) para a meta.`;
  MAIN().innerHTML = topoFase(fase, "Resultado") + `
    <div class="card jn-derrota">
      <div class="jn-vit-tit">💥 FASE NÃO SUPERADA</div>
      <p>${motivo} Para avançar você precisa mostrar que aprendeu. Agora vem o reforço sobre o que você errou e uma revanche com questões novas.</p>
      ${resumo}
      <div class="jn-res-acoes">
        <button class="btn jn-cta" onclick="jornadaReforco()">🔁 Ver reforço e tentar de novo</button>
        <button class="btn ghost" onclick="jornadaFecharEMapa()">🗺 Voltar ao mapa</button>
      </div>
    </div>`;
}

async function jornadaReforco() {
  const est = lerJornada();
  if (!est.run) { renderJornada(); return; }
  const r = rodadaDeReforco(est.run);
  if (r.erro) {
    await mostrarAlerta(r.erro, "Pausa estratégica");
    est.run = null; gravarJornada(est); renderJornada(); return;
  }
  est.run = r; gravarJornada(est);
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
