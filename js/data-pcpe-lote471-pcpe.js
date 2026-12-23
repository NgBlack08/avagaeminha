/* QuestLab v2 · PC-PE · Lote 471 · Estatística
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE471 = [
  {
    "id": "PCPE-39626",
    "disciplina": "Estatística",
    "assunto": "Estatística descritiva",
    "subassunto": "Intervalo interquartil no box-plot",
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
    "enunciado": "Os diagramas de box-plot precedentes correspondem às distribuições das produtividades das equipes de dois setores de determinada secretaria da fazenda. \n\nSupondo-se, com base nos diagramas de box-plot apresentados, que  IQA e IQB denotem os intervalos interquartil das respectivas distribuições das produtividades dos setores A e B, é correto afirmar que a diferença IQA - IQB é igual a:",
    "alternativas": [
      "A –8.",
      "B –4.",
      "C 0.",
      "D +4.",
      "E +8."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "diferença IQA - IQB",
    "cognitivo": {
      "motivo": "A banca cobra a leitura do gráfico e a ordem exata da diferença.",
      "palavraCritica": "diferença IQA - IQB"
    },
    "comentario": {
      "resolucao": "B. O intervalo interquartil é o comprimento da caixa: IQA = 74 – 66 = 8 e IQB = 78 – 66 = 12, logo IQA – IQB = –4.\n\nAlternativa por alternativa:\nA) Errada: Errada: –8 não corresponde a nenhuma leitura das caixas, pois as larguras são 8 e 12.\nB) Certa: Correta: 8 menos 12 resulta em –4. É a resposta.\nC) Errada: Errada: 0 exigiria caixas de mesma largura, e a do setor B é visivelmente maior.\nD) Errada: Errada: +4 é o resultado de IQB – IQA, com a ordem invertida.\nE) Errada: Errada: +8 é apenas o IQA, sem subtrair o IQB.",
      "fundamento": "Estatística descritiva — intervalo interquartil\n\nNo diagrama de box-plot, a caixa vai do primeiro quartil (Q1) ao terceiro quartil (Q3), e a linha interna marca a mediana. O intervalo interquartil é IQ = Q3 – Q1 e reúne a metade central dos dados. Os bigodes não entram na conta. No setor A, Q1 = 66 e Q3 = 74, portanto IQA = 8. No setor B, Q1 = 66 e Q3 = 78, portanto IQB = 12. A diferença pedida respeita a ordem A menos B: 8 – 12 = –4. O sinal negativo apenas indica que a dispersão central do setor B é maior que a do setor A, embora os dois tenham o mesmo primeiro quartil.",
      "macete": "IQ é a largura da caixa: Q3 menos Q1.",
      "erroComum": "Inverter a ordem da subtração ou usar os bigodes no lugar da caixa.",
      "comoBancaPensa": "A banca cobra a leitura do gráfico e a ordem exata da diferença."
    },
    "textoApoio": "Texto de apoio: diagramas de box-plot das produtividades de dois setores (eixo \"índice de produtividade\", de 58 a 82). Setor B: bigode de 58 a 66, caixa de 66 a 78 com a mediana em aproximadamente 69, bigode até 82. Setor A: bigode de 62 a 66, caixa de 66 a 74 com a mediana em 70, bigode até 78. Não há pontos exteriores desenhados."
  },
  {
    "id": "PCPE-8858",
    "disciplina": "Estatística",
    "assunto": "Estatística descritiva",
    "subassunto": "Amplitude total",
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
    "enunciado": "Tabela 1A4\n\nA tabela a seguir apresenta informações cadastrais de dez contratos de empréstimos selecionados por um auditor para sua análise acerca da atuação de certa entidade financeira.\n\nConforme os dados da tabela 1A4, o valor da amplitude da variável empréstimo é igual a",
    "alternativas": [
      "R$ 20.000",
      "R$ 31.000",
      "R$ 42.000",
      "R$ 51.000",
      "R$ 60.000"
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "amplitude da variável empréstimo",
    "cognitivo": {
      "motivo": "Testa a definição e a leitura da coluna correta.",
      "palavraCritica": "amplitude da variável empréstimo"
    },
    "comentario": {
      "resolucao": "C. Amplitude é o maior valor menos o menor: 51.000 – 9.000 = 42.000.\n\nAlternativa por alternativa:\nA) Errada: Errada: R$ 20.000 não resulta da diferença entre o maior e o menor empréstimo.\nB) Errada: Errada: R$ 31.000 não é a diferença entre os extremos da coluna.\nC) Certa: Correta: 51.000 menos 9.000 é igual a 42.000.\nD) Errada: Errada: R$ 51.000 é o valor máximo, não a amplitude.\nE) Errada: Errada: R$ 60.000 é o maior número de prestações multiplicado por mil, fora da coluna pedida.",
      "fundamento": "Estatística descritiva — amplitude total\n\nA amplitude total é a medida de dispersão mais simples: subtrai-se o menor valor observado do maior. Na coluna de empréstimos, os extremos são R$ 51.000, do contrato de Carla Batista Rodriguez, e R$ 9.000, do contrato de Sebastião Pereira Gomes. Assim, a amplitude é 51.000 – 9.000 = 42.000 reais. A medida usa somente esses dois valores e ignora os demais oito, por isso é muito sensível a observações extremas. A coluna do número de prestações não participa do cálculo, mesmo estando na mesma tabela.",
      "macete": "Amplitude: máximo menos mínimo.",
      "erroComum": "Responder com o máximo ou misturar as colunas da tabela.",
      "comoBancaPensa": "Testa a definição e a leitura da coluna correta."
    },
    "textoApoio": "Tabela 1A4 (contratante; empréstimo em R$; número de prestações): Bruno Pereira Dantas 30.000, 24; Viviane Alves Feitosa 15.000, 12; Helena Rodrigues dos Santos 40.000, 36; Pedro Augusto Gomes 45.000, 48; Sebastião Pereira Gomes 9.000, 18; Carine Sousa e Silva 28.000, 36; Augusto Alves dos Santos 26.000, 24; Carla Batista Rodriguez 51.000, 60; Maria Helena Gomes dos Santos 18.000, 18; Pedro Gomes Pereira 48.000, 24.\nA tabela apresenta informações cadastrais de dez contratos de empréstimos selecionados por um auditor para análise da atuação de certa entidade financeira."
  },
  {
    "id": "PCPE-37301",
    "disciplina": "Estatística",
    "assunto": "Estatística descritiva",
    "subassunto": "Classificação de variáveis",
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
    "enunciado": "Com relação às variáveis apresentadas na tabela anterior, julgue os itens a seguir.\n\nA variável estado civil é qualitativa nominal.\nA variável quantidade de filhos é quantitativa discreta.\nAs variáveis salário e estado civil são quantitativas discretas.\nAs variáveis idade e quantidade de filhos são qualitativas nominais.\n\nEstão certos apenas os itens",
    "alternativas": [
      "I e II.",
      "II e III.",
      "III e IV.",
      "I, II e IV.",
      "I, III e IV."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "variáveis apresentadas na tabela anterior",
    "cognitivo": {
      "motivo": "A banca mistura itens certos com um par de variáveis de naturezas diferentes.",
      "palavraCritica": "variáveis apresentadas na tabela anterior"
    },
    "comentario": {
      "resolucao": "A. Só I e II estão certos: estado civil é qualitativa nominal e quantidade de filhos é quantitativa discreta.\n\nAlternativa por alternativa:\nA) Certa: Correta: os itens I e II classificam bem estado civil e quantidade de filhos.\nB) Errada: Errada: o item III é falso, porque salário é contínuo e estado civil é qualitativo.\nC) Errada: Errada: os itens III e IV trocam a natureza das quatro variáveis.\nD) Errada: Errada: o item IV é falso, pois idade e filhos são numéricas.\nE) Errada: Errada: III e IV são falsos, e só o I está certo nesse conjunto.",
      "fundamento": "Estatística — tipos de variáveis\n\nVariável qualitativa descreve atributos: é nominal quando as categorias não têm ordem, como casado, solteiro e divorciado, e ordinal quando há ordem natural. Variável quantitativa é numérica: discreta quando resulta de contagem, como o número de filhos, e contínua quando resulta de medição e admite qualquer valor em um intervalo, como salários do tipo 6.510,25 e 7.915,68. A idade é quantitativa, ainda que registrada em anos inteiros. Logo, o item III erra ao chamar salário e estado civil de discretas, e o item IV erra ao chamar idade e filhos de qualitativas.",
      "macete": "Contar gera discreta; medir gera contínua; rotular gera qualitativa.",
      "erroComum": "Achar que toda variável anotada com número inteiro é qualitativa ou que salário é discreto.",
      "comoBancaPensa": "A banca mistura itens certos com um par de variáveis de naturezas diferentes."
    },
    "textoApoio": "Tabela (variável; valores): estado civil — casado, solteiro, divorciado; quantidade de filhos — 0, 1, 2, 3...; salário — 6.510,25; 7.915,68; idade — 22, 23, 27."
  },
  {
    "id": "PCPE-8860",
    "disciplina": "Estatística",
    "assunto": "Estatística descritiva",
    "subassunto": "Variável quantitativa discreta",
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
    "enunciado": "Tabela 1A4\n\nA tabela a seguir apresenta informações cadastrais de dez contratos de empréstimos selecionados por um auditor para sua análise acerca da atuação de certa entidade financeira.\n\nPara a tabela 1A4, a variável número de prestações é do tipo",
    "alternativas": [
      "qualitativa nominal.",
      "quantitativa discreta.",
      "quantitativa contínua.",
      "qualitativa ordinal.",
      "quantitativa ordinal."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "variável número de prestações",
    "cognitivo": {
      "motivo": "O item testa a diferença entre contar e medir.",
      "palavraCritica": "variável número de prestações"
    },
    "comentario": {
      "resolucao": "B. O número de prestações é obtido por contagem, portanto é quantitativa discreta.\n\nAlternativa por alternativa:\nA) Errada: Errada: nominal é atributo sem ordem, e aqui os valores são números com significado.\nB) Certa: Correta: é uma contagem que assume valores isolados, como 12, 18 ou 24.\nC) Errada: Errada: contínua exigiria medição com qualquer valor intermediário.\nD) Errada: Errada: ordinal é qualitativa com categorias ordenadas, e não é o caso de uma contagem.\nE) Errada: Errada: não existe a categoria quantitativa ordinal na classificação usual.",
      "fundamento": "Estatística — tipos de variáveis\n\nA classificação separa primeiro atributo de quantidade. O número de prestações de um contrato responde à pergunta quantas, e por isso é quantitativo. Dentro das quantitativas, a discreta assume valores contáveis e separados, sem que faça sentido um valor intermediário qualquer, como 18,7 prestações. A contínua resulta de medições, como peso, tempo ou altura, e admite infinitos valores em um intervalo. Na tabela aparecem 12, 18, 24, 36, 48 e 60 prestações, todos inteiros obtidos por contagem. Já o nome do contratante é um exemplo de variável qualitativa nominal.",
      "macete": "Prestações se contam, logo discretas.",
      "erroComum": "Classificar como contínua só porque os números são grandes.",
      "comoBancaPensa": "O item testa a diferença entre contar e medir."
    },
    "textoApoio": "Tabela 1A4 (contratante; empréstimo em R$; número de prestações): Bruno Pereira Dantas 30.000, 24; Viviane Alves Feitosa 15.000, 12; Helena Rodrigues dos Santos 40.000, 36; Pedro Augusto Gomes 45.000, 48; Sebastião Pereira Gomes 9.000, 18; Carine Sousa e Silva 28.000, 36; Augusto Alves dos Santos 26.000, 24; Carla Batista Rodriguez 51.000, 60; Maria Helena Gomes dos Santos 18.000, 18; Pedro Gomes Pereira 48.000, 24.\nA tabela apresenta informações cadastrais de dez contratos de empréstimos selecionados por um auditor para análise da atuação de certa entidade financeira."
  },
  {
    "id": "PCPE-10300",
    "disciplina": "Estatística",
    "assunto": "Estatística descritiva",
    "subassunto": "Médias móveis e variação percentual",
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
    "enunciado": "Texto 2A4-II\n\nOs números de homicídios, de 2011 a 2021, de determinado país estão representados na tabela a seguir. \n\nCom base nos dados apresentados no texto 2A4-II, julgue os itens a seguir.\n\nDe 2020 a 2021, o número de homicídios diminuiu em aproximadamente 9,2%.\nNo período de 2011 a 2021, o país apresentou uma média de homicídios por ano superior a 3.900.\nSe uma nova sequência de valores for criada, em que a primeira posição corresponda à média entre os anos 2011 e 2015, a segunda corresponda à média entre os anos 2012 e 2016, e assim por diante, o valor máximo dessa nova sequência será a média entre os anos 2015 e 2019.\n\nAssinale a opção correta.",
    "alternativas": [
      "Apenas o item II está certo.",
      "Apenas o item III está certo.",
      "Apenas os itens I e II estão certos.",
      "Apenas os itens I e III estão certos.",
      "Todos os itens estão certos."
    ],
    "gabarito": "D",
    "pegadinha": "verdade-mais-falso",
    "palavraChave": "número de homicídios diminuiu",
    "cognitivo": {
      "motivo": "A banca reúne três contas diferentes sobre a mesma tabela.",
      "palavraCritica": "número de homicídios diminuiu"
    },
    "comentario": {
      "resolucao": "D. I e III estão certos: a queda de 2020 para 2021 é de cerca de 9,2% e a maior média móvel é a de 2015 a 2019; a média geral é cerca de 3.807,5.\n\nAlternativa por alternativa:\nA) Errada: Errada: o item III também está certo, portanto não é só o II, que ainda é falso.\nB) Errada: Errada: o item I também está certo, além do III.\nC) Errada: Errada: o item II é falso, pois a média fica abaixo de 3.900.\nD) Certa: Correta: apenas I e III se confirmam pelos cálculos.\nE) Errada: Errada: o item II é falso, então não estão todos certos.",
      "fundamento": "Estatística descritiva — variação relativa e médias\n\nItem I: (3.786 – 3.439)/3.786 = 347/3.786, aproximadamente 9,2%. Item II: a soma dos onze anos é 41.882, e 41.882/11 é aproximadamente 3.807,5, menor que 3.900. Item III: as médias de cinco anos consecutivos, a partir de 2011–2015, são aproximadamente 3.425; 3.621; 4.039; 4.252; 4.275; 4.263 e 4.062. A maior é a de 2015–2019, cuja soma é 21.377. Para comparar janelas vizinhas basta observar que cada passo troca o ano que sai pelo que entra: a média só sobe quando o valor que entra supera o que sai.",
      "macete": "Em média móvel, compare o ano que entra com o que sai.",
      "erroComum": "Dividir a queda pelo valor final ou estimar a média sem somar.",
      "comoBancaPensa": "A banca reúne três contas diferentes sobre a mesma tabela."
    },
    "textoApoio": "Texto 2A4-II: os números de homicídios, de 2011 a 2021, de determinado país estão representados na tabela (ano; número de homicídios por 100 mil habitantes): 2011, 3.471; 2012, 3.327; 2013, 3.124; 2014, 3.358; 2015, 3.847; 2016, 4.447; 2017, 5.419; 2018, 4.190; 2019, 3.474; 2020, 3.786; 2021, 3.439."
  },
  {
    "id": "PCPE-46486",
    "disciplina": "Estatística",
    "assunto": "Estatística descritiva",
    "subassunto": "Média, mediana e moda em tabela de frequências",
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
    "enunciado": "Considerando que a tabela precedente represente a distribuição de frequências absolutas de uma variável quantitativa x, é correto afirmar que, em relação a x, a média será",
    "alternativas": [
      "igual à mediana e igual à moda.",
      "igual à mediana, que é menor que a moda.",
      "menor que a mediana, que é menor que a moda.",
      "maior que a mediana, que é maior que a moda."
    ],
    "gabarito": "A",
    "pegadinha": "troca-numerica",
    "palavraChave": "distribuição de frequências absolutas",
    "cognitivo": {
      "motivo": "Testa as três medidas na mesma distribuição.",
      "palavraCritica": "distribuição de frequências absolutas"
    },
    "comentario": {
      "resolucao": "A. Média, mediana e moda valem 2: soma 18 dividida por 9, quinto elemento igual a 2 e valor mais frequente igual a 2.\n\nAlternativa por alternativa:\nA) Certa: Correta: as três medidas são iguais a 2.\nB) Errada: Errada: a moda é 2, igual à média e à mediana, e não maior.\nC) Errada: Errada: a média não é menor que a mediana, pois ambas são 2.\nD) Errada: Errada: não há média maior que a mediana nem moda menor.",
      "fundamento": "Estatística descritiva — medidas de tendência central\n\nCom frequências, a média é a soma de cada valor multiplicado por sua frequência, dividida pelo total: (0×1 + 1×2 + 2×4 + 3×0 + 4×2)/9 = 18/9 = 2. Para a mediana, como há nove observações, procura-se a quinta posição. As frequências acumuladas são 1, 3, 7, 7 e 9; a quinta observação está no valor x = 2. A moda é o valor de maior frequência, que é 2, com quatro ocorrências. A coincidência das três medidas não exige que a distribuição seja perfeitamente simétrica, de modo que é preciso calcular cada uma, sem deduzir pelo formato da tabela.",
      "macete": "Média pondera pela frequência; mediana usa a frequência acumulada.",
      "erroComum": "Calcular a média dos valores de x sem considerar as frequências.",
      "comoBancaPensa": "Testa as três medidas na mesma distribuição."
    },
    "textoApoio": "Tabela de distribuição de frequências absolutas da variável x (x; frequência absoluta): 0, 1; 1, 2; 2, 4; 3, 0; 4, 2; total 9."
  },
  {
    "id": "PCPE-10173",
    "disciplina": "Estatística",
    "assunto": "Estatística descritiva",
    "subassunto": "Mediana de dados brutos",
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
    "enunciado": "No escritório de processos de uma organização, o responsável pelos levantamentos estatísticos recolheu dados referentes à quantidade de processos que apresentavam irregularidades, obtendo os resultados mostrados na tabela a seguir para os meses de janeiro a julho.\n\nNessa situação hipotética, a mediana do conjunto de dados apresentados na tabela é igual a",
    "alternativas": [
      "15",
      "17",
      "16",
      "12"
    ],
    "gabarito": "A",
    "pegadinha": "troca-numerica",
    "palavraChave": "mediana do conjunto de dados",
    "cognitivo": {
      "motivo": "O distrator 17 pune quem esquece de ordenar.",
      "palavraCritica": "mediana do conjunto de dados"
    },
    "comentario": {
      "resolucao": "A. Ordenados os sete valores, o quarto é 15.\n\nAlternativa por alternativa:\nA) Certa: Correta: a sequência 12, 13, 14, 15, 17, 20, 21 tem 15 na posição central.\nB) Errada: Errada: 17 é o quarto valor na ordem dos meses, sem ordenar.\nC) Errada: Errada: 16 é a média aritmética aproximada, não a mediana.\nD) Errada: Errada: 12 é o menor valor do conjunto.",
      "fundamento": "Estatística descritiva — mediana\n\nA mediana é o valor central do conjunto depois de colocado em ordem crescente, o chamado rol. Com quantidade ímpar de dados, n = 7, a posição central é (7 + 1)/2 = 4. Os registros de janeiro a julho são 15, 12, 13, 17, 20, 21 e 14. Em ordem: 12, 13, 14, 15, 17, 20, 21. O quarto termo é 15, com três valores antes e três depois. A média, para comparação, é 112/7 = 16, e não é o que se pede. Se a quantidade fosse par, a mediana seria a média dos dois termos centrais do rol.",
      "macete": "Primeiro o rol, depois a posição.",
      "erroComum": "Pegar o elemento do meio sem ordenar os dados.",
      "comoBancaPensa": "O distrator 17 pune quem esquece de ordenar."
    },
    "textoApoio": "Tabela com a quantidade de processos irregulares por mês: jan. 15; fev. 12; mar. 13; abr. 17; maio 20; jun. 21; jul. 14."
  },
  {
    "id": "PCPE-8857",
    "disciplina": "Estatística",
    "assunto": "Estatística descritiva",
    "subassunto": "Mediana com número par de dados",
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
    "enunciado": "Tabela 1A4\n\nA tabela a seguir apresenta informações cadastrais de dez contratos de empréstimos selecionados por um auditor para sua análise acerca da atuação de certa entidade financeira.\n\nNa tabela 1A4, a mediana da variável número de prestações é igual a",
    "alternativas": [
      "18",
      "24",
      "27",
      "30",
      "36"
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "mediana da variável número de prestações",
    "cognitivo": {
      "motivo": "Oferece a média como distrator.",
      "palavraCritica": "mediana da variável número de prestações"
    },
    "comentario": {
      "resolucao": "B. Com dez valores, a mediana é a média do quinto e do sexto do rol: (24 + 24)/2 = 24.\n\nAlternativa por alternativa:\nA) Errada: Errada: 18 é a terceira posição do rol, não o centro.\nB) Certa: Correta: o quinto e o sexto termos são 24.\nC) Errada: Errada: 27 não é um termo central nem a média deles.\nD) Errada: Errada: 30 é a média das prestações, e não a mediana.\nE) Errada: Errada: 36 aparece na sétima e na oitava posições.",
      "fundamento": "Estatística descritiva — mediana\n\nPara achar a mediana, ordenam-se as observações. As prestações dos dez contratos, em ordem crescente, são 12, 18, 18, 24, 24, 24, 36, 36, 48 e 60. Como n = 10 é par, não há um único termo central; a mediana é a média aritmética das posições n/2 = 5 e n/2 + 1 = 6. Ambas valem 24, portanto a mediana é 24. A soma das prestações é 300 e a média é 30, maior que a mediana por causa dos contratos longos de 48 e 60 meses, que puxam a média para cima sem deslocar o centro do rol.",
      "macete": "Par: média dos dois do meio.",
      "erroComum": "Confundir a média 30 com a mediana.",
      "comoBancaPensa": "Oferece a média como distrator."
    },
    "textoApoio": "Tabela 1A4 (contratante; empréstimo em R$; número de prestações): Bruno Pereira Dantas 30.000, 24; Viviane Alves Feitosa 15.000, 12; Helena Rodrigues dos Santos 40.000, 36; Pedro Augusto Gomes 45.000, 48; Sebastião Pereira Gomes 9.000, 18; Carine Sousa e Silva 28.000, 36; Augusto Alves dos Santos 26.000, 24; Carla Batista Rodriguez 51.000, 60; Maria Helena Gomes dos Santos 18.000, 18; Pedro Gomes Pereira 48.000, 24.\nA tabela apresenta informações cadastrais de dez contratos de empréstimos selecionados por um auditor para análise da atuação de certa entidade financeira."
  },
  {
    "id": "PCPE-39628",
    "disciplina": "Estatística",
    "assunto": "Estatística descritiva",
    "subassunto": "Interpretação de box-plot",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2025,
    "origem": "CEBRASPE 2025, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "Os diagramas de box-plot precedentes correspondem às distribuições das produtividades das equipes de dois setores de determinada secretaria da fazenda. \n\nConsiderando os diagramas de box-plot apresentados, assinale a opção correta.",
    "alternativas": [
      "Em relação ao setor B, 1/6 da distribuição das produtividades é maior ou igual a 78.",
      "Em ambas as distribuições, todos os valores observados estão dentro dos limites adjacentes dos respectivos diagramas de box-plot.",
      "No diagrama de box-plot do setor A, são considerados pontos exteriores os valores que estão fora da caixa, isto é, os valores que não pertencem ao intervalo [66, 74].",
      "O primeiro quartil da distribuição da produtividade do setor A é igual a 74.",
      "A distribuição da produtividade referente ao setor B apresenta assimetria negativa."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "assinale a opção correta",
    "cognitivo": {
      "motivo": "Cada alternativa testa um elemento diferente do box-plot.",
      "palavraCritica": "assinale a opção correta"
    },
    "comentario": {
      "resolucao": "B. Como nenhum ponto exterior está desenhado, todos os valores observados ficam dentro dos limites adjacentes nos dois diagramas.\n\nAlternativa por alternativa:\nA) Errada: Errada: 78 é o terceiro quartil do setor B, logo cerca de 1/4 dos valores, e não 1/6, está nesse patamar ou acima.\nB) Certa: Correta: não há observações marcadas fora dos bigodes em nenhum setor.\nC) Errada: Errada: ponto exterior é o que ultrapassa 1,5 intervalo interquartil a partir dos quartis, e não o que está fora da caixa.\nD) Errada: Errada: o primeiro quartil do setor A é 66; 74 é o terceiro.\nE) Errada: Errada: a mediana perto do primeiro quartil e a metade superior da caixa mais longa indicam assimetria positiva.",
      "fundamento": "Estatística descritiva — diagrama de box-plot\n\nO box-plot mostra Q1, mediana e Q3 na caixa; os bigodes vão até os valores adjacentes, que são as observações extremas ainda dentro dos limites Q1 – 1,5·IQ e Q3 + 1,5·IQ. Valores além desses limites são desenhados como pontos isolados. Nos dois setores não há pontos, logo nenhum valor é exterior. No setor B, Q1 = 66, a mediana é próxima de 69 e Q3 = 78: a distância acima da mediana (cerca de 9) supera a de baixo (cerca de 3), sinal de assimetria positiva no centro da distribuição, ainda que o bigode inferior seja mais longo. No setor A, a caixa é simétrica, com mediana 70.",
      "macete": "Sem bolinhas fora dos bigodes, não há valores atípicos.",
      "erroComum": "Tratar tudo o que está fora da caixa como ponto exterior.",
      "comoBancaPensa": "Cada alternativa testa um elemento diferente do box-plot."
    },
    "textoApoio": "Texto de apoio: diagramas de box-plot das produtividades de dois setores (eixo \"índice de produtividade\", de 58 a 82). Setor B: bigode de 58 a 66, caixa de 66 a 78 com a mediana em aproximadamente 69, bigode até 82. Setor A: bigode de 62 a 66, caixa de 66 a 74 com a mediana em 70, bigode até 78. Não há pontos exteriores desenhados."
  },
  {
    "id": "PCPE-10472",
    "disciplina": "Estatística",
    "assunto": "Estatística descritiva",
    "subassunto": "Média, mediana e assimetria",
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
    "enunciado": "A tabela precedente apresenta uma amostra de X ocorrências de furtos em comércios locais registradas em nove dias e selecionadas aleatoriamente. Se Me denota a média amostral e Md representa a mediana amostral de X , sabe-se que a diferença D = Me − Md se relaciona com uma medida de assimetria. Para esse conjunto de dados, o valor D é igual a",
    "alternativas": [
      "-2",
      "-1",
      "0",
      "+1",
      "+2"
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "diferença D = Me",
    "cognitivo": {
      "motivo": "A troca de siglas é a armadilha do item.",
      "palavraCritica": "diferença D = Me"
    },
    "comentario": {
      "resolucao": "D. A média é 36/9 = 4 e a mediana é 3, portanto D = 4 – 3 = 1.\n\nAlternativa por alternativa:\nA) Errada: Errada: –2 exigiria mediana dois pontos acima da média.\nB) Errada: Errada: –1 inverte a subtração pedida.\nC) Errada: Errada: 0 ocorreria se média e mediana coincidissem.\nD) Certa: Correta: 4 menos 3 é igual a +1. É a resposta.\nE) Errada: Errada: +2 não decorre dos valores da amostra.",
      "fundamento": "Estatística descritiva — média e mediana\n\nA média amostral é a soma dividida pelo número de observações: 5 + 7 + 3 + 0 + 2 + 1 + 7 + 8 + 3 = 36, e 36/9 = 4. Para a mediana, ordena-se a amostra: 0, 1, 2, 3, 3, 5, 7, 7, 8. Com nove dados, o termo central é o quinto, igual a 3. O enunciado chama a média de Me e a mediana de Md, ao contrário do hábito de muitos livros, que usam Me para mediana; a ordem D = Me – Md é, portanto, média menos mediana, e vale +1. Diferença positiva sugere cauda mais longa à direita, isto é, assimetria positiva.",
      "macete": "Leia o nome de cada sigla antes de subtrair.",
      "erroComum": "Supor que Me é a mediana e obter –1.",
      "comoBancaPensa": "A troca de siglas é a armadilha do item."
    },
    "textoApoio": "A tabela (uma linha de nove valores) apresenta a amostra de X ocorrências de furtos em nove dias: 5, 7, 3, 0, 2, 1, 7, 8, 3."
  },
  {
    "id": "PCPE-39624",
    "disciplina": "Estatística",
    "assunto": "Estatística descritiva",
    "subassunto": "Média, mediana e moda",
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
    "enunciado": "Com base nos dados da tabela precedente, que representa a média do SAEB no estado de Sergipe nos últimos cinco anos, assinale a opção correta.",
    "alternativas": [
      "A mediana dos dados é igual a 269.",
      "A média dos dados é igual a 250,5.",
      "A moda dos dados é um valor superior a 250 e inferior a 257.",
      "A mediana dos dados é igual a 260.",
      "A média dos dados é igual a 261,5."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "média do SAEB no estado de Sergipe",
    "cognitivo": {
      "motivo": "Os distratores reaproveitam números da própria tabela.",
      "palavraCritica": "média do SAEB no estado de Sergipe"
    },
    "comentario": {
      "resolucao": "D. Em ordem, os valores são 250, 257, 260, 261,5 e 269; a mediana é 260.\n\nAlternativa por alternativa:\nA) Errada: Errada: 269 é o maior valor, não o central.\nB) Errada: Errada: a média é 259,5, e não 250,5.\nC) Errada: Errada: todos os valores aparecem uma vez, portanto não há moda.\nD) Certa: Correta: o terceiro termo do rol é 260.\nE) Errada: Errada: 261,5 é um dos valores observados, não a média.",
      "fundamento": "Estatística descritiva — medidas de tendência central\n\nOrdenando os cinco resultados (250, 257, 260, 261,5 e 269), a mediana é o terceiro termo, 260. A média é a soma, 1.297,5, dividida por 5, o que dá 259,5. A moda é o valor que mais se repete; como cada resultado ocorre uma única vez, a distribuição é amodal, e afirmar que existe moda em um intervalo é falso. Repare que a tabela está organizada por ano, e não por tamanho das notas: o terceiro ano (261,5) não é a mediana. Por isso, o cálculo de posição sempre exige o rol antes da leitura do termo central.",
      "macete": "Mediana se lê no rol, não na ordem dos anos.",
      "erroComum": "Tomar o valor do terceiro ano, 261,5, como mediana ou média.",
      "comoBancaPensa": "Os distratores reaproveitam números da própria tabela."
    },
    "textoApoio": "Tabela (ano; média SAEB): 1, 250; 2, 269; 3, 261,5; 4, 260; 5, 257."
  },
  {
    "id": "PCPE-7265",
    "disciplina": "Estatística",
    "assunto": "Estatística descritiva",
    "subassunto": "Média e mediana a partir de gráfico",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2024,
    "origem": "CEBRASPE 2024, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "A figura precedente apresenta o número de ocorrências de resgate atendidas pelo Corpo de Bombeiros nos primeiros cinco meses de 2022. \nConsiderando que M seja a média mensal de ocorrências de resgate nos primeiros cinco meses de 2022, e Md seja a mediana dessa sequência de cinco valores, assinale a opção correta.",
    "alternativas": [
      "M + Md < 1.703",
      "1.720 < M + Md",
      "1.704 < M + Md < 1.709",
      "1.710 < M + Md < 1.714",
      "1.715 < M + Md < 1.719"
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "número de ocorrências de resgate",
    "cognitivo": {
      "motivo": "O item exige duas medidas e só então o intervalo.",
      "palavraCritica": "número de ocorrências de resgate"
    },
    "comentario": {
      "resolucao": "D. M = 4.279/5 = 855,8 e Md = 856; a soma é 1.711,8.\n\nAlternativa por alternativa:\nA) Errada: Errada: a soma 1.711,8 não é menor que 1.703.\nB) Errada: Errada: 1.711,8 fica abaixo de 1.720.\nC) Errada: Errada: o intervalo de 1.704 a 1.709 não contém 1.711,8.\nD) Certa: Correta: 1.710 < 1.711,8 < 1.714. É a resposta.\nE) Errada: Errada: 1.711,8 é menor que 1.715. Por isso, não serve.",
      "fundamento": "Estatística descritiva — leitura de gráfico, média e mediana\n\nOs rótulos das barras dão os valores de janeiro a maio: 855, 857, 852, 856 e 859. A soma é 4.279, e a média é M = 4.279/5 = 855,8. Em ordem, temos 852, 855, 856, 857 e 859, de modo que a mediana é o terceiro termo, Md = 856. Logo, M + Md = 1.711,8. Leia os rótulos sobre as barras, e não a altura aproximada no eixo, que neste gráfico traz uma graduação irregular (aparece 820 entre 848 e 852, erro evidente de impressão que não altera os dados). Um atalho para a média é calcular os desvios em relação a 855: 0, 2, –3, 1 e 4, soma 4, média 855,8.",
      "macete": "Use desvios em torno de um valor próximo para somar rápido.",
      "erroComum": "Ler a altura pelo eixo em vez do número escrito na barra.",
      "comoBancaPensa": "O item exige duas medidas e só então o intervalo."
    },
    "textoApoio": "Gráfico de barras \"Número de Ocorrências de Resgate Atendidas\": Jan 855; Fev 857; Mar 852; Abr 856; Mai 859."
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE471);
