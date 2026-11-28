/* =====================================================================
   QUESTLAB — PLANO DE RETA FINAL · PC-AL Escrivão (prova 06/12/2026)

   Montado em 28/11/2026 (D-8) a partir de:
   1. os pesos da trilha (EDITAIS.PCAL.itensPorDisciplina, js/data.js) —
      cada dia de conteúdo cobre ≈ 1/4 da prova;
   2. os temas mais cobrados na PC-AL 2021 (FREQUENCIA_TEMAS) e a
      profundidade do banco por assunto (contagem dos itens C/E da trilha);
   3. o perfil declarado pelo usuário: Escrivão, 8 h/dia livres para
      estudo, prova das 08h às 13h, discursiva com tema livre do conteúdo
      programático, nenhum simulado completo feito até aqui.

   Proporção nos dias de conteúdo (D-7 a D-4): ~55% itens inéditos nos
   assuntos de maior incidência, ~30% erros/revisões, ~15% lei seca — é
   escolha de estratégia, não estatística.

   Renderizado por cardRetaFinal() (js/app.js) quando a trilha ativa é
   PCAL. Ids com prefixo "pcal-" para não colidir com os da SESAU; o check
   fica no localStorage (lerRetaFinal/gravarRetaFinal). `disc`/`assuntos`
   abrem o Banco já filtrado e são conferidos contra o banco em
   scripts/testes/reta-final.test.js — nome errado abriria o Banco vazio.
   ===================================================================== */

