/* alvo-engine.js — plano de estudo dirigido a UM concurso-alvo.

   Decisões aprovadas pelo usuário em 05/12/2026 (app/.claude/PLANO-CONCURSO-ALVO.md):
   o plano mira o edital escolhido (formato da banca, pesos, nota mínima,
   discursiva, data) e reforça sozinho a disciplina que está abaixo do nível
   de aprovação DAQUELE edital. As estatísticas de questão continuam sendo
   as do banco; o que muda aqui é a régua.

   Só funções puras sobre APP_STATE e EDITAIS. Carrega depois de engine.js.

   ------------------------------------------------------------------------
   A RÉGUA DEPENDE DO FORMATO DA PROVA.

   Múltipla escolha de k alternativas, sem desconto (PC-PE: A–E). Com uma
   fração d do conteúdo dominada e chute no resto, o acerto esperado é
       a = d + c·(1 − d),   c = 1/k (0,2 na A–E).
   O piso da PC-PE (30/60 = 50%) pede d = 37,5%; a meta competitiva
   ESTIMADA (44/60 = 73,3%) pede d = 67%.

   Certo/Errado com desconto (CEBRASPE clássica): c = 0,5, e quem responde
   tudo tem acerto bruto a = (1 + L)/2, sendo L o líquido por item.

   CONVERSÃO C/E → ME (HIPÓTESE, sem medição). O banco é quase todo C/E.
   Pela mesma conta, o domínio que um acerto C/E revela é d = 2a − 1, e esse
   domínio numa prova A–E daria a_me = c + (1 − c)·d. Exemplo: 75% em C/E
   ≈ 60% em A–E; para 73% em A–E são precisos uns 83% em C/E. A conta ignora
   a eliminação parcial de alternativas (que puxa para cima) e o fato de uma
   questão A–E conter cinco juízos (que puxa para baixo). Por isso o número
   convertido só aparece como faixa rotulada, nunca como projeção oficial.

   O QUE CONTA COMO NÍVEL. Primeira tentativa de cada questão, janela
   recente, sem respostas de menos de 3 s (clique, não leitura). Repetição
   e revisão espaçada não entram: medem retenção, não o nível de quem
   encontra a questão pela primeira vez, que é o que a prova faz. Em prova
   sem desconto o branco vale zero: numa questão A–E conta como erro; numa
   C/E vale meio ponto, porque a conversão já supõe chute no que o aluno não
   sabe (ver primeiraTentativaValida). Medida A–E só com questão da banca.

   AMOSTRA. Com 4 respostas, o intervalo de 95% para 2/4 vai de 15% a 85%:
   reforçar com base nisso é reagir a ruído. Abaixo de 20 respostas em 3
   assuntos, a disciplina fica "aferindo" e o plano manda questões novas.
   ------------------------------------------------------------------------ */

const ALVO_JANELA_N = 40;            /* primeiras tentativas mais recentes */
const ALVO_JANELA_DIAS = 45;         /* ...ou todas dos últimos 45 dias, o que for maior */
const ALVO_JANELA_MAX = 80;          /* ...limitado a 80, para não diluir a melhora recente */
const ALVO_AMOSTRA_MIN = 20;
const ALVO_ASSUNTOS_MIN = 3;
const ALVO_TEMPO_MIN_MS = 3000;
const ALVO_CONFIANCA_REFORCO = 0.8;  /* P(taxa < meta) para ligar o reforço */
const ALVO_DEFICIT_MIN = 0.5;        /* em questões de prova */
const ALVO_BLOCO_SAIDA = 20;
const ALVO_TETO_DISC = 0.35;         /* fatia máxima da cota por disciplina em reforço (e ≤ 2,5 × o peso dela na prova) */
const ALVO_TETO_REFORCO = 0.60;      /* fatia máxima somando todos os reforços */

const ALVO_STATUS = {
  semQuestoes: { nome: "Sem questões no app", desc: "Estude por material e lei seca: o banco ainda não tem questões desta disciplina." },
  naoIniciada: { nome: "Não iniciada", desc: "Nenhuma questão respondida." },
  aferindo:    { nome: "Aferindo", desc: "Poucas respostas para medir. Faça questões novas, de assuntos variados." },
  reforco:     { nome: "Reforço", desc: "Abaixo da sua meta para este edital, com amostra suficiente para afirmar." },
  perto:       { nome: "Perto da meta", desc: "Abaixo da meta, mas sem evidência firme. Continue cobrindo." },
  noNivel:     { nome: "No nível", desc: "Na sua meta para este edital ou acima." },
};

