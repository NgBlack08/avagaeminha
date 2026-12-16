const { test } = require("node:test");
const assert = require("node:assert/strict");
const { criarApp } = require("./harness");
const DIA = 864e5;

test("FSRS atribui intervalos diferentes pela confiança e pelo tempo", () => {
  const a = criarApp();
  const dias = (confianca, tempoMs) => a.rodar(`(() => {
    const r = { correta:true, confianca:${confianca}, tempoMs:${tempoMs}, data:Date.now() };
    return (intervaloFSRS("teste",r,30) - r.data) / 864e5;
  })()`);
  assert.ok(dias(3,5000) > dias(null,5000));
  assert.ok(dias(3,5000) > dias(3,50000));
  assert.ok(dias(null,5000) > dias(2,50000));
  assert.equal(dias(1,5000),1);
});

test("FSRS reconstrói a memória sem promover um acerto antecipado", () => {
  const a = criarApp();
  a.rodar(`const atual = { data: Date.now(), correta: true, confianca:3, tempoMs:4000 };
    const passada = { ...atual, data:atual.data-12*864e5 };
    APP_STATE.respostas.t = [passada, atual];`);
  const revisao = a.get('intervaloFSRS("t",atual,30)');
  assert.ok(revisao > a.get('intervaloFSRS("nova",atual,30)'));
  a.rodar('APP_STATE.respostas.t.push({...passada, data:passada.data+30000})');
  assert.equal(a.get('intervaloFSRS("t",atual,30)'),revisao);
  a.rodar('atual.correta=false');
  assert.equal(a.get('intervaloFSRS("t",atual,30)'),a.get('atual.data')+DIA);
});

test("intercalado alterna assuntos distintos, sem repetir nem escapar do escopo", () => {
  const a = criarApp();
  for (const trilha of ["PCAL","PMBA","PCPE","SESAUAL_FISIO"]) {
    a.rodar(`APP_STATE.config.concursoFoco="${trilha}"; APP_STATE.config.plano="completo";`);
    const fila = a.json(`montarIntercalado(20,{formato:formatoPadraoSimulado()}).map(q=>({
      tema:q.disciplina+" / "+q.assunto, id:q.id, ok:noEscopo(q) && formatoDaQuestao(q)===formatoPadraoSimulado()
    }))`);
    assert.equal(fila.length,20);
    assert.equal(new Set(fila.map(q=>q.id)).size,20);
    assert.equal(new Set(fila.map(q=>q.tema)).size,4);
    assert.ok(fila.every((q,i) => q.ok && q.tema !== fila[i-1]?.tema));
  }
  assert.equal(a.get('montarIntercalado(10,{disciplina:"inexistente"}).length'),0);
});

test("diagnóstico isola conta, plano, questões vistas, disciplinas iniciadas e progresso", () => {
  const a = criarApp();
  a.logar();
  const antes = a.json("APP_STATE");
  a.rodar(`const grupo = disciplinasDiagnostico()[0], q = grupo[0];
    gravarEstudo("diagnosticos",q.id,{data:1,correta:false});
    gravarEstudo("notas",q.id,{data:2,texto:"Minha explicação"});`);
  assert.deepEqual(a.json("APP_STATE"),antes);
  assert.equal(a.get("disciplinasDiagnostico().flat().includes(q)"),false);
  assert.equal(a.get("disciplinasDiagnostico().every(g=>g.length>=5 && g.every(questaoLiberada))"),true);
  assert.equal(a.get("itensCaderno()[0].nota.texto"),"Minha explicação");
  a.logar("outro");
  assert.equal(a.get("itensCaderno().length"),0);
  assert.equal(a.get("disciplinasDiagnostico().flat().includes(q)"),true);
  a.rodar("APP_STATE.respostas[q.id]=[{correta:true}]");
  assert.equal(a.get("disciplinasDiagnostico().some(g=>g[0].disciplina===q.disciplina)"),false);
});

test("caderno mantém erro mesmo após acerto e aceita uma ou duas frases", () => {
  const a = criarApp();
  a.rodar(`const q=filtrarQuestoes({})[0]; APP_STATE.respostas[q.id]=[{correta:false,data:1},{correta:true,data:2}]`);
  assert.equal(a.get("itensCaderno().length"),1);
  assert.equal(a.get("precisaExplicar({correta:true,confianca:1})"),true);
  assert.equal(a.get("precisaExplicar({correta:true,confianca:2})"),false);
  assert.equal(a.get("precisaExplicar({branco:true})"),true);
  for (const t of ["  ","...","A. B. C.","a".repeat(301)]) assert.equal(a.chamar("textoMicroValido",t),false);
  assert.ok(a.chamar("textoMicroValido","A regra está no art. 5º. Há exceções."));
  assert.ok(!a.get('notaHtml({texto:"<script>"}).includes("<script>")'));
});

test("lacuna em afirmação falsa extrai o prazo da resolução e não expõe o valor por extenso", () => {
  const a = criarApp();
  const q = {pegadinha:"troca-numerica", enunciado:"Prazo de 10 dias.", gabarito:"E"};
  assert.equal(a.chamar("criarLacuna",q),null);
  q.comentario = {resolucao:"Art. 5º. O prazo é de 15 (quinze) dias."};
  const l = a.chamar("criarLacuna",q);
  assert.equal(l.resposta,"15");
  assert.equal(l.depois," dias.");
  assert.equal(a.chamar("criarLacuna",{...q,pegadinha:"troca-conceito"}),null);
  const literal = {pegadinha:"literalidade",gabarito:"C",enunciado:"Compete exclusivamente ao órgão."};
  assert.equal(a.chamar("criarLacuna",literal).resposta,"exclusivamente");
});

test("aviso de pausa combina tempo e queda entre blocos de cinco respostas", () => {
  const a = criarApp();
  const respostas = Array.from({length:10},(_,i)=>({correta:i<6}));
  const aviso = minutos => a.chamar("avisoFoco",minutos*60000,respostas);
  assert.equal(aviso(14),"");
  assert.match(aviso(15),/5\/5 para 1\/5/);
  respostas.reverse();
  assert.equal(aviso(20),"");
  assert.match(aviso(25),/25 minutos/);
});
