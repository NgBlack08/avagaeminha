/*
 * fontes.js — leitura dos arquivos-fonte do banco de questões.
 *
 * Módulo comum a dividir-dados.js e validar.js: ambos precisam exatamente
 * do mesmo carregamento, e duplicá-lo garantiria divergência com o tempo.
 */

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const RAIZ = path.resolve(__dirname, "..");
const DIR_JS = path.join(RAIZ, "js");
const ARQ_MANIFESTO = path.join(__dirname, "lotes.json");
const ARQ_ASSUNTOS = path.join(__dirname, "assuntos.json");

/* Globais que o código da aplicação lê. Os demais identificadores dos
   arquivos-fonte (QUESTOES_PCAL_LOTE*, TXT_BLOCO*, TA_*) são temporários
   que já foram despejados dentro de QUESTOES — reemiti-los duplicaria o
   banco inteiro. */
const GLOBAIS_PUBLICAS = [
  "CONCURSOS",
  "CARGOS",
  "DNA_BANCA",
  "LIMIARES_ATENCAO",
  "PALAVRAS_PERIGOSAS",
  "QUESTOES",
  "FREQUENCIA_TEMAS",
  "PREDICOES",
  "ESTRATEGIA_CATEGORIAS",
  "ESTRATEGIAS",
  "REGRA_CORRECAO",
  "FORA_EDITAL_PCAL2026",
  "EDITAL_PCAL2026",
  "EDITAIS",
  "INTELIGENCIA",
  "DISCIPLINAS_JURIDICAS",
  /* Eixo de ponto de ruptura e guarda-corpo contra heurística não
     validada — js/data-ruptura.js. */
  "PONTOS_RUPTURA",
  "RUPTURA_POR_PEGADINHA",
  "CHECKLIST_RESOLUCAO",
  "HEURISTICAS_REJEITADAS",
  "REGRA_DE_OURO",
  "VIGENCIA_STATUS",
  "DATA_CORTE_PCAL2026",
  /* Contagem item a item do caderno oficial da PC/AL 2021 — a fonte que
     substituiu os `freq`/`score` escritos à mão. js/data-incidencia-real.js. */
  "INCIDENCIA_PCAL2021",
  /* Contagem manual de cinco cadernos de PC (476 itens) — a base da
     revisão de pesos de 2026. Ficou fora desta lista quando foi criada,
     e por isso viajava no bundle sem validador nenhum enxergando: um
     número trocado ali não quebrava nada. js/data-incidencia-pc-manual.js. */
  "INCIDENCIA_PC_MANUAL",
  "COMPARACAO_2021_2026",
  "CONCURSO_POR_SIGLA",
  /* Roteiro dia a dia da reta final da trilha SESAU-AL, desenhado na tela
     de Plano de Estudo. js/data-sesaual-plano-reta-final.js. */
  "PLANO_RETA_FINAL_SESAU",
  /* Idem para a PC-AL (prova 06/12/2026). js/data-pcal-plano-reta-final.js. */
  "PLANO_RETA_FINAL_PCAL",
];

/* Nasce aqui, não nos lotes: ver unificarAssuntos(). */
const GLOBAIS_DERIVADAS = ["ASSUNTOS_UNIFICADOS"];

/* A ordem de carga só tem uma restrição real: data.js precisa vir primeiro,
   porque é ele que declara QUESTOES/PREDICOES; todos os outros apenas dão
   push. Não há dependência entre lotes (verificado: nenhum arquivo
   referencia identificador declarado em outro), então lotes novos podem
   entrar no fim — este módulo os registra sozinho. */
