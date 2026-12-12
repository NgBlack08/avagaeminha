/*
 * Painel admin: eventos de motivação não podem contar como falha.
 *
 * As duas coisas chegam pela mesma RPC (admin_eventos_cliente). Misturadas,
 * o uso normal dos alertas infla o total e esconde perda de dado real.
 */

const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const RAIZ = path.join(__dirname, "..", "..");
const ler = rel => fs.readFileSync(path.join(RAIZ, rel), "utf8");

const ctx = vm.createContext({
  escapeHtml: s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"),
});
vm.runInContext(ler("js/admin.js"), ctx);

const ev = (tipo, ocorrencias, exemplo = "") =>
  ({ tipo, ocorrencias, usuarios: 1, ultima: "2026-12-12T22:00:00Z", versoes: "7.316", exemplo });
const html = lista => ctx.eventosClienteHtml(lista);

test("motivação fica fora do total e do card de falhas", () => {
  const [falhas, uso] = html([ev("alerta_exibido", 40), ev("excecao", 2), ev("escrita_descartada", 3)])
    .split("📣");
  assert.match(falhas, /<span class="tag bad">5<\/span>/);
  assert.doesNotMatch(falhas, /Alerta exibido/);
  assert.match(uso, /Alerta exibido/);
  assert.match(uso, /<td>40<\/td>/);
});

test("só motivação: o painel continua dizendo que não houve falha", () => {
  const h = html([ev("questao_dia_feita", 7)]);
  assert.match(h, /Nenhuma falha nos últimos 7 dias/);
  assert.match(h, /Questão do dia feita/);
});

test("sem eventos ou só com falhas, o card de uso não aparece", () => {
  assert.doesNotMatch(html([]), /📣/);
  assert.doesNotMatch(html([ev("excecao", 1)]), /📣/);
});

test("tipo desconhecido aparece como falha, e escapado", () => {
  const [falhas, uso] = html([ev("<novo>", 1, "<img>")]).split("📣");
  assert.equal(uso, undefined);
  assert.match(falhas, /&lt;novo>/);
  assert.match(falhas, /&lt;img>/);
});

test("todo tipo aceito pelo banco tem rótulo, e CHECK e função têm a mesma lista", () => {
  const sql = ler("supabase/migracoes/20261212_eventos_tipo_check.sql");
  const lista = re => [...sql.match(re)[1].matchAll(/'([a-z_]+)'/g)].map(m => m[1]).sort();
  const check = lista(/CHECK \(tipo IN\s*\(([^)]+)\)/);
  const funcao = lista(/p_tipo not in\s*\(([^)]+)\)/);
  const rotulos = vm.runInContext(
    "Object.keys(EVENTO_ROTULOS).concat(Object.keys(EVENTO_MOTIVACAO)).join()", ctx).split(",").sort();
  assert.equal(check.length, 9);
  assert.deepEqual(check, funcao);
  assert.deepEqual(rotulos, check);
});
