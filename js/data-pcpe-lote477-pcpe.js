/* QuestLab v2 · PC-PE · Lote 477 · Matemática
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE477 = [
  {
    "id": "PCPE-62797",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Probabilidade",
    "subassunto": "Probabilidade condicional",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "A tabela a seguir mostra a distribuição de 1000 alunos classificados por gênero e se participaram ou não de uma atividade extracurricular\n\nA probabilidade de sortear ao acaso um aluno do sexo feminino, dado que esse aluno não participou da atividade extracurricular é igual a:",
    "alternativas": [
      "2/3.",
      "3/4.",
      "1/3.",
      "1/4.",
      "2/5."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "dado que esse aluno não participou",
    "cognitivo": {
      "motivo": "O item cobra o universo restrito.",
      "palavraCritica": "dado que esse aluno não participou"
    },
    "comentario": {
      "resolucao": "C. Entre os 600 que não participaram, 200 são do sexo feminino: 200/600 = 1/3.\n\nAlternativa por alternativa:\nA) Errada: Errada: 2/3 é a probabilidade de ser do sexo masculino no mesmo grupo.\nB) Errada: Errada: 3/4 não corresponde a nenhuma razão pedida.\nC) Certa: Correta: 200/600 = 1/3. É a resposta.\nD) Errada: Errada: 1/4 não considera o total de não participantes.\nE) Errada: Errada: 2/5 é a fração de alunos que participaram (400/1.000).",
      "fundamento": "Probabilidade — probabilidade condicional\n\nA expressão dado que restringe o universo de resultados. Em vez dos 1.000 alunos, consideram-se apenas os que não participaram da atividade, que são 600. Dentro desse grupo, contam-se as pessoas do sexo feminino, 200. A probabilidade condicional é a razão P(F | não participou) = 200/600 = 1/3, o mesmo que P(F e não participou)/P(não participou) = 0,2/0,6. Se a pergunta fosse a probabilidade de não participar dado que é do sexo feminino, o denominador seria 500 e a resposta 2/5.",
      "macete": "O que vem depois de dado que é o novo denominador.",
      "erroComum": "Dividir pelo total geral ou inverter a condição.",
      "comoBancaPensa": "O item cobra o universo restrito."
    },
    "textoApoio": "Tabela (gênero; participou; não participou; total): feminino 300, 200, 500; masculino 100, 400, 500; total 400, 600, 1000."
  },
  {
    "id": "PCPE-62793",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Geometria plana",
    "subassunto": "Área de figura em escada",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Uma área de recreação será construída no formato abaixo, conforme as medidas. em metros, indicadas:\n\nA área dessa convivência, em metros quadrados, é:",
    "alternativas": [
      "70.",
      "72.",
      "74.",
      "76.",
      "78."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "formato abaixo",
    "cognitivo": {
      "motivo": "Testa decomposição e leitura de cotas.",
      "palavraCritica": "formato abaixo"
    },
    "comentario": {
      "resolucao": "B. Dividindo em três retângulos verticais: 6 × 5 + 4 × 8 + 1 × 10 = 72 m².\n\nAlternativa por alternativa:\nA) Errada: Errada: 70 omite parte de um dos retângulos.\nB) Certa: Correta: 30 + 32 + 10 = 72. É a resposta.\nC) Errada: Errada: 74 soma uma faixa a mais. Por isso, não serve.\nD) Errada: Errada: 76 não resulta das cotas. Por isso, não serve.\nE) Errada: Errada: 78 superestima a figura. Por isso, não serve.",
      "fundamento": "Geometria plana — decomposição de figura\n\nA figura tem base horizontal e lado direito vertical, com degraus à esquerda. Pelas cotas, há três faixas verticais: a primeira tem 6 m de largura e 5 m de altura; a segunda, 4 m de largura e altura 5 + 3 = 8 m; a terceira, 1 m de largura e altura 8 + 2 = 10 m. As áreas são 30, 32 e 10 m², total 72 m². Também se pode completar o retângulo maior, de 11 por 10, e subtrair os três vazios. O segredo é somar as alturas dos degraus à medida que se avança, sem confundir cota de degrau com altura total.",
      "macete": "Acumule as alturas ao subir os degraus.",
      "erroComum": "Usar 3 e 2 como alturas totais das faixas.",
      "comoBancaPensa": "Testa decomposição e leitura de cotas."
    },
    "textoApoio": "Figura em escada (medidas em metros): lado esquerdo 5; primeiro degrau, horizontal 6; subida 3; horizontal 4; subida 2; topo 1. A base é reta e o lado direito é vertical."
  },
  {
    "id": "PCPE-57985",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Geometria espacial",
    "subassunto": "Volume de pirâmide",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 180,
    "probReaparecer": 0.55,
    "enunciado": "A base de uma pirâmide reta é um quadrado com lados de medida 4 cm. As arestas laterais dessa pirâmide medem 13 cm. O volume em litros dessa pirâmide é igual a:",
    "alternativas": [
      "0,056.",
      "0,56.",
      "5,6.",
      "56.",
      "560."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "pirâmide reta",
    "cognitivo": {
      "motivo": "O item junta Pitágoras, volume e conversão.",
      "palavraCritica": "pirâmide reta"
    },
    "comentario": {
      "resolucao": "B. Com lado 4√15 cm e aresta lateral 13 cm, a altura é 7 cm e o volume 560 cm³ = 0,56 L.\n\nAlternativa por alternativa:\nA) Errada: Errada: 0,056 L é dez vezes menor que o volume.\nB) Certa: Correta: 560 cm³ equivalem a 0,56 L.\nC) Errada: Errada: 5,6 L é dez vezes maior. Por isso, não serve.\nD) Errada: Errada: 56 L confunde a conversão de unidades.\nE) Errada: Errada: 560 é o valor em cm³, e não em litros.",
      "fundamento": "Geometria espacial — volume da pirâmide\n\nNa fonte, o lado do quadrado é 4√15 cm: a parte √15 aparece como imagem e sumiu do texto corrido. A área da base é (4√15)² = 240 cm². Numa pirâmide reta de base quadrada, a aresta lateral, a altura e a metade da diagonal formam um triângulo retângulo. A meia diagonal é 4√15·√2/2 = 2√30, cujo quadrado é 120. Assim, h² = 13² – 120 = 49 e h = 7 cm. O volume é (1/3)·240·7 = 560 cm³. Como 1 litro tem 1.000 cm³, são 0,56 L.",
      "macete": "Meia diagonal, aresta e altura formam o triângulo retângulo.",
      "erroComum": "Usar a apótema no lugar da aresta ou esquecer o terço.",
      "comoBancaPensa": "O item junta Pitágoras, volume e conversão."
    },
    "textoApoio": "Atenção: na fonte, a medida do lado da base é 4√15 cm. O radical √15 é uma imagem e não aparece no texto do enunciado."
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE477);
