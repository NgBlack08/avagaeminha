/* O cache por conta também conserva gravações feitas sem conexão.
   No login e na reconexão reconciliamos inclusive os registros da v7.320. */
let falhaEstudo = false;
let repeticaoEstudo;
let versaoSyncEstudo = 0;
function statusEstudo() {
  return falhaEstudo ? "Sincronização pendente. Tentaremos novamente quando houver conexão."
    : "Sincronização com a sua conta ativa.";
}

async function sincronizarEstudo(alteracao) {
  if (MODO !== "cloud" || !CURRENT_USER) return;
  const dono = CURRENT_USER.id;
  const versao = ++versaoSyncEstudo;
  const mesmaConta = () => CURRENT_USER?.id === dono && MODO === "cloud";
  if (!alteracao) clearTimeout(repeticaoEstudo);
  try {
    if (navigator.onLine === false) throw Error("offline");
    const { data, error } = await supa.rpc("sincronizar_estudo", {
      conta: dono, dados: alteracao || lerEstudo(), completo: !alteracao
    });
    if (!mesmaConta()) return;
    if (error || !data) throw Error("sync");
    // Releitura após o await protege edições locais feitas durante a chamada.
    const local = lerEstudo();
    for (const tipo of ["notas","diagnosticos"]) {
      for (const [id,r] of Object.entries(data[tipo] || {})) {
        if (Number.isFinite(r?.data) && (!local[tipo][id] || local[tipo][id].data <= r.data))
          local[tipo][id] = r;
      }
    }
    localStorage.setItem(chaveEstudo(),JSON.stringify(local));
    if (!alteracao) falhaEstudo = false;
  } catch {
    if (!mesmaConta()) return;
    falhaEstudo = true;
    clearTimeout(repeticaoEstudo);
    if (navigator.onLine !== false) repeticaoEstudo = setTimeout(() => {
      if (mesmaConta()) sincronizarEstudo();
    },60000);
    repeticaoEstudo?.unref?.();
  }
  if (versao === versaoSyncEstudo || falhaEstudo) {
    document.querySelectorAll?.(".status-estudo").forEach(el => el.textContent = statusEstudo());
  }
}
window.addEventListener("online", () => sincronizarEstudo());

function historicoPreHtml() {
  const dados = lerEstudo().diagnosticos;
  const qs = QUESTOES.filter(q => dados[q.id] && questaoLiberada(q));
  if (!qs.length) return "";
  return '<details class="card estudo-painel"><summary>Histórico de pré-testes · ' + qs.length + ' questões</summary>' +
    agruparItens(qs,q => q.disciplina).map(g => '<details><summary>' + escapeHtml(g[0].disciplina) +
      ' · ' + g.filter(q => dados[q.id].correta).length + '/' + g.length + ' acertos</summary>' +
      g.sort((a,b) => dados[b.id].data - dados[a.id].data).map(q => {
        const r = dados[q.id];
        return '<div class="estudo-item">' + new Date(r.data).toLocaleDateString("pt-BR") + ' · ' +
          escapeHtml(q.subassunto || q.assunto) + ' · ' + (r.branco ? "Em branco" : !r.correta ? "Erro" : r.confianca === 1 ? "Acerto no chute" : "Acerto") +
          '<details><summary>' + escapeHtml(q.id) + '</summary><p>' + escapeHtml(q.enunciado) +
          '</p>Resposta · ' + escapeHtml(rotuloResposta(q,r.resposta)) + ' · Gabarito · ' + escapeHtml(rotuloResposta(q,q.gabarito)) + '</details></div>';
      }).join("") + '</details>').join("") + '</details>';
}

function chaveEstudo() {
  return "questlab.estudo.v1." + (CURRENT_USER?.id || "local");
}

function lerEstudo() {
  const vazio = { notas: {}, diagnosticos: {} };
  try {
    const salvo = JSON.parse(localStorage.getItem(chaveEstudo()));
    for (const campo of Object.keys(vazio)) {
      if (salvo?.[campo] && typeof salvo[campo] === "object" && !Array.isArray(salvo[campo]))
        vazio[campo] = salvo[campo];
    }
  } catch { /* armazenamento indisponível */ }
  return vazio;
}

