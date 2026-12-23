/* QuestLab v2 · PC-PE · Lote 478 · Estatística
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE478 = [
  {
    "id": "PCPE-62794",
    "disciplina": "Estatística",
    "assunto": "Porcentagem",
    "subassunto": "Frequências condicionais",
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
    "enunciado": "A tabela abaixo apresenta a distribuição de um grupo de 200 detidos segundo o tipo de crime que cometeram (Tráfico de Drogas ou Furto) e o sexo (Homem ou Mulher)\n\n A única afirmação errada é:",
    "alternativas": [
      "Um em cada três homens foram detidos por tráfico de drogas.",
      "75% das mulheres foram detidas por furto.",
      "dois em cada três detidos por tráfico de drogas são homens.",
      "40% dos homens foram detidos por furto.",
      "60% dos detidos são homens."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "única afirmação errada",
    "cognitivo": {
      "motivo": "O distrator troca o número 40 de contagem por porcentagem.",
      "palavraCritica": "única afirmação errada"
    },
    "comentario": {
      "resolucao": "D. Dos 120 homens, 80 foram detidos por furto, cerca de 66,7%, e não 40%.\n\nAlternativa por alternativa:\nA) Afirmação correta: Errada: 40 de 120 homens é um terço, afirmação verdadeira.\nB) Afirmação correta: Errada: 60 de 80 mulheres é 75%, afirmação verdadeira.\nC) Afirmação correta: Errada: 40 de 60 detidos por tráfico são homens, dois terços.\nD) Gabarito (afirmação errada): Correta: é a afirmação falsa, pois 80/120 ≈ 66,7%.\nE) Afirmação correta: Errada: 120 de 200 é 60%, afirmação verdadeira.",
      "fundamento": "Estatística descritiva — tabela de contingência\n\nOs totais são 120 homens (40 por tráfico e 80 por furto), 80 mulheres (20 e 60) e 200 detidos. Cada frase define seu próprio denominador: entre os homens, entre as mulheres, entre os detidos por tráfico ou no total. A alternativa que afirma 40% dos homens por furto é a falsa, porque a razão correta é 80/120, aproximadamente 66,7%. Note que 40 é a quantidade de homens presos por tráfico, o que explica a troca. Como o enunciado pede a afirmação errada, as outras quatro precisam ser conferidas como verdadeiras antes de marcar.",
      "macete": "Defina o denominador de cada frase.",
      "erroComum": "Trocar contagem por porcentagem ou esquecer que se pede a errada.",
      "comoBancaPensa": "O distrator troca o número 40 de contagem por porcentagem."
    },
    "textoApoio": "Tabela (tipo de crime; homens; mulheres): tráfico de drogas 40 e 20; furto 80 e 60."
  },
  {
    "id": "PCPE-55359",
    "disciplina": "Estatística",
    "assunto": "Medidas de posição",
    "subassunto": "Mediana de dados agrupados",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 150,
    "probReaparecer": 0.65,
    "enunciado": "Durante uma análise do desempenho dos candidatos na prova objetiva de um concurso público, foi selecionada uma amostra de 100 candidatos, dentre os 1000 inscritos. As notas foram agrupadas em classes de amplitude constante, conforme a tabela abaixo.\n\nMarque a alternativa que corresponde à estimativa da mediana dessas notas.",
    "alternativas": [
      "4,82",
      "5,64",
      "6,14",
      "6,82",
      "7,14"
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "estimativa da mediana",
    "cognitivo": {
      "motivo": "Testa a fórmula em tabela de classes.",
      "palavraCritica": "estimativa da mediana"
    },
    "comentario": {
      "resolucao": "B. A classe mediana é 4 a 6 e a mediana é 4 + (50 – 32)/22 × 2 ≈ 5,64.\n\nAlternativa por alternativa:\nA) Errada: Errada: 4,82 fica antes da posição central.\nB) Certa: Correta: 4 + 1,636 ≈ 5,64. É a resposta.\nC) Errada: Errada: 6,14 já está na classe seguinte.\nD) Errada: Errada: 6,82 ultrapassa a classe mediana.\nE) Errada: Errada: 7,14 está longe da posição 50.",
      "fundamento": "Estatística descritiva — mediana por interpolação\n\nCom dados em classes, localiza-se primeiro a classe que contém a posição n/2 = 50. As frequências acumuladas são 12, 32, 54, 90 e 100, de modo que a posição 50 cai na classe de 4,0 a 6,0. A fórmula é Md = L + [(n/2 – F_ant)/f] × h, em que L = 4 é o limite inferior, F_ant = 32, f = 22 e h = 2. Então, Md = 4 + (18/22) × 2 ≈ 5,64. A interpolação supõe que as notas se distribuem uniformemente dentro da classe, por isso o resultado é uma estimativa.",
      "macete": "Ache a classe pela acumulada antes de interpolar.",
      "erroComum": "Usar a acumulada da própria classe no lugar da anterior.",
      "comoBancaPensa": "Testa a fórmula em tabela de classes."
    },
    "textoApoio": "Tabela \"Distribuição de Frequência das Notas\" (classe; frequência): 0,0 |— 2,0: 12; 2,0 |— 4,0: 20; 4,0 |— 6,0: 22; 6,0 |— 8,0: 36; 8,0 |— 10,0: 10."
  },
  {
    "id": "PCPE-55319",
    "disciplina": "Estatística",
    "assunto": "Medidas de dispersão",
    "subassunto": "Variância e desvio padrão amostrais",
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
    "enunciado": "Uma rede de supermercados realizou um estudo para estimar a variabilidade das vendas de um determinado produto. Para isso, foi selecionada uma amostra aleatória de cinco filiais. O número de unidades vendidas em cada filial durante uma semana foi registrado conforme a tabela abaixo.\n\nConsiderando que os dados apresentados representam uma amostra, assinale a alternativa que apresenta, respectivamente, a média amostral, a variância amostral e o desvio padrão amostral.",
    "alternativas": [
      "9,00 ; 16,50 ; 4,06",
      "9,00 ; 13,20 ; 3,63",
      "8,80 ; 16,50 ; 4,06",
      "9,00 ; 18,50 ; 4,30",
      "8,60 ; 13,20 ; 3,63"
    ],
    "gabarito": "A",
    "pegadinha": "troca-numerica",
    "palavraChave": "variabilidade das vendas",
    "cognitivo": {
      "motivo": "O distrator usa o divisor populacional.",
      "palavraCritica": "variabilidade das vendas"
    },
    "comentario": {
      "resolucao": "A. A média é 9, a variância amostral é 66/4 = 16,5 e o desvio padrão √16,5 ≈ 4,06.\n\nAlternativa por alternativa:\nA) Certa: Correta: 9,00; 16,50 e 4,06. É a resposta.\nB) Errada: Errada: 13,20 é a variância com divisor n, e não n – 1.\nC) Errada: Errada: a média é 9, e não 8,8. Por isso, não serve.\nD) Errada: Errada: a soma dos quadrados dos desvios é 66, o que não leva a 18,50.\nE) Errada: Errada: média e variância estão erradas.",
      "fundamento": "Estatística descritiva — medidas amostrais\n\nOs valores são 10, 4, 15, 7 e 9, com soma 45 e média 9. Os desvios são 1, –5, 6, –2 e 0, e a soma dos quadrados é 1 + 25 + 36 + 4 + 0 = 66. Para dados de uma amostra, a variância usa divisor n – 1 = 4: 66/4 = 16,5. O desvio padrão é a raiz, cerca de 4,06. Se fosse população, o divisor seria 5 e a variância 13,2, com desvio 3,63: essa é a armadilha oferecida pela alternativa com esses números. O ajuste de n – 1 corrige o viés da estimativa feita a partir da amostra.",
      "macete": "Amostra divide por n – 1.",
      "erroComum": "Dividir por n e marcar 13,2.",
      "comoBancaPensa": "O distrator usa o divisor populacional."
    },
    "textoApoio": "Tabela (filial; número de vendas): A 10; B 4; C 15; D 7; E 9."
  },
  {
    "id": "PCPE-57948",
    "disciplina": "Estatística",
    "assunto": "Medidas de dispersão",
    "subassunto": "Variância populacional",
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
    "enunciado": "Uma população com N elementos possui desvio padrão igual a 3 e média igual a 8.\n\nSabe-se que: \n\nO valor de N será igual a:",
    "alternativas": [
      "20.",
      "25.",
      "30.",
      "35.",
      "40."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "desvio padrão igual a 3",
    "cognitivo": {
      "motivo": "A soma dos quadrados indica qual fórmula usar.",
      "palavraCritica": "desvio padrão igual a 3"
    },
    "comentario": {
      "resolucao": "C. σ² = Σx²/N – μ²: 9 = 2.190/N – 64, logo N = 30.\n\nAlternativa por alternativa:\nA) Errada: Errada: com N = 20, a variância seria 45,5.\nB) Errada: Errada: com N = 25, a variância seria 23,6, e não 9.\nC) Certa: Correta: 2.190/30 = 73 e 73 – 64 = 9.\nD) Errada: Errada: com N = 35, a variância seria cerca de -1,4, o que é impossível.\nE) Errada: Errada: com N = 40, a média dos quadrados ficaria abaixo de 64.",
      "fundamento": "Estatística descritiva — relação entre variância e média dos quadrados\n\nA variância populacional pode ser escrita como a média dos quadrados menos o quadrado da média: σ² = (Σxᵢ²)/N – μ². Com σ = 3, σ² = 9, e com μ = 8, μ² = 64. A soma dos quadrados informada é 2.190. Substituindo: 9 = 2.190/N – 64, portanto 2.190/N = 73 e N = 30. A fórmula evita calcular os desvios um a um e é a mais útil quando o enunciado entrega a soma dos quadrados. Lembre que o desvio padrão precisa ser elevado ao quadrado antes de entrar na expressão.",
      "macete": "Variância: média dos quadrados menos quadrado da média.",
      "erroComum": "Usar o desvio 3 no lugar da variância 9.",
      "comoBancaPensa": "A soma dos quadrados indica qual fórmula usar."
    },
    "textoApoio": "Somatório informado na imagem: Σ (xᵢ)² = 2190, para i de 1 a N."
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE478);