function sincronizarManifesto({ gravar = true, log = () => {} } = {}) {
  const salvo = JSON.parse(fs.readFileSync(ARQ_MANIFESTO, "utf8"));

  const noDisco = fs.readdirSync(DIR_JS).filter(f => /^data.*\.js$/.test(f));
  const conhecidos = salvo.arquivos.filter(f => noDisco.includes(f));
  const novos = noDisco.filter(f => !salvo.arquivos.includes(f)).sort();
  const sumiram = salvo.arquivos.filter(f => !noDisco.includes(f));

  if (sumiram.length) log(`  aviso: removidos do manifesto (não existem mais em js/): ${sumiram.join(", ")}`);
  if (novos.length) log(`  registrados automaticamente: ${novos.join(", ")}`);

  const arquivos = [
    ...conhecidos.filter(f => f === "data.js"),
    ...conhecidos.filter(f => f !== "data.js"),
    ...novos,
  ];

  if (arquivos[0] !== "data.js") {
    throw new Error("js/data.js não encontrado — é ele que declara QUESTOES.");
  }

  if (gravar && (novos.length || sumiram.length)) {
    fs.writeFileSync(ARQ_MANIFESTO, JSON.stringify({ ...salvo, arquivos }, null, 2) + "\n");
  }

  return arquivos;
}

/* Avalia os fontes e devolve as globais públicas.
   Concatenados num único script porque as globais são declaradas com
   `const`, que não vira propriedade do contexto do vm — só continua
   visível dentro do mesmo escopo de script. */
function carregarDados(manifesto) {
  const fonte =
    manifesto.map(f => fs.readFileSync(path.join(DIR_JS, f), "utf8")).join("\n;\n") +
    `\n;globalThis.__EXPORTS = { ${GLOBAIS_PUBLICAS.join(", ")} };`;

  const ctx = { console, globalThis: {} };
  vm.createContext(ctx);
  vm.runInContext(fonte, ctx, { filename: "fontes-concatenados.js" });

  const dados = ctx.globalThis.__EXPORTS;
  for (const nome of GLOBAIS_PUBLICAS) {
    if (dados[nome] === undefined) throw new Error(`Global ausente nos fontes: ${nome}`);
  }
  dados.ASSUNTOS_UNIFICADOS = unificarAssuntos(dados);
  return dados;
}

/* UNIFICAÇÃO DE ASSUNTOS (26/12/2026). Cada lote batizava o assunto do seu
   jeito ("Crase", "Português — Crase", "Crase e regência"), e o aluno via o
   mesmo tema espalhado no filtro, na campanha e no desempenho. A tabela
   scripts/assuntos.json leva todos ao nome único na montagem do banco: o
   lote-fonte não muda, e regerar um lote não desfaz a unificação.
   Devolve os nomes antigos de cada disciplina, e a questão renomeada guarda em
   `av` a posição do seu. A campanha e as medalhas usam isso (assuntoAntigo)
   para não perder o que o aluno já conquistou. */
function unificarAssuntos(dados) {
  const { assuntos, questoes } = JSON.parse(fs.readFileSync(ARQ_ASSUNTOS, "utf8"));
  const nome = (d, a) => (assuntos[d] && assuntos[d][a]) || a;
  const origem = {};
  for (const q of dados.QUESTOES) {
    const antigo = q.assunto;
    q.assunto = questoes[q.id] || nome(q.disciplina, antigo);
    if (q.assunto === antigo) continue;
    const nomes = (origem[q.disciplina] ??= []);
    q.av = nomes.indexOf(antigo);
    if (q.av < 0) q.av = nomes.push(antigo) - 1;
  }
  /* Os roteiros de reta final filtram o Banco pelo nome do assunto. */
  for (const plano of [dados.PLANO_RETA_FINAL_PCAL, dados.PLANO_RETA_FINAL_SESAU]) {
    for (const dia of plano.dias || []) for (const b of dia.blocos || []) {
      if (b.assuntos && b.disc) b.assuntos = [...new Set(Array.from(b.assuntos, a => nome(b.disc, a)))];
    }
  }
  return origem;
}

function slug(texto) {
  return String(texto)
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

module.exports = { RAIZ, DIR_JS, GLOBAIS_PUBLICAS, GLOBAIS_DERIVADAS, sincronizarManifesto, carregarDados, slug };
