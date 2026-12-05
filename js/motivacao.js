/* motivacao.js — telas do plano de motivação (decisões de 05/12/2026).
   A lógica fica em js/alertas-engine.js (testada); aqui só HTML e cliques.

   Onde aparece:
   - Dashboard: 1 alerta por abertura do app, questão do dia, frase do dia.
   - Plano de Estudo: véspera (link discreto, nunca alerta), depois da
     prova (como foi? / novo alvo) e compromisso opcional no cartão do alvo.
   Nunca na tela de Planos (pagamento): frase motivacional perto do preço
   pode ser lida como promessa de resultado. */

/* Escolhido uma vez por abertura do app (sessão da página). `undefined` =
   ainda não escolhido; `null` = nada a mostrar nesta abertura. */
let ALERTA_DA_SESSAO;
let ALERTA_EXIBIDO_REGISTRADO = false;
/* Dono do cache: sair da conta não recarrega a página, e sem isto o
   próximo usuário do aparelho veria o alerta (e o "porquê") do anterior. */
let ALERTA_DONO;

function alertaDaSessao() {
  const dono = CURRENT_USER && CURRENT_USER.id ? CURRENT_USER.id : "local";
  if (ALERTA_DONO !== dono) { ALERTA_DONO = dono; ALERTA_DA_SESSAO = undefined; ALERTA_EXIBIDO_REGISTRADO = false; }
  if (ALERTA_DA_SESSAO === undefined) {
    try { ALERTA_DA_SESSAO = alertaDaVez(); } catch (e) { ALERTA_DA_SESSAO = null; }
  }
  return ALERTA_DA_SESSAO;
}

function cardAlertaHtml() {
  const a = alertaDaSessao();
  if (!a) return "";
  if (!ALERTA_EXIBIDO_REGISTRADO) { ALERTA_EXIBIDO_REGISTRADO = true; registrarAlerta("alerta_exibido", a.id); }
  const saidas = a.id === "F" ? [{ acao: "resolvido", rotulo: "Já resolvi" }] : saidasDoAlerta(a);
  return `<section class="card mot-alerta" aria-labelledby="mot-alerta-titulo" style="margin-bottom:16px">
    <h3 id="mot-alerta-titulo">${escapeHtml(a.titulo)}</h3>
    <p class="mot-alerta-txt">${escapeHtml(a.texto)}</p>
    <div class="mot-acoes">${saidas.map((s, i) =>
      `<button class="btn small ${i ? "ghost" : ""}" onclick="agirAlerta('${s.acao}')">${escapeHtml(s.rotulo)}</button>`).join("")}</div>
    <div class="mot-rodape">
      <button type="button" class="btn ghost small" onclick="agirAlerta('adiar')">Lembrar em 3 dias</button>
      <button type="button" class="btn ghost small" onclick="agirAlerta('dispensar')">Dispensar</button>
      <span class="hint">O app registra só que este aviso apareceu e o que você escolheu, sem notas nem disciplinas.</span>
    </div>
  </section>`;
}

async function agirAlerta(acao) {
  const a = ALERTA_DA_SESSAO;
  if (!a) return;
  responderAlerta(a.chave, acao);
  registrarAlerta("alerta_acao", a.id, acao);
  ALERTA_DA_SESSAO = null; /* some da tela; volta só numa próxima abertura, respeitando os limites */
  if (acao === "acao10") {
    if (a.acao10 === "simulado") { navigate("prova"); return; }
    if (a.acao10 === "disciplina") { await iniciarBlocoDisciplina(a.disciplina, 20); return; }
    await iniciarDezQuestoes(a.acao10 === "revisao");
    return;
  }
  if (acao === "replanejar") { navigate("planoestudo"); return; }
  if (acao === "meta") {
    /* Projeção (D) mexe na meta de acertos; ritmo e pausa, na meta do dia. */
    if (a.metaTipo === "acertos") {
      await navigate("planoestudo");
      const det = document.querySelector(".pe-alvo details");
      if (det) { det.open = true; det.scrollIntoView({ block: "center" }); }
    } else {
      await abrirEditorMetaDiaria();
    }
    return;
  }
  if (acao === "alvo") { navigate("perfil"); return; }
  if (currentView === "dashboard") renderDashboard();
}

/* Ação de 10 minutos: 10 revisões vencidas, ou as 10 primeiras do plano. */
/* Não apaga um simulado em andamento sem perguntar. */
async function podeTrocarSimulado() {
  if (!SIM || SIM.finalizado || !SIM.questoes || SIM.idx >= SIM.questoes.length) return true;
  return mostrarConfirm("Há um simulado em andamento. Começar este bloco descarta o progresso dele (as respostas já dadas continuam salvas). Continuar?", "Simulado em andamento");
}

