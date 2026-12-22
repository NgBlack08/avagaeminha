/* QuestLab v2 · PC-PE · Lote 245 · Matemática
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE245 = [
  {
    "id": "PCPE-54700",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Probabilidade",
    "subassunto": "Probabilidade em retiradas com reposição",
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
    "enunciado": "Uma urna contém bolas numeradas de 1 a 6. A urna é viciada de modo que a probabilidade de se retirar a bola de número 1 é igual a 25%, enquanto as probabilidades de retirada das demais bolas são iguais entre si. Após cada retirada, a bola é devolvida à urna antes da próxima retirada.\n\nRealizam-se duas retiradas sucessivas.\n\nA probabilidade de que o produto dos números obtidos nas duas retiradas seja exatamente 12 é igual a",
    "alternativas": [
      "8%",
      "9%",
      "10%",
      "11%",
      "12%"
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "produto dos números obtidos",
    "cognitivo": {
      "motivo": "A palavra viciada torna importante calcular o peso de cada bola, ainda que nenhuma combinação vencedora use a bola mais provável.",
      "palavraCritica": "produto dos números obtidos"
    },
    "comentario": {
      "resolucao": "B. A bola 1 tem probabilidade 0,25, deixando 0,75 para as outras cinco. Cada uma delas tem probabilidade 0,75/5 = 0,15. Os pares ordenados cujo produto é 12 são (2,6), (6,2), (3,4) e (4,3). Pela reposição no modelo da questão, cada par vale 0,15 × 0,15. A soma dá 4 × 0,0225 = 0,09.\n\nAlternativa por alternativa:\nA) Errada: O percentual 8% fica abaixo da soma dos quatro eventos. É possível checar por blocos, pois os dois pares com 2 e 6 totalizam 4,5%, assim como os dois com 3 e 4.\nB) Certa: Os quatro pares favoráveis são mutuamente exclusivos e cada um tem probabilidade 2,25%. A soma é 9%.\nC) Errada: A aproximação de cada par para 2,5% produziria 10%, mas o valor exato de cada produto é 2,25%, calculado com as probabilidades dadas.\nD) Errada: O cálculo uniforme 4/36 fornece cerca de 11,11%, mas supõe que todas as bolas tenham a mesma chance, contrariando o viés informado.\nE) Errada: O produto 12 não admite os pares (1,12) e (12,1) na urna. Acrescentar casos com a bola 1 usaria valores indisponíveis.",
      "fundamento": "Regra do produto em ensaios independentes e soma de eventos disjuntos\n\nCom reposição e o mesmo sorteio nas duas retiradas, P(i,j) = P(i)P(j). A lista de fatores 12 = 1×12 = 2×6 = 3×4 contém só dois pares de fatores plenamente contidos em 1 a 6. Cada par tem duas ordens distintas e a probabilidade de cada ordem é 9/400.",
      "macete": "Liste primeiro os fatores permitidos, depois escreva as ordens. Só depois atribua o peso de cada par.",
      "erroComum": "Contar resultados favoráveis sobre 36 só funciona quando os 36 pares são equiprováveis. Aqui os pares que incluem a bola 1 têm peso diferente.",
      "comoBancaPensa": "A palavra viciada torna importante calcular o peso de cada bola, ainda que nenhuma combinação vencedora use a bola mais provável."
    }
  },
  {
    "id": "PCPE-56517",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Probabilidade",
    "subassunto": "Interseção de eventos independentes",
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
    "enunciado": "Uma central de atendimento possui dois servidores independentes (X e Y). A probabilidade de o servidor X permanecer disponível durante uma operação é de 0,92, enquanto a probabilidade de o servidor Y permanecer disponível é de 0,85. A probabilidade de ambos os servidores permanecerem disponíveis durante a operação é igual a:",
    "alternativas": [
      "0,762",
      "0,782",
      "0,792",
      "0,817",
      "0,832"
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "ambos os servidores permanecerem disponíveis",
    "cognitivo": {
      "motivo": "As opções estão próximas. Fazer a multiplicação em inteiros antes de recolocar as casas decimais reduz trocas de algarismos.",
      "palavraCritica": "ambos os servidores permanecerem disponíveis"
    },
    "comentario": {
      "resolucao": "B. Se A é a disponibilidade de X e B é a de Y, ambos significa A ∩ B. Como os eventos são independentes, P(A ∩ B) = 0,92 × 0,85. Faça 92 × 85 = 7.820 e divida por 10.000, ou desconte 15% de 0,92. O resultado é 0,782.\n\nAlternativa por alternativa:\nA) Errada: Esse valor retiraria 0,158 de 0,92. A indisponibilidade de Y retira apenas 0,92 × 0,15 = 0,138 dos casos em que X está disponível.\nB) Certa: A multiplicação das duas probabilidades é a operação pedida para os eventos independentes. O produto exato é 0,782.\nC) Errada: A diferença de 0,01 não decorre de arredondamento. Em porcentagens, a conta produz 78,2%, e não 79,2%.\nD) Errada: O valor excede 0,80, mas se X falha em 8% das operações e Y em 15%, a chance de ao menos uma falha é 0,08 + 0,15 − 0,012 = 0,218.\nE) Errada: O número 0,832 ainda é menor que as duas marginais, mas isso é apenas condição necessária. O produto dado pela independência é 0,782.",
      "fundamento": "Fórmula de interseção sob independência\n\nEm geral, P(A ∩ B) = P(A)P(B|A). Quando os eventos são independentes, P(B|A) = P(B). Como segunda verificação, ambas as disponibilidades ocorrem com probabilidade 1 − [0,08 + 0,15 − (0,08 × 0,15)] = 0,782.",
      "macete": "Leia ambos como interseção. Se o enunciado trouxer independentes, associe interseção ao produto.",
      "erroComum": "Somar 0,92 e 0,85 é inadequado para interseção. Chegar a mais de 1 denuncia imediatamente o erro.",
      "comoBancaPensa": "As opções estão próximas. Fazer a multiplicação em inteiros antes de recolocar as casas decimais reduz trocas de algarismos."
    }
  },
  {
    "id": "PCPE-57996",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Probabilidade",
    "subassunto": "Probabilidade total em uma partição",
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
    "enunciado": "Uma caixa contém documentos de três tipos: relatórios, formulários e fichas técnicas. A quantidade de documentos de cada tipo é, respectivamente, 60% de relatórios, 25% de formulários e 15% de fichas técnicas. Sabe-se, ainda, que existem alguns desses documentos incompletos nas seguintes porcentagens: 60% dos relatórios, 40% dos formulários e 20% das fichas técnicas. Qual é a probabilidade de que um documento retirado ao acaso da caixa esteja incompleto?",
    "alternativas": [
      "36%.",
      "43%.",
      "44%.",
      "49%.",
      "52%."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "documento retirado ao acaso da caixa esteja incompleto",
    "cognitivo": {
      "motivo": "O primeiro percentual de 60% aparece com dois significados. Um é a frequência de relatórios e o outro a taxa de incompletude nesse grupo.",
      "palavraCritica": "documento retirado ao acaso da caixa esteja incompleto"
    },
    "comentario": {
      "resolucao": "D. Para cada tipo, multiplique a proporção na caixa pela taxa de incompletude naquele tipo. Relatórios contribuem com 0,60 × 0,60 = 0,36. Formulários acrescentam 0,25 × 0,40 = 0,10 e fichas acrescentam 0,15 × 0,20 = 0,03. A soma é 0,49.\n\nAlternativa por alternativa:\nA) Errada: Os 36% incluem os relatórios incompletos, mas deixam de fora formulários e fichas que também podem sair incompletos.\nB) Errada: O total de 43% não recompõe as três contribuições. Além dos 36% de relatórios, os demais tipos acrescentam 10 e 3 pontos percentuais.\nC) Errada: Esse resultado supõe só 8 pontos percentuais dos outros dois tipos. A soma correta dessas contribuições é 13 pontos.\nD) Certa: Cada documento incompleto tem exatamente um tipo. Somar os três produtos, 36% + 10% + 3%, resulta em 49%.\nE) Errada: O excesso de 3 pontos corresponde a contar duas vezes a parcela das fichas incompletas. Cada tipo deve contribuir uma vez.",
      "fundamento": "Lei da probabilidade total em classes mutuamente exclusivas\n\nPara os eventos R, F e T que particionam os documentos e I que indica incompletude, P(I) = P(R)P(I|R) + P(F)P(I|F) + P(T)P(I|T). Em uma caixa ilustrativa de 100 documentos, os números seriam 36 relatórios, 10 formulários e 3 fichas incompletos.",
      "macete": "Organize mentalmente uma coluna com a proporção do tipo e outra com a incompletude dentro dele. Multiplique em cada linha antes de somar.",
      "erroComum": "A média simples de 60%, 40% e 20% seria 40%, mas suporia que os três tipos tivessem o mesmo peso na caixa.",
      "comoBancaPensa": "O primeiro percentual de 60% aparece com dois significados. Um é a frequência de relatórios e o outro a taxa de incompletude nesse grupo."
    }
  },
  {
    "id": "PCPE-64379",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Probabilidade",
    "subassunto": "Combinações e amostragem sem reposição",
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
    "enunciado": "Durante uma atividade de treinamento em uma academia de polícia, uma caixa contém 15 fichas, sendo 5 vermelhas, 6 azuis e 4 amarelas. Um instrutor retira, simultaneamente e ao acaso, 3 fichas dessa caixa, sem reposição.\n\nConsiderando que todas as fichas possuem a mesma probabilidade de serem selecionadas, assinale a alternativa que apresenta a probabilidade de as três fichas retiradas serem de cores diferentes.",
    "alternativas": [
      "12/91.",
      "24/91.",
      "18/65.",
      "6/35.",
      "15/91."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "três fichas retiradas serem de cores diferentes",
    "cognitivo": {
      "motivo": "As opções fracionárias induzem a calcular sem verificar a unidade de contagem. Decida se está contando grupos ou sequências antes de simplificar.",
      "palavraCritica": "três fichas retiradas serem de cores diferentes"
    },
    "comentario": {
      "resolucao": "B. O sorteio simultâneo gera grupos de três fichas sem ordem. Há C(15,3) = 455 grupos possíveis. Um grupo de cores diferentes contém uma ficha de cada cor. As escolhas são 5 × 6 × 4 = 120. Logo, a chance é 120/455, que se reduz a 24/91.\n\nAlternativa por alternativa:\nA) Errada: Esse valor equivale a 60 grupos favoráveis sobre 455 e perde metade das escolhas possíveis. Cada par de ficha vermelha e azul admite quatro fichas amarelas.\nB) Certa: Os 120 resultados favoráveis são combinações distintas sem ordem. Dividir por 455 e simplificar por cinco dá 24/91.\nC) Errada: A fração equivale a 126/455. A contagem correta por cor é 5 × 6 × 4 e não produz os seis grupos adicionais.\nD) Errada: O valor não é a razão de 120 casos favoráveis por 455 possíveis. Em decimal, é cerca de 17,1%, bem abaixo dos cerca de 26,4% calculados.\nE) Errada: A fração equivale a 75/455 e subconta a seleção de uma ficha de cada cor. Há 30 pares vermelho-azul, cada um com quatro extensões.",
      "fundamento": "Combinação simples e princípio multiplicativo\n\nC(15,3) = (15 × 14 × 13)/(3 × 2 × 1) = 455. O numerador 5 × 6 × 4 já é sem ordem porque o papel de cada ficha é determinado pela cor. Se fosse contado o sorteio ordenado, o número de casos favoráveis e de casos possíveis seriam ambos multiplicados por 3!.",
      "macete": "Use o teste das duas contagens. Se o denominador trata vermelho-azul-amarelo como um só grupo, o numerador deve fazer o mesmo.",
      "erroComum": "Dividir o numerador outra vez por 3! desconta uma ordem que o produto por cor nunca contou.",
      "comoBancaPensa": "As opções fracionárias induzem a calcular sem verificar a unidade de contagem. Decida se está contando grupos ou sequências antes de simplificar."
    }
  },
  {
    "id": "PCPE-61813",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Sistemas de equações",
    "subassunto": "Sistemas lineares em transferências entre grupos",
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
    "enunciado": "Durante uma operação integrada, uma unidade policial distribuiu determinado número de agentes entre três equipes, denominadas Alfa, Bravo e Charlie. Sabe-se que o número de agentes da equipe Alfa era 12 maior que o dobro do número de agentes da equipe Bravo. Além disso, a equipe Charlie possuía 6 agentes a menos que a equipe Alfa.\n\nApós uma reorganização operacional, foram transferidos 5 agentes da equipe Alfa para a equipe Bravo e, em seguida, 3 agentes da equipe Charlie para a equipe Alfa. Com essas alterações, a equipe Alfa passou a ter exatamente o dobro do número de agentes da equipe Bravo.\n\nSabendo-se que, inicialmente, as três equipes reuniam, ao todo, 68 agentes, o número de agentes que compunha inicialmente a equipe Charlie era",
    "alternativas": [
      "22.",
      "24.",
      "26.",
      "28.",
      "30."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "compunha inicialmente a equipe Charlie",
    "cognitivo": {
      "motivo": "A informação sobre as transferências parece indispensável, mas funciona como verificação. A soma inicial já fecha o sistema.",
      "palavraCritica": "compunha inicialmente a equipe Charlie"
    },
    "comentario": {
      "resolucao": "C. Se Bravo tinha b agentes, Alfa tinha 2b + 12 e Charlie tinha 2b + 6. A soma é 5b + 18 = 68, de onde b = 10. Assim, Alfa tinha 32 e Charlie, 26. Após as transferências, Alfa fica com 30, Bravo com 15 e Charlie com 23. O dobro de 15 confirma a condição final.\n\nAlternativa por alternativa:\nA) Errada: Para Charlie ter 22, a relação inicial exigiria b = 8. Nesse cenário, a soma seria 5 × 8 + 18 = 58, diferente de 68.\nB) Errada: Charlie igual a 24 implicaria b = 9 e soma inicial 63. A diferença de cinco agentes indica que esse valor não serve.\nC) Certa: Com b = 10, a relação inicial dá Charlie = 2 × 10 + 6 = 26. As transferências confirmam o dobro exigido.\nD) Errada: Charlie igual a 28 exigiria b = 11 e total 73. Também é um valor inicial incompatível com os 68 agentes informados.\nE) Errada: Se Charlie tivesse 30, b valeria 12 e a soma seria 78. O valor 30 aparece no cálculo como Alfa depois da reorganização.",
      "fundamento": "Equações lineares e conservação do total\n\nAs equações são A = 2B + 12, C = A − 6 e A + B + C = 68. A última condição é A − 5 + 3 = 2(B + 5), que se simplifica para A = 2B + 12. Portanto, ela é compatível com a primeira e não acrescenta uma restrição independente.",
      "macete": "Escreva uma linha antes e outra depois das transferências. Confira qual linha o enunciado pede para a equipe Charlie.",
      "erroComum": "Subtrair três de Charlie e responder 23 seria usar a etapa final. O comando pede o número antes da reorganização.",
      "comoBancaPensa": "A informação sobre as transferências parece indispensável, mas funciona como verificação. A soma inicial já fecha o sistema."
    }
  },
  {
    "id": "PCPE-56510",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Progressão aritmética",
    "subassunto": "Soma finita de progressão aritmética",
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
    "enunciado": "Durante determinado treinamento físico da polícia militar, o número de flexões executadas diariamente formou uma progressão aritmética. No primeiro dia foram realizadas 42 flexões, no décimo primeiro dia foram realizadas 82 flexões.\n\nO total de flexões executadas nos onze primeiros dias foi",
    "alternativas": [
      "638.",
      "660.",
      "682.",
      "704.",
      "726."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "total de flexões executadas",
    "cognitivo": {
      "motivo": "A razão pode ser encontrada, mas o item fornece diretamente os dados da soma. O caminho pelos extremos economiza cálculo.",
      "palavraCritica": "total de flexões executadas"
    },
    "comentario": {
      "resolucao": "C. Os onze dias formam uma PA de primeiro termo 42 e último termo 82. O número médio de flexões por dia é (42 + 82)/2 = 62. Multiplicando pelos 11 dias, a soma é 11 × 62 = 682. Como controle, a razão é (82 − 42)/(11 − 1) = 4.\n\nAlternativa por alternativa:\nA) Errada: A soma 638 implicaria média diária de 58. O ponto médio dos extremos fornecidos é 62.\nB) Errada: O total 660 corresponderia a 60 por dia durante onze dias. Esse número não é a média dos extremos da PA.\nC) Certa: A simetria da progressão fixa média 62 e a multiplicação por 11 produz 682 flexões.\nD) Errada: O total 704 exige média 64. A PA de razão 4 tem no sexto dia, o central, o valor 62.\nE) Errada: O valor 726 corresponderia a uma média de 66 flexões. A soma correta dos extremos é 124, o que dá média 62.",
      "fundamento": "Fórmula da soma dos termos de uma progressão aritmética\n\nSₙ = n(a₁ + aₙ)/2. Há cinco pares simétricos de dias, cada um somando 124, e o dia do meio tem 62 flexões. A contagem alternativa produz 5 × 124 + 62 = 682.",
      "macete": "Se o número de termos é ímpar, encontre o termo central. Multiplique-o pelo total de termos para obter a soma.",
      "erroComum": "Dividir a diferença entre os termos extremos por onze calcula mal a razão. Entre onze dias há dez intervalos.",
      "comoBancaPensa": "A razão pode ser encontrada, mas o item fornece diretamente os dados da soma. O caminho pelos extremos economiza cálculo."
    }
  },
  {
    "id": "PCPE-60158",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Sistemas de equações",
    "subassunto": "Combinação linear de compras",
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
    "enunciado": "Com as informações abaixo, calcule o valor da compra de Juliana.\n\nJuliana comprou 1 misto, 1 suco e 1 doce.\n\nAndré comprou 1 misto, 2 sucos e 2 doces e pagou R$ 36,00.\nCarlos comprou 2 mistos, 2 sucos e 1 doce e pagou R$ 38,00.\nPaula comprou 1 misto, 1 suco e 2 doces e pagou R$ 31,00.",
    "alternativas": [
      "R$ 32,00.",
      "R$ 23,00.",
      "R$ 37,00.",
      "R$ 42,00.",
      "R$ 39,00."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "valor da compra de Juliana",
    "cognitivo": {
      "motivo": "O terceiro comprador fornece uma checagem útil, embora a soma de duas compras já determine a resposta. O item testa leitura do sistema.",
      "palavraCritica": "valor da compra de Juliana"
    },
    "comentario": {
      "resolucao": "B. Chame de J o preço de um misto, um suco e um doce. Se d é o preço do doce, Paula pagou J + d = 31, enquanto Carlos pagou 2J − d = 38. Ao somar essas duas compras, o doce extra de Paula compensa o doce que falta a Carlos e resulta em 3J = 69. Assim, J = R$ 23,00.\n\nAlternativa por alternativa:\nA) Errada: R$ 32,00 já supera a compra de R$ 31,00 de Paula, que inclui a mesma cesta mais um doce. Isso implicaria preço negativo para o doce.\nB) Certa: As compras de Carlos e Paula juntas reúnem três mistos, três sucos e três doces. Dividir R$ 69,00 por três dá o preço pedido.\nC) Errada: O valor excede o pago por Paula e até o pago por André, cuja compra acrescenta um suco e um doce à de Juliana.\nD) Errada: R$ 42,00 faria três cestas custarem R$ 126,00. As compras que perfazem as três cestas somam somente R$ 69,00.\nE) Errada: O valor supera a compra de Carlos, que contém a cesta de Juliana e ainda um misto e um suco adicionais.",
      "fundamento": "Eliminação por adição em sistema linear\n\nCom m para misto, s para suco e d para doce, some m + s + 2d = 31 e 2m + 2s + d = 38. Obtém-se 3m + 3s + 3d = 69. Como controle, d = 8, e a compra de André dá s = 5. Portanto m = 10 e J = 10 + 5 + 8 = 23.",
      "macete": "Procure em quais compras seria possível juntar quantidades iguais dos três produtos. Esse total já é um múltiplo da cesta pedida.",
      "erroComum": "Resolver três preços unitários antes de observar que basta uma soma é possível, mas aumenta a chance de errar um sinal.",
      "comoBancaPensa": "O terceiro comprador fornece uma checagem útil, embora a soma de duas compras já determine a resposta. O item testa leitura do sistema."
    }
  },
  {
    "id": "PCPE-58087",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Geometria plana",
    "subassunto": "Área e perímetro de retângulo",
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
    "enunciado": "O comprimento de um terreno retangular é 3 metros maior que sua largura. Sabendo que a área desse terreno é igual a 40 m², o perímetro do terreno é:",
    "alternativas": [
      "24 m",
      "26 m",
      "28 m",
      "30 m",
      "32 m"
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "3 metros maior que sua largura",
    "cognitivo": {
      "motivo": "Os valores estão próximos. A checagem conjunta da diferença e da área confirma o par de lados sem estimar pela aparência.",
      "palavraCritica": "3 metros maior que sua largura"
    },
    "comentario": {
      "resolucao": "B. Se a largura é x, o comprimento é x + 3. A área impõe x(x + 3) = 40. Fatorando x² + 3x − 40 = 0, resulta (x − 5)(x + 8) = 0. A solução física é largura 5 e comprimento 8. Somar os quatro lados dá 2(5 + 8) = 26 m.\n\nAlternativa por alternativa:\nA) Errada: Perímetro de 24 m e diferença de 3 m implicam lados 4,5 e 7,5. A área de 33,75 m² não atende ao enunciado.\nB) Certa: As dimensões 5 e 8 têm diferença 3 e produto 40. O dobro de sua soma é 26 m.\nC) Errada: O valor 28 m levaria, com a diferença fixada, a lados 5,5 e 8,5. Esses lados produziriam 46,75 m².\nD) Errada: Com perímetro 30 m, a soma de dois lados vizinhos seria 15. Com a diferença de três, os lados seriam 6 e 9, cuja área é 54 m².\nE) Errada: Perímetro de 32 m significa soma de lados 16. A diferença de 3 m leva a 6,5 e 9,5, com área de 61,75 m².",
      "fundamento": "Fórmulas do retângulo e fatoração de equação quadrática\n\nÁrea é comprimento × largura. Perímetro é 2 × (comprimento + largura). Busque dois fatores positivos de 40 cuja diferença seja 3. O par 5 e 8 permite dispensar a fórmula quadrática. A raiz −8 da equação algébrica não representa uma largura.",
      "macete": "Antes de montar a equação completa, liste os pares de fatores de 40. Se um deles tiver diferença 3, teste a área e calcule o contorno.",
      "erroComum": "Multiplicar as dimensões outra vez daria a área de 40 m². A pergunta pede o contorno, medido em metros.",
      "comoBancaPensa": "Os valores estão próximos. A checagem conjunta da diferença e da área confirma o par de lados sem estimar pela aparência."
    }
  },
  {
    "id": "PCPE-54702",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Geometria plana",
    "subassunto": "Custo fixo e variável sobre área",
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
    "enunciado": "Durante a reforma de uma sala destinada ao setor de investigação de uma delegacia da Polícia Civil do Paraná (PCPR), foi contratada uma empresa para instalar revestimento acústico em uma única parede retangular. O contrato estabelece uma taxa fixa de R$ 120,00 pela mobilização da equipe, acrescida de R$ 45,00 por metro quadrado de revestimento instalado.\n\nSabendo-se que a parede possui 5,2 metros de comprimento e 2,8 metros de altura, sem portas, janelas ou qualquer abertura, assinale a opção que indica o valor total a ser pago pela instalação do revestimento.",
    "alternativas": [
      "R$ 714,80.",
      "R$ 774,40.",
      "R$ 775,20.",
      "R$ 782,60.",
      "R$ 806,40."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "valor total a ser pago",
    "cognitivo": {
      "motivo": "Os distratores próximos tornam a casa dos centavos relevante. Mantenha 14,56 até concluir a multiplicação.",
      "palavraCritica": "valor total a ser pago"
    },
    "comentario": {
      "resolucao": "C. A parede tem área de 5,2 × 2,8 = 14,56 m². A parte variável custa 14,56 × 45 = R$ 655,20. Some a taxa fixa de R$ 120,00 uma única vez e obtenha R$ 775,20 pelo serviço completo.\n\nAlternativa por alternativa:\nA) Errada: Subtrair a mobilização deste total deixaria R$ 594,80 para o revestimento, valor que não corresponde a 14,56 m² ao preço de R$ 45,00.\nB) Errada: A diferença de R$ 0,80 não é de arredondamento. O produto 14,56 × 45 dá exatamente R$ 655,20, que soma R$ 775,20 com a taxa.\nC) Certa: A conta usa área em metros quadrados, preço por metro quadrado e taxa fixa. As parcelas somam R$ 775,20.\nD) Errada: Ao deduzir a taxa desse total, restariam R$ 662,60. A medida de 14,56 m² dá uma cobrança variável de R$ 655,20.\nE) Errada: Esse total deixaria R$ 686,40 pela área. O produto correto de 14,56 por 45 fica R$ 31,20 abaixo desse componente.",
      "fundamento": "Custo afim em função da área e unidade de preço\n\nEscreva C(A) = 120 + 45A, com A em m² e C em reais. Como não há aberturas, A é o produto integral dos lados. Para multiplicar de cabeça, 14,56 × 45 = 14,56 × (40 + 5) = 582,40 + 72,80.",
      "macete": "Marque no enunciado a unidade de cobrança. Reais por metro quadrado indicam multiplicar por área. A taxa fixa entra depois.",
      "erroComum": "Calcular pelo perímetro ou tirar um vão genérico da parede usaria uma unidade ou condição que o contrato não prevê.",
      "comoBancaPensa": "Os distratores próximos tornam a casa dos centavos relevante. Mantenha 14,56 até concluir a multiplicação."
    }
  },
  {
    "id": "PCPE-56512",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Geometria plana",
    "subassunto": "Teorema de Pitágoras e distância",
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
    "enunciado": "Durante uma ocorrência, três equipes da polícia foram posicionadas em pontos distintos formando um triângulo. Dois lados medem 18 m e 24 m, formando entre si um ângulo reto.\n\nA distância entre as outras duas equipes é",
    "alternativas": [
      "28 m.",
      "30 m.",
      "32 m.",
      "34 m.",
      "36 m."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "formando entre si um ângulo reto",
    "cognitivo": {
      "motivo": "A redação esconde o nome hipotenusa em uma descrição de duas equipes. Um esboço confirma imediatamente qual lado calcular.",
      "palavraCritica": "formando entre si um ângulo reto"
    },
    "comentario": {
      "resolucao": "B. Os lados de 18 m e 24 m encontram-se no ângulo reto, então são os catetos. A distância entre seus outros extremos é a hipotenusa c. Pelo teorema de Pitágoras, c² = 18² + 24² = 324 + 576 = 900. A raiz positiva é 30 m.\n\nAlternativa por alternativa:\nA) Errada: O quadrado de 28 é 784, menor que a soma dos quadrados dos catetos. Logo, 28 m não satisfaz a relação.\nB) Certa: Trinta ao quadrado é 900, exatamente a soma de 324 e 576. A distância entre as extremidades livres é 30 m.\nC) Errada: O quadrado de 32 é 1.024, superior à soma de 900. Os catetos dados não correspondem a essa hipotenusa.\nD) Errada: O quadrado de 34 é 1.156. A soma 18² + 24² não atinge esse valor.\nE) Errada: O quadrado de 36 é 1.296. Dobrar o cateto menor não produz a hipotenusa do triângulo indicado.",
      "fundamento": "Teorema de Pitágoras em triângulo retângulo\n\nOs catetos formam o ângulo de 90°, e o lado oposto é a hipotenusa. A conta também pode ser reduzida dividindo os dois catetos por seis. Aparece a razão 3, 4 e 5, de modo que a distância é 6 × 5 = 30 m.",
      "macete": "Identifique os dois lados que tocam o ângulo reto. O segmento pedido liga as extremidades deles, sem passar pelo vértice.",
      "erroComum": "Somar 18 e 24 dá o comprimento de percorrer ambos os catetos. A distância direta é a hipotenusa.",
      "comoBancaPensa": "A redação esconde o nome hipotenusa em uma descrição de duas equipes. Um esboço confirma imediatamente qual lado calcular."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE245);
