/* =====================================================================
   QUESTLAB — Caderno diagnóstico: PC-PE 2023, Agente de Polícia (Cebraspe)

   A prova objetiva real aplicada em 25/2/2024: 60 questões de múltipla
   escolha A–E, na ordem do caderno. 7 foram anuladas no gabarito
   definitivo (questões 4, 14, 25, 35, 40, 47, 54) e ficam de fora; na prova
   valeram ponto para todos, e a tela de resultado soma esses 7 pontos
   para comparar com as notas de 2023. Restam 53 questões.

   Enunciados e alternativas: caderno oficial (Cebraspe, arquivo com
   justificativas). Gabarito: DEFINITIVO, que alterou as questões 48 (A→C)
   e 49 (B→C). Questões com imagem (37, 55) ou fórmula (56, 57, 59) foram
   transcritas à mão do PDF; a 55 não precisa do gráfico (os valores estão
   no texto). Comentários do QuestLab, escritos a partir das justificativas
   oficiais do Cebraspe.

   RESERVADO: `caderno` tira estas questões do Banco, do Simulado, da
   prova livre e oficial, da revisão e da questão do dia (ver
   questaoReservada em js/engine.js). Elas só aparecem no Modo Prova,
   modelo "Caderno PC-PE 2023", para que o diagnóstico seja feito sem ter
   visto as questões antes.

   Fonte e medição: material/PC-PE-2023-prova/MEDICAO.md.
   Gerado por material/PC-PE-2023-prova/caderno/gerar.py (spec.py).
   ===================================================================== */