async function iniciarDezQuestoes(revisao) {
  if (!(await podeTrocarSimulado())) return;
  let fila;
  if (revisao) fila = questoesDevidas().slice(0, 10);
  if (!fila || !fila.length) {
    const plano = planoEstudoDirigido();
    fila = (plano.fila.length ? plano.fila
      : montarFilaDoDia(plano.foco.map(it => ({ ...it, restantesHoje: it.questoesSugeridas })), plano.metaDiaria)).slice(0, 10);
  }
  if (!fila.length) { navigate("planoestudo"); return; }
  await navigate("simulado");
  if (currentView !== "simulado") return;
  SIM = { questoes: fila, idx: 0, respostas: [], inicio: Date.now(), finalizado: false };
  renderQuestaoSimulado();
}

/* Ação do alerta C: 20 questões que o aluno nunca respondeu, da disciplina. */
async function iniciarBlocoDisciplina(disciplina, n) {
  if (!(await podeTrocarSimulado())) return;
  const fila = embaralhar(questoesDoEscopo().filter(q => q.disciplina === disciplina && !(APP_STATE.respostas[q.id] || []).length)).slice(0, n);
  if (!fila.length) { navigate("planoestudo"); return; }
  await navigate("simulado");
  if (currentView !== "simulado") return;
  SIM = { questoes: fila, idx: 0, respostas: [], inicio: Date.now(), finalizado: false };
  renderQuestaoSimulado();
}

/* ---------------- questão do dia ---------------- */
function cardQuestaoDoDiaHtml() {
  let r = null;
  try { r = questaoDoDia(); } catch (e) { r = null; }
  if (!r) return "";
  return `<div class="card mot-qdia" style="margin-bottom:16px">
    <h3>Questão do dia ${r.feita ? '<span class="tag ok">feita</span>' : ""}</h3>
    <p class="hint">${escapeHtml(r.motivo)}${r.q.assunto ? ` Assunto: ${escapeHtml(r.q.assunto)}.` : ""} Cerca de 2 minutos; o comentário, o macete e a pegadinha aparecem depois que você responde.</p>
    ${r.feita
      ? `<p class="hint">Feita hoje. Amanhã tem outra.</p>`
      : `<button class="btn small" onclick="navigate('banco', { questaoDia: true })">Responder agora →</button>`}
  </div>`;
}

function renderQuestaoDoDia() {
  const r = questaoDoDia();
  const voltar = `<button class="btn ghost small" onclick="navigate('dashboard')">Voltar ao Dashboard</button>`;
  /* Já feita: não reabre para responder de novo (entraria no histórico e no SRS). */
  if (r && r.feita) { MAIN().innerHTML = topbar("Questão do dia", "") + `<p>Você já fez a questão de hoje. Amanhã tem outra.</p>${voltar}`; return; }
  if (!r) { MAIN().innerHTML = topbar("Questão do dia", "") + `<p>Não há questão disponível na sua trilha hoje.</p>${voltar}`; return; }
  MAIN().innerHTML = topbar("Questão do dia", "Uma questão por dia, da sua trilha. Vale como qualquer outra resposta, sem bônus.") +
    `<div id="reteste-ativo">${questaoCardHtml(r.q, { modo: "dia", ampliada: true,
      /* Só o tipo do evento: sem questão, sem acerto. Mede adesão. */
      onRegistrado: () => enviarEventoMotivacao("questao_dia_feita", "") })}${voltar}</div>`;
  iniciarTimersVisiveis();
}

function fraseDoDiaHtml() {
  let f = null;
  try { f = fraseDoDia(); } catch (e) { f = null; }
  return f ? `<p class="mot-frase">${escapeHtml(f.texto)}</p>` : "";
}

/* Bloco do Dashboard: alerta (se houver), questão do dia e frase. */
function motivacaoDashboardHtml() {
  if (currentView !== "dashboard") return "";
  return cardAlertaHtml() + cardQuestaoDoDiaHtml() + fraseDoDiaHtml();
}

/* ---------------- véspera e depois da prova (Plano de Estudo) ---------------- */
function cardVesperaHtml(plano) {
  if (momentoDaProva(plano) !== "vespera") return "";
  const pj = plano.alvo && plano.alvo.projecao;
  const regua = plano.alvo && plano.alvo.regua;
  const projecao = pj && pj.confiavel && regua
    ? `<p>Hoje a projeção é de ~${Math.round(pj.esperado)} acertos em ${regua.itens} (faixa ${Math.round(pj.intervalo.min)}–${Math.round(pj.intervalo.max)}, ${escapeHtml(pj.rotulo)}).${escapeHtml(textoCorteObjetiva(editalDoFoco()))}</p>` : "";
  return `<details class="card mot-vespera" style="margin-bottom:16px">
    <summary>Pensando em não fazer a prova?</summary>
    <p>As duas escolhas são legítimas, e nenhuma apaga o que você estudou.</p>
    <ul>
      <li><b>Ir e usar como simulado.</b> É o único simulado real desta banca: tempo de verdade, prova de verdade, e um diagnóstico que nenhum treino dá.</li>
      <li><b>Trocar o alvo.</b> Se a distância até o mínimo é grande, mirar o próximo edital com tempo é uma decisão de estratégia, não de fraqueza.</li>
    </ul>
    ${projecao}
    <div class="mot-acoes">
      <button class="btn small" onclick="this.closest('details').open=false">Vou e uso como simulado</button>
      <button class="btn ghost small" onclick="navigate('perfil')">Trocar o alvo</button>
    </div>
  </details>`;
}

