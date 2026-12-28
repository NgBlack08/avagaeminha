/*
 * harness.js — carrega a aplicação num contexto isolado para os testes.
 *
 * O app é feito de scripts clássicos que conversam por variáveis globais
 * (sem módulos, sem bundler — por escolha, ver README). Isso costuma ser
 * tratado como "não testável", mas não é: basta montar um `global` de
 * mentira e avaliar os arquivos dentro dele, exatamente como
 * scripts/fontes.js já faz para validar o banco de questões.
 *
 * Cada chamada de criarApp() devolve um contexto NOVO — estado, storage e
 * fila zerados. Testes que compartilham estado escondem justamente o tipo
 * de defeito que esta suíte existe para pegar.
 *
 * Os relógios são falsos de propósito: `agendarFlush` marca timers, e um
 * teste que dependesse de espera real seria lento e intermitente. Aqui o
 * teste decide quando o tempo passa, chamando `timers.rodar()`.
 */

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const RAIZ = path.resolve(__dirname, "..", "..");

/* Ordem obrigatória: dados-base declara QUESTOES/EDITAIS, plano-gratis
   declara FREE_QUESTION_IDS, e engine.js consome os dois no topo. */
const ARQUIVOS = [
  "js/gerado/dados-base.js",
  "js/plano-gratis.js",
  "js/vendor/ts-fsrs-5.2.3.js",
  "js/elo-engine.js",
  "js/engine.js",
  "js/estudo.js",
  "js/medidas.js",
  "js/alvo-engine.js",
  "js/alertas-engine.js",
  "js/jornada-engine.js",
];

/* Lidos uma vez só: são ~2 MB de fonte e cada teste monta um contexto. */
const FONTES = ARQUIVOS.map(rel => ({
  nome: rel,
  codigo: fs.readFileSync(path.join(RAIZ, rel), "utf8"),
}));

function criarLocalStorage(inicial = {}) {
  const mapa = new Map(Object.entries(inicial));
  return {
    getItem: k => (mapa.has(String(k)) ? mapa.get(String(k)) : null),
    setItem: (k, v) => { mapa.set(String(k), String(v)); },
    removeItem: k => { mapa.delete(String(k)); },
    clear: () => mapa.clear(),
    get length() { return mapa.size; },
    chaves: () => [...mapa.keys()],
  };
}

/* Relógio controlado pelo teste. `rodar()` dispara uma rodada dos timers
   pendentes; timers agendados por essa rodada ficam para a próxima, o que
   evita laço infinito quando o retry se reagenda sozinho.

   `automatico: true` troca isso por timers reais com espera zero. É o que
   serve a código que ESPERA por um setTimeout dentro de um await — a
   carga do estado espera entre as tentativas, e com relógio manual esse
   await nunca resolveria e o teste travaria. Quem precisa inspecionar o
   agendamento (a fila e seu backoff) continua no modo manual. */
function criarTimers({ automatico = false } = {}) {
  let seq = 1;
  const pendentes = new Map();
  const real = setTimeout;
  return {
    setTimeout(fn, ms) {
      if (automatico) return real(fn, 0);
      const id = seq++;
      pendentes.set(id, { fn, ms });
      return id;
    },
    clearTimeout(id) {
      if (automatico) return clearTimeout(id);
      pendentes.delete(id);
    },
    get quantidade() { return pendentes.size; },
    esperas() { return [...pendentes.values()].map(t => t.ms); },
    async rodar() {
      const rodada = [...pendentes.values()];
      pendentes.clear();
      for (const t of rodada) await t.fn();
    },
  };
}

/* Dublê do cliente Supabase. `controle.modo` decide o que a próxima
   escrita faz: passar, cair a rede, ou devolver erro do Postgres. */
