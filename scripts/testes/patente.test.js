/* Patente cai sem atividade; conquista e XP não (decisão de 12/12/2026). */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { criarApp } = require("./harness.js");

/* `n` acertos inéditos no dia pedido (hora local). */
function acertos(app, dia, n, de = 0) {
  app.rodar(`for (let i = ${de}; i < ${de + n}; i++) {
    const id = QUESTOES[i].id;
    APP_STATE.respostas[id] = [{ qid: id, correta: true, branco: false, data: new Date("${dia}T10:00:00").getTime() + i }];
  }`);
}
const em = (app, dia) => app.json(`patenteAtual(new Date("${dia}T20:00:00").getTime())`);

test("lacuna anterior à regra não rebaixa", () => {
  const app = criarApp();
  acertos(app, "2026-08-01", 100); /* 1000 XP = 1º Sargento */
  const p = em(app, "2026-12-13");
  assert.equal(p.nome, "1º Sargento");
  assert.equal(p.rebaixo, 0);
});

test("cai um posto a cada 7 dias completos e o XP fica", () => {
  const app = criarApp();
  acertos(app, "2026-12-14", 100);
  assert.equal(em(app, "2026-12-21").rebaixo, 0, "6 dias completos parados");
  assert.equal(em(app, "2026-12-21").diasParaCair, 1);
  assert.equal(em(app, "2026-12-22").nome, "2º Sargento");
  assert.equal(em(app, "2026-12-29").nome, "3º Sargento");
  assert.equal(em(app, "2026-12-29").xp, 1000);
  assert.equal(em(app, "2026-12-29").nomePleno, "1º Sargento");
});

test("cada dia de estudo devolve um posto", () => {
  const app = criarApp();
  acertos(app, "2026-12-14", 100);
  acertos(app, "2026-12-29", 1, 100);
  assert.equal(em(app, "2026-12-29").rebaixo, 1);
  acertos(app, "2026-12-30", 1, 101);
  assert.equal(em(app, "2026-12-30").nome, "1º Sargento");
});

test("não passa de Recruta nem acumula dívida além do posto que tinha", () => {
  const app = criarApp();
  acertos(app, "2026-12-14", 10); /* Soldado */
  const p = em(app, "2027-04-01");
  assert.equal(p.nome, "Recruta");
  assert.equal(p.rebaixo, 1);
  assert.equal(p.diasParaCair, null);
  acertos(app, "2027-04-02", 1, 10);
  assert.equal(em(app, "2027-04-02").nome, "Soldado");
});

test("conta vazia é Recruta, sem aviso de queda", () => {
  const p = em(criarApp(), "2027-02-01");
  assert.equal(p.nome, "Recruta");
  assert.equal(p.rebaixo, 0);
  assert.equal(p.diasParaCair, null);
});

const SIM = { data: 1, n: 10, acertos: 10, erros: 0, brancos: 0, liquida: 10, tempoTotal: 60 };
const tem = (app, id) => app.rodar(`calcularConquistas().find(c => c.id === "${id}").desbloqueada`);

test("conquista de simulado sobrevive a apagar os simulados", async () => {
  const app = criarApp();
  app.chamar("registrarSessao", SIM);
  assert.equal(await app.chamar("apagarSimulados"), true);
  assert.equal(app.get("APP_STATE.sessoes.length"), 0);
  assert.equal(tem(app, "batismo-fogo"), true);
  assert.equal(tem(app, "nota-mil"), true);
  assert.equal(tem(app, "rotina-aprovado"), false);
});

test("falha no servidor não apaga nada e devolve false", async () => {
  const app = criarApp();
  app.logar("u1");
  app.chamar("registrarSessao", SIM);
  app.supa.controle.modo = "rede";
  assert.equal(await app.chamar("apagarSimulados"), false);
  assert.equal(app.get("APP_STATE.sessoes.length"), 1);
});

test("conquista pendente na fila soma com a do servidor", () => {
  const app = criarApp({ online: false });
  app.logar("u1");
  app.rodar(`salvarPerfil({ conquistas: { coruja: "2026-12-12" } });
    APP_STATE.config.conquistas = { veterano: "2026-12-01" };`);
  app.chamar("reaplicarPendentes", "u1");
  assert.deepEqual(app.json("APP_STATE.config.conquistas"), { coruja: "2026-12-12", veterano: "2026-12-01" });
});

test("conquista não depende da trilha ativa", () => {
  const app = criarApp();
  acertos(app, "2026-12-14", 60);
  for (const foco of ["PCAL", "PMBA", "SESAUAL"]) {
    app.rodar(`APP_STATE.config.concursoFoco = "${foco}"`);
    assert.equal(tem(app, "recruta-dedicado"), true, foco);
  }
});

/* ---- achados do crítico, 12/12/2026 ---- */

test("estado desatualizado: recusa apagar, sem DELETE", async () => {
  const app = criarApp();
  app.logar("u1");
  app.chamar("registrarSessao", SIM);
  app.rodar("ESTADO_DESATUALIZADO = { desde: 1 }");
  assert.equal(await app.chamar("apagarSimulados"), false);
  assert.equal(app.get("APP_STATE.sessoes.length"), 1);
  assert.equal(app.supa.chamadas.filter(c => c.op === "delete").length, 0);
});

test("a conquista é confirmada no servidor antes do DELETE", async () => {
  const app = criarApp();
  app.logar("u1");
  app.chamar("registrarSessao", SIM);
  assert.equal(await app.chamar("apagarSimulados"), true);
  const ops = app.supa.chamadas.map(c => c.tabela + ":" + c.op);
  assert.deepEqual(ops.slice(-2), ["profiles:update", "sessoes:delete"]);
});

test("simulado na fila durante um envio não ressuscita", async () => {
  const app = criarApp();
  app.logar("u1");
  app.chamar("definirMetaDiaria", 40);
  app.chamar("registrarSessao", SIM);
  const voo = app.chamar("flushFila");
  assert.equal(await app.chamar("apagarSimulados"), true);
  await voo;
  await app.timers.rodar();
  const ops = app.supa.chamadas.map(c => c.tabela + ":" + c.op);
  assert.ok(ops.lastIndexOf("sessoes:upsert") < ops.indexOf("sessoes:delete"));
});

test("perfil alterado durante o envio continua na fila", async () => {
  const app = criarApp();
  app.logar("u1");
  app.rodar(`salvarPerfil({ tema: "light" })`);
  const voo = app.chamar("flushFila");
  app.rodar(`salvarPerfil({ conquistas: { veterano: "2026-12-12" } })`);
  await voo;
  const item = app.json("lerFila()").find(i => i.tipo === "perfil");
  assert.ok(item, "a alteração nova não foi descartada");
  assert.ok(item.payload.campos.conquistas.veterano);
});

test("falha ao apagar devolve o simulado à fila", async () => {
  const app = criarApp();
  app.logar("u1");
  app.chamar("registrarSessao", SIM);
  app.supa.controle.modo = "rede";
  await app.chamar("apagarSimulados");
  assert.ok(app.json("lerFila()").some(i => i.tipo === "sessao"));
});
