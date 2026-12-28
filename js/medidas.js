/* =====================================================================
   QUESTLAB — O método está funcionando? (tela Desempenho)

   Três medidas, todas calculadas do histórico, sem estado próprio:
     1. Retenção  acerto em inéditas de assunto em que o aluno não fazia
                  questão nova há 21 dias ou mais. Questão repetida não
                  entra: mediria memória do item. Revisar no meio é
                  permitido, porque é o próprio método: com o teto de
                  revisão perto da prova, exigir o assunto parado deixaria
                  a medida vazia para quem revisa em dia. As duas situações
                  aparecem separadas.
     2. Erros que se repetem  das vezes em que refez, em outro dia, uma
                  questão errada, em quantas errou de novo.
     3. Acertos com dúvida  dos acertos em inéditas com confiança marcada,
                  quantos foram chute ou dúvida.

   A tela mostra o número anterior sem dizer "melhorou": com amostras deste
   tamanho uma única questão inverteria o veredito. O intervalo, a meta de 80%
   e as amostras mínimas são escolhas de projeto.
   ===================================================================== */
const MEDIDA = {
  minDias: 21,                /* sem questão nova do assunto */
  contato: 3,                 /* respostas anteriores para o assunto contar como estudado */
  porDia: 2,                  /* só as duas primeiras do assunto no dia: a explicação da primeira já ensina */
  janela: 90,                 /* dias de histórico na retenção */
  meta: 0.8, amostra: 20,     /* abaixo disso não se compara com a meta */
  firme: 50,                  /* até aqui a leitura é "por enquanto" */
  comparar: 15,               /* mínimo em cada período para mostrar o anterior */
  tempoMin: 3000,
};

const acertou = r => !!r.correta && !r.branco;
/* Dia local como número inteiro; a conta de dias não sofre com horário de verão. */
const numDia = t => Math.round(Date.parse(new Date(t).toLocaleDateString("sv-SE") + "T12:00:00Z") / 864e5);
const emOrdem = hist => (hist || []).filter(r => Number.isFinite(r?.data)).sort((a, b) => a.data - b.data);
const chaveAssunto = q => q.disciplina + "\u0000" + q.assunto;

/* Respostas por assunto, em ordem. Contato com o assunto vale de qualquer
   trilha: estudar furto para outra prova também é estudar furto. */
function respostasPorAssunto() {
  const mapa = new Map();
  for (const [qid, hist] of Object.entries(APP_STATE.respostas || {})) {
    const q = QUESTOES_POR_ID.get(qid);
    if (!q) continue;
    const k = chaveAssunto(q);
    if (!mapa.has(k)) mapa.set(k, []);
    emOrdem(hist).forEach((r, i) => mapa.get(k).push({ q, r, inedita: i === 0, dia: numDia(r.data) }));
  }
  for (const evs of mapa.values()) evs.sort((a, b) => a.r.data - b.r.data);
  return mapa;
}

/* Questão do pré-teste não é inédita: grava fora do histórico, mas já mostrou
   o gabarito. */