function gravarEstudo(campo, id, registro) {
  const dados = lerEstudo();
  dados[campo][id] = registro;
  try {
    localStorage.setItem(chaveEstudo(), JSON.stringify(dados));
    sincronizarEstudo({ [campo]: { [id]: registro } });
    return true;
  } catch { return false; }
}

function agruparItens(lista, chave) {
  const grupos = new Map();
  for (const q of lista) {
    const k = chave(q);
    if (!grupos.has(k)) grupos.set(k, []);
    grupos.get(k).push(q);
  }
  return [...grupos.values()];
}

function montarIntercalado(n, filtros) {
  const ctx = statsGerais();
  const grupos = agruparItens(embaralhar(filtrarQuestoes(filtros)), q => q.disciplina + "\n" + q.assunto);
  if (grupos.length < 3) return [];
  const pesos = new Map(grupos.flat().map(q => [q, pesoAdaptativo(q, ctx) + Math.random() * .6]));
  const prioridade = (a,b) => pesos.get(b) - pesos.get(a);
  for (const grupo of grupos) grupo.sort(prioridade);
  // Entre grupos com itens suficientes, prioriza peso do edital, erros e revisões.
  const cota = Math.ceil(n / Math.min(4, grupos.length));
  const capacidade = g => Math.min(g.length, cota);
  const escolhidos = grupos.sort((a,b) => capacidade(b) - capacidade(a) || prioridade(a[0],b[0])).slice(0,4);
  const fila = [];
  for (let i = 0; fila.length < n; i++) {
    const rodada = escolhidos.map(g => g[i]).filter(Boolean);
    if (rodada.length < 2 && fila.length) break;
    fila.push(...rodada.slice(0, n - fila.length));
  }
  return fila.length >= 5 ? fila : [];
}

function disciplinasDiagnostico() {
  const vistos = lerEstudo().diagnosticos;
  return agruparItens(filtrarQuestoes({}), q => q.disciplina)
    .filter(g => g.every(q => !APP_STATE.respostas[q.id]?.length))
    .map(g => g.filter(q => !vistos[q.id]))
    .filter(g => g.length >= 5)
    .sort((a,b) => a[0].disciplina.localeCompare(b[0].disciplina, "pt-BR"));
}

function diagnosticoHtml() {
  const grupos = disciplinasDiagnostico();
  return `<section class="card estudo-painel">
    <h3>Diagnóstico relâmpago <span class="tag accent">Pré-teste</span></h3>
    <p>Descubra por onde começar com 5 a 10 questões inéditas. Seu desempenho, XP e revisões ficam intactos.</p>
    ${grupos.length ? `<div class="estudo-linha">
      <label class="f">Disciplina ainda não iniciada<select id="pre-disc">${grupos.map(g =>
        `<option value="${escapeHtml(g[0].disciplina)}">${escapeHtml(g[0].disciplina)} · ${Math.min(10,g.length)} questões</option>`).join("")}</select></label>
      <button class="btn ghost" onclick="iniciarDiagnostico()">Iniciar pré-teste</button></div>` :
      "<p>Nenhuma disciplina sem treino com pelo menos 5 questões novas nesta trilha.</p>"}
    <small><span class="status-estudo">${statusEstudo()}</span> <button class="link-btn" onclick="navigate('caderno')">Ver Caderno de Erros →</button></small>
  </section>`;
}

function iniciarDiagnostico() {
  const grupo = disciplinasDiagnostico().find(g => g[0].disciplina === $("#pre-disc").value);
  if (!grupo) return renderSimulado();
  const temas = agruparItens(embaralhar(grupo), q => q.subassunto || q.assunto);
  const questoes = [];
  while (questoes.length < Math.min(10, grupo.length)) {
    for (const tema of temas) if (tema.length && questoes.length < 10) questoes.push(tema.pop());
  }
  SIM = { modo: "diagnostico", questoes, idx: 0, respostas: [], inicio: Date.now() };
  renderQuestaoSimulado();
}

