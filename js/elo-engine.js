/* elo-engine.js — rating Elo do aluno por tema (SPEC-ADAPTATIVO, Fase 3,
   com as correções da revisão crítica de 20/12/2026).

   Só funções puras. Carrega ANTES de engine.js (index.html e
   scripts/testes/harness.js) e não depende de nada global na carga:
   `formatoDaQuestao` (engine.js) só é consultado em tempo de chamada.

   Nada aqui é gravado: o rating é reconstruído de APP_STATE.respostas toda
   vez que é pedido, como as demais métricas derivadas — zero schema novo.

   Modelo. Cada questão tem rating fixo pela dificuldade rotulada (1/2/3; o
   rótulo é do autor, não calibrado). O aluno tem rating em três níveis ao
   mesmo tempo — subassunto, assunto e disciplina — e a consulta usa o mais
   fino que já tenha evidência (ELO_MIN_EVIDENCIA respostas). Motivo: o banco
   tem ~8.900 subassuntos para ~10.500 questões (mediana de 1 questão por
   subassunto); só por subassunto o rating ficaria quase sempre no 1500
   inicial.

   Probabilidade prevista = piso + (1 − piso)·logística, com piso = acerto ao
   acaso do FORMATO: 0,5 em Certo/Errado e 1/k em A–E (k alternativas). O
   desconto da CEBRASPE muda a decisão de responder ou deixar em branco, não
   a chance de acertar no acaso; por isso o piso não depende da confiança
   declarada (antes, declarar "chute" com honestidade custava mais pontos de
   rating que errar com "certeza"). Assim o rating mede o DOMÍNIO — a parte
   do acerto que não é sorte — e fica na mesma escala para C/E e A–E.

   Só a PRIMEIRA tentativa de cada questão conta: refazer o item depois de
   ver o gabarito é reconhecimento, não domínio (mesmo cuidado do FSRS).

   Uso no sorteio (pesoAdaptativo): questão INÉDITA cuja probabilidade
   prevista esteja perto de 85% recebe bônus (Wilson et al., 2019, "The
   Eighty Five Percent Rule for optimal learning" — resultado teórico, aqui
   usado como heurística), com piso para a questão difícil não zerar. */

const ELO_INICIAL = 1500;
const ELO_POR_DIFICULDADE = { 1: 1350, 2: 1500, 3: 1650 };
const ELO_ALVO_PROBABILIDADE = 0.85;
const ELO_BONUS_MAX = 1.2;
/* Igual ao mínimo da regra antiga de dificuldade-alvo (1 − 2·0,4). */
const ELO_BONUS_MIN = 0.2;
const ELO_MIN_EVIDENCIA = 5;

function eloProbabilidade(rAluno, rItem, pisoChute = 0) {
  const base = 1 / (1 + Math.pow(10, (rItem - rAluno) / 400));
  return pisoChute + (1 - pisoChute) * base;
}

/* K alto no começo (o rating precisa sair do 1500 rápido) e estável depois;
   nunca abaixo de 16. */
function eloFatorK(tentativas) {
  return Math.max(16, 40 / (1 + 0.08 * (tentativas || 0)));
}

/* Chaves dos três níveis. Prefixos distintos: sem eles, questão sem
   subassunto teria a mesma chave no nível do subassunto e do assunto. */
function chaveEloSubtopico(q) {
  if (!q) return null;
  return `${q.disciplina}::${q.subassunto || q.assunto || "Geral"}`;
}
function chaveEloAssunto(q) { return q ? `A|${q.disciplina}::${q.assunto || "Geral"}` : null; }
function chaveEloDisciplina(q) { return q ? `D|${q.disciplina}` : null; }

function ratingDoItem(q) {
  return ELO_POR_DIFICULDADE[q?.dificuldade] || ELO_INICIAL;
}

/* Acerto ao acaso do formato. O segundo parâmetro (confiança) foi aceito
   na primeira versão e é ignorado de propósito: ver o cabeçalho. */
function pisoChuteElo(q) {
  const me = typeof formatoDaQuestao === "function" ? formatoDaQuestao(q) === "ME" : q?.tipo === "ME";
  if (!me) return 0.5;
  const k = Array.isArray(q?.alternativas) && q.alternativas.length >= 2 ? q.alternativas.length : 5;
  return 1 / k;
}

/* Atualização de UMA tentativa. O quinto parâmetro (confiança) é ignorado. */
function eloAtualizar(rAluno, n, q, correta) {
  const p = eloProbabilidade(rAluno, ratingDoItem(q), pisoChuteElo(q));
  return rAluno + eloFatorK(n) * ((correta ? 1 : 0) - p);
}

