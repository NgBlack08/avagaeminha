/* O sorteio é estável por conta neste navegador. O arquivo exportado contém
   só grupos e indicadores; a chave que identifica a conta fica no aparelho. */
const mapaPilotoMemoria = new Map();
const eventosMapa = ["inicio", "inicioCais", "retornoD7", "conclusao", "trocaVisual"];

function registroMapaPiloto(base) {
  try {
    const salvo = JSON.parse(localStorage.getItem(base + ":piloto-mapa"));
    if (salvo?.versao === 1 && ["mapa","carta"].includes(salvo.visual)) {
      // Preserve o grupo já sorteado ao recuperar campos de um registro parcial.
      return { ...salvo, convite: salvo.convite === true, viuPCAL: salvo.viuPCAL === true,
        eventos: Object.fromEntries(eventosMapa.map(nome => [nome, salvo.eventos?.[nome] === true])) };
    }
  } catch { /* A visita ainda funciona se o armazenamento estiver bloqueado. */ }
  return mapaPilotoMemoria.get(base) || {
    versao: 1, visual: Math.random() < 0.5 ? "mapa" : "carta",
    convite: Math.random() < 0.5, viuPCAL: false, eventos: {}
  };
}
function salvarMapaPiloto(base, registro) {
  mapaPilotoMemoria.set(base, registro);
  try { localStorage.setItem(base + ":piloto-mapa", JSON.stringify(registro)); } catch { /* Somente nesta visita. */ }
}
function mapaPilotoLer(base, trilha) {
  const r = registroMapaPiloto(base);
  const pcal = trilha === "PCAL";
  r.viuPCAL ||= pcal;
  salvarMapaPiloto(base, r);
  return { visual: r.visual, oferecerCais: pcal && r.convite };
}
function mapaPilotoEvento(base, evento) {
  if (!eventosMapa.includes(evento)) return;
  const r = registroMapaPiloto(base);
  r.eventos[evento] = true;
  mapaPilotoMemoria.set(base, r);
  // Cada indicador é monotônico e tem sua chave. Abas que registram eventos
  // diferentes não sobrescrevem o registro compartilhado uma da outra.
  try { localStorage.setItem(base + ":piloto-mapa:evento:" + evento, "1"); } catch { /* Somente nesta visita. */ }
}
function mapaPilotoResumo(base) {
  const r = registroMapaPiloto(base);
  return { protocolo: "atlas-missoes-1", visualSorteado: r.visual, viuPCAL: r.viuPCAL,
    conviteSorteadoPCAL: r.viuPCAL ? r.convite : null,
    eventos: Object.fromEntries(eventosMapa.map(nome => {
      let salvo = false;
      try { salvo = localStorage.getItem(base + ":piloto-mapa:evento:" + nome) === "1"; } catch { /* Consulta em memória. */ }
      return [nome, salvo || r.eventos[nome] === true || mapaPilotoMemoria.get(base)?.eventos[nome] === true];
    })) };
}
function mapaPilotoLimpar(base) {
  mapaPilotoMemoria.delete(base);
  localStorage.removeItem(base + ":piloto-mapa");
  for (const nome of eventosMapa) localStorage.removeItem(base + ":piloto-mapa:evento:" + nome);
}
