const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const app = fs.readFileSync(path.join(__dirname, "../../js/app.js"), "utf8").replace(/\r\n/g, "\n");
const ini = app.indexOf("const RE_ROTULO_TEXTO"), fim = app.indexOf("/* Períodos de um parágrafo");
assert.ok(ini > 0 && fim > ini);
const partes = new Function(app.slice(ini, fim) + "; return partesTextoBase;")();
const dividir = (...b) => partes({ textoApoio: b.join("\n\n") });
const P1 = "Mais de 45% dos adolescentes brasileiros não têm conhecimento básico.";
const P2 = "Segundo dados da organização, o problema persiste.";

test("rótulo do texto-base não conta como parágrafo", () => {
  for (const rot of ["Texto-base - CG1A4", "Texto CG1A1-II", "Texto 1 A9-I", "Texto VI", "Texto CGIAI-I", "Situação hipotética 1A3-II", "Leia o texto a seguir."]) {
    const r = dividir(rot, P1, P2);
    assert.deepStrictEqual(r.cabecalho, [rot]);
    assert.deepStrictEqual(r.paragrafos, [P1, P2]);
    assert.ok(r.numerar);
  }
});
test("rótulo seguido de título: os dois ficam fora da contagem", () => {
  assert.deepStrictEqual(dividir("Texto CB2A1", "A força das renováveis", P1, P2).paragrafos, [P1, P2]);
});
test("texto sem rótulo continua com todos os parágrafos", () => {
  const r = dividir(P1, P2);
  assert.deepStrictEqual(r.cabecalho, []);
  assert.deepStrictEqual(r.paragrafos, [P1, P2]);
});
test("rótulo com parágrafo único não numera", () => assert.equal(dividir("Texto CG1A1", P1).numerar, false));
test("trechos avulsos não recebem número", () => {
  assert.equal(dividir("Trecho(s) citado(s) no item — o caderno não reproduz o texto-base completo:", P1, P2).numerar, false);
});
test("autoria e omissão não contam como parágrafo", () => {
  const r = dividir(P1, "[...]", P2, "Yuri Vasconcelos. Sob o risco da escassez. Ed. 310, dez./2021.");
  assert.equal(r.paragrafos.length, 2);
  assert.match(r.fonte, /^Yuri/);
  assert.equal(dividir(P1, P2, "Fiquei pensativa.").paragrafos.length, 3);
});
