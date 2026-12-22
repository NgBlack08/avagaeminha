/* QuestLab v2 · PC-PE · Lote 226 · Estatística
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE226 = [
  {
    "id": "PCPE-64378",
    "disciplina": "Estatística",
    "assunto": "Análise exploratória de dados",
    "subassunto": "Interpretação de gráficos",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 60,
    "probReaparecer": 0.65,
    "enunciado": "Durante uma investigação sobre movimentações financeiras suspeitas, um analista da Polícia Civil examinou os valores de 200 transações bancárias realizadas por determinado cliente. O objetivo era identificar operações que apresentassem valores muito distantes do comportamento habitual das transações.\n\nPara realizar essa análise, o investigador decidiu utilizar uma representação gráfica que permitisse visualizar a mediana, os quartis, a dispersão dos dados e possíveis valores atípicos (outliers).\n\nConsiderando essa situação, assinale a alternativa que apresenta o gráfico mais adequado para a análise pretendida.",
    "alternativas": [
      "Histograma, que apresenta a distribuição de frequências dos valores observados.",
      "Gráfico de setores, que representa a participação percentual de cada categoria em relação ao total.",
      "Diagrama de dispersão, que permite analisar a relação entre duas variáveis quantitativas.",
      "Boxplot (diagrama de caixa e bigodes), que permite visualizar quartis, mediana e possíveis valores atípicos.",
      "Gráfico de linhas, que representa a evolução de uma variável ao longo do tempo."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "mediana, os quartis",
    "cognitivo": {
      "motivo": "O contexto financeiro sugere uma série temporal, mas a lista de medidas pedidas identifica a representação adequada.",
      "palavraCritica": "mediana, os quartis"
    },
    "comentario": {
      "resolucao": "D. Há 200 observações de uma variável quantitativa, o valor de cada transação. O analista quer enxergar o centro, a faixa em que se concentram os 50% centrais e as operações afastadas dessa faixa. No boxplot, a linha interna indica a mediana, as bordas da caixa marcam os quartis e os pontos além dos bigodes sinalizam operações que merecem exame. Um ponto isolado, por si só, não demonstra fraude.\n\nAlternativa por alternativa:\nA) Errada: O histograma agrupa os valores em intervalos e mostra quantos caem em cada um. Ele não marca diretamente os quartis nem destaca cada observação atípica.\nB) Errada: Os setores representam frações de um total. Mesmo agrupando as operações por categoria, perderíamos a leitura direta da mediana dos valores.\nC) Errada: Um diagrama de dispersão seria útil para relacionar, por exemplo, valor e duração da operação. A tarefa só descreve uma variável de interesse.\nD) Certa: A caixa resume o centro e a dispersão interquartil. Na versão com a regra de Tukey, os valores além dos limites aparecem como pontos individuais.\nE) Errada: Uma linha ligando as transações em ordem temporal ressaltaria a sequência das mudanças, sem identificar os limites baseados nos quartis.",
      "fundamento": "Boxplot de Tukey e amplitude interquartil\n\nA amplitude interquartil é AIQ = Q3 − Q1. Calculados os quartis das 200 operações, sinalizam-se valores abaixo de Q1 − 1,5 × AIQ ou acima de Q3 + 1,5 × AIQ. Os bigodes alcançam os valores observados mais extremos dentro desses limites. Sem os montantes, é possível escolher o gráfico, mas não contar os pontos atípicos.",
      "macete": "Desenhe uma caixa de memória. Onde ficam Q1, mediana e Q3? Onde apareceria uma transação excepcionalmente alta?",
      "erroComum": "Escolher o diagrama de dispersão só porque o pedido inclui a palavra dispersão.",
      "comoBancaPensa": "O contexto financeiro sugere uma série temporal, mas a lista de medidas pedidas identifica a representação adequada."
    }
  },
  {
    "id": "PCPE-69499",
    "disciplina": "Estatística",
    "assunto": "Análise exploratória de dados",
    "subassunto": "Interpretação de gráficos",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 60,
    "probReaparecer": 0.65,
    "enunciado": "Uma delegacia deseja acompanhar a quantidade mensal de ocorrências registradas ao longo de dois anos, identificando tendências de aumento ou redução. O tipo de gráfico mais adequado para essa finalidade é:",
    "alternativas": [
      "Gráfico de setores.",
      "Histograma.",
      "Gráfico de linhas.",
      "Diagrama de dispersão.",
      "Boxplot"
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "ao longo de dois anos",
    "cognitivo": {
      "motivo": "A unidade mensal define o espaçamento entre observações. A expressão aumento ou redução indica o que precisa ficar visível entre elas.",
      "palavraCritica": "ao longo de dois anos"
    },
    "comentario": {
      "resolucao": "C. Dois anos completos fornecem 2 × 12 = 24 contagens mensais. Coloque os meses em ordem no eixo horizontal e a quantidade de ocorrências no vertical. Ao ligar meses consecutivos, um segmento ascendente indica aumento e um descendente indica redução. Uma queda isolada pode coexistir com uma tendência geral de alta ao longo dos 24 meses.\n\nAlternativa por alternativa:\nA) Errada: Dividir um círculo entre os meses mostraria a participação de cada mês no total de dois anos. A sequência das variações ficaria difícil de acompanhar.\nB) Errada: O histograma responderia quantos meses tiveram contagens em determinada faixa. Permutar os meses não mudaria as barras.\nC) Certa: Os pontos ligados em ordem cronológica preservam a passagem do tempo e permitem acompanhar a direção das mudanças mensais.\nD) Errada: É possível representar tempo e contagem por pontos, mas o gráfico de linhas explicita a conexão entre os sucessivos meses pedida na análise.\nE) Errada: O boxplot resumiria a distribuição das 24 contagens por quartis. O resumo seria o mesmo se a ordem dos meses fosse invertida.",
      "fundamento": "Série temporal e variação entre períodos\n\nPara uma série de contagens Cₜ, a mudança mensal é Δₜ = Cₜ − Cₜ₋₁. O sinal da diferença indica alta, queda ou estabilidade. Com 24 pontos, há 23 intervalos consecutivos a comparar, inclusive a passagem de dezembro do primeiro ano para janeiro do segundo.",
      "macete": "Inverta mentalmente a ordem dos meses. O gráfico escolhido mostraria a inversão da tendência?",
      "erroComum": "Confundir a frequência de ocorrências em cada mês com a frequência de meses em cada intervalo de contagens.",
      "comoBancaPensa": "A unidade mensal define o espaçamento entre observações. A expressão aumento ou redução indica o que precisa ficar visível entre elas."
    }
  },
  {
    "id": "PCPE-69500",
    "disciplina": "Estatística",
    "assunto": "Análise exploratória de dados",
    "subassunto": "Interpretação de gráficos",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 60,
    "probReaparecer": 0.65,
    "enunciado": "Uma secretaria pretende apresentar a distribuição percentual dos gastos de seu orçamento entre saúde, educação, segurança e infraestrutura. Para destacar a participação de cada categoria no total, pode utilizar:",
    "alternativas": [
      "Gráfico de setores.",
      "Gráfico de dispersão.",
      "Histograma.",
      "Boxplot.",
      "Gráfico de linhas."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "participação de cada categoria no total",
    "cognitivo": {
      "motivo": "A finalidade é mostrar a composição de um único total. Essa informação permite resolver a questão antes de conhecer qualquer montante.",
      "palavraCritica": "participação de cada categoria no total"
    },
    "comentario": {
      "resolucao": "A. O orçamento é o todo e cada área de gasto representa uma parte. Para comparar as quatro participações, calcule a fração do orçamento correspondente a cada área. No gráfico de setores, o círculo inteiro representa 100% e cada fatia ocupa um ângulo proporcional ao gasto. Ter quatro áreas não implica gastar 25% em cada uma.\n\nAlternativa por alternativa:\nA) Certa: Cada setor corresponde a uma área e seu tamanho indica quanto ela absorve do orçamento, exatamente a relação solicitada.\nB) Errada: Um ponto em um diagrama de dispersão associa duas medidas quantitativas. Aqui, saúde e educação são nomes de categorias, sem uma segunda medida para relacionar.\nC) Errada: O histograma reúne valores de uma variável numérica em intervalos. As áreas do orçamento não são intervalos de uma escala.\nD) Errada: O boxplot mostraria a mediana e a dispersão dos gastos, sem identificar diretamente a parcela destinada a cada área.\nE) Errada: Ligar as áreas por segmentos sugeriria uma sequência entre elas. A questão não apresenta períodos sucessivos nem uma ordem natural de evolução.",
      "fundamento": "Proporcionalidade entre frequência relativa e ângulo central\n\nSe uma área recebe G de um total T positivo, sua participação é 100 × G/T por cento e o ângulo do setor é 360° × G/T. Para as quatro áreas que compõem o orçamento, os percentuais somam 100% e os ângulos somam 360°. Sem os gastos individuais, não há como calcular cada fatia.",
      "macete": "O que representa o círculo inteiro? Se uma área recebesse metade do total, que ângulo ocuparia?",
      "erroComum": "Interpretar a palavra distribuição como indicação automática de histograma, ignorando que os grupos são categorias.",
      "comoBancaPensa": "A finalidade é mostrar a composição de um único total. Essa informação permite resolver a questão antes de conhecer qualquer montante."
    }
  },
  {
    "id": "PCPE-53268",
    "disciplina": "Estatística",
    "assunto": "Medidas de posição",
    "subassunto": "Média aritmética ponderada",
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
    "enunciado": "As notas de um soldado em três provas foi a as seguintes:\n\nProva 1 = 6,5\nProva 2 = 7,0\nProva 3 = X\n\nA primeira prova tem peso 2, a segunda tem peso 3 e a terceira tem peso 5.\n\nPara ser promovido, o soldado deve conseguir a média ponderada dessas provas igual ou superior a 7,5.\n\nA menor nota que esse soldado deverá tirar na terceira prova para ser promovido é igual a:",
    "alternativas": [
      "8,0.",
      "8,2.",
      "8,6.",
      "8,8.",
      "9,0."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "menor nota",
    "cognitivo": {
      "motivo": "A condição igual ou superior inclui a fronteira. A palavra menor obriga a testar essa fronteira, pois quatro opções promovem o soldado.",
      "palavraCritica": "menor nota"
    },
    "comentario": {
      "resolucao": "B. Converta a média mínima em uma meta de pontos ponderados. Os pesos somam 2 + 3 + 5 = 10, portanto são necessários 7,5 × 10 = 75 pontos. As duas primeiras provas já renderam 6,5 × 2 + 7,0 × 3 = 13 + 21 = 34. Faltam 41 pontos. Como cada ponto da última nota vale cinco na soma, X deve ser pelo menos 41 ÷ 5 = 8,2.\n\nAlternativa por alternativa:\nA) Errada: Com 8,0, a terceira parcela vale 40. O total de 74 produz média 7,4, abaixo da meta.\nB) Certa: Com 8,2, a soma chega a 34 + 41 = 75. A média de 7,5 já permite a promoção e qualquer redução faria a média cair.\nC) Errada: A nota 8,6 acrescenta 43 pontos e gera média 7,7. Há margem para diminuir a nota sem perder a promoção.\nD) Errada: Com 8,8, o resultado seria (34 + 44) ÷ 10 = 7,8. Essa média ultrapassa o mínimo exigido.\nE) Errada: A nota 9,0 leva a média a (34 + 45) ÷ 10 = 7,9. Ela garante aprovação, mas exige quatro pontos ponderados além do necessário.",
      "fundamento": "Isolamento da incógnita na média ponderada\n\nA média ponderada é a soma dos produtos nota × peso dividida pela soma dos pesos. Assim, (34 + 5X)/10 ≥ 7,5 implica 5X ≥ 41 e X ≥ 8,2. Dividir pelo peso positivo preserva o sentido da desigualdade. A igualdade atende à condição do enunciado.",
      "macete": "Qual é o total exigido? Quanto já foi obtido? Por qual peso se divide o que falta?",
      "erroComum": "Parar na primeira nota testada que permite a promoção sem verificar se existe uma menor que também serve.",
      "comoBancaPensa": "A condição igual ou superior inclui a fronteira. A palavra menor obriga a testar essa fronteira, pois quatro opções promovem o soldado."
    }
  },
  {
    "id": "PCPE-57946",
    "disciplina": "Estatística",
    "assunto": "Medidas de posição",
    "subassunto": "Média aritmética ponderada",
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
    "enunciado": "A nota de um bimestre de um aluno de uma faculdade é composta por:\n\nNota de uma prova (peso 5);\nLista de exercícios (peso 2) e\nUma apresentação de uma tema (peso 3).\n\nUm aluno desta faculdade, obteve as seguintes notas: 9,0 na prova; 9,5 na lista de exercícios e 6,0 na apresentação.\n\nA nota média ponderada desse bimestre desse aluno foi igual:",
    "alternativas": [
      "8,0.",
      "8,2.",
      "9,0.",
      "7,8.",
      "8,5."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "peso 5",
    "cognitivo": {
      "motivo": "A ordem das atividades importa ao montar os pares. Depois de associar cada peso à nota correta, a soma pode ser feita em qualquer ordem.",
      "palavraCritica": "peso 5"
    },
    "comentario": {
      "resolucao": "B. Associe cada nota à atividade antes de calcular. A prova contribui com 9,0 × 5 = 45 pontos, a lista com 9,5 × 2 = 19 e a apresentação com 6,0 × 3 = 18. A soma é 82 para um total de dez unidades de peso. A nota do bimestre é 82 ÷ 10 = 8,2. A apresentação, apesar da nota bem menor, contribui quase tanto quanto a lista por ter peso maior.\n\nAlternativa por alternativa:\nA) Errada: Uma média de 8,0 exigiria 80 pontos. Prova e lista já somam 64 e a apresentação acrescenta 18, dois a mais do que os 16 que faltariam.\nB) Certa: Os pesos 5, 2 e 3 correspondem a 50%, 20% e 30%. As contribuições na média são 4,5 + 1,9 + 1,8 = 8,2.\nC) Errada: A prova vale metade do bimestre. As demais atividades juntas têm média ponderada 37 ÷ 5 = 7,4 e puxam o resultado para baixo de 9,0.\nD) Errada: Para chegar a 7,8, seriam necessários 78 pontos. Descontados os 45 da prova, sobrariam 33 para as outras atividades, que na realidade somam 37.\nE) Errada: O total 85 exigiria 21 pontos da apresentação após os 64 iniciais. Com peso 3, isso corresponderia a uma nota 7,0 em vez de 6,0.",
      "fundamento": "Normalização dos pesos das avaliações\n\nPara notas x e pesos p, a média é Σ(px)/Σp. Dividir os pesos pelo total 10 produz coeficientes cuja soma é 1. Aplicando-os às notas, temos 0,5 × 9,0 + 0,2 × 9,5 + 0,3 × 6,0 = 8,2.",
      "macete": "Se a prova vale metade da nota, qual é a média da outra metade? Faça a média simples entre 9,0 e esse resultado.",
      "erroComum": "Dar o maior peso à maior nota, trocando o peso da lista pelo da prova ao organizar os produtos.",
      "comoBancaPensa": "A ordem das atividades importa ao montar os pares. Depois de associar cada peso à nota correta, a soma pode ser feita em qualquer ordem."
    }
  },
  {
    "id": "PCPE-62796",
    "disciplina": "Estatística",
    "assunto": "Medidas de posição",
    "subassunto": "Média de números consecutivos",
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
    "enunciado": "H é o valor da média de 5 números inteiros consecutivos, cujo primeiro número é o X. A média de outros 5 números inteiros consecutivos, cujo primeiro número é o H é igual a:",
    "alternativas": [
      "X + 4.",
      "X + 3.",
      "X + 2.",
      "X + 1.",
      "X."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "primeiro número é o H",
    "cognitivo": {
      "motivo": "A letra intermediária separa duas aplicações da mesma regra. Marcar onde cada sequência começa evita encerrar a conta após a primeira média.",
      "palavraCritica": "primeiro número é o H"
    },
    "comentario": {
      "resolucao": "A. Escreva a primeira sequência como X, X + 1, X + 2, X + 3 e X + 4. O termo central é X + 2, logo H = X + 2. A segunda sequência começa justamente nesse termo e segue até H + 4. Sua média fica dois passos à frente de H. Substituindo o valor encontrado, obtemos H + 2 = (X + 2) + 2 = X + 4.\n\nAlternativa por alternativa:\nA) Certa: A segunda média coincide com o último termo do primeiro grupo. Os dois deslocamentos de duas unidades somam quatro.\nB) Errada: X + 3 é o segundo termo da sequência iniciada em H. Ainda falta avançar uma unidade para chegar ao centro.\nC) Errada: X + 2 é a primeira média, que serve de ponto de partida para o novo grupo de cinco números.\nD) Errada: X + 1 fica uma unidade abaixo de H. Nenhum termo do segundo grupo é tão pequeno, logo sua média também não pode ser.\nE) Errada: X é o menor número do primeiro conjunto e está duas unidades abaixo do primeiro número do segundo conjunto.",
      "fundamento": "Simetria da progressão aritmética\n\nEm uma progressão aritmética finita, a média é (primeiro + último)/2 porque os pares equidistantes dos extremos têm soma constante. Para cinco inteiros consecutivos iniciados em a, a média é (a + a + 4)/2 = a + 2. Aplique a regra primeiro a X e depois a H.",
      "macete": "Teste X = 1. O grupo de 1 a 5 tem centro 3. Qual é o centro do grupo de 3 a 7?",
      "erroComum": "Reutilizar H como centro do segundo conjunto quando o enunciado o define como primeiro termo.",
      "comoBancaPensa": "A letra intermediária separa duas aplicações da mesma regra. Marcar onde cada sequência começa evita encerrar a conta após a primeira média."
    }
  },
  {
    "id": "PCPE-53591",
    "disciplina": "Estatística",
    "assunto": "Medidas de posição",
    "subassunto": "Desigualdade entre médias",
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
    "enunciado": "Durante a elaboração de um relatório de análise exploratória de dados, um estatístico apresentou algumas afirmações sobre medidas de posição, medidas de dispersão, assimetria e curtose. Com base nos conceitos estatísticos, assinale a alternativa incorreta.",
    "alternativas": [
      "A curtose é normalmente interpretada tomando a distribuição normal como referência, permitindo classificar uma distribuição em leptocúrtica, mesocúrtica ou platicúrtica.",
      "No boxplot, uma observação é considerada um valor atípico (outlier) quando se encontra abaixo de Q1 – 1,5.AIQ ou acima de Q3 + 1,5.AIQ, em que AIQ representa a amplitude interquartil.",
      "O desvio padrão é expresso na mesma unidade de medida da variável analisada, ao contrário da variância, cuja unidade encontra-se elevada ao quadrado.",
      "Para qualquer conjunto de dados positivos, a média geométrica é sempre maior que a média aritmética e menor que a média harmônica."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "alternativa incorreta",
    "cognitivo": {
      "motivo": "O termo sempre permite refutar a afirmação com um único contraexemplo. Valores distintos mostram a direção da desigualdade e valores iguais testam se ela é estrita.",
      "palavraCritica": "alternativa incorreta"
    },
    "comentario": {
      "resolucao": "D. O comando pede a afirmação falsa. Teste a comparação das médias com dois valores positivos, 1 e 4. A aritmética é (1 + 4)/2 = 2,5, a geométrica é √(1 × 4) = 2 e a harmônica é 2/(1/1 + 1/4) = 1,6. A geométrica está abaixo da aritmética e acima da harmônica. O exemplo já derruba a afirmação universal.\n\nAlternativa por alternativa:\nA) Afirmação correta: A normal é a referência mesocúrtica, com curtose 3 ou excesso de curtose zero. Valores acima e abaixo dessa referência correspondem aos casos leptocúrtico e platicúrtico, respectivamente.\nB) Afirmação correta: Na convenção de Tukey, as cercas ficam a 1,5 amplitude interquartil das bordas da caixa. Só os pontos estritamente além delas são sinalizados.\nC) Afirmação correta: Se os valores são medidos em metros, os desvios ao quadrado estão em m². Extrair a raiz da variância devolve o desvio padrão à unidade metro.\nD) Gabarito (afirmação errada): A ordem das duas comparações foi invertida. Além disso, se todos os dados forem iguais a 4, por exemplo, as três médias valerão 4 e nenhuma desigualdade será estrita.",
      "fundamento": "Desigualdade das médias harmônica, geométrica e aritmética\n\nPara n valores positivos, H = n/Σ(1/x), G é a raiz de índice n do produto dos valores e A = Σx/n. Vale H ≤ G ≤ A, com igualdade se e somente se todos os valores forem iguais. Para 1 e 4, a ordem é 1,6 < 2 < 2,5.",
      "macete": "Reconstrua a ordem usando 1 e 4. Depois repita o teste com 4 e 4 para lembrar quando usar o sinal de igualdade.",
      "erroComum": "Assinalar a frase dos outliers por estranhar o fator 1,5 ou esquecer que se procura a incorreta.",
      "comoBancaPensa": "O termo sempre permite refutar a afirmação com um único contraexemplo. Valores distintos mostram a direção da desigualdade e valores iguais testam se ela é estrita."
    }
  },
  {
    "id": "PCPE-57951",
    "disciplina": "Estatística",
    "assunto": "Medidas de posição",
    "subassunto": "Média, mediana e moda",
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
    "enunciado": "Dados os números:\n\n7, 5, 6, 1, 4, 9, 7, 1, 1, 7 e 7\n\npodemos afirmar que a média, a mediana e a moda destes números são:",
    "alternativas": [
      "5; 9 e 7.",
      "5; 6 e 7.",
      "5; 6 e 1.",
      "5; 6 e 8.",
      "5; 9 e 1."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "média, a mediana e a moda",
    "cognitivo": {
      "motivo": "Todas as opções começam com 5. Ordenar os dados e comparar as frequências de 1 e 7 discrimina as respostas.",
      "palavraCritica": "média, a mediana e a moda"
    },
    "comentario": {
      "resolucao": "B. Ordene os onze valores, mantendo as repetições. O rol é 1, 1, 1, 4, 5, 6, 7, 7, 7, 7, 9. A soma é 3 × 1 + 4 + 5 + 6 + 4 × 7 + 9 = 55, então a média é 55 ÷ 11 = 5. A sexta posição tem cinco valores de cada lado e contém o 6. O 7 aparece quatro vezes, mais do que qualquer outro número.\n\nAlternativa por alternativa:\nA) Errada: A média 5 e a moda 7 conferem. O 9 é o sexto dado na ordem de apresentação, mas passa para a última posição após a ordenação.\nB) Certa: A soma dividida por onze resulta em 5, o centro do rol é 6 e a maior frequência pertence ao 7. A sequência respeita a ordem pedida.\nC) Errada: O 1 aparece três vezes. Embora se repita, perde para as quatro ocorrências do 7 na disputa pela maior frequência.\nD) Errada: O valor 8 sequer aparece no conjunto. Uma moda precisa ser observada e atingir a frequência máxima.\nE) Errada: O 9 é o máximo, não o centro do rol. O 1 tem frequência três, inferior à do 7, de modo que os dois últimos componentes falham.",
      "fundamento": "Posição central e frequência máxima em um rol ímpar\n\nPara n ímpar, a mediana ocupa a posição (n + 1)/2 do rol crescente. Aqui, (11 + 1)/2 = 6. A média usa todas as observações em Σx/n = 55/11, enquanto a moda é o valor de maior frequência, 7, com quatro ocorrências.",
      "macete": "Qual medida pede divisão, qual pede ordenação e qual pede contagem de repetições? Aplique cada operação uma vez.",
      "erroComum": "Usar o sexto número da lista original como mediana por haver onze observações.",
      "comoBancaPensa": "Todas as opções começam com 5. Ordenar os dados e comparar as frequências de 1 e 7 discrimina as respostas."
    }
  },
  {
    "id": "PCPE-53272",
    "disciplina": "Estatística",
    "assunto": "Medidas de dispersão",
    "subassunto": "Valores atípicos no boxplot",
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
    "enunciado": "Em um clube de tiros foi apresentada a quantidade de tiros certos ao alvo de 20 pessoas.\n\n1, 2, 6, 6, 7, 7, 7, 7, 7, 8, 8, 8, 8, 9, 9, 9, 10, 13, 15, 18.\n\nAssinale a opção exibe quantidade outliers com base em um box plot.",
    "alternativas": [
      "3.",
      "4.",
      "5.",
      "6.",
      "7."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "20 pessoas",
    "cognitivo": {
      "motivo": "A repetição de 7 e 9 simplifica os quartis. A dificuldade fica na distinção entre a borda da caixa e o limite usado para sinalizar um ponto.",
      "palavraCritica": "20 pessoas"
    },
    "comentario": {
      "resolucao": "C. Separe o rol em duas metades de dez pessoas. Na primeira, os valores das posições 5 e 6 são ambos 7. Na segunda, as posições globais 15 e 16 trazem 9 e 9. Logo Q1 = 7 e Q3 = 9. A amplitude interquartil é 2 e a margem de cada lado é 1,5 × 2 = 3. As cercas ficam em 4 e 12. Abaixo de 4 estão 1 e 2. Acima de 12 estão 13, 15 e 18.\n\nAlternativa por alternativa:\nA) Errada: Três é a contagem de resultados acima de 12. Ela deixa de fora as duas pessoas que acertaram menos de quatro tiros.\nB) Errada: Contar apenas 1, 2, 15 e 18 exclui 13 indevidamente. Mesmo um acerto além da cerca superior já satisfaz o critério.\nC) Certa: Somam-se dois resultados na cauda inferior e três na superior. São cinco pessoas com contagens fora do intervalo de 4 a 12.\nD) Errada: Para obter seis seria preciso incluir mais uma observação. Os valores restantes vão de 6 a 10 e todos ficam entre as cercas.\nE) Errada: Os dois resultados iguais a 6 estão abaixo de Q1, mas acima de 4. Incluí-los com os cinco atípicos elevaria indevidamente a contagem a sete.",
      "fundamento": "Quartis pelas medianas das metades e cercas de Tukey\n\nCalcule AIQ = Q3 − Q1. O intervalo de referência é [Q1 − 1,5 × AIQ, Q3 + 1,5 × AIQ] = [7 − 3, 9 + 3] = [4, 12]. Os bigodes terminam em 6 e 10, os valores observados mais extremos ainda dentro das cercas.",
      "macete": "Marque os dois cortes no rol e conte das pontas para dentro. Em qual valor de cada lado você deve parar?",
      "erroComum": "Contar todos os resultados fora da caixa, incluindo valores que ainda pertencem aos bigodes.",
      "comoBancaPensa": "A repetição de 7 e 9 simplifica os quartis. A dificuldade fica na distinção entre a borda da caixa e o limite usado para sinalizar um ponto."
    }
  },
  {
    "id": "PCPE-62795",
    "disciplina": "Estatística",
    "assunto": "Medidas de dispersão",
    "subassunto": "Valores atípicos no boxplot",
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
    "enunciado": "De um estudo estatístico extraiu-se as seguintes informações:\n\nMediana = 32\nQ1 = 28\nQ3 = 36.\n\nUtilizando o Box-Plot , os valores 6, 16 e 48 são:",
    "alternativas": [
      "todos são outliers.",
      "os dois primeiros são outliers.",
      "apenas 6 é um outlier.",
      "6 e 48 são outliers.",
      "nenhum deles é outlier."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "6, 16 e 48",
    "cognitivo": {
      "motivo": "Os números 16 e 48 testam separadamente a igualdade nas duas extremidades. A mediana é um dado dispensável para a conta.",
      "palavraCritica": "6, 16 e 48"
    },
    "comentario": {
      "resolucao": "C. Os dois quartis fornecem toda a informação necessária. A amplitude interquartil é 36 − 28 = 8. Multiplicando por 1,5, obtemos 12. A cerca inferior vale 28 − 12 = 16 e a superior vale 36 + 12 = 48. O 6 fica dez unidades abaixo do limite inferior. Os outros dois valores coincidem exatamente com as cercas e permanecem dentro do intervalo aceito.\n\nAlternativa por alternativa:\nA) Errada: Para classificar os três seria preciso incluir a igualdade nos dois testes. Um valor sobre a cerca não a ultrapassa.\nB) Errada: O 6 está abaixo de 16, mas o próprio 16 não é menor que o limite inferior. Apenas o primeiro passa no teste.\nC) Certa: A desigualdade 6 < 16 é verdadeira. Já 16 < 16 e 48 > 48 são falsas, o que deixa só uma observação atípica.\nD) Errada: O valor 48 coincide com Q3 + 1,5 × AIQ. Ser maior que Q3 não basta para ultrapassar a cerca superior.\nE) Errada: A distância de 6 a Q1 é 28 − 6 = 22. Como a margem é apenas 12, existe pelo menos um valor atípico.",
      "fundamento": "Desigualdades estritas nas cercas de Tukey\n\nUma observação x é sinalizada quando x < Q1 − 1,5 × (Q3 − Q1) ou x > Q3 + 1,5 × (Q3 − Q1). Com os quartis dados, o teste fica x < 16 ou x > 48. A mediana 32 marca o centro da caixa neste exemplo e não entra no cálculo dos limites.",
      "macete": "Escreva [16, 48] com colchetes fechados. Quais dos três números ficam do lado de fora?",
      "erroComum": "Usar menor ou igual e maior ou igual e incluir os dois números escolhidos justamente sobre as cercas.",
      "comoBancaPensa": "Os números 16 e 48 testam separadamente a igualdade nas duas extremidades. A mediana é um dado dispensável para a conta."
    }
  },
  {
    "id": "PCPE-62801",
    "disciplina": "Estatística",
    "assunto": "Medidas de dispersão",
    "subassunto": "Valores atípicos no boxplot",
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
    "enunciado": "Use o box-plot para detectar outliers, nos dados abaixo:\n\n06 08 10 30 30 32 32 34 34 36\n\n36 38 38 40 40 40 42 42 44 44\n\n44 46 46 48 48 48 50 50 52 52\n\n54 54 56 56 58 58 60 60 80 85\n\nA quantidade de outliers, é igual a:",
    "alternativas": [
      "2.",
      "3.",
      "4.",
      "5.",
      "6."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "quantidade de outliers",
    "cognitivo": {
      "motivo": "O primeiro par central repete o 36, mas o segundo atravessa uma mudança de valor. Essa diferença exige calcular a média do par superior.",
      "palavraCritica": "quantidade de outliers"
    },
    "comentario": {
      "resolucao": "D. As quatro linhas formam um único rol de 40 dados. Q1 é a média das posições 10 e 11, ambas com valor 36. Q3 usa as posições 30 e 31, com 52 e 54, logo vale 53. A amplitude interquartil é 53 − 36 = 17 e a margem é 25,5. Abaixo de 10,5 estão 6, 8 e 10. Acima de 78,5 estão 80 e 85. Ao todo são cinco observações.\n\nAlternativa por alternativa:\nA) Errada: Dois corresponde apenas a 80 e 85. A cerca inferior também deve ser aplicada aos três primeiros valores do rol.\nB) Errada: Três considera corretamente a cauda inferior, porém deixa de fora os dois resultados que superam 78,5.\nC) Errada: O valor 10 ainda é menor que 10,5. Arredondar a cerca para 10 antes de comparar faria desaparecer um dos cinco pontos.\nD) Certa: O conjunto sinalizado é formado por 6, 8, 10, 80 e 85. Os valores seguintes na direção do centro são 30 e 60, ambos internos.\nE) Errada: Uma sexta observação teria de vir do intervalo de 30 a 60, inteiramente contido entre 10,5 e 78,5.",
      "fundamento": "Medianas das metades em um rol de quarenta observações\n\nCom duas metades de 20 dados, cada quartil é a média do par central da respectiva metade. Para Q1 = 36 e Q3 = 53, as cercas Q1 − 1,5 × AIQ e Q3 + 1,5 × AIQ resultam em 36 − 25,5 e 53 + 25,5. Mantenha as casas decimais até terminar as comparações.",
      "macete": "Numere o fim de cada linha com 10, 20, 30 e 40. Quais pares atravessam as quebras de linha para formar os quartis?",
      "erroComum": "Usar só a posição 31 como Q3. O valor 54 aumentaria a amplitude e mudaria a classificação do 10.",
      "comoBancaPensa": "O primeiro par central repete o 36, mas o segundo atravessa uma mudança de valor. Essa diferença exige calcular a média do par superior."
    }
  },
  {
    "id": "PCPE-62799",
    "disciplina": "Estatística",
    "assunto": "Medidas de posição",
    "subassunto": "Média e mediana em rol ordenado",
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
    "enunciado": "Dado o rol abaixo:\n\n12 ; 14 ; x ; 20 ; 26 ; y\n\nSabe-se que a mediana dos dados acima é um número inteiro e que a média aritmética da distribuição é igual a 20. Sabe-se também que Y é múltiplo de 6.\n\nO valor da mediana é:",
    "alternativas": [
      "15.",
      "16.",
      "17.",
      "18.",
      "19."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "múltiplo de 6",
    "cognitivo": {
      "motivo": "A palavra rol traz uma restrição matemática mesmo sem exibir desigualdades. Ela transforma a equação com duas incógnitas em uma busca por um único múltiplo.",
      "palavraCritica": "múltiplo de 6"
    },
    "comentario": {
      "resolucao": "E. Seis valores com média 20 somam 120. Os conhecidos somam 12 + 14 + 20 + 26 = 72, logo x + y = 48. Como o rol está ordenado, 14 ≤ x ≤ 20. Subtraindo x de 48, obtemos 28 ≤ y ≤ 34. O único múltiplo de 6 nesse intervalo é 30. Assim x = 18 e a mediana é a média dos termos centrais, (18 + 20)/2 = 19.\n\nAlternativa por alternativa:\nA) Errada: Uma mediana 15 exigiria x = 2 × 15 − 20 = 10. Esse valor não poderia ocupar a posição posterior ao 14.\nB) Errada: Para mediana 16, teríamos x = 12. A sequência deixaria de estar em ordem crescente ao passar de 14 para 12.\nC) Errada: A mediana 17 daria x = 14, admissível na ordenação. Contudo, y = 48 − 14 = 34 não é múltiplo de 6.\nD) Errada: Se a mediana fosse 18, x seria 16 e y seria 32. Esse último valor deixa resto 2 na divisão por 6.\nE) Certa: Com x = 18 e y = 30, o rol permanece ordenado, a soma é 120 e 30 = 5 × 6. Os dois valores centrais produzem 19.",
      "fundamento": "Soma recuperada pela média e mediana de ordem par\n\nA soma dos dados vale n × média. Para n = 6, a mediana é (x₃ + x₄)/2. Aqui a soma fixa x + y = 48, a ordem restringe y ao intervalo de 28 a 34 e a divisibilidade determina y = 30. Com isso, (x₃ + x₄)/2 = 38/2 = 19, um inteiro como exigido.",
      "macete": "Quais são o menor e o maior valor que x pode assumir entre os vizinhos? Use esses extremos para limitar y antes de procurar múltiplos.",
      "erroComum": "Escolher 18 depois de resolver x e esquecer que, com seis dados, ainda falta calcular a média do par central.",
      "comoBancaPensa": "A palavra rol traz uma restrição matemática mesmo sem exibir desigualdades. Ela transforma a equação com duas incógnitas em uma busca por um único múltiplo."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE226);
