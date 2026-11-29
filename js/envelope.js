/* Piloto local por conta. O caderno reservado tem itens próprios e fica fora
   das filas do banco, dos simulados, da pontuação e do SRS. */
const ESPERA_ENVELOPE = 7 * 86400000;

function chaveEnvelopeAtlas() {
  return STORAGE_KEY + ":envelope-atlas:1:" + (CURRENT_USER?.id || "local");
}

function limparPercursosAtlas() {
  const base = chaveEnvelopeAtlas();
  for (const sufixo of ["", ":cais", ":rota", ":visual"]) localStorage.removeItem(base + sufixo);
  mapaPilotoLimpar(base);
}

function habilidadeEnvelope(e, hab) {
  return e.missao === "cais" ? MISSAO_CAIS : ENVELOPE_CASOS[hab];
}

function criarEnvelopeAtlas(modo, sorteio = Math.random) {
  const habilidades = Object.keys(ENVELOPE_CASOS);
  const guiada = modo === "piloto" && sorteio() < 0.5 ? habilidades[1] : habilidades[0];
  const ordem = modo === "piloto" ? habilidades.slice() : [guiada];
  if (modo === "piloto" && sorteio() < 0.5) ordem.reverse();
  const roteiro = [];
  for (const hab of ordem) {
    roteiro.push({ hab, tipo: "treino" });
    if (modo === "piloto" && hab === guiada) roteiro.push({ hab, tipo: "aplicacao" });
  }
  for (const hab of ordem) roteiro.push({ hab, tipo: "prova" });
  return { modo, guiada, roteiro, pos: 0, fase: "item", abre: null, respostas: [], tempos: {} };
}

function passoEnvelope(e) { return e.roteiro[e.pos]; }
function pedeEvidencia(e) {
  const passo = passoEnvelope(e);
  return passo.tipo === "prova" || passo.hab === e.guiada;
}
function avancarEnvelope(e, agora) {
  e.pos++;
  if (e.pos === e.roteiro.length) e.fase = "concluido";
  else if (passoEnvelope(e).tipo === "prova" && e.abre === null) {
    e.abre = agora + ESPERA_ENVELOPE;
    e.fase = "lacrado";
  } else e.fase = "item";
}

function responderEnvelope(e, resposta, evidencia, agora) {
  if (e.fase !== "item" || !["C","E","B"].includes(resposta)) return false;
  const { hab, tipo } = passoEnvelope(e);
  if (tipo === "prova" && (e.abre === null || agora < e.abre)) return false;
  const caso = habilidadeEnvelope(e, hab)[tipo];
  const exige = pedeEvidencia(e) && resposta !== "B";
  if (exige && (!Number.isInteger(evidencia) || evidencia < 0 || evidencia >= caso.frases.length)) return false;
  e.respostas[e.pos] = { resposta, evidencia: exige ? evidencia : null, dia: agora };
  if (tipo === "prova") avancarEnvelope(e, agora);
  else e.fase = "correcao";
  return true;
}

function marcaEnvelope(e) { return e ? [e.modo,e.guiada,e.pos,e.fase,e.abre].join("|") : ""; }

function reciboEnvelope(e) {
  return e.roteiro.flatMap(({hab, tipo}, pos) => {
    if (tipo !== "prova") return [];
    const habilidade = habilidadeEnvelope(e, hab);
    const tentativa = e.respostas[pos], caso = habilidade.prova;
    if (!tentativa) return [];
    const certo = tentativa.resposta === caso.gabarito;
    const sustentou = certo && tentativa.evidencia === caso.evidencia;
    const tempoMs = e.tempos[hab] || 0;
    const inicial = e.respostas[e.roteiro.findIndex(p => p.hab === hab && p.tipo === "treino")];
    return [{ hab, condicao: hab === e.guiada ? "guiada" : "habitual", tentativa, certo, sustentou, tempoMs,
      treinoCorreto: inicial.resposta === habilidade.treino.gabarito,
      diasDesdeTreino: (tentativa.dia - inicial.dia) / 86400000,
      naJanelaD7: tentativa.dia >= e.abre && tentativa.dia < e.abre + 86400000,
      acertosJustificadosPorMinuto: tempoMs > 0 ? Number(sustentou) * 60000 / tempoMs : null,
      liquida: tentativa.resposta === "B" ? 0 : certo ? 1 : -1 }];
  });
}