function resultadoDiagnostico(sessao) {
  const itens = sessao.respostas.map((r,i) => ({ ...r, q: sessao.questoes[i] }));
  const grupos = agruparItens(itens, r => r.q.subassunto || r.q.assunto);
  const acertos = g => g.filter(r => r.correta).length;
  const revisar = g => g.some(r => !r.correta || r.confianca === 1);
  const coluna = (titulo, lista) => `<section class="card estudo-painel"><h3>${titulo}</h3>
    ${lista.map(g => `<div class="estudo-item"><b>${escapeHtml(g[0].q.subassunto || g[0].q.assunto)}</b>
      <small>${acertos(g)}/${g.length} acertos · ${g.map(r => r.branco ? "em branco" : !r.correta ? "erro" : r.confianca === 1 ? "chute" : "acerto").join(", ")}</small></div>`).join("") || "<p>Nenhum subtópico neste grupo.</p>"}</section>`;
  MAIN().innerHTML = topbar("Resultado do pré-teste", escapeHtml(itens[0].q.disciplina) + " · " + acertos(itens) + " de " + itens.length + " acertos") +
    `<p class="aviso">Use esta amostra para orientar a leitura. Um acerto isolado ainda não confirma domínio. O pré-teste não altera suas estatísticas.</p>
    <div class="grid cols-2">${coluna("Priorize na teoria", grupos.filter(revisar))}${coluna("Você acertou", grupos.filter(g => !revisar(g)))}</div>
    <div class="estudo-linha"><button class="btn" onclick="renderSimulado()">Voltar aos simulados</button>
    <button class="btn ghost" onclick="navigate('caderno')">Caderno de Erros</button></div>`;
  SIM = null;
  window.scrollTo(0,0);
}

function precisaExplicar(r) {
  return r && (r.branco || !r.correta || r.confianca === 1);
}

function pendenciaEstudo() {
  const campo = document.querySelector(".micro-obrigatorio textarea");
  if (!campo) return false;
  const form = campo.form;
  if (campo.value.trim()) salvarMicro(form);
  if (!form.isConnected) return false;
  campo.focus();
  campo.reportValidity();
  return true;
}

function textoMicroValido(texto) {
  const trechos = texto.trim().replace(/\b(art|inc|n|pág|ex|sr)\./gi, "$1").split(/[.!?]+(?:\s+|$)/).filter(Boolean);
  return /\p{L}/u.test(texto) && texto.length <= 300 && trechos.length <= 2;
}

function microHtml(q, obrigatorio, nota = {}) {
  const comparar = q.pegadinha === "troca-conceito";
  const dna = DNA_BANCA.find(d => d.slug === q.pegadinha);
  return `<form class="estudo-painel micro ${obrigatorio ? "micro-obrigatorio" : ""}" data-id="${q.id}" onsubmit="salvarMicro(this);return false">
    <div class="estudo-linha"><strong>Explique com suas palavras</strong>${dna ? `<span class="tag">${escapeHtml(dna.nome)}</span>` : ""}</div>
    <label>Por que esse é o gabarito? Escreva uma ou duas frases.
      <textarea required maxlength="300" rows="2" oninput="this.setCustomValidity('')" placeholder="A regra que decide este item é…">${escapeHtml(nota.texto || "")}</textarea></label>
    ${comparar ? `<div class="estudo-par">
      <label>Conceito A ou regra<input maxlength="140" placeholder="O que caracteriza A?" value="${escapeHtml(nota.a || "")}"></label>
      <label>Conceito B ou exceção<input maxlength="140" placeholder="Qual a diferença?" value="${escapeHtml(nota.b || "")}"></label>
    </div>` : ""}
    <div class="estudo-linha"><button class="btn small">Salvar no caderno</button>
    <small>${obrigatorio ? "Obrigatório para avançar. " : ""}Salvo na sua conta após sincronizar.</small></div>
    <div role="alert"></div>
  </form>`;
}

function notaHtml(nota) {
  return `<div class="micro estudo-painel" role="status"><strong>Minha explicação</strong><p>${escapeHtml(nota.texto)}</p>
    ${nota.a && nota.b ? `<table class="estudo-tabela"><thead><tr><th>Conceito A / regra</th><th>Conceito B / exceção</th></tr></thead>
    <tbody><tr><td>${escapeHtml(nota.a)}</td><td>${escapeHtml(nota.b)}</td></tr></tbody></table>` : ""}
    <small>Salvo no Caderno de Erros. <span class="status-estudo">${statusEstudo()}</span></small></div>`;
}