function medirRetencao({ agora = Date.now(), questoes = questoesDoEscopo() } = {}) {
  const M = MEDIDA, hoje = numDia(agora), ids = new Set(questoes.map(q => q.id));
  const zero = () => ({ depois: [0, 0], antes: [0, 0] });
  const formatos = { ME: zero(), CE: zero() }, revisto = [0, 0], parado = [0, 0], prontos = [];
  const pre = lerEstudo().diagnosticos, novas = new Map();
  for (const q of questoes) {
    if ((APP_STATE.respostas[q.id] || []).length || pre[q.id]) continue;
    const k = chaveAssunto(q);
    if (!novas.has(k)) novas.set(k, []);
    novas.get(k).push(q);
  }
  const soma = (c, ok) => { c[0] += ok; c[1]++; };
  for (const [k, evs] of respostasPorAssunto()) {
    /* ultNova e ultContato: último dia, antes do dia corrente, com inédita e com qualquer resposta. */
    let dia = null, ultNova = null, ultContato = null, novaHoje = false, antes = 0, noDia = 0, testes = 0;
    const virar = () => { if (dia === null) return; ultContato = dia; if (novaHoje) ultNova = dia; antes += noDia; noDia = 0; testes = 0; novaHoje = false; };
    /* Ponto de partida: inéditas do mesmo assunto e formato antes da primeira medida. */
    const base = { ME: [0, 0], CE: [0, 0] }, usado = {};
    for (const e of evs) {
      if (e.dia !== dia) { virar(); dia = e.dia; }
      const semNova = ultNova === null ? 0 : e.dia - ultNova, contato = antes;
      noDia++;
      if (!e.inedita) continue;
      novaHoje = true;
      if (pre[e.q.id] && !((pre[e.q.id].data || 0) >= e.r.data)) continue;
      const f = formatoDaQuestao(e.q) === "ME" ? "ME" : "CE", ok = acertou(e.r) ? 1 : 0;
      if (semNova < M.minDias || contato < M.contato) { if (!usado[f] && ids.has(e.q.id)) soma(base[f], ok); continue; }
      if (testes >= M.porDia) continue;
      testes++;
      if (!ids.has(e.q.id) || hoje - e.dia > M.janela || (e.r.tempoMs > 0 && e.r.tempoMs < M.tempoMin)) continue;
      soma(formatos[f].depois, ok);
      soma(ultContato > ultNova ? revisto : parado, ok);
      if (!usado[f]) { usado[f] = true; formatos[f].antes[0] += base[f][0]; formatos[f].antes[1] += base[f][1]; }
    }
    virar();
    if (ultNova !== null && hoje - ultNova >= M.minDias && antes >= M.contato && novas.has(k)) prontos.push({ questoes: novas.get(k), semNova: hoje - ultNova });
  }
  return { formatos, revisto, parado, prontos };
}

/* Até n inéditas, duas por assunto, no formato da prova quando houver. */
function montarTesteRetencao(n = 10, prontos = medirRetencao().prontos) {
  const formato = formatoPadraoSimulado(), fila = [];
  const noFormato = g => g.questoes.some(q => formatoDaQuestao(q) === formato);
  for (const g of embaralhar(prontos.slice()).sort((a, b) => noFormato(b) - noFormato(a))) {
    if (fila.length >= n) break;
    const qs = embaralhar(g.questoes.slice()).sort((a, b) => (formatoDaQuestao(b) === formato) - (formatoDaQuestao(a) === formato));
    fila.push(...semPares(qs, Math.min(MEDIDA.porDia, n - fila.length), fila));
  }
  return embaralhar(fila);
}

/* Erro ou branco refeito em outro dia. Refazer no mesmo dia não conta, nem
   para repetir o erro nem para apagá-lo: a explicação ainda está fresca. */
function medirReincidencia({ agora = Date.now(), dias = 28, questoes = questoesDoEscopo() } = {}) {
  const ini = agora - dias * 864e5, iniAnt = ini - dias * 864e5;
  const atual = [0, 0], anterior = [0, 0], teimosas = [];
  for (const q of questoes) {
    const h = emOrdem(APP_STATE.respostas[q.id]);
    let seguidos = 0, diaErro = null;
    for (const r of h) {
      const d = numDia(r.data), errou = !acertou(r);
      if (d === diaErro) continue;
      if (diaErro !== null) {
        const c = r.data >= ini && r.data <= agora ? atual : r.data >= iniAnt && r.data < ini ? anterior : null;
        if (c) { c[1]++; if (errou) c[0]++; }
      }
      seguidos = errou ? seguidos + 1 : 0;
      diaErro = errou ? d : null;
    }
    if (seguidos >= 2) teimosas.push({ q, data: h[h.length - 1].data });
  }
  return { atual, anterior, teimosas };
}

