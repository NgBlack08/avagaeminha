const { test } = require("node:test");
const assert = require("node:assert/strict");
const { criarApp } = require("./harness");
const DIA = 864e5;

/* Prova a `dias` de hoje, pela data própria do aluno. */
function app(dias) {
  const a = criarApp();
  a.rodar(`const emDias = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toLocaleDateString("sv-SE"); };
    APP_STATE.config.concursoFoco = "PCPE"; APP_STATE.config.cargoFoco = "Agente"; APP_STATE.config.plano = "completo";
    calendarioDaProva = () => ({ dataProva: ${dias === null ? "null" : `emDias(${dias})`} });
    const q = questoesDoEscopo().find(q => !questaoReservada(q));
    const certa = (data, extra) => ({ qid: q.id, correta: true, branco: false, confianca: 3, tempoMs: 5000, data, ...extra });`);
  return a;
}
const intervalo = (a, hist, atual = "{}") => a.get(`(() => { const agora = Date.now();
  APP_STATE.respostas[q.id] = ${hist}; const r = certa(agora, ${atual});
  return Math.round((intervaloFSRS(q.id, r, 60) - agora) / ${DIA}); })()`);
const DOIS = `[certa(agora - 30*${DIA}), certa(agora - 21*${DIA})]`;

test("sem data de prova, ou depois dela, o FSRS fica como estava", () => {
  const livre = intervalo(app(null), DOIS);
  assert.ok(livre > 60);
  assert.equal(intervalo(app(-3), DOIS), livre);
  assert.equal(intervalo(app(0), DOIS), livre);
});

test("intervalo longo para em 20% do que falta, e no piso de 7 dias perto da prova", () => {
  for (const [falta, max] of [[200, 40], [70, 14], [36, 7], [10, 7], [5, 7]]) {
    const d = intervalo(app(falta), DOIS);
    assert.ok(d <= max && d >= max - 1, `${falta} dias: ${d}`);
  }
});

test("o teto nunca alonga: erro volta em 1 dia e, na primeira resposta, a dúvida mantém o intervalo do FSRS", () => {
  assert.equal(intervalo(app(70), "[]", "{correta:false}"), 1);
  assert.equal(intervalo(app(70), "[]", "{confianca:1}"), 1);
  assert.equal(intervalo(app(70), "[]", "{confianca:2}"), intervalo(app(null), "[]", "{confianca:2}"));
});

test("revisão já gravada para depois da prova é antecipada na leitura, sem alterar o salvo", () => {
  const a = app(70);
  const r = a.json(`(() => { const agora = Date.now(), longe = agora + 60*${DIA};
    APP_STATE.respostas[q.id] = [certa(agora - 20*${DIA})]; APP_STATE.srs[q.id] = { nivel: 3, proxima: longe };
    const venceu = questoesDevidas().some(x => x.id === q.id);
    APP_STATE.respostas[q.id] = [certa(agora - 5*${DIA})];
    return { venceu, cedo: questoesDevidas().some(x => x.id === q.id), salvo: APP_STATE.srs[q.id].proxima === longe }; })()`);
  assert.deepEqual(r, { venceu: true, cedo: false, salvo: true });
});

test("acerto antecipado não empurra a revisão; na data do teto, a resposta conta", () => {
  const a = app(70);
  const r = a.json(`(() => { const agora = Date.now();
    const letra = q.gabarito, longe = agora + 60*${DIA};
    APP_STATE.respostas[q.id] = [certa(agora - 5*${DIA})]; APP_STATE.srs[q.id] = { nivel: 1, proxima: agora + 9*${DIA} };
    const antes = proximaRevisao(q.id); registrarResposta(q.id, letra, 5000, 3);
    const cedo = { igual: proximaRevisao(q.id) === antes, nivel: APP_STATE.srs[q.id].nivel };
    APP_STATE.respostas[q.id] = [certa(agora - 20*${DIA})]; APP_STATE.srs[q.id] = { nivel: 1, proxima: longe };
    registrarResposta(q.id, letra, 5000, 3);
    return { cedo, nivel: APP_STATE.srs[q.id].nivel, dias: (APP_STATE.srs[q.id].proxima - agora) / ${DIA} }; })()`);
  assert.deepEqual(r.cedo, { igual: true, nivel: 1 });
  assert.equal(r.nivel, 2);
  assert.ok(r.dias > 12 && r.dias <= 14.1, String(r.dias));
});

test("agenda sem histórico de respostas continua valendo como foi salva", () => {
  const a = app(70);
  assert.ok(a.get(`(() => { const t = Date.now() + 50*${DIA}; APP_STATE.srs[q.id] = { nivel: 2, proxima: t };
    delete APP_STATE.respostas[q.id]; return proximaRevisao(q.id) === t; })()`));
});

test("prova já realizada não antecipa revisões antigas na leitura", () => {
  assert.ok(app(-21).get(`(() => { const t = Date.now() + 29*${DIA};
    APP_STATE.respostas[q.id] = [certa(Date.now() - 37*${DIA})]; APP_STATE.srs[q.id] = { nivel: 3, proxima: t };
    return proximaRevisao(q.id) === t && !questoesDevidas().some(x => x.id === q.id); })()`));
});

test("logo após responder, a data lida é a data salva", () => {
  for (const [falta, dias] of [[70, [20, 12]], [70, [24, 16]], [120, [36, 28, 21, 14, 7]], [5, [9]]]) {
    const r = app(falta).json(`(() => { const agora = Date.now();
      APP_STATE.respostas[q.id] = ${JSON.stringify(dias)}.map(n => certa(agora - n*${DIA}));
      APP_STATE.srs[q.id] = { nivel: 2, proxima: agora - 1000 };
      registrarResposta(q.id, q.gabarito, 5000, 3);
      return [proximaRevisao(q.id), APP_STATE.srs[q.id].proxima]; })()`);
    assert.equal(r[0], r[1], falta + " / " + dias);
  }
});

test("a tela não promete revisão para depois da prova", () => {
  const a = app(5);
  a.rodar("registrarResposta(q.id, q.gabarito, 5000, 3)");
  assert.match(a.get("textoProximaRevisao(q.id, true)"), /não volta para revisão antes da prova/);
  const v = app(1);
  v.rodar("registrarResposta(q.id, 'x', 5000, 3)");
  assert.match(v.get("textoProximaRevisao(q.id, false)"), /Releia a regra hoje/);
  const b = app(70);
  b.rodar("registrarResposta(q.id, q.gabarito, 5000, 3)");
  assert.match(b.get("textoProximaRevisao(q.id, true)"), /volta para revisão em \d\d\/\d\d\/\d{4}/);
});