function salvarMicro(form) {
  const campo = form.querySelector("textarea");
  const texto = campo.value.trim();
  campo.setCustomValidity(textoMicroValido(texto) ? "" : "Explique o gabarito em uma ou duas frases.");
  if (!campo.reportValidity()) return;
  const [a,b] = [...form.querySelectorAll("input")].map(el => el.value.trim());
  const aviso = form.querySelector("[role=alert]");
  if (!!a !== !!b) {
    aviso.textContent = "Preencha os dois lados da comparação ou deixe ambos vazios.";
    return;
  }
  const nota = { texto, a, b, data: Date.now() };
  if (!gravarEstudo("notas", form.dataset.id, nota)) {
    aviso.textContent = "Sem espaço para salvar. Copie o texto e libere espaço no navegador.";
    form.classList.remove("micro-obrigatorio");
    return;
  }
  form.outerHTML = notaHtml(nota);
  if (currentView === "banco") {
    for (const ui of Object.values(qUI)) if (!ui.respondida) ui.inicio = Date.now();
  }
}

// A lacuna usa a resolução para itens falsos. Nunca memorizar o erro como regra.
function criarLacuna(q) {
  if (!permiteLacuna(q)) return null;
  const correta = formatoDaQuestao(q) === "CE" && q.gabarito === "C";
  const fontes = [q.comentario?.resolucao, correta && q.enunciado].filter(Boolean);
  const padroes = [
    /\b\d+(?:[.,/]\d+)?(?:\s*\([\p{L} -]+\))?(?=\s+(?:ou mais|ou menos|pessoas|membros|votos|dias|anos|horas|meses|minutos|semanas)\b)/iu,
    /\b(?:maioria absoluta|maioria simples|dois terços|três quintos|um terço)\b/iu,
    /\b(?:\d+(?:[.,/]\d+)?(?:\s*%)?|um|dois|duas|três|cinco|dez|quinze|trinta|sessenta|noventa|maioria absoluta|maioria simples|dois terços)\s*(?=dias?|horas?|meses|anos?|minutos?|semanas?|votos?|dos membros)/iu,
    /\b(?:sempre|nunca|exclusivamente|apenas|somente|salvo|exceto|vedado|obrigatoriamente|independentemente|proibido|privativamente|poderá|deverá|não|até)(?!\p{L})/iu,
    /\b\d+(?:[.,/]\d+)?%?/u,
  ];
  for (const padrao of padroes) {
    for (const fonte of fontes) {
      const m = padrao.exec(fonte);
      if (m) return { antes: fonte.slice(0,m.index), resposta: m[0].trim().replace(/\s*\(.+\)$/, ""), depois: fonte.slice(m.index + m[0].trimEnd().length) };
    }
  }
  for (const fonte of fontes) {
    const chave = q.palavraChave?.trim();
    const idx = chave?.length > 2 && chave.length < 50 ? fonte.toLowerCase().indexOf(chave.toLowerCase()) : -1;
    const termo = idx >= 0 ? { index: idx, 0: fonte.slice(idx, idx + chave.length) } :
      fonte.match(/(?<!\p{L})\p{L}{7,}(?!\p{L})/u);
    if (termo) return { antes: fonte.slice(0,termo.index), resposta: termo[0], depois: fonte.slice(termo.index + termo[0].length) };
  }
  return null;
}

async function abrirLacuna(botao, id) {
  const q = QUESTOES.find(q => q.id === id);
  if (!q || !questaoLiberada(q)) return;
  botao.disabled = true;
  if (!q.comentario) {
    try { await carregarDetalhes(q.disciplina); }
    catch { botao.disabled = false; botao.textContent = "Tentar carregar novamente"; return; }
  }
  const l = criarLacuna(q);
  if (!l) { botao.textContent = "Sem trecho para lacuna"; return; }
  botao.outerHTML = `<form class="micro estudo-painel" onsubmit="conferirLacuna(this);return false">
    <label>Complete o trecho<p>${escapeHtml(l.antes)}<b> […] </b>${escapeHtml(l.depois)}</p>
    <input required autocomplete="off" placeholder="Termo ou número que falta"></label>
    <div class="estudo-linha"><button class="btn small">Conferir</button>
    <button type="button" class="btn ghost small" onclick="conferirLacuna(this.form,true)">Revelar</button></div>
    <div role="status"></div><strong hidden>${escapeHtml(l.resposta)}</strong></form>`;
}

