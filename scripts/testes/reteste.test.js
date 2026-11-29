const { test } = require("node:test");
const assert = require("node:assert/strict");
const { criarApp } = require("./harness");

function preparar() {
  const app = criarApp();
  app.rodar(`
    APP_STATE.config.concursoFoco = "PCAL";
    APP_STATE.config.cargoFoco = "Escrivão";
    APP_STATE.config.plano = "completo";
    const modelo = QUESTOES_POR_ID.get("PT-001");
    function item(id, extras = {}) {
      const q = { ...modelo, id, enunciado: id, ...extras };
      QUESTOES_POR_ID.set(id, q);
      return q;
    }
    const amostra = [
      item("origem", { textoApoio: "Texto original" }),
      item("ja-vista"), item("mesmo-texto", { textoApoio: "Texto original" }),
      item("mesmo-enunciado", { enunciado: "origem" }),
      item("outro-padrao", { pegadinha: "outro" }), item("outro-formato", { tipo: "ME" }),
      item("outro-cargo", { cargo: ["Agente"] }), item("fora", { foraEdital: true }),
      item("revogada", { vigencia: "revogada" }), item("nova")
    ];
    QUESTOES.splice(0, QUESTOES.length, ...amostra);
    APP_STATE.respostas = {
      origem: [{ correta: false, branco: false, data: 2 }],
      "ja-vista": [{ correta: true, branco: false, data: 1 }]
    };
  `);
  return app;
}

test("retoma o erro com um item inédito compatível e liberado", () => {
  const app = preparar();
  assert.equal(app.rodar("sugerirReteste().nova.id"), "nova");
  assert.equal(app.rodar("sugerirReteste('origem').nova.id"), "nova");
  assert.equal(app.rodar("sugerirReteste('ausente')"), null);
  app.rodar('APP_STATE.config.plano = "gratuito"');
  assert.equal(app.rodar("sugerirReteste('origem')"), null);
});

test("um acerto posterior encerra a sugestão; branco e histórico vazio não geram reteste", () => {
  const app = preparar();
  app.rodar('APP_STATE.respostas["ja-vista"].push({ correta: true, data: 3 })');
  assert.equal(app.rodar("sugerirReteste('origem')"), null);
  app.rodar("APP_STATE.respostas = { origem: [{ correta: false, branco: true, data: 4 }] }");
  assert.equal(app.rodar("sugerirReteste()"), null);
  app.rodar("APP_STATE.respostas = {}");
  assert.equal(app.rodar("sugerirReteste()"), null);
});

test("um branco posterior preserva o erro e não devolve o mesmo item como inédito", () => {
  const app = preparar();
  app.rodar(`
    QUESTOES.push(item("outra-nova"));
    APP_STATE.respostas.nova = [{ correta: false, branco: true, data: 3 }];
  `);
  assert.equal(app.rodar("sugerirReteste().origem.id"), "origem");
  assert.equal(app.rodar("sugerirReteste('origem').nova.id"), "outra-nova");
});
