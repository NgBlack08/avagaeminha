/*
 * Gera o SQL que semeia/atualiza public.gabaritos no Supabase a partir de
 * js/gerado/dados-base.js. O duelo calcula o placar no servidor com essa
 * tabela; um item que não está nela não pode entrar em duelo
 * ("questoes fora do servidor"). Rodar a cada lote novo e aplicar o SQL.
 *
 *   node scripts/gerar-gabaritos-sql.js > gabaritos.sql
 *   node scripts/gerar-gabaritos-sql.js --partes 4 --dir pasta/   (arquivos menores)
 */
const fs = require("fs"), vm = require("vm"), path = require("path");
const RAIZ = path.join(__dirname, "..");
const ctx = { console }; ctx.window = ctx; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(RAIZ, "js/gerado/dados-base.js"), "utf8") +
  ';this.__Q = typeof QUESTOES !== "undefined" ? QUESTOES : null;', ctx);
const Q = ctx.__Q;
if (!Q) { console.error("QUESTOES não encontrado em dados-base.js"); process.exit(1); }

const esc = s => String(s).replace(/'/g, "''");
const linhas = Q.map(q => {
  const formato = Array.isArray(q.alternativas) && q.alternativas.length ? "ME" : "CE";
  return `('${esc(q.id)}','${esc(q.gabarito)}','${formato}')`;
});
const sql = parte => `insert into public.gabaritos(qid, gabarito, formato) values\n${parte.join(",\n")}\n` +
  `on conflict (qid) do update set gabarito = excluded.gabarito, formato = excluded.formato;\n`;

/* --compacto: séries de ids consecutivos ("DP-001".."DP-150") com os
   gabaritos numa string, expandidas no servidor. ~12 KB em vez de ~190 KB.
   --checar: imprime contagem e md5 esperados para conferir no servidor com
   select count(*), md5(string_agg(qid||gabarito||formato, '' order by qid collate "C")) from public.gabaritos; */
if (process.argv.includes("--checar")) {
  const crypto = require("crypto");
  const itens = Q.map(q => [q.id, q.gabarito, Array.isArray(q.alternativas) && q.alternativas.length ? "ME" : "CE"])
    .sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
  console.log(itens.length, crypto.createHash("md5").update(itens.map(x => x.join("")).join("")).digest("hex"));
  process.exit(0);
}
if (process.argv.includes("--compacto")) {
  const re = /^(.*-)(\d+)$/;
  const ord = Q.map(q => {
    const m = re.exec(q.id);
    if (!m || String(q.gabarito).length !== 1) { console.error("id/gabarito fora do padrão:", q.id, q.gabarito); process.exit(1); }
    return { p: m[1], num: +m[2], w: m[2].length, g: q.gabarito, f: Array.isArray(q.alternativas) && q.alternativas.length ? "M" : "C" };
  }).sort((a, b) => (a.p < b.p ? -1 : a.p > b.p ? 1 : a.w - b.w || a.num - b.num));
  const runs = [];
  for (const x of ord) {
    const r = runs[runs.length - 1];
    if (r && r.p === x.p && r.w === x.w && r.i + r.gab.length === x.num) { r.gab += x.g; r.fmt += x.f; }
    else runs.push({ p: x.p, i: x.num, w: x.w, gab: x.g, fmt: x.f });
  }
  process.stdout.write(`insert into public.gabaritos(qid, gabarito, formato)
select r.p || lpad((r.i + g - 1)::text, r.w, '0'), substr(r.gab, g, 1),
  case substr(r.fmt, g, 1) when 'M' then 'ME' else 'CE' end
from (values
${runs.map(r => `('${esc(r.p)}',${r.i},${r.w},'${esc(r.gab)}','${r.fmt}')`).join(",\n")}
) r(p, i, w, gab, fmt), generate_series(1, length(r.gab)) g
on conflict (qid) do update set gabarito = excluded.gabarito, formato = excluded.formato;
`);
  console.error(`${ord.length} gabaritos em ${runs.length} séries`);
  process.exit(0);
}

const i = process.argv.indexOf("--partes");
if (i > 0) {
  const n = +process.argv[i + 1] || 1;
  const dir = process.argv[process.argv.indexOf("--dir") + 1] || ".";
  const tam = Math.ceil(linhas.length / n);
  for (let k = 0; k < n; k++) fs.writeFileSync(path.join(dir, `gabaritos-${k + 1}.sql`), sql(linhas.slice(k * tam, (k + 1) * tam)));
  console.error(`${linhas.length} gabaritos em ${n} arquivos`);
} else {
  process.stdout.write(sql(linhas));
  console.error(`${linhas.length} gabaritos`);
}