function formatoDaProva(ed) {
  return (ed && (ed.formatoProva || ed.formato)) || "CE";
}
function chuteDoFormato(ed) {
  return formatoDaProva(ed) === "ME" ? 1 / (ed.alternativas || 5) : 0.5;
}
function rotuloDisciplina(ed, disc) {
  return (ed && ed.rotulos && ed.rotulos[disc]) || disc;
}

/* Acerto C/E → acerto esperado numa prova de chute c. HIPÓTESE (ver topo). */
function converterCEparaME(aCE, c = 0.2) {
  if (aCE === null || aCE === undefined) return null;
  const dominio = Math.max(0, 2 * aCE - 1);
  return c + (1 - c) * dominio;
}
/* Inversa: que acerto C/E corresponde a um acerto a numa prova de chute c. */
function acertoCEequivalente(aME, c = 0.2) {
  const dominio = Math.max(0, (aME - c) / (1 - c));
  return (1 + dominio) / 2;
}

/* PREFERÊNCIAS DO ALVO, por usuário e por edital, neste aparelho.

   A config do aluno logado é refeita a partir de `profiles` a cada carga, e
   `profiles` ainda não tem onde guardar a meta de acertos (a coluna
   `profiles.alvo` foi aprovada, mas a migração não foi aplicada). Até lá a
   meta fica no localStorage, no mesmo padrão da reta final: sobrevive ao
   F5, não acompanha o aluno em outro aparelho. Por edital, para que trocar
   de alvo não leve a meta de um concurso para outro. */
function chaveAlvo(editalId) {
  return STORAGE_KEY + ":alvo:" + (CURRENT_USER && CURRENT_USER.id ? CURRENT_USER.id : "local") + ":" + editalId;
}
function lerPrefsAlvo(editalId) {
  try {
    const v = JSON.parse(localStorage.getItem(chaveAlvo(editalId)) || "null");
    return v && typeof v === "object" && !Array.isArray(v) ? v : {};
  } catch (e) { return {}; }
}
function gravarPrefsAlvo(editalId, prefs) {
  try { localStorage.setItem(chaveAlvo(editalId), JSON.stringify(prefs)); }
  catch (e) { console.error("Não foi possível gravar as preferências do alvo:", e); }
}

/* Edital com tabela por cargo (PC-PE) exige que o aluno ESCOLHA o cargo:
   o padrão do app é "Escrivão", e montar o plano em cima dele sem perguntar
   daria a quem é Agente uma prova com Arquivologia e sem Contabilidade. */
function cargoPendenteDoAlvo(ed) {
  return !!(ed && ed.cargosDetalhe && !lerPrefsAlvo(ed.id).cargo);
}
function confirmarCargoDoAlvo(editalId, cargo) {
  gravarPrefsAlvo(editalId, { ...lerPrefsAlvo(editalId), cargo });
}

/* Régua do edital: piso legal e meta de estudo, em acertos e em taxa. */
function metaDoAlvo(ed) {
  if (!ed || !ed.corte || !ed.corte.total) return null;
  const formato = formatoDaProva(ed);
  const c = chuteDoFormato(ed);
  const total = ed.corte.total;
  const n = total.itens;
  const piso = total.acertos;
  const prefs = lerPrefsAlvo(ed.id);
  const escolhida = prefs.metaAcertos === null || prefs.metaAcertos === undefined ? NaN : Number(prefs.metaAcertos);
  let meta, rotulo, fonte;
  if (Number.isFinite(escolhida) && escolhida >= piso && escolhida <= n) {
    meta = escolhida; rotulo = "SUA META"; fonte = "Definida por você.";
  } else if (ed.metaCompetitiva) {
    meta = ed.metaCompetitiva.acertos; rotulo = ed.metaCompetitiva.rotulo; fonte = ed.metaCompetitiva.fonte;
  } else {
    meta = piso; rotulo = "PISO"; fonte = "Nota mínima do edital.";
  }
  const rMeta = meta / n;
  return {
    formato, chute: c, itens: n, piso, meta, rotulo, fonte,
    rPiso: piso / n, rMeta,
    dominioMeta: Math.max(0, (rMeta - c) / (1 - c)),
    dominioPiso: Math.max(0, (piso / n - c) / (1 - c)),
    descontoPorErro: ed.descontoPorErro !== false && formato === "CE",
    discursiva: ed.discursiva || null,
    aprovadosObjetiva: ed.aprovadosObjetiva || null,
  };
}

