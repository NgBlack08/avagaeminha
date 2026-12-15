/*
 * Ficha do dossiê da Jornada (js/jornada.js): ponto-chave e armadilha com o
 * comentário v2 (núcleo + "Alternativa por alternativa"; fundamento = citação +
 * trecho literal). A ficha ensina o ponto, sem a questão: nada de letra nem item.
 */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const fonte = fs.readFileSync(path.join(__dirname, "..", "..", "js", "jornada.js"), "utf8");
const trecho = nome => {
  const i = fonte.indexOf(nome);
  assert.ok(i >= 0, nome);
  const fim = nome.startsWith("function") ? fonte.indexOf("\n}\n", i) + 2 : fonte.indexOf("\n", i);
  return fonte.slice(i, fim);
};
const ctx = vm.createContext({});
vm.runInContext([trecho("const RE_CITACAO"), trecho("const RE_ARMADILHA_LETRA"), trecho("function pontoChave")].join("\n") +
  "\nthis.pontoChave = pontoChave; this.RE_ARMADILHA_LETRA = RE_ARMADILHA_LETRA;", ctx);

test("v2: ponto-chave é o núcleo, sem a letra, e a fonte é só a citação", () => {
  const pc = ctx.pontoChave({ resolucao: "D. A concussão é crime formal.\n\nAlternativa por alternativa:\nA) Errada: x",
    fundamento: "CP, art. 316.\n\nCP, art. 316: “Exigir...”" });
  assert.equal(pc.texto, "A concussão é crime formal.");
  assert.equal(pc.fonte, "CP, art. 316.");
});

test("v2: núcleo que remete a itens ou opções fica fora da ficha", () => {
  const pc = ctx.pontoChave({ resolucao: "A. Certos: I e IV. O agente ameaçou.\n\nAlternativa por alternativa:\nA) Certa: I e IV.",
    fundamento: "CP, art. 147.\n\nCP, art. 147: “Ameaçar...”" });
  assert.equal(pc.texto, "");
  assert.equal(pc.fonte, "CP, art. 147.");
});

test("formato antigo continua igual", () => {
  const pc = ctx.pontoChave({ resolucao: "CERTO. Texto.", fundamento: "Lei 8.112/1990, art. 5º." });
  assert.equal(pc.texto, "Lei 8.112/1990, art. 5º.");
});

test("armadilha que cita a letra é reconhecida", () => {
  assert.ok(ctx.RE_ARMADILHA_LETRA.test("Marcar E por confundir..."));
  assert.ok(!ctx.RE_ARMADILHA_LETRA.test("Marcar como certo quem..."));
});
