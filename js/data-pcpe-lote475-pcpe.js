/* QuestLab v2 · PC-PE · Lote 475 · Estatística
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE475 = [
  {
    "id": "PCPE-39632",
    "disciplina": "Estatística",
    "assunto": "Medidas de posição",
    "subassunto": "Média, mediana e assimetria",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2025,
    "origem": "CEBRASPE 2025, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Considerando os dados apresentados na tabela precedente, relativos à arrecadação de ISS de cinco municípios em determinado mês, assinale a opção em que é apresentada uma interpretação correta das medidas descritivas da amostra (média, mediana e desvio padrão).",
    "alternativas": [
      "A mediana da amostra é menor que a sua média, o que indica que a maioria dos municípios arrecada valores abaixo da média e sugere uma possível assimetria positiva (distribuição assimétrica à direita).",
      "A média e a mediana da amostra são iguais, o que indica uma distribuição perfeitamente simétrica da arrecadação entre os municípios.",
      "O desvio padrão baixo indica que os dados são muito dispersos, o que dificulta a definição de políticas fiscais homogêneas.",
      "A média da amostra é de aproximadamente R$ 16,1 milhões, o que indica que os municípios têm arrecadação próxima e pouca variação.",
      "O desvio padrão elevado sugere que a arrecadação é muito homogênea entre os municípios."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "interpretação correta das medidas",
    "cognitivo": {
      "motivo": "A banca mistura conta certa com interpretação errada.",
      "palavraCritica": "interpretação correta das medidas"
    },
    "comentario": {
      "resolucao": "A. A média é 16,12 e a mediana é 15,2: média maior que a mediana, com três dos cinco municípios abaixo da média.\n\nAlternativa por alternativa:\nA) Certa: Correta: mediana menor que a média sugere cauda à direita.\nB) Errada: Errada: 15,2 e 16,12 são diferentes, logo não há igualdade nem simetria perfeita.\nC) Errada: Errada: desvio padrão baixo significa pouca dispersão, o contrário do afirmado.\nD) Errada: Errada: a média está certa, mas valores de 12,4 a 20,3 não mostram pouca variação.\nE) Errada: Errada: desvio padrão elevado indica heterogeneidade, e não homogeneidade.",
      "fundamento": "Estatística descritiva — média, mediana e assimetria\n\nA média é (12,4 + 15,2 + 18,0 + 14,7 + 20,3)/5 = 80,6/5 = 16,12 milhões. Em ordem (12,4; 14,7; 15,2; 18,0; 20,3), a mediana é o terceiro valor, 15,2. Quando a média supera a mediana, os valores altos puxam a média e é comum a assimetria positiva, à direita; três municípios ficam abaixo da média. A relação é um indício, não uma prova de forma, e com cinco dados deve ser lida com cautela. Quanto à dispersão, desvio padrão pequeno indica dados concentrados em torno da média, e grande indica dados espalhados; as alternativas invertem essa leitura.",
      "macete": "Média acima da mediana: puxada por valores altos.",
      "erroComum": "Trocar o sentido do desvio padrão.",
      "comoBancaPensa": "A banca mistura conta certa com interpretação errada."
    },
    "textoApoio": "Tabela (município; arrecadação em R$ milhões): A 12,4; B 15,2; C 18,0; D 14,7; E 20,3."
  },
  {
    "id": "PCPE-8865",
    "disciplina": "Estatística",
    "assunto": "Medidas de dispersão",
    "subassunto": "Desvio padrão amostral",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2024,
    "origem": "CEBRASPE 2024, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 150,
    "probReaparecer": 0.65,
    "enunciado": "Tabela 1A4\n\nA tabela a seguir apresenta informações cadastrais de dez contratos de empréstimos selecionados por um auditor para sua análise acerca da atuação de certa entidade financeira.\n\nPara a tabela 1A4, o desvio-padrão da variável número de prestações está entre",
    "alternativas": [
      "17 e 18",
      "16 e 17",
      "15 e 16",
      "14 e 15",
      "13 e 14"
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "desvio-padrão da variável número de prestações",
    "cognitivo": {
      "motivo": "Os intervalos dispensam calculadora.",
      "palavraCritica": "desvio-padrão da variável número de prestações"
    },
    "comentario": {
      "resolucao": "D. A média é 30, a soma dos quadrados dos desvios é 2.016 e o desvio padrão amostral é √224 ≈ 14,97.\n\nAlternativa por alternativa:\nA) Errada: Errada: 14,97 é menor que 17. Por isso, não serve.\nB) Errada: Errada: não chega a 16. Por isso, não serve.\nC) Errada: Errada: fica um pouco abaixo de 15.\nD) Certa: Correta: 14,97 (ou 14,2 pelo populacional) está entre 14 e 15.\nE) Errada: Errada: supera 14 nos dois cálculos.",
      "fundamento": "Estatística descritiva — desvio padrão\n\nOs valores são 24, 12, 36, 48, 18, 36, 24, 60, 18 e 24, com soma 300 e média 30. Os quadrados dos desvios são 36, 324, 36, 324, 144, 36, 36, 900, 144 e 36, somando 2.016. Dividindo por n – 1 = 9, obtém-se a variância amostral 224, e o desvio é √224 ≈ 14,97. Se a divisão fosse por n = 10, a variância seria 201,6 e o desvio 14,2; os dois resultados caem na mesma faixa, o que torna o item seguro. Como √196 = 14 e √225 = 15, basta saber que 224 está entre esses quadrados.",
      "macete": "Compare a variância com os quadrados dos limites.",
      "erroComum": "Esquecer a raiz quadrada ou errar a média.",
      "comoBancaPensa": "Os intervalos dispensam calculadora."
    },
    "textoApoio": "Tabela 1A4 (contratante; empréstimo em R$; número de prestações): Bruno Pereira Dantas 30.000, 24; Viviane Alves Feitosa 15.000, 12; Helena Rodrigues dos Santos 40.000, 36; Pedro Augusto Gomes 45.000, 48; Sebastião Pereira Gomes 9.000, 18; Carine Sousa e Silva 28.000, 36; Augusto Alves dos Santos 26.000, 24; Carla Batista Rodriguez 51.000, 60; Maria Helena Gomes dos Santos 18.000, 18; Pedro Gomes Pereira 48.000, 24."
  },
  {
    "id": "PCPE-10301",
    "disciplina": "Estatística",
    "assunto": "Medidas de dispersão",
    "subassunto": "Coeficiente de variação",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2024,
    "origem": "CEBRASPE 2024, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 180,
    "probReaparecer": 0.55,
    "enunciado": "Texto 2A4-II\n\nOs números de homicídios, de 2011 a 2021, de determinado país estão representados na tabela a seguir. \n\nDe acordo com o texto 2A4-II, é correto afirmar que o coeficiente de variação do quantitativo de homicídios no período de 2011 a 2021 é um valor entre",
    "alternativas": [
      "14% e 15%.",
      "15% e 16%.",
      "16% e 17%.",
      "17% e 18%.",
      "18% e 19%."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "coeficiente de variação",
    "cognitivo": {
      "motivo": "As faixas estreitas cobram o divisor correto.",
      "palavraCritica": "coeficiente de variação"
    },
    "comentario": {
      "resolucao": "C. CV = desvio padrão/média ≈ 633,5/3.807,5 ≈ 16,6%.\n\nAlternativa por alternativa:\nA) Errada: Errada: 14% a 15% fica abaixo do resultado.\nB) Errada: Errada: 16,6% está acima de 16%. Por isso, não serve.\nC) Certa: Correta: 16,6% está entre 16% e 17%.\nD) Errada: Errada: com o divisor populacional não chega a 17%.\nE) Errada: Errada: supera o valor obtido. Por isso, não serve.",
      "fundamento": "Estatística descritiva — coeficiente de variação\n\nO coeficiente de variação mede a dispersão relativa: CV = s/média. A média dos onze anos é 41.882/11 ≈ 3.807,5. A soma dos quadrados dos desvios é cerca de 4.414.600. Dividida por 11, a variância é aproximadamente 401.300 e o desvio padrão 633,5, o que dá CV ≈ 16,6%. O gabarito trata o período como população completa; com o divisor n – 1 = 10 o CV subiria para cerca de 17,4%. Como a questão fornece todos os anos do intervalo de interesse, o uso do divisor populacional é justificável, e é o que sustenta a resposta.",
      "macete": "Período completo: trate como população.",
      "erroComum": "Usar o divisor amostral e cair na faixa seguinte.",
      "comoBancaPensa": "As faixas estreitas cobram o divisor correto."
    },
    "textoApoio": "Texto 2A4-II: número de homicídios por ano em determinado país (por 100 mil habitantes, conforme a tabela): 2011 3.471; 2012 3.327; 2013 3.124; 2014 3.358; 2015 3.847; 2016 4.447; 2017 5.419; 2018 4.190; 2019 3.474; 2020 3.786; 2021 3.439."
  },
  {
    "id": "PCPE-39623",
    "disciplina": "Estatística",
    "assunto": "Medidas de dispersão",
    "subassunto": "Variação e coeficiente de variação",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "CEBRASPE 2026, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 180,
    "probReaparecer": 0.55,
    "enunciado": "Internet: <agenciadenoticias.ibge.gov.br>.\n\nCom base nos dados da tabela precedente, referentes a indicadores de emprego e rendimentos no Brasil, assinale a opção correta.",
    "alternativas": [
      "A razão entre o desvio padrão e a média da taxa de desocupação é menor que a razão entre o desvio padrão e a média da taxa de subutilização.",
      "As médias da taxa de subutilização e do rendimento habitual são, respectivamente, iguais a 14,6% e R$ 3.450.",
      "Os dados indicam aumento do desemprego, visto que as taxas de desocupação e de subutilização subiram no trimestre encerrado em outubro de 2025.",
      "A mediana da taxa de desocupação entre os períodos de agosto a outubro de 2024 e maio a julho de 2025 é igual a 5,7%.",
      "No período de agosto a outubro de 2025, a taxa de desocupação recuou, em relação ao período de maio a julho de 2025, mais que 0,2%."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "indicadores de emprego e rendimentos",
    "cognitivo": {
      "motivo": "Cada alternativa testa uma medida distinta.",
      "palavraCritica": "indicadores de emprego e rendimentos"
    },
    "comentario": {
      "resolucao": "E. A desocupação passou de 5,6% para 5,4%: queda relativa de cerca de 3,6%, maior que 0,2%.\n\nAlternativa por alternativa:\nA) Errada: Errada: o coeficiente de variação da desocupação (cerca de 5,9%) é maior que o da subutilização (cerca de 4,6%).\nB) Errada: Errada: a média da subutilização é cerca de 14,47%, e não 14,6%.\nC) Errada: Errada: as duas taxas caíram no trimestre mais recente.\nD) Errada: Errada: a mediana de 6,2% e 5,6% é 5,9%, e a das três é 5,6%, não 5,7%.\nE) Certa: Correta: a redução relativa (0,2/5,6 ≈ 3,6%) supera 0,2%.",
      "fundamento": "Estatística descritiva — variação relativa e dispersão relativa\n\nA taxa de desocupação em agosto a outubro de 2025 é 5,4%, contra 5,6% em maio a julho. A diferença é de 0,2 ponto percentual; em termos relativos, 0,2/5,6 ≈ 3,6%, e é essa leitura, com o símbolo %, que torna o item verdadeiro. A redação é imprecisa, pois quem ler 0,2 como pontos percentuais verá que a queda foi de exatamente 0,2, e não mais. Para comparar dispersões usa-se o coeficiente de variação, desvio padrão dividido pela média, que ignora a escala: a desocupação varia mais em termos relativos que a subutilização.",
      "macete": "Ponto percentual não é o mesmo que porcentagem.",
      "erroComum": "Comparar desvios sem dividir pela média.",
      "comoBancaPensa": "Cada alternativa testa uma medida distinta."
    },
    "textoApoio": "Tabela de indicadores (período; taxa de desocupação; taxa de subutilização; rendimento real habitual): agosto a outubro de 2025: 5,4%; 13,9%; R$ 3.528. Maio a julho de 2025: 5,6%; 14,1%; R$ 3.500. Agosto a outubro de 2024: 6,2%; 15,4%; R$ 3.397."
  },
  {
    "id": "PCPE-10128",
    "disciplina": "Estatística",
    "assunto": "Medidas de dispersão",
    "subassunto": "Propriedades da variância",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2024,
    "origem": "CEBRASPE 2024, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Com pertinência à tabela precedente, que mostra quatro conjuntos de dados, cada um dos quais constituído por cinco observações, é correto afirmar que os que possuem a mesma variância amostral são os conjuntos",
    "alternativas": [
      "I e III.",
      "I e IV.",
      "II e III.",
      "II e IV.",
      "III e IV."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "mesma variância amostral",
    "cognitivo": {
      "motivo": "A propriedade poupa tempo de conta.",
      "palavraCritica": "mesma variância amostral"
    },
    "comentario": {
      "resolucao": "B. I (2 a 6) e IV (105 a 109) diferem por uma constante; ambos têm variância 2,5.\n\nAlternativa por alternativa:\nA) Errada: Errada: I tem variância 2,5 e III, 0,055.\nB) Certa: Correta: somar 103 a cada valor de I produz IV sem mudar a variância.\nC) Errada: Errada: II tem variância 4 e III, 0,055.\nD) Errada: Errada: II tem variância 4 e IV, 2,5.\nE) Errada: Errada: III e IV têm dispersões muito diferentes.",
      "fundamento": "Estatística descritiva — propriedades da variância\n\nA variância amostral é a soma dos quadrados dos desvios dividida por n – 1. Somar uma mesma constante a todos os dados desloca a média, mas não altera os desvios, logo a variância fica igual. O conjunto IV é o I acrescido de 103: 105 = 2 + 103, 106 = 3 + 103 e assim por diante. Em ambos a variância é (4 + 1 + 0 + 1 + 4)/4 = 2,5. O conjunto II tem média 2 e variância 16/4 = 4. O conjunto III tem média 0,6 e variância 0,22/4 = 0,055, muito menor por causa dos valores próximos entre si.",
      "macete": "Somar constante não muda a variância.",
      "erroComum": "Calcular tudo sem notar que IV é I deslocado.",
      "comoBancaPensa": "A propriedade poupa tempo de conta."
    },
    "textoApoio": "Tabela (conjunto de dados; cinco observações): I: 2, 3, 4, 5, 6; II: 0, 0, 2, 4, 4; III: 0,4; 0,4; 0,5; 0,8; 0,9; IV: 105, 106, 107, 108, 109."
  },
  {
    "id": "PCPE-25571",
    "disciplina": "Estatística",
    "assunto": "Análise exploratória de dados",
    "subassunto": "Coeficiente de assimetria de Bowley",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2025,
    "origem": "CEBRASPE 2025, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "A tabela a seguir apresenta valores de concentração de sólidos dissolvidos totais (em mg/L) em amostras de água coletadas de cinco estações de monitoramento de uma companhia de saneamento.\n\nA partir dessa situação hipotética, é correto afirmar que o coeficiente de assimetria de Bowley (γ), definido como\n\nem que Q1, Q2 e Q3 representam, respectivamente, o primeiro, o segundo e o terceiro quartil desse conjunto de dados, é igual a",
    "alternativas": [
      "-0,8.",
      "-0,2.",
      "0,0.",
      "0,2.",
      "0,25."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "coeficiente de assimetria de Bowley",
    "cognitivo": {
      "motivo": "Testa quartis e fórmula dada.",
      "palavraCritica": "coeficiente de assimetria de Bowley"
    },
    "comentario": {
      "resolucao": "C. Q1 = 125, Q2 = 135 e Q3 = 145: numerador (10) – (10) = 0.\n\nAlternativa por alternativa:\nA) Errada: Errada: –0,8 exigiria quartis muito desiguais.\nB) Errada: Errada: –0,2 não decorre dos quartis.\nC) Certa: Correta: os quartis são equidistantes da mediana e o coeficiente é zero.\nD) Errada: Errada: 0,2 pediria Q3 – Q2 maior que Q2 – Q1.\nE) Errada: Errada: 0,25 não corresponde a estes dados.",
      "fundamento": "Estatística — assimetria de Bowley\n\nO coeficiente de Bowley é γ = [(Q3 – Q2) – (Q2 – Q1)]/(Q3 – Q1). Ordenando as concentrações: 120, 125, 135, 145 e 150 mg/L. Com cinco observações, a mediana é o terceiro valor, 135, e, pela convenção usual, Q1 é o segundo, 125, e Q3 o quarto, 145. Assim, Q3 – Q2 = 10, Q2 – Q1 = 10 e γ = 0/20 = 0. O resultado indica simetria na metade central dos dados. O coeficiente varia de –1 a +1 e ignora os valores extremos, o que o torna resistente a observações atípicas.",
      "macete": "Bowley compara as duas metades da caixa.",
      "erroComum": "Não ordenar os dados antes de achar os quartis.",
      "comoBancaPensa": "Testa quartis e fórmula dada."
    },
    "textoApoio": "Tabela (estação; concentração em mg/L): I 120; II 150; III 135; IV 145; V 125. Expressão: γ = [(Q3 – Q2) – (Q2 – Q1)] / (Q3 – Q1)."
  },
  {
    "id": "PCPE-25576",
    "disciplina": "Estatística",
    "assunto": "Análise exploratória de dados",
    "subassunto": "Assimetria de Pearson",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2022,
    "origem": "CEBRASPE 2022, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Com base no conjunto de dados mostrado no quadro acima, tendo como medida de assimetria a expressão  , em que  representa a média amostral, M denota a mediana amostral e S é o desvio- padrão amostral, então o valor de A é igual a",
    "alternativas": [
      "-0,5.",
      "0.",
      "0,1.",
      "0,25.",
      "1,6."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "medida de assimetria a expressão",
    "cognitivo": {
      "motivo": "Há um atalho escondido nos dados.",
      "palavraCritica": "medida de assimetria a expressão"
    },
    "comentario": {
      "resolucao": "B. Média e mediana valem 1; a diferença é zero, logo A = 0.\n\nAlternativa por alternativa:\nA) Errada: Errada: –0,5 exigiria média menor que a mediana.\nB) Certa: Correta: o numerador 3(1 – 1) é nulo.\nC) Errada: Errada: 0,1 não se obtém com média igual à mediana.\nD) Errada: Errada: 0,25 não decorre dos dados.\nE) Errada: Errada: 1,6 pediria grande diferença entre média e mediana.",
      "fundamento": "Estatística — segundo coeficiente de Pearson\n\nA expressão A = 3(média – mediana)/S mede a assimetria pela distância entre média e mediana, padronizada pelo desvio padrão. Os dados são 1, 0, 1, 2, 1 e 1: a soma é 6 e a média é 1. Ordenados (0, 1, 1, 1, 1, 2), a mediana é a média dos dois centrais, 1. Como o numerador se anula, não é preciso calcular S, que só precisa ser diferente de zero, e os dados variam de 0 a 2. A = 0 indica que, por essa medida, a distribuição é simétrica. Quem perde tempo calculando o desvio padrão não muda o resultado.",
      "macete": "Numerador zero dispensa o resto da conta.",
      "erroComum": "Calcular S antes de conferir média e mediana.",
      "comoBancaPensa": "Há um atalho escondido nos dados."
    },
    "textoApoio": "Quadro com os dados: 1, 0, 1, 2, 1, 1. Expressão: A = 3 (X̄ – M) / S."
  },
  {
    "id": "PCPE-62627",
    "disciplina": "Estatística",
    "assunto": "Amostragem",
    "subassunto": "Alocação ótima de Neyman",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "CEBRASPE 2026, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Considere que o quadro precedente apresente informações populacionais para o planejamento de uma amostragem aleatória estratificada, em que V denota a variância populacional da variável de interesse. Nesse caso, se o tamanho total da amostra for igual a 100, considerando-se a alocação ótima de Neyman, o tamanho da amostra referente ao estrato III será igual a",
    "alternativas": [
      "20.",
      "30.",
      "40.",
      "50.",
      "60."
    ],
    "gabarito": "A",
    "pegadinha": "troca-numerica",
    "palavraChave": "alocação ótima de Neyman",
    "cognitivo": {
      "motivo": "A tabela dá V para forçar a raiz.",
      "palavraCritica": "alocação ótima de Neyman"
    },
    "comentario": {
      "resolucao": "A. Os pesos N·σ são 5.000, 3.000 e 2.000; o estrato III recebe 20 das 100 unidades.\n\nAlternativa por alternativa:\nA) Certa: Correta: 100 × 2.000/10.000 = 20. É a resposta.\nB) Errada: Errada: 30 é a parte do estrato II.\nC) Errada: Errada: 40 não decorre dos pesos. Por isso, não serve.\nD) Errada: Errada: 50 é a parte do estrato I. Por isso, não serve.\nE) Errada: Errada: 60 ignora os desvios padrão.",
      "fundamento": "Amostragem — alocação de Neyman\n\nNa alocação ótima com custos iguais, o tamanho em cada estrato é proporcional a N_h·σ_h, isto é, tamanho vezes desvio padrão, que é a raiz da variância. Aqui os desvios são √25 = 5, √9 = 3 e √1 = 1. Os produtos são 1.000 × 5 = 5.000, 1.000 × 3 = 3.000 e 2.000 × 1 = 2.000, total 10.000. Para n = 100: n_I = 50, n_II = 30 e n_III = 20. Embora o estrato III seja o maior em população, sua pouca variabilidade faz com que receba a menor parcela, diferentemente da alocação proporcional, que lhe daria 50.",
      "macete": "Neyman: N vezes sigma, não N vezes variância.",
      "erroComum": "Usar a variância no lugar do desvio padrão.",
      "comoBancaPensa": "A tabela dá V para forçar a raiz."
    },
    "textoApoio": "Quadro (estrato; tamanho populacional; V): I: 1.000 e 25; II: 1.000 e 9; III: 2.000 e 1."
  },
  {
    "id": "PCPE-8822",
    "disciplina": "Estatística",
    "assunto": "Amostragem",
    "subassunto": "Amostragem por conglomerados",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2023,
    "origem": "CEBRASPE 2023, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Considerando que a tabela precedente apresenta resultados brutos de uma amostragem aleatória por conglomerados, é correto afirmar que o tamanho amostral (n) desse levantamento foi igual a",
    "alternativas": [
      "31",
      "26",
      "24",
      "18",
      "6"
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "tamanho amostral",
    "cognitivo": {
      "motivo": "O distrator 26 é a contagem de elementos.",
      "palavraCritica": "tamanho amostral"
    },
    "comentario": {
      "resolucao": "E. Na amostragem por conglomerados, n designa o número de conglomerados sorteados, que são 6.\n\nAlternativa por alternativa:\nA) Errada: Errada: 31 não corresponde a nenhuma contagem da tabela.\nB) Errada: Errada: 26 é o total de elementos observados, e não n no sentido do plano.\nC) Errada: Errada: 24 não se obtém da tabela. Por isso, não serve.\nD) Errada: Errada: 18 também não corresponde a contagem alguma.\nE) Certa: Correta: foram amostrados 6 conglomerados.",
      "fundamento": "Amostragem — plano por conglomerados em um estágio\n\nNesse plano, a unidade sorteada é o conglomerado, e todos os seus elementos são observados (um estágio). Na notação clássica, N é o número de conglomerados da população e n o número de conglomerados na amostra, enquanto M_i indica o tamanho do conglomerado i. A tabela lista os conglomerados I a VI, portanto n = 6. Contando os valores, há 5 + 3 + 5 + 5 + 3 + 5 = 26 elementos, que correspondem à soma dos M_i, e não ao n do delineamento. A distinção entre unidade amostral e elemento é o ponto que a banca avalia.",
      "macete": "Sorteia-se o conglomerado: n conta conglomerados.",
      "erroComum": "Somar todos os elementos e responder 26.",
      "comoBancaPensa": "O distrator 26 é a contagem de elementos."
    },
    "textoApoio": "Tabela (conglomerado amostrado; valores observados): I: 0, 0, 1, 1, 2; II: 1, 1, 2; III: 0, 1, 1, 1, 1; IV: 0, 0, 0, 1, 2; V: 2, 2, 3; VI: 1, 1, 2, 2, 3."
  },
  {
    "id": "PCPE-60163",
    "disciplina": "Estatística",
    "assunto": "Porcentagem",
    "subassunto": "Frequências em tabela de contingência",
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
    "enunciado": "A tabela abaixo apresenta a distribuição de um grupo de 200 detidos segundo o tipo de crime que cometeram (Porte ilegal de arma ou Receptação) e o sexo (Homem ou Mulher)\n\nA única afirmação errada é:",
    "alternativas": [
      "Cinco em cada oito homens foram detidos por porte ilegal de arma.",
      "75% das mulheres foram detidas por receptação.",
      "dez em cada onze detidos por porte ilegal de arma são homens.",
      "40% dos homens foram detidos por receptação.",
      "80% dos detidos são homens."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "única afirmação errada",
    "cognitivo": {
      "motivo": "O enunciado pede a errada: leia até o fim.",
      "palavraCritica": "única afirmação errada"
    },
    "comentario": {
      "resolucao": "D. Entre os 160 homens, 60 foram detidos por receptação: 37,5%, e não 40%.\n\nAlternativa por alternativa:\nA) Afirmação correta: Errada: 100 de 160 homens é 5/8, afirmação verdadeira.\nB) Afirmação correta: Errada: 30 de 40 mulheres é 75%, afirmação verdadeira.\nC) Afirmação correta: Errada: 100 de 110 é 10/11, afirmação verdadeira.\nD) Gabarito (afirmação errada): Correta: é a afirmação falsa, pois 60/160 = 37,5%.\nE) Afirmação correta: Errada: 160 de 200 é 80%, afirmação verdadeira.",
      "fundamento": "Estatística descritiva — proporções condicionais\n\nA tabela traz 100 homens e 10 mulheres por porte ilegal de arma, e 60 homens e 30 mulheres por receptação; os totais são 160 homens, 40 mulheres e 200 detidos. Em cada afirmativa, identifique primeiro o universo: entre os homens, entre as mulheres, entre os detidos por porte ou no total. A única falsa usa 40% para a proporção de homens por receptação, quando o correto é 60/160 = 0,375. Trocar o denominador, por exemplo para os 200 detidos, produz outra porcentagem (30%) e outro erro.",
      "macete": "Ache o denominador antes de dividir.",
      "erroComum": "Usar o total geral no lugar do total de homens.",
      "comoBancaPensa": "O enunciado pede a errada: leia até o fim."
    },
    "textoApoio": "Tabela (tipo de crime; homens; mulheres): porte ilegal de arma 100 e 10; receptação 60 e 30."
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE475);