function cardDepoisDaProvaHtml(plano) {
  if (momentoDaProva(plano) !== "depois") return "";
  const ed = editalDoFoco();
  if (!ed || !plano.dataProva) return "";
  const desf = lerDesfecho(ed.id, plano.dataProva);
  /* Sugere o próximo edital com prova à frente, sem escolher por ele. */
  const hoje = diaLocal();
  /* Só sugere edital da mesma família de prova (as policiais têm Direito
     Penal no edital): quem estuda Fisioterapia não recebe "mude para a
     PC-PE". Fora disso, só "Escolher novo alvo". */
  const policial = e => !!(e.itensPorDisciplina && e.itensPorDisciplina["Direito Penal"]);
  const proximo = Object.values(EDITAIS).filter(e => e.id !== ed.id && e.dataProva && e.dataProva > hoje && policial(e) === policial(ed) && policial(ed))
    .sort((a, b) => a.dataProva.localeCompare(b.dataProva))[0];
  const botaoAlvo = proximo
    ? `<button class="btn small" onclick="trocarTrilha('${proximo.id}')">Mudar o alvo para ${escapeHtml(proximo.curto || proximo.nome)}</button>`
    : `<button class="btn small" onclick="navigate('perfil')">Escolher novo alvo</button>`;
  return `<div class="card mot-depois" style="margin-bottom:16px">
    <h3>A prova da ${escapeHtml(ed.curto || ed.nome)} passou</h3>
    <p>Fez ou não fez, seu histórico continua todo aqui. Nada se perdeu.</p>
    ${desf ? `<p class="hint">Obrigado por contar.</p>` : `<p class="hint">Se quiser, conte como foi (opcional). Só sai do aparelho qual prova e a resposta (fiz / não fiz / prefiro não dizer).</p>
    <div class="mot-acoes">
      <button class="btn ghost small" onclick="informarDesfecho('fez')">Fiz a prova</button>
      <button class="btn ghost small" onclick="informarDesfecho('nao-fez')">Não fiz</button>
      <button class="btn ghost small" onclick="informarDesfecho('prefiro-nao-dizer')">Prefiro não dizer</button>
    </div>`}
    <div class="mot-acoes">${botaoAlvo}</div>
  </div>`;
}

function informarDesfecho(fez) {
  const ed = editalDoFoco();
  const { dataProva } = calendarioDaProva();
  if (!ed || !dataProva) return;
  gravarDesfecho(ed.id, dataProva, fez);
  enviarEventoMotivacao("prova_desfecho", `${ed.id}|${fez}`);
  renderPlanoEstudo();
}

/* ---------------- compromisso (cartão do alvo) ---------------- */
function compromissoHtml(ed) {
  if (!ed) return "";
  const c = lerCompromisso(ed.id) || {};
  return `<details class="mot-compromisso" style="margin-top:8px"><summary>Seu compromisso (opcional)</summary>
    <form onsubmit="salvarCompromisso();return false;">
      <label class="f">Por que esta prova importa para você?
        <input id="comp-porque" maxlength="200" value="${escapeHtml(c.porque || "")}" placeholder="Ex.: estabilidade para a minha família"></label>
      <label class="f">Quando você estuda? (dias e horário)
        <input id="comp-quando" maxlength="200" value="${escapeHtml(c.quando || "")}" placeholder="Ex.: seg a sex, 19h às 21h"></label>
      <label class="f">Se eu ficar para trás, então…
        <input id="comp-planob" maxlength="200" value="${escapeHtml(c.planoB || "")}" placeholder="Ex.: corto o que pesa menos e mantenho Português"></label>
      <button class="btn small" type="submit">Salvar</button>
      <div class="hint">Fica só neste aparelho. O motivo aparece apenas nos avisos de pausa e de projeção.</div>
    </form></details>`;
}
function salvarCompromisso() {
  const ed = editalDoFoco();
  if (!ed) return;
  const v = id => document.getElementById(id)?.value || "";
  gravarCompromisso(ed.id, { porque: v("comp-porque"), quando: v("comp-quando"), planoB: v("comp-planob") });
  renderPlanoEstudo();
}
