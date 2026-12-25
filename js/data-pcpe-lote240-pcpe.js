/* QuestLab v2 · PC-PE · Lote 240 · Estatística
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE240 = [
  {
    "id": "PCPE-53270",
    "disciplina": "Estatística",
    "assunto": "Estatística descritiva",
    "subassunto": "Variância amostral",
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
    "enunciado": "Os dados abaixo são a quantidade de tiros dados em um clube de tiros por um grupo de 6 policiais:\n\n100 - 101 - 101 - 102 - 100 - 102\n\nA variância amostral é igual a",
    "alternativas": [
      "0,67.",
      "0,80.",
      "0,86.",
      "0,92.",
      "0,98."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "variância amostral",
    "cognitivo": {
      "motivo": "A alternativa 0,67 reconstrói uma conta consistente com outro denominador. A palavra amostral decide qual cálculo responder.",
      "palavraCritica": "variância amostral"
    },
    "comentario": {
      "resolucao": "B. Os seis valores somam 606 e têm média igual a 101. Em relação à média, os desvios na ordem do enunciado são −1, 0, 0, 1, −1 e 1. A soma dos seus quadrados é 4. Como a pergunta pede a variância amostral, divida por 6 − 1 e obtenha 4/5 = 0,80.\n\nAlternativa por alternativa:\nA) Errada: O valor 0,67 é o arredondamento de 4/6. Ele resulta da divisão por n, usada na variância descritiva da população.\nB) Certa: A divisão de 4 por 5 usa os cinco graus de liberdade da amostra centrada pela própria média e dá exatamente 0,80.\nC) Errada: Com denominador 5, o valor 0,86 exigiria soma de quadrados igual a 4,30. Os quatro desvios não nulos têm quadrado igual a 1.\nD) Errada: O valor 0,92 exigiria 4,60 no numerador. As duas observações no centro contribuem com zero e as outras somam quatro.\nE) Errada: O valor 0,98 implicaria 4,90 no numerador. Repetir os valores 100 e 102 já foi considerado na soma dos quatro quadrados unitários.",
      "fundamento": "Variância com correção de Bessel · NIST, Measures of Scale\n\nA fórmula é s² = Σ(xᵢ − x̄)²/(n − 1). Calcular a média com a própria amostra impõe que a soma dos desvios seja zero, o que deixa n − 1 graus de liberdade. Aqui o resultado é 0,80 em unidades quadradas da contagem.",
      "macete": "Agrupe as repetições simétricas. Há quatro observações à distância 1 do centro e duas no centro. Isso dá o numerador sem multiplicações longas.",
      "erroComum": "Somar os desvios com sinal sempre dá zero em relação à média. Para variância, some seus quadrados.",
      "comoBancaPensa": "A alternativa 0,67 reconstrói uma conta consistente com outro denominador. A palavra amostral decide qual cálculo responder."
    }
  },
  {
    "id": "PCPE-57989",
    "disciplina": "Estatística",
    "assunto": "Estatística descritiva",
    "subassunto": "Média e variância amostral",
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
    "enunciado": "Calcule, respectivamente, a média e o variância amostral dos dados abaixo:\n\n125, 127, 128, 132 e 132.",
    "alternativas": [
      "128,80 e 9,70.",
      "129,60 e 9,70.",
      "127,40 e 8,24.",
      "128,80 e 7,76.",
      "129,60 e 7,76."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "Calcule, respectivamente",
    "cognitivo": {
      "motivo": "A palavra respectivamente fixa a ordem. O item deixa um par com média correta e variância com denominador populacional.",
      "palavraCritica": "Calcule, respectivamente"
    },
    "comentario": {
      "resolucao": "A. A soma é 644 e 644/5 = 128,80. Os desvios são −3,8, −1,8, −0,8, 3,2 e 3,2. Os quadrados somam 14,44 + 3,24 + 0,64 + 10,24 + 10,24 = 38,80. Dividindo por 5 − 1, a variância amostral é 9,70.\n\nAlternativa por alternativa:\nA) Certa: Usa o total 644 para obter a média e divide a soma de quadrados 38,80 por quatro, como o enunciado exige.\nB) Errada: A segunda medida coincide com a variância amostral, mas uma média de 129,60 exigiria que os cinco valores somassem 648.\nC) Errada: A primeira medida exigiria soma 637. Além disso, 8,24 multiplicado pelo denominador amostral quatro não recompõe a soma de quadrados.\nD) Errada: A média está correta. A segunda medida, 7,76, vem de usar cinco no denominador da variância, em vez de quatro.\nE) Errada: A média exige uma soma que os dados não têm. A segunda medida ainda corresponde à divisão por n, incompatível com a variância amostral pedida.",
      "fundamento": "Fórmula da média e do segundo momento centrado · NIST, Measures of Scale\n\nPara evitar contas decimais longas, centre os valores em 128. Os deslocamentos são −3, −1, 0, 4 e 4, com soma 4 e soma de quadrados 42. Ajuste para o centro real usando 42 − 4²/5 = 38,80. O denominador amostral é quatro.",
      "macete": "Resolva primeiro a média e elimine os pares que erram o primeiro componente. Depois compare os denominadores dos dois pares restantes.",
      "erroComum": "Usar uma ocorrência de 132 só porque o valor se repete muda a soma, a média e todas as distâncias usadas na variância.",
      "comoBancaPensa": "A palavra respectivamente fixa a ordem. O item deixa um par com média correta e variância com denominador populacional."
    }
  },
  {
    "id": "PCPE-53434",
    "disciplina": "Estatística",
    "assunto": "Estatística descritiva",
    "subassunto": "Propriedades do desvio padrão",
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
    "enunciado": "Durante a elaboração de um relatório estatístico, um analista avaliou algumas afirmativas a respeito das propriedades do desvio padrão. Com base nos conceitos estatísticos, analise as afirmativas a seguir.\n\n\nI Quanto maior for o desvio padrão, mais variado é o conjunto de dados.\nII Quanto menor for o desvio padrão, mais dispersos serão os dados.\nIII Caso o desvio padrão seja igual a zero, o conjunto de dados possui todos os valores iguais.\nIV O desvio padrão é uma medida adimensional.\n\nDas afirmativas, estão corretas",
    "alternativas": [
      "I e III.",
      "I e IV.",
      "II e III.",
      "II e IV."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "propriedades do desvio padrão",
    "cognitivo": {
      "motivo": "A questão se resolve julgando as afirmações em pares. Os itens II e IV trocam, respectivamente, direção da dispersão e dimensão da medida.",
      "palavraCritica": "propriedades do desvio padrão"
    },
    "comentario": {
      "resolucao": "A. I e III estão certas. Quanto maior o desvio padrão na mesma escala, maior a dispersão quadrática das observações em torno da média. Quando ele vale zero, cada desvio precisa ser zero. II inverte a relação com a dispersão e IV ignora que a raiz quadrada devolve a unidade original.\n\nAlternativa por alternativa:\nA) Certa: I descreve a relação direta com a dispersão, e III decorre de a soma de quadrados ser zero somente se cada termo for zero.\nB) Errada: O item I procede. O IV erra porque o desvio padrão de comprimentos medidos em metros também é dado em metros.\nC) Errada: O item III procede, mas o II inverte a relação. Reduzir o desvio padrão reduz a dispersão medida nessa escala.\nD) Errada: Os dois itens estão errados. O II inverte o sentido da medida, e o IV atribui a ela uma propriedade típica de razões sem unidade.",
      "fundamento": "Unidade e não negatividade do segundo momento centrado · NIST, Measures of Scale\n\nPara uma amostra com mais de um valor, s = √[Σ(xᵢ − x̄)²/(n − 1)]. Nos dados 4, 4 e 4, todo desvio é zero. Em 3, 4 e 5 a média continua 4, mas a soma de quadrados é 2 e s = 1. Se os dados estão em reais, o quadrado produz reais ao quadrado e a raiz devolve reais.",
      "macete": "Compare dois conjuntos de mesma média e mesma unidade, um constante e outro com valores afastados. Isso testa de uma vez os itens sobre dispersão e zero.",
      "erroComum": "Associar ausência de sinal ou de direção a ausência de unidade confunde características matemáticas diferentes.",
      "comoBancaPensa": "A questão se resolve julgando as afirmações em pares. Os itens II e IV trocam, respectivamente, direção da dispersão e dimensão da medida."
    }
  },
  {
    "id": "PCPE-53530",
    "disciplina": "Estatística",
    "assunto": "Estatística descritiva",
    "subassunto": "Coeficiente de variação",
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
    "enunciado": "Em uma pesquisa sobre o faturamento mensal de pequenos empreendedores de uma cidade, observou-se que, no primeiro semestre, o desvio padrão era inferior ao faturamento médio. Após a realização de um programa de incentivo econômico, o faturamento médio aumentou, mas o desvio padrão passou a ser maior que a média.\n\nNessa nova situação, é correto afirmar que:",
    "alternativas": [
      "O coeficiente de variação é menor que 100%.",
      "Houve redução da dispersão relativa dos faturamentos.",
      "Os faturamentos ficaram mais concentrados em torno da média.",
      "A diferença entre os maiores e os menores faturamentos necessariamente diminuiu.",
      "A variabilidade relativa dos faturamentos aumentou em relação à média."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "desvio padrão passou a ser maior que a média",
    "cognitivo": {
      "motivo": "A questão fornece desigualdades suficientes para comparar dispersão relativa. As opções sobre extremos e forma pedem informação ausente.",
      "palavraCritica": "desvio padrão passou a ser maior que a média"
    },
    "comentario": {
      "resolucao": "E. Para faturamento médio positivo, CV = desvio padrão dividido pela média, expresso em porcentagem. No primeiro semestre, a razão era inferior a 1. Depois, passou a ser maior que 1, ainda que a média também tenha aumentado. A dispersão relativa aumentou e ultrapassou 100%.\n\nAlternativa por alternativa:\nA) Errada: Como o numerador ficou maior que o denominador, o coeficiente passou de 100%, em sentido oposto ao indicado.\nB) Errada: Antes a razão estava abaixo de 1 e depois ficou acima de 1. Comparar com esse limiar já demonstra aumento relativo.\nC) Errada: A dispersão relativa cresceu. Além disso, média e desvio padrão isolados não determinam quantas observações se concentram em cada faixa.\nD) Errada: A amplitude depende apenas dos extremos. A desigualdade entre desvio padrão e média não permite concluir como máximo menos mínimo variou.\nE) Certa: A posição do desvio padrão em relação à média muda de abaixo para acima. Com média positiva, isso garante aumento do coeficiente de variação.",
      "fundamento": "Coeficiente de variação para dados em escala de razão · NIST\n\nO coeficiente é CV = 100 × s/x̄. Por exemplo, média 100 e desvio 80 dão 80%, enquanto média 120 e desvio 130 dão cerca de 108,3%. Os números são ilustrativos. A conclusão decorre apenas de s < x̄ no primeiro período e s > x̄ no segundo.",
      "macete": "Marque 100% como linha divisória. Se as duas situações estão em lados opostos, a comparação relativa dispensa os valores exatos.",
      "erroComum": "O aumento do denominador sozinho sugeriria queda da razão, mas o numerador também mudou e ultrapassou a média.",
      "comoBancaPensa": "A questão fornece desigualdades suficientes para comparar dispersão relativa. As opções sobre extremos e forma pedem informação ausente."
    }
  },
  {
    "id": "PCPE-62800",
    "disciplina": "Estatística",
    "assunto": "Estatística descritiva",
    "subassunto": "Amplitude interquartil e desvio médio",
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
    "enunciado": "Calcule o desvio interquartílico e o desvio médio da distribuição abaixo:\n\n8, 6, 10, 7, 9, 8, 6, 9, 10, 7",
    "alternativas": [
      "2,0 e 1,2.",
      "3,0 e 1,2.",
      "2,0 e 1,4.",
      "2,0 e 1,5.",
      "3,0 e 1,5."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "desvio interquartílico e o desvio médio",
    "cognitivo": {
      "motivo": "As alternativas revelam a convenção adotada no primeiro cálculo. A segunda medida separa a opção correta das que repetem 2.",
      "palavraCritica": "desvio interquartílico e o desvio médio"
    },
    "comentario": {
      "resolucao": "A. Em ordem crescente, os dados são 6, 6, 7, 7, 8, 8, 9, 9, 10, 10. As medianas das duas metades são 7 e 9, então Q₃ − Q₁ = 2. A média é 8. As distâncias absolutas à média somam 12 e, divididas por dez, dão desvio médio de 1,2.\n\nAlternativa por alternativa:\nA) Certa: O primeiro número é a diferença entre 9 e 7. O segundo é a média das dez distâncias absolutas em relação a 8.\nB) Errada: O desvio médio está correto. Contudo, a diferença entre os quartis 9 e 7 é 2, sem contribuição extra dos valores extremos.\nC) Errada: A diferença entre quartis está certa, mas 1,4 exige soma de desvios igual a 14. Os dados produzem apenas 12.\nD) Errada: O primeiro resultado procede. O segundo implicaria soma de distâncias de 15, incompatível com duas ocorrências de cada distância de cada lado.\nE) Errada: O intervalo central tem largura 2, e o total de desvios absolutos é 12. Nenhum dos resultados propostos coincide.",
      "fundamento": "Diferença interquartil e média dos desvios absolutos · NIST, Measures of Scale\n\nCom as metades de cinco observações, Q₁ = 7 e Q₃ = 9. A questão usa desvio interquartílico para Q₃ − Q₁. Sob a convenção que chama de desvio quartílico a semi-amplitude, o valor é 1. Para o desvio médio em torno da média, calcule [2 × (2 + 1 + 0 + 1 + 2)]/10.",
      "macete": "Ordene antes de achar os quartis. Depois aproveite as frequências iguais para somar as distâncias à média uma vez por valor distinto.",
      "erroComum": "Cancelar os desvios positivos e negativos dá zero. O desvio médio pede distâncias absolutas, sem sinal.",
      "comoBancaPensa": "As alternativas revelam a convenção adotada no primeiro cálculo. A segunda medida separa a opção correta das que repetem 2."
    }
  },
  {
    "id": "PCPE-53269",
    "disciplina": "Estatística",
    "assunto": "Estatística descritiva",
    "subassunto": "Efeito de uma translação nos dados",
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
    "enunciado": "Uma amostra de 100 idades dos policiais recém-contratados gerou as seguintes medidas estatísticas\n\nmédia = 28 anos.\nmediana = 33 anos.\ndesvio padrão = 3 anos.\n\nDaqui a 10 anos, os novos valores dessas medidas serão, respectivamente, iguais a:",
    "alternativas": [
      "38, 43 e 3.",
      "36, 43 e 13.",
      "38, 43 e 13.",
      "38, 43 e 6.",
      "38, 43 e 9."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "Daqui a 10 anos",
    "cognitivo": {
      "motivo": "O item descreve uma operação uniforme nos dados originais, que permite calcular a tríade sem conhecer as cem idades.",
      "palavraCritica": "Daqui a 10 anos"
    },
    "comentario": {
      "resolucao": "A. Para as mesmas cem pessoas, cada idade ganha dez anos. A média passa de 28 a 38, e a mediana passa de 33 a 43, pois a ordem das idades se mantém. O desvio padrão continua em três anos, porque cada idade e a média aumentam exatamente na mesma quantidade.\n\nAlternativa por alternativa:\nA) Certa: Soma dez anos às duas medidas de posição e mantém a dispersão, que depende das distâncias de cada idade à média.\nB) Errada: A média deve aumentar em dez, não em oito. O desvio padrão também não recebe dez, pois a centralização cancela a adição.\nC) Errada: Média e mediana foram calculadas corretamente. Somar dez ao desvio padrão ignora que as distâncias entre as idades preservam o valor.\nD) Errada: As duas medidas de posição estão corretas, mas o desvio padrão só dobraria com uma multiplicação das distâncias por dois.\nE) Errada: As medidas de centro foram deslocadas corretamente. Triplicar a dispersão exigiria dilatação da escala, sem correspondência com envelhecer dez anos.\n\nAtenção: média 28, mediana 33 e desvio padrão 3 não podem ocorrer juntos em dados reais, pois média e mediana diferem no máximo um desvio padrão. A questão só testa o efeito de somar uma constante.",
      "fundamento": "Translação das medidas de posição e de dispersão\n\nPara yᵢ = xᵢ + 10, a média de y é x̄ + 10 e yᵢ − ȳ = xᵢ − x̄. Logo a soma de quadrados e o desvio padrão são invariantes. A mesma ordem deixa os valores centrais nas mesmas posições, acrescidos de dez.",
      "macete": "Imagine deslocar todas as marcas de uma régua pela mesma distância. A posição muda, e o espaço entre marcas se conserva.",
      "erroComum": "Aplicar o acréscimo igualmente a todas as estatísticas confunde a unidade de medida com o efeito da operação.",
      "comoBancaPensa": "O item descreve uma operação uniforme nos dados originais, que permite calcular a tríade sem conhecer as cem idades."
    }
  },
  {
    "id": "PCPE-53538",
    "disciplina": "Estatística",
    "assunto": "Estatística descritiva",
    "subassunto": "Posição e dispersão",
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
    "enunciado": "Em um curso de Estatística, um professor apresentou as seguintes afirmações sobre medidas estatísticas para discussão em sala de aula. Assinale a alternativa correta.\n\n\nI. O desvio padrão e a moda são medidas de posição.\nII. O desvio padrão e a média são medidas de dispersão.\nIII. O coeficiente de variação e o desvio padrão são medidas de dispersão.\nIV. A moda, a média e o desvio padrão são medidas de posição.",
    "alternativas": [
      "Apenas o item II está correto.",
      "Apenas o item I está correto.",
      "Apenas o item IV está correto.",
      "Apenas o item III está correto."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "medidas estatísticas para discussão",
    "cognitivo": {
      "motivo": "A única afirmação correta reúne dois indicadores construídos para descrever variabilidade, com escalas de interpretação diferentes.",
      "palavraCritica": "medidas estatísticas para discussão"
    },
    "comentario": {
      "resolucao": "D. Só III está certo. Média e moda indicam centro e frequência típica. Desvio padrão e coeficiente de variação descrevem variabilidade. O primeiro mede distâncias quadráticas em torno da média na unidade original. O segundo relaciona a dispersão ao nível médio nas variáveis em que essa razão faz sentido.\n\nAlternativa por alternativa:\nA) Errada: II está errado porque a média localiza o centro aritmético. A alternativa generaliza para a média a classificação que cabe ao desvio padrão.\nB) Errada: I está errado porque a moda é de posição, mas o desvio padrão mede a escala das distâncias em relação à média.\nC) Errada: IV agrupa corretamente média e moda, mas erra ao incluir o desvio padrão como medida que indica onde ficam os dados.\nD) Certa: III reúne duas medidas de dispersão. O desvio padrão expressa escala e o coeficiente de variação expressa dispersão relativa.",
      "fundamento": "NIST, Exploratory Data Analysis · Medidas de localização e escala\n\nNos dados 2, 2 e 5, a moda é 2 e a média é 3. O desvio padrão amostral vale √3, ao passo que o coeficiente de variação é √3/3 ≈ 57,7%. Os quatro resultados respondem a perguntas diferentes sobre a frequência típica, o centro, a dispersão absoluta e a dispersão relativa.",
      "macete": "Pergunte o que ocorre se forem adicionadas dez unidades a cada observação. Média e moda deslocam-se, o desvio padrão fica igual e o coeficiente pode mudar pelo denominador.",
      "erroComum": "Aceitar uma frase porque uma das medidas foi classificada corretamente deixa passar o erro cometido no outro termo da conjunção.",
      "comoBancaPensa": "A única afirmação correta reúne dois indicadores construídos para descrever variabilidade, com escalas de interpretação diferentes."
    }
  },
  {
    "id": "PCPE-53575",
    "disciplina": "Estatística",
    "assunto": "Estatística descritiva",
    "subassunto": "Curtose e comportamento das caudas",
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
    "enunciado": "Durante a elaboração de um relatório estatístico, um analista buscou caracterizar o formato da distribuição dos dados coletados, avaliando o grau de concentração das observações em torno da região central da distribuição e o comportamento de suas caudas.\n\nNesse contexto, a medida estatística mais adequada para essa finalidade é denominada",
    "alternativas": [
      "coeficiente de variação, pois expressa a dispersão relativa dos dados em relação à média.",
      "assimetria, pois quantifica a intensidade da concentração dos valores em torno da mediana.",
      "curtose, pois mede o grau de achatamento ou de concentração da distribuição em torno da região central, bem como o comportamento de suas caudas.",
      "amplitude interquartil, pois determina a distância entre os valores mínimo e máximo da distribuição.",
      "desvio padrão, pois descreve a direção da assimetria existente na distribuição."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "comportamento de suas caudas",
    "cognitivo": {
      "motivo": "A expressão sobre caudas é mais precisa do que a referência a achatamento. Ela separa a medida pedida de dispersão e assimetria.",
      "palavraCritica": "comportamento de suas caudas"
    },
    "comentario": {
      "resolucao": "C. A curtose é a medida pedida pela referência ao formato e às caudas da distribuição. Sua forma populacional usa o quarto momento central padronizado, que dá peso elevado a observações distantes da média. A descrição tradicional de achatamento aparece na alternativa, mas a curtose isolada não determina a forma do pico.\n\nAlternativa por alternativa:\nA) Errada: O coeficiente de variação mede a magnitude do desvio padrão em relação à média. Ele não descreve caudas pesadas ou observações extremas em particular.\nB) Errada: A assimetria responde ao desequilíbrio entre os lados da distribuição. Ela não quantifica a concentração em torno da mediana como diz a alternativa.\nC) Certa: A menção ao comportamento das caudas identifica a curtose. A leitura do achatamento como forma do pico, por si só, exige cautela.\nD) Errada: A distância entre mínimo e máximo é a amplitude total. A interquartil mede o intervalo entre o primeiro e o terceiro quartil.\nE) Errada: O desvio padrão é uma medida de escala com valor não negativo. A direção do desequilíbrio entre as caudas é tratada pela assimetria.",
      "fundamento": "NIST · Medidas de assimetria e curtose\n\nPara variância positiva e quarto momento finito, a curtose populacional é β₂ = E[(X − μ)⁴]/σ⁴. O excesso é β₂ − 3, pois a normal tem β₂ = 3. Uma distância padronizada de magnitude 3 contribui com 81 antes da média, enquanto uma distância de magnitude 1 contribui com 1.",
      "macete": "Associe a potência à pergunta. O quadrado mede escala, a terceira potência preserva o sinal e a quarta dá ênfase a valores extremos.",
      "erroComum": "Inferir todo o formato do histograma a partir de um único momento excede o que essa estatística informa.",
      "comoBancaPensa": "A expressão sobre caudas é mais precisa do que a referência a achatamento. Ela separa a medida pedida de dispersão e assimetria."
    }
  },
  {
    "id": "PCPE-57983",
    "disciplina": "Estatística",
    "assunto": "Amostragem",
    "subassunto": "Tamanho amostral em população finita",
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
    "enunciado": "No âmbito de uma investigação policial de natureza administrativa, a corregedoria de uma grande corporação decidiu realizar uma pesquisa interna de satisfação com seus 1.000 agentes. Para isso, foi estabelecido um erro amostral de 4%.\n\nAssinale a opção que apresenta o tamanho da amostra necessário para garantir que os resultados representem adequadamente a população investigada.",
    "alternativas": [
      "362.",
      "368.",
      "374.",
      "378.",
      "385."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "erro amostral de 4%",
    "cognitivo": {
      "motivo": "Os candidatos que chegam a 625 ainda precisam reduzir para população finita. O gabarito depende da aproximação implícita nas alternativas.",
      "palavraCritica": "erro amostral de 4%"
    },
    "comentario": {
      "resolucao": "E. A aproximação empregada nas alternativas começa com n₀ = 1/0,04² = 625. Corrigindo pelo total de mil agentes, n = 1000 × 625/(1000 + 625) = 384,615… . Como se pede o tamanho mínimo, arredonde para cima e obtenha 385 agentes.\n\nAlternativa por alternativa:\nA) Errada: Com 362 respostas, o erro aproximado pelo método da questão é √(1/362 − 1/1000) ≈ 4,20%, acima do limite.\nB) Errada: Para 368 agentes, √(1/368 − 1/1000) ≈ 4,14%. A amostra seria insuficiente pelo critério de 4%.\nC) Errada: Uma amostra de 374 gera erro aproximado de 4,09%, que ainda ultrapassa o erro tolerado.\nD) Errada: O erro calculado para 378 é aproximadamente 4,06%, acima da meta pela aproximação empregada.\nE) Certa: Arredondar 384,615… para 385 dá o menor inteiro que respeita 4% pela fórmula inferida do gabarito.",
      "fundamento": "Barbetta · Aproximação do tamanho da amostra com correção para população finita\n\nA fórmula simplifica-se para n = N/(1 + NE₀²). Com N = 1000 e E₀ = 0,04, o denominador é 2,6. O enunciado omite nível de confiança, variabilidade e desenho. Em um planejamento real, esses dados precisam ser definidos e uma amostra numerosa, sozinha, não garante representatividade.",
      "macete": "Converta a porcentagem para decimal antes de elevar ao quadrado. Reserve o arredondamento para o último passo.",
      "erroComum": "Aplicar apenas 1/E₀² omite a correção para uma população de tamanho conhecido. Usar 4 em vez de 0,04 muda a escala.",
      "comoBancaPensa": "Os candidatos que chegam a 625 ainda precisam reduzir para população finita. O gabarito depende da aproximação implícita nas alternativas."
    }
  },
  {
    "id": "PCPE-57998",
    "disciplina": "Estatística",
    "assunto": "Amostragem",
    "subassunto": "Amostragem estratificada proporcional",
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
    "enunciado": "Uma corregedoria pretende avaliar a percepção dos profissionais de segurança pública sobre a eficácia dos treinamentos de abordagem e uso progressivo da força realizados no estado. Para isso, seria necessário ouvir policiais de diferentes instituições, níveis hierárquicos e regiões de atuação.\n\nEntretanto, o número total de profissionais é muito elevado, e não há recursos suficientes para entrevistar todos. A fim de garantir que os principais grupos existentes na população sejam proporcionalmente representados na pesquisa, a equipe responsável deverá dividir os policiais em grupos — por exemplo, Polícia Militar, Polícia Civil, Polícia Penal e Polícia Técnico-Científica — e selecionar participantes de cada grupo.\n\nNessa situação, a técnica de amostragem mais adequada é a",
    "alternativas": [
      "amostragem aleatória simples.",
      "amostragem sistemática.",
      "amostragem estratificada.",
      "amostragem por conglomerados",
      "amostragem por julgamento."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "proporcionalmente representados",
    "cognitivo": {
      "motivo": "O detalhe decisivo é a presença de todos os estratos nas proporções planejadas. As instituições são um exemplo de divisão da população.",
      "palavraCritica": "proporcionalmente representados"
    },
    "comentario": {
      "resolucao": "C. A equipe quer representação proporcional de todos os grupos planejados e seleciona pessoas dentro de cada um. Isso descreve estratificação com alocação proporcional. Sorteando dentro de cada estrato, mantém-se a natureza probabilística. A definição das divisões deve refletir as características que a pesquisa pretende representar.\n\nAlternativa por alternativa:\nA) Errada: O sorteio simples usa uma lista geral sem reservar participação proporcional a cada instituição. Um grupo pequeno pode aparecer pouco por acaso.\nB) Errada: A seleção a intervalos regulares em uma lista não descreve a divisão planejada e a alocação entre os grupos do enunciado.\nC) Certa: A divisão em estratos, seguida de seleção dentro de todos eles conforme sua participação na população, atende ao objetivo apresentado.\nD) Errada: Na amostragem por conglomerados, unidades coletivas são sorteadas e a coleta se concentra nos conglomerados escolhidos. Aqui todos os grupos planejados contribuem.\nE) Errada: A escolha por julgamento depende de avaliação subjetiva do pesquisador. A proposta do enunciado é garantir quantitativos por estrato em um desenho probabilístico.",
      "fundamento": "IBGE · Amostragem estratificada com alocação proporcional\n\nSe o estrato h tem Nₕ pessoas em uma população de tamanho N, aloque nₕ ≈ n × Nₕ/N, ajustando o arredondamento para a soma final. Por exemplo, para n = 200 e um estrato com 30% da população, a alocação é de 60 participantes.",
      "macete": "Pergunte se serão escolhidos grupos inteiros ou pessoas de todos os grupos. A segunda leitura corresponde à estratificação.",
      "erroComum": "Achar que a palavra grupo basta para caracterizar conglomerados ignora qual unidade entra no primeiro estágio de seleção.",
      "comoBancaPensa": "O detalhe decisivo é a presença de todos os estratos nas proporções planejadas. As instituições são um exemplo de divisão da população."
    }
  },
  {
    "id": "PCPE-62798",
    "disciplina": "Estatística",
    "assunto": "Amostragem",
    "subassunto": "Amostragem por estratos",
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
    "enunciado": "O tipo de amostragem apresentada no texto acima é:",
    "alternativas": [
      "aleatória simples.",
      "estratificada.",
      "por conglomerados.",
      "sistemática.",
      "não probabilística."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "O tipo de amostragem apresentada",
    "cognitivo": {
      "motivo": "A expressão “cada grupo” resolve o contraste entre estratos e conglomerados. A semelhança interna reforça a primeira leitura.",
      "palavraCritica": "O tipo de amostragem apresentada"
    },
    "comentario": {
      "resolucao": "B. A população é dividida em grupos distintos e a seleção ocorre em cada um deles. A semelhança dentro de cada grupo favorece a precisão de estimativas quando o critério de divisão se relaciona à variável estudada. Essa estrutura de seleção separada caracteriza a amostragem estratificada.\n\nAlternativa por alternativa:\nA) Errada: Na amostragem simples, as pessoas são sorteadas a partir da lista geral. A divisão em grupos e a seleção separada não fazem parte do desenho básico.\nB) Certa: Cada grupo funciona como estrato. A contribuição de todos eles permite incorporar ao levantamento populações com características distintas.\nC) Errada: Em conglomerados, sorteiam-se unidades coletivas e concentra-se a observação nelas, possivelmente com subsorteio interno. Não é o desenho descrito.\nD) Errada: Na amostragem sistemática, após um ponto inicial costuma-se selecionar elementos a intervalos da lista. O enunciado descreve seleção por grupos.\nE) Errada: A divisão em grupos não elimina o sorteio. É possível sortear participantes de cada estrato com probabilidades de seleção conhecidas.",
      "fundamento": "Teoria de amostragem · Seleção independente por estrato\n\nEm um desenho simples, parta de estratos mutuamente exclusivos que cubram a população inteira e sorteie uma subamostra em cada um. A média da população pode ser estimada por Σ(Nₕ/N) × x̄ₕ. O desenho admite tamanhos por estrato proporcionais ou definidos por outro critério justificado.",
      "macete": "Imagine uma escola com vários anos. Sortear alunos em cada ano ilustra estratos. Sortear algumas turmas e observar apenas nelas ilustra conglomerados.",
      "erroComum": "Supor que a alocação precisa sempre ser proporcional confunde uma estratégia frequente com a definição do método.",
      "comoBancaPensa": "A expressão “cada grupo” resolve o contraste entre estratos e conglomerados. A semelhança interna reforça a primeira leitura."
    },
    "textoApoio": "“Essa amostragem é usada quando a população é dividida em grupos cujos elementos possuem características semelhantes entre si, enquanto os grupos apresentam características diferentes. Assim, é possível extrair elementos de cada grupo para formar uma amostra que represente a população”"
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE240);
