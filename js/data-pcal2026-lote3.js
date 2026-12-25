/* =====================================================================
   QUESTLAB — Expansão Edital PC-AL 2026 (Lote 3)
   Preenche lacunas reais do programa de Agente/Escrivão detectadas no
   cruzamento com a prova oficial CESPE (PC-AL 2022):
     • Direito Penal — Crimes contra a pessoa (edital, item 2)
     • Direito Penal — Crimes contra o patrimônio (edital, item 3)
     • Processo Penal — Modalidades de prisão em flagrante (art. 302 CPP)
   Todas INÉDITAS, no estilo CEBRASPE, fundamentadas em legislação
   vigente e jurisprudência consolidada (STF/STJ). Não reproduzem
   questões oficiais — usam apenas os PADRÕES e TEMAS da banca.
   ===================================================================== */

const QUESTOES_PCAL_LOTE3 = [

  /* ============ DIREITO PENAL — CRIMES CONTRA A PESSOA ============ */
  {
    id: "DP-013", disciplina: "Direito Penal", assunto: "Crimes contra a pessoa", subassunto: "Dolo eventual × culpa consciente",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (edital PC-AL 2026)",
    tipo: "CE", dificuldade: 3, tempoIdealSeg: 50, probReaparecer: 0.85,
    enunciado: "No dolo eventual, o agente prevê o resultado e, embora não o queira diretamente, assume o risco de produzi-lo; já na culpa consciente, o agente também prevê o resultado, mas acredita sinceramente que este não ocorrerá.",
    gabarito: "C", pegadinha: "literalidade", palavraChave: "assume o risco",
    cognitivo: {
      motivo: "Distinguir dolo eventual (art. 18, I, 2ª parte) de culpa consciente (art. 18, II) — divisor clássico em homicídios de trânsito.",
      palavraCritica: "assume o risco × acredita que não ocorrerá",
    },
    comentario: {
      resolucao: "CERTO. CP, art. 18: no dolo eventual (I) o agente assume o risco de produzir o resultado; na culpa consciente (II) prevê o resultado mas confia que não se produzirá. A previsão é comum aos dois — o que muda é a aceitação (consentimento no resultado).",
      fundamento: "CP, art. 18, I e II.",
      macete: "Fórmula de Frank: 'seja como for, dê no que der, não deixo de agir' = dolo eventual.",
      erroComum: "Achar que só o dolo eventual prevê o resultado — a culpa consciente também prevê.",
      comoBancaPensa: "Par espelhado de elementos subjetivos: a banca troca a atitude psíquica mantendo a previsão."
    }
  },
  {
    id: "DP-014", disciplina: "Direito Penal", assunto: "Crimes contra a pessoa", subassunto: "Lesão corporal seguida de morte",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (edital PC-AL 2026)",
    tipo: "CE", dificuldade: 3, tempoIdealSeg: 45, probReaparecer: 0.75,
    enunciado: "A lesão corporal seguida de morte é crime preterdoloso, no qual há dolo na conduta antecedente (lesão) e culpa quanto ao resultado mais grave (morte); por essa razão, não se admite a forma tentada.",
    gabarito: "C", pegadinha: "literalidade", palavraChave: "preterdoloso",
    cognitivo: {
      motivo: "Cobrar a natureza preterdolosa do art. 129, § 3º, e a incompatibilidade com a tentativa.",
      palavraCritica: "dolo na lesão + culpa na morte",
    },
    comentario: {
      resolucao: "CERTO. CP, art. 129, § 3º: crime preterdoloso — dolo na lesão e culpa na morte. Como a tentativa exige dolo quanto ao resultado não alcançado, e a morte aqui é culposa, não se admite a forma tentada.",
      fundamento: "CP, art. 129, § 3º; art. 19 (responsabilidade pelo resultado agravador só a título de culpa, no mínimo).",
      macete: "Bateu para machucar e a vítima morreu sem querer = lesão seguida de morte, não homicídio.",
      erroComum: "Tratar o resultado morte como doloso e enquadrar em homicídio.",
      comoBancaPensa: "Crimes qualificados pelo resultado são terreno fértil para trocar preterdolo por dolo direto."
    }
  },

  /* ============ DIREITO PENAL — CRIMES CONTRA O PATRIMÔNIO ============ */
  {
    id: "DP-015", disciplina: "Direito Penal", assunto: "Crimes contra o patrimônio", subassunto: "Roubo próprio × impróprio",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (edital PC-AL 2026); reescrito na calibragem de 10/2026: uma palavra da fonte trocada, gabarito passou a ERRADO",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 40, probReaparecer: 0.85,
    enunciado: "Configura roubo próprio a conduta do agente que, logo depois de subtraída a coisa, emprega violência contra pessoa a fim de assegurar a impunidade do crime ou a detenção da coisa para si.",
    gabarito: "E", pegadinha: "literalidade", palavraChave: "roubo próprio",
    cognitivo: {
      motivo: "Distinguir roubo próprio de impróprio.",
      palavraCritica: "roubo impróprio",
    },
    comentario: {
      resolucao: "ERRADO. A conduta descrita — violência empregada LOGO DEPOIS da subtração, para garantir a impunidade ou a detenção da coisa — é o roubo IMPRÓPRIO (CP, art. 157, § 1º). No roubo próprio (caput), a violência ou grave ameaça é meio para a subtração, vindo antes ou durante ela.",
      fundamento: "CP, art. 157, caput e § 1º.",
      macete: "Próprio: violência para subtrair. Impróprio: subtrai e depois agride para garantir.",
      erroComum: "Não olhar o momento da violência.",
      comoBancaPensa: "Mantém a definição e troca o nome do instituto."
    }
  },
  {
    id: "DP-016", disciplina: "Direito Penal", assunto: "Crimes contra o patrimônio", subassunto: "Consumação do roubo",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (edital PC-AL 2026)",
    tipo: "CE", dificuldade: 3, tempoIdealSeg: 45, probReaparecer: 0.8,
    enunciado: "Segundo o STJ, o crime de roubo somente se consuma quando o agente obtém a posse mansa, pacífica e desvigiada da coisa subtraída, fora da esfera de vigilância da vítima.",
    gabarito: "E", pegadinha: "exigencia-inexistente", palavraChave: "posse mansa, pacífica e desvigiada",
    cognitivo: {
      motivo: "Cobrar a Súmula 582 do STJ — teoria da apprehensio/amotio.",
      palavraCritica: "somente ... posse mansa e pacífica",
    },
    comentario: {
      resolucao: "ERRADO. Súmula 582/STJ: consuma-se o roubo com a inversão da posse mediante violência ou grave ameaça, ainda que por breve tempo e em seguida à perseguição imediata, sendo PRESCINDÍVEL a posse mansa e pacífica ou desvigiada. Adota-se a teoria da apprehensio (amotio).",
      fundamento: "CP, art. 157; Súmula 582/STJ.",
      jurisprudencia: "STF, RE 102.490 (teoria da apprehensio) — mesma lógica aplicada ao furto.",
      macete: "Inverteu a posse = consumou. Não precisa 'fugir tranquilo' com o objeto.",
      erroComum: "Aplicar a teoria da ablatio (posse desvigiada), superada pela jurisprudência.",
      comoBancaPensa: "Momento consumativo + súmula = a banca insere o requisito antigo para induzir o erro."
    }
  },
  {
    id: "DP-017", disciplina: "Direito Penal", assunto: "Crimes contra o patrimônio", subassunto: "Extorsão × roubo",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (edital PC-AL 2026)",
    tipo: "CE", dificuldade: 3, tempoIdealSeg: 45, probReaparecer: 0.75,
    enunciado: "A extorsão é crime formal, consumando-se independentemente da obtenção da vantagem econômica indevida, bastando o constrangimento da vítima, mediante violência ou grave ameaça, a fazer, tolerar que se faça ou deixar de fazer alguma coisa.",
    gabarito: "C", pegadinha: "juris-mais-lei", palavraChave: "independentemente da obtenção",
    cognitivo: {
      motivo: "Cobrar a natureza formal da extorsão (Súmula 96 STJ) e o critério que a separa do roubo.",
      palavraCritica: "independentemente da obtenção",
    },
    comentario: {
      resolucao: "CERTO. CP, art. 158; Súmula 96/STJ: 'O crime de extorsão consuma-se independentemente da obtenção da vantagem indevida.' É crime formal. Diferencia-se do roubo porque, na extorsão, a conduta da vítima é imprescindível (ela é constrangida a colaborar).",
      fundamento: "CP, art. 158; Súmula 96/STJ.",
      macete: "Sequestro relâmpago com a vítima sacando dinheiro no caixa = extorsão (art. 158, § 3º), não roubo.",
      erroComum: "Exigir a efetiva obtenção da vantagem (tratar como crime material).",
      comoBancaPensa: "Momento consumativo de crime formal é a pegadinha recorrente da banca."
    }
  },
  {
    id: "DP-018", disciplina: "Direito Penal", assunto: "Crimes contra o patrimônio", subassunto: "Estelionato — ação penal",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (edital PC-AL 2026)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 40, probReaparecer: 0.85,
    /* QUESTÃO INVERTIDA PELA LEI 15.397/2026, apontada por um leitor.
       Ela era CERTA e cobrava a regra do Pacote Anticrime. O art. 3º da
       Lei nº 15.397, de 30/04/2026 (publicada em 04/05/2026, vigência
       imediata), REVOGOU o § 5º do art. 171 — e o estelionato voltou a ser
       de ação penal pública incondicionada.

       A data importa duas vezes: a lei é anterior à data de corte do
       edital (02/07/2026), então é ela que a prova cobra; e, por ser
       novatio legis in pejus, não retroage — para fatos até 04/05/2026 a
       representação continua exigida. */
    enunciado: "A ação penal no crime de estelionato é, em regra, pública condicionada à representação do ofendido, salvo quando a vítima for a Administração Pública, criança ou adolescente, pessoa idosa ou vulnerável, entre outras hipóteses legais.",
    gabarito: "E", pegadinha: "literalidade", palavraChave: "condicionada à representação",
    vigencia: "revogada",
    vigenciaNota: "O § 5º do art. 171 do CP, que exigia representação, foi REVOGADO pelo art. 3º da Lei nº 15.397/2026. A regra da representação valeu de 2019 até 4 de maio de 2026.",
    cognitivo: {
      motivo: "Cobrar a revogação do art. 171, § 5º, do CP pela Lei 15.397/2026 — alteração dentro da janela do edital.",
      palavraCritica: "condicionada à representação",
    },
    comentario: {
      resolucao: "ERRADO — hoje. O art. 3º da Lei nº 15.397/2026 REVOGOU o § 5º do art. 171 do CP, e o estelionato voltou a ser crime de AÇÃO PENAL PÚBLICA INCONDICIONADA: o Ministério Público age independentemente da vontade da vítima. O item reproduz a regra que vigorou entre a Lei 13.964/2019 (Pacote Anticrime) e 4 de maio de 2026 — correta ontem, falsa agora. Vale para todas as modalidades, inclusive a fraude eletrônica do § 2º-A.",
      fundamento: "CP, art. 171, § 5º, REVOGADO pelo art. 3º da Lei nº 15.397, de 30/04/2026 (DOU de 04/05/2026, vigência na publicação).",
      jurisprudencia: "Como a revogação prejudica o réu (novatio legis in pejus), não retroage: para fatos praticados antes de 04/05/2026 a representação continua sendo condição de procedibilidade.",
      macete: "Linha do tempo do estelionato: incondicionada até 2019 → condicionada de 2019 a 04/05/2026 → incondicionada de novo. A regra da representação durou sete anos.",
      erroComum: "Responder pelo Pacote Anticrime, que foi a regra por sete anos e está em todo material anterior a maio de 2026.",
      comoBancaPensa: "Lei nova dentro da janela do edital, que INVERTE o gabarito de questões antigas — é o material de prova mais barato que existe para a banca."
    }
  },

  /* ============ PROCESSO PENAL — PRISÃO EM FLAGRANTE ============ */
  {
    id: "PP-010", disciplina: "Processo Penal", assunto: "Prisão em flagrante", subassunto: "Modalidades (art. 302)",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (edital PC-AL 2026)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 40, probReaparecer: 0.9,
    enunciado: "Considera-se em flagrante próprio o agente que é perseguido, logo após a prática do delito, pela autoridade, pelo ofendido ou por qualquer pessoa, em situação que faça presumir ser ele o autor da infração.",
    gabarito: "E", pegadinha: "troca-conceito", palavraChave: "perseguido, logo após",
    cognitivo: {
      motivo: "Distinguir as modalidades do art. 302 do CPP — próprio, impróprio e presumido.",
      palavraCritica: "perseguido, logo após = impróprio (não próprio)",
    },
    comentario: {
      resolucao: "ERRADO. A situação descrita (perseguido, logo após, em presunção de autoria) é o flagrante IMPRÓPRIO (quase-flagrante), do art. 302, III, do CPP. O flagrante próprio (I e II) ocorre quando o agente está cometendo ou acaba de cometer a infração.",
      fundamento: "CPP, art. 302, I a IV.",
      macete: "III é 'imPRÓPRIO' porque não é mais no ato — a pessoa já foge e é perseguida.",
      erroComum: "Trocar as modalidades (próprio × impróprio × presumido).",
      comoBancaPensa: "Definição correta com o rótulo trocado é a pegadinha clássica em flagrante."
    }
  },
  {
    id: "PP-011", disciplina: "Processo Penal", assunto: "Prisão em flagrante", subassunto: "Flagrante preparado × esperado",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (edital PC-AL 2026)",
    tipo: "CE", dificuldade: 3, tempoIdealSeg: 45, probReaparecer: 0.85,
    enunciado: "Conforme entendimento sumulado do STF, não há crime quando a preparação do flagrante pela polícia torna impossível a sua consumação, hipótese em que se configura crime impossível.",
    gabarito: "C", pegadinha: "juris-mais-lei", palavraChave: "torna impossível a consumação",
    cognitivo: {
      motivo: "Cobrar a Súmula 145 do STF (flagrante preparado/provocado = crime impossível) e a distinção do flagrante esperado.",
      palavraCritica: "preparação pela polícia torna impossível a consumação",
    },
    comentario: {
      resolucao: "CERTO. Súmula 145/STF: 'Não há crime, quando a preparação do flagrante pela polícia torna impossível a sua consumação.' É o flagrante preparado (provocado) — crime impossível (CP, art. 17). Diferente é o flagrante esperado, em que a polícia apenas aguarda a ação já em curso: este é válido.",
      fundamento: "Súmula 145/STF; CP, art. 17.",
      macete: "Polícia que arma toda a cena e impede o crime = preparado (nulo). Polícia de tocaia = esperado (válido).",
      erroComum: "Confundir preparado (inválido) com esperado (válido).",
      comoBancaPensa: "Par espelhado preparado × esperado: a banca troca qual deles vicia o flagrante."
    }
  },
  {
    id: "PP-012", disciplina: "Processo Penal", assunto: "Prisão em flagrante", subassunto: "Crime permanente",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (edital PC-AL 2026)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 40, probReaparecer: 0.85,
    enunciado: "Nos crimes permanentes, considera-se o agente em situação de flagrância enquanto não cessar a permanência, razão pela qual é lícito o ingresso domiciliar, a qualquer hora do dia ou da noite, para fazer cessar a prática, como no caso do tráfico de drogas na modalidade 'ter em depósito'.",
    gabarito: "C", pegadinha: "literalidade", palavraChave: "enquanto não cessar a permanência",
    cognitivo: {
      motivo: "Cobrar o art. 303 do CPP e a relação com a inviolabilidade domiciliar (art. 5º, XI, CF).",
      palavraCritica: "enquanto não cessar a permanência",
    },
    comentario: {
      resolucao: "CERTO. CPP, art. 303: nas infrações permanentes, o agente está em flagrante enquanto não cessar a permanência. Como o flagrante autoriza o ingresso domiciliar a qualquer hora (CF, art. 5º, XI), é lícito entrar para fazer cessar o tráfico na modalidade permanente ('ter em depósito', 'guardar').",
      fundamento: "CPP, art. 303; CF, art. 5º, XI; Lei 11.343/2006, art. 33.",
      jurisprudencia: "STF, RE 603.616: exige fundadas razões, justificadas a posteriori, da situação de flagrância.",
      macete: "Droga guardada em casa = crime permanente = flagrante o tempo todo = pode entrar, com fundadas razões.",
      erroComum: "Exigir mandado ou restringir ao dia, ignorando a natureza permanente.",
      comoBancaPensa: "Cruza CPP (art. 303) com CF (art. 5º, XI) — o padrão 'lei + Constituição' favorito da banca."
    }
  },
  {
    id: "PP-013", disciplina: "Processo Penal", assunto: "Prisão em flagrante", subassunto: "Audiência de custódia",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (edital PC-AL 2026)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 40, probReaparecer: 0.85,
    enunciado: "Recebido o auto de prisão em flagrante, o juiz deverá promover a audiência de custódia, com a apresentação do preso, no prazo máximo de setenta e duas horas contadas da prisão.",
    gabarito: "E", pegadinha: "troca-numerica", palavraChave: "setenta e duas horas",
    cognitivo: {
      motivo: "Cobrar o prazo da audiência de custódia (art. 310 do CPP).",
      palavraCritica: "setenta e duas horas (o correto é 24)",
    },
    comentario: {
      resolucao: "ERRADO. CPP, art. 310: o juiz deve promover a audiência de custódia em até 24 (vinte e quatro) horas após a prisão, com a apresentação do preso, ocasião em que decidirá pelo relaxamento, conversão em preventiva, concessão de liberdade (com ou sem cautelares) ou fiança. Desde a Lei 15.358/2026, a audiência é por videoconferência, em tempo real; a presencial ficou para força maior, por decisão justificada.",
      fundamento: "CPP, art. 310, caput e § 13 (Lei 15.358/2026).",
      macete: "Custódia = 24h. É um dos números mais cobrados do CPP em provas policiais.",
      erroComum: "Trocar 24h por 48h ou 72h.",
      comoBancaPensa: "Números do CPP são o alvo preferido da troca numérica."
    }
  },
];

QUESTOES.push(...QUESTOES_PCAL_LOTE3);
