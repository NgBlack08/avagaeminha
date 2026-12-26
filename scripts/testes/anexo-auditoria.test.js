/*
 * Correções do anexo da auditoria de 25/12/2026: textos que o aluno vê não
 * podem trazer código interno, sobra de extração nem súmula de número
 * inventado, e "fundamento" que só cita a fonte não vale como explicação.
 */

const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { carregarDados, sincronizarManifesto } = require("../fontes.js");

const { QUESTOES } = carregarDados(sincronizarManifesto({ gravar: false }));
const ids = f => Array.from(QUESTOES).filter(f).map(q => q.id);

test("subassunto não mostra código interno de questão", () => {
  assert.deepEqual(ids(q => /^(Derivado de |EF-|(DP|PP|DC|DA|DH|RL|ES|CT|TI|PT|LE)-\d)/.test(q.subassunto || "")), []);
});

test("enunciado sem sobra de extração", () => {
  assert.deepEqual(ids(q => /trecho do trecho|Somente em PDF/i.test(q.enunciado)), []);
});

test("nenhuma questão cita súmula de número inventado", () => {
  assert.deepEqual(ids(q => /Súmula (1\.200|780) do STF|Súmula 912 do STJ|Súmula Vinculante 74\b/.test(q.enunciado)), []);
});

test("fundamento que só cita edital ou aula não é exibido como explicação", () => {
  const app = fs.readFileSync(path.join(__dirname, "../../js/app.js"), "utf8");
  const jornada = fs.readFileSync(path.join(__dirname, "../../js/jornada.js"), "utf8");
  const re = jornada.match(/^const RE_CITACAO = .*$/m)[0];
  const fn = app.match(/function fundamentoUtil\(c\) \{[\s\S]*?\n\}/)[0];
  const util = new Function(`${re}\n${fn}\nreturn fundamentoUtil;`)();
  assert.equal(util({ fundamento: "Edital SESAU-AL, Língua Portuguesa — crase. Base: Estratégia, Língua Portuguesa, Aula 08." }), false);
  assert.equal(util({ fundamento: "CP, art. 339 (Lei 14.110/2020)." }), true);
  assert.equal(util({}), false);
  assert.equal((app.match(/\$\{c\.fundamento \?|\$\{c\.fundamento\n/g) || []).length, 0);
});

/* Ao acaso, a certa seria a mais longa em 20% das A–E. Antes da v7.336 eram 63%. */
test("Legislação de PE: tamanho não entrega a alternativa certa", () => {
  const pe = Array.from(QUESTOES).filter(q => q.tipo === "ME" && /^PCPE-/.test(q.id) && q.disciplina === "Legislação Estadual (PE)");
  const maisLonga = pe.filter(q => {
    const certa = "ABCDE".indexOf(q.gabarito);
    return q.alternativas.every((a, i) => i === certa || a.length < q.alternativas[certa].length);
  });
  assert.ok(pe.length > 100);
  assert.ok(maisLonga.length / pe.length <= 0.25, `${maisLonga.length} de ${pe.length}`);
});

/* v7.337: a pista só aparecia nas inéditas (até 52% por disciplina); nas de prova real é 21%. */
test("inéditas: tamanho não entrega a alternativa certa em nenhuma disciplina", () => {
  const porDisciplina = {};
  for (const q of Array.from(QUESTOES)) {
    if (q.tipo !== "ME" || !/inédit/i.test(q.origem || "")) continue;
    const certa = "ABCDE".indexOf(q.gabarito);
    const d = (porDisciplina[q.disciplina] = porDisciplina[q.disciplina] || { n: 0, longas: 0 });
    d.n++;
    if (q.alternativas.every((a, i) => i === certa || a.length < q.alternativas[certa].length)) d.longas++;
  }
  const grandes = Object.entries(porDisciplina).filter(([, d]) => d.n >= 50);
  assert.ok(grandes.length >= 8);
  for (const [nome, d] of grandes) assert.ok(d.longas / d.n <= 0.25, `${nome}: ${d.longas} de ${d.n}`);
});

/* v7.340: o aluno não vê o ID das questões; citar um no texto não ajuda ninguém. */
test("comentário e motivo não citam código interno de questão", () => {
  const prefixos = [...new Set(Array.from(QUESTOES, q => q.id.replace(/-[^-]*$/, "")))];
  const codigo = new RegExp(`\\b(?:(?:${prefixos.join("|")})-\\d{2,6}|EF-[A-Z]{2}\\d+)\\b`);
  const ruins = Array.from(QUESTOES).filter(q =>
    [...Object.values(q.comentario || {}), q.cognitivo && q.cognitivo.motivo, q.subassunto]
      .some(t => typeof t === "string" && codigo.test(t))).map(q => q.id);
  assert.deepEqual(ruins, []);
});

/* As questões são sorteadas: "item anterior" remete a algo que o aluno não vê. */
test("comentário e motivo não trazem frase de bastidor do banco", () => {
  const bastidor = /(ausentes?|descobert[oa]s?) (d|n)o banco|nosso banco|o banco (já|não|quase) |ancorar o banco|itens no banco|outra (questão )?do lote|perfil de comprimento|itens anteriores (com|incorretos)|(do|no|ao) item anterior|em item anterior|bloco anterior|questão gêmea|após (o|um) item (que|cujo)/i;
  const ruins = Array.from(QUESTOES).filter(q =>
    [...Object.values(q.comentario || {}), q.cognitivo && q.cognitivo.motivo]
      .some(t => typeof t === "string" && bastidor.test(t))).map(q => q.id);
  assert.deepEqual(ruins, []);
});