function conferirLacuna(form, revelar) {
  const resposta = form.querySelector("strong").textContent;
  const normalizar = s => s.trim().toLowerCase().replace(/\s+/g," ");
  const ok = normalizar(form.querySelector("input").value) === normalizar(resposta);
  form.querySelector("[role=status]").textContent = revelar ? "Resposta correta" : ok ? "Você acertou!" : "Tente de novo ou revele a resposta.";
  form.querySelector("strong").hidden = !ok && !revelar;
}

function itensCaderno() {
  const { notas, diagnosticos } = lerEstudo();
  const itens = [];
  for (const q of QUESTOES) {
    if (!questaoLiberada(q)) continue;
    const tentativa = (APP_STATE.respostas[q.id] || []).findLast(precisaExplicar);
    const pre = diagnosticos[q.id];
    const nota = notas[q.id];
    const r = precisaExplicar(pre) && (!tentativa || pre.data > tentativa.data) ? pre : tentativa;
    if (!r && !nota) continue;
    itens.push({ q, nota, r, pre: !!r && r === pre, data: Math.max(nota?.data || 0, r?.data || 0) });
  }
  return itens.sort((a,b) => b.data - a.data);
}

function renderCaderno() {
  const itens = itensCaderno();
  const disciplinas = [...new Set(itens.map(x => x.q.disciplina))].sort();
  MAIN().innerHTML = topbar("Caderno de Erros", "Erros, itens em branco e acertos no chute. <span class='status-estudo'>" + statusEstudo() + "</span>") + historicoPreHtml() +
    `<section class="card estudo-painel"><div class="estudo-linha">
    <label class="f">Disciplina<select id="cad-disc" onchange="listarCaderno()"><option value="">Todas</option>
      ${disciplinas.map(d => `<option>${escapeHtml(d)}</option>`).join("")}</select></label>
    <label class="f">Revisar<select id="cad-tipo" onchange="listarCaderno()">
      <option value="">Todos os itens</option><option value="pendente">Sem explicação</option>
      <option value="lacuna">Cartões de lacuna</option><option value="troca-conceito">Trocas de conceitos</option>
    </select></label></div></section><div id="cad-lista"></div>`;
  listarCaderno(0,itens);
}

function permiteLacuna(q) {
  return ["literalidade","troca-numerica"].includes(q.pegadinha);
}

function listarCaderno(inicio = 0, itens = itensCaderno()) {
  const disc = $("#cad-disc").value, tipo = $("#cad-tipo").value;
  const lista = itens.filter(({ q,nota,r }) => (!disc || q.disciplina === disc) &&
    (!tipo || (tipo === "pendente" && (!nota || nota.data < r?.data)) ||
     (tipo === "lacuna" && permiteLacuna(q)) || q.pegadinha === tipo));
  const pagina = lista.slice(inicio,inicio+12);
  $("#cad-lista").innerHTML = (lista.length ? `<p>${inicio+1}–${inicio+pagina.length} de ${lista.length} questões</p>` :
    '<div class="card empty">Nenhum item para revisar com estes filtros.</div>') +
    pagina.map(({q,nota,r,pre}) => `<article class="card estudo-painel">
    <div class="estudo-linha"><span class="tag accent">${q.id}</span>
    <span class="tag">${pre ? "Pré-teste · " : ""}${r?.branco ? "Em branco" : r?.correta ? "Chute" : "Erro"}</span>
    <small>${escapeHtml(q.disciplina)} · ${escapeHtml(q.subassunto || q.assunto)}</small></div>
    ${permiteLacuna(q) ? `<button class="btn ghost small" onclick="abrirLacuna(this,'${q.id}')">Praticar lacuna</button>` : ""}
    <details ${tipo === "lacuna" ? "" : "open"}><summary>Rever questão e explicação</summary>
    ${q.textoApoio ? textoBaseHtml(q) : ""}
    <p>${escapeHtml(q.enunciado)}</p>
    ${(q.alternativas || []).map((v,i) => `<p>${String.fromCharCode(65+i)}) ${escapeHtml(v)}</p>`).join("")}
    <b>Gabarito · ${escapeHtml(rotuloResposta(q,q.gabarito))}</b>
    <button class="btn ghost small" onclick="verResolucaoCaderno(this,'${q.id}')">Consultar resolução</button>
    ${nota ? notaHtml(nota) : ""}
    <details><summary>${nota ? "Atualizar minha explicação" : "Escrever minha explicação"}</summary>${microHtml(q,false,nota)}</details></details>
    </article>`).join("") + `<div class="estudo-linha">
    ${inicio ? `<button class="btn ghost" onclick="listarCaderno(${inicio-12});window.scrollTo(0,0)">Anterior</button>` : ""}
    ${inicio+12 < lista.length ? `<button class="btn" onclick="listarCaderno(${inicio+12});window.scrollTo(0,0)">Próxima</button>` : ""}</div>`;
}

