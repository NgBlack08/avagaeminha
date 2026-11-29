const {test} = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

test("sorteio sobrevive à recarga e os indicadores do piloto respeitam a conta", () => {
  const dados = new Map();
  const localStorage = { getItem: k => dados.get(k) ?? null, setItem: (k,v) => dados.set(k,v), removeItem: k => dados.delete(k) };
  const carregar = () => {
    const ctx = vm.createContext({localStorage});
    vm.runInContext(fs.readFileSync(path.join(__dirname,"../../js/mapa-piloto.js"),"utf8"),ctx);
    return ctx;
  };
  const a = carregar();
  const primeiro = a.mapaPilotoLer("conta-privada","PCAL");
  a.mapaPilotoEvento("conta-privada","inicioCais");
  const b = carregar();
  assert.equal(JSON.stringify(b.mapaPilotoLer("conta-privada","PCAL")),JSON.stringify(primeiro));
  assert.equal(b.mapaPilotoLer("conta-privada","SESAUAL_FISIO").oferecerCais,false);
  const resumo = b.mapaPilotoResumo("conta-privada");
  assert.equal(resumo.eventos.inicioCais,true);
  assert.ok(!JSON.stringify(resumo).includes("conta-privada"));
  assert.equal(b.mapaPilotoResumo("outra").eventos.inicioCais,false);
  b.mapaPilotoLimpar("conta-privada");
  assert.equal(b.mapaPilotoResumo("conta-privada").eventos.inicioCais,false);
  dados.set("parcial:piloto-mapa", JSON.stringify({versao:1,visual:"mapa"}));
  assert.equal(b.mapaPilotoLer("parcial","PCAL").visual,"mapa");
  assert.equal(b.mapaPilotoResumo("parcial").eventos.inicio,false);
  b.mapaPilotoEvento("parcial","inicio");
  assert.equal(b.mapaPilotoResumo("parcial").eventos.inicio,true);
});