function medirDuvidas({ agora = Date.now(), dias = 28, questoes = questoesDoEscopo() } = {}) {
  const ini = agora - dias * 864e5, iniAnt = ini - dias * 864e5;
  const atual = [0, 0], anterior = [0, 0];
  let chutes = 0, semMarca = 0;
  for (const q of questoes) {
    const r = emOrdem(APP_STATE.respostas[q.id])[0];
    if (!r || !acertou(r) || r.data < iniAnt || r.data > agora) continue;
    const c = r.data >= ini ? atual : anterior;
    if (!r.confianca) { if (c === atual) semMarca++; continue; }
    c[1]++;
    if (r.confianca < 3) c[0]++;
    if (c === atual && r.confianca === 1) chutes++;
  }
  return { atual, anterior, chutes, semMarca };
}

/* ---------------- tela ---------------- */
const pctMedida = ([a, n]) => Math.round(100 * a / n) + "%";

function periodoAnteriorHtml(anterior, dias) {
  if (dias >= 3650 || anterior[1] < MEDIDA.comparar) return "";
  return `<p class="tnum">No período anterior: ${anterior[0]} de ${anterior[1]} (${pctMedida(anterior)}).</p>`;
}
const numeroMedida = (c, minimo) => c[1] ? `${c[0]} de ${c[1]}${c[1] >= minimo ? ` · ${pctMedida(c)}` : ""}` : "Ainda sem medida";

function cartaoRetencao(r) {
  const M = MEDIDA, prova = formatoPadraoSimulado() === "CE" ? "CE" : "ME", outro = prova === "ME" ? "CE" : "ME";
  const rotulo = { ME: "A–E", CE: "Certo/Errado" }, c = r.formatos[prova].depois, [a, n] = c;
  const prontos = r.prontos.length, alvo = Math.round(M.meta * 100), falta = M.amostra - n;
  const leitura = n < M.amostra
    ? `A meta é ${alvo}%. ${!n ? `São necessárias ${M.amostra} respostas` : falta === 1 ? "Falta 1 resposta" : `Faltam ${falta} respostas`} em ${rotulo[prova]} para comparar com ela.`
    : `${n < M.firme ? "Por enquanto, " : ""}${a / n >= M.meta ? "na meta" : "abaixo da meta"} de ${alvo}%.`;
  const linha = f => {
    const { depois, antes } = r.formatos[f];
    return depois[1] ? `<p class="tnum">${rotulo[f]}: ${depois[0]} de ${depois[1]}${antes[1] ? `. Antes, nos mesmos assuntos: ${antes[0]} de ${antes[1]} (${pctMedida(antes)})` : ""}.</p>` : "";
  };
  return `<section class="card"><h3>Retenção depois de 3 semanas</h3>
    <div class="ds-grande tnum">${numeroMedida(c, M.amostra)}</div>
    <p>${leitura.charAt(0).toUpperCase() + leitura.slice(1)}</p>
    ${linha(prova)}${linha(outro)}
    ${r.revisto[1] + r.parado[1] ? `<p class="tnum">Com revisão no meio: ${r.revisto[0]} de ${r.revisto[1]}. Sem ver o assunto: ${r.parado[0]} de ${r.parado[1]}.</p>` : ""}
    <p class="hint">Conta questão inédita de assunto em que você não fazia uma questão nova há ${M.minDias} dias ou mais, nos últimos ${M.janela} dias. A meta vale para ${rotulo[prova]}, o formato da sua prova.</p>
    ${prontos ? `<button class="btn small" onclick="iniciarTesteRetencao()">Testar agora</button>
      <p class="hint" style="margin-top:8px">Até 10 inéditas. ${prontos === 1 ? "1 assunto disponível" : `${prontos} assuntos disponíveis`}.</p>`
      : `<p class="hint">O teste aparece aqui quando um assunto já estudado passar ${M.minDias} dias sem questão nova.</p>`}</section>`;
}