class EnvelopeAtlas extends HTMLElement {
  connectedCallback() {
    this.base = chaveEnvelopeAtlas();
    this.pcal = APP_STATE.config.concursoFoco === "PCAL";
    this.grupo = mapaPilotoLer(this.base, APP_STATE.config.concursoFoco);
    this.chave = this.base;
    try {
      this.visual = localStorage.getItem(this.base + ":visual") || this.grupo.visual;
      if (this.pcal && localStorage.getItem(this.base + ":rota") === "cais") this.chave += ":cais";
    } catch { this.visual = this.grupo.visual; }
    this.onclick = ev => this.acionar(ev);
    this.onsubmit = ev => {
      ev.preventDefault();
      const dados = new FormData(ev.target);
      this.mudar(e => responderEnvelope(e, dados.get("resposta"),
        dados.has("evidencia") ? Number(dados.get("evidencia")) : null, Date.now()));
    };
    this.onchange = () => {
      const escolha = this.querySelector('[name="resposta"]:checked');
      this.querySelectorAll('[name="evidencia"]').forEach(input => {
        input.disabled = escolha?.value === "B";
        input.required = !input.disabled;
      });
    };
    this.sincronizar = ev => {
      if (ev.key !== this.chave && ev.key !== null) return;
      try {
        if (marcaEnvelope(this.ler()) !== this.marca) this.mostrar();
      } catch { this.mostrar(); }
    };
    this.salvarTempo = () => this.contabilizar(false);
    this.aoOcultar = () => {
      if (document.hidden) this.salvarTempo();
      else if (this.querySelector(".env-espera")) this.mostrar();
    };
    window.addEventListener("storage", this.sincronizar);
    window.addEventListener("pagehide", this.salvarTempo);
    document.addEventListener("visibilitychange", this.aoOcultar);
    this.mostrar();
  }
  disconnectedCallback() {
    clearTimeout(this.alarme);
    this.contabilizar(true);
    window.removeEventListener("storage", this.sincronizar);
    window.removeEventListener("pagehide", this.salvarTempo);
    document.removeEventListener("visibilitychange", this.aoOcultar);
  }
  ler(chave = this.chave) {
    const e = JSON.parse(localStorage.getItem(chave));
    if (e && (!["demo","piloto"].includes(e.modo) || !Object.hasOwn(ENVELOPE_CASOS,e.guiada) ||
      !Array.isArray(e.roteiro) || !e.roteiro.every(p => p && Object.hasOwn(ENVELOPE_CASOS,p.hab) &&
        ["treino","aplicacao","prova"].includes(p.tipo)) || !Array.isArray(e.respostas) || !e.tempos ||
      !Number.isInteger(e.pos) || e.pos < 0 || (e.fase === "concluido" ? e.pos !== e.roteiro.length : !e.roteiro[e.pos]) ||
      !["item","correcao","lacrado","concluido"].includes(e.fase))) throw Error("registro inválido");
    if (e && (chave === this.base + ":cais") !== (e.missao === "cais")) throw Error("missão inválida");
    if (e?.missao === "cais" && (e.modo !== "demo" || e.roteiro.length !== 2 ||
      e.roteiro[0].tipo !== "treino" || e.roteiro[1].tipo !== "prova")) throw Error("roteiro inválido");
    return e;
  }
  gravar(e) { localStorage.setItem(this.chave, JSON.stringify(e)); }
  contabilizar(parar) {
    if (!this.cronometrando) return;
    const ms = parar ? envelopeTempo.parar() : envelopeTempo.consumir();
    if (parar) this.cronometrando = false;
    if (!ms) return;
    try {
      const e = this.ler();
      if (marcaEnvelope(e) !== this.marca || !e) return;
      const {hab, tipo} = passoEnvelope(e);
      if (tipo === "prova") return;
      e.tempos[hab] = (e.tempos[hab] || 0) + ms;
      this.gravar(e);
    } catch { this.aviso("O navegador não conseguiu salvar o tempo neste dispositivo."); }
  }
  aviso(msg) {
    const area = this.querySelector('[role="status"]');
    if (area) area.textContent = msg;
  }
  async mudar(alterar, modoInicial = null) {
    const esperada = this.marca;
    const chave = this.chave;
    const aplicar = () => {
      if (!this.isConnected || chaveEnvelopeAtlas() !== this.base || this.chave !== chave) return;
      this.contabilizar(false);
      const e = this.ler();
      if (marcaEnvelope(e) !== esperada) { this.mostrar(true); return; }
      if (!e && modoInicial) {
        const novo = criarEnvelopeAtlas(modoInicial);
        novo.estudoMapa = true;
        if (this.chave !== this.base) novo.missao = "cais";
        this.gravar(novo);
        mapaPilotoEvento(this.base, "inicio");
        if (novo.missao) mapaPilotoEvento(this.base, "inicioCais");
      } else if (e && alterar(e)) {
        this.gravar(e);
        if (e.estudoMapa && e.fase === "item" && passoEnvelope(e).tipo === "prova" &&
          e.abertoEm >= e.abre && e.abertoEm < e.abre + 86400000) mapaPilotoEvento(this.base, "retornoD7");
        if (e.estudoMapa && e.fase === "concluido") mapaPilotoEvento(this.base, "conclusao");
      }
      this.mostrar(true);
    };
    try {
      if (navigator.locks) await navigator.locks.request(this.chave, aplicar);
      else aplicar();
    } catch { this.aviso("Não foi possível salvar. Permita o armazenamento neste navegador e tente novamente."); }
  }
  acionar(ev) {
    const acao = ev.target.closest("[data-acao]")?.dataset.acao;
    if (!acao) return;
    if (acao === "visual") {
      this.visual = this.visual === "carta" ? "mapa" : "carta";
      try { localStorage.setItem(this.base + ":visual", this.visual); } catch { /* preferência vale nesta visita */ }
      mapaPilotoEvento(this.base, "trocaVisual");
      this.aplicarVisual(this.ler());
      this.querySelector('[data-acao="visual"]').focus();
    } else if (acao === "cais" || acao === "neutra") {
      if (!this.pcal) return;
      this.contabilizar(true);
      try {
        localStorage.setItem(this.base + ":rota", acao);
        this.chave = acao === "cais" ? this.base + ":cais" : this.base;
        this.mostrar(true);
        if (acao === "cais" && !this.ler()) this.mudar(() => false, "demo");
        else if (acao === "cais") this.querySelector('[data-acao="abrir"]')?.click();
      } catch { this.aviso("Não foi possível guardar a missão neste navegador."); }
    } else if (acao === "demo" || acao === "piloto") {
      this.mudar(() => false, acao);
    } else if (acao === "continuar") {
      this.mudar(e => {
        if (e.fase !== "correcao") return false;
        avancarEnvelope(e, Date.now()); return true;
      });
    } else if (acao === "abrir") {
      this.mudar(e => {
        if (e.fase !== "lacrado" || Date.now() < e.abre) return false;
        e.fase = "item";
        if (e.estudoMapa) e.abertoEm = Date.now();
        return true;
      });
    } else if (acao === "exportar" || acao === "exportar-mapa") {
      const e = this.ler();
      if (acao === "exportar" && (e?.fase !== "concluido" || e.modo !== "piloto")) return;
      const recibo = e?.fase === "concluido" ? reciboEnvelope(e) : [];
      const dados = acao === "exportar-mapa" ? this.resumoMapa() :
        { protocolo: "atlas-1", ordemTreino: e.roteiro.filter(p => p.tipo === "treino").map(p => p.hab),
        comparavelD7: recibo.every(r => r.naJanelaD7 && r.tempoMs > 0),
        resultados: recibo.map(({ tentativa, ...medidas }) =>
          ({ ...medidas, resposta: tentativa.resposta, evidencia: tentativa.evidencia })) };
      const url = URL.createObjectURL(new Blob([JSON.stringify(dados,null,2)], {type:"application/json"}));
      const link = document.createElement("a");
      link.href = url; link.download = acao === "exportar" ? "envelope-atlas-piloto.json" : "atlas-missoes-piloto.json"; link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  }
  resumoMapa() {
    const percursos = [];
    for (const chave of [this.base, this.base + ":cais"]) {
      const e = this.ler(chave);
      if (!e) continue;
      const resultados = e.estudoMapa ? reciboEnvelope(e).map(r => ({
        habilidade: r.hab, acertou: r.certo, justificou: r.sustentou, tempoAtivoMs: r.tempoMs,
        naJanelaD7: r.naJanelaD7, liquida: r.liquida,
        condicao: r.condicao, acertosJustificadosPorMinuto: r.acertosJustificadosPorMinuto
      })) : [];
      percursos.push({ percurso: e.missao || "interpretacao", modo: e.modo, fase: e.fase,
        pos: e.pos, passoAtual: passoEnvelope(e) || null, tempos: e.tempos,
        abre: e.abre, abertoEm: e.abertoEm ?? null,
        anteriorAoPiloto: !e.estudoMapa, venceuD7: e.abre !== null && Date.now() >= e.abre,
        janelaEncerrada: e.abre !== null && Date.now() >= e.abre + 86400000,
        abriuNoD7: e.abertoEm >= e.abre && e.abertoEm < e.abre + 86400000,
        resultados });
    }
    return { piloto: mapaPilotoResumo(this.base), visualAtual: this.visual, percursos };
  }
  aplicarVisual(e) {
    const cartao = this.querySelector(".env-cartao");
    if (!cartao) return;
    const mapa = this.visual === "mapa";
    cartao.classList.toggle("env-com-mapa", mapa);
    this.painelMapa?.remove();
    this.painelMapa = null;
    if (mapa) {
      cartao.querySelector(".env-selo")?.remove();
      cartao.insertAdjacentHTML("beforeend", mapaMissoesHtml(e));
      this.painelMapa = cartao.lastElementChild;
    } else if (!cartao.querySelector(".env-selo")) {
      cartao.insertAdjacentHTML("afterbegin", '<div class="env-selo" aria-hidden="true"><div class="env-carta"><i>Q</i></div></div>');
    }
    cartao.querySelector(".env-cab").textContent = "Missões do Atlas";
    cartao.querySelector('[data-acao="visual"]').textContent = mapa ? "Ver carta" : "Ver mapa";
  }
  mostrar(foco = false) {
    this.contabilizar(true);
    clearTimeout(this.alarme);
    let e;
    try { e = this.ler(); }
    catch {
      this.innerHTML = '<section class="card"><h3>Envelope Atlas</h3><p role="status">O registro deste navegador não pôde ser lido.</p></section>'; return;
    }
    this.marca = marcaEnvelope(e);
    let titulo, corpo;
    if (!e) {
      titulo = "O que você vai lembrar daqui a sete dias?";
      corpo = `<p>Treine uma regra de interpretação hoje. Em sete dias, abra o envelope e aplique a regra em um caso reservado, sem dicas.</p>
        <button class="btn" data-acao="demo">Começar o treino</button>
        <details><summary>Participar do piloto comparativo</summary><p>Você treinará duas habilidades. Uma recebe treino guiado e reteste, a outra recebe a correção habitual, por sorteio. Contamos o tempo ativo de treino e de leitura da correção. Os dois casos reservados abrem juntos.</p>
        <button class="btn ghost small" data-acao="piloto">Começar o piloto</button></details>
        <small>O progresso deste envelope fica neste navegador, vinculado à sua conta.</small>`;
    } else if (e.fase === "lacrado") {
      const falta = e.abre - Date.now();
      const data = new Date(e.abre).toLocaleString("pt-BR",{dateStyle:"short",timeStyle:"short"});
      titulo = e.missao === "cais" ? (falta > 0 ? "Dossiê lacrado" : "O segundo documento chegou") :
        (falta > 0 ? "Envelope lacrado" : "Seu envelope está pronto");
      corpo = falta > 0 ? `<p class="env-espera">Treino concluído. Volte em <b>${data}</b> para ${e.missao ? "examinar o relatório do Cais Norte" : "julgar o caso reservado"}.</p>` :
        `<p>Julgue cada afirmação e indique qual passagem sustenta sua resposta.</p><button class="btn" data-acao="abrir">${e.missao ? "Examinar o relatório final" : "Abrir o envelope"}</button>`;
      if (e.modo === "piloto") corpo += "<small>O piloto compara as respostas dadas nas primeiras 24 horas após a abertura programada. Depois disso, os casos continuam disponíveis para prática.</small>";
      if (falta > 0) this.alarme = setTimeout(() => this.mostrar(), Math.min(falta + 50, 2147483647));
    } else if (e.fase === "concluido") {
      titulo = e.missao === "cais" ? (reciboEnvelope(e)[0].sustentou ? "O relatório é insuficiente para confirmar a imputação" : "Dossiê revisado") : "Seu comprovante de leitura";
      corpo = this.resultado(e);
    } else {
      const passo = passoEnvelope(e), habilidade = habilidadeEnvelope(e, passo.hab), caso = habilidade[passo.tipo];
      const prova = passo.tipo === "prova";
      if (e.fase === "correcao") {
        const proximo = e.roteiro[e.pos + 1];
        titulo = "Confira a leitura";
        corpo = this.correcao(caso, e.respostas[e.pos]) +
          `<button class="btn" data-acao="continuar">${proximo.tipo === "prova" ? "Lacrar por sete dias" : "Passar ao próximo caso"}</button>`;
      } else {
        titulo = prova ? (e.missao === "cais" ? "O relatório do Cais Norte" : "Caso reservado") : passo.tipo === "aplicacao" ? "Aplique em outro caso" : habilidade.nome;
        corpo = `${!prova && e.guiada === passo.hab && passo.tipo === "treino" ? `<p class="env-guia">${escapeHtml(habilidade.guia)}</p>` : ""}
        <blockquote>${caso.frases.map((s,i) => `<p><sup>${i+1}</sup> ${escapeHtml(s)}</p>`).join("")}</blockquote>
        <form><fieldset><legend>${escapeHtml(caso.item)}</legend><div class="env-escolhas">
        ${[["C","Certo"],["E","Errado"],["B","Em branco"]].map(([v,r])=>`<label><input required type="radio" name="resposta" value="${v}"> ${r}</label>`).join("")}</div></fieldset>
        ${pedeEvidencia(e) ? `<fieldset><legend>Qual frase sustenta seu julgamento?</legend><div class="env-escolhas">
        ${caso.frases.map((_,i)=>`<label><input required type="radio" name="evidencia" value="${i}"> Frase ${i+1}</label>`).join("")}</div></fieldset>` : ""}
        <button class="btn" type="submit">Confirmar resposta</button></form>`;
      }
    }
    let cais;
    if (this.pcal) {
      try { cais = this.ler(this.base + ":cais"); } catch { /* O treino de interpretação permanece disponível. */ }
    }
    if (this.pcal && (this.chave !== this.base || cais || !e || ["lacrado","concluido"].includes(e.fase))) {
      if (this.chave !== this.base) {
        corpo += '<p><button class="btn ghost small" data-acao="neutra">Voltar ao treino de interpretação</button></p>';
      } else {
        let texto = "Hoje, examine um manifesto fictício e decida o que ele permite afirmar sobre as cargas. Em sete dias, você recebe o relatório final.";
        let botao = "Examinar o manifesto";
        if (cais?.fase === "concluido") {
          texto = "Você já examinou os dois documentos."; botao = "Rever meu resultado";
        } else if (cais?.abre && Date.now() < cais.abre) {
          texto = "Seu relatório abre em " + new Date(cais.abre).toLocaleString("pt-BR", {dateStyle:"short",timeStyle:"short"}) + ".";
          botao = "Consultar o dossiê";
        } else if (cais?.abre) {
          texto = "O segundo documento já está disponível."; botao = "Examinar o relatório final";
        } else if (cais) {
          texto = "O manifesto está na sua mesa de estudo."; botao = "Continuar a investigação";
        }
        const convite = `<p>${texto}</p><button class="btn ghost small" data-acao="cais">${botao}</button>`;
        const rotulo = "Cais Norte · missão opcional da PC-AL";
        corpo += this.grupo.oferecerCais || cais ? `<aside class="env-convite"><b>${rotulo}</b>${convite}</aside>` : `<details><summary>${rotulo}</summary>${convite}</details>`;
      }
    }
    this.innerHTML = `<section class="card env-cartao" data-concluido="${e?.fase === "concluido"}" data-aberto="${e?.fase === "concluido" || (e?.fase === "item" && passoEnvelope(e).tipo === "prova")}" aria-labelledby="env-titulo">
      <div class="env-miolo"><span class="env-cab">Envelope Atlas</span><h3 id="env-titulo" tabindex="-1">${escapeHtml(titulo)}</h3>
      ${corpo}<div role="status" aria-live="polite"></div>
      <div class="env-opcoes"><button type="button" class="btn ghost small" data-acao="visual"></button>
      <details><summary>Dados do piloto</summary><p>O arquivo reúne seu grupo, etapas e resultados neste navegador. Você decide se deseja compartilhá-lo.</p><button class="btn ghost small" data-acao="exportar-mapa">Baixar resumo local</button></details></div></div></section>`;
    this.aplicarVisual(e);
    if (foco) this.querySelector("h3").focus();
    if (e && ["item","correcao"].includes(e.fase) && passoEnvelope(e).tipo !== "prova") {
      envelopeTempo.iniciar(this.querySelector(".env-miolo"));
      this.cronometrando = true;
    }
  }
  correcao(caso, tentativa) {
    const rotulo = {C:"Certo",E:"Errado",B:"Em branco"};
    return `<p>Sua resposta: <b>${rotulo[tentativa.resposta]}</b> · <span class="env-gabarito">Gabarito: <b>${rotulo[caso.gabarito]}</b></span></p>
      <blockquote>${escapeHtml(caso.frases[caso.evidencia])}</blockquote><p>${escapeHtml(caso.explicacao)}</p>`;
  }
  resultado(e) {
    return reciboEnvelope(e).map(r => {
      const h = habilidadeEnvelope(e, r.hab), caso = h.prova;
      const leitura = r.sustentou ? "Você acertou e identificou a evidência." : r.certo ?
        "Você acertou o julgamento. A evidência decisiva estava em outra frase." : "Vale praticar esta regra em outro caso.";
      return `<section class="env-recibo"><h4>${escapeHtml(h.nome)}</h4><p><strong>${leitura}</strong></p>
        <p><b>Próximo estudo</b> · ${r.sustentou ? "Espaçar a próxima revisão desta regra." : escapeHtml(h.acao)}</p>
        <div class="env-par"><div><b>No treino</b><p>${escapeHtml(h.treino.item)}</p><p>${escapeHtml(h.treino.frases[h.treino.evidencia])}</p></div>
        <div><b>No caso reservado</b><p>${escapeHtml(caso.item)}</p>
        ${r.tentativa.evidencia !== null && r.tentativa.evidencia !== caso.evidencia
          ? `<p><b>Frase que você escolheu</b> · ${escapeHtml(caso.frases[r.tentativa.evidencia])}</p>` : ""}
        ${this.correcao(caso, r.tentativa)}</div></div>
        ${e.modo === "piloto" ? `<small>${r.condicao === "guiada" ? "Treino guiado" : "Correção habitual"} · ${Math.round(r.tempoMs/1000)} s ativos de treino e correção · ${r.liquida} ponto(s) líquido(s) no caso reservado.${r.naJanelaD7 ? "" : " Respondido após a janela do piloto."}</small>` : ""}</section>`;
    }).join("") + (e.modo === "piloto" ? '<p>Uma tentativa por habilidade. A comparação do método requer reunir os resultados do piloto.</p><button class="btn ghost small" data-acao="exportar">Baixar meu resultado do piloto</button>' : "");
  }
}
customElements.define("questlab-envelope", EnvelopeAtlas);