function criarSupaFake() {
  const chamadas = [];
  const controle = { modo: "ok", erro: null };

  /* Leitura: `linhas` define o que cada tabela devolve, e `falhar` quais
     delas erram. Existe separado da escrita porque a carga do estado
     precisa poder falhar TABELA A TABELA — é justamente a falha parcial
     (perfil erra, resto vem) que rebaixava um assinante em silêncio. */
  const leitura = {
    linhas: { profiles: null, respostas: [], srs: [], sessoes: [], assinaturas: null, feedback_questao: [] },
    falhar: new Set(),
    erro: { message: "Failed to fetch", code: "" },
    /* Teto de linhas por requisição, como o `max-rows` do PostgREST (mil,
       no padrão do Supabase). É o que torna o corte silencioso
       reproduzível: sem ele o mock devolveria a lista inteira e um
       defeito de paginação passaria despercebido na suíte, que foi
       exatamente o que aconteceu até a versão 7.164. */
    maxRows: 1000,
  };

  async function resultado() {
    if (controle.modo === "rede") throw new TypeError("Failed to fetch");
    if (controle.modo === "erro") return { error: controle.erro, data: null };
    return { error: null, data: null };
  }

  /* Encadeamento preguiçoso: select().eq().order().maybeSingle() e
     qualquer prefixo disso resolvem para o mesmo resultado, porque o
     objeto é thenable. Evita reimplementar o construtor de query. */
  function consulta(nome) {
    /* `faixa` guarda o último .range() pedido. Fora dele, a consulta
       devolve tudo — e é assim que o servidor de verdade se comporta
       também, até bater no `max-rows`. */
    let faixa = null;
    const resolver = () => {
      if (leitura.falhar.has(nome)) return { data: null, error: leitura.erro };
      const dados = leitura.linhas[nome] ?? null;
      if (!Array.isArray(dados)) return { data: dados, error: null };
      /* PostgREST corta em `max-rows` mesmo sem range pedido. É esse corte
         mudo — `error` nulo e `data` incompleto — que congelava o
         Dashboard de quem passava de mil respostas. */
      const de = faixa ? faixa.de : 0;
      const ate = faixa ? faixa.ate : dados.length - 1;
      const limite = Math.min(ate, de + leitura.maxRows - 1);
      return { data: dados.slice(de, limite + 1), error: null };
    };
    const encadeavel = {
      eq: () => encadeavel,
      order: () => encadeavel,
      range: (de, ate) => { faixa = { de, ate }; return encadeavel; },
      maybeSingle: async () => resolver(),
      single: async () => resolver(),
      then: (aceita, rejeita) => Promise.resolve(resolver()).then(aceita, rejeita),
    };
    return encadeavel;
  }

  function tabela(nome) {
    return {
      select: () => { chamadas.push({ tabela: nome, op: "select" }); return consulta(nome); },
      upsert: async (linha, opts) => { chamadas.push({ tabela: nome, op: "upsert", linha, opts }); return resultado(); },
      insert: async (linha) => { chamadas.push({ tabela: nome, op: "insert", linha }); return resultado(); },
      delete: () => ({ eq: async () => { chamadas.push({ tabela: nome, op: "delete" }); return resultado(); } }),
      update: () => ({ eq: async () => { chamadas.push({ tabela: nome, op: "update" }); return resultado(); } }),
    };
  }

  return {
    cliente: { from: tabela, rpc: async (nome, args) => ({ error: null, data: nome === "sincronizar_estudo" ? args.dados : null }) },
    chamadas,
    controle,
    leitura,
    escritas(tabelaNome) { return chamadas.filter(c => c.tabela === tabelaNome); },
    limpar() { chamadas.length = 0; },
  };
}

/*
 * Monta um app zerado.
 *   online   — valor de navigator.onLine
 *   storage  — conteúdo inicial do localStorage (para simular estado salvo)
 */
function criarApp({ online = true, storage = {}, relogioAutomatico = false } = {}) {
  const localStorage = criarLocalStorage(storage);
  const timers = criarTimers({ automatico: relogioAutomatico });
  const supa = criarSupaFake();
  const eventos = [];

  const janela = {
    dispatchEvent(ev) { eventos.push({ tipo: ev.type, detail: ev.detail }); return true; },
    addEventListener() {},
    removeEventListener() {},
  };

  const contexto = {
    console,
    localStorage,
    navigator: { onLine: online },
    window: janela,
    document: {
      head: { appendChild() {} },
      createElement: () => ({ set src(_) {}, addEventListener() {} }),
    },
    supa: supa.cliente,
    setTimeout: timers.setTimeout,
    clearTimeout: timers.clearTimeout,
    CustomEvent: class CustomEvent {
      constructor(tipo, opts = {}) { this.type = tipo; this.detail = opts.detail; }
    },
    /* Sem crypto de propósito no padrão: força novoId() a exercitar o
       caminho de fallback, que é o que roda em contexto não seguro. */
  };
  contexto.globalThis = contexto;
  vm.createContext(contexto);

  for (const f of FONTES) {
    vm.runInContext(f.codigo, contexto, { filename: f.nome });
  }

  /* `const`/`let` no topo de um script vão para o escopo léxico do realm,
     não viram propriedade do objeto de contexto — por isso `contexto.QUESTOES`
     é undefined e o acesso precisa ser por avaliação. (É o mesmo motivo do
     truque de `__EXPORTS` em scripts/fontes.js.) */
  const avaliar = codigo => vm.runInContext(codigo, contexto);

  return {
    ctx: contexto,
    localStorage,
    timers,
    supa,
    eventos,
    rodar: avaliar,
    get(nome) { return avaliar(nome); },
    chamar(nome, ...args) {
      contexto.__args = args;
      return avaliar(`${nome}(...__args)`);
    },
    /* Traz o valor para o realm do teste. Objetos vindos da VM têm outro
       Object.prototype, e deepStrictEqual reprova por isso — comparar o
       equivalente serializado evita falso negativo. */
    json(expressao) {
      const s = avaliar(`JSON.stringify(${expressao})`);
      return s === undefined ? undefined : JSON.parse(s);
    },
    logar(userId = "user-1") {
      avaliar(`MODO = "cloud"; CURRENT_USER = { id: ${JSON.stringify(userId)} };`);
    },
  };
}

module.exports = { criarApp, criarLocalStorage, criarTimers, criarSupaFake, RAIZ };