const PLANO_RETA_FINAL_PCAL = {
  trilha: "PCAL",
  titulo: "Reta final PC-AL Escrivão — 8 dias até a prova",
  dataProva: "2026-12-06",
  aviso: "Até a prova, o roteiro abaixo manda: o \"Plano do dia\" entra em modo de reta final e sugere só revisão de erros, mas de D-7 a D-4 ainda vale estudar itens inéditos dos assuntos que mais caem — nos blocos de itens novos, marque \"só não respondidas\" no Banco. As 8 h do dia já incluem pausas de ~10 min por hora.",
  dias: [
    { data: "2026-11-28", titulo: "Sáb 28/11 · Diagnóstico: simulado completo", blocos: [
      { id: "pcal-d1a", h: 4.5, txt: "Simulado no Modo Prova em 4 h 30 no total, como no dia (item 7.2 do edital): 120 itens C/E em ~3 h 30 + 1 discursiva em 60 min. Sem consulta. O Modo Prova não tem botão de confiança: anote no rascunho, ao lado de cada item, C (certeza), D (dúvida) ou X (chute).", acao: "prova" },
      { id: "pcal-d1b", h: 2, txt: "Correção: para cada erro, escreva em 1 linha QUAL palavra tornava o item certo/errado. Separe os erros por disciplina, conte quantas dúvidas (D) você acertou e veja no Dashboard (projeção de corte) em qual bloco (P1 ou P2) você ficou mais perto do corte." },
      { id: "pcal-d1c", h: 1.5, txt: "Revisão dos erros do simulado no app (só os itens errados, todas as disciplinas).", acao: "erros" },
    ]},
    { data: "2026-11-29", titulo: "Dom 29/11 · Processo Penal + Direito Penal + Leg. Especial", blocos: [
      { id: "pcal-d2a", h: 2.5, txt: "Processo Penal (peso 10,4): inquérito policial — características, prazos, arquivamento, papel do escrivão nos autos —, prisão em flagrante (espécies, auto, nota de culpa, comunicação), cautelares, preventiva × temporária, provas e princípios. ~60 itens.", disc: "Processo Penal", assuntos: ["Inquérito policial", "Inquérito Policial", "Prisão em flagrante", "Prisão e medidas cautelares", "Prisão preventiva", "Prisão temporária", "Prisão e liberdade provisória", "Provas", "Princípios constitucionais do processo penal", "Ação penal", "Lei 9.099/1995", "Institutos despenalizadores"] },
      { id: "pcal-d2b", h: 2.5, txt: "Direito Penal (peso 10,4): princípios, aplicação da lei penal, teoria do crime e os crimes mais cobrados em 2021 — contra a pessoa, contra o patrimônio e contra a Administração Pública. ~60 itens.", disc: "Direito Penal", assuntos: ["Princípios penais", "Aplicação da lei penal", "Teoria do crime", "Crimes contra a pessoa", "Crimes contra o patrimônio", "Crimes contra a Administração Pública"] },
      { id: "pcal-d2c", h: 1.5, txt: "Legislação Especial (peso 6,5): Estatuto do Desarmamento, Tortura, Hediondos, Maria da Penha, Lavagem de Dinheiro, Crimes Ambientais. Foco em pena, rito e quem é o sujeito. ~35 itens.", disc: "Legislação Especial", assuntos: ["Estatuto do Desarmamento", "Lei de Tortura", "Crimes Hediondos", "Lei Maria da Penha", "Lavagem de Dinheiro", "Crimes Ambientais"] },
      { id: "pcal-d2d", h: 0.5, txt: "Crimes Cibernéticos (peso 2,6): LGPD e Convenção de Budapeste. ~15 itens.", disc: "Crimes Cibernéticos e Segurança Digital", assuntos: ["LGPD", "Convenção de Budapeste"] },
      { id: "pcal-d2e", h: 0.5, txt: "Revisão de 24 h: releia as linhas do caderno de erros do simulado." },
      { id: "pcal-d2f", h: 0.5, txt: "Português de manutenção: 1 texto, ~12 itens de compreensão e reescritura.", disc: "Língua Portuguesa", assuntos: ["Compreensão e reescritura"] },
    ]},
    { data: "2026-11-30", titulo: "Seg 30/11 · Conteúdo estadual + Administrativo + Ética", blocos: [
      { id: "pcal-d3a", h: 2.5, txt: "Legislação Institucional (peso 10,4 — só a PC-AL cobra): Estatuto da PC-AL (Lei 3.437/1975: deveres, proibições, penalidades), estrutura (Lei 6.441/2003), carreiras e atribuições do Escrivão (Lei 6.276/2001), Lei Orgânica Nacional das Polícias Civis, Constituição de Alagoas. ~60 itens.", disc: "Legislação Institucional (AL)", assuntos: ["Estatuto da PC-AL (Lei 3.437/1975)", "Estrutura organizacional da PC-AL (Lei 6.441/2003)", "Carreiras da PC-AL (Lei 6.276/2001)", "Lei Orgânica Nacional das Polícias Civis", "LONPC (Lei 14.735/2023)", "Constituição de Alagoas"] },
      { id: "pcal-d3b", h: 2.5, txt: "Direito Administrativo (peso 10,4): atos (atributos, vícios, anulação × revogação), poderes, organização administrativa, Lei 14.133/2021, responsabilidade civil do Estado. ~55 itens.", disc: "Direito Administrativo", assuntos: ["Atos administrativos", "Poderes administrativos", "Organização administrativa", "Lei de Licitações (14.133/2021)", "Licitações", "Responsabilidade civil do Estado", "Agentes públicos"] },
      { id: "pcal-d3c", h: 1.5, txt: "Ética no Serviço Público (peso 7,1 — conteúdo estadual): Código de Ética Funcional de AL, Comissão de Ética, conceitos de ética e moral. ~35 itens.", disc: "Ética no Serviço Público", assuntos: ["Código de Ética Funcional (AL)", "Comissão de Ética", "Ética no serviço público", "Ética e moral"] },
      { id: "pcal-d3d", h: 1, txt: "Regime jurídico dos servidores estaduais (Lei 5.247/1991, 5 itens em 2021): requisitos e investidura, remoção, licenças, adicionais, penalidades e prazos. ~25 itens.", disc: "Legislação Institucional (AL)", assuntos: ["Regime jurídico dos servidores estaduais"] },
      { id: "pcal-d3e", h: 0.5, txt: "Revisão de 24 h dos erros de domingo (Penal, Processo Penal, Leg. Especial).", acao: "erros", discs: ["Direito Penal", "Processo Penal", "Legislação Especial"] },
    ]},
    { data: "2026-12-01", titulo: "Ter 01/12 · Português + Direitos Humanos + Constitucional", blocos: [
      { id: "pcal-d4a", h: 2, txt: "Língua Portuguesa (peso 14,3, o maior): compreensão e reescritura — o CEBRASPE pendura vários itens num texto; julgue se a reescrita mantém sentido E correção. ~45 itens.", disc: "Língua Portuguesa", assuntos: ["Compreensão e reescritura", "Coesão textual", "Conjunções e conectivos"] },
      { id: "pcal-d4b", h: 1, txt: "Português — gramática que mais cai em reescrita: pontuação, concordância, crase, colocação pronominal. ~25 itens.", disc: "Língua Portuguesa", assuntos: ["Pontuação", "Concordância verbal", "Crase", "Colocação pronominal", "Orações subordinadas"] },
      { id: "pcal-d4c", h: 1.5, txt: "Direitos Humanos (peso 8,9): teoria dos direitos fundamentais, Convenção Americana (Pacto de São José), sistema interamericano, PNDH-3. ~35 itens.", disc: "Direitos Humanos" },
      { id: "pcal-d4d", h: 1.5, txt: "Direito Constitucional (peso 7,8; o edital 2026 restringiu a Direitos e Garantias Fundamentais e Segurança Pública): art. 5º (domicílio, prova ilícita, direitos do preso, remédios) e art. 144; faça todos os itens de Segurança pública. ~35 itens.", disc: "Direito Constitucional", assuntos: ["Direitos e garantias fundamentais", "Direitos fundamentais", "Remédios constitucionais", "Segurança pública"] },
      { id: "pcal-d4e", h: 1, txt: "Discursiva, treino isolado (estrutura abaixo): escolha um tema da lista e escreva em 60 min." },
      { id: "pcal-d4f", h: 1, txt: "Revisão espaçada: erros de segunda (Leg. Institucional, Administrativo, Ética) e de domingo (Penal, Processo Penal).", acao: "erros", discs: ["Legislação Institucional (AL)", "Direito Administrativo", "Ética no Serviço Público", "Direito Penal", "Processo Penal"] },
    ]},
    { data: "2026-12-02", titulo: "Qua 02/12 · TI + exatas + Atualidades", blocos: [
      { id: "pcal-d5a", h: 2.5, txt: "TI e Segurança Cibernética (peso 10,7): sistemas operacionais, correio eletrônico, banco de dados/SQL, nuvem, segurança da informação, criptografia, IA. ~60 itens.", disc: "TI e Segurança Cibernética", assuntos: ["Sistemas operacionais", "Correio eletrônico", "Banco de dados", "Linguagem SQL", "Computação em nuvem", "Segurança da informação", "Segurança de rede", "Criptografia", "Inteligência artificial"] },
      { id: "pcal-d5b", h: 1, txt: "Raciocínio Lógico (peso 5,4): lógica proposicional, negação, tabela-verdade, equivalências; combinatória e porcentagem. ~22 itens.", disc: "Raciocínio Lógico-Matemático", assuntos: ["Lógica proposicional", "Negação de proposições", "Tabela-verdade", "Equivalências lógicas", "Análise combinatória", "Porcentagem"] },
      { id: "pcal-d5c", h: 1, txt: "Contabilidade (peso 6,5): conceitos, patrimônio, contas, partidas dobradas, regimes, balanço e DRE. ~22 itens.", disc: "Contabilidade e Análise Financeira", assuntos: ["Conceitos contábeis", "Patrimônio", "Contas contábeis", "Método das partidas dobradas", "Regimes contábeis", "Balanço patrimonial", "Demonstração do Resultado"] },
      { id: "pcal-d5d", h: 1, txt: "Estatística (peso 5,2): tendência central, dispersão, probabilidade, amostragem. ~22 itens. Se nas exatas você acertar menos da metade, a orientação na prova é deixar em branco o que não for certeza.", disc: "Estatística", assuntos: ["Medidas de tendência central", "Medidas de dispersão", "Probabilidade", "Técnicas de amostragem"] },
      { id: "pcal-d5e", h: 1, txt: "Atualidades (peso 3,6): segurança pública, PEC da Segurança, tecnologia e meio ambiente. ~25 itens.", disc: "Atualidades" },
      { id: "pcal-d5f", h: 1, txt: "Português de manutenção: 2 textos, ~22 itens (compreensão, coesão, pontuação).", disc: "Língua Portuguesa", assuntos: ["Compreensão e reescritura", "Coesão textual", "Pontuação"] },
      { id: "pcal-d5g", h: 0.5, txt: "Revisão de 24 h: erros de terça (Português, Direitos Humanos, Constitucional).", acao: "erros", discs: ["Língua Portuguesa", "Direitos Humanos", "Direito Constitucional"] },
    ]},
    { data: "2026-12-03", titulo: "Qui 03/12 · Simulado completo no horário real", blocos: [
      { id: "pcal-d6a", h: 4.5, txt: "SIMULADO COMPLETO começando às 08h, em 4 h 30 (item 7.2 do edital): 120 itens C/E em ~3 h 30 + discursiva em 60 min. Treine a estratégia de branco descrita abaixo.", acao: "prova" },
      { id: "pcal-d6b", h: 2.5, txt: "Correção comparada com o simulado de sábado: quantos pontos líquidos o branco salvou? Em que disciplina a nota caiu ou subiu?" },
      { id: "pcal-d6c", h: 1, txt: "Corrija a discursiva com a estrutura abaixo: cada aspecto do comando foi abordado em um parágrafo?" },
    ]},
    { data: "2026-12-04", titulo: "Sex 04/12 · Só revisão", blocos: [
      { id: "pcal-d7a", h: 3, txt: "Revisão dos erros dos dois simulados e das revisões devidas, sem conteúdo novo. Reescreva a pior discursiva já corrigida.", acao: "erros" },
      { id: "pcal-d7b", h: 3, txt: "Bloco mais fraco: use a projeção de corte do Dashboard (P1 ≥ 10, P2 ≥ 21, total ≥ 36 pontos líquidos) e dedique este tempo ao bloco com menor chance — dentro dele, às disciplinas de maior peso." },
      { id: "pcal-d7c", h: 2, txt: "Lei seca do conteúdo estadual: prazos, penalidades e competências do Estatuto da PC-AL, da Lei 5.247 e do Código de Ética de AL." },
    ]},
    { data: "2026-12-05", titulo: "Sáb 05/12 · Véspera leve", blocos: [
      { id: "pcal-d8a", h: 2, txt: "Leitura leve do caderno de erros e dos números de lei (prazos do inquérito e do flagrante, penas da legislação especial, prazos do Estatuto)." },
      { id: "pcal-d8b", h: 1, txt: "Só 20 itens fáceis para fechar com confiança." },
      { id: "pcal-d8c", h: 0, txt: "Separe documento com foto e caneta esferográfica de tinta preta (fabricada em material transparente), confira o local e o trajeto (a prova começa às 08h) e durma cedo." },
    ]},
  ],
  estrategiaProva: [
    "Cada item errado anula um certo; o em branco vale zero. Chutar só compensa com mais de 50% de chance de acerto.",
    "Responda o que for 'certeza'. Na 'dúvida', responda só se a sua taxa de acerto nos itens que você marca como dúvida passar de 50% (use as anotações dos dois simulados e a orientação de branco do Dashboard, não um só simulado). 'Chute' fica em branco.",
    "Contrapeso: se a sua projeção estiver perto do corte de um bloco, responda as 'dúvidas' desse bloco. O branco protege a nota, mas não leva ninguém acima do corte.",
    "Cortes do edital: P1 ≥ 10, P2 ≥ 21 e total ≥ 36 pontos líquidos. Não adianta brilhar em um bloco e zerar o outro.",
    "São 4 h 30 para objetiva e discursiva juntas (item 7.2 do edital); confira o horário exato no cartão de confirmação. Reserve 60 min para a discursiva: sobram ~1,75 min por item. Ordem sugerida: P2 (específicos, 70 itens) primeiro, com a cabeça fresca; depois P1; discursiva por último.",
    "Item ERRADO no CEBRASPE costuma ter UMA palavra trocada: o sujeito (quem faz), o número (prazo, pena), o quantificador (sempre/apenas/somente) ou a relação (causa × consequência). Ache a palavra antes de julgar o todo.",
    "Legislação estadual e Processo Penal: a troca é numérica ou de competência (delegado × escrivão × juiz). Na dúvida entre dois prazos, deixe em branco.",
  ],
  discursiva: {
    titulo: "Discursiva (tema do conteúdo programático)",
    estrutura: [
      "Introdução (3–4 linhas): defina o instituto cobrado e apresente, em uma frase, o que o texto vai abordar.",
      "Desenvolvimento 1 (6–8 linhas): primeiro aspecto do comando — conceito, base legal (cite a lei e o artigo quando souber) e características.",
      "Desenvolvimento 2 (6–8 linhas): segundo aspecto — procedimento, prazos e quem faz o quê (destaque o papel do escrivão quando couber).",
      "Desenvolvimento 3 (6–8 linhas): terceiro aspecto — limites, garantias do investigado ou consequências do descumprimento.",
      "Conclusão (2–3 linhas): retome o ponto central sem trazer informação nova.",
      "Confira no edital o limite de linhas e os critérios de correção da discursiva: o app não tem esses dados.",
      "O CEBRASPE corrige primeiro a ABORDAGEM de cada aspecto do comando: responda a todos, na ordem pedida, com um parágrafo para cada. Linguagem técnica, sem opinião pessoal.",
    ],
    temas: [
      "Inquérito policial: natureza, características, prazos e arquivamento",
      "Prisão em flagrante: espécies, lavratura do auto, nota de culpa e comunicação",
      "Prisão preventiva × prisão temporária: requisitos, prazos e cabimento",
      "Cadeia de custódia da prova (CPP, arts. 158-A a 158-F)",
      "Atos administrativos: atributos, vícios, anulação e revogação",
      "Inviolabilidade de domicílio e prova ilícita (CF, art. 5º)",
      "Lei Maria da Penha: medidas protetivas de urgência e o papel da autoridade policial",
      "Crimes contra a Administração Pública praticados por funcionário público",
      "Deveres, proibições e penalidades do policial civil no Estatuto da PC-AL",
      "Garantias do preso: uso de algemas (SV 11), comunicação da prisão e audiência de custódia",
      "Lei Orgânica Nacional das Polícias Civis (Lei 14.735/2023): princípios e atribuições",
    ],
  },
};