/* ---------- Beta(1 + acertos, 1 + erros): P(taxa < x) ----------
   Integração numérica da densidade em escala log. Com n até alguns
   milhares e 400 passos, o erro fica bem abaixo do que importa para
   decidir "reforçar ou não". */
function lnGamma(z) {
  const g = 7, coef = [0.99999999999980993, 676.5203681218851, -1259.1392167224028,
    771.32342877765313, -176.61502916214059, 12.507343278686905,
    -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - lnGamma(1 - z);
  z -= 1;
  let x = coef[0];
  for (let i = 1; i < g + 2; i++) x += coef[i] / (z + i);
  const t = z + g + 0.5;
  return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
}
function betaCdf(x, a, b) {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const lnB = lnGamma(a) + lnGamma(b) - lnGamma(a + b);
  /* Nas pontas, o limite: com a = 1 (ou b = 1) a densidade não zera. */
  const dens = t => {
    if (t <= 0) return a === 1 ? Math.exp(-lnB) : (a < 1 ? 0 : 0);
    if (t >= 1) return b === 1 ? Math.exp(-lnB) : 0;
    return Math.exp((a - 1) * Math.log(t) + (b - 1) * Math.log(1 - t) - lnB);
  };
  const passos = 400;
  const simpson = (lo, hi) => {
    const h = (hi - lo) / passos;
    let s = dens(lo) + dens(hi);
    for (let i = 1; i < passos; i++) s += dens(lo + i * h) * (i % 2 ? 4 : 2);
    return s * h / 3;
  };
  /* Integra a cauda menor para não perder precisão perto de 1. */
  const media = a / (a + b);
  return x <= media ? simpson(0, x) : 1 - simpson(x, 1);
}

/* Primeira tentativa de uma questão, já convertida em pontos para medir
   nível: 1 certa, 0 errada. Devolve null quando não serve como medida.

   BRANCO. Numa questão A–E de prova sem desconto, branco é zero: conta
   como erro. Numa questão C/E, porém, o branco é o que o aluno foi ensinado
   a fazer na CEBRASPE clássica ("não sei, não arrisco"), e a conversão para
   A–E já supõe chute no que ele não sabe. Contar esse branco como erro e
   ainda converter cobraria o branco duas vezes (60 certas, 10 erradas e 30
   em branco em 100 viram 36% em A–E, quando o domínio revelado, (A − E)/N =
   0,5, dá 60%). Por isso o branco C/E vale meio ponto: o mesmo que o chute
   que ele deixou de dar, e o que mantém d = (A − E)/N. Em prova C/E com
   desconto o branco continua fora, como sempre foi. */
function primeiraTentativaValida(q, semDesconto) {
  const hist = APP_STATE.respostas[q.id];
  if (!hist || !hist.length) return null;
  const primeira = hist.reduce((a, b) => (b.data || 0) < (a.data || 0) ? b : a);
  if (primeira.tempoMs && primeira.tempoMs < ALVO_TEMPO_MIN_MS) return null;
  const branco = primeira.branco || respostaEmBranco(q, primeira.resposta);
  const ehCE = formatoDaQuestao(q) === "CE";
  let pontos;
  if (!branco) pontos = primeira.correta ? 1 : 0;
  else if (!semDesconto) return null;
  else pontos = ehCE ? 0.5 : 0;
  return { pontos, branco, data: primeira.data || 0, assunto: q.assunto?.trim() || "" };
}

/* Medida em múltipla escolha só vale se a questão for da banca da prova.
   ME da FCC, IBFC ou derivada de C/E por autoria treina, mas não mede o
   formato CEBRASPE. A origem é texto livre; a banca aparece nela. */
function questaoMedeBanca(q, ed) {
  if (!ed.banca) return true;
  const padrao = ed.banca === "CEBRASPE" ? /CEBRASPE|CESPE/i : new RegExp(ed.banca, "i");
  return padrao.test(q.origem || "") && !/^Autoral/i.test(q.origem || "");
}

/* Janela: as ALVO_JANELA_N mais recentes, ou todas dos últimos
   ALVO_JANELA_DIAS dias se forem mais, até ALVO_JANELA_MAX. Quem melhorou
   vê o número reagir, e quem resolve muito não dilui a melhora recente. */
function janelaRecente(lista, agora = Date.now()) {
  const ord = [...lista].sort((a, b) => b.data - a.data);
  const limite = agora - ALVO_JANELA_DIAS * 86400000;
  const doPeriodo = ord.filter(r => r.data >= limite);
  return doPeriodo.length > ALVO_JANELA_N ? doPeriodo.slice(0, ALVO_JANELA_MAX) : ord.slice(0, ALVO_JANELA_N);
}

/* Medida de um formato numa disciplina: taxa, posterior e amostra. */
function medirFormato(lista, assuntosNoBanco) {
  const janela = janelaRecente(lista);
  const n = janela.length;
  const acertos = janela.reduce((s, r) => s + r.pontos, 0);
  const assuntos = new Set(janela.map(r => r.assunto).filter(Boolean)).size;
  const assuntosExigidos = Math.min(ALVO_ASSUNTOS_MIN, Math.max(1, assuntosNoBanco));
  const media = n ? (acertos + 1) / (n + 2) : null;
  return {
    n, acertos, assuntos, janela,
    suficiente: n >= ALVO_AMOSTRA_MIN && assuntos >= assuntosExigidos,
    /* média posterior com prior uniforme: não puxa para a média do aluno */
    media,
    varMedia: n ? media * (1 - media) / (n + 3) : null,
    taxa: n ? acertos / n : null,
    totalHistorico: lista.length,
  };
}

/* Estado de uma disciplina contra a meta, já na escala da medida. */
function avaliarDisciplina(m, alvoNaEscala, converter) {
  const pAbaixo = betaCdf(alvoNaEscala, 1 + m.acertos, 1 + m.n - m.acertos);
  const nivelProva = converter(m.media);
  /* Histerese sem guardar estado: os dois últimos blocos de 20 primeiras
     tentativas na meta tiram do reforço mesmo que a janela longa ainda
     carregue o passado. ceil(20·meta) já dá folga de até 1/20. */
  const exigido = Math.ceil(ALVO_BLOCO_SAIDA * alvoNaEscala - 1e-9);
  const blocos = [m.janela.slice(0, ALVO_BLOCO_SAIDA), m.janela.slice(ALVO_BLOCO_SAIDA, 2 * ALVO_BLOCO_SAIDA)];
  const saiu = blocos.every(b => b.length === ALVO_BLOCO_SAIDA &&
    b.reduce((s, r) => s + r.pontos, 0) >= exigido);
  return { pAbaixo, nivelProva, saiu };
}

/* Diagnóstico por disciplina DO EDITAL (não das questões): disciplina sem
   questão no banco aparece com estado próprio em vez de sumir. */
function diagnosticoDoAlvo(ed = editalDoFoco()) {
  const regua = metaDoAlvo(ed);
  if (!regua) return null;
  const semDesconto = ed.descontoPorErro === false;
  const formatoProva = regua.formato;
  const c = regua.chute;
  const itens = ed.itensPorDisciplina;
  const porDisc = new Map(Object.keys(itens).map(d => [d, { total: 0, assuntos: new Set(), CE: [], ME: [], novas: 0, errosPendentes: 0 }]));
  for (const q of questoesDoEscopo()) {
    const d = porDisc.get(q.disciplina);
    if (!d) continue;
    d.total++;
    if (q.assunto?.trim()) d.assuntos.add(q.assunto.trim());
    const hist = APP_STATE.respostas[q.id];
    if (!hist?.length) { d.novas++; continue; }
    const ultima = hist[hist.length - 1];
    if (!ultima.correta && (!ultima.branco || semDesconto)) d.errosPendentes++;
    const r = primeiraTentativaValida(q, semDesconto);
    if (!r) continue;
    const formato = formatoDaQuestao(q);
    if (formato === "ME" && !questaoMedeBanca(q, ed)) continue;
    d[formato].push(r);
  }

  const ceMeta = acertoCEequivalente(regua.rMeta, c);
  const disciplinas = [];
  for (const [disc, d] of porDisc) {
    const nItens = itens[disc];
    const base = { disciplina: disc, rotulo: rotuloDisciplina(ed, disc), itens: nItens,
      total: d.total, novas: d.novas, errosPendentes: d.errosPendentes };
    if (!d.total) {
      disciplinas.push({ ...base, statusId: "semQuestoes", fonte: null, nivel: null,
        varNivel: c * (1 - c) / 2, deficit: nItens * (regua.rMeta - c) });
      continue;
    }
    const me = medirFormato(d.ME, d.assuntos.size);
    const ce = medirFormato(d.CE, d.assuntos.size);
    /* Fonte do nível: o formato da prova quando há amostra; senão o outro,
       convertido e rotulado. Numa prova C/E, a ME não entra. */
    let fonte = null, medida = null, aval = null, varNivel = c * (1 - c) / 2;
    if (formatoProva === "ME") {
      if (me.suficiente) {
        fonte = "ME"; medida = me; varNivel = me.varMedia;
        aval = avaliarDisciplina(me, regua.rMeta, x => x);
      } else if (ce.suficiente) {
        fonte = "CE-convertido"; medida = ce;
        /* a conversão multiplica a escala por 2(1 − c): a variância, pelo quadrado */
        varNivel = Math.pow(2 * (1 - c), 2) * ce.varMedia;
        aval = avaliarDisciplina(ce, ceMeta, x => converterCEparaME(x, c));
      }
    } else if (ce.suficiente) {
      fonte = "CE"; medida = ce; varNivel = ce.varMedia;
      aval = avaliarDisciplina(ce, regua.rMeta, x => x);
    }
    const nivel = aval ? aval.nivelProva : null;
    const deficit = nItens * (regua.rMeta - (nivel ?? c));
    /* Enquanto a conversão C/E→ME não for calibrada com prova real, o
       reforço por fonte convertida exige também a taxa C/E 5 pp abaixo do
       equivalente da meta: sem isso, quase toda disciplina entraria em
       reforço ao mesmo tempo, empurrada por uma hipótese. */
    const folgaHipotese = fonte !== "CE-convertido" || ce.taxa < ceMeta - 0.05;
    let statusId;
    /* Respondeu algo, mesmo que nada sirva de medida (clique rápido), é "aferindo". */
    if (!aval) statusId = d.novas < d.total ? "aferindo" : "naoIniciada";
    else if (aval.pAbaixo >= ALVO_CONFIANCA_REFORCO && deficit >= ALVO_DEFICIT_MIN && !aval.saiu && folgaHipotese) statusId = "reforco";
    else if (nivel < regua.rMeta) statusId = "perto";
    else statusId = "noNivel";
    disciplinas.push({ ...base, statusId, fonte, nivel, varNivel, deficit,
      pAbaixo: aval ? aval.pAbaixo : null,
      amostra: medida ? medida.n : Math.max(me.n, ce.n),
      me: { n: me.n, taxa: me.taxa }, ce: { n: ce.n, taxa: ce.taxa },
      faixaCE: ce.n ? converterCEparaME(ce.media, c) : null });
  }
  disciplinas.sort((a, b) => b.deficit - a.deficit);
  return { edital: ed.id, cargo: ed.cargoAplicado || null, versaoEdital: ed.versaoEdital || null,
    regua, disciplinas, projecao: projecaoDoAlvo(ed, regua, disciplinas) };
}

/* Projeção da nota objetiva no formato da prova, com intervalo.
   Mesmo modelo de projecaoCorte: variância do sorteio da prova mais a da
   incerteza sobre a taxa (varNivel, que na fonte convertida já carrega o
   fator da conversão e, sem medida, é a de um chute pouco conhecido).
   `rotulo` diz de onde vieram os números: só "ME" é medida direta. */
function projecaoDoAlvo(ed, regua, disciplinas) {
  let esperado = 0, variancia = 0;
  const fontes = new Set();
  for (const d of disciplinas) {
    const p = d.nivel ?? regua.chute;
    esperado += d.itens * p;
    variancia += d.itens * p * (1 - p) + d.itens * d.itens * (d.varNivel || 0);
    fontes.add(d.fonte || "chute");
  }
  const desvio = Math.sqrt(Math.max(variancia, 0));
  /* correção de continuidade: "pelo menos 30 acertos" é X > 29,5 */
  const chance = alvo => desvio > 0 ? 1 - normalAcumulada((alvo - 0.5 - esperado) / desvio) : (esperado >= alvo ? 1 : 0);
  const medidas = disciplinas.filter(d => d.fonte).length;
  const rotulo = fontes.has("CE-convertido") ? "HIPÓTESE (C/E convertido)"
    : (fontes.size === 1 && fontes.has("ME")) ? "MEDIDA (múltipla escolha)"
    : regua.formato === "CE" ? "MEDIDA (C/E)" : "PARCIAL";
  return {
    esperado, desvio,
    intervalo: { min: Math.max(0, esperado - 1.96 * desvio), max: Math.min(regua.itens, esperado + 1.96 * desvio) },
    chancePiso: chance(regua.piso), chanceMeta: chance(regua.meta),
    disciplinasMedidas: medidas, disciplinasTotal: disciplinas.length, rotulo,
    /* Com metade do edital sem medida, o número é mais chute que aluno:
       a tela esconde chance e faixa até lá. */
    confiavel: medidas >= Math.ceil(disciplinas.length / 2),
  };
}

/* Repartição da cota diária no modo alvo. Devolve { disciplina: questões }
   somando EXATAMENTE `meta`.

   Peso de cada disciplina = max(déficit, 0,25 × itens na prova): o déficit
   manda, mas nenhuma disciplina fica sem manutenção proporcional ao que
   vale — senão Português (12 de 60) "perto da meta" recebia menos que
   Constitucional (3 de 60) ainda não iniciada.

   As em reforço dividem até 60% da cota, cada uma com teto de
   min(35%, 2,5 × sua fração da prova): 35% da cota em Constitucional seria
   sete vezes o peso dela. O resto vai para cobertura. Arredondamento pelo
   maior resto, sem piso de 1 que estoure os tetos. */
function repartirCotaDoAlvo(disciplinas, meta) {
  const totalItens = disciplinas.reduce((s, d) => s + (d.itens || 0), 0) || 1;
  const elegiveis = disciplinas.filter(d => d.statusId !== "semQuestoes" &&
    (d.novas + d.errosPendentes) > 0);
  if (!elegiveis.length || meta <= 0) return {};
  const peso = d => Math.max(d.deficit || 0, 0.25 * (d.itens || 0), 0.01);
  const teto = d => meta * Math.min(ALVO_TETO_DISC, 2.5 * (d.itens || 0) / totalItens);
  const reforco = elegiveis.filter(d => d.statusId === "reforco");
  const cobertura = elegiveis.filter(d => d.statusId !== "reforco");
  const bruto = new Map();

  if (!cobertura.length) {
    const s = reforco.reduce((a, d) => a + peso(d), 0);
    for (const d of reforco) bruto.set(d.disciplina, meta * peso(d) / s);
  } else {
    const sR = reforco.reduce((a, d) => a + peso(d), 0) || 1;
    let usado = 0;
    for (const d of reforco) {
      const q = Math.min(meta * ALVO_TETO_REFORCO * peso(d) / sR, teto(d));
      bruto.set(d.disciplina, q);
      usado += q;
    }
    const sC = cobertura.reduce((a, d) => a + peso(d), 0);
    for (const d of cobertura) bruto.set(d.disciplina, (meta - usado) * peso(d) / sC);
  }

  /* maior resto: inteiros que somam `meta` */
  const cota = {};
  let soma = 0;
  const restos = [];
  for (const [disc, q] of bruto) {
    cota[disc] = Math.floor(q);
    soma += cota[disc];
    restos.push([disc, q - Math.floor(q)]);
  }
  restos.sort((a, b) => b[1] - a[1]);
  for (let i = 0; soma < meta && i < restos.length; i++, soma++) cota[restos[i][0]]++;
  for (const k of Object.keys(cota)) if (!cota[k]) delete cota[k];
  return cota;
}
