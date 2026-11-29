/* O treino chama iniciar ao abrir o envelope e consumir a cada avanço.
   Parar devolve o saldo final. A persistência pertence ao chamador. */
var envelopeTempo = (() => {
  const OCIOSIDADE_MS = 60_000;
  let sessao = null;
  let pendente = 0;

  function iniciar(elemento) {
    if (sessao && sessao.elemento === elemento) return;
    const doc = elemento.ownerDocument;
    const janela = doc.defaultView;
    if (sessao) sessao.desligar();

    const eventos = new AbortController();
    const opcoes = { capture: true, passive: true, signal: eventos.signal };
    const agora = () => Math.floor(janela.performance.now());
    let marco = agora();
    let ativa = doc.hasFocus();
    let visivel = !doc.hidden;
    let naViewport = false;
    let limite = ativa && visivel && elemento.contains(doc.activeElement)
      ? marco + OCIOSIDADE_MS : 0;

    // Fecha o intervalo sob as condições anteriores antes de mudar o estado.
    // O prazo absoluto também limita a leitura quando o navegador suspende timers.
    function contabilizar(instante) {
      if (naViewport && visivel && ativa) {
        pendente += Math.max(0, Math.min(instante, limite) - marco);
      }
      marco = Math.max(marco, instante);
    }

    function atualizarViewport(registros) {
      if (eventos.signal.aborted) return;
      for (const entrada of registros) {
        contabilizar(Math.floor(entrada.time));
        naViewport = entrada.isIntersecting && entrada.intersectionRatio > 0;
      }
    }
    const observador = new IntersectionObserver(atualizarViewport, {
      threshold: [0, Number.EPSILON],
    });
    observador.observe(elemento);

    function atualizar() {
      atualizarViewport(observador.takeRecords());
      contabilizar(agora());
    }

    function interagir(evento) {
      atualizar();
      // Um clique no texto também inicia a leitura da correção, mesmo quando
      // o botão de resposta acabou de sair do DOM e o foco voltou ao body.
      limite = ativa && visivel && elemento.contains(evento.target)
        ? marco + OCIOSIDADE_MS : 0;
    }
    for (const tipo of ["focusin", "pointerdown", "click", "keydown", "wheel", "touchmove"]) {
      doc.addEventListener(tipo, interagir, opcoes);
    }

    doc.addEventListener("visibilitychange", () => {
      atualizar();
      visivel = !doc.hidden;
      ativa = doc.hasFocus();
    }, opcoes);
    // Sem captura: foco/blur de um botão também passa pela janela na captura.
    const opcoesJanela = { signal: eventos.signal };
    janela.addEventListener("blur", () => { atualizar(); ativa = false; }, opcoesJanela);
    janela.addEventListener("focus", () => { atualizar(); ativa = true; }, opcoesJanela);
    janela.addEventListener("pagehide", () => { atualizar(); visivel = false; }, opcoesJanela);
    janela.addEventListener("pageshow", () => {
      atualizar();
      visivel = !doc.hidden;
      ativa = doc.hasFocus();
    }, opcoesJanela);

    sessao = {
      elemento,
      atualizar,
      desligar() {
        atualizar();
        eventos.abort();
        observador.disconnect();
      },
    };
  }

  function consumir() {
    if (sessao) sessao.atualizar();
    const ms = pendente;
    pendente = 0;
    return ms;
  }

  function parar() {
    if (sessao) sessao.desligar();
    sessao = null;
    return consumir();
  }

  return { iniciar, consumir, parar };
})();
