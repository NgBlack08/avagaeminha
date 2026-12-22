/* QuestLab v2 · PC-PE · Lote 214 · Estatística
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE214 = [
  {
    "id": "PCPE-8855",
    "disciplina": "Estatística",
    "assunto": "Amostragem",
    "subassunto": "Amostragem sistemática com início aleatório",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2024,
    "origem": "CEBRASPE 2024, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Ao realizar uma auditoria, um auditor dispõe de um cadastro de dez mil contratos, numerados de 1 a 10.000, contendo informações como objeto, valor, vigência, contratante, unidade da federação e data de assinatura. Para a seleção dos contratos a serem analisados, o auditor adota o seguinte procedimento: escolhe aleatoriamente um número entre 1 e 100; adiciona sucessivamente 100 unidades ao número escolhido, formando uma sequência de números inferiores a 10.000; e, finalmente, solicita à entidade auditada os contratos marcados no cadastro com os números presentes na sequência formada.\n\nO plano amostral descrito na situação hipotética precedente corresponde a uma amostra",
    "alternativas": [
      "aleatória simples.",
      "sistemática.",
      "estratificada.",
      "por conglomerado em um estágio.",
      "por conglomerado em dois estágios."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "adiciona sucessivamente 100",
    "cognitivo": {
      "motivo": "Aplicar amostragem sistemática com início aleatório para identificar a grandeza pedida.",
      "palavraCritica": "adiciona sucessivamente 100"
    },
    "comentario": {
      "resolucao": "B. Se o primeiro número sorteado for 37, o auditor solicitará os contratos 37, 137, 237 e assim por diante até 9.937. Um único sorteio determina toda a sequência porque a distância entre dois números consecutivos é fixa.\n\nAlternativa por alternativa:\nA) Errada: Na seleção aleatória simples, dois contratos consecutivos poderiam entrar juntos. O passo de 100 impede essa dupla.\nB) Certa: O início aleatório seguido de saltos de 100 caracteriza o procedimento sistemático.\nC) Errada: O auditor não separou os contratos por estado, valor ou outra categoria para sortear em cada estrato.\nD) Errada: Não há grupos de contratos previamente definidos e sorteados para exame integral.\nE) Errada: Não ocorre novo sorteio de contratos dentro de grupos selecionados.",
      "fundamento": "Seleção sistemática por progressão aritmética\n\nOs índices têm a forma r + 100k, com r sorteado de 1 a 100 e k inteiro a partir de zero. Pelo limite estrito do enunciado, o contrato 10.000 fica excluído até se r = 100. A diferença entre índices consecutivos é k. Por exemplo, 137 − 37 = 100 e 237 − 137 = 100.",
      "macete": "Localize o que se sorteia e o que se repete. Aqui se sorteia o início e se repete o salto.",
      "erroComum": "Classificar a amostra como aleatória simples só porque existe um sorteio.",
      "comoBancaPensa": "A escolha inicial determina as demais posições. A restrição no último índice afeta a cobertura do cadastro, mas preserva a regra sistemática."
    }
  },
  {
    "id": "PCPE-62662",
    "disciplina": "Estatística",
    "assunto": "Amostragem",
    "subassunto": "Intervalo de seleção",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "CEBRASPE 2026, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Certo pesquisador deseja avaliar o comportamento dos motoristas em um estacionamento. Ele decide entrevistar o motorista de cada décimo carro que entra no local, até obter uma amostra de 50 motoristas.\n\nNa situação hipotética precedente, o pesquisador utilizou a técnica de amostragem",
    "alternativas": [
      "por conveniência.",
      "por conglomerados.",
      "sistemática.",
      "estratificada.",
      "aleatória simples."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "cada décimo carro",
    "cognitivo": {
      "motivo": "Aplicar intervalo de seleção para identificar a grandeza pedida.",
      "palavraCritica": "cada décimo carro"
    },
    "comentario": {
      "resolucao": "C. Numere os veículos pela ordem de entrada. São escolhidas as posições 10, 20, 30 e assim por diante até 500. O intervalo constante de dez posições caracteriza a seleção sistemática.\n\nAlternativa por alternativa:\nA) Errada: A conveniência priorizaria os motoristas mais acessíveis.\nB) Errada: Não há sorteio de grupos de motoristas para entrevistar seus integrantes.\nC) Certa: A regra fixa um intervalo de dez carros entre entrevistas.\nD) Errada: Nenhuma categoria de motoristas recebe uma parcela própria da amostra.\nE) Errada: Na seleção aleatória simples, qualquer conjunto de 50 motoristas teria a mesma chance de escolha. Aqui a ordem determina os selecionados.",
      "fundamento": "Amostragem sistemática por passo fixo\n\nNa amostragem sistemática, as posições seguem r, r + k, r + 2k e assim por diante. Aqui r = k = 10. O início aleatório usual na versão probabilística não foi informado. O veículo de ordem 10j é selecionado para j de 1 a 50, pois 500/10 = 50.",
      "macete": "Procure uma sequência de posições com diferença constante.",
      "erroComum": "Tomar o tamanho fixo de 50 entrevistas como evidência de sorteio simples.",
      "comoBancaPensa": "A quantidade de entrevistas define quando parar. O critério de seleção é a posição do carro."
    }
  },
  {
    "id": "PCPE-62628",
    "disciplina": "Estatística",
    "assunto": "Amostragem",
    "subassunto": "Conglomerados em um estágio",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2022,
    "origem": "CEBRASPE 2022, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Determinado presídio, que possui 500 celas, será objeto de um levantamento para se estimar a proporção p de detentos que são portadores de certa doença. O levantamento seguirá o seguinte plano amostral:\n\n(a) 10 celas serão sorteadas por amostragem aleatória simples;\n\n(b) todos os detentos encontrados nessas 10 celas sorteadas serão testados clinicamente para a contagem do número de portadores da doença em questão nesse levantamento.\n\nConsiderando-se a situação hipotética apresentada, é correto afirmar que o plano amostral em tela para a estimação da proporção p representa uma",
    "alternativas": [
      "amostragem por conglomerados.",
      "amostragem sistemática.",
      "amostragem estratificada com alocação proporcional.",
      "amostragem aleatória simples.",
      "amostragem estratificada com alocação ótima de Pearson."
    ],
    "gabarito": "A",
    "pegadinha": "troca-numerica",
    "palavraChave": "todos os detentos",
    "cognitivo": {
      "motivo": "Aplicar conglomerados em um estágio para identificar a grandeza pedida.",
      "palavraCritica": "todos os detentos"
    },
    "comentario": {
      "resolucao": "A. A unidade sorteada é a cela. A unidade observada é o detento. Como todos os detentos das celas selecionadas participam, temos amostragem por conglomerados em um estágio.\n\nAlternativa por alternativa:\nA) Certa: As celas são grupos naturais sorteados por inteiro.\nB) Errada: A seleção das celas ocorre por sorteio, sem intervalo fixo.\nC) Errada: Uma alocação proporcional por cela exigiria distribuir a amostra pelos estratos de acordo com seus tamanhos.\nD) Errada: O sorteio simples descreve a escolha das celas. Os detentos da mesma cela entram juntos, o que impede uma amostra simples de indivíduos.\nE) Errada: O plano não distribui uma quantidade ótima de observações entre estratos.",
      "fundamento": "Sorteio de unidades coletivas\n\nDe 500 grupos, dez são sorteados. Cada cela tem chance de inclusão de 10/500 = 2%. Dentro de uma cela selecionada, todos os presentes participam sem novo sorteio. No desenho de um estágio, observar todos os membros de cada grupo sorteado faz coincidir a inclusão do indivíduo com a inclusão de seu grupo.",
      "macete": "Pergunte se o grupo sorteado entra inteiro.",
      "erroComum": "Classificar o plano completo pelo nome do sorteio da primeira etapa.",
      "comoBancaPensa": "A pesquisa estima uma proporção entre pessoas. O agrupamento das pessoas por cela é decisivo para classificar o plano."
    }
  },
  {
    "id": "PCPE-62626",
    "disciplina": "Estatística",
    "assunto": "Amostragem",
    "subassunto": "Alocação proporcional",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "CEBRASPE 2026, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Em uma cidade com 20.000 habitantes, a população se divide em 6.000 jovens, 10.000 adultos e 4.000 idosos. Certo pesquisador deseja selecionar uma amostra de 400 pessoas por amostragem estratificada proporcional.\n\nCom relação à situação hipotética precedente, assinale a opção que corresponde à quantidade de pessoas que devem ser selecionadas em cada estrato.",
    "alternativas": [
      "100 jovens, 200 adultos, 100 idosos.",
      "200 jovens, 120 adultos, 80 idosos.",
      "150 jovens, 150 adultos, 100 idosos.",
      "80 jovens, 240 adultos, 80 idosos.",
      "120 jovens, 200 adultos, 80 idosos."
    ],
    "gabarito": "E",
    "pegadinha": "troca-numerica",
    "palavraChave": "estratificada proporcional",
    "cognitivo": {
      "motivo": "Aplicar alocação proporcional para identificar a grandeza pedida.",
      "palavraCritica": "estratificada proporcional"
    },
    "comentario": {
      "resolucao": "E. A fração amostral é 400 ÷ 20.000 = 0,02. Escolha 2% de cada grupo. Isso dá 120 dos 6.000 jovens, 200 dos 10.000 adultos e 80 dos 4.000 idosos.\n\nAlternativa por alternativa:\nA) Errada: A proposta retira 20 vagas dos jovens e as transfere aos idosos.\nB) Errada: A distribuição troca as quantidades dos jovens e dos adultos.\nC) Errada: Os 150 adultos representam 37,5% da amostra, embora sejam metade da população.\nD) Errada: Os 240 adultos ocupam 60% das vagas, dez pontos percentuais acima da participação real.\nE) Certa: As quantidades 120, 200 e 80 somam 400 e preservam as proporções de 30%, 50% e 20%.",
      "fundamento": "Amostragem estratificada proporcional\n\nPara cada estrato de tamanho Nₕ em uma população N, reserve nₕ = n × Nₕ/N vagas. Aqui a razão nₕ/Nₕ vale 1/50 nos três estratos. A conferência 120 + 200 + 80 = 400 garante o tamanho total, e as três razões de inclusão devem coincidir.",
      "macete": "Comece pelos adultos. Metade da população exige metade das vagas.",
      "erroComum": "Conferir apenas se a soma das vagas resulta em 400.",
      "comoBancaPensa": "Todos os conjuntos propostos somam 400. O que distingue a resposta é manter o peso de cada faixa etária."
    }
  },
  {
    "id": "PCPE-62625",
    "disciplina": "Estatística",
    "assunto": "Amostragem",
    "subassunto": "Amostra aleatória simples sem reposição",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2016,
    "origem": "CEBRASPE 2016, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Para realizar um estudo a respeito da qualidade dos serviços oferecidos nas salas de UTI de hospitais particulares, uma empresa de fiscalização pretende coletar uma amostra mediante entrevistas a clientes de determinado hospital. A fim de obter uma amostra com base nas entrevistas de 10% dos 1000 clientes do hospital, a equipe de fiscalização decidiu realizar um sorteio para definir quais clientes participarão da entrevista.\n\nConsiderando a técnica utilizada pelo fiscal, assinale a opção que apresenta corretamente o tipo de amostra definida nessa situação hipotética.",
    "alternativas": [
      "amostra não probabilística.",
      "amostra de conveniência.",
      "amostra aleatória simples.",
      "amostra semiprobabilística.",
      "amostra aleatória estratificada"
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "realizar um sorteio",
    "cognitivo": {
      "motivo": "Aplicar amostra aleatória simples sem reposição para identificar a grandeza pedida.",
      "palavraCritica": "realizar um sorteio"
    },
    "comentario": {
      "resolucao": "C. Dez por cento de 1.000 clientes correspondem a 100 entrevistas. O sorteio ocorre diretamente entre os clientes de um único cadastro. Na interpretação usual de sorteio uniforme sem reposição, qualquer conjunto de 100 clientes tem a mesma chance de seleção.\n\nAlternativa por alternativa:\nA) Errada: O sorteio uniforme é um mecanismo probabilístico.\nB) Errada: A conveniência favoreceria os clientes mais acessíveis à equipe.\nC) Certa: O sorteio direto de 100 nomes no cadastro completo corresponde à amostragem aleatória simples.\nD) Errada: O enunciado não combina o sorteio com uma etapa de escolha intencional de clientes.\nE) Errada: A seleção estratificada exigiria dividir os clientes em grupos e sortear dentro deles.",
      "fundamento": "Equiprobabilidade das amostras de tamanho fixo\n\nEm um sorteio uniforme de n pessoas distintas entre N, cada pessoa tem probabilidade n/N de inclusão. Aqui, 100/1.000 = 0,10. Sem reposição, cada subconjunto de 100 clientes tem chance 1/C(1.000,100) se o sorteio for simples.",
      "macete": "Separe duas perguntas. Quantos serão entrevistados? Como serão escolhidos?",
      "erroComum": "Confundir a fração de 10% com uma cota para cada grupo.",
      "comoBancaPensa": "A conclusão se refere aos clientes do hospital escolhido. O texto não descreve sorteio de hospitais."
    }
  },
  {
    "id": "PCPE-53592",
    "disciplina": "Estatística",
    "assunto": "Medidas de dispersão",
    "subassunto": "Dispersão absoluta e relativa",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "CEBRASPE 2026, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "No âmbito de uma análise exploratória de dados realizada durante uma auditoria, foi elaborado o seguinte trecho de relatório técnico referente à variável despesa mensal por domicílio (em R$), obtida a partir de registros administrativos.\n     “A despesa média observada foi de R$ 2.150, com mediana de R$ 2.000 e moda de R$ 1.800. O valor mínimo registrado foi de R$ 950, enquanto o máximo atingiu R$ 4.600. O primeiro quartil foi de R$ 1.600 e o terceiro, de R$ 2.700, indicando uma dispersão considerável dos dados. O percentil 90 situou-se em R$ 3.800. O desvio padrão amostral foi de R$ 620, com coeficiente de variação de aproximadamente 28,8%. Observou-se assimetria positiva, com coeficiente de assimetria igual a 0,9, e curtose igual a 3,4.”\n    Com base nas informações apresentadas nesse trecho desse relatório hipotético, a quantidade de medidas de dispersão explicitamente mencionadas é igual a",
    "alternativas": [
      "1.",
      "2.",
      "3.",
      "4.",
      "5."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "explicitamente mencionadas",
    "cognitivo": {
      "motivo": "Aplicar dispersão absoluta e relativa para identificar a grandeza pedida.",
      "palavraCritica": "explicitamente mencionadas"
    },
    "comentario": {
      "resolucao": "B. O desvio padrão de R$ 620 mede a dispersão na unidade da despesa. O coeficiente de variação de 28,8% expressa a dispersão em relação à média. O relatório fornece dados para calcular outras medidas, mas a pergunta pede apenas as que aparecem expressamente.\n\nAlternativa por alternativa:\nA) Errada: Contar apenas o desvio padrão excluiria a medida relativa de dispersão.\nB) Certa: São duas medidas expressas, o desvio padrão e o coeficiente de variação.\nC) Errada: A amplitude de R$ 3.650 pode ser calculada pelos extremos, mas o relatório não a apresenta.\nD) Errada: A amplitude interquartil de R$ 1.100 também exige uma subtração. Incluir as duas amplitudes elevaria indevidamente a conta a quatro.\nE) Errada: Somar os dois quartis e o percentil 90 às duas medidas de dispersão misturaria medidas de posição com as de variabilidade.",
      "fundamento": "Coeficiente de variação de Pearson\n\nO coeficiente de variação é 100 × 620/2.150 ≈ 28,8%. Já a amplitude total é 4.600 − 950 e a interquartil é 2.700 − 1.600. Essas diferenças são resultados derivados. Para média positiva, CV = 100s/média. Um valor de 28,8% indica que o desvio padrão mede aproximadamente 0,288 vez a média.",
      "macete": "Sublinhe as medidas pelo nome antes de fazer qualquer cálculo.",
      "erroComum": "Contar os extremos ou quartis como se a diferença entre eles já estivesse no texto.",
      "comoBancaPensa": "Média, mediana e moda descrevem o centro. Assimetria e curtose descrevem a forma da distribuição. A palavra explicitamente limita a contagem."
    }
  },
  {
    "id": "PCPE-39630",
    "disciplina": "Estatística",
    "assunto": "Análise exploratória de dados",
    "subassunto": "Diagrama de dispersão",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2025,
    "origem": "CEBRASPE 2025, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Caso se pretendesse representar, em um relatório técnico, a relação entre duas variáveis quantitativas de determinado estado — o volume de arrecadação tributária e o número de fiscalizações realizadas —, seria mais adequado o uso de um gráfico de",
    "alternativas": [
      "Gantt, que ilustraria as etapas e a duração de um processo de fiscalização.",
      "pizza, que mostraria a proporção de arrecadação por tipo de tributo (ICMS, IPVA, entre outros impostos) em determinado ano.",
      "linhas, que demonstraria a evolução da arrecadação de determinado tributo ao longo de cinco anos.",
      "dispersão, que exibiria a correlação entre o volume de arrecadação tributária e o número de fiscalizações realizadas.",
      "barras, que compararia o volume de arrecadação tributária entre diferentes regiões do estado."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "duas variáveis quantitativas",
    "cognitivo": {
      "motivo": "Aplicar diagrama de dispersão para identificar a grandeza pedida.",
      "palavraCritica": "duas variáveis quantitativas"
    },
    "comentario": {
      "resolucao": "D. Imagine uma observação por mês. Para cada mês, marque um ponto com o número de fiscalizações no eixo horizontal e a arrecadação no vertical. A nuvem de pontos permite observar se valores maiores de uma variável costumam acompanhar valores maiores ou menores da outra.\n\nAlternativa por alternativa:\nA) Errada: O gráfico de Gantt organiza atividades por início e duração.\nB) Errada: O gráfico de setores mostra a contribuição de cada tributo para o total arrecadado.\nC) Errada: A linha proposta acompanha uma variável ao longo do tempo e omite o número de fiscalizações.\nD) Certa: O diagrama de dispersão preserva os pares de valores e permite avaliar visualmente a associação.\nE) Errada: As barras propostas comparam regiões quanto à arrecadação, sem representar a segunda variável quantitativa.",
      "fundamento": "Representação cartesiana de pares observados\n\nCada observação gera um par (x, y). A disposição dos pontos permite examinar direção, forma, intensidade aparente da associação e valores atípicos. Por exemplo, dois meses com 10 fiscalizações e arrecadações de 20 e 30 mil geram (10,20) e (10,30), na mesma vertical.",
      "macete": "Pergunte se cada ponto precisa de dois números medidos na mesma unidade de observação.",
      "erroComum": "Escolher linhas só porque os registros podem ser mensais.",
      "comoBancaPensa": "O objetivo é relacionar fiscalização e arrecadação. Uma tendência visual, por si só, não demonstra causalidade."
    }
  },
  {
    "id": "PCPE-37313",
    "disciplina": "Estatística",
    "assunto": "Amostragem",
    "subassunto": "Sorteio uniforme sem reposição",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2020,
    "origem": "CEBRASPE 2020, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Muitos sorteios virtuais são realizados em uma plataforma que gera números de maneira aleatória, sendo cada número sorteado apenas uma vez com a mesma probabilidade. Essa técnica é denominada amostragem",
    "alternativas": [
      "estratificada.",
      "aleatória simples com repetição.",
      "sistemática.",
      "aleatória simples sem repetição.",
      "por conglomerados."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "apenas uma vez",
    "cognitivo": {
      "motivo": "Aplicar sorteio uniforme sem reposição para identificar a grandeza pedida.",
      "palavraCritica": "apenas uma vez"
    },
    "comentario": {
      "resolucao": "D. No primeiro sorteio, todos os números têm a mesma chance. O número escolhido sai do conjunto e os restantes voltam a concorrer em igualdade de condições. Essa retirada impede repetições.\n\nAlternativa por alternativa:\nA) Errada: A estratificação exigiria dividir os números em grupos e sortear dentro de cada grupo.\nB) Errada: Com repetição, o número já sorteado continuaria elegível.\nC) Errada: Na seleção sistemática, um intervalo fixo determinaria as escolhas após o início.\nD) Certa: A seleção uniforme entre os números restantes caracteriza a amostragem aleatória simples sem repetição.\nE) Errada: A seleção por conglomerados começaria pelo sorteio de grupos de números.",
      "fundamento": "Probabilidade condicional sem reposição\n\nCom N números, cada um tem chance 1/N na primeira retirada. Na segunda, cada um dos N − 1 restantes tem chance condicional 1/(N − 1), enquanto o primeiro sorteado tem chance zero. Por exemplo, com dez números, a probabilidade de um número ainda disponível passa de 1/10 para 1/9 depois da primeira retirada.",
      "macete": "Depois da primeira retirada, pergunte se o mesmo número pode voltar.",
      "erroComum": "Associar chances iguais à reposição obrigatória.",
      "comoBancaPensa": "A igualdade de chances vale entre os participantes elegíveis em cada etapa. A lista de elegíveis diminui após cada sorteio."
    }
  },
  {
    "id": "PCPE-37311",
    "disciplina": "Estatística",
    "assunto": "Medidas de dispersão",
    "subassunto": "Amplitude interquartílica",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2025,
    "origem": "CEBRASPE 2025, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Um auditor fiscal está analisando os valores de notas fiscais emitidas por um grupo de empresas durante determinado período. Ao organizar os valores em ordem crescente e calcular os quartis, ele observa que o primeiro quartil (Q1) é igual a R$ 1.000 e o terceiro quartil (Q3) é igual a R$ 9.000.\n\nCom base nessa situação, é correto afirmar que a diferença entre esses dois valores, Q3 − Q1, chamada de amplitude interquartílica, representa uma medida de",
    "alternativas": [
      "dispersão.",
      "curtose.",
      "posição.",
      "assimetria (positiva).",
      "assimetria (negativa)."
    ],
    "gabarito": "A",
    "pegadinha": "troca-numerica",
    "palavraChave": "Q3 − Q1",
    "cognitivo": {
      "motivo": "Aplicar amplitude interquartílica para identificar a grandeza pedida.",
      "palavraCritica": "Q3 − Q1"
    },
    "comentario": {
      "resolucao": "A. Subtraia R$ 1.000 de R$ 9.000. Os R$ 8.000 obtidos medem a largura do intervalo entre o primeiro e o terceiro quartis. Essa largura descreve a variabilidade da região central dos dados.\n\nAlternativa por alternativa:\nA) Certa: A distância entre os quartis mede dispersão e conserva a unidade monetária.\nB) Errada: A curtose caracteriza aspectos da forma da distribuição ligados ao peso das caudas.\nC) Errada: Q1 e Q3 são medidas de posição individualmente. Sua diferença mede distância.\nD) Errada: A largura do intervalo não identifica uma cauda mais longa à direita.\nE) Errada: Também não se pode concluir que a cauda esquerda seja mais longa.",
      "fundamento": "Distância entre os quartis extremos\n\nA amplitude interquartílica é P75 − P25. Se todas as notas aumentarem R$ 100, ambos os quartis subirão R$ 100 e a diferença permanecerá R$ 8.000. No caso apresentado, Q₃ − Q₁ = 9.000 − 1.000 = 8.000 reais. O resultado mantém a unidade monetária.",
      "macete": "Pense na largura da caixa de um diagrama de caixa horizontal.",
      "erroComum": "Classificar a diferença como medida de posição porque ela usa dois quartis.",
      "comoBancaPensa": "O nome dos componentes pode induzir ao erro. A operação de subtração informa quanto os dois marcos estão separados."
    }
  },
  {
    "id": "PCPE-37310",
    "disciplina": "Estatística",
    "assunto": "Medidas de posição",
    "subassunto": "Média ponderada pelas frequências, mediana e moda",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2024,
    "origem": "CEBRASPE 2024, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Com base no texto CG1A8, é correto afirmar, quanto às medidas de posição obtidas a partir do conjunto de dados decorrente da referida avaliação, que",
    "alternativas": [
      "a moda é inferior à média e à mediana.",
      "a moda é superior à média e à mediana.",
      "a moda é igual à mediana e superior à média.",
      "a mediana é inferior à média e igual à moda.",
      "a mediana é inferior à média e à moda."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "medidas de posição",
    "cognitivo": {
      "motivo": "Aplicar média ponderada pelas frequências, mediana e moda para identificar a grandeza pedida.",
      "palavraCritica": "medidas de posição"
    },
    "comentario": {
      "resolucao": "C. Em ordem crescente, as posições 1 e 2 contêm a nota 4, as posições 3 a 9 contêm a nota 6 e a última contém 9. A moda é 6, com sete ocorrências. A mediana também é 6, pois as posições 5 e 6 têm esse valor. A soma das notas é 59 e a média é 5,9.\n\nAlternativa por alternativa:\nA) Errada: A moda supera a média e coincide com a mediana.\nB) Errada: A moda supera apenas a média, pois empata com a mediana.\nC) Certa: Moda e mediana valem 6, ambas acima de 5,9.\nD) Errada: A igualdade entre mediana e moda procede, mas a mediana supera a média.\nE) Errada: A mediana empata com a moda e fica acima da média.",
      "fundamento": "Medidas de posição em tabela de frequências\n\nA média é (2 × 4 + 7 × 6 + 1 × 9) ÷ 10 = 5,9. Para dez notas ordenadas, a mediana é a média do quinto e do sexto valores. A moda é a nota mais frequente. Cada valor contribui para a soma tantas vezes quanto sua frequência. A nota 6 responde por 42 dos 59 pontos.",
      "macete": "Use 6 como referência. Os dois 4 retiram quatro pontos e o 9 devolve três, deixando a média um décimo abaixo de 6.",
      "erroComum": "Calcular a média dos três valores distintos sem considerar as frequências.",
      "comoBancaPensa": "Cada candidato tem o mesmo peso. As sete ocorrências de 6 determinam a moda e ocupam as duas posições centrais."
    },
    "textoApoio": "Texto CG1A8 \n\n Em concorrência a uma vaga de emprego, foi realizada uma avaliação com dez candidatos, cujas notas variaram entre 0 e 10, tendo dois ficado com nota 4, sete obtido nota 6 e um conquistado nota 9."
  },
  {
    "id": "PCPE-2824",
    "disciplina": "Estatística",
    "assunto": "Medidas de posição",
    "subassunto": "Mediana com frequências absolutas",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2024,
    "origem": "CEBRASPE 2024, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Na situação descrita no texto Texto 2A4-I, a mediana do comprimento corresponde ao comprimento de uma munição do tipo:",
    "alternativas": [
      "Super Comp.",
      "S&W.",
      "Revolver Short.",
      "Revolver Long.",
      "Winchester."
    ],
    "gabarito": "A",
    "pegadinha": "troca-numerica",
    "palavraChave": "mediana do comprimento",
    "cognitivo": {
      "motivo": "Aplicar mediana com frequências absolutas para identificar a grandeza pedida.",
      "palavraCritica": "mediana do comprimento"
    },
    "comentario": {
      "resolucao": "A. Há 50 observações. Em ordem crescente, as oito primeiras medem 27,9 mm e as doze seguintes medem 30,5 mm. Já contamos 20. As próximas 14 medem 32,5 mm e ocupam as posições 21 a 34. Logo, as duas posições centrais, 25 e 26, pertencem ao tipo Super Comp.\n\nAlternativa por alternativa:\nA) Certa: As duas medidas centrais são 32,5 mm, comprimento do tipo Super Comp.\nB) Errada: S&W ocupa as posições 9 a 20, antes do centro.\nC) Errada: Revolver Short ocupa as primeiras oito posições.\nD) Errada: Revolver Long ocupa as posições 35 a 44.\nE) Errada: Winchester ocupa as posições 45 a 50.",
      "fundamento": "Posição central por frequência acumulada\n\nPara 50 valores ordenados, a mediana é a média entre o 25º e o 26º. Aqui, (32,5 + 32,5)/2 = 32,5 mm. O primeiro total acumulado que alcança 25 e 26 é 34. As duas posições pertencem à mesma classe de valor 32,5.",
      "macete": "Some as frequências em ordem de comprimento até cobrir as duas posições centrais.",
      "erroComum": "Ordenar somente os cinco comprimentos e ignorar a quantidade de cada tipo.",
      "comoBancaPensa": "Neste exemplo, o valor central dos cinco tipos coincide com a resposta. A justificativa depende das frequências das 50 observações."
    },
    "textoApoio": "Texto 2A4-I\n\nEm uma caixa de munições de calibre 38, há 5 tipos de cartuchos com comprimentos distintos. Certo policial contabilizou: 14 munições do tipo Super Comp, de comprimento igual a 32,5 mm; 12 munições do tipo S&W, de comprimento igual a 30,5 mm; 8 munições do tipo Revolver Short, de comprimento igual a 27,9 mm; 10 munições do tipo Revolver Long, de comprimento igual a 35,6 mm; e 6 munições do tipo Winchester, de comprimento igual a 40,4 mm."
  },
  {
    "id": "PCPE-2822",
    "disciplina": "Estatística",
    "assunto": "Análise exploratória de dados",
    "subassunto": "Classificação de variáveis",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2024,
    "origem": "CEBRASPE 2024, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Considerando um formulário com as variáveis nome, altura, idade, CPF e peso, julgue os itens a seguir.\n\nI – Nesse formulário, há quatro variáveis quantitativas e uma variável qualitativa.\nII – A altura e o peso são exemplos de variáveis quantitativas contínuas.\nIII – Idade é um exemplo de variável qualitativa ordinal.\n\nAssinale a opção correta.",
    "alternativas": [
      "Nenhum item está certo.",
      "Apenas o item II está certo.",
      "Apenas o item III está certo.",
      "Apenas os itens I e II estão certos.",
      "Apenas os itens I e III estão certos."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "nome, altura, idade, CPF e peso",
    "cognitivo": {
      "motivo": "Aplicar classificação de variáveis para identificar a grandeza pedida.",
      "palavraCritica": "nome, altura, idade, CPF e peso"
    },
    "comentario": {
      "resolucao": "B. O item I é falso. Nome e CPF identificam pessoas, portanto há duas variáveis qualitativas nominais. O item II é verdadeiro porque altura e peso admitem medidas fracionárias. O item III é falso porque a idade expressa uma quantidade de tempo.\n\nAlternativa por alternativa:\nA) Errada: O item II descreve corretamente as duas medidas contínuas.\nB) Certa: Somente II é verdadeiro. Altura e peso admitem valores intermediários.\nC) Errada: III confunde idade numérica com uma classificação por faixas etárias.\nD) Errada: I erra a contagem. Há três variáveis quantitativas e duas qualitativas.\nE) Errada: I e III são falsos e essa opção exclui a única afirmação verdadeira.",
      "fundamento": "Escalas de mensuração e natureza dos dados\n\nUma variável nominal identifica categorias sem ordem natural. Uma medida quantitativa tem magnitude. A idade registrada em anos completos assume valores discretos, mas continua quantitativa. Somar dois números de CPF não produz medida interpretável. Já 1,70 m e 1,80 m têm altura média de 1,75 m.",
      "macete": "Pergunte se a diferença entre dois valores tem significado. A diferença entre duas idades mede tempo. A diferença entre dois CPFs não mede uma característica.",
      "erroComum": "Tratar todo campo escrito com algarismos como quantidade.",
      "comoBancaPensa": "O significado do dado define sua classificação. Arredondar uma medida de altura também não muda a natureza contínua da grandeza."
    }
  },
  {
    "id": "PCPE-10913",
    "disciplina": "Estatística",
    "assunto": "Medidas de posição",
    "subassunto": "Média aritmética simples",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2024,
    "origem": "CEBRASPE 2024, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Com relação a estatística descritiva, a média aritmética é\n\nI – uma medida de tendência central que não é afetada por valores discrepantes nos dados, fato que a torna inutilizável em distribuições simétricas.\nII – a única medida de tendência central que sempre produz resultados inteiros, mesmo quando aplicada a variáveis discretas.\nIII – calculada como sendo a soma de todos os valores integrantes de um conjunto de dados, dividida pela quantidade de elementos desse conjunto.\n\nAssinale a opção correta.",
    "alternativas": [
      "Nenhum item está certo.",
      "Apenas o item I está certo.",
      "Apenas o item II está certo.",
      "Apenas o item III está certo.",
      "Todos os itens estão certos."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "média aritmética",
    "cognitivo": {
      "motivo": "Aplicar média aritmética simples para identificar a grandeza pedida.",
      "palavraCritica": "média aritmética"
    },
    "comentario": {
      "resolucao": "D. O item I é falso. Trocar 3 por 30 no conjunto 1, 2, 3 eleva a média de 2 para 11. O item II também é falso, pois 1 e 2 têm média 1,5. O item III descreve a soma das observações dividida pelo total de observações.\n\nAlternativa por alternativa:\nA) Errada: III reproduz a definição da média simples.\nB) Errada: I ignora a influência dos extremos e ainda descarta indevidamente o uso em distribuições simétricas.\nC) Errada: II falha mesmo com dois números inteiros consecutivos.\nD) Certa: Somente III está correto. Cada observação entra uma vez na soma e na contagem.\nE) Errada: Os contraexemplos dos itens I e II afastam essa opção.",
      "fundamento": "Sensibilidade da média à substituição de um dado\n\nPara n observações, a média é a soma dividida por n. Se um único valor aumenta em Δ, a média aumenta em Δ/n. No exemplo, 27 ÷ 3 = 9. Substituir 3 por 30 altera a soma em 27 sem mudar o tamanho do conjunto. Logo o novo centro passa de 2 para 11.",
      "macete": "Teste a palavra sempre com os números 1 e 2.",
      "erroComum": "Exigir que a média pertença ao conjunto de valores observados.",
      "comoBancaPensa": "Uma variável de contagem pode ter média fracionária. A média reparte o total igualmente entre as observações."
    }
  },
  {
    "id": "PCPE-10912",
    "disciplina": "Estatística",
    "assunto": "Medidas de posição",
    "subassunto": "Mediana e resistência a extremos",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2024,
    "origem": "CEBRASPE 2024, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Definida no âmbito da estatística descritiva, a mediana é",
    "alternativas": [
      "o valor médio de um conjunto de dados, independentemente do número de elementos, sendo afetada por valores discrepantes.",
      "determinada, em um conjunto de dados com número ímpar de elementos, pela soma de todos os valores seguida da divisão pelo número total de elementos do conjunto.",
      "o valor que ocupa a posição central de um conjunto de dados ordenados com número ímpar de elementos, não sendo influenciada por valores discrepantes.",
      "a medida de tendência central mais apropriada para variáveis categóricas, sendo calculada pela soma dos valores extremos do conjunto de dados.",
      "calculada fazendo-se a média dos dois valores centrais em um conjunto de dados, não podendo ser utilizada para distribuições assimétricas."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "mediana",
    "cognitivo": {
      "motivo": "Aplicar mediana e resistência a extremos para identificar a grandeza pedida.",
      "palavraCritica": "mediana"
    },
    "comentario": {
      "resolucao": "C. Ordene cinco valores, por exemplo 1, 3, 5, 7 e 9. A mediana é o terceiro valor, 5. Se o último passar de 9 para 900, a posição central continua ocupada por 5. É nesse sentido que o gabarito trata a resistência da mediana a extremos.\n\nAlternativa por alternativa:\nA) Errada: A descrição de sensibilidade à magnitude dos extremos é típica da média aritmética.\nB) Errada: Somar todos os dados e dividir pelo tamanho do conjunto calcula a média.\nC) Certa: Para uma quantidade ímpar de observações ordenadas, a mediana ocupa a posição central. Alterar um extremo sem mudar essa posição preserva a mediana.\nD) Errada: Categorias nominais não têm ordem natural. Somar extremos tampouco define a mediana.\nE) Errada: A média dos dois valores centrais vale para quantidade par de dados numéricos. A assimetria não impede o uso da mediana.",
      "fundamento": "Estatística de ordem central\n\nPara n ímpar, a posição central é (n + 1)/2. Para n par, tomam-se os valores nas posições n/2 e n/2 + 1 e calcula-se sua média aritmética. Para cinco elementos, a posição (5 + 1)/2 = 3 permanece a mesma. Alterar o máximo de 9 para 900 não desloca o terceiro elemento.",
      "macete": "Ordene antes de contar as posições.",
      "erroComum": "Interpretar resistência como imunidade a qualquer alteração dos dados.",
      "comoBancaPensa": "Se o 1 do exemplo for substituído por 900, a nova ordem será 3, 5, 7, 9, 900 e a mediana passará a 7. O efeito depende da ordenação."
    }
  },
  {
    "id": "PCPE-10909",
    "disciplina": "Estatística",
    "assunto": "Medidas de dispersão",
    "subassunto": "Localização e variabilidade",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2024,
    "origem": "CEBRASPE 2024, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Com relação a medidas de posição e a medidas de dispersão, conceitos da estatística descritiva, assinale a opção correta.",
    "alternativas": [
      "Medidas de posição descrevem o centro de um conjunto de dados, enquanto as medidas de dispersão indicam a variação ou distribuição dos dados em torno do centro.",
      "Medidas de dispersão são calculadas para determinar o ponto central dos dados, enquanto as medidas de posição são utilizadas para identificar outliers e anomalias nos dados.",
      "Medidas de posição e dispersão são utilizadas exclusivamente em estatísticas avançadas e não têm aplicação em análises estatísticas básicas ou em pesquisas cotidianas.",
      "Medidas de posição são irrelevantes para a interpretação de dados, enquanto as medidas de dispersão são as únicas que fornecem insights significativos sobre um conjunto de dados.",
      "Medidas de posição são usadas apenas para dados qualitativos, e as medidas de dispersão são aplicáveis somente a dados quantitativos."
    ],
    "gabarito": "A",
    "pegadinha": "troca-numerica",
    "palavraChave": "posição e a medidas de dispersão",
    "cognitivo": {
      "motivo": "Aplicar localização e variabilidade para identificar a grandeza pedida.",
      "palavraCritica": "posição e a medidas de dispersão"
    },
    "comentario": {
      "resolucao": "A. Compare os conjuntos 9, 10, 11 e 2, 10, 18. Ambos têm média 10, mas a distância entre o menor e o maior valor passa de 2 para 16. O centro sozinho não revela essa diferença de variabilidade.\n\nAlternativa por alternativa:\nA) Certa: A opção descreve o papel das medidas de posição central e o das medidas de dispersão.\nB) Errada: A dispersão quantifica a variabilidade. Identificar anomalias pode exigir combinar informações de posição e dispersão.\nC) Errada: Calcular a média e a amplitude de três observações já é uma análise descritiva básica.\nD) Errada: Sem uma referência de posição, não se sabe em torno de que valor as observações se concentram.\nE) Errada: A média de dados numéricos é um exemplo de medida de posição aplicada a dados quantitativos.",
      "fundamento": "Amplitude total e centro aritmético\n\nA média é a soma dividida pela quantidade de valores. A amplitude é o máximo menos o mínimo. Nos dois exemplos, a soma é 30, enquanto as amplitudes são 11 − 9 e 18 − 2. A razão entre as amplitudes é 16/2 = 8, embora as médias sejam iguais. Igualdade de centros não implica igualdade de dispersões.",
      "macete": "Compare duas turmas com a mesma média e notas mais ou menos espalhadas.",
      "erroComum": "Concluir que médias iguais implicam dispersões iguais.",
      "comoBancaPensa": "O gabarito usa posição no sentido de tendência central. Em sentido amplo, medidas de posição também incluem quartis e outros quantis."
    }
  },
  {
    "id": "PCPE-10908",
    "disciplina": "Estatística",
    "assunto": "Medidas de posição",
    "subassunto": "Frequência modal",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2024,
    "origem": "CEBRASPE 2024, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Definida no âmbito da estatística descritiva, a moda é",
    "alternativas": [
      "única em um conjunto de dados e representa a média dos valores mais frequentes, sendo aplicável apenas a variáveis numéricas.",
      "uma medida de tendência central que não pode ser aplicada a conjuntos de dados com mais de um valor que se repete com frequência.",
      "o valor que mais se repete em um conjunto de dados, sendo aplicável tanto a variáveis numéricas quanto categóricas.",
      "determinada pela diferença entre o maior e o menor valor em um conjunto de dados, sendo um valor numérico, mesmo para dados categóricos.",
      "o valor que ocorre com menor frequência em um conjunto de dados, sendo utilizada para identificar anomalias ou valores extremos."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "a moda é",
    "cognitivo": {
      "motivo": "Aplicar frequência modal para identificar a grandeza pedida.",
      "palavraCritica": "a moda é"
    },
    "comentario": {
      "resolucao": "C. Conte quantas vezes cada valor aparece. Em azul, azul, verde, a categoria azul ocorre duas vezes e verde apenas uma. A moda é azul. O mesmo critério funciona com números, como em 2, 2, 5, cuja moda é 2.\n\nAlternativa por alternativa:\nA) Errada: Pode haver empate na frequência máxima. Os valores empatados permanecem modais sem calcular uma média entre eles.\nB) Errada: Em 1, 1, 2, 2, 2 há dois valores repetidos e a moda é 2.\nC) Certa: A maior frequência identifica a moda tanto para números quanto para categorias.\nD) Errada: Máximo menos mínimo define a amplitude de dados numéricos.\nE) Errada: A menor frequência indica uma ocorrência rara, no sentido oposto ao procurado.",
      "fundamento": "Máximo da frequência absoluta\n\nPara dados individuais, um valor modal atinge a maior frequência observada. Em 1, 1, 3, 3, 5, os valores 1 e 3 empatam com duas ocorrências cada. O critério é comparar as contagens. Duas ocorrências de azul superam uma de verde sem exigir ordenação das cores.",
      "macete": "Monte uma tabela de frequências e leia o rótulo da linha com maior contagem.",
      "erroComum": "Responder com a contagem em vez do valor associado a ela.",
      "comoBancaPensa": "A moda funciona para categorias sem ordem porque exige apenas comparar frequências."
    }
  },
  {
    "id": "PCPE-10907",
    "disciplina": "Estatística",
    "assunto": "Medidas de posição",
    "subassunto": "Mediana de ordem ímpar e moda",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2024,
    "origem": "CEBRASPE 2024, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Acerca de medidas de posição e de dispersão, no âmbito da estatística descritiva, julgue os itens seguintes.\n\nI – A média é a medida de tendência central mais representativa para qualquer conjunto de dados, enquanto a mediana e a moda raramente fornecem informações úteis.\nII – A mediana, a média e a moda são medidas intercambiáveis e produzem o mesmo valor em qualquer conjunto de dados, independentemente de sua distribuição ou de suas características.\nIII – Para um conjunto de dados numéricos com uma quantidade ímpar de elementos, a média determina o valor que divide o conjunto em duas partes iguais e a moda identifica o valor médio dos dados.\nIV – Para um conjunto de dados numéricos com uma quantidade ímpar de elementos, a mediana corresponde ao valor central que divide o conjunto em duas partes com a mesma quantidade de elementos, e a moda identifica o valor mais frequente.\n\nAssinale a opção correta.",
    "alternativas": [
      "Nenhum item está certo.",
      "Apenas o item I está certo.",
      "Apenas o item II está certo.",
      "Apenas o item III está certo.",
      "Apenas o item IV está certo."
    ],
    "gabarito": "E",
    "pegadinha": "troca-numerica",
    "palavraChave": "julgue os itens seguintes",
    "cognitivo": {
      "motivo": "Aplicar mediana de ordem ímpar e moda para identificar a grandeza pedida.",
      "palavraCritica": "julgue os itens seguintes"
    },
    "comentario": {
      "resolucao": "E. Use a lista ordenada 1, 1, 3, 5, 20. A média vale 30/5 = 6, a mediana é 3 e a moda é 1. O extremo 20 puxa a média para cima. O exemplo refuta a superioridade universal da média e a igualdade obrigatória das três medidas.\n\nAlternativa por alternativa:\nA) Errada: O item IV está correto. A posição central deixa duas observações de cada lado e a moda identifica o valor mais frequente.\nB) Errada: I falha porque a mediana pode representar melhor o centro quando há extremos.\nC) Errada: II falha porque as três medidas dão resultados distintos no exemplo.\nD) Errada: III atribui à média a posição central e confunde moda com valor médio.\nE) Certa: Apenas IV associa corretamente mediana à posição central e moda à frequência máxima.",
      "fundamento": "Centro posicional e frequência máxima\n\nEm uma lista ordenada com 2k + 1 observações, a posição k + 1 deixa k posições de cada lado. A moda depende da contagem de ocorrências. No conjunto de cinco valores, k = 2, então a terceira posição fixa a mediana. A frequência máxima é dois e pertence ao valor 1.",
      "macete": "Para testar uma afirmação universal, escolha cinco números com uma repetição e um extremo.",
      "erroComum": "Presumir que todas as medidas de tendência central coincidem.",
      "comoBancaPensa": "A divisão em partes iguais se refere às posições na lista. Empates podem deixar quantidades diferentes de valores estritamente menores e maiores que a mediana."
    }
  },
  {
    "id": "PCPE-10906",
    "disciplina": "Estatística",
    "assunto": "Medidas de dispersão",
    "subassunto": "Variância amostral e desvio padrão",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2024,
    "origem": "CEBRASPE 2024, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Em um estudo sobre a produção de milho de duas lavouras utilizadas para a produção de silagem para bovinocultura leiteira, foram calculadas a variância e o desvio-padrão das colheitas anualizadas. Considerando esses conceitos, assinale a alternativa correta a respeito da interpretação desses dados.",
    "alternativas": [
      "Um alto desvio-padrão em uma das lavouras indica maior homogeneidade nas colheitas comparada a outra lavoura com baixo desvio-padrão.",
      "A variância é uma medida que expõe apenas a média das colheitas, sendo desprezível para análises do tipo comparativo.",
      "Quando a variância de uma lavoura é baixa, sugere-se que as colheitas se aproximam mais da média anual, ao mesmo tempo que um desvio-padrão elevado indica maior dispersão dos dados.",
      "O desvio-padrão é de forma constante igual à variância e pode ser utilizado em qualquer análise estatística.",
      "Tanto a variância quanto o desvio-padrão são irrelevantes para a interpretação da variação das colheitas, sendo inutilizados em análises agrícolas."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "variância e o desvio-padrão",
    "cognitivo": {
      "motivo": "Aplicar variância amostral e desvio padrão para identificar a grandeza pedida.",
      "palavraCritica": "variância e o desvio-padrão"
    },
    "comentario": {
      "resolucao": "C. Considere três colheitas de 8, 10 e 12 toneladas. A média é 10 e os desvios são −2, 0 e 2. Se as colheitas passarem a 9, 10 e 11, a média permanece 10, mas os desvios encolhem. A variância e o desvio padrão também diminuem.\n\nAlternativa por alternativa:\nA) Errada: Um desvio padrão maior indica maior dispersão absoluta na mesma unidade de medida.\nB) Errada: A variância usa os desvios em relação à média e permite distinguir séries com médias idênticas.\nC) Certa: Uma variância baixa indica concentração em torno da média. Um desvio padrão alto indica maior dispersão.\nD) Errada: O desvio padrão é a raiz da variância. No primeiro exemplo, a variância amostral é 4 e o desvio padrão é 2.\nE) Errada: As duas medidas permitem avaliar a regularidade da produção ao longo dos anos.",
      "fundamento": "Estimador amostral da variância\n\nPara três observações, divida a soma dos quadrados dos desvios por 3 − 1. No primeiro caso, (4 + 0 + 4)/2 = 4 toneladas quadradas. No segundo, (1 + 0 + 1)/2 = 1 tonelada quadrada. A raiz quadrada devolve a unidade original. Os desvios padrão correspondentes são 2 e 1 tonelada.",
      "macete": "Ao extrair a raiz da variância, recupere a unidade original da colheita.",
      "erroComum": "Associar maior desvio padrão a maior estabilidade da produção.",
      "comoBancaPensa": "A produção média e a regularidade respondem a perguntas diferentes. Para comparar dispersão relativa entre lavouras com médias positivas muito distintas, considere também o coeficiente de variação."
    }
  },
  {
    "id": "PCPE-10474",
    "disciplina": "Estatística",
    "assunto": "Medidas de dispersão",
    "subassunto": "Variabilidade em torno da média",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2024,
    "origem": "CEBRASPE 2024, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "No campo da estatística descritiva, as medidas que quantificam a dispersão dos dados são",
    "alternativas": [
      "usadas para determinar o valor mais frequente em um conjunto de dados, não fornecendo informações sobre a variabilidade dos dados.",
      "aplicadas a conjuntos de dados com alta variabilidade, sendo irrelevantes para conjuntos de dados com distribuições uniformes.",
      "usadas para avaliar o quanto as observações de um conjunto de dados variam em relação à média, ajudando a determinar se a distribuição dos dados tem variabilidade baixa ou alta.",
      "menos importantes que as medidas de tendência central, sendo geralmente usadas apenas em análises estatísticas avançadas.",
      "utilizadas exclusivamente para dados categóricos e fornecem uma estimativa da frequência com que cada categoria ocorre no conjunto de dados."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "dispersão dos dados",
    "cognitivo": {
      "motivo": "Aplicar variabilidade em torno da média para identificar a grandeza pedida.",
      "palavraCritica": "dispersão dos dados"
    },
    "comentario": {
      "resolucao": "C. Compare as séries 4, 5, 6 e 1, 5, 9. Ambas têm média 5. Na primeira, os extremos ficam a uma unidade da média. Na segunda, ficam a quatro. A dispersão quantifica essa diferença de variabilidade.\n\nAlternativa por alternativa:\nA) Errada: O valor mais frequente é a moda, uma medida de tendência central.\nB) Errada: Mesmo quando os valores têm frequências iguais, eles podem estar próximos ou distantes entre si.\nC) Certa: A variância e o desvio padrão medem o espalhamento em torno da média, como descreve a alternativa.\nD) Errada: A amplitude já permite comparar a variação em uma análise básica. No exemplo, ela passa de 2 para 8.\nE) Errada: A frequência de cada categoria é uma contagem. Medidas como o desvio padrão se aplicam a valores quantitativos.",
      "fundamento": "Desvio padrão como raiz da variância\n\nA variância amostral divide a soma dos quadrados dos desvios por n − 1. Nas duas séries, obtemos 2/2 = 1 e 32/2 = 16. Os desvios padrão são 1 e 4. Quadruplicar cada afastamento multiplica sua contribuição quadrática por 16. Tirar a raiz recupera o fator quatro.",
      "macete": "Mantenha a média fixa e afaste os extremos para visualizar a dispersão.",
      "erroComum": "Confundir frequências uniformes com ausência de variação.",
      "comoBancaPensa": "A opção correta descreve medidas baseadas na média. Outras medidas de dispersão, como a amplitude interquartílica, usam referências diferentes."
    }
  },
  {
    "id": "PCPE-10280",
    "disciplina": "Estatística",
    "assunto": "Amostragem",
    "subassunto": "Dimensionamento aproximado para população finita",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2024,
    "origem": "CEBRASPE 2024, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Conforme o último censo demográfico realizado, a população da cidade de Petrolina é composta de 686.791 habitantes, dos quais 35.777 têm idade entre 20 e 24 anos. Uma pesquisa direcionada para esse recorte da população deseja estimar a porcentagem daqueles que avaliam positivamente a segurança pública na cidade.\n\nNesse caso hipotético, o tamanho aproximado da amostra aleatória simples que garantirá um erro amostral não superior a 5% deverá ser igual a",
    "alternativas": [
      "258 habitantes.",
      "293 habitantes.",
      "329 habitantes.",
      "396 habitantes.",
      "415 habitantes."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "esse recorte da população",
    "cognitivo": {
      "motivo": "Aplicar dimensionamento aproximado para população finita para identificar a grandeza pedida.",
      "palavraCritica": "esse recorte da população"
    },
    "comentario": {
      "resolucao": "D. Use os 35.777 habitantes da faixa etária indicada no problema. Pela aproximação simplificada de dimensionamento, comece com n₀ = 1/0,05² = 400. A correção para população finita dá 35.777 × 400 ÷ (35.777 + 400) ≈ 395,58. Arredondando para cima, obtemos 396 pessoas.\n\nAlternativa por alternativa:\nA) Errada: 258 pessoas ficam abaixo do mínimo de 396 calculado pela aproximação.\nB) Errada: 293 pessoas dariam erro aproximado de 5,82% pela mesma regra.\nC) Errada: 329 pessoas dariam cerca de 5,49%, ainda acima do limite.\nD) Certa: 396 é o menor inteiro que atende à regra simplificada para o grupo pesquisado.\nE) Errada: 415 também atenderiam ao limite pela regra adotada, mas excedem o tamanho mínimo estimado.",
      "fundamento": "Correção de tamanho amostral para população finita\n\nA fórmula simplificada n = N/(1 + Ne²) equivale a e = √(1/n − 1/N). Com N = 35.777, a estimativa passa de pouco mais de 5% em n = 395 para pouco menos de 5% em n = 396. Com os parâmetros da questão, 35.777/(1 + 35.777 × 0,0025) ≈ 395,58. O arredondamento para cima preserva o limite de erro do modelo.",
      "macete": "Identifique primeiro quem pode responder à pesquisa e converta 5% em 0,05.",
      "erroComum": "Usar toda a cidade como população ou interpretar a aproximação como garantia absoluta.",
      "comoBancaPensa": "O gabarito pressupõe o menor tamanho pela aproximação simplificada. Para especificar a margem de erro de uma proporção por intervalo de confiança, faltam o nível de confiança e uma hipótese sobre a proporção."
    }
  },
  {
    "id": "PCPE-10257",
    "disciplina": "Estatística",
    "assunto": "Medidas de posição",
    "subassunto": "Frequência, média aritmética e posição central",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2024,
    "origem": "CEBRASPE 2024, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Os valores da moda, da média e da mediana do conjunto de dados A = {5, 4, 3, 2, 1, 0, 2, 1, 3, 2, 4} são, respectivamente, iguais a",
    "alternativas": [
      "0, 2,00 e 3",
      "0, 2,4545... e 2",
      "5, 3,2525... e 3",
      "2, 2,4545... e 2",
      "2, 3,00 e 3"
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "respectivamente",
    "cognitivo": {
      "motivo": "Aplicar frequência, média aritmética e posição central para identificar a grandeza pedida.",
      "palavraCritica": "respectivamente"
    },
    "comentario": {
      "resolucao": "D. Em ordem crescente, os dados são 0, 1, 1, 2, 2, 2, 3, 3, 4, 4, 5. O 2 aparece três vezes e é a moda. A soma dos 11 valores é 27, logo a média é 27/11 = 2,4545… O sexto valor é 2, a mediana.\n\nAlternativa por alternativa:\nA) Errada: O zero aparece uma única vez. Além disso, a soma teria de ser 22 para a média ser 2.\nB) Errada: A média e a mediana conferem, mas o zero é o mínimo e não a moda.\nC) Errada: O 5 é o máximo e aparece uma vez. A sexta posição contém 2.\nD) Certa: Na ordem solicitada, os resultados são 2, 27/11 e 2.\nE) Errada: A moda confere, mas a média 3 exigiria soma 33 e o 3 só aparece a partir da sétima posição.",
      "fundamento": "Soma ponderada e estatísticas de ordem\n\nAs frequências dos valores de 0 a 5 são 1, 2, 3, 2, 2 e 1. A soma ponderada é 0 + 2 + 6 + 6 + 8 + 5 = 27. O índice central é (11 + 1)/2 = 6. Dividir os 27 pontos pelas 11 observações dá cerca de 2,45. O sexto valor e o mais frequente coincidem em 2.",
      "macete": "Faça uma lista ordenada para localizar a moda e a mediana antes da divisão.",
      "erroComum": "Excluir o zero da contagem por ele não alterar a soma.",
      "comoBancaPensa": "O zero é uma observação válida e entra no denominador. Preserve ainda todas as repetições ao ordenar os dados."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE214);