async function verResolucaoCaderno(botao, id) {
  const q = QUESTOES.find(item => item.id === id);
  if (!q || !questaoLiberada(q)) return;
  botao.disabled = true;
  try {
    if (!q.comentario) await carregarDetalhes(q.disciplina);
    const p = document.createElement("p");
    p.textContent = q.comentario.resolucao;
    botao.replaceWith(p);
  } catch {
    botao.textContent = "Tentar carregar a resolução novamente";
    botao.disabled = false;
  }
}

function avisoFoco(ms, respostas) {
  const ultimas = respostas.slice(-10);
  const acertos = grupo => grupo.filter(r => r.correta).length;
  if (ms >= 15*60000 && ultimas.length === 10) {
    const antes = acertos(ultimas.slice(0,5)), agora = acertos(ultimas.slice(5));
    if (antes - agora >= 2) return `Seus acertos caíram de ${antes}/5 para ${agora}/5. Que tal uma pausa de 5 minutos?`;
  }
  return ms >= 25*60000 ? "Você completou 25 minutos de foco. Que tal uma pausa de 5 minutos?" : "";
}

function focoHtml() {
  SIM.bloco ??= SIM.inicio;
  SIM.base ??= 0;
  return `<div class="estudo-linha faixa-foco"><span>Foco <b id="foco-tempo"></b> / 25 min</span>
    <span role="status" id="foco-aviso"></span>
    <button class="btn small ghost" onclick="pausarFoco()">Pausar</button></div>
    <dialog id="foco-pausa" class="card estudo-painel" oncancel="event.preventDefault();retomarFoco()">
    <h3>Pausa de foco</h3><p id="foco-resta"></p><button class="btn" onclick="retomarFoco()">Retomar treino</button></dialog>`;
}

function atualizarFoco() {
  const el = $("#foco-tempo");
  if (!SIM || !el) return;
  const relogio = ms => [Math.floor(ms/60000),Math.floor(ms/1000)%60].map(v => String(v).padStart(2,"0")).join(":");
  if (SIM.pausa) {
    const falta = 300000 - (Date.now() - SIM.pausa);
    $("#foco-resta").textContent = falta > 0 ? relogio(falta) + " para completar 5 minutos." : "Pausa concluída. Retome quando quiser.";
    return;
  }
  const ms = Date.now() - SIM.bloco;
  el.textContent = relogio(ms);
  const aviso = avisoFoco(ms,SIM.respostas.slice(SIM.base));
  if ($("#foco-aviso").textContent !== aviso) $("#foco-aviso").textContent = aviso;
}

function pausarFoco() {
  SIM.pausa = Date.now();
  atualizarFoco();
  $("#foco-pausa").showModal();
}

function retomarFoco() {
  const agora = Date.now();
  const delta = agora - SIM.pausa;
  SIM.inicio += delta;
  qUI[SIM.questoes[SIM.idx].id].inicio += delta;
  SIM.bloco = agora;
  SIM.base = SIM.respostas.length;
  SIM.pausa = null;
  $("#foco-pausa").close();
  atualizarFoco();
}