/* Reconstrói os ratings em ordem cronológica, com a primeira tentativa
   respondida (não branca) de cada questão. `questoesPorId` é um Map
   id → questão (QUESTOES_POR_ID no app); quem chama decide o escopo. */
function calcularEloPorSubtopico(respostas, questoesPorId) {
  const eventos = [];
  for (const [qid, hist] of Object.entries(respostas || {})) {
    const q = questoesPorId?.get ? questoesPorId.get(qid) : questoesPorId?.[qid];
    if (!q) continue;
    const primeira = (hist || []).find(h => h && !h.branco);
    if (primeira) eventos.push({ q, h: primeira, data: Number(primeira.data) || 0, qid });
  }
  /* Ordem estável: data, depois o id. */
  eventos.sort((a, b) => a.data - b.data || (a.qid < b.qid ? -1 : a.qid > b.qid ? 1 : 0));
  const mapa = new Map();
  for (const { q, h } of eventos) {
    for (const chave of [chaveEloSubtopico(q), chaveEloAssunto(q), chaveEloDisciplina(q)]) {
      const atual = mapa.get(chave) || { rating: ELO_INICIAL, n: 0 };
      mapa.set(chave, { rating: eloAtualizar(atual.rating, atual.n, q, !!h.correta), n: atual.n + 1 });
    }
  }
  return mapa;
}

/* Rating do aluno no tema da questão: o nível mais fino com evidência
   suficiente; sem nenhum, o que houver (ou undefined). */
function eloDoTema(eloMapa, q) {
  if (!eloMapa?.get || !q) return undefined;
  const niveis = [
    ["subassunto", chaveEloSubtopico(q)],
    ["assunto", chaveEloAssunto(q)],
    ["disciplina", chaveEloDisciplina(q)],
  ];
  let algum;
  for (const [nivel, chave] of niveis) {
    const s = eloMapa.get(chave);
    if (!s) continue;
    if (s.n >= ELO_MIN_EVIDENCIA) return { ...s, nivel };
    algum ??= { ...s, nivel };
  }
  return algum;
}

/* Bônus de "zona de 85%" para uma questão inédita, dado o mapa de ratings. */
function bonusEloQuestao(q, eloMapa) {
  const sub = eloDoTema(eloMapa, q);
  const rSub = sub ? sub.rating : ELO_INICIAL;
  const p = eloProbabilidade(rSub, ratingDoItem(q), pisoChuteElo(q));
  return Math.max(ELO_BONUS_MIN, ELO_BONUS_MAX - Math.abs(p - ELO_ALVO_PROBABILIDADE) * 3);
}

/* Andaime adaptativo (SPEC-ADAPTATIVO, Fase 4.1) — efeito de reversão da
   experiência: o comentário completo ajuda quem está começando e atrapalha
   quem já domina. O nível sai do rating do tema DEPOIS da resposta.

   Limiares recalibrados por simulação depois que o piso de C/E passou a 0,5
   (60 tentativas em itens de dificuldade 1/2/3 alternados, 400 repetições;
   rating médio final: C/E 70% → 1458, 85% → 1577; A–E 55% → ~1470,
   75% → 1603). Ver elo.test.js, "limiares do andaime".
     iniciante      n < 5 ou rating < 1450  (≈ abaixo de 69% em C/E, 54% em A–E)
     intermediario  entre os dois
     avancado       rating ≥ 1580           (≈ 85% em C/E, 74% em A–E) e acerto com certeza
   O comentário inteiro (estratégias abertas) só abre para o iniciante que
   errou, deixou em branco ou chutou; no acerto, vale o layout de sempre. */
const ANDAIME_MIN_TENTATIVAS = 5;
const ANDAIME_RATING_INICIANTE = 1450;
const ANDAIME_RATING_AVANCADO = 1580;

function nivelAndaime(sub, tentativa = {}) {
  if (!sub || sub.n < ANDAIME_MIN_TENTATIVAS || sub.rating < ANDAIME_RATING_INICIANTE) return "iniciante";
  if (sub.rating >= ANDAIME_RATING_AVANCADO && tentativa.correta && !tentativa.branco && tentativa.confianca === 3) return "avancado";
  return "intermediario";
}

function configAndaime(sub, tentativa = {}) {
  const nivel = nivelAndaime(sub, tentativa);
  const precisaApoio = !tentativa.correta || tentativa.branco || tentativa.confianca === 1;
  return { nivel, abrirEstrategias: nivel === "iniciante" && precisaApoio, compacto: nivel === "avancado" };
}