/* O que dá para refazer agora: erro de hoje fica para outro dia. */
function teimosasDisponiveis(teimosas) {
  const hoje = numDia(Date.now());
  return semPares(teimosas.filter(t => numDia(t.data) !== hoje).sort((a, b) => a.data - b.data).map(t => t.q), 10);
}

function cartaoReincidencia(r, dias, periodo) {
  const n = r.atual[1], t = r.teimosas.length, d = teimosasDisponiveis(r.teimosas).length;
  return `<section class="card"><h3>Erros que se repetem</h3>
    <div class="ds-grande tnum">${numeroMedida(r.atual, MEDIDA.comparar)}</div>
    <p>${n ? "Vezes em que você refez, em outro dia, uma questão errada ou em branco e não acertou. Quanto menor, melhor." : "Nenhum erro refeito em outro dia no período."}</p>
    ${periodoAnteriorHtml(r.anterior, dias)}
    <p class="hint">${periodo}.</p>
    ${d ? `<button class="btn small" onclick="iniciarTeimosas()">Refazer ${d === 1 ? "1 questão" : `${d} questões`}</button>` : ""}
    ${t ? `<p class="hint" style="margin-top:8px">${t === 1 ? "1 questão foi errada" : `${t} questões foram erradas`} em 2 dias diferentes ou mais, ainda sem acerto em outro dia.${d ? "" : " Volte amanhã: refazer hoje mediria só a memória da explicação."}</p>` : ""}</section>`;
}

function cartaoDuvidas(r, dias, periodo) {
  const n = r.atual[1];
  return `<section class="card"><h3>Acertos com dúvida</h3>
    <div class="ds-grande tnum">${numeroMedida(r.atual, MEDIDA.comparar)}</div>
    <p>${n ? `Inéditas que você acertou sem certeza${r.chutes ? `, ${r.chutes} no chute` : ""}. Na prova, esses pontos podem não se repetir.` : "Marque chute, dúvida ou certeza ao responder: a medida sai daí."}</p>
    ${periodoAnteriorHtml(r.anterior, dias)}
    <p class="hint">${periodo}.${r.semMarca ? ` ${r.semMarca === 1 ? "1 acerto ficou" : `${r.semMarca} acertos ficaram`} de fora, sem confiança marcada.` : ""}</p></section>`;
}

function medidasHtml({ dias, disciplina, periodo }) {
  const questoes = questoesDoEscopo().filter(q => !disciplina || q.disciplina === disciplina);
  const op = { dias, questoes };
  return `<section class="ds-secao" aria-labelledby="ds-med-h"><h3 id="ds-med-h" class="ds-secao-h">O método está funcionando?</h3>
    <div class="ds-perguntas">${cartaoRetencao(medirRetencao(op))}${cartaoReincidencia(medirReincidencia(op), dias, periodo)}${cartaoDuvidas(medirDuvidas(op), dias, periodo)}</div></section>`;
}

/* A fila sai antes da pergunta sobre o simulado em andamento: ninguém descarta
   uma sessão para depois ler que não havia questão. */
async function iniciarFilaMedida(montar, titulo) {
  const disciplina = desempFiltro.disciplina;
  const fila = montar(questoesDoEscopo().filter(q => !disciplina || q.disciplina === disciplina));
  if (!fila.length) { await mostrarAlerta("Não há questões disponíveis para esta ação agora."); return; }
  if (!(await podeTrocarSimulado())) return;
  await navigate("simulado");
  if (currentView !== "simulado") return;
  SIM = { questoes: fila, idx: 0, respostas: [], inicio: Date.now(), finalizado: false, titulo };
  renderQuestaoSimulado();
}
const iniciarTesteRetencao = () => iniciarFilaMedida(qs => montarTesteRetencao(10, medirRetencao({ questoes: qs }).prontos), "Teste de retenção");
const iniciarTeimosas = () => iniciarFilaMedida(qs => teimosasDisponiveis(medirReincidencia({ questoes: qs }).teimosas), "Erros que se repetem");