const QUESTOES_PCPE2023_CADERNO_AGENTE = [
  {
    "id": "PCPE23A-01",
    "disciplina": "Legislação Estadual (PE)",
    "assunto": "Constituição de PE (arts. 101 a 105-B)",
    "subassunto": "Caderno PC-PE 2023, questão 1",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 1; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 1,
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.7,
    "enunciado": "De acordo com a Constituição do Estado de Pernambuco, os municípios",
    "alternativas": [
      "deverão constituir guardas municipais destinadas à preservação da ordem pública.",
      "deverão constituir guardas municipais destinadas ao policiamento ostensivo.",
      "deverão constituir guardas municipais destinadas à preservação de seus bens.",
      "poderão constituir guardas municipais destinadas à preservação da ordem pública.",
      "poderão constituir guardas municipais destinadas à preservação de seus bens."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "poderão",
    "cognitivo": {
      "motivo": "Lembrar que a guarda municipal é facultativa e protege bens, serviços e instalações do município.",
      "palavraCritica": "poderão / seus bens"
    },
    "comentario": {
      "resolucao": "E. O art. 105-B da Constituição de PE diz que os municípios PODERÃO constituir guardas municipais para prevenção, proteção e preservação de seus bens, serviços e instalações, observada a lei federal. A, B e C trocam 'poderão' por 'deverão'; A, B e D trocam o objeto do art. 105-B (bens, serviços e instalações) por ordem pública ou policiamento ostensivo. Atualização: em 2025 o STF (RE 608.588, Tema 656) admitiu ações de segurança urbana pela guarda, inclusive policiamento ostensivo e comunitário, sem funções de polícia judiciária. A questão cobra a letra da Constituição de PE.",
      "fundamento": "Constituição do Estado de Pernambuco, art. 105-B (espelha o art. 144, § 8º, da CF).",
      "macete": "Na letra da Constituição (CE-PE, art. 105-B; CF, art. 144, § 8º), a guarda é facultativa ('poderão') e protege bens, serviços e instalações.",
      "erroComum": "Marcar D por lembrar que a guarda hoje também atua na segurança urbana: a pergunta é pela letra da Constituição de PE.",
      "comoBancaPensa": "Cruza dois eixos (deverão x poderão; bens x ordem pública) e só uma combinação bate com a lei."
    }
  },
  {
    "id": "PCPE23A-02",
    "disciplina": "Legislação Estadual (PE)",
    "assunto": "Lei 6.425/1972 — Estatuto do Policial Civil",
    "subassunto": "Caderno PC-PE 2023, questão 2",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 2; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 2,
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 150,
    "probReaparecer": 0.7,
    "enunciado": "Carlos, Gabriel e Juan são policiais civis do estado de Pernambuco e estão respondendo a processo disciplinar pelas seguintes razões: Carlos abandonou o cargo; Gabriel aplicou irregularmente dinheiro público no exercício da função; e Juan participou de manifestações contra atos da administração pública em geral. Nenhum dos três é reincidente nas citadas condutas. Nessa situação hipotética, conforme as disposições da Lei n.º 6.425/1972 (Estatuto do Policial Civil), a pena de demissão é aplicável a",
    "alternativas": [
      "Carlos, Gabriel e Juan.",
      "Carlos e Juan, somente.",
      "Gabriel e Carlos, somente.",
      "Gabriel, somente.",
      "Juan, somente."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "demissão",
    "cognitivo": {
      "motivo": "Saber quais condutas o art. 49 do Estatuto pune com demissão.",
      "palavraCritica": "manifestações contra atos da administração"
    },
    "comentario": {
      "resolucao": "C. O art. 49 da Lei 6.425/1972 prevê demissão para abandono do cargo (III) e aplicação irregular de dinheiros públicos (VI). A participação de Juan em manifestação contra atos da administração não está entre as hipóteses de demissão do art. 49; sem reincidência, ele não é demitido.",
      "fundamento": "Lei estadual 6.425/1972 (Estatuto do Policial Civil de PE), arts. 31 e 49.",
      "macete": "Demissão direta: abandono, dinheiro público mal aplicado. Manifestação = transgressão, não demissão (sem reincidência).",
      "erroComum": "Marcar A, achando que toda transgressão do art. 31 leva à demissão.",
      "comoBancaPensa": "Mistura condutas graves com uma transgressão menor e pergunta quem leva a pena máxima."
    }
  },
  {
    "id": "PCPE23A-03",
    "disciplina": "Legislação Estadual (PE)",
    "assunto": "Lei 6.123/1968 — Estatuto do Servidor de PE",
    "subassunto": "Caderno PC-PE 2023, questão 3",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 3; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 3,
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.7,
    "enunciado": "Suponha que um funcionário público civil do estado de Pernambuco tenha sido demitido ilegalmente do serviço público e, por decisão judicial, reingressado no serviço público. Nessa situação hipotética, o seu reingresso denomina-se",
    "alternativas": [
      "reversão, fazendo ele jus ao ressarcimento das vantagens ligadas ao cargo.",
      "reversão, não fazendo ele jus ao ressarcimento das vantagens ligadas ao cargo.",
      "reintegração, não fazendo ele jus ao ressarcimento das vantagens ligadas ao cargo.",
      "reintegração, fazendo ele jus ao ressarcimento das vantagens ligadas ao cargo.",
      "recondução, não fazendo ele jus ao ressarcimento das vantagens ligadas ao cargo."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "reintegração",
    "cognitivo": {
      "motivo": "Distinguir as formas de reingresso: reintegração, reversão, recondução.",
      "palavraCritica": "demitido ilegalmente / ressarcimento"
    },
    "comentario": {
      "resolucao": "D. Pelo art. 66 da Lei 6.123/1968, reintegração é o reingresso do funcionário demitido ou exonerado ilegalmente, COM ressarcimento das vantagens do cargo. Reversão é a volta do aposentado; recondução é o retorno ao cargo anterior (inabilitação em estágio ou reintegração de outro). (Recondução é instituto do regime federal, Lei 8.112/1990, art. 29.)",
      "fundamento": "Lei estadual 6.123/1968 (Estatuto dos Funcionários Públicos Civis de PE), art. 66.",
      "macete": "ReINTEGRAção = volta INTEGRAL (cargo + vantagens) de quem saiu por ato ilegal.",
      "erroComum": "Escolher C: acertar o nome e errar o ressarcimento.",
      "comoBancaPensa": "Duas variáveis em cada alternativa: nome do instituto e direito ao ressarcimento."
    }
  },
  {
    "id": "PCPE23A-05",
    "disciplina": "Direito Constitucional",
    "assunto": "Princípios fundamentais e direitos fundamentais",
    "subassunto": "Caderno PC-PE 2023, questão 5",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 5; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 5,
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 210,
    "probReaparecer": 0.7,
    "enunciado": "Com fundamento na Constituição Federal de 1988 (CF) e na doutrina majoritária em matéria constitucional, julgue os itens a seguir.\nI A dignidade da pessoa humana e a promoção do bem de todos, sem preconceitos de origem, raça, sexo, cor, idade e quaisquer outras formas de discriminação, são princípios fundamentais previstos na CF.\nII O poder constituinte originário é caracterizado pela momentaneidade, já que se exaure após estabelecida a Constituição de um país.\nIII A norma constitucional que dispõe sobre a identificação criminal do civilmente identificado tem aplicabilidade indireta, mediata e reduzida.\nIV A CF veda, expressa e integralmente, a retroatividade da lei penal.\nV Será declarada a perda da nacionalidade do brasileiro que fizer pedido expresso nesse sentido perante autoridade brasileira competente, ressalvadas situações que acarretem apatridia.\nAssinale a opção correta.",
    "alternativas": [
      "Apenas os itens I e V estão certos.",
      "Apenas os itens II e IV estão certos.",
      "Apenas os itens I, III e V estão certos.",
      "Apenas os itens II, III e IV estão certos.",
      "Todos os itens estão certos."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "momentaneidade",
    "cognitivo": {
      "motivo": "Julgar cinco afirmativas de teoria da constituição e direitos fundamentais.",
      "palavraCritica": "momentaneidade / veda integralmente"
    },
    "comentario": {
      "resolucao": "A (I e V). I certo: dignidade (art. 1º, III) e promoção do bem de todos sem preconceitos (art. 3º, IV) estão nos princípios fundamentais. II errado: o poder constituinte originário é permanente; não se esgota ao criar a Constituição. III errado: a regra do civilmente identificado (art. 5º, LVIII) tem eficácia contida, não limitada ('salvo nas hipóteses previstas em lei'). IV errado: a lei penal retroage para beneficiar o réu (art. 5º, XL). V certo: perde a nacionalidade quem pede expressamente, ressalvada a apatridia (art. 12, § 4º, II, com a EC 131/2023).",
      "fundamento": "CF, arts. 1º, III; 3º, IV; 5º, XL e LVIII; 12, § 4º, II (EC 131/2023).",
      "macete": "Originário: inicial, ilimitado, incondicionado e PERMANENTE. Lei penal: retroage para beneficiar.",
      "erroComum": "Aceitar IV por lembrar só da irretroatividade da lei penal mais grave.",
      "comoBancaPensa": "Insere uma palavra absoluta ('integralmente') e um atributo trocado ('momentaneidade') entre itens verdadeiros."
    }
  },
  {
    "id": "PCPE23A-06",
    "disciplina": "Direito Constitucional",
    "assunto": "Organização do Estado e servidores da segurança",
    "subassunto": "Caderno PC-PE 2023, questão 6",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 6; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 6,
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 180,
    "probReaparecer": 0.7,
    "enunciado": "Julgue os seguintes itens, com base no texto da CF vigente e na jurisprudência do Supremo Tribunal Federal (STF).\nI A organização político-administrativa do Brasil compreende a União, os estados, o Distrito Federal e os municípios, todos dotados de autonomia, nos termos da CF.\nII É vedado ao estado de Pernambuco estabelecer idade e tempo de contribuição diferenciados para aposentadoria dos ocupantes dos cargos de agente e de escrivão da Polícia Civil de Pernambuco.\nIII Segundo o STF, o exercício do direito de greve, sob qualquer forma ou modalidade, é vedado aos policiais civis e a todos os servidores públicos que atuem diretamente na área de segurança pública.\nAssinale a opção correta.",
    "alternativas": [
      "Apenas o item I está certo.",
      "Apenas o item II está certo.",
      "Apenas os itens I e III estão certos.",
      "Apenas os itens II e III estão certos.",
      "Todos os itens estão certos."
    ],
    "gabarito": "C",
    "pegadinha": "literalidade",
    "palavraChave": "é vedado",
    "cognitivo": {
      "motivo": "Lembrar a autonomia dos entes, a aposentadoria especial de policiais e a vedação de greve na segurança pública.",
      "palavraCritica": "É vedado ao estado"
    },
    "comentario": {
      "resolucao": "C (I e III). I certo: União, estados, DF e municípios são autônomos (art. 18). II errado: o art. 40, § 4º-B, permite que lei complementar do ente fixe idade e tempo de contribuição diferenciados para policiais civis. III certo: o STF (ARE 654.432, Tema 541) fixou que o exercício do direito de greve, sob qualquer forma, é vedado aos policiais civis e a todos os servidores que atuem diretamente na segurança pública.",
      "fundamento": "CF, arts. 18 e 40, § 4º-B (EC 103/2019); STF, ARE 654.432, Tema 541.",
      "macete": "Policial: aposentadoria diferenciada PODE (LC do ente); greve NÃO pode (STF).",
      "erroComum": "Marcar A por achar que a vedação de greve 'sob qualquer forma' é exagero da banca.",
      "comoBancaPensa": "Inverte uma permissão constitucional ('é vedado' no lugar de 'poderão') e cobra a tese do STF com a redação literal, que tem um absoluto verdadeiro ('sob qualquer forma')."
    }
  },
  {
    "id": "PCPE23A-07",
    "disciplina": "Direito Constitucional",
    "assunto": "Poderes Legislativo, Executivo e Judiciário",
    "subassunto": "Caderno PC-PE 2023, questão 7",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 7; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 7,
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 180,
    "probReaparecer": 0.7,
    "enunciado": "Julgue os itens que se seguem, referentes aos Poderes Executivo, Legislativo e Judiciário.\nI No âmbito federal, o Poder Legislativo é exercido pelo Congresso Nacional, cujos membros são eleitos segundo o princípio majoritário, para mandato de quatro anos.\nII Em caso de impedimento do presidente e do vice-presidente da República, ou na vacância dos respectivos cargos, serão chamados ao exercício da Presidência, sucessivamente, o presidente da Câmara dos Deputados, o do Senado Federal e o do STF.\nIII O Conselho Nacional de Justiça e o Superior Tribunal de Justiça Desportiva são órgãos integrantes do Poder Judiciário.\nAssinale a opção correta.",
    "alternativas": [
      "Apenas o item I está certo.",
      "Apenas o item II está certo.",
      "Apenas os itens I e III estão certos.",
      "Apenas os itens II e III estão certos.",
      "Todos os itens estão certos."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "princípio majoritário",
    "cognitivo": {
      "motivo": "Conferir sistema eleitoral do Congresso, linha sucessória e órgãos do Judiciário.",
      "palavraCritica": "majoritário / quatro anos / Justiça Desportiva"
    },
    "comentario": {
      "resolucao": "B (só II). I errado: deputados são eleitos pelo sistema proporcional (art. 45) e só os senadores pelo majoritário, com mandato de oito anos (art. 46). II certo: sucessão do art. 80 (Câmara, Senado, STF). III errado: o CNJ integra o Judiciário (art. 92, I-A), mas a Justiça Desportiva é administrativa (art. 217, § 1º), fora do art. 92.",
      "fundamento": "CF, arts. 44 a 46, 80, 92 e 217, § 1º.",
      "macete": "Câmara = proporcional, 4 anos; Senado = majoritário, 8 anos. 'Justiça' Desportiva não é Judiciário.",
      "erroComum": "Aceitar III porque CNJ está certo e o resto da frase passa despercebido.",
      "comoBancaPensa": "Junta um órgão do Judiciário com outro que só tem o nome de 'Justiça'."
    }
  },
  {
    "id": "PCPE23A-08",
    "disciplina": "Direito Administrativo",
    "assunto": "Administração pública, serviços e contratos",
    "subassunto": "Caderno PC-PE 2023, questão 8",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 8; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 8,
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 210,
    "probReaparecer": 0.7,
    "enunciado": "Com fundamento na legislação vigente e na doutrina majoritária a respeito da administração pública, de serviços públicos e de contratos administrativos, julgue os próximos itens.\nI Em sentido subjetivo, formal ou orgânico, a expressão administração pública designa os entes que exercem a atividade administrativa, tais como pessoas jurídicas, órgãos e agentes públicos.\nII É corolário do princípio da supremacia do interesse público a previsão, em lei, de cláusulas exorbitantes aplicáveis aos contratos administrativos.\nIII É legítima a interrupção do fornecimento de energia elétrica por razões de ordem técnica, de segurança das instalações, ou, ainda, em virtude do inadimplemento do usuário, quando houver o devido aviso prévio pela concessionária sobre o possível corte no fornecimento do serviço.\nIV As polícias civis integram a administração pública indireta dos respectivos estados.\nEstão certos apenas os itens",
    "alternativas": [
      "I e III.",
      "I e IV.",
      "II e IV.",
      "I, II e III.",
      "II, III e IV."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "administração indireta",
    "cognitivo": {
      "motivo": "Julgar conceitos de administração, cláusulas exorbitantes, corte de serviço e posição das polícias civis.",
      "palavraCritica": "indireta"
    },
    "comentario": {
      "resolucao": "D (I, II e III). I certo: no sentido subjetivo (orgânico) a administração pública são as pessoas jurídicas, órgãos e agentes. II certo: as cláusulas exorbitantes decorrem da supremacia do interesse público. III certo: o corte por razão técnica, de segurança ou por inadimplemento, com aviso prévio, é legítimo (Lei 8.987/1995, art. 6º, § 3º; STJ). IV errado: polícia civil é órgão do estado, logo administração DIRETA. Obs.: no documento de justificativas do Cebraspe, o texto explicativo aparece sob a letra C, mas o gabarito oficial é D, coerente com o próprio texto.",
      "fundamento": "Lei 8.987/1995, art. 6º, § 3º; Decreto-Lei 200/1967, art. 4º; doutrina majoritária.",
      "macete": "Órgão não tem personalidade: polícia civil = administração direta do estado.",
      "erroComum": "Marcar E por achar que a polícia é autarquia.",
      "comoBancaPensa": "Três itens doutrinários verdadeiros e um que troca direta por indireta."
    }
  },
  {
    "id": "PCPE23A-09",
    "disciplina": "Direito Administrativo",
    "assunto": "Responsabilidade civil do Estado",
    "subassunto": "Caderno PC-PE 2023, questão 9",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 9; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 9,
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 180,
    "probReaparecer": 0.7,
    "enunciado": "Considerando as disposições da CF acerca da responsabilidade civil do Estado, julgue os itens a seguir.\nI As polícias civis responderão pelos danos que seus agentes, nessa qualidade, eventualmente causarem a terceiros.\nII O direito de regresso do Estado contra o responsável pelo dano é assegurado nos casos de dolo ou culpa do agente causador do dano.\nIII A responsabilidade civil por danos nucleares independe da existência de culpa.\nAssinale a opção correta.",
    "alternativas": [
      "Apenas o item I está certo.",
      "Apenas o item II está certo.",
      "Apenas os itens I e II estão certos.",
      "Apenas os itens II e III estão certos.",
      "Todos os itens estão certos."
    ],
    "gabarito": "D",
    "pegadinha": "troca-sujeito",
    "palavraChave": "polícias civis responderão",
    "cognitivo": {
      "motivo": "Ver quem responde pelo dano causado por policial e em que casos cabe regresso.",
      "palavraCritica": "As polícias civis responderão"
    },
    "comentario": {
      "resolucao": "D (II e III). I errado: quem responde é a pessoa jurídica de direito público (o estado), porque a polícia civil é órgão, sem personalidade jurídica (art. 37, § 6º). II certo: o regresso contra o agente exige dolo ou culpa. III certo: a responsabilidade civil por danos nucleares independe de culpa (art. 21, XXIII, d).",
      "fundamento": "CF, arts. 21, XXIII, d, e 37, § 6º.",
      "macete": "Órgão não responde: responde a pessoa jurídica. Regresso = dolo ou culpa.",
      "erroComum": "Aceitar I por ler 'polícias civis' como sinônimo do estado.",
      "comoBancaPensa": "Troca o sujeito responsável (órgão no lugar da pessoa jurídica)."
    }
  },
  {
    "id": "PCPE23A-10",
    "disciplina": "Direito Administrativo",
    "assunto": "Controle e princípios da administração",
    "subassunto": "Caderno PC-PE 2023, questão 10",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 10; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 10,
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 150,
    "probReaparecer": 0.7,
    "enunciado": "À luz da CF e da jurisprudência do STF, julgue os seguintes itens.\nI Os atos de improbidade administrativa importarão a suspensão dos direitos políticos, a perda da função pública, a indisponibilidade dos bens e o ressarcimento ao erário, na forma e gradação previstas em lei, sem prejuízo da ação penal cabível.\nII Os cargos, empregos e funções públicas são acessíveis aos estrangeiros, na forma da lei.\nIII A administração pública pode anular os próprios atos, quando eivados de vícios que os tornam ilegais, ou revogá-los, por motivo de conveniência ou oportunidade.\nAssinale a opção correta.",
    "alternativas": [
      "Apenas o item I está certo.",
      "Apenas o item III está certo.",
      "Apenas os itens I e II estão certos.",
      "Apenas os itens II e III estão certos.",
      "Todos os itens estão certos."
    ],
    "gabarito": "E",
    "pegadinha": "literalidade",
    "palavraChave": "estrangeiros",
    "cognitivo": {
      "motivo": "Lembrar o texto do art. 37 e a súmula da autotutela.",
      "palavraCritica": "estrangeiros, na forma da lei"
    },
    "comentario": {
      "resolucao": "E (todos). I certo: art. 37, § 4º (sanções da improbidade sem prejuízo da ação penal). II certo: art. 37, I, permite acesso de estrangeiros na forma da lei. III certo: autotutela — anular atos ilegais e revogar por conveniência e oportunidade (Súmula 473 do STF; Lei 9.784/1999, art. 53).",
      "fundamento": "CF, art. 37, I e § 4º; STF, Súmula 473.",
      "macete": "Estrangeiro pode ter cargo público 'na forma da lei'. Autotutela: anula (ilegal) ou revoga (mérito).",
      "erroComum": "Desconfiar do item II e marcar C ou A.",
      "comoBancaPensa": "Itens com texto quase literal; o candidato duvida do que é verdadeiro por soar amplo."
    }
  },
  {
    "id": "PCPE23A-11",
    "disciplina": "Direito Penal",
    "assunto": "Furto noturno (Tema 1.144 do STJ)",
    "subassunto": "Caderno PC-PE 2023, questão 11",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 11; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 11,
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 180,
    "probReaparecer": 0.7,
    "enunciado": "Durante a noite, uma pessoa adentrou clandestinamente em uma loja que comercializa aparelhos eletrônicos e subtraiu diversos celulares, mas foi detida em flagrante pela polícia. A partir dessa situação hipotética, assinale a opção correta em relação à causa de aumento de pena no caso de furto noturno, à luz do entendimento consolidado pelo Superior Tribunal de Justiça (STJ).",
    "alternativas": [
      "O fato de a ação delitiva ter ocorrido em estabelecimento comercial enseja, por si só, o aumento da pena aplicável ao furto noturno.",
      "A presença de outra pessoa dentro do estabelecimento comercial no momento da ação delituosa seria causa de aumento de pena relativa ao furto noturno.",
      "Para a incidência de causa de aumento de pena relativa ao furto noturno, é imprescindível a comprovação de falta de iluminação adequada no local de ocorrência do delito.",
      "Para a incidência de causa de aumento de pena relativa ao furto noturno, é preciso representação da vítima.",
      "A ocorrência do furto à noite e em situação de repouso configura causa de aumento de pena relativa ao furto noturno, independentemente de o local estar ou não habitado."
    ],
    "gabarito": "E",
    "pegadinha": "exigencia-inexistente",
    "palavraChave": "repouso noturno",
    "cognitivo": {
      "motivo": "Aplicar a tese repetitiva do STJ sobre o aumento do furto noturno.",
      "palavraCritica": "independentemente de o local estar ou não habitado"
    },
    "comentario": {
      "resolucao": "E. No Tema 1.144 (REsp 1.979.989/RS), o STJ fixou que basta o furto ocorrer à noite e em situação de repouso; é irrelevante se as vítimas dormiam e se o local era estabelecimento comercial, via pública, residência desabitada ou veículo. A erra porque o comércio, por si só, não gera o aumento; B e C criam exigências que o tribunal afastou (presença de pessoa, falta de iluminação). D erra porque o furto é de ação penal pública incondicionada (CP, art. 100): a majorante não depende de representação. Lembre também o Tema 1.087 do STJ: a majorante noturna não incide no furto qualificado (aqui não há qualificadora).",
      "fundamento": "CP, art. 155, § 1º; STJ, Tema 1.144 (REsp 1.979.989/RS, Terceira Seção, 2022).",
      "macete": "Repouso noturno: só 'noite + repouso'. Lugar e vítima acordada não importam.",
      "erroComum": "Marcar B ou C por acrescentar requisito que soa razoável.",
      "comoBancaPensa": "Inventa requisitos para o aumento e cobra a tese repetitiva do STJ."
    }
  },
  {
    "id": "PCPE23A-12",
    "disciplina": "Direito Penal",
    "assunto": "Abuso de autoridade (Lei 13.869/2019)",
    "subassunto": "Caderno PC-PE 2023, questão 12",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 12; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 12,
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 150,
    "probReaparecer": 0.7,
    "enunciado": "De acordo com a Lei n.º 13.869/2019, que dispõe acerca do abuso de autoridade, assinale a opção correta.",
    "alternativas": [
      "Divergência na interpretação de lei ou na avaliação de fatos e provas não configura abuso de autoridade.",
      "Para que agente público responda pelo crime de abuso de autoridade, é suficiente que sua conduta tenha sido praticada mediante dolo geral.",
      "O rol de sujeitos ativos do crime de abuso de autoridade estabelecido na citada lei é taxativo.",
      "Os sujeitos ativos do crime de abuso de autoridade são necessariamente servidores públicos, ocupantes de cargo efetivo.",
      "Os crimes previstos na lei citada são processados mediante ação penal pública condicionada à representação."
    ],
    "gabarito": "A",
    "pegadinha": "literalidade",
    "palavraChave": "divergência na interpretação",
    "cognitivo": {
      "motivo": "Lembrar o crime de hermenêutica e as regras gerais da Lei 13.869/2019.",
      "palavraCritica": "Divergência na interpretação"
    },
    "comentario": {
      "resolucao": "A. Art. 1º, § 2º: a divergência na interpretação de lei ou na avaliação de fatos e provas não configura abuso de autoridade. B errada: exige dolo específico (finalidade de prejudicar, beneficiar a si ou a terceiro, ou por capricho, § 1º). C errada: o rol do art. 2º é exemplificativo ('compreendendo, mas não se limitando'). D errada: não precisa ser servidor efetivo. E errada: a ação é pública incondicionada (art. 3º).",
      "fundamento": "Lei 13.869/2019, arts. 1º, §§ 1º e 2º, 2º e 3º.",
      "macete": "Abuso de autoridade: dolo ESPECÍFICO, ação INCONDICIONADA, rol EXEMPLIFICATIVO, interpretação divergente NÃO é crime.",
      "erroComum": "Marcar B por não lembrar do dolo específico.",
      "comoBancaPensa": "Cobra a letra da lei em cada alternativa trocando um detalhe técnico."
    }
  },
  {
    "id": "PCPE23A-13",
    "disciplina": "Direito Penal",
    "assunto": "Crimes contra a dignidade sexual",
    "subassunto": "Caderno PC-PE 2023, questão 13",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 13; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 13,
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 180,
    "probReaparecer": 0.7,
    "enunciado": "Marta, com 18 anos de idade, conheceu Jacinto em uma festa. Após algum tempo de conversa, Jacinto, simulando portar uma arma de fogo, constrangeu Marta fisicamente a fazer sexo oral, sem o consentimento dela. Acerca dessa situação hipotética, julgue os itens subsecutivos, considerando a legislação penal brasileira e o entendimento jurisprudencial do STJ.\nI O ato praticado por Jacinto configura apenas constrangimento ilegal, uma vez que não houve conjunção carnal.\nII Jacinto praticou o crime de importunação sexual.\nIII A simulação do porte de arma de fogo pode configurar grave ameaça para fins de estupro.\nAssinale a opção correta.",
    "alternativas": [
      "Apenas o item I está certo.",
      "Apenas o item II está certo.",
      "Apenas o item III está certo.",
      "Apenas os itens I e III estão certos.",
      "Apenas os itens II e III estão certos."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "simulando portar arma",
    "cognitivo": {
      "motivo": "Classificar o constrangimento a ato libidinoso com grave ameaça.",
      "palavraCritica": "apenas constrangimento ilegal / importunação"
    },
    "comentario": {
      "resolucao": "C (só III). I errado: desde a Lei 12.015/2009, estupro abrange conjunção carnal ou outro ato libidinoso (art. 213). II errado: o art. 215-A só se aplica 'se o ato não constitui crime mais grave'; com violência ou grave ameaça, o fato é estupro. III certo: o STJ admite que a simulação de arma, comprovada, configure grave ameaça (REsp 1.916.611/RJ).",
      "fundamento": "CP, arts. 213 e 215-A; STJ, REsp 1.916.611/RJ (2021).",
      "macete": "Estupro: violência ou grave ameaça + conjunção OU ato libidinoso. Importunação é subsidiária: só quando não há crime mais grave.",
      "erroComum": "Achar que sem conjunção carnal não há estupro (regra anterior a 2009).",
      "comoBancaPensa": "Oferece tipos mais leves para um fato que é estupro."
    }
  },
  {
    "id": "PCPE23A-15",
    "disciplina": "Direito Penal",
    "assunto": "Crimes contra a administração pública",
    "subassunto": "Caderno PC-PE 2023, questão 15",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 15; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 15,
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.7,
    "enunciado": "O agente de polícia Júlio, ao tomar conhecimento da prática de um furto qualificado, solicitou dinheiro a um suspeito, com a promessa de não incluir o nome deste no relatório oficial. Nessa situação hipotética, Júlio cometeu o crime de",
    "alternativas": [
      "concussão.",
      "corrupção passiva.",
      "peculato.",
      "prevaricação.",
      "emprego irregular de verbas ou rendas públicas."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "solicitou",
    "cognitivo": {
      "motivo": "Distinguir corrupção passiva de concussão e prevaricação.",
      "palavraCritica": "solicitou dinheiro"
    },
    "comentario": {
      "resolucao": "B. Solicitar vantagem indevida em razão da função é corrupção passiva (art. 317). Concussão (art. 316) é EXIGIR. Prevaricação (art. 319) é retardar ou deixar de praticar ato para satisfazer interesse ou sentimento pessoal, sem vantagem pedida ao particular. Peculato é apropriar-se ou desviar bem de que tem a posse.",
      "fundamento": "Código Penal, arts. 312, 316, 317 e 319.",
      "macete": "SOLICITAR/receber/aceitar = corrupção passiva; EXIGIR = concussão.",
      "erroComum": "Marcar A por associar policial pedindo dinheiro a concussão.",
      "comoBancaPensa": "Usa o verbo do tipo como chave e põe vizinhos de capítulo como distratores."
    }
  },
  {
    "id": "PCPE23A-16",
    "disciplina": "Processo Penal",
    "assunto": "Aplicação da lei processual penal",
    "subassunto": "Caderno PC-PE 2023, questão 16",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 16; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 16,
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 150,
    "probReaparecer": 0.7,
    "enunciado": "Assinale a opção correta em relação às normas gerais do processo penal.",
    "alternativas": [
      "Os crimes militares são apurados segundo as regras do Código de Processo Penal (CPP), sendo o Código de Processo Penal Militar aplicado de forma subsidiária.",
      "A superveniência de nova lei processual invalida os atos processuais praticados na vigência da lei anterior, salvo se houver ratificação.",
      "Em regra, a nova lei processual só alcança as ações penais referentes a crimes praticados após a sua vigência, sob pena de violação ao princípio da irretroatividade.",
      "É vedada a interpretação extensiva das normas processuais penais, uma vez que vigora o princípio da estrita legalidade.",
      "Admite-se a aplicação analógica de leis processuais penais, bem como a suplementação pelos princípios gerais do direito."
    ],
    "gabarito": "E",
    "pegadinha": "literalidade",
    "palavraChave": "aplicação analógica",
    "cognitivo": {
      "motivo": "Lembrar o art. 3º e a aplicação imediata da lei processual.",
      "palavraCritica": "analógica / princípios gerais"
    },
    "comentario": {
      "resolucao": "E. Art. 3º do CPP: a lei processual admite interpretação extensiva e aplicação analógica, e o suplemento dos princípios gerais de direito. A errada: crime militar segue o CPPM (art. 1º, III). B e C erradas: a lei processual tem aplicação imediata e os atos anteriores continuam válidos (art. 2º, tempus regit actum). D errada pelo próprio art. 3º.",
      "fundamento": "CPP, arts. 1º, 2º e 3º.",
      "macete": "Processo penal: aplicação IMEDIATA, atos anteriores VÁLIDOS, analogia PERMITIDA. Exceção: norma mista (processual e material) que beneficia o réu retroage.",
      "erroComum": "Confundir com o direito penal, onde a analogia contra o réu é proibida.",
      "comoBancaPensa": "Transporta para o processo regras do direito penal material."
    }
  },
  {
    "id": "PCPE23A-17",
    "disciplina": "Processo Penal",
    "assunto": "Inquérito policial — requisição de dados",
    "subassunto": "Caderno PC-PE 2023, questão 17",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 17; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 17,
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 150,
    "probReaparecer": 0.7,
    "enunciado": "Considere que tenha sido instaurado inquérito para apurar a ocorrência de crime de tráfico de pessoas e que, no curso do procedimento para o esclarecimento do fato, tenha-se revelado necessária a requisição de informações cadastrais do investigado constantes do banco de dados de uma empresa privada. Nesse caso,",
    "alternativas": [
      "apenas o Ministério Público poderá requisitar tais informações, porém a diligência dependerá de autorização judicial.",
      "a autoridade policial e o Ministério Público poderão requisitar tais informações diretamente à empresa, a qual terá prazo de 24 horas para atender essa requisição.",
      "apenas a autoridade policial poderá requisitar tais informações, sendo a diligência dependente de autorização judicial.",
      "a autoridade policial e o Ministério Público poderão requisitar tais informações, porém a diligência dependerá de autorização judicial.",
      "a autoridade policial e o Ministério Público poderão requisitar tais informações; porém, no caso da autoridade policial, a diligência dependerá de autorização judicial."
    ],
    "gabarito": "B",
    "pegadinha": "exigencia-inexistente",
    "palavraChave": "24 horas",
    "cognitivo": {
      "motivo": "Aplicar o art. 13-A do CPP aos crimes de tráfico de pessoas.",
      "palavraCritica": "dependerá de autorização judicial"
    },
    "comentario": {
      "resolucao": "B. Art. 13-A do CPP: nos crimes dos arts. 148, 149, 149-A (tráfico de pessoas), 158, § 3º, e 159 do CP e 239 do ECA, o membro do MP ou o delegado pode requisitar diretamente dados cadastrais da vítima ou de suspeitos a órgãos públicos ou empresas privadas, que respondem em 24 horas. Dado cadastral não exige ordem judicial (diferente do sinal de telefonia do art. 13-B).",
      "fundamento": "CPP, arts. 13-A e 13-B.",
      "macete": "13-A: dados CADASTRAIS, direto, 24 h. 13-B: sinais de telefonia, com ordem judicial.",
      "erroComum": "Exigir autorização judicial por confundir com o art. 13-B.",
      "comoBancaPensa": "Acrescenta autorização judicial onde a lei não exige."
    }
  },
  {
    "id": "PCPE23A-18",
    "disciplina": "Processo Penal",
    "assunto": "Inquérito policial — diligências",
    "subassunto": "Caderno PC-PE 2023, questão 18",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 18; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 18,
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.7,
    "enunciado": "José está sendo investigado pela prática do crime de roubo contra Maria. Tanto José quanto Maria têm mais de 18 anos de idade. No curso do inquérito nessa situação hipotética,",
    "alternativas": [
      "José e Maria poderão requerer qualquer diligência, ficando a autoridade policial vinculada ao pedido.",
      "apenas José poderá requerer qualquer diligência, ficando a autoridade policial vinculada ao pedido.",
      "apenas Maria poderá requerer qualquer diligência, cuja realização ficará a juízo da autoridade policial.",
      "José e Maria poderão requerer qualquer diligência, cuja realização ficará a juízo da autoridade policial.",
      "apenas José poderá requerer qualquer diligência, cuja realização ficará a juízo da autoridade judicial."
    ],
    "gabarito": "D",
    "pegadinha": "troca-sujeito",
    "palavraChave": "a juízo da autoridade",
    "cognitivo": {
      "motivo": "Lembrar quem pode requerer diligência no inquérito e quem decide.",
      "palavraCritica": "vinculada ao pedido"
    },
    "comentario": {
      "resolucao": "D. Art. 14 do CPP: o ofendido (ou representante) e o indiciado podem requerer qualquer diligência, que será realizada ou não a juízo da autoridade policial. Não há vinculação ao pedido e não depende do juiz.",
      "fundamento": "CPP, art. 14.",
      "macete": "Art. 14: os dois pedem, o delegado decide.",
      "erroComum": "Marcar A por achar que o pedido obriga o delegado.",
      "comoBancaPensa": "Varia quem pode pedir e quem decide."
    }
  },
  {
    "id": "PCPE23A-19",
    "disciplina": "Processo Penal",
    "assunto": "Prova pericial e corpo de delito",
    "subassunto": "Caderno PC-PE 2023, questão 19",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 19; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 19,
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 180,
    "probReaparecer": 0.7,
    "enunciado": "No que se refere à prova no processo penal, julgue os itens a seguir, à luz do CPP.\nI É vedada a indicação de assistente técnico pelo assistente de acusação para acompanhamento da realização da perícia criminal.\nII Nas perícias de laboratório, os peritos devem guardar material suficiente para a eventualidade de nova perícia.\nIII O juiz está vinculado à conclusão do laudo pericial, por ser este uma prova técnica.\nIV O exame de corpo de delito pode ser feito em qualquer dia e a qualquer hora.\nEstão certos apenas os itens",
    "alternativas": [
      "I e II.",
      "I e III.",
      "II e IV.",
      "I, III e IV.",
      "II, III e IV."
    ],
    "gabarito": "C",
    "pegadinha": "termo-absoluto",
    "palavraChave": "vinculado ao laudo",
    "cognitivo": {
      "motivo": "Julgar regras do CPP sobre perícia.",
      "palavraCritica": "É vedada / vinculado"
    },
    "comentario": {
      "resolucao": "C (II e IV). I errado: o art. 159, § 3º, faculta ao assistente de acusação formular quesitos e indicar assistente técnico. II certo: art. 170. III errado: o juiz não fica adstrito ao laudo (art. 182). IV certo: o corpo de delito pode ser feito em qualquer dia e hora (art. 161).",
      "fundamento": "CPP, arts. 159, § 3º, 161, 170 e 182.",
      "macete": "Juiz não fica preso ao laudo (sistema liberatório). Corpo de delito: qualquer dia e hora.",
      "erroComum": "Aceitar III por achar que prova técnica vincula.",
      "comoBancaPensa": "Inverte a faculdade do art. 159, § 3º ('é vedada') e troca o sistema liberatório por vinculação ao laudo."
    }
  },
  {
    "id": "PCPE23A-20",
    "disciplina": "Processo Penal",
    "assunto": "Medidas cautelares e prisão",
    "subassunto": "Caderno PC-PE 2023, questão 20",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 20; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 20,
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 210,
    "probReaparecer": 0.7,
    "enunciado": "Acerca do crime de furto qualificado, para o qual é cabível a pena de 2 a 8 anos de reclusão e multa, assinale a opção correta de acordo com o CPP.",
    "alternativas": [
      "Caso seja constatado que o acusado não possui residência e trabalho fixos, será inviável a fixação da medida cautelar de recolhimento domiciliar noturno.",
      "Caso seja constatado por perícia que o acusado é inimputável, será cabível sua internação provisória.",
      "Em caso de prisão em flagrante, a liberação do acusado será possível mediante o pagamento de fiança arbitrada pela autoridade policial.",
      "Em razão da pena prevista e da natureza do delito, não é cabível a prisão preventiva.",
      "Em caso de prisão em flagrante, caberá a concessão de prisão domiciliar caso o acusado comprove ser o único responsável por adolescente de 14 anos de idade."
    ],
    "gabarito": "A",
    "pegadinha": "exigencia-inexistente",
    "palavraChave": "residência e trabalho fixos",
    "cognitivo": {
      "motivo": "Aplicar requisitos das cautelares e da fiança a um crime com pena máxima de 8 anos.",
      "palavraCritica": "residência e trabalho fixos"
    },
    "comentario": {
      "resolucao": "A. O recolhimento domiciliar noturno exige residência e trabalho fixos (art. 319, V). B errada: a internação provisória (art. 319, VII) exige crime com violência ou grave ameaça, o que o furto qualificado não tem. C errada: o delegado só arbitra fiança quando a pena máxima não passa de 4 anos (art. 322). D errada: cabe preventiva em crime doloso com pena máxima superior a 4 anos (art. 313, I). E errada: a prisão domiciliar do art. 318 alcança quem é imprescindível a menor de 6 anos ou o homem único responsável por filho de até 12 anos incompletos; adolescente de 14 anos não entra, salvo se tiver deficiência (art. 318, III).",
      "fundamento": "CPP, arts. 313, I, 318, 319, V e VII, e 322.",
      "macete": "Pena máxima > 4: delegado não arbitra fiança e cabe preventiva. Recolhimento noturno: residência E trabalho fixos.",
      "erroComum": "Marcar C esquecendo o limite de 4 anos para a fiança na delegacia.",
      "comoBancaPensa": "Dá a pena (2 a 8 anos) para o candidato fazer as contas dos limites legais."
    }
  },
  {
    "id": "PCPE23A-21",
    "disciplina": "Língua Portuguesa",
    "assunto": "Compreensão e interpretação de texto",
    "subassunto": "Caderno PC-PE 2023, questão 21",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 21; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 21,
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 180,
    "probReaparecer": 0.7,
    "textoApoio": "De modo geral, os dados sobre crime e segurança pública divulgados na edição de 2022 do Anuário Brasileiro de Segurança Pública são reveladores de um quadro que, em uma primeira leitura, rende boas notícias para governos e sociedade. A violência letal, aquela que envolve, sob diferentes tipos jurídicos possíveis, situações em que uma pessoa mata a outra, manteve a tendência nacional de queda iniciada em 2018, mesmo que os números de 2022 indiquem uma curva de desaceleração. Porém, em uma segunda e mais panorâmica leitura do cenário sobre crime e violência no Brasil, há movimentos preocupantes e tendências que começam a ganhar corpo e merecem maior atenção dos profissionais da segurança pública, dos tomadores de decisão política e dos pesquisadores. Esse é o caso dos crimes patrimoniais, cujos movimentos sinalizam uma forte reconfiguração de como tais crimes são cometidos, sobretudo a partir da pandemia de covid-19, incluindo-se a migração dos roubos para modalidades como furtos, estelionatos e golpes virtuais.\n\nVale ressaltar, no entanto, que essa não é uma tendência exclusivamente brasileira. As oportunidades para o cometimento de ilícitos variam de acordo com as modalidades criminais. Roubos e furtos, por exemplo, dependem em grande medida do fluxo de pessoas que circulam pelas cidades, o que foi severamente restringido pelas medidas de isolamento social em todo o mundo. Já crimes que envolvem roubo e invasão de residências tornaram-se mais complexos para os criminosos, já que as famílias passaram mais tempo dentro de suas casas.\n\nUm estudo que analisou dados criminais de 27 cidades em 23 países, para compreender o impacto da pandemia e das medidas de isolamento social nas dinâmicas criminais, constatou redução de 37% nos crimes globalmente. Agressões tiveram queda de 35% em decorrência das restrições de circulação e os homicídios tiveram, em média, queda de 14%, com apenas três cidades com crescimento. As violações de domicílio caíram cerca de 28% após a implementação das restrições e os roubos de veículos apresentaram redução de 39%.\n\nNo Brasil, o mesmo contexto foi observado, com queda generalizada dos indicadores de crimes patrimoniais nos anos de 2020 e 2021. A partir de 2022, no entanto, algumas modalidades criminais retomaram tendências pré-pandemia, com crescimento dos roubos e furtos de celulares e de veículos. Outras, entretanto, seguem em queda, como é o caso de roubos a instituições financeiras (-21,9%), de carga (-4,4%), a estabelecimentos comerciais (-15,6%) e a residências (-13,3%).\n\nRenato Sérgio de Lima e Samira Bueno. As novas configurações dos crimes patrimoniais no Brasil. In: Anuário Brasileiro de Segurança Pública / Fórum Brasileiro de Segurança Pública. São Paulo: FBSP, 2023, pp. 90-91 (com adaptações).",
    "enunciado": "A partir das ideias veiculadas no texto 1A1-I, é correto inferir que",
    "alternativas": [
      "os crimes que envolvem roubo e invasão de residências diminuíram durante a pandemia de covid-19, pois as famílias passavam mais tempo dentro de suas casas, o que dificultava o acesso dos criminosos a estas.",
      "um estudo que analisou dados criminais de cidades no Brasil para compreender o impacto da pandemia e das medidas de isolamento social nas dinâmicas criminais constatou redução de 37% nos crimes patrimoniais.",
      "os crimes patrimoniais diminuíram no Brasil, por isso eles não requerem mais tanta preocupação das autoridades policiais do país.",
      "as oportunidades para o cometimento de ilícitos variam de acordo com o país e sua população.",
      "a partir de 2022, algumas modalidades criminais passaram a indicar uma curva de desaceleração, como é o caso dos roubos e furtos de celular e de veículos."
    ],
    "gabarito": "A",
    "pegadinha": "generalizacao",
    "palavraChave": "é correto inferir",
    "cognitivo": {
      "motivo": "Separar inferência autorizada pelo texto de extrapolação.",
      "palavraCritica": "pois as famílias passavam mais tempo"
    },
    "comentario": {
      "resolucao": "A. O 2º parágrafo diz que crimes com invasão de residências ficaram mais difíceis porque as famílias passaram mais tempo em casa: dá para inferir a queda. B errada: o estudo foi de 27 cidades em 23 países e a queda de 37% foi dos crimes em geral. C errada: o texto diz que os crimes patrimoniais merecem atenção. D errada: as oportunidades variam conforme a modalidade criminal, não o país. E errada: em 2022 roubos e furtos de celulares e veículos voltaram a crescer.",
      "fundamento": "Texto 1A1-I (Anuário Brasileiro de Segurança Pública).",
      "macete": "Inferência certa = consequência necessária de um trecho. Confira números e sujeitos no texto.",
      "erroComum": "Marcar B por reconhecer o número 37% sem conferir a que ele se refere.",
      "comoBancaPensa": "Reaproveita números e expressões do texto em frases com o referente trocado."
    }
  },
  {
    "id": "PCPE23A-22",
    "disciplina": "Língua Portuguesa",
    "assunto": "Conectores e coesão",
    "subassunto": "Caderno PC-PE 2023, questão 22",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 22; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 22,
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.7,
    "textoApoio": "De modo geral, os dados sobre crime e segurança pública divulgados na edição de 2022 do Anuário Brasileiro de Segurança Pública são reveladores de um quadro que, em uma primeira leitura, rende boas notícias para governos e sociedade. A violência letal, aquela que envolve, sob diferentes tipos jurídicos possíveis, situações em que uma pessoa mata a outra, manteve a tendência nacional de queda iniciada em 2018, mesmo que os números de 2022 indiquem uma curva de desaceleração. Porém, em uma segunda e mais panorâmica leitura do cenário sobre crime e violência no Brasil, há movimentos preocupantes e tendências que começam a ganhar corpo e merecem maior atenção dos profissionais da segurança pública, dos tomadores de decisão política e dos pesquisadores. Esse é o caso dos crimes patrimoniais, cujos movimentos sinalizam uma forte reconfiguração de como tais crimes são cometidos, sobretudo a partir da pandemia de covid-19, incluindo-se a migração dos roubos para modalidades como furtos, estelionatos e golpes virtuais.\n\nVale ressaltar, no entanto, que essa não é uma tendência exclusivamente brasileira. As oportunidades para o cometimento de ilícitos variam de acordo com as modalidades criminais. Roubos e furtos, por exemplo, dependem em grande medida do fluxo de pessoas que circulam pelas cidades, o que foi severamente restringido pelas medidas de isolamento social em todo o mundo. Já crimes que envolvem roubo e invasão de residências tornaram-se mais complexos para os criminosos, já que as famílias passaram mais tempo dentro de suas casas.\n\nUm estudo que analisou dados criminais de 27 cidades em 23 países, para compreender o impacto da pandemia e das medidas de isolamento social nas dinâmicas criminais, constatou redução de 37% nos crimes globalmente. Agressões tiveram queda de 35% em decorrência das restrições de circulação e os homicídios tiveram, em média, queda de 14%, com apenas três cidades com crescimento. As violações de domicílio caíram cerca de 28% após a implementação das restrições e os roubos de veículos apresentaram redução de 39%.\n\nNo Brasil, o mesmo contexto foi observado, com queda generalizada dos indicadores de crimes patrimoniais nos anos de 2020 e 2021. A partir de 2022, no entanto, algumas modalidades criminais retomaram tendências pré-pandemia, com crescimento dos roubos e furtos de celulares e de veículos. Outras, entretanto, seguem em queda, como é o caso de roubos a instituições financeiras (-21,9%), de carga (-4,4%), a estabelecimentos comerciais (-15,6%) e a residências (-13,3%).\n\nRenato Sérgio de Lima e Samira Bueno. As novas configurações dos crimes patrimoniais no Brasil. In: Anuário Brasileiro de Segurança Pública / Fórum Brasileiro de Segurança Pública. São Paulo: FBSP, 2023, pp. 90-91 (com adaptações).",
    "enunciado": "No terceiro período do primeiro parágrafo do texto 1A1-I, a conjunção “Porém” introduz ideia de",
    "alternativas": [
      "explicação.",
      "oposição.",
      "condição.",
      "comparação.",
      "exemplificação."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "Porém",
    "cognitivo": {
      "motivo": "Classificar o valor semântico de uma conjunção.",
      "palavraCritica": "Porém"
    },
    "comentario": {
      "resolucao": "B. 'Porém' é conjunção coordenativa adversativa: introduz oposição à boa notícia da primeira leitura.",
      "fundamento": "Gramática normativa: conjunções coordenativas adversativas (mas, porém, contudo, todavia, entretanto, no entanto).",
      "macete": "Porém = mas = oposição.",
      "erroComum": "Confundir com explicação por o período detalhar o cenário.",
      "comoBancaPensa": "Cobra o valor do conector no contexto."
    }
  },
  {
    "id": "PCPE23A-23",
    "disciplina": "Língua Portuguesa",
    "assunto": "Concordância, crase e acentuação",
    "subassunto": "Caderno PC-PE 2023, questão 23",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 23; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 23,
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 180,
    "probReaparecer": 0.7,
    "textoApoio": "De modo geral, os dados sobre crime e segurança pública divulgados na edição de 2022 do Anuário Brasileiro de Segurança Pública são reveladores de um quadro que, em uma primeira leitura, rende boas notícias para governos e sociedade. A violência letal, aquela que envolve, sob diferentes tipos jurídicos possíveis, situações em que uma pessoa mata a outra, manteve a tendência nacional de queda iniciada em 2018, mesmo que os números de 2022 indiquem uma curva de desaceleração. Porém, em uma segunda e mais panorâmica leitura do cenário sobre crime e violência no Brasil, há movimentos preocupantes e tendências que começam a ganhar corpo e merecem maior atenção dos profissionais da segurança pública, dos tomadores de decisão política e dos pesquisadores. Esse é o caso dos crimes patrimoniais, cujos movimentos sinalizam uma forte reconfiguração de como tais crimes são cometidos, sobretudo a partir da pandemia de covid-19, incluindo-se a migração dos roubos para modalidades como furtos, estelionatos e golpes virtuais.\n\nVale ressaltar, no entanto, que essa não é uma tendência exclusivamente brasileira. As oportunidades para o cometimento de ilícitos variam de acordo com as modalidades criminais. Roubos e furtos, por exemplo, dependem em grande medida do fluxo de pessoas que circulam pelas cidades, o que foi severamente restringido pelas medidas de isolamento social em todo o mundo. Já crimes que envolvem roubo e invasão de residências tornaram-se mais complexos para os criminosos, já que as famílias passaram mais tempo dentro de suas casas.\n\nUm estudo que analisou dados criminais de 27 cidades em 23 países, para compreender o impacto da pandemia e das medidas de isolamento social nas dinâmicas criminais, constatou redução de 37% nos crimes globalmente. Agressões tiveram queda de 35% em decorrência das restrições de circulação e os homicídios tiveram, em média, queda de 14%, com apenas três cidades com crescimento. As violações de domicílio caíram cerca de 28% após a implementação das restrições e os roubos de veículos apresentaram redução de 39%.\n\nNo Brasil, o mesmo contexto foi observado, com queda generalizada dos indicadores de crimes patrimoniais nos anos de 2020 e 2021. A partir de 2022, no entanto, algumas modalidades criminais retomaram tendências pré-pandemia, com crescimento dos roubos e furtos de celulares e de veículos. Outras, entretanto, seguem em queda, como é o caso de roubos a instituições financeiras (-21,9%), de carga (-4,4%), a estabelecimentos comerciais (-15,6%) e a residências (-13,3%).\n\nRenato Sérgio de Lima e Samira Bueno. As novas configurações dos crimes patrimoniais no Brasil. In: Anuário Brasileiro de Segurança Pública / Fórum Brasileiro de Segurança Pública. São Paulo: FBSP, 2023, pp. 90-91 (com adaptações).",
    "enunciado": "No que se refere a aspectos linguísticos do texto 1A1-I, assinale a opção correta.",
    "alternativas": [
      "O emprego do sinal indicativo de crase na expressão “a ganhar” (terceiro período do primeiro parágrafo) — à ganhar — manteria a correção gramatical do texto.",
      "As palavras “possíveis” e “panorâmica” são acentuadas graficamente pela mesma regra de acentuação gráfica.",
      "No terceiro período do segundo parágrafo, a flexão da forma verbal “dependem” na terceira pessoa do plural justifica-se pela concordância do verbo com o sujeito da oração, que é composto — “roubos e furtos”.",
      "As formas verbais “variam” (segundo período do segundo parágrafo) e “passaram” (quarto período do segundo parágrafo) estão flexionadas no mesmo tempo verbal.",
      "A supressão da vírgula empregada após a forma verbal “envolve” (segundo período do primeiro parágrafo) não prejudicaria a correção gramatical do texto."
    ],
    "gabarito": "C",
    "pegadinha": "verdade-mais-falso",
    "palavraChave": "sujeito composto",
    "cognitivo": {
      "motivo": "Julgar cinco afirmações gramaticais sobre trechos do texto.",
      "palavraCritica": "dependem / roubos e furtos"
    },
    "comentario": {
      "resolucao": "C. 'Dependem' está no plural porque concorda com o sujeito composto 'Roubos e furtos'. A errada: não há crase antes de verbo ('a ganhar'). B errada: 'possíveis' é paroxítona terminada em ditongo (-eis) e 'panorâmica' é proparoxítona: regras diferentes. D errada: 'variam' está no presente; 'passaram', no pretérito perfeito. E errada: a vírgula depois de 'envolve' abre a intercalação 'sob diferentes tipos jurídicos possíveis'; tirar só uma das vírgulas prejudica a correção.",
      "fundamento": "Gramática normativa: concordância verbal, crase, acentuação gráfica e pontuação de termos intercalados.",
      "macete": "Sem crase antes de verbo. Termo intercalado: duas vírgulas ou nenhuma.",
      "erroComum": "Aceitar E por achar que a vírgula entre verbo e complemento é facultativa.",
      "comoBancaPensa": "Mistura quatro afirmações erradas de tópicos diferentes com uma certa."
    }
  },
  {
    "id": "PCPE23A-24",
    "disciplina": "Língua Portuguesa",
    "assunto": "Conectores — reescrita",
    "subassunto": "Caderno PC-PE 2023, questão 24",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 24; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 24,
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.7,
    "textoApoio": "De modo geral, os dados sobre crime e segurança pública divulgados na edição de 2022 do Anuário Brasileiro de Segurança Pública são reveladores de um quadro que, em uma primeira leitura, rende boas notícias para governos e sociedade. A violência letal, aquela que envolve, sob diferentes tipos jurídicos possíveis, situações em que uma pessoa mata a outra, manteve a tendência nacional de queda iniciada em 2018, mesmo que os números de 2022 indiquem uma curva de desaceleração. Porém, em uma segunda e mais panorâmica leitura do cenário sobre crime e violência no Brasil, há movimentos preocupantes e tendências que começam a ganhar corpo e merecem maior atenção dos profissionais da segurança pública, dos tomadores de decisão política e dos pesquisadores. Esse é o caso dos crimes patrimoniais, cujos movimentos sinalizam uma forte reconfiguração de como tais crimes são cometidos, sobretudo a partir da pandemia de covid-19, incluindo-se a migração dos roubos para modalidades como furtos, estelionatos e golpes virtuais.\n\nVale ressaltar, no entanto, que essa não é uma tendência exclusivamente brasileira. As oportunidades para o cometimento de ilícitos variam de acordo com as modalidades criminais. Roubos e furtos, por exemplo, dependem em grande medida do fluxo de pessoas que circulam pelas cidades, o que foi severamente restringido pelas medidas de isolamento social em todo o mundo. Já crimes que envolvem roubo e invasão de residências tornaram-se mais complexos para os criminosos, já que as famílias passaram mais tempo dentro de suas casas.\n\nUm estudo que analisou dados criminais de 27 cidades em 23 países, para compreender o impacto da pandemia e das medidas de isolamento social nas dinâmicas criminais, constatou redução de 37% nos crimes globalmente. Agressões tiveram queda de 35% em decorrência das restrições de circulação e os homicídios tiveram, em média, queda de 14%, com apenas três cidades com crescimento. As violações de domicílio caíram cerca de 28% após a implementação das restrições e os roubos de veículos apresentaram redução de 39%.\n\nNo Brasil, o mesmo contexto foi observado, com queda generalizada dos indicadores de crimes patrimoniais nos anos de 2020 e 2021. A partir de 2022, no entanto, algumas modalidades criminais retomaram tendências pré-pandemia, com crescimento dos roubos e furtos de celulares e de veículos. Outras, entretanto, seguem em queda, como é o caso de roubos a instituições financeiras (-21,9%), de carga (-4,4%), a estabelecimentos comerciais (-15,6%) e a residências (-13,3%).\n\nRenato Sérgio de Lima e Samira Bueno. As novas configurações dos crimes patrimoniais no Brasil. In: Anuário Brasileiro de Segurança Pública / Fórum Brasileiro de Segurança Pública. São Paulo: FBSP, 2023, pp. 90-91 (com adaptações).",
    "enunciado": "Sem prejuízo da correção gramatical e do sentido original do texto 1A1-I, a expressão “no entanto” (primeiro período do segundo parágrafo) poderia ser substituída por",
    "alternativas": [
      "conquanto.",
      "sobretudo.",
      "portanto.",
      "todavia.",
      "dessa forma."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "no entanto",
    "cognitivo": {
      "motivo": "Achar o substituto com o mesmo valor adversativo.",
      "palavraCritica": "no entanto"
    },
    "comentario": {
      "resolucao": "D. 'No entanto' e 'todavia' são conjunções coordenativas adversativas. 'Conquanto' é concessiva (pede subjuntivo), 'sobretudo' é de realce, 'portanto' e 'dessa forma' são conclusivas.",
      "fundamento": "Gramática normativa: conjunções adversativas, concessivas e conclusivas.",
      "macete": "No entanto = todavia = contudo = entretanto.",
      "erroComum": "Marcar 'conquanto' por soar formal como 'no entanto'.",
      "comoBancaPensa": "Põe uma concessiva parecida entre as opções para pegar quem decorou só a lista."
    }
  },
  {
    "id": "PCPE23A-26",
    "disciplina": "Língua Portuguesa",
    "assunto": "Reescrita e pontuação",
    "subassunto": "Caderno PC-PE 2023, questão 26",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 26; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 26,
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 210,
    "probReaparecer": 0.7,
    "textoApoio": "De modo geral, os dados sobre crime e segurança pública divulgados na edição de 2022 do Anuário Brasileiro de Segurança Pública são reveladores de um quadro que, em uma primeira leitura, rende boas notícias para governos e sociedade. A violência letal, aquela que envolve, sob diferentes tipos jurídicos possíveis, situações em que uma pessoa mata a outra, manteve a tendência nacional de queda iniciada em 2018, mesmo que os números de 2022 indiquem uma curva de desaceleração. Porém, em uma segunda e mais panorâmica leitura do cenário sobre crime e violência no Brasil, há movimentos preocupantes e tendências que começam a ganhar corpo e merecem maior atenção dos profissionais da segurança pública, dos tomadores de decisão política e dos pesquisadores. Esse é o caso dos crimes patrimoniais, cujos movimentos sinalizam uma forte reconfiguração de como tais crimes são cometidos, sobretudo a partir da pandemia de covid-19, incluindo-se a migração dos roubos para modalidades como furtos, estelionatos e golpes virtuais.\n\nVale ressaltar, no entanto, que essa não é uma tendência exclusivamente brasileira. As oportunidades para o cometimento de ilícitos variam de acordo com as modalidades criminais. Roubos e furtos, por exemplo, dependem em grande medida do fluxo de pessoas que circulam pelas cidades, o que foi severamente restringido pelas medidas de isolamento social em todo o mundo. Já crimes que envolvem roubo e invasão de residências tornaram-se mais complexos para os criminosos, já que as famílias passaram mais tempo dentro de suas casas.\n\nUm estudo que analisou dados criminais de 27 cidades em 23 países, para compreender o impacto da pandemia e das medidas de isolamento social nas dinâmicas criminais, constatou redução de 37% nos crimes globalmente. Agressões tiveram queda de 35% em decorrência das restrições de circulação e os homicídios tiveram, em média, queda de 14%, com apenas três cidades com crescimento. As violações de domicílio caíram cerca de 28% após a implementação das restrições e os roubos de veículos apresentaram redução de 39%.\n\nNo Brasil, o mesmo contexto foi observado, com queda generalizada dos indicadores de crimes patrimoniais nos anos de 2020 e 2021. A partir de 2022, no entanto, algumas modalidades criminais retomaram tendências pré-pandemia, com crescimento dos roubos e furtos de celulares e de veículos. Outras, entretanto, seguem em queda, como é o caso de roubos a instituições financeiras (-21,9%), de carga (-4,4%), a estabelecimentos comerciais (-15,6%) e a residências (-13,3%).\n\nRenato Sérgio de Lima e Samira Bueno. As novas configurações dos crimes patrimoniais no Brasil. In: Anuário Brasileiro de Segurança Pública / Fórum Brasileiro de Segurança Pública. São Paulo: FBSP, 2023, pp. 90-91 (com adaptações).",
    "enunciado": "Assinale a opção correta em relação a aspectos linguísticos do seguinte período do primeiro parágrafo do texto 1A1-I: “A violência letal, aquela que envolve, sob diferentes tipos jurídicos possíveis, situações em que uma pessoa mata a outra, manteve a tendência nacional de queda iniciada em 2018, mesmo que os números de 2022 indiquem uma curva de desaceleração.”",
    "alternativas": [
      "Estariam mantidas a correção gramatical do texto e sua coerência caso o vocábulo “aquela” fosse suprimido do período.",
      "O deslocamento da expressão “sob diferentes tipos jurídicos possíveis”, com as vírgulas que a isolam, para imediatamente depois da forma verbal “manteve” não prejudicaria nem a correção gramatical nem os sentidos do período.",
      "Estariam mantidas a correção gramatical e a coerência das ideias do período caso se substituísse “em que” por onde.",
      "A forma verbal “indiquem”, empregada no modo subjuntivo, denota que os “números de 2022” são duvidosos.",
      "A flexão da forma verbal “manteve” na terceira pessoa do singular justifica-se pela concordância do verbo com o termo “tendência”, que é o sujeito da oração."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "aquela",
    "cognitivo": {
      "motivo": "Avaliar reescritas de um período longo do texto.",
      "palavraCritica": "aquela / onde / indiquem"
    },
    "comentario": {
      "resolucao": "A. O demonstrativo 'aquela' é enfático e retoma 'A violência letal'; sem ele, o aposto continua correto e coerente. B errada: levar a expressão para depois de 'manteve' muda o sentido. C errada: 'onde' só retoma lugar, e 'situações' não é lugar. D errada: o subjuntivo é exigido pela locução concessiva 'mesmo que', não indica dúvida sobre os números. E errada: o sujeito de 'manteve' é 'A violência letal'.",
      "fundamento": "Gramática normativa: pronomes demonstrativos, relativo 'onde', modo subjuntivo e concordância.",
      "macete": "'Onde' só para lugar físico. 'Mesmo que' exige subjuntivo.",
      "erroComum": "Marcar E por achar que o verbo concorda com o termo mais próximo.",
      "comoBancaPensa": "Usa um período longo com aposto para esconder o sujeito do verbo."
    }
  },
  {
    "id": "PCPE23A-27",
    "disciplina": "Língua Portuguesa",
    "assunto": "Orações subordinadas adverbiais",
    "subassunto": "Caderno PC-PE 2023, questão 27",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 27; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 27,
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.7,
    "textoApoio": "De modo geral, os dados sobre crime e segurança pública divulgados na edição de 2022 do Anuário Brasileiro de Segurança Pública são reveladores de um quadro que, em uma primeira leitura, rende boas notícias para governos e sociedade. A violência letal, aquela que envolve, sob diferentes tipos jurídicos possíveis, situações em que uma pessoa mata a outra, manteve a tendência nacional de queda iniciada em 2018, mesmo que os números de 2022 indiquem uma curva de desaceleração. Porém, em uma segunda e mais panorâmica leitura do cenário sobre crime e violência no Brasil, há movimentos preocupantes e tendências que começam a ganhar corpo e merecem maior atenção dos profissionais da segurança pública, dos tomadores de decisão política e dos pesquisadores. Esse é o caso dos crimes patrimoniais, cujos movimentos sinalizam uma forte reconfiguração de como tais crimes são cometidos, sobretudo a partir da pandemia de covid-19, incluindo-se a migração dos roubos para modalidades como furtos, estelionatos e golpes virtuais.\n\nVale ressaltar, no entanto, que essa não é uma tendência exclusivamente brasileira. As oportunidades para o cometimento de ilícitos variam de acordo com as modalidades criminais. Roubos e furtos, por exemplo, dependem em grande medida do fluxo de pessoas que circulam pelas cidades, o que foi severamente restringido pelas medidas de isolamento social em todo o mundo. Já crimes que envolvem roubo e invasão de residências tornaram-se mais complexos para os criminosos, já que as famílias passaram mais tempo dentro de suas casas.\n\nUm estudo que analisou dados criminais de 27 cidades em 23 países, para compreender o impacto da pandemia e das medidas de isolamento social nas dinâmicas criminais, constatou redução de 37% nos crimes globalmente. Agressões tiveram queda de 35% em decorrência das restrições de circulação e os homicídios tiveram, em média, queda de 14%, com apenas três cidades com crescimento. As violações de domicílio caíram cerca de 28% após a implementação das restrições e os roubos de veículos apresentaram redução de 39%.\n\nNo Brasil, o mesmo contexto foi observado, com queda generalizada dos indicadores de crimes patrimoniais nos anos de 2020 e 2021. A partir de 2022, no entanto, algumas modalidades criminais retomaram tendências pré-pandemia, com crescimento dos roubos e furtos de celulares e de veículos. Outras, entretanto, seguem em queda, como é o caso de roubos a instituições financeiras (-21,9%), de carga (-4,4%), a estabelecimentos comerciais (-15,6%) e a residências (-13,3%).\n\nRenato Sérgio de Lima e Samira Bueno. As novas configurações dos crimes patrimoniais no Brasil. In: Anuário Brasileiro de Segurança Pública / Fórum Brasileiro de Segurança Pública. São Paulo: FBSP, 2023, pp. 90-91 (com adaptações).",
    "enunciado": "A oração “mesmo que os números de 2022 indiquem uma curva de desaceleração” (segundo período do primeiro parágrafo) expressa, em relação à oração anterior, circunstância de",
    "alternativas": [
      "causa.",
      "concessão.",
      "condição.",
      "consequência.",
      "proporcionalidade."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "mesmo que",
    "cognitivo": {
      "motivo": "Classificar a circunstância expressa por 'mesmo que'.",
      "palavraCritica": "mesmo que"
    },
    "comentario": {
      "resolucao": "B. 'Mesmo que' introduz oração subordinada adverbial concessiva: a queda se manteve apesar da desaceleração.",
      "fundamento": "Gramática normativa: conjunções subordinativas concessivas (embora, ainda que, mesmo que, conquanto).",
      "macete": "Mesmo que = embora = concessão.",
      "erroComum": "Confundir com condição ('caso', 'se').",
      "comoBancaPensa": "Cobra o valor da locução conjuntiva."
    }
  },
  {
    "id": "PCPE23A-28",
    "disciplina": "Língua Portuguesa",
    "assunto": "Significação das palavras",
    "subassunto": "Caderno PC-PE 2023, questão 28",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 28; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 28,
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.7,
    "textoApoio": "De modo geral, os dados sobre crime e segurança pública divulgados na edição de 2022 do Anuário Brasileiro de Segurança Pública são reveladores de um quadro que, em uma primeira leitura, rende boas notícias para governos e sociedade. A violência letal, aquela que envolve, sob diferentes tipos jurídicos possíveis, situações em que uma pessoa mata a outra, manteve a tendência nacional de queda iniciada em 2018, mesmo que os números de 2022 indiquem uma curva de desaceleração. Porém, em uma segunda e mais panorâmica leitura do cenário sobre crime e violência no Brasil, há movimentos preocupantes e tendências que começam a ganhar corpo e merecem maior atenção dos profissionais da segurança pública, dos tomadores de decisão política e dos pesquisadores. Esse é o caso dos crimes patrimoniais, cujos movimentos sinalizam uma forte reconfiguração de como tais crimes são cometidos, sobretudo a partir da pandemia de covid-19, incluindo-se a migração dos roubos para modalidades como furtos, estelionatos e golpes virtuais.\n\nVale ressaltar, no entanto, que essa não é uma tendência exclusivamente brasileira. As oportunidades para o cometimento de ilícitos variam de acordo com as modalidades criminais. Roubos e furtos, por exemplo, dependem em grande medida do fluxo de pessoas que circulam pelas cidades, o que foi severamente restringido pelas medidas de isolamento social em todo o mundo. Já crimes que envolvem roubo e invasão de residências tornaram-se mais complexos para os criminosos, já que as famílias passaram mais tempo dentro de suas casas.\n\nUm estudo que analisou dados criminais de 27 cidades em 23 países, para compreender o impacto da pandemia e das medidas de isolamento social nas dinâmicas criminais, constatou redução de 37% nos crimes globalmente. Agressões tiveram queda de 35% em decorrência das restrições de circulação e os homicídios tiveram, em média, queda de 14%, com apenas três cidades com crescimento. As violações de domicílio caíram cerca de 28% após a implementação das restrições e os roubos de veículos apresentaram redução de 39%.\n\nNo Brasil, o mesmo contexto foi observado, com queda generalizada dos indicadores de crimes patrimoniais nos anos de 2020 e 2021. A partir de 2022, no entanto, algumas modalidades criminais retomaram tendências pré-pandemia, com crescimento dos roubos e furtos de celulares e de veículos. Outras, entretanto, seguem em queda, como é o caso de roubos a instituições financeiras (-21,9%), de carga (-4,4%), a estabelecimentos comerciais (-15,6%) e a residências (-13,3%).\n\nRenato Sérgio de Lima e Samira Bueno. As novas configurações dos crimes patrimoniais no Brasil. In: Anuário Brasileiro de Segurança Pública / Fórum Brasileiro de Segurança Pública. São Paulo: FBSP, 2023, pp. 90-91 (com adaptações).",
    "enunciado": "A palavra “panorâmica” (terceiro período do primeiro parágrafo) é empregada, no texto 1A1-I, com o sentido de",
    "alternativas": [
      "resumida.",
      "superficial.",
      "ampla.",
      "dinâmica.",
      "rápida."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "panorâmica",
    "cognitivo": {
      "motivo": "Achar o sentido da palavra no contexto.",
      "palavraCritica": "panorâmica"
    },
    "comentario": {
      "resolucao": "C. 'Panorâmica' foi usada no sentido de ampla: a segunda leitura vê o cenário inteiro, em oposição à 'primeira leitura'. O Houaiss define panorâmico como o que proporciona ampla vista.",
      "fundamento": "Dicionário Houaiss; contexto do 1º parágrafo do texto 1A1-I.",
      "macete": "Panorama = visão de conjunto.",
      "erroComum": "Marcar 'resumida' ou 'rápida' pela ideia de visão geral.",
      "comoBancaPensa": "Distratores próximos do sentido comum de 'visão geral'."
    }
  },
  {
    "id": "PCPE23A-29",
    "disciplina": "Língua Portuguesa",
    "assunto": "Redação oficial — atributos",
    "subassunto": "Caderno PC-PE 2023, questão 29",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 29; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 29,
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.7,
    "enunciado": "Segundo o Manual de Redação da Presidência da República, o atributo segundo o qual a redação oficial deve ser elaborada sempre em nome do serviço público e sempre em atendimento ao interesse geral dos cidadãos é denominado",
    "alternativas": [
      "coerência.",
      "objetividade.",
      "formalidade.",
      "impessoalidade.",
      "padronização."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "impessoalidade",
    "cognitivo": {
      "motivo": "Lembrar os atributos da redação oficial no Manual da Presidência.",
      "palavraCritica": "em nome do serviço público"
    },
    "comentario": {
      "resolucao": "D. O Manual de Redação da Presidência (3ª ed., 2018) diz que a redação oficial é feita sempre em nome do serviço público e no interesse geral dos cidadãos: é a impessoalidade.",
      "fundamento": "Manual de Redação da Presidência da República, 3ª ed., 2018, seção sobre impessoalidade.",
      "macete": "Em nome do serviço público, para o interesse geral = impessoalidade.",
      "erroComum": "Marcar formalidade ou padronização.",
      "comoBancaPensa": "Parafraseia a definição do Manual e pede o nome do atributo."
    }
  },
  {
    "id": "PCPE23A-30",
    "disciplina": "Língua Portuguesa",
    "assunto": "Redação oficial — correio eletrônico",
    "subassunto": "Caderno PC-PE 2023, questão 30",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 30; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 30,
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.7,
    "enunciado": "Em relação ao uso do correio eletrônico (email) no âmbito da correspondência oficial, assinale a opção correta, com base no Manual de Redação da Presidência da República.",
    "alternativas": [
      "A utilização de email para a comunicação tornou-se prática frequente, mas deve ser restrita ao âmbito privado.",
      "O destinatário deverá reconhecer como válido somente o email que apresentar certificação digital.",
      "Devido a seu formato eletrônico, email não é considerado documento oficial.",
      "Os emails podem ser enviados de qualquer endereço eletrônico, sem extensão definida, desde que o servidor público responsável por sua emissão se identifique com seu nome e cargo.",
      "Apesar de não se definir padronização da mensagem comunicada por email, há recomendação quanto ao tipo de fonte a ser empregado bem como ao seu tamanho."
    ],
    "gabarito": "E",
    "pegadinha": "termo-absoluto",
    "palavraChave": "fonte",
    "cognitivo": {
      "motivo": "Lembrar as regras do Manual para o e-mail oficial.",
      "palavraCritica": "somente / não é considerado"
    },
    "comentario": {
      "resolucao": "E. O Manual diz que não interessa padronizar a mensagem do e-mail, mas mantém a recomendação de fonte, tamanho e cor dos documentos oficiais (Calibri ou Carlito, 12, preta). A errada: o e-mail é usado na comunicação oficial. B errada: o Manual aceita o e-mail sem certificação ICP-Brasil; se houver questionamento, o ato é repetido em papel assinado ou com certificado digital. C errada: o e-mail é documento oficial. D errada: deve sair de endereço institucional.",
      "fundamento": "Manual de Redação da Presidência da República, 3ª ed., 2018, seção 'Correio eletrônico'.",
      "macete": "E-mail oficial: sem padrão de mensagem, mas com fonte Calibri/Carlito 12 preta e endereço institucional.",
      "erroComum": "Marcar B por achar que todo e-mail oficial precisa de certificado.",
      "comoBancaPensa": "Usa 'somente' e 'não é considerado' para radicalizar regras que são flexíveis."
    }
  },
  {
    "id": "PCPE23A-31",
    "disciplina": "Língua Portuguesa",
    "assunto": "Redação oficial — padrão ofício",
    "subassunto": "Caderno PC-PE 2023, questão 31",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 31; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 31,
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 150,
    "probReaparecer": 0.7,
    "enunciado": "Acerca do padrão ofício, julgue os itens a seguir, de acordo com o Manual de Redação da Presidência da República.\nI O cabeçalho é utilizado apenas na primeira página do documento, centralizado na área determinada pela formatação.\nII Nos casos em que não seja usado para encaminhamento de documentos, o expediente deve conter a seguinte estrutura: introdução, desenvolvimento e conclusão.\nIII Os dados do órgão emissor, tais como endereço, telefone, endereço de correspondência eletrônica e sítio eletrônico oficial da instituição, podem ser informados no rodapé do documento, centralizados.\nAssinale a opção correta.",
    "alternativas": [
      "Apenas o item I está certo.",
      "Apenas o item II está certo.",
      "Apenas os itens I e III estão certos.",
      "Apenas os itens II e III estão certos.",
      "Todos os itens estão certos."
    ],
    "gabarito": "E",
    "pegadinha": "literalidade",
    "palavraChave": "cabeçalho",
    "cognitivo": {
      "motivo": "Conferir três regras de diagramação do padrão ofício.",
      "palavraCritica": "apenas na primeira página / rodapé"
    },
    "comentario": {
      "resolucao": "E (todos). I certo: o cabeçalho vai só na primeira página, centralizado. II certo: quando não encaminha documento, o expediente tem introdução, desenvolvimento e conclusão. III certo: os dados do órgão (endereço, telefone, e-mail, sítio) podem ir no rodapé, centralizados.",
      "fundamento": "Manual de Redação da Presidência da República, 3ª ed., 2018, seção 'Padrão ofício'.",
      "macete": "Padrão ofício: cabeçalho só na 1ª página; rodapé pode ter os dados do órgão.",
      "erroComum": "Desconfiar do 'apenas' do item I.",
      "comoBancaPensa": "Cópia literal do Manual; o 'apenas' é verdadeiro aqui."
    }
  },
  {
    "id": "PCPE23A-32",
    "disciplina": "Língua Portuguesa",
    "assunto": "Redação oficial — formalidade e padronização",
    "subassunto": "Caderno PC-PE 2023, questão 32",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 32; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 32,
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 150,
    "probReaparecer": 0.7,
    "enunciado": "Em relação à formalidade e à padronização das correspondências oficiais, assinale a opção correta, conforme o Manual de Redação da Presidência da República.",
    "alternativas": [
      "Não existe propriamente um padrão oficial de linguagem, portanto o uso da norma padrão nos atos e nas comunicações oficiais não é obrigatório, embora recomendado.",
      "A formalidade de tratamento vincula-se não só ao atendimento de regras formais, mas também à necessária uniformidade das comunicações.",
      "A padronização diz respeito à civilidade no próprio enfoque dado ao assunto do qual cuida a comunicação.",
      "O uso do padrão culto significa empregar a língua de modo rebuscado.",
      "A língua culta se opõe à pobreza de expressão e à simplicidade, por isso o jargão burocrático é utilizado nas correspondências oficiais."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "uniformidade",
    "cognitivo": {
      "motivo": "Separar formalidade, padronização e padrão culto no Manual.",
      "palavraCritica": "uniformidade das comunicações"
    },
    "comentario": {
      "resolucao": "B. O Manual liga a formalidade de tratamento também à necessária uniformidade das comunicações. A errada: a norma padrão é obrigatória. C errada: a civilidade no enfoque do assunto é parte da formalidade, não da padronização. D e E erradas: padrão culto não é linguagem rebuscada, e o jargão burocrático deve ser evitado.",
      "fundamento": "Manual de Redação da Presidência da República, 3ª ed., 2018, seções sobre formalidade, padronização e linguagem.",
      "macete": "Padrão culto ≠ rebuscado. Jargão burocrático: evitar.",
      "erroComum": "Trocar os conceitos de formalidade e padronização.",
      "comoBancaPensa": "Atribui a um atributo a definição de outro."
    }
  },
  {
    "id": "PCPE23A-33",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Word — cabeçalho",
    "subassunto": "Caderno PC-PE 2023, questão 33",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 33; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 33,
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 60,
    "probReaparecer": 0.7,
    "enunciado": "Assinale a opção que corresponde, em um documento Word, à seção que aparece na margem superior, que inclui informações adicionais as quais aparecerão em cada página do documento — como número de página, datas e nome do autor — e que ajuda a manter organizados documentos longos.",
    "alternativas": [
      "Cabeçalho",
      "Sumário",
      "Estilo",
      "Espaçamento",
      "Tabelas"
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "margem superior",
    "cognitivo": {
      "motivo": "Reconhecer a seção do Word pela descrição.",
      "palavraCritica": "margem superior / cada página"
    },
    "comentario": {
      "resolucao": "A. O cabeçalho fica na margem superior e repete em todas as páginas (número de página, data, autor). Sumário é índice; estilo é formatação; espaçamento e tabelas não se repetem por página.",
      "fundamento": "Microsoft Word — Inserir > Cabeçalho.",
      "macete": "Topo de toda página = cabeçalho; pé de toda página = rodapé.",
      "erroComum": "Confundir com estilo, que também 'organiza' o documento.",
      "comoBancaPensa": "Descreve o recurso e pede o nome."
    }
  },
  {
    "id": "PCPE23A-34",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Excel — funções de texto",
    "subassunto": "Caderno PC-PE 2023, questão 34",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 34; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 34,
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.7,
    "enunciado": "Supondo que, em uma planilha Excel, tenha sido inserida a informação 123.456.789-00 na célula A1, assinale a opção que apresenta a expressão que deverá ser aplicada para que a informação de A1 seja apresentada sem os pontos e sem o hífen na célula B1.",
    "alternativas": [
      "=PROCURAR(\".\";A1)",
      "=É.NÃO.DISP(A1)",
      "=CONCATENAR(ESQUERDA(A1;3);DIREITA(A1;2))",
      "=CARACTUNICODE(CÓDIGO(A1))",
      "=SUBSTITUIR(SUBSTITUIR(A1;\".\";\"\");\"-\";\"\")"
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "SUBSTITUIR",
    "cognitivo": {
      "motivo": "Achar a fórmula que tira pontos e hífen de um CPF digitado como texto.",
      "palavraCritica": "SUBSTITUIR aninhado"
    },
    "comentario": {
      "resolucao": "E. O SUBSTITUIR interno troca os pontos por vazio e o externo troca o hífen por vazio, gerando 12345678900. PROCURAR devolve a posição; É.NÃO.DISP testa erro #N/D; a combinação de ESQUERDA e DIREITA pega só 5 caracteres; CARACTUNICODE(CÓDIGO()) devolve só o primeiro caractere.",
      "fundamento": "Microsoft Excel — funções de texto (SUBSTITUIR, PROCURAR, ESQUERDA, DIREITA).",
      "macete": "Tirar caractere: SUBSTITUIR(texto;\"x\";\"\"). Dois caracteres diferentes: aninhe.",
      "erroComum": "Marcar C por montar a fórmula de cabeça sem contar os caracteres.",
      "comoBancaPensa": "Distratores com funções reais de texto que fazem outra coisa."
    }
  },
  {
    "id": "PCPE23A-36",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "PowerPoint — novo slide",
    "subassunto": "Caderno PC-PE 2023, questão 36",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 36; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 36,
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 60,
    "probReaparecer": 0.7,
    "enunciado": "A função Novo Slide, na faixa de opções do PowerPoint, permite escolher",
    "alternativas": [
      "as dimensões do slide.",
      "a transição do slide.",
      "a configuração de impressão do slide.",
      "o layout do slide.",
      "a formatação da tela de fundo do slide."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "layout",
    "cognitivo": {
      "motivo": "Lembrar o que o botão Novo Slide oferece.",
      "palavraCritica": "Novo Slide"
    },
    "comentario": {
      "resolucao": "D. A seta do botão Novo Slide (Página Inicial) abre a galeria de layouts: Slide de Título, Título e Conteúdo, Comparação etc. Transição, impressão, tela de fundo e tamanho ficam em outras guias.",
      "fundamento": "Microsoft PowerPoint — Página Inicial > Novo Slide.",
      "macete": "Novo Slide → escolhe o LAYOUT.",
      "erroComum": "Marcar a formatação da tela de fundo.",
      "comoBancaPensa": "Recursos reais de outras guias como distratores."
    }
  },
  {
    "id": "PCPE23A-37",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Excel — colar especial (transpor)",
    "subassunto": "Caderno PC-PE 2023, questão 37",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 37; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 37,
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.7,
    "textoApoio": "Planilha 1 (no caderno, imagem do Excel): coluna A, linhas 1 a 7 — José, João, Antônio, Francisca, Antônia, Adriana, Juliana; coluna B, mesmas linhas — 54529, 84113, 76348, 725642, 592815, 567968, 564706.\n\nPlanilha 2 (no caderno, imagem do Excel): os mesmos dados numa só linha de nomes (José, João, Antônio, Francisca, Antônia, Adriana, Juliana) com os valores na linha de baixo (54529, 84113, 76348, 725642, 592815, 567968, 564706).",
    "enunciado": "No Excel, para que um usuário obtenha a planilha 2 a partir da planilha 1, ele deverá selecionar as células de A1 a B7 e, então,",
    "alternativas": [
      "clicar na aba Dados e selecionar o comando Classificar de A a Z (do menor para o maior).",
      "copiar o conteúdo dessas células e, ao colá-lo em outra célula, selecionar a opção Transpor Linhas e Colunas.",
      "inserir tabela com o comando Ctrl + Alt + T.",
      "clicar, nesta ordem, na aba Página Inicial, em Estilos de Célula, em Formato do Número e, por fim, em Vírgula.",
      "clicar na aba Página Inicial e, em seguida, em Mesclar e Centralizar."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "transpor",
    "cognitivo": {
      "motivo": "Reconhecer a operação que troca linhas por colunas.",
      "palavraCritica": "Transpor"
    },
    "comentario": {
      "resolucao": "B. Para virar a coluna em linha, copia-se A1:B7 e cola-se com a opção Transpor (Colar Especial). Classificar só ordena; inserir tabela (Ctrl+Alt+T no Excel em português) só formata o intervalo, não troca linhas por colunas; estilo Vírgula muda o formato numérico; Mesclar e Centralizar junta células.",
      "fundamento": "Microsoft Excel — Colar Especial > Transpor.",
      "macete": "Linha ↔ coluna = Transpor.",
      "erroComum": "Marcar A por achar que a ordem mudou.",
      "comoBancaPensa": "Mostra o resultado e pede o comando."
    }
  },
  {
    "id": "PCPE23A-38",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Redes — protocolos de aplicação",
    "subassunto": "Caderno PC-PE 2023, questão 38",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 38; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 38,
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 60,
    "probReaparecer": 0.7,
    "enunciado": "Assinale a opção que apresenta protocolo de aplicação que funciona ao nível mais elevado da pilha TCP/IP e que é um protocolo ASCII muito simples, utilizado para envio de emails transacionais.",
    "alternativas": [
      "SIP (session initiation protocol)",
      "FTP (file transfer protocol)",
      "HTTP (hypertext transfer protocol)",
      "SMTP (simple mail transfer protocol)",
      "RTSP (real-time streaming protocol)"
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "SMTP",
    "cognitivo": {
      "motivo": "Associar protocolo de aplicação ao envio de e-mail.",
      "palavraCritica": "envio de emails"
    },
    "comentario": {
      "resolucao": "D. O SMTP é o protocolo da camada de aplicação do TCP/IP usado para ENVIAR e-mail (inclusive os transacionais automáticos). SIP é sinalização de voz e vídeo; FTP transfere arquivos; HTTP serve páginas; RTSP controla streaming.",
      "fundamento": "RFC 5321 (SMTP); modelo TCP/IP.",
      "macete": "SMTP envia; POP3/IMAP recebem.",
      "erroComum": "Confundir com HTTP por o e-mail transacional sair de um site.",
      "comoBancaPensa": "Usa siglas reais de aplicação como distratores."
    }
  },
  {
    "id": "PCPE23A-39",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Regra de três composta",
    "subassunto": "Caderno PC-PE 2023, questão 39",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 39; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 39,
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 240,
    "probReaparecer": 0.7,
    "textoApoio": "Situação hipotética 1A3-I\n\nEm uma agência de inteligência, em certo momento, havia 90 casos a serem investigados — 78 deles envolviam roubos e 63 envolviam assassinatos. 30 agentes, trabalhando 6 horas por dia, conseguiram, em 40 dias, reduzir para 70 o número total de casos a serem investigados.",
    "enunciado": "Considere que, na situação hipotética 1A3-I, o chefe da agência de inteligência tenha decidido realizar um mutirão, aumentando o número de agentes para 50, todos trabalhando 8 horas por dia. Nessas circunstâncias, se novos casos não surgirem e o nível de produtividade do período do mutirão permanecer o mesmo de antes, o número de casos a serem investigados será zerado",
    "alternativas": [
      "em menos de 45 dias.",
      "entre 45 e 50 dias.",
      "entre 50 e 55 dias.",
      "entre 55 e 60 dias.",
      "em mais de 60 dias."
    ],
    "gabarito": "E",
    "pegadinha": "troca-numerica",
    "palavraChave": "mutirão",
    "cognitivo": {
      "motivo": "Montar a regra de três com casos, agentes, horas e dias.",
      "palavraCritica": "8 horas / 50 agentes"
    },
    "comentario": {
      "resolucao": "E. Em 40 dias, 30 agentes a 6 h/dia resolveram 20 casos (90 → 70): 30 × 6 × 40 = 7.200 homem-hora para 20 casos, 360 por caso. Os 70 restantes pedem 70 × 360 = 25.200 homem-hora. Com 50 agentes a 8 h/dia (400 por dia): 25.200 ÷ 400 = 63 dias, mais de 60.",
      "fundamento": "Regra de três composta (grandezas diretamente e inversamente proporcionais).",
      "macete": "Converta tudo em 'homem-hora por caso' e divida.",
      "erroComum": "Usar 70 casos como o que foi resolvido, em vez de 20.",
      "comoBancaPensa": "Exige perceber que o dado útil é a redução (20 casos), não o total."
    }
  },
  {
    "id": "PCPE23A-41",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Porcentagem",
    "subassunto": "Caderno PC-PE 2023, questão 41",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 41; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 41,
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.7,
    "textoApoio": "Situação hipotética 1A3-I\n\nEm uma agência de inteligência, em certo momento, havia 90 casos a serem investigados — 78 deles envolviam roubos e 63 envolviam assassinatos. 30 agentes, trabalhando 6 horas por dia, conseguiram, em 40 dias, reduzir para 70 o número total de casos a serem investigados.",
    "enunciado": "Na situação hipotética 1A3-I, o percentual de casos a serem investigados que remanesceram após os 40 primeiros dias de trabalho dos agentes é",
    "alternativas": [
      "menor que 30%.",
      "maior que 30% e menor que 55%.",
      "maior que 55% e menor que 70%.",
      "maior que 70% e menor que 80%.",
      "maior que 80%."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "remanesceram",
    "cognitivo": {
      "motivo": "Calcular a fração que sobrou.",
      "palavraCritica": "remanesceram"
    },
    "comentario": {
      "resolucao": "D. Sobraram 70 de 90 casos: 70/90 ≈ 77,8%, entre 70% e 80%.",
      "fundamento": "Porcentagem simples.",
      "macete": "Remanescente = o que sobrou ÷ total inicial.",
      "erroComum": "Calcular o que foi resolvido (22,2%) e marcar A.",
      "comoBancaPensa": "Pergunta o que sobrou para pegar quem calcula o que saiu."
    }
  },
  {
    "id": "PCPE23A-42",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Tabela-verdade",
    "subassunto": "Caderno PC-PE 2023, questão 42",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 42; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 42,
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.7,
    "textoApoio": "Situação hipotética 1A3-II\n\nPablo, estudante de direito aprovado em concurso público, foi preso por suspeita de tentativa de roubo, à mão armada, de um celular avaliado em R$ 800,00. Seu nome, o de sua mãe, sua idade e seu local de nascimento coincidiam com as informações apuradas na investigação. Além disso, dados de localização do celular de Pablo, um aparelho de última geração avaliado em mais de R$ 5 mil, indicaram que ele estava na cidade na época do crime.\n\nEm sua defesa, ele alegou o que se segue.\n\nP1: “Eu estava na cidade porque fui fazer concurso público.”\n\nP2: “Meu celular vale muito mais que o que me acusam de tentar roubar.”\n\nP3: “Se meu celular vale muito mais que o que me acusam de tentar roubar, não preciso tentar roubá-lo.”\n\nP4: “Se não preciso tentar roubá-lo, não cometi esse crime.”\n\nC: “Logo, não cometi esse crime.”",
    "enunciado": "Com base na situação hipotética 1A3-II, assinale a opção que indica o número de linhas da tabela-verdade da proposição P3.",
    "alternativas": [
      "2",
      "4",
      "8",
      "16",
      "32"
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "linhas da tabela-verdade",
    "cognitivo": {
      "motivo": "Contar as proposições simples de P3.",
      "palavraCritica": "P3"
    },
    "comentario": {
      "resolucao": "B. P3 tem duas proposições simples: 'meu celular vale muito mais que o que me acusam de tentar roubar' e 'preciso tentar roubá-lo'. Linhas = 2^n = 2² = 4.",
      "fundamento": "Lógica proposicional: número de linhas = 2^n (n = proposições simples).",
      "macete": "Conte só as proposições simples distintas; 'não' não cria proposição nova.",
      "erroComum": "Contar cada verbo como proposição e chegar a 8 ou 16.",
      "comoBancaPensa": "Frase longa, com vários verbos, para inflar a contagem."
    }
  },
  {
    "id": "PCPE23A-43",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Negação de proposição simples",
    "subassunto": "Caderno PC-PE 2023, questão 43",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 43; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 43,
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.7,
    "textoApoio": "Situação hipotética 1A3-II\n\nPablo, estudante de direito aprovado em concurso público, foi preso por suspeita de tentativa de roubo, à mão armada, de um celular avaliado em R$ 800,00. Seu nome, o de sua mãe, sua idade e seu local de nascimento coincidiam com as informações apuradas na investigação. Além disso, dados de localização do celular de Pablo, um aparelho de última geração avaliado em mais de R$ 5 mil, indicaram que ele estava na cidade na época do crime.\n\nEm sua defesa, ele alegou o que se segue.\n\nP1: “Eu estava na cidade porque fui fazer concurso público.”\n\nP2: “Meu celular vale muito mais que o que me acusam de tentar roubar.”\n\nP3: “Se meu celular vale muito mais que o que me acusam de tentar roubar, não preciso tentar roubá-lo.”\n\nP4: “Se não preciso tentar roubá-lo, não cometi esse crime.”\n\nC: “Logo, não cometi esse crime.”",
    "enunciado": "A negação da proposição P2 apresentada na situação hipotética 1A3-II pode ser expressa corretamente por",
    "alternativas": [
      "“Meu celular vale muito mais que o que não me acusam de tentar roubar.”.",
      "“Meu celular vale muito menos que o que me acusam de tentar roubar.”.",
      "“Meu celular não vale muito mais que o que me acusam de tentar roubar.”.",
      "“Meu celular vale pouco mais que o que me acusam de tentar roubar.”.",
      "“Meu celular não vale pouco menos que o que não me acusam de não tentar não roubar.”."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "não vale muito mais",
    "cognitivo": {
      "motivo": "Negar uma comparação.",
      "palavraCritica": "não vale muito mais"
    },
    "comentario": {
      "resolucao": "C. A negação de 'vale muito mais que X' é 'não vale muito mais que X'. Dizer 'vale muito menos' ou 'vale pouco mais' é contrário, não negação: há casos em que ambas as frases são falsas.",
      "fundamento": "Lógica proposicional: negação de proposição simples.",
      "macete": "Negar = pôr 'não' no verbo, sem inventar o oposto.",
      "erroComum": "Marcar B, confundindo negação com o contrário.",
      "comoBancaPensa": "Oferece antônimos no lugar da negação lógica."
    }
  },
  {
    "id": "PCPE23A-44",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Equivalências lógicas",
    "subassunto": "Caderno PC-PE 2023, questão 44",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 44; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 44,
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.7,
    "textoApoio": "Situação hipotética 1A3-II\n\nPablo, estudante de direito aprovado em concurso público, foi preso por suspeita de tentativa de roubo, à mão armada, de um celular avaliado em R$ 800,00. Seu nome, o de sua mãe, sua idade e seu local de nascimento coincidiam com as informações apuradas na investigação. Além disso, dados de localização do celular de Pablo, um aparelho de última geração avaliado em mais de R$ 5 mil, indicaram que ele estava na cidade na época do crime.\n\nEm sua defesa, ele alegou o que se segue.\n\nP1: “Eu estava na cidade porque fui fazer concurso público.”\n\nP2: “Meu celular vale muito mais que o que me acusam de tentar roubar.”\n\nP3: “Se meu celular vale muito mais que o que me acusam de tentar roubar, não preciso tentar roubá-lo.”\n\nP4: “Se não preciso tentar roubá-lo, não cometi esse crime.”\n\nC: “Logo, não cometi esse crime.”",
    "enunciado": "Assinale a opção em que está apresentada uma proposição equivalente à P4 da situação hipotética 1A3-II.",
    "alternativas": [
      "“Preciso tentar roubá-lo ou não cometi esse crime.”",
      "“Se preciso tentar roubá-lo, cometi esse crime.”",
      "“Preciso tentar roubá-lo, mas não cometi esse crime.”",
      "“Se não cometi esse crime, não preciso tentar roubá-lo.”",
      "“Precisava tentar roubá-lo e cometi esse crime.”"
    ],
    "gabarito": "A",
    "pegadinha": "negacao-dupla",
    "palavraChave": "ou",
    "cognitivo": {
      "motivo": "Aplicar p → q ≡ ~p ∨ q.",
      "palavraCritica": "Se não preciso..., não cometi"
    },
    "comentario": {
      "resolucao": "A. P4 é 'Se não preciso tentar roubá-lo, não cometi esse crime' (~p → ~q). Pela equivalência p → q ≡ ~p ∨ q: 'Preciso tentar roubá-lo OU não cometi esse crime'. B é a contrária de P4 (p → q); C é a negação; D é a recíproca (~q → ~p); E muda o tempo verbal e vira conjunção.",
      "fundamento": "Lógica proposicional: equivalência condicional ↔ disjunção; contrapositiva.",
      "macete": "Se A, então B ≡ não A ou B ≡ se não B, então não A.",
      "erroComum": "Marcar D achando que é a contrapositiva (a contrapositiva seria 'Se cometi, preciso tentar roubá-lo').",
      "comoBancaPensa": "Põe a recíproca com cara de contrapositiva."
    }
  },
  {
    "id": "PCPE23A-45",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Validade de argumento",
    "subassunto": "Caderno PC-PE 2023, questão 45",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 45; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 45,
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 150,
    "probReaparecer": 0.7,
    "textoApoio": "Situação hipotética 1A3-II\n\nPablo, estudante de direito aprovado em concurso público, foi preso por suspeita de tentativa de roubo, à mão armada, de um celular avaliado em R$ 800,00. Seu nome, o de sua mãe, sua idade e seu local de nascimento coincidiam com as informações apuradas na investigação. Além disso, dados de localização do celular de Pablo, um aparelho de última geração avaliado em mais de R$ 5 mil, indicaram que ele estava na cidade na época do crime.\n\nEm sua defesa, ele alegou o que se segue.\n\nP1: “Eu estava na cidade porque fui fazer concurso público.”\n\nP2: “Meu celular vale muito mais que o que me acusam de tentar roubar.”\n\nP3: “Se meu celular vale muito mais que o que me acusam de tentar roubar, não preciso tentar roubá-lo.”\n\nP4: “Se não preciso tentar roubá-lo, não cometi esse crime.”\n\nC: “Logo, não cometi esse crime.”",
    "enunciado": "A partir dos dados da situação hipotética 1A3-II e do argumento construído por Pablo em sua defesa, assinale a opção correta.",
    "alternativas": [
      "Sob o ponto de vista lógico, o argumento não é válido, o que evidencia que Pablo é culpado.",
      "Sob o ponto de vista lógico, o argumento é válido, o que isenta Pablo de culpa.",
      "Sob o ponto de vista lógico, o argumento não é válido, mas isso não evidencia a culpa de Pablo.",
      "O argumento é válido, mas isso não isenta nem evidencia a culpa de Pablo.",
      "Sob o ponto de vista lógico, o argumento não é válido, o que indica que Pablo precisará juntar novos elementos para provar sua inocência."
    ],
    "gabarito": "D",
    "pegadinha": "generalizacao",
    "palavraChave": "válido",
    "cognitivo": {
      "motivo": "Testar a validade e separar validade de verdade dos fatos.",
      "palavraCritica": "isenta / evidencia a culpa"
    },
    "comentario": {
      "resolucao": "D. De P2 e P3 (modus ponens) sai 'não preciso tentar roubá-lo'; com P4 (modus ponens) sai 'não cometi esse crime'. O argumento é válido. Mas validade só garante que a conclusão decorre das premissas; não prova que as premissas (e a inocência) são verdadeiras nem evidencia culpa.",
      "fundamento": "Lógica de argumentação: validade x verdade; modus ponens.",
      "macete": "Válido = a forma garante a conclusão SE as premissas forem verdadeiras.",
      "erroComum": "Marcar B por confundir argumento válido com prova de inocência.",
      "comoBancaPensa": "Mistura validade formal com consequência jurídica."
    }
  },
  {
    "id": "PCPE23A-46",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Conceito de contabilidade",
    "subassunto": "Caderno PC-PE 2023, questão 46",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 46; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 46,
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 60,
    "probReaparecer": 0.7,
    "enunciado": "Atualmente, a corrente majoritária de pensadores da área de contabilidade a conceitua como",
    "alternativas": [
      "uma subdivisão da administração.",
      "uma forma de arte.",
      "uma ciência social.",
      "uma ciência exata.",
      "uma técnica."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "ciência social",
    "cognitivo": {
      "motivo": "Lembrar a classificação majoritária da contabilidade.",
      "palavraCritica": "ciência social"
    },
    "comentario": {
      "resolucao": "C. A corrente majoritária classifica a contabilidade como ciência social: estuda o patrimônio das entidades, fruto da ação humana.",
      "fundamento": "Doutrina contábil (conceito de contabilidade).",
      "macete": "Contabilidade = ciência SOCIAL (estuda o patrimônio).",
      "erroComum": "Marcar 'ciência exata' pelos cálculos.",
      "comoBancaPensa": "Lista visões antigas (arte, técnica) ao lado da atual."
    }
  },
  {
    "id": "PCPE23A-48",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Atos e fatos administrativos",
    "subassunto": "Caderno PC-PE 2023, questão 48",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 48; gabarito definitivo (alterado após recurso)",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 48,
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 150,
    "probReaparecer": 0.7,
    "enunciado": "Julgue os itens a seguir, relativos a atos e fatos administrativos.\nI A compra, à vista, de mercadorias para revenda constitui um fato administrativo permutativo.\nII A compra de um veículo, com 50% do pagamento em dinheiro e 50% financiado, é um exemplo de fato administrativo misto.\nIII O pagamento de um título vencido e acrescido de juros moratórios e multa é um fato administrativo modificativo.\nAssinale a opção correta.",
    "alternativas": [
      "Apenas o item I está certo.",
      "Apenas o item II está certo.",
      "Apenas os itens I e III estão certos.",
      "Apenas os itens II e III estão certos.",
      "Todos os itens estão certos."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "permutativo / misto",
    "cognitivo": {
      "motivo": "Classificar fatos contábeis (permutativo, modificativo, misto).",
      "palavraCritica": "50% financiado / juros e multa"
    },
    "comentario": {
      "resolucao": "C (I e III), gabarito alterado no recurso (o preliminar era A). I certo: compra de mercadoria à vista troca caixa por estoque (permutativo). II errado: comprar veículo metade à vista e metade financiado não mexe no patrimônio líquido, então é permutativo, não misto. III: o Cebraspe aceitou porque os juros e a multa geram despesa e mudam o patrimônio líquido. O recurso não mudou a doutrina: o pagamento com juros é fato MISTO (baixa da dívida = permuta; juros e multa = modificativo). A banca aceitou 'modificativo' em sentido amplo, porque todo fato misto também modifica o PL. Num item que pergunte 'misto', responda pela doutrina.",
      "fundamento": "Doutrina contábil (fatos permutativos, modificativos e mistos); justificativa do Cebraspe para a alteração do gabarito.",
      "macete": "Mexeu no PL? Não = permutativo. Só PL = modificativo. Permuta + PL = misto (e, em sentido amplo, também 'modifica' o PL).",
      "erroComum": "Achar que todo financiamento é fato misto.",
      "comoBancaPensa": "Item discutível: o gabarito foi alterado após recurso."
    }
  },
  {
    "id": "PCPE23A-49",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Lançamentos contábeis — financiamento",
    "subassunto": "Caderno PC-PE 2023, questão 49",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 49; gabarito definitivo (alterado após recurso)",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 49,
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 180,
    "probReaparecer": 0.7,
    "enunciado": "Uma empresa adquiriu um equipamento de uso produtivo para utilizá-lo por 10 anos. No ato da compra, a empresa pagou uma entrada de 20% do valor do equipamento e financiou os 80% restantes em 60 meses, com juros prefixados. Nessa situação hipotética, para escriturar a referida transação por meio de apenas um lançamento contábil, a empresa deverá, obrigatoriamente, utilizar",
    "alternativas": [
      "apenas uma conta devedora e uma conta credora.",
      "três contas devedoras e uma conta credora.",
      "ao menos duas contas do ativo e três contas do passivo.",
      "uma única conta do ativo e duas contas do passivo.",
      "apenas duas contas do ativo e uma única conta do passivo."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "ao menos",
    "cognitivo": {
      "motivo": "Montar o lançamento de compra com entrada e financiamento de 60 meses.",
      "palavraCritica": "ao menos duas do ativo e três do passivo"
    },
    "comentario": {
      "resolucao": "C, gabarito alterado no recurso (o preliminar era B). Lançamento: D Equipamentos (ativo); D Juros a transcorrer (retificadora do passivo); C Caixa/Bancos (ativo, pela entrada de 20%); C Financiamentos a pagar no curto prazo e C Financiamentos a pagar no longo prazo (as parcelas de 60 meses ficam em parte no circulante e em parte no não circulante). São ao menos duas contas do ativo e três do passivo (contando a retificadora de juros). A justificativa da alteração diz que a opção B não pode ser aceita porque há ao menos duas contas do ativo e três do passivo. A e B erram porque há ao menos duas contas credoras (Caixa e Financiamento). D erra porque há duas contas do ativo (Equipamento e Caixa). E erra porque há mais de uma conta do passivo. Se os juros a transcorrer também forem separados em curto e longo prazo, são quatro contas do passivo, e o 'ao menos' cobre os dois casos.",
      "fundamento": "Lei 6.404/1976, art. 180 (passivo circulante x não circulante); justificativa do Cebraspe para a alteração do gabarito.",
      "macete": "Financiamento longo: separe curto e longo prazo; juros prefixados vão para 'a transcorrer'.",
      "erroComum": "Confiar na justificativa preliminar, que somou as contas errado (listou 2 devedoras e 2 credoras e concluiu 'três devedoras e uma credora').",
      "comoBancaPensa": "Item discutível: o gabarito foi alterado após recurso."
    }
  },
  {
    "id": "PCPE23A-50",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Desconto de duplicatas",
    "subassunto": "Caderno PC-PE 2023, questão 50",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 50; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 50,
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 150,
    "probReaparecer": 0.7,
    "enunciado": "Para reforçar seu caixa, uma empresa recorreu ao desconto bancário de alguns títulos emitidos por ela mesma. Sobre essa operação incidiram juros, cobrados antecipadamente, e tarifas bancárias. A partir da situação hipotética anterior, assinale a opção que apresenta corretamente a contabilização da referida operação na tomadora do crédito, desconsiderados os valores envolvidos.",
    "alternativas": [
      "débito – despesas bancárias débito – despesa de juros débito – conta-corrente bancária crédito – títulos a receber",
      "débito – conta-corrente bancária crédito – empréstimos a pagar débito – despesas bancárias crédito – juros passivos a transcorrer",
      "débito – despesas financeiras débito – bancos crédito – bancos crédito – empréstimos a pagar",
      "débito – bancos débito – encargos a transcorrer débito – despesas bancárias crédito – títulos descontados",
      "débito – despesas financeiras débito – conta-corrente crédito – juros ativos a transcorrer crédito – títulos descontados"
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "títulos descontados",
    "cognitivo": {
      "motivo": "Contabilizar o desconto bancário de títulos na empresa que toma o crédito.",
      "palavraCritica": "títulos descontados / encargos a transcorrer"
    },
    "comentario": {
      "resolucao": "D. Entra no banco o valor líquido (D Bancos); os juros antecipados vão para D Encargos a transcorrer (retificadora de Títulos descontados, no passivo; a justificativa do Cebraspe o chama de ativo, classificação antiga); as tarifas são D Despesas bancárias; a obrigação é C Títulos descontados. A e E dão baixa em contas erradas ('títulos a receber', 'juros ativos'). B erra ao usar 'empréstimos a pagar' e ao CREDITAR os juros a transcorrer; C lança os juros como despesa imediata.",
      "fundamento": "Contabilidade geral: operações de desconto de duplicatas (regime de competência).",
      "macete": "Desconto: D Bancos + D Encargos a transcorrer + D Despesas bancárias / C Títulos descontados.",
      "erroComum": "Lançar os juros direto como despesa.",
      "comoBancaPensa": "Distratores com nomes de conta plausíveis."
    }
  },
  {
    "id": "PCPE23A-51",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Balancete de verificação",
    "subassunto": "Caderno PC-PE 2023, questão 51",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 51; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 51,
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.7,
    "enunciado": "O efeito líquido da movimentação do período sobre o saldo de uma conta é explicitado por meio de",
    "alternativas": [
      "apenas balancetes de duas colunas.",
      "balancetes de duas ou quatro colunas.",
      "apenas balancetes de seis colunas.",
      "balancetes de seis ou oito colunas.",
      "apenas balancetes de oito colunas."
    ],
    "gabarito": "E",
    "pegadinha": "restricao-indevida",
    "palavraChave": "oito colunas",
    "cognitivo": {
      "motivo": "Saber qual modelo de balancete mostra o efeito líquido do movimento.",
      "palavraCritica": "efeito líquido da movimentação"
    },
    "comentario": {
      "resolucao": "E. Só o balancete de oito colunas tem as duas colunas extras que mostram se o movimento do período foi devedor ou credor no saldo de cada conta.",
      "fundamento": "Contabilidade geral: modelos de balancete (2, 4, 6 e 8 colunas).",
      "macete": "Efeito líquido do movimento = 8 colunas.",
      "erroComum": "Marcar o de seis colunas, que mostra saldo anterior, movimento e saldo atual.",
      "comoBancaPensa": "Pede um detalhe de formato que só um modelo tem."
    }
  },
  {
    "id": "PCPE23A-52",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Balanço patrimonial (CPC 26)",
    "subassunto": "Caderno PC-PE 2023, questão 52",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 52; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 52,
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 150,
    "probReaparecer": 0.7,
    "enunciado": "Conforme as Normas Brasileiras de Contabilidade, assinale a opção correta a respeito do balanço patrimonial.",
    "alternativas": [
      "O ativo deve ser organizado por grau de liquidez, e o passivo, por grau de exigibilidade, iniciando-se pelas contas menos líquidas e exigíveis até as mais líquidas e exigíveis.",
      "O passivo não circulante deve expressar todas as obrigações de longo prazo vencidas e com cláusula de cobrança imediata, em caso de inadimplemento.",
      "Os valores relativos a aplicações de recursos para constituição de ativo diferido devem ser apresentados apenas em conta adequada de ativos não circulantes.",
      "O balanço patrimonial deve apresentar conta que expresse o total de ativos classificados como disponíveis para venda, caso a legislação permita.",
      "O patrimônio líquido deve conter conta adequada para a necessária reavaliação de itens patrimoniais ativos."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "disponíveis para venda",
    "cognitivo": {
      "motivo": "Lembrar o conteúdo mínimo do balanço no CPC 26.",
      "palavraCritica": "ativos classificados como disponíveis para venda"
    },
    "comentario": {
      "resolucao": "D. O item 54 do CPC 26 (R1) manda o balanço apresentar, respeitada a legislação, o total de ativos classificados como disponíveis para venda (CPC 31). A errada: a ordem é da maior para a menor liquidez e exigibilidade. B errada: passivo não circulante é obrigação de longo prazo, não vencida. C errada: o ativo diferido foi extinto (Lei 11.941/2009). E errada: a reavaliação de ativos é proibida desde a Lei 11.638/2007.",
      "fundamento": "CPC 26 (R1), item 54; Lei 6.404/1976, arts. 178 e 182, com as Leis 11.638/2007 e 11.941/2009.",
      "macete": "Diferido e reavaliação: extintos. Ordem: do mais líquido para o menos.",
      "erroComum": "Marcar C ou E por lembrar da Lei 6.404 antiga.",
      "comoBancaPensa": "Usa grupos extintos pela convergência às normas internacionais."
    }
  },
  {
    "id": "PCPE23A-53",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Demonstração do resultado (CPC 26)",
    "subassunto": "Caderno PC-PE 2023, questão 53",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 53; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 53,
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 150,
    "probReaparecer": 0.7,
    "enunciado": "De acordo com as Normas Brasileiras de Contabilidade, a demonstração de resultado do exercício deve apresentar",
    "alternativas": [
      "os resultados empresariais organizados por critérios que excluam a segregação em operacionais e não operacionais.",
      "os resultados de negócios empresarias em continuidade, deixando de evidenciar operações descontinuadas.",
      "os dividendos por ação tanto dos acionistas majoritários quanto dos minoritários.",
      "todos os custos, operacionais ou não, inclusive os custos de oportunidade.",
      "contas de resultados abrangentes que tenham afetado a posição patrimonial dos sócios ou acionistas."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "resultados abrangentes",
    "cognitivo": {
      "motivo": "Julgar o conteúdo da DRE pelas normas brasileiras.",
      "palavraCritica": "resultados abrangentes"
    },
    "comentario": {
      "resolucao": "E (gabarito do Cebraspe). A banca justificou que os resultados abrangentes que mudam o direito dos sócios devem ser evidenciados. Atenção: pelo CPC 26 (R1), no Brasil os outros resultados abrangentes vão para a Demonstração do Resultado Abrangente (DRA), apresentada como demonstração própria; leia a alternativa nesse sentido amplo. A errada: a lei societária mantém a separação entre o resultado operacional e as outras receitas e despesas (Lei 6.404, art. 187, IV, redação da Lei 11.941/2009). B errada: o CPC 26 (item 98) e o CPC 31 mandam evidenciar operações descontinuadas. C errada: dividendo por ação vai na DMPL ou nas notas explicativas, não na DRE (CPC 26, item 107). D errada: custo de oportunidade não é lançado.",
      "fundamento": "CPC 26 (R1), itens 10A, 81A, 82A, 98 e 107; CPC 31; Lei 6.404/1976, art. 187.",
      "macete": "Resultado abrangente: DRE + DRA. Operação descontinuada: sempre evidenciada.",
      "erroComum": "Marcar A por não lembrar a separação operacional x não operacional da Lei 6.404.",
      "comoBancaPensa": "Cobra a nomenclatura das normas convergidas (CPC 26)."
    }
  },
  {
    "id": "PCPE23A-55",
    "disciplina": "Estatística",
    "assunto": "Medidas de dispersão — amplitude",
    "subassunto": "Caderno PC-PE 2023, questão 55",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 55; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 55,
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 60,
    "probReaparecer": 0.7,
    "enunciado": "[No caderno: gráfico de linhas com a taxa anual de determinado crime em Pernambuco, de 2004 a 2021. Fonte: Internet: <www.sds.pe.gov.br>. Os valores necessários estão no enunciado.] A figura precedente mostra a evolução temporal da taxa de determinado crime, de 2004 a 2021, com valores por 100 mil habitantes, no estado de Pernambuco. Nesse período, essa taxa atingiu o pico em 2017 (57 por 100 mil habitantes), alcançando o menor patamar dessa série histórica em 2021 (34 por 100 mil habitantes). A diferença entre esses extremos, de 23 por 100 mil habitantes, representa uma medida de dispersão conhecida como",
    "alternativas": [
      "desvio padrão.",
      "variância.",
      "curtose.",
      "intervalo interquartil.",
      "amplitude amostral."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "diferença entre esses extremos",
    "cognitivo": {
      "motivo": "Reconhecer a medida pela definição.",
      "palavraCritica": "diferença entre os extremos"
    },
    "comentario": {
      "resolucao": "E. Máximo menos mínimo (57 − 34 = 23) é a amplitude amostral (ou total). Desvio padrão e variância medem afastamento da média; o intervalo interquartil é Q3 − Q1; curtose mede achatamento, não dispersão.",
      "fundamento": "Estatística descritiva: medidas de dispersão.",
      "macete": "Máximo − mínimo = amplitude.",
      "erroComum": "Marcar intervalo interquartil por também ser uma diferença.",
      "comoBancaPensa": "Lista medidas de dispersão reais e uma de forma (curtose)."
    }
  },
  {
    "id": "PCPE23A-56",
    "disciplina": "Estatística",
    "assunto": "Probabilidade condicional",
    "subassunto": "Caderno PC-PE 2023, questão 56",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 56; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 56,
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 240,
    "probReaparecer": 0.7,
    "enunciado": "Considerados dois eventos aleatórios E1 e E2, tais que P(E1 ∩ E2 | E1) = 0,3, P(E1 | E2) = 0,4 e P(E1 ∪ E2) = 0,87, o valor da probabilidade de ocorrência do evento E1 é igual a",
    "alternativas": [
      "0,3.",
      "0,4.",
      "0,6.",
      "0,7.",
      "0,9."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "P(E1 ∪ E2)",
    "cognitivo": {
      "motivo": "Combinar probabilidade condicional e a regra da soma.",
      "palavraCritica": "P(E1 ∩ E2 | E1) = 0,3"
    },
    "comentario": {
      "resolucao": "C. P(E1 ∩ E2 | E1) = P(E1 ∩ E2)/P(E1) = 0,3, então P(E1 ∩ E2) = 0,3·P(E1). P(E1 | E2) = 0,4 dá P(E2) = P(E1 ∩ E2)/0,4 = 0,75·P(E1). Pela soma: 0,87 = P(E1) + 0,75·P(E1) − 0,3·P(E1) = 1,45·P(E1), logo P(E1) = 0,6.",
      "fundamento": "Probabilidade: P(A|B) = P(A ∩ B)/P(B); P(A ∪ B) = P(A) + P(B) − P(A ∩ B).",
      "macete": "Escreva tudo em função de P(E1) e use a regra da soma.",
      "erroComum": "Marcar 0,3 por ler P(E1 ∩ E2 | E1) como P(E1).",
      "comoBancaPensa": "Dados condicionais cruzados para forçar o sistema de equações."
    }
  },
  {
    "id": "PCPE23A-57",
    "disciplina": "Estatística",
    "assunto": "Eventos independentes",
    "subassunto": "Caderno PC-PE 2023, questão 57",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 57; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 57,
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.7,
    "enunciado": "Supondo-se que os eventos A, B, C e D sejam coletivamente independentes, de maneira que P(A) = 0,4, P(B) = 0,3, P(C) = 0,2 e P(D) = 0,1, é correto afirmar que o valor da probabilidade de ocorrência do evento A ∩ B ∩ C ∩ D é igual a",
    "alternativas": [
      "0.",
      "0,0024.",
      "0,0128.",
      "0,0256.",
      "0,2500."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "coletivamente independentes",
    "cognitivo": {
      "motivo": "Multiplicar probabilidades de eventos independentes.",
      "palavraCritica": "coletivamente independentes"
    },
    "comentario": {
      "resolucao": "B. Independentes: P(A ∩ B ∩ C ∩ D) = 0,4 × 0,3 × 0,2 × 0,1 = 0,0024. Não é zero porque não são mutuamente excludentes, e não pode passar de P(D) = 0,1.",
      "fundamento": "Probabilidade: independência coletiva.",
      "macete": "Independentes → multiplica. Excludentes → interseção zero.",
      "erroComum": "Marcar 0 confundindo independentes com mutuamente excludentes.",
      "comoBancaPensa": "Põe o zero para quem troca os conceitos."
    }
  },
  {
    "id": "PCPE23A-58",
    "disciplina": "Estatística",
    "assunto": "Técnicas de amostragem",
    "subassunto": "Caderno PC-PE 2023, questão 58",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 58; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 58,
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.7,
    "enunciado": "Um estudo acerca da saúde mental de detentos foi efetuado em determinada penitenciária que reúne 2 mil detentos acomodados em 100 celas. O levantamento dos dados foi conduzido da seguinte forma: dez celas foram selecionadas mediante sorteio aleatório, e todos os 193 detentos encontrados nessas celas foram entrevistados por uma equipe psicossocial. No levantamento amostral da situação hipotética apresentada, a técnica de amostragem empregada foi a",
    "alternativas": [
      "aleatória simples.",
      "estratificada com alocação uniforme.",
      "estratificada com alocação proporcional.",
      "sistemática.",
      "por conglomerados."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "conglomerados",
    "cognitivo": {
      "motivo": "Identificar a técnica pela forma do sorteio.",
      "palavraCritica": "dez celas foram selecionadas / todos os detentos"
    },
    "comentario": {
      "resolucao": "E. Sorteiam-se grupos (celas) e entrevistam-se todos os elementos de cada grupo sorteado: amostragem por conglomerados. Não houve estratos nem sorteio individual de detentos nem intervalo sistemático.",
      "fundamento": "Estatística: amostragem por conglomerados, estratificada, sistemática e aleatória simples.",
      "macete": "Sorteia o GRUPO e pega todos dentro = conglomerado. Divide em grupos e sorteia DENTRO de cada um = estratificada.",
      "erroComum": "Marcar aleatória simples por haver sorteio.",
      "comoBancaPensa": "Descreve o procedimento sem dizer o nome."
    }
  },
  {
    "id": "PCPE23A-59",
    "disciplina": "Estatística",
    "assunto": "Amostragem estratificada — alocação de Neyman",
    "subassunto": "Caderno PC-PE 2023, questão 59",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 59; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 59,
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 180,
    "probReaparecer": 0.7,
    "textoApoio": "Quadro (estrato — tamanho populacional — desvio padrão): I — 50.000 — 5; II — 80.000 — 4; III — 120.000 — 3; IV — 160.000 — 2; V — 190.000 — 1; total — 600.000.",
    "enunciado": "Suponha que uma população formada por 600 mil pessoas se encontre distribuída em cinco estratos, conforme o quadro precedente, que mostra, ainda, o desvio padrão da variável de interesse. Para a estimação da média populacional dessa variável de interesse mediante amostragem estratificada com alocação ótima de Neyman, o estrato que deve contribuir com o maior número de unidades amostrais é o",
    "alternativas": [
      "I.",
      "II.",
      "III.",
      "IV.",
      "V."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "alocação ótima de Neyman",
    "cognitivo": {
      "motivo": "Aplicar n_h proporcional a N_h × σ_h.",
      "palavraCritica": "Neyman"
    },
    "comentario": {
      "resolucao": "C. Na alocação de Neyman, o tamanho da amostra de cada estrato é proporcional a N_h × σ_h. Em milhares: I 50×5 = 250; II 80×4 = 320; III 120×3 = 360; IV 160×2 = 320; V 190×1 = 190. O maior é o estrato III.",
      "fundamento": "Amostragem estratificada: alocação ótima de Neyman, n_h ∝ N_h·σ_h quando o custo por unidade é igual entre os estratos.",
      "macete": "Neyman: tamanho × desvio padrão. Proporcional: só tamanho.",
      "erroComum": "Marcar V (maior estrato) usando a alocação proporcional.",
      "comoBancaPensa": "Põe o maior estrato com o menor desvio para punir quem só olha o tamanho."
    }
  },
  {
    "id": "PCPE23A-60",
    "disciplina": "Estatística",
    "assunto": "Tamanho amostral e erro padrão",
    "subassunto": "Caderno PC-PE 2023, questão 60",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2023,
    "origem": "Cebraspe · caderno da prova PC-PE 2023, Agente de Polícia (aplicada em 25/2/2024), questão 60; gabarito definitivo",
    "caderno": "PCPE2023-AGENTE",
    "ordemCaderno": 60,
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.7,
    "enunciado": "Considere que um pesquisador deseje estimar a média populacional de uma variável de interesse mediante amostragem aleatória simples com reposição. Nesse caso, para que o erro padrão da média amostral seja igual a 4% do desvio padrão populacional dessa variável de interesse, o tamanho da amostra deverá ser igual a",
    "alternativas": [
      "625.",
      "400.",
      "256.",
      "25.",
      "4."
    ],
    "gabarito": "A",
    "pegadinha": "troca-numerica",
    "palavraChave": "4% do desvio padrão",
    "cognitivo": {
      "motivo": "Usar EP = σ/√n.",
      "palavraCritica": "erro padrão = 4% de σ"
    },
    "comentario": {
      "resolucao": "A. Com reposição, EP = σ/√n. Para EP = 0,04σ: √n = 1/0,04 = 25, então n = 625. 25 é a raiz, não o tamanho.",
      "fundamento": "Inferência: erro padrão da média amostral.",
      "macete": "EP = σ/√n → n = (1/fração)².",
      "erroComum": "Marcar 25 esquecendo de elevar ao quadrado.",
      "comoBancaPensa": "Põe a raiz entre as opções."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE2023_CADERNO_AGENTE);
