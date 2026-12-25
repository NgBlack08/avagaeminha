/* QuestLab v2 · PC-PE · Lote 213 · Matemática
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE213 = [
  {
    "id": "PCPE-7355",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Conjuntos",
    "subassunto": "Partição de conjuntos",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2023,
    "origem": "CEBRASPE 2023, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Uma pesquisa com participantes de uma festa tradicional de Santa Catarina revelou que 320 tinham experimentado a cerveja artesanal X, 200 não experimentaram a cerveja artesanal Y, e 220 tinham experimentado as cervejas artesanais X e Y.\n\nCom base na situação hipotética apresentada, o número de participantes dessa pesquisa que não experimentaram nenhuma dessas duas cervejas artesanais",
    "alternativas": [
      "é inferior ou igual a 50.",
      "é superior a 50 e inferior ou igual a 70.",
      "é superior a 70 e inferior ou igual a 90.",
      "é superior a 90 e inferior ou igual a 110.",
      "é superior a 110."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "não experimentaram nenhuma",
    "cognitivo": {
      "motivo": "Aplicar partição de conjuntos para identificar a grandeza pedida.",
      "palavraCritica": "não experimentaram nenhuma"
    },
    "comentario": {
      "resolucao": "D. Dos 320 que provaram X, 220 também provaram Y. Logo, 100 provaram apenas X. Entre os 200 que não provaram Y, retire esses 100. Sobram 100 que não provaram nenhuma.\n\nX sem Y\n\nAlternativa por alternativa:\nA) Errada: Se ninguém tivesse provado as duas, o cálculo mudaria. Aqui, dos 200 fora de Y, apenas 100 estão só em X. Os outros 100 excedem 50.\nB) Errada: Mesmo no teto de 70, somar os 100 exclusivos de X só explicaria 170 das 200 pessoas fora de Y.\nC) Errada: O limite de 90 deixaria pelo menos dez pessoas sem classificação, pois 100 + 90 = 190.\nD) Certa: A diferença 200 − (320 − 220) = 100 pertence a (90, 110].\nE) Errada: Acima de 110, a soma com os 100 exclusivos de X excederia 210, embora haja apenas 200 fora de Y.",
      "fundamento": "Diferença e interseção de conjuntos\n\nPara conjuntos finitos,  O grupo fora de Y é a união disjunta de quem provou só X com quem não provou nenhuma. Assim, 200 − (320 − 220) = 100.",
      "macete": "Desenhe primeiro a região comum e depois complete a parte exclusiva de X.",
      "erroComum": "Interpretar os 200 como o total de participantes.",
      "comoBancaPensa": "O total da pesquisa é dispensável porque o grupo procurado está inteiramente fora de Y."
    }
  },
  {
    "id": "PCPE-62675",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Números inteiros",
    "subassunto": "Critérios de divisibilidade",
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
    "enunciado": "Considerando-se que m representa um algarismo, o número 3m133m432 será divisível por 18 para",
    "alternativas": [
      "m = 1",
      "m = 4",
      "m = 5",
      "m = 7",
      "m = 8"
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "divisível por 18",
    "cognitivo": {
      "motivo": "Aplicar critérios de divisibilidade para identificar a grandeza pedida.",
      "palavraCritica": "divisível por 18"
    },
    "comentario": {
      "resolucao": "B. O último algarismo é 2, logo a divisibilidade por 2 já está garantida. Os algarismos fixos somam 19. Como m aparece duas vezes, 19 + 2m deve ser múltiplo de 9.\n\nComo m é um algarismo, a soma varia de 19 até 37. Entre esses limites só há os múltiplos 27 e 36. O segundo é par, mas 19 mais o dobro de um inteiro é sempre ímpar. Portanto, resta resolver 2m = 8.\n\nAlternativa por alternativa:\nA) Errada: Para m = 1 a soma é 21, que deixa resto 3.\nB) Certa: Para m = 4 a soma é 27, múltiplo de 9.\nC) Errada: Para m = 5 a soma é 29, que deixa resto 2.\nD) Errada: Para m = 7 a soma é 33, que deixa resto 6.\nE) Errada: Para m = 8 a soma é 35, uma unidade abaixo de 36.",
      "fundamento": "Divisibilidade por fatores coprimos\n\nO fator 9 pode ser testado pela soma dos dígitos porque 10 deixa resto 1 na divisão por 9. O valor m = 4 dá 19 + 8 = 27. Como 18 = 2 × 9 e 2 e 9 são coprimos, o número deve ser par e ter soma de algarismos divisível por 9.",
      "macete": "Entre 19 e 37, procure um múltiplo ímpar de 9. Só 27 serve.",
      "erroComum": "Somar m uma única vez.",
      "comoBancaPensa": "A repetição do mesmo algarismo produz o termo 2m e permite eliminar 36 por paridade."
    }
  },
  {
    "id": "PCPE-62674",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Números inteiros",
    "subassunto": "Saldo de uma transação",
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
    "enunciado": "Para ensinar números inteiros, uma professora criou um jogo em que são distribuídos chocolates aos alunos. Cada aluno deve colocar o preço que quiser no chocolate e vender para outro colega; o dinheiro se chama dinmat e só existem notas de 5 e 9 dinmats. Nesse caso, se um aluno vender um chocolate por 107 dinmats, então ele poderá receber",
    "alternativas": [
      "17 notas de 5 dinmats e 2 notas de 9 dinmats.",
      "24 notas de 9 dinmats e devolver 18 notas de 5 dinmats de troco.",
      "5 notas de 5 dinmats e 9 notas de 9 dinmats.",
      "33 notas de 5 dinmats e devolver 6 notas de 5 dinmats de troco.",
      "18 notas de 9 dinmats e devolver 11 notas de 5 dinmats de troco."
    ],
    "gabarito": "E",
    "pegadinha": "troca-numerica",
    "palavraChave": "devolver",
    "cognitivo": {
      "motivo": "Aplicar saldo de uma transação para identificar a grandeza pedida.",
      "palavraCritica": "devolver"
    },
    "comentario": {
      "resolucao": "E. Calcule quanto fica com o vendedor. Some as notas recebidas e desconte o valor devolvido. A quinta proposta entrega 162 e exige troco de 55, deixando exatamente 107.\n\nAtribua sinal positivo às notas entregues e negativo às devolvidas. Outra conferência é partir do preço e somar o troco. Quem recebeu 162 e vendeu por 107 precisa devolver 162 − 107 = 55, exatamente onze notas de cinco.\n\nAlternativa por alternativa:\nA) Errada: 17 × 5 + 2 × 9 = 103. Faltam 4.\nB) Errada: 24 × 9 − 18 × 5 = 126. Sobram 19.\nC) Errada: 5 × 5 + 9 × 9 = 106. Falta 1.\nD) Errada: 33 × 5 − 6 × 5 = 135. Sobram 28.\nE) Certa: 18 × 9 − 11 × 5 = 162 − 55 = 107.",
      "fundamento": "Equação do pagamento líquido\n\nNa compra correta o dinheiro que entra no caixa menos o que sai deve valer 107. A igualdade 9 × 18 − 5 × 11 = 107 satisfaz essa condição. Preço = valor recebido − troco. Cada parcela é a quantidade de notas multiplicada pelo valor de cada nota.",
      "macete": "Atribua sinal negativo ao dinheiro que sai da mão do vendedor.",
      "erroComum": "Somar o troco ao pagamento.",
      "comoBancaPensa": "O verbo devolver muda a operação. O número de notas sozinho não expressa o valor pago."
    }
  },
  {
    "id": "PCPE-66504",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Números racionais",
    "subassunto": "Comparação de frações",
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
    "enunciado": "Os números racionais A = 335/179, B = 432/231 e C = 367/196 satisfazem a ordem",
    "alternativas": [
      "A < C < B.",
      "B < C < A.",
      "B < A < C.",
      "C < B < A.",
      "C < A < B."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "ordem",
    "cognitivo": {
      "motivo": "Aplicar comparação de frações para identificar a grandeza pedida.",
      "palavraCritica": "ordem"
    },
    "comentario": {
      "resolucao": "C. Compare B com A por multiplicação cruzada. Como 432 × 179 = 77.328 e 335 × 231 = 77.385, B < A. Agora compare A com C. Como 335 × 196 = 65.660 e 367 × 179 = 65.693, A < C.\n\nEscolha A como referência para poupar uma comparação. A diferença entre os produtos é pequena perto de cada produto, por isso arredondar os três quocientes antes de ordená-los pode produzir um empate artificial. A transitividade resolve B contra C.\n\nAlternativa por alternativa:\nA) Errada: B não pode ocupar o último lugar. O produto 432 × 179 é 57 unidades menor que 335 × 231, portanto B vem antes de A.\nB) Errada: C não pode ficar entre B e A, pois o produto referente a C supera o de A por 33.\nC) Certa: Os sinais de A − B e C − A são positivos. Pela transitividade, B < A < C.\nD) Errada: O encadeamento exige C < A, em conflito com 65.693 > 65.660 na comparação cruzada.\nE) Errada: Além de trocar A e C, coloca A antes de B, apesar de 77.385 > 77.328.",
      "fundamento": "Produto cruzado de razões positivas\n\nAs diferenças dos produtos cruzados são 77.385 − 77.328 = 57 e 65.693 − 65.660 = 33. Os dois sinais positivos confirmam A − B > 0 e C − A > 0. Com b e d positivos, a/b < c/d equivale a ad < bc. Multiplicar por bd preserva o sentido da desigualdade.",
      "macete": "Use A como referência para as duas comparações.",
      "erroComum": "Arredondar os três quocientes para 1,87 e concluir que são iguais.",
      "comoBancaPensa": "A pequena diferença entre as frações exige comparação exata."
    }
  },
  {
    "id": "PCPE-66506",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Números racionais",
    "subassunto": "Frações sucessivas",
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
    "enunciado": "Nessa situação hipotética, o recurso reservado para os Poderes Legislativo e Judiciário será de",
    "alternativas": [
      "70 milhões de reais.",
      "350 milhões de reais.",
      "420 milhões de reais.",
      "770 milhões de reais.",
      "490 milhões de reais."
    ],
    "gabarito": "E",
    "pegadinha": "troca-numerica",
    "palavraChave": "Legislativo e Judiciário",
    "cognitivo": {
      "motivo": "Aplicar frações sucessivas para identificar a grandeza pedida.",
      "palavraCritica": "Legislativo e Judiciário"
    },
    "comentario": {
      "resolucao": "E. Em milhões, chame o total de T. O Executivo recebe 5T/12 e o Legislativo recebe T/12. Juntos, ficam com T/2. O Judiciário recebe o restante, T/2, que também vale T/4 + 210. Portanto T = 840. Legislativo e Judiciário somam 70 + 420 = 490 milhões.\n\nSubstitua o total obtido. As três parcelas valem 350, 70 e 420 milhões. A metade da soma das duas primeiras é 210. Acrescentar os 210 milhões fixos devolve os 420 do Judiciário.\n\nAlternativa por alternativa:\nA) Errada: 70 milhões correspondem só ao Legislativo.\nB) Errada: 350 milhões são a parcela do Executivo.\nC) Errada: 420 milhões cabem ao Judiciário isoladamente.\nD) Errada: 770 milhões somam Executivo e Judiciário.\nE) Certa: 490 milhões equivalem ao total de 840 menos os 350 do Executivo.",
      "fundamento": "Equação linear de partilha\n\nA soma das parcelas recompõe T. Como 5T/12 + T/12 = T/2, a outra metade é T/4 + 210. O total vale 840 milhões. L = (1/5)(5T/12) = T/12. J = (E + L)/2 + 210. De T/2 = T/4 + 210 resulta T/4 = 210.",
      "macete": "Converta as três parcelas para a mesma base antes de somar.",
      "erroComum": "Calcular um quinto do orçamento total para o Legislativo.",
      "comoBancaPensa": "As alternativas trazem valores intermediários corretos. O comando exige a soma de dois poderes específicos."
    },
    "textoApoio": "Foi reservada, na lei orçamentária do estado de Santa Catarina, uma verba para aumento dos servidores do Poder Executivo, do Poder Legislativo e do Poder Judiciário. O Poder Executivo receberá a parte que corresponde a 5/12 do total reservado, enquanto ao Poder Legislativo caberá o montante de 1/5 de toda a verba reservada para o Poder Executivo. Para o Poder Judiciário a parte reservada no orçamento é metade da soma do total reservado para os Poderes Executivo e Legislativo acrescida de 210 milhões de reais."
  },
  {
    "id": "PCPE-67056",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Números racionais",
    "subassunto": "Fração complementar",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2011,
    "origem": "CEBRASPE 2011, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Considere que, das correspondências que um carteiro deveria entregar em determinado dia, 5/8 foram entregues pela manhã, 1/5 à tarde e 14 ficaram para ser entregues no dia seguinte. Nessa situação, a quantidade de correspondências entregue pelo carteiro naquele dia foi igual a",
    "alternativas": [
      "98.",
      "112.",
      "26.",
      "66.",
      "82."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "entregue naquele dia",
    "cognitivo": {
      "motivo": "Aplicar fração complementar para identificar a grandeza pedida.",
      "palavraCritica": "entregue naquele dia"
    },
    "comentario": {
      "resolucao": "D. A fração entregue é 5/8 + 1/5 = 33/40. Restaram 7/40, equivalentes a 14 cartas. Cada quadragésimo vale duas cartas. Logo, foram entregues 33 × 2 = 66.\n\nRecupere os lotes separados usando 80 como base. O primeiro contém 50 cartas e o segundo, 16. A soma com as 14 restantes recompõe 80. A segunda fração incide sobre o total original, por isso se usa o mesmo denominador nas duas parcelas.\n\nAlternativa por alternativa:\nA) Errada: 98 cartas entregues dariam um total de 112, cujo saldo de 7/40 não é 14.\nB) Errada: 112 ultrapassa o total de 80 cartas.\nC) Errada: 26 entregues implicariam um total de 40 e saldo de apenas 7 pela proporção.\nD) Certa: 50 pela manhã e 16 à tarde somam 66.\nE) Errada: 82 supera o total inicial de 80.",
      "fundamento": "Complemento da soma de frações\n\nSe uma fração f foi entregue, o saldo é (1 − f)T. Aqui 1 − 25/40 − 8/40 = 7/40. Se 7T/40 = 14, então T = 80. A entrega é T − 14 = 66.",
      "macete": "Associe as 14 cartas à parte que sobrou.",
      "erroComum": "Aplicar o quinto da tarde apenas sobre o saldo da manhã.",
      "comoBancaPensa": "As duas frações se referem à quantidade original e a pergunta exclui as cartas do dia seguinte."
    }
  },
  {
    "id": "PCPE-66505",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Grandezas e medidas",
    "subassunto": "Velocidade média e conversão de tempo",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2006,
    "origem": "CEBRASPE 2006, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Um carro percorreu a distância de 955 km em 3 dias. No primeiro dia, percorreu 1/5 dessa distância. No segundo dia, percorreu o dobro da distância percorrida no primeiro. No terceiro dia, para percorrer o restante da distância à velocidade constante de 80 km/h, o carro gastou",
    "alternativas": [
      "4 h 30 min 40 s.",
      "4 h 46 min 30 s.",
      "4 h 48 min 30 s.",
      "4 h 50 min 40 s."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "terceiro dia",
    "cognitivo": {
      "motivo": "Aplicar velocidade média e conversão de tempo para identificar a grandeza pedida.",
      "palavraCritica": "terceiro dia"
    },
    "comentario": {
      "resolucao": "B. O carro percorreu 191 km no primeiro dia e 382 km no segundo. Faltaram 382 km. Dividindo por 80 km/h, obtemos 4,775 h. A parte decimal corresponde a 46,5 minutos, ou 46 minutos e 30 segundos.\n\nConfira o trajeto em três partes. Nas quatro horas inteiras o carro cobre 320 km. Em 46 minutos percorre 80 × 46/60 km e nos 30 segundos finais mais 80/120 km. As duas últimas parcelas somam exatamente os 62 km que faltavam.\n\nAlternativa por alternativa:\nA) Errada: Em 4 h 30 min 40 s o carro percorre aproximadamente 360,89 km.\nB) Certa: 4 h 46 min 30 s equivalem a 4,775 h, suficientes para 382 km.\nC) Errada: Dois minutos extras acrescentam cerca de 2,67 km.\nD) Errada: O tempo excede o necessário em 4 min 10 s.",
      "fundamento": "Movimento uniforme e sistema sexagesimal\n\nEm velocidade constante, a distância em quilômetros é o produto da velocidade em km/h pelo tempo em horas. A divisão 382/80 fornece 4,775. t = d/v. Para converter a parte fracionária, 0,775 × 60 = 46,5 min e 0,5 × 60 = 30 s.",
      "macete": "Multiplique a parte decimal por 60 a cada mudança de unidade.",
      "erroComum": "Interpretar 0,775 hora como 77,5 minutos.",
      "comoBancaPensa": "O segundo e o terceiro dias têm a mesma distância porque 1 − 1/5 − 2/5 = 2/5."
    }
  },
  {
    "id": "PCPE-7309",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Porcentagem",
    "subassunto": "Porcentagens sucessivas",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2023,
    "origem": "CEBRASPE 2023, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Uma pesquisa revelou que 45% dos policiais militares de Santa Catarina haviam sido surfistas e, entre esses policiais militares surfistas, 30% deles construíam suas próprias pranchas de surfe. Com base nessa situação hipotética, é correto afirmar que a porcentagem de policiais militares de Santa Catarina que tinham sido surfistas e que construíram as suas próprias pranchas de surfe é",
    "alternativas": [
      "inferior a 10%.",
      "superior a 11% e inferior a 16%.",
      "superior a 17% e inferior a 21%.",
      "superior a 21% e inferior a 29%.",
      "superior a 30%."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "entre esses policiais",
    "cognitivo": {
      "motivo": "Aplicar porcentagens sucessivas para identificar a grandeza pedida.",
      "palavraCritica": "entre esses policiais"
    },
    "comentario": {
      "resolucao": "B. Em um grupo proporcional de 1.000 policiais, 450 foram surfistas. Desses, 30% fabricaram a própria prancha. São 135 pessoas em 1.000, ou 13,5%.\n\nO segundo percentual usa uma base menor. De cada mil pessoas, 550 sequer pertencem ao primeiro grupo. Das 450 restantes, 315 não fizeram a própria prancha. A conta por exclusão dá 1.000 − 550 − 315 = 135, confirmando o produto.\n\nAlternativa por alternativa:\nA) Errada: Em mil policiais, menos de 10% exigiria menos de 100 fabricantes. A contagem chega a 135.\nB) Certa: Os limites de 11% e 16% correspondem a 110 e 160 pessoas por mil, e 135 fica estritamente entre eles.\nC) Errada: Seriam necessários mais de 170 fabricantes por mil. Faltam 35 até para atingir o limite inferior.\nD) Errada: A faixa começa acima de 210 pessoas em mil, 75 a mais que a contagem obtida.\nE) Errada: Trinta por cento se aplica só aos 450 surfistas. Usar mil como base para os 30% produziria 300 fabricantes.",
      "fundamento": "Produto de proporções condicionais\n\nPara um subgrupo B de A, a participação de B no total é a fração de A no total multiplicada pela fração de B dentro de A. 0,45 × 0,30 = 0,135 = 13,5%.",
      "macete": "Leia “entre esses” como uma mudança de base.",
      "erroComum": "Aplicar 30% ao efetivo inteiro.",
      "comoBancaPensa": "A segunda taxa descreve um subconjunto dos surfistas."
    }
  },
  {
    "id": "PCPE-7284",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Porcentagem",
    "subassunto": "Variação do preço unitário",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2023,
    "origem": "CEBRASPE 2023, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Inicialmente, um pacote com 700 gramas de certo tipo de biscoito era vendido por R$ 5,00. Após algum tempo, a quantidade de biscoitos no pacote foi reduzida pelo fabricante para 500 gramas, tendo sido mantido o preço de R$ 5,00. Mais algum tempo depois, o preço do pacote de 500 gramas foi reajustado para R$ 7,00.\nNessa situação, após a última operação descrita, o aumento real, em porcentagem, pago pelo consumidor em relação aos preços praticados antes da primeira operação foi",
    "alternativas": [
      "inferior a 35%.",
      "superior a 35% e inferior a 50%.",
      "superior a 90%.",
      "superior a 50% e inferior a 75%.",
      "superior a 75% e inferior a 90%."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "aumento real",
    "cognitivo": {
      "motivo": "Aplicar variação do preço unitário para identificar a grandeza pedida.",
      "palavraCritica": "aumento real"
    },
    "comentario": {
      "resolucao": "C. Compare preços para a mesma massa. Antes, 700 g custavam R$ 5,00. No fim, 700 g custariam 7 × 700/500 = R$ 9,80. O acréscimo de R$ 4,80 equivale a 96% dos R$ 5,00 iniciais.\n\nFaça a comparação também por quilo. Antes o quilo custava 5/0,7, aproximadamente R$ 7,14. Depois custa 7/0,5 = R$ 14,00. A razão exata é 1,96. Desconte a unidade que representa o preço antigo antes de converter o aumento em percentual.\n\nAlternativa por alternativa:\nA) Errada: Só mudar o preço de 5 para 7 elevaria o custo em 2/5 = 40%, acima de 35%, mesmo antes da redução da massa.\nB) Errada: A faixa contém os 40% do preço da embalagem, mas a comparação por grama ainda exige multiplicar por 700/500.\nC) Certa: Para a mesma massa, R$ 9,80 superam os R$ 9,50 que já representariam aumento de 90%.\nD) Errada: No teto de 75%, os 700 g custariam R$ 5 × 1,75 = R$ 8,75, abaixo dos R$ 9,80.\nE) Errada: Somar os dois acréscimos de 40% omite o efeito combinado de 0,4 × 0,4 = 0,16. O produto dos fatores leva o aumento a 96%.",
      "fundamento": "Variação relativa de uma razão\n\nSe u é preço por unidade de massa, o reajuste é (u final − u inicial)/u inicial. O preço cresce por fator 7/5 e a massa cai para 5/7 da anterior. (7/500) ÷ (5/700) = 1,96. A variação é (1,96 − 1) × 100% = 96%.",
      "macete": "Fixe o peso antes de comparar preços.",
      "erroComum": "Considerar apenas o preço impresso na embalagem.",
      "comoBancaPensa": "A primeira alteração eleva o preço por grama mesmo com o preço do pacote constante."
    }
  },
  {
    "id": "PCPE-69724",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Razão e proporção",
    "subassunto": "Divisão proporcional",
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
    "enunciado": "Considerando que um fármaco seja composto por duas substâncias, A e B, sendo a razão entre a quantidade da substância A e a quantidade da substância B igual a 2:3, assinale a opção em que é corretamente citada a quantidade da substância A presente em 150 g do fármaco.",
    "alternativas": [
      "50 g",
      "60 g",
      "66,6 g",
      "90 g",
      "100 g"
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "razão entre A e B",
    "cognitivo": {
      "motivo": "Aplicar divisão proporcional para identificar a grandeza pedida.",
      "palavraCritica": "razão entre A e B"
    },
    "comentario": {
      "resolucao": "B. A mistura tem duas partes de A e três de B. Cada uma das cinco partes pesa 150 ÷ 5 = 30 g. A ocupa duas partes, totalizando 60 g.\n\nA razão 2/3 compara A com B. Já a fração solicitada compara A com A + B. Confira o resultado por multiplicação cruzada. Para 60 g e 90 g, os produtos 3 × 60 e 2 × 90 coincidem em 180 e as massas somam 150 g.\n\nAlternativa por alternativa:\nA) Errada: 50 g seriam um terço da mistura.\nB) Certa: 60 g de A e 90 g de B preservam a razão 2 para 3.\nC) Errada: 66,6 g deixariam 83,4 g de B, em razão próxima de 4 para 5.\nD) Errada: 90 g correspondem a B.\nE) Errada: 100 g resultam de aplicar 2/3 ao total, embora o denominador 3 represente B.",
      "fundamento": "Normalização dos pesos de uma mistura\n\nCom massas proporcionais a a e b, a parcela do primeiro componente é a/(a + b) do total. A/(A + B) = 2/(2 + 3) = 2/5. Assim, A = 150 × 2/5 = 60 g.",
      "macete": "Some os termos da razão para dividir o total.",
      "erroComum": "Usar a razão entre componentes como fração da mistura.",
      "comoBancaPensa": "A referência muda de B para a massa inteira do composto."
    }
  },
  {
    "id": "PCPE-69727",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Razão e proporção",
    "subassunto": "Razão com diferença conhecida",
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
    "enunciado": "Marta, Maria e Márcia uniram suas economias, que totalizaram R$ 107,00, e saíram de casa para comprar sorvete. Sabe-se que a razão entre o valor levado por Marta e o valor levado por Maria é igual a 4/7 e que a diferença entre os valores dessas duas é igual a R$ 15,00. Na situação hipotética apresentada, o valor que Márcia levou é igual a",
    "alternativas": [
      "R$ 20,00.",
      "R$ 35,00.",
      "R$ 47,00.",
      "R$ 52,00.",
      "R$ 64,00."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "diferença entre os valores",
    "cognitivo": {
      "motivo": "Aplicar razão com diferença conhecida para identificar a grandeza pedida.",
      "palavraCritica": "diferença entre os valores"
    },
    "comentario": {
      "resolucao": "D. Marta tem 4 partes e Maria tem 7. A diferença de 3 partes vale R$ 15, então cada parte vale R$ 5. As duas levaram R$ 20 e R$ 35. Para Márcia sobraram R$ 107 − R$ 55 = R$ 52.\n\nA diferença de R$ 15 é o dado que fixa a escala das contribuições. Depois de separar a terceira pessoa, confira as duas condições. A razão 20/35 simplifica para 4/7 e a soma 20 + 35 + 52 recupera exatamente os R$ 107.\n\nAlternativa por alternativa:\nA) Errada: R$ 20 é a contribuição de Marta.\nB) Errada: R$ 35 é a contribuição de Maria.\nC) Errada: R$ 47 deixariam R$ 60 para as duas primeiras, que somam R$ 55.\nD) Certa: R$ 52 completam o total com R$ 20 e R$ 35.\nE) Errada: R$ 64 deixariam apenas R$ 43 para Marta e Maria.",
      "fundamento": "Fator comum de proporcionalidade\n\nSe duas parcelas são ax e bx, com b maior que a, a diferença entre elas vale (b − a)x. 7x − 4x = 15, logo x = 5. A terceira parcela vale 107 − 11x = 52.",
      "macete": "Use a diferença para descobrir o valor de uma parte.",
      "erroComum": "Dividir o total de três pessoas nas onze partes das duas primeiras.",
      "comoBancaPensa": "Os nomes parecidos facilitam a troca entre o valor intermediário e a resposta."
    }
  },
  {
    "id": "PCPE-62676",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Razão e proporção",
    "subassunto": "Rateio diretamente proporcional",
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
    "enunciado": "Uma prefeitura distribui mensalmente uma gratificação total de R$ 46.800 entre três servidores dos setores de cadastro, fiscalização e arrecadação. O servidor do setor de cadastro analisa um processo a mais que o servidor do setor de fiscalização, e o servidor do setor de fiscalização analisa dois processos a mais que o servidor do setor de arrecadação. Juntos, os três servidores analisam 26 processos por semana, sendo o valor da gratificação de cada um diretamente proporcional à quantidade de processos analisados semanalmente. Nessa situação hipotética, os valores recebidos pelo servidor do setor de cadastro, pelo servidor do setor de fiscalização e pelo servidor do setor de arrecadação são, respectivamente, iguais a",
    "alternativas": [
      "R$ 18.600, R$ 15.600, e R$ 12.600.",
      "R$ 17.600, R$ 16.000, e R$ 13.200.",
      "R$ 18.000, R$ 16.200, e R$ 12.600.",
      "R$ 20.000, R$ 15.000 e R$ 11.800.",
      "R$ 17.000, R$ 16.800, e R$ 13.000."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "diretamente proporcional",
    "cognitivo": {
      "motivo": "Aplicar rateio diretamente proporcional para identificar a grandeza pedida.",
      "palavraCritica": "diretamente proporcional"
    },
    "comentario": {
      "resolucao": "C. Se arrecadação analisa x processos, fiscalização analisa x + 2 e cadastro, x + 3. A soma 3x + 5 = 26 dá x = 7. Cada unidade de produção semanal corresponde a R$ 46.800 ÷ 26 = R$ 1.800 da gratificação mensal.\n\nConfira os pesos antes de aplicar o dinheiro. Dez, nove e sete processos dão 26. Multiplicar cada peso por 1.800 produz 18.000, 16.200 e 12.600 reais. Somando as cotas, todo o orçamento é distribuído sem sobra.\n\nAlternativa por alternativa:\nA) Errada: As diferenças iguais de R$ 3.000 não refletem os intervalos de um e dois processos.\nB) Errada: O primeiro intervalo é de R$ 1.600, abaixo do valor de um processo.\nC) Certa: Multiplicando 10, 9 e 7 por R$ 1.800, obtemos R$ 18.000, R$ 16.200 e R$ 12.600.\nD) Errada: O cadastro supera a fiscalização em R$ 5.000, embora tenha apenas um processo a mais.\nE) Errada: A diferença inicial de R$ 200 não corresponde a um processo.",
      "fundamento": "Partilha ponderada pela produção\n\nPara produção p e produção total P, a cota de um setor é o orçamento multiplicado por p/P. O valor por processo é 46.800/26 = 1.800. A distribuição segue 10 : 9 : 7. Cada parcela é o total multiplicado pelo respectivo peso e dividido por 26.",
      "macete": "Comece pelo setor com menos processos e inverta a ordem ao apresentar os valores.",
      "erroComum": "Somar apenas uma unidade ao menor valor para definir o cadastro.",
      "comoBancaPensa": "Todas as opções somam o orçamento. A diferença entre as parcelas revela a proporção."
    }
  },
  {
    "id": "PCPE-68142",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Razão e proporção",
    "subassunto": "Rateio por número de alunos",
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
    "enunciado": "Três escolas, A, B e C, receberão verba da prefeitura para serem reformadas. O montante que cada escola receberá é diretamente proporcional à quantidade de alunos na escola: na escola A, há 250 alunos; na escola B, 400 alunos; e na escola C, 350 alunos. A verba que a prefeitura disponibilizou para as reformas é de R$ 84.000.\n\nNessa situação hipotética, o montante que a escola C receberá será de",
    "alternativas": [
      "R$ 33.600.",
      "R$ 29.400.",
      "R$ 21.000.",
      "R$ 28.000.",
      "R$ 24.000."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "escola C",
    "cognitivo": {
      "motivo": "Aplicar rateio por número de alunos para identificar a grandeza pedida.",
      "palavraCritica": "escola C"
    },
    "comentario": {
      "resolucao": "B. As escolas reúnem 250 + 400 + 350 = 1.000 alunos. A escola C atende 35% deles e recebe 0,35 × R$ 84.000 = R$ 29.400.\n\nCalcule as outras cotas para testar o resultado. A recebe 250 × 84 = 21.000 reais e B recebe 400 × 84 = 33.600 reais. Juntas consomem 54.600 reais. O saldo de 84.000 − 54.600 coincide com o valor destinado à escola C.\n\nAlternativa por alternativa:\nA) Errada: R$ 33.600 correspondem aos 400 alunos da escola B.\nB) Certa: 350 alunos multiplicados por R$ 84 resultam em R$ 29.400.\nC) Errada: R$ 21.000 correspondem aos 250 alunos da escola A.\nD) Errada: R$ 28.000 seriam uma divisão igual pelas três escolas.\nE) Errada: R$ 24.000 equivalem a 2/7 do total, fração diferente de 350/1.000.",
      "fundamento": "Cota uniforme por matrícula\n\nUma alocação proporcional mantém constante a razão verba/alunos. A fração de C é 350/1.000 = 0,35. A verba por aluno é constante e vale 84.000 ÷ 1.000 = 84 reais.",
      "macete": "Calcule o valor por aluno e multiplique pela matrícula de C.",
      "erroComum": "Dividir o orçamento igualmente pelo número de escolas.",
      "comoBancaPensa": "Duas alternativas usam valores corretos para as outras escolas. Confira a letra solicitada."
    }
  },
  {
    "id": "PCPE-62677",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Razão e proporção",
    "subassunto": "Divisão diretamente proporcional",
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
    "enunciado": "Três auditores, A, B e C, estão trabalhando juntos em um projeto e estimam gastar nele um tempo total de t horas. Eles combinaram que o tempo durante o qual cada servidor irá se dedicar ao projeto, do total t, deve ser diretamente proporcional ao tempo de serviço de cada um deles. Sabe-se que o tempo de serviço do auditor A é o dobro do tempo de serviço do auditor B. Além disso, o tempo de serviço do auditor C é 1/3 do tempo do servidor B. Nessa situação hipotética, o tempo durante o qual o servidor B deverá se dedicar ao projeto é igual a",
    "alternativas": [
      "30% de t.",
      "33% de t.",
      "42% de t.",
      "50% de t.",
      "84% de t."
    ],
    "gabarito": "A",
    "pegadinha": "troca-numerica",
    "palavraChave": "tempo de serviço",
    "cognitivo": {
      "motivo": "Aplicar divisão diretamente proporcional para identificar a grandeza pedida.",
      "palavraCritica": "tempo de serviço"
    },
    "comentario": {
      "resolucao": "A. Tome 3 unidades de tempo de serviço para B. Então A tem 6 e C tem 1. São 10 unidades ao todo. Como a dedicação segue essa mesma proporção, B assume 3 das 10 partes do projeto.\n\nAtribua provisoriamente 100 horas ao projeto. Os pesos impõem 60 horas a A, 30 a B e 10 a C. A soma fecha em 100 e as relações de dobro e triplo continuam válidas. Mudar a duração do projeto altera as horas, preservando as porcentagens.\n\nAlternativa por alternativa:\nA) Certa: 3/10 de t equivale a 30% de t.\nB) Errada: 33% aproxima uma divisão igual e ignora os pesos diferentes.\nC) Errada: 42% para B exigiriam 84% para A, ultrapassando o total antes mesmo de incluir C.\nD) Errada: Se B recebesse metade, A já exigiria o total sozinho.\nE) Errada: Com B em 84%, A precisaria de 168% do total.",
      "fundamento": "Invariância das razões por mudança de escala\n\nMultiplicar todos os pesos pelo mesmo fator positivo preserva as frações de cada participante. O fator três elimina o denominador de 1/3. A : B : C = 2 : 1 : 1/3 = 6 : 3 : 1. Logo, B = 3t/(6 + 3 + 1).",
      "macete": "Escolha para B um múltiplo de três e elimine a fração.",
      "erroComum": "Tomar a fração de C em relação a B como parcela do projeto.",
      "comoBancaPensa": "O tempo de B serve de referência para comparar os servidores. A porcentagem pedida usa a soma dos três pesos."
    }
  },
  {
    "id": "PCPE-68144",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Razão e proporção",
    "subassunto": "Produtividade e tempo",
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
    "enunciado": "Um servidor deve digitalizar 72.000 documentos de uma página cada. Os documentos a serem digitalizados devem ser distribuídos em 3 máquinas digitalizadoras com velocidades de digitalização diferentes. Para digitalizar a mesma quantidade de documentos, uma das máquinas menos rápidas gasta o triplo do tempo da mais rápida, enquanto a outra gasta seis vezes o tempo da máquina mais rápida.\n\nNessa situação, para que as três máquinas, funcionando simultaneamente, demorem o mesmo tempo para digitalizar os 72.000 documentos, devem ser colocados na máquina mais rápida",
    "alternativas": [
      "8.000 documentos.",
      "16.000 documentos.",
      "24.000 documentos.",
      "32.000 documentos.",
      "48.000 documentos."
    ],
    "gabarito": "E",
    "pegadinha": "troca-numerica",
    "palavraChave": "mesmo tempo",
    "cognitivo": {
      "motivo": "Aplicar produtividade e tempo para identificar a grandeza pedida.",
      "palavraCritica": "mesmo tempo"
    },
    "comentario": {
      "resolucao": "E. Enquanto a máquina mais rápida digitaliza 6 páginas, as demais fazem 2 e 1. Para terminar juntas, elas precisam receber lotes na razão 6 : 2 : 1. Cada uma das nove partes vale 8.000 documentos.\n\nDivida as cargas pelas velocidades relativas. Os quocientes 48.000/6, 16.000/2 e 8.000/1 coincidem em 8.000. Essa igualdade é o teste de término simultâneo.\n\nAlternativa por alternativa:\nA) Errada: 8.000 é a carga da máquina mais lenta.\nB) Errada: 16.000 correspondem à máquina intermediária.\nC) Errada: 24.000 por máquina igualariam as cargas apesar das velocidades distintas.\nD) Errada: Com 32.000 na mais rápida, as demais processariam juntas só 16.000 no mesmo tempo, deixando 24.000 documentos pendentes, um terço do total.\nE) Certa: 48.000 na mais rápida, 16.000 na intermediária e 8.000 na mais lenta completam o serviço simultaneamente.",
      "fundamento": "Vazão de trabalho e partilha proporcional\n\nNo mesmo intervalo, a quantidade produzida é proporcional à taxa de cada máquina. Logo a maior recebe 6/9 de 72.000. Para um lote fixo, velocidade = quantidade ÷ tempo. As velocidades relativas são 1, 1/3 e 1/6. A maior representa 6/9 do total.",
      "macete": "Inverta os tempos para obter as velocidades.",
      "erroComum": "Atribuir à máquina que demora seis vezes mais o maior lote.",
      "comoBancaPensa": "O enunciado primeiro fixa a quantidade para comparar tempos. Na distribuição final, fixa o tempo para comparar quantidades."
    }
  },
  {
    "id": "PCPE-68143",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Razão e proporção",
    "subassunto": "Rateio com base percentual comum",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2018,
    "origem": "CEBRASPE 2018, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "A quantia de R$ 360.000 deverá ser repassada às escolas A, B e C para complemento da merenda escolar. A distribuição será em partes diretamente proporcionais às quantidades de alunos de cada escola. Sabe-se que a escola A tem 20% a mais de alunos que a escola B e que a escola C tem 20% a menos de alunos que a escola B. Nesse caso, a escola A deverá receber",
    "alternativas": [
      "R$ 140.000.",
      "R$ 144.000.",
      "R$ 168.000.",
      "R$ 192.000.",
      "R$ 216.000."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "20% a mais",
    "cognitivo": {
      "motivo": "Aplicar rateio com base percentual comum para identificar a grandeza pedida.",
      "palavraCritica": "20% a mais"
    },
    "comentario": {
      "resolucao": "B. Use 100 como índice de matrículas da escola B. A terá índice 120 e C terá 80. Como a soma é 300, A tem 120/300 = 40% dos alunos e recebe 40% de R$ 360.000.\n\nOs acréscimos e reduções de 20% têm a mesma referência B e se compensam na soma. Assim, B corresponde à média das três verbas. A deve receber R$ 24.000 acima dessa média e C deve receber o mesmo valor abaixo dela.\n\nAlternativa por alternativa:\nA) Errada: R$ 140.000 ficam R$ 4.000 abaixo da parcela de 40%.\nB) Certa: R$ 144.000 são 1,2 vez a verba de B, que é R$ 120.000.\nC) Errada: R$ 168.000 excedem em 40% a parcela de B.\nD) Errada: R$ 192.000 superam a metade do orçamento, embora A tenha menos alunos que B e C juntas.\nE) Errada: R$ 216.000 equivalem a 60% do total, parcela conjunta de B e C.",
      "fundamento": "Distribuição por índices relativos\n\nEm um rateio, cada índice é dividido pela soma dos índices. O peso 120 de A representa 120/300 do orçamento. 1,2B + B + 0,8B = 3B = 360.000. Assim, A = 1,2 × 120.000 = 144.000 reais.",
      "macete": "Os dois ajustes de 20% se compensam porque usam a mesma referência.",
      "erroComum": "Calcular o acréscimo de 20% sobre a verba total.",
      "comoBancaPensa": "A comparação é com a escola B. O peso de A deve ser dividido pela soma dos três pesos."
    }
  },
  {
    "id": "PCPE-68146",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Razão e proporção",
    "subassunto": "Divisão proporcional em dois trechos",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2011,
    "origem": "CEBRASPE 2011, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "O trajeto de 5 km percorrido por um carteiro é formado por 2 trechos. Sabe-se que os comprimentos desses trechos, em metros, são números diretamente proporcionais a 2 e 3. Nesse caso, a diferença, em metros, entre os comprimentos do maior trecho e do menor trecho é igual a",
    "alternativas": [
      "600.",
      "1.400.",
      "1.200.",
      "1.000.",
      "800."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "diferença, em metros",
    "cognitivo": {
      "motivo": "Aplicar divisão proporcional em dois trechos para identificar a grandeza pedida.",
      "palavraCritica": "diferença, em metros"
    },
    "comentario": {
      "resolucao": "D. Converta 5 km em 5.000 m. Os trechos somam 2 + 3 = 5 partes iguais, cada uma com 1.000 m. Os comprimentos são 2.000 m e 3.000 m, com diferença de 1.000 m.\n\nb − a\n\nAlternativa por alternativa:\nA) Errada: Uma parte de 600 m daria um total de 3.000 m.\nB) Errada: Cinco partes de 1.400 m somariam 7.000 m.\nC) Errada: Com 1.200 m por parte, o trajeto teria 6 km.\nD) Certa: A diferença de uma parte corresponde a 1.000 m.\nE) Errada: Uma parte de 800 m daria apenas 4 km.",
      "fundamento": "Soma e diferença de segmentos proporcionais\n\nPara segmentos ax e bx, a diferença absoluta vale  2x + 3x = 5.000. A diferença é 3x − 2x = x = 1.000 m.",
      "macete": "Compare os pesos antes de calcular as distâncias. Aqui eles diferem por uma unidade.",
      "erroComum": "Entregar o comprimento do trecho maior em vez da diferença.",
      "comoBancaPensa": "A unidade solicitada exige multiplicar os quilômetros por mil."
    }
  },
  {
    "id": "PCPE-68145",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Razão e proporção",
    "subassunto": "Produto de grandezas proporcionais",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2006,
    "origem": "CEBRASPE 2006, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Uma empresa de transporte coletivo serve 3 localidades de uma cidade. Para atender às 3 localidades, os veículos da empresa são divididos em 3 grupos, em quantidades que são diretamente proporcionais aos números 5, 7 e 11. O produto das quantidades de veículos dos dois grupos menores é igual a 140. Nessa situação, a frota dessa empresa é composta de",
    "alternativas": [
      "44 veículos.",
      "46 veículos.",
      "48 veículos.",
      "50 veículos."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "produto das quantidades",
    "cognitivo": {
      "motivo": "Aplicar produto de grandezas proporcionais para identificar a grandeza pedida.",
      "palavraCritica": "produto das quantidades"
    },
    "comentario": {
      "resolucao": "B. Escreva os tamanhos dos grupos como 5x, 7x e 11x. Os menores satisfazem 35x² = 140. Como x é positivo, x = 2. Somando 10, 14 e 22 veículos, obtemos 46.\n\nA equação admite dois sinais algébricos, mas uma frota exige quantidades positivas. Com x = 2 os grupos são inteiros. Outra verificação é dividir o total por 23, a soma dos pesos, e testar se o quadrado do quociente é quatro.\n\nAlternativa por alternativa:\nA) Errada: 44 exigiria fator 44/23, incompatível com grupos inteiros.\nB) Certa: Os menores têm 10 e 14 veículos, cujo produto é 140. Com mais 22, são 46.\nC) Errada: 48 não é múltiplo da soma dos pesos, que vale 23.\nD) Errada: 50 também não permite formar grupos inteiros na razão dada.",
      "fundamento": "Proporção com produto conhecido\n\nAo multiplicar duas parcelas que compartilham um fator de escala, esse fator entra ao quadrado. A razão 140/35 é 4. (5x)(7x) = 35x². O total é (5 + 7 + 11)x = 23x.",
      "macete": "Quando duas parcelas são multiplicadas, o fator comum aparece ao quadrado.",
      "erroComum": "Usar 4 como multiplicador sem extrair a raiz quadrada.",
      "comoBancaPensa": "O produto fixa a escala e a soma dos três grupos responde à pergunta."
    }
  },
  {
    "id": "PCPE-49229",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Grandezas e medidas",
    "subassunto": "Deslocamento relativo",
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
    "enunciado": "Na disputa de uma corrida entre Carla e Mariana, quando a distância entre elas é de 50 metros, Carla, que está atrás, decide aumentar a sua velocidade, deslocando-se, agora, a 1 metro a cada passada enquanto Mariana se desloca 0,75 metro a cada passada.\n\nNesse caso, se ambas continuarem com a mesma velocidade até o momento do encontro, então, para alcançar Mariana, Carla precisará dar a quantidade de",
    "alternativas": [
      "200 passos.",
      "250 passos.",
      "266 passos.",
      "3.000 passos.",
      "3.200 passos."
    ],
    "gabarito": "A",
    "pegadinha": "troca-numerica",
    "palavraChave": "alcançar Mariana",
    "cognitivo": {
      "motivo": "Aplicar deslocamento relativo para identificar a grandeza pedida.",
      "palavraCritica": "alcançar Mariana"
    },
    "comentario": {
      "resolucao": "A. O gabarito pressupõe que as duas dão o mesmo número de passadas por unidade de tempo. A cada par de passadas, Carla reduz a distância em 1 − 0,75 = 0,25 m. Para tirar 50 m de vantagem, precisa de 50 ÷ 0,25 = 200 passos.\n\nCompare as distâncias depois de 200 passadas. Carla percorreu 200 m e a outra pessoa, 150 m. A diferença de 50 m elimina a vantagem inicial se ambas completaram essas passadas no mesmo tempo.\n\nAlternativa por alternativa:\nA) Certa: Carla percorre 200 m e Mariana, 150 m. A diferença cobre os 50 m iniciais.\nB) Errada: 250 passos geram ganho de 62,5 m, além do necessário.\nC) Errada: 266 passos rendem 66,5 m de ganho.\nD) Errada: 3.000 passos dão vantagem relativa de 750 m.\nE) Errada: 3.200 passos dão ganho de 800 m.",
      "fundamento": "Velocidade de aproximação\n\nEm movimentos de mesmo sentido, o ganho por intervalo comum é a diferença dos deslocamentos nesse intervalo. Com cadências iguais, n × (1 − 0,75) = 50. Sem essa hipótese, seria preciso conhecer a frequência das passadas de cada uma.",
      "macete": "Calcule quanto da distância inicial desaparece por passada simultânea.",
      "erroComum": "Dividir a distância inicial pelo comprimento do passo de apenas uma corredora.",
      "comoBancaPensa": "A outra corredora continua avançando. A conta depende da diferença de deslocamentos no mesmo intervalo."
    }
  },
  {
    "id": "PCPE-31549",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Análise combinatória",
    "subassunto": "Permutação de blocos",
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
    "enunciado": "Em uma gincana, 10 pessoas, sendo 6 mulheres e 4 homens, todas de alturas diferentes, devem ser posicionadas em uma única fila de forma que as pessoas do mesmo sexo fiquem juntas, respeitando-se a ordem crescente de altura das pessoas de mesmo sexo.\nCom base nessa situação hipotética, assinale a opção em que é apresentada a quantidade de formas possíveis de organização dessas pessoas na fila.",
    "alternativas": [
      "2",
      "10",
      "24",
      "210",
      "3.628.800"
    ],
    "gabarito": "A",
    "pegadinha": "troca-numerica",
    "palavraChave": "ordem crescente",
    "cognitivo": {
      "motivo": "Aplicar permutação de blocos para identificar a grandeza pedida.",
      "palavraCritica": "ordem crescente"
    },
    "comentario": {
      "resolucao": "A. Forme dois blocos, um de mulheres e outro de homens. Como as alturas são distintas e a ordem dentro de cada bloco é crescente, cada bloco admite uma única sequência. Basta escolher qual vem primeiro.\n\nEsquematize as sequências possíveis como mulheres seguidas de homens ou homens seguidos de mulheres. Qualquer troca dentro de uma dessas partes quebraria a ordem crescente das alturas, eliminando todos os fatores internos adicionais.\n\nAlternativa por alternativa:\nA) Certa: Mulheres antes dos homens ou homens antes das mulheres são as duas filas possíveis.\nB) Errada: A primeira pessoa só pode ser a mais baixa de um dos dois grupos.\nC) Errada: 4! = 24 permutaria livremente os homens, contrariando a ordem de altura.\nD) Errada: Escolher quatro posições entre dez permite intercalar os grupos, o que viola a exigência de ficarem juntos.\nE) Errada: 10! conta todas as filas sem restrição.",
      "fundamento": "Princípio multiplicativo com ordem interna fixa\n\nSe há b blocos distintos com uma única ordem interna, o número de filas é b!. Há 2! ordens dos blocos e uma ordem interna para cada um. Total = 2! × 1 × 1 = 2.",
      "macete": "Ordene cada grupo por altura e mova o grupo inteiro.",
      "erroComum": "Multiplicar por 6! e 4! apesar da ordenação obrigatória.",
      "comoBancaPensa": "As duas restrições atuam em níveis distintos. Uma mantém os grupos unidos e a outra fixa as posições internas."
    }
  },
  {
    "id": "PCPE-65448",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Análise combinatória",
    "subassunto": "Princípios aditivo e multiplicativo",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2023,
    "origem": "CEBRASPE 2023, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Para realizar a avaliação de um programa de governo, uma equipe será montada com um coordenador e um agente operacional. Para coordenar os trabalhos, pode-se escolher qualquer um dos 8 analistas reguladores, enquanto que, para o posto de agente operacional, tanto se pode escolher um dos 5 técnicos administrativos quanto um dos 6 inspetores reguladores.\n\nTendo como base a situação hipotética apresentada, a quantidade de maneiras que se pode montar esta equipe é igual a",
    "alternativas": [
      "240.",
      "19.",
      "46.",
      "53.",
      "88."
    ],
    "gabarito": "E",
    "pegadinha": "troca-numerica",
    "palavraChave": "um agente operacional",
    "cognitivo": {
      "motivo": "Aplicar princípios aditivo e multiplicativo para identificar a grandeza pedida.",
      "palavraCritica": "um agente operacional"
    },
    "comentario": {
      "resolucao": "E. Para cada um dos 8 coordenadores, há 5 técnicos ou 6 inspetores disponíveis para uma única vaga. Assim, cada coordenador pode formar 11 duplas e o total é 8 × 11 = 88.\n\nSepare as duplas pelo segundo cargo. Há 40 com técnico e 48 com inspetor. Nenhuma dupla aparece nas duas listas, permitindo a soma direta.\n\nAlternativa por alternativa:\nA) Errada: 8 × 5 × 6 escolheria três pessoas para duas funções.\nB) Errada: 8 + 5 + 6 conta candidatos individuais.\nC) Errada: 46 inclui as 40 duplas com técnico, mas conta os seis inspetores sem combiná-los com cada coordenador.\nD) Errada: 53 combina os oito analistas com os seis inspetores e soma os cinco técnicos isoladamente.\nE) Certa: Há 40 duplas com técnico e 48 com inspetor, somando 88.",
      "fundamento": "Soma de casos disjuntos\n\nEscolhas mutuamente excludentes somam possibilidades. Etapas sucessivas com o mesmo número de opções por ramo multiplicam as contagens. 8 × (5 + 6) = 8 × 5 + 8 × 6 = 88.",
      "macete": "Some as opções da mesma vaga e multiplique as escolhas das vagas distintas.",
      "erroComum": "Escolher um técnico e um inspetor ao mesmo tempo.",
      "comoBancaPensa": "A função operacional pode ser ocupada por duas categorias, mas a equipe tem apenas dois integrantes."
    }
  },
  {
    "id": "PCPE-65447",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Análise combinatória",
    "subassunto": "Contagem de escolhas sucessivas",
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
    "enunciado": "Ao viajar, uma mulher levou, na mala, 2 calças, 3 saias, 5 blusas e 3 pares de sapatos. Se um traje é composto por uma calça ou uma saia, uma blusa e um par de sapatos, o número de trajes distintos que a mulher pode formar com essas peças de roupa é igual a",
    "alternativas": [
      "15.",
      "90.",
      "75.",
      "25."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "calça ou saia",
    "cognitivo": {
      "motivo": "Aplicar contagem de escolhas sucessivas para identificar a grandeza pedida.",
      "palavraCritica": "calça ou saia"
    },
    "comentario": {
      "resolucao": "C. Para a parte inferior há 2 + 3 = 5 opções. Cada uma combina com 5 blusas e, para cada combinação, ainda há 3 pares de sapatos. São 5 × 5 × 3 = 75 trajes.\n\nFixe uma blusa. Com ela é possível formar cinco pares de peças de roupa e combinar cada um com três calçados. São 15 trajes por blusa. As cinco blusas produzem grupos separados, o que confirma o total por outra ordem de escolha.\n\nAlternativa por alternativa:\nA) Errada: 5 × 3 considera só blusa e sapatos.\nB) Errada: 2 × 3 × 5 × 3 exige usar calça e saia juntas.\nC) Certa: Há 30 trajes com calça e 45 com saia. Os dois grupos somam 75.\nD) Errada: 5 × 5 deixa de considerar a escolha dos sapatos.",
      "fundamento": "Regra do produto e união disjunta\n\nUma escolha entre categorias alternativas soma as respectivas quantidades. Para cada peça inferior, o produto 5 × 3 fornece os complementos. (2 + 3) × 5 × 3 = 75. A unidade de escolha do calçado é o par.",
      "macete": "Desenhe três espaços para parte inferior, blusa e calçado.",
      "erroComum": "Criar um espaço separado para a saia e outro para a calça.",
      "comoBancaPensa": "A palavra “ou” une as alternativas que ocupam o mesmo espaço no traje."
    }
  },
  {
    "id": "PCPE-65449",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Análise combinatória",
    "subassunto": "Variação percentual de uma contagem",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2021,
    "origem": "CEBRASPE 2021, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "As placas de veículos dentro do novo modelo aprovado pelo MERCOSUL possuem um padrão de letras e algarismos diferente do das antigas placas brasileiras. No Brasil, no caso dos automóveis, as placas no novo padrão terão 4 letras e 3 algarismos, seguindo-se a sequência LLL ALAA (sendo L letras e A algarismos).\n\nSuponha que, para a escolha da combinação de letras e algarismos de uma placa no padrão MERCOSUL, possam ser utilizados os algarismos de 0 a 9 e as 26 letras do alfabeto, podendo-se repetir algarismos e letras. Nesse caso, a alteração realizada no modelo de placa representará, em relação ao modelo anterior, um aumento no total de placas que poderão ser produzidas. Esse aumento será de",
    "alternativas": [
      "120%.",
      "160%.",
      "210%.",
      "260%.",
      "330%."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "aumento no total",
    "cognitivo": {
      "motivo": "Aplicar variação percentual de uma contagem para identificar a grandeza pedida.",
      "palavraCritica": "aumento no total"
    },
    "comentario": {
      "resolucao": "B. O modelo anterior usava três letras e quatro algarismos. Com repetição, trocar uma posição numérica por uma letra substitui 10 opções por 26. Para cada 10 placas antigas passam a existir 26 possibilidades, um acréscimo de 16 sobre 10.\n\nCancele primeiro as posições que não mudaram. Um fator 2,6 indica que o novo conjunto tem 260% do tamanho anterior. A pergunta considera apenas os 160% adicionais.\n\nAlternativa por alternativa:\nA) Errada: 120% de aumento multiplicaria o total por 2,2.\nB) Certa: 16 ÷ 10 = 1,6, ou 160% de aumento.\nC) Errada: 210% de aumento exigiriam 31 possibilidades para cada 10 antigas.\nD) Errada: 260% representam o total novo em relação ao antigo, incluindo os 100% iniciais.\nE) Errada: 330% de aumento corresponderiam a um fator de 4,3.",
      "fundamento": "Razão entre cardinalidades\n\nA variação percentual de uma contagem é 100 vezes a diferença entre a razão nova/antiga e 1. Antes havia 26³ × 10⁴ combinações. Depois há 26⁴ × 10³. A variação relativa é (26/10) − 1 = 1,6.",
      "macete": "Cancele os fatores comuns antes de calcular as potências.",
      "erroComum": "Tomar o total relativo como aumento percentual.",
      "comoBancaPensa": "A posição da letra nova é fixa. A única mudança no produto é o número de opções dessa posição."
    }
  },
  {
    "id": "PCPE-65451",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Análise combinatória",
    "subassunto": "Princípio multiplicativo com restrição parcial",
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
    "enunciado": "Em um sistema de acesso a uma rede de computadores, os usuários devem cadastrar uma senha de 6 dígitos, que deve ser formada da seguinte maneira:\n\n• os 2 primeiros dígitos devem ser letras minúsculas distintas, escolhidas entre as 26 letras do alfabeto;\n\n• os demais 4 dígitos da senha devem ser números inteiros entre 0 e 9, admitindo-se repetição.\n\nNessa situação, a quantidade de senhas diferentes que podem ser formadas é igual a",
    "alternativas": [
      "3.674.",
      "5.690.",
      "1.965.600.",
      "3.276.000.",
      "6.500.000."
    ],
    "gabarito": "E",
    "pegadinha": "troca-numerica",
    "palavraChave": "letras minúsculas distintas",
    "cognitivo": {
      "motivo": "Aplicar princípio multiplicativo com restrição parcial para identificar a grandeza pedida.",
      "palavraCritica": "letras minúsculas distintas"
    },
    "comentario": {
      "resolucao": "E. A primeira letra admite 26 escolhas e a segunda, 25. Em cada uma das quatro posições numéricas há dez opções, inclusive zero. As 650 sequências de letras combinam com 10.000 finais numéricos.\n\nSeparar prefixo e sufixo impede aplicar a restrição das letras aos algarismos. O sufixo 0000 conta como uma sequência mesmo tendo zeros à esquerda.\n\nAlternativa por alternativa:\nA) Errada: 3.674 é menor que a quantidade de finais para um único par de letras.\nB) Errada: 5.690 também não cobre sequer os 10.000 finais de um prefixo fixo.\nC) Errada: 1.965.600 = 26 × 25 × 9 × 8 × 7 × 6 exclui o zero e proíbe repetições numéricas.\nD) Errada: 3.276.000 = 26 × 25 × 10 × 9 × 8 × 7 impede repetir números.\nE) Certa: 26 × 25 × 10⁴ resulta em 6.500.000.",
      "fundamento": "Produto de escolhas com repetição restrita\n\nPara duas letras distintas entre 26 e quatro casas decimais livres, o produto é 26 × 25 × 10⁴ = 6.500.000. Cada prefixo ordenado admite os finais de 0000 até 9999. A restrição de distinção vale somente para as letras.",
      "macete": "Escreva as seis capacidades em ordem, 26, 25, 10, 10, 10 e 10.",
      "erroComum": "Estender a proibição de repetição às quatro posições finais.",
      "comoBancaPensa": "As regras mudam depois da segunda posição. Um código pode ter zeros iniciais na parte numérica."
    }
  },
  {
    "id": "PCPE-65393",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Análise combinatória",
    "subassunto": "Permutações em posições alternadas",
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
    "enunciado": "Uma fila será formada por 4 homens e 4 mulheres. Assinale a opção que apresenta o número de maneiras possíveis de se organizar essa fila tal que as pessoas de sexo oposto fiquem intercaladas.",
    "alternativas": [
      "70",
      "576",
      "1.152",
      "1.680",
      "40.320"
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "intercaladas",
    "cognitivo": {
      "motivo": "Aplicar permutações em posições alternadas para identificar a grandeza pedida.",
      "palavraCritica": "intercaladas"
    },
    "comentario": {
      "resolucao": "C. Há dois padrões de fila, conforme se comece por homem ou mulher. Para cada padrão, os quatro homens ocupam suas posições de 4! maneiras e as quatro mulheres, de outras 4! maneiras.\n\nUma vez escolhido o primeiro grupo, todos os lugares pares e ímpares já têm grupo definido. Cada uma das 24 distribuições de um grupo admite as 24 do outro.\n\nAlternativa por alternativa:\nA) Errada: 70 escolhe quatro posições entre oito sem impor a alternância nem identificar as pessoas.\nB) Errada: 576 considera apenas um dos padrões iniciais.\nC) Certa: 2 × 24 × 24 = 1.152 filas válidas.\nD) Errada: 1.680 = 8 × 7 × 6 × 5 distribui quatro pessoas em posições livres, sem respeitar os dois padrões.\nE) Errada: 40.320 = 8! conta também as filas sem alternância.",
      "fundamento": "Produto de fatoriais em dois padrões de fila\n\nPara dois grupos de n pessoas distintas, a alternância dá 2(n!)² ordens. Aqui 2 × 24 × 24 = 1.152. Cada padrão separa quatro lugares pares e quatro ímpares. Total = 2 × 4! × 4! = 1.152.",
      "macete": "Desenhe as duas possibilidades de início antes de preencher as posições.",
      "erroComum": "Esquecer que qualquer grupo pode abrir a fila.",
      "comoBancaPensa": "A alternância fixa o grupo de cada posição após a primeira escolha, mas a ordem das pessoas de cada grupo continua livre."
    }
  },
  {
    "id": "PCPE-65392",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Análise combinatória",
    "subassunto": "Permutação simples",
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
    "enunciado": "Uma quadrilha especializada em roubo a bancos é composta por 5 homens: o chefe, o subchefe, o especialista em explosivos, o especialista em tecnologia e o especialista em armas. A polícia descobriu que a quadrilha faria um roubo e que seus membros estariam usando máscaras com cores diferentes (preta, cinza, azul, verde e marrom), mas não descobriu quem estaria usando qual máscara.\n\nNesse caso, é possível distribuir as máscaras entre os membros da quadrilha de",
    "alternativas": [
      "5 formas distintas.",
      "120 formas distintas.",
      "10 formas distintas.",
      "25 formas distintas.",
      "32 formas distintas."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "cores diferentes",
    "cognitivo": {
      "motivo": "Aplicar permutação simples para identificar a grandeza pedida.",
      "palavraCritica": "cores diferentes"
    },
    "comentario": {
      "resolucao": "B. Fixe a ordem dos cinco integrantes. O primeiro recebe uma das cinco cores. Restam quatro para o segundo, três para o terceiro, duas para o quarto e uma para o último.\n\nMantenha as pessoas em ordem fixa e varie somente as cores. Se também variasse a ordem de leitura das pessoas, a mesma atribuição de cores seria registrada diversas vezes.\n\nAlternativa por alternativa:\nA) Errada: Cinco conta apenas a escolha do primeiro integrante.\nB) Certa: 5 × 4 × 3 × 2 × 1 = 120 distribuições completas.\nC) Errada: Dez é a quantidade de pares de cores sem ordem, não de distribuições entre cinco pessoas.\nD) Errada: 25 conta pares de pessoa e cor, sem completar a distribuição.\nE) Errada: 32 seria o resultado de cinco escolhas binárias independentes, incompatíveis com as cores disponíveis.",
      "fundamento": "Bijeção entre dois conjuntos finitos\n\nDistribuir n cores distintas uma a uma a n pessoas, sem repetir, produz n! associações. Para cinco pessoas, 5! = 120. Para n pessoas distintas e n objetos distintos, um por pessoa, há n! distribuições. Aqui, 5! = 120.",
      "macete": "Fixe as pessoas e varie as cores.",
      "erroComum": "Permutar as pessoas e também as máscaras, contando a mesma distribuição várias vezes.",
      "comoBancaPensa": "Os cargos distinguem os integrantes. Basta registrar a cor atribuída a cada cargo."
    }
  },
  {
    "id": "PCPE-65390",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Análise combinatória",
    "subassunto": "Anagramas sem repetição",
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
    "enunciado": "A quantidade de anagramas da palavra livro é igual a",
    "alternativas": [
      "120.",
      "720.",
      "240.",
      "360.",
      "540."
    ],
    "gabarito": "A",
    "pegadinha": "troca-numerica",
    "palavraChave": "anagramas",
    "cognitivo": {
      "motivo": "Aplicar anagramas sem repetição para identificar a grandeza pedida.",
      "palavraCritica": "anagramas"
    },
    "comentario": {
      "resolucao": "A. As letras L, I, V, R e O são distintas. Há cinco escolhas para a primeira posição e uma opção a menos para cada posição seguinte.\n\nConte primeiro os anagramas iniciados por L. As quatro letras livres admitem 4! = 24 ordens. O mesmo vale para cada uma das cinco iniciais, sem sobreposição entre listas. O enunciado permite sequências sem sentido no idioma.\n\nAlternativa por alternativa:\nA) Certa: 5! = 5 × 4 × 3 × 2 × 1 = 120.\nB) Errada: 720 é 6!, mas há apenas cinco letras.\nC) Errada: 240 duplica cada sequência já contada em 5!.\nD) Errada: 360 triplica a contagem sem que exista uma escolha extra.\nE) Errada: 540 excede o máximo de 120 ordenações das cinco letras.",
      "fundamento": "Permutação de símbolos distintos\n\nA ordenação de n símbolos diferentes admite n! sequências porque cada escolha reduz a quantidade disponível em uma unidade. O número de ordenações de n letras distintas é n!. A grafia original também é uma das ordenações.",
      "macete": "Verifique se há letras repetidas antes de aplicar o fatorial.",
      "erroComum": "Excluir a própria palavra ou contar somente sequências com significado.",
      "comoBancaPensa": "O enunciado permite qualquer ordem e exige usar todas as letras uma vez."
    }
  },
  {
    "id": "PCPE-65394",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Análise combinatória",
    "subassunto": "Permutação com prioridade",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2018,
    "origem": "CEBRASPE 2018, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Sete pessoas se dirigem para formar uma fila em frente ao único caixa de atendimento individual em uma agência bancária. Dessas sete pessoas, quatro são idosos. Um servidor da agência deverá organizar a fila de modo que os idosos sejam atendidos antes dos demais.\n\nNessa situação, a quantidade de maneiras distintas de se organizar a fila é igual a",
    "alternativas": [
      "5.040.",
      "720.",
      "576.",
      "288.",
      "144."
    ],
    "gabarito": "E",
    "pegadinha": "troca-numerica",
    "palavraChave": "antes dos demais",
    "cognitivo": {
      "motivo": "Aplicar permutação com prioridade para identificar a grandeza pedida.",
      "palavraCritica": "antes dos demais"
    },
    "comentario": {
      "resolucao": "E. Os idosos ocupam os quatro primeiros lugares em 4! ordens possíveis. Para cada uma, as três pessoas restantes podem ocupar as últimas posições em 3! ordens.\n\nTrocar dois idosos produz uma nova fila válida. Trocar um idoso por alguém do segundo grupo infringe a prioridade. Essa diferença explica por que se permuta dentro de cada faixa.\n\nAlternativa por alternativa:\nA) Errada: 7! permite filas que violam a prioridade.\nB) Errada: 720 é 6!, como se apenas a primeira pessoa estivesse fixada.\nC) Errada: 576 = 4! × 4! supõe quatro pessoas também no segundo grupo.\nD) Errada: 288 = 2 × 4! × 3! permite inverter os grupos, contrariando a prioridade.\nE) Certa: 24 ordens para os idosos vezes 6 para os demais dão 144 filas.",
      "fundamento": "Produto de permutações independentes\n\nCom dois blocos de tamanhos m e n em posições fixas, a contagem é m!n!. Aqui 24 × 6 = 144. Como a ordem dos grupos é fixa, multiplicam-se apenas as permutações internas. Assim, 4! × 3! = 144.",
      "macete": "Reserve as posições prioritárias antes de contar.",
      "erroComum": "Multiplicar por dois como se os grupos pudessem trocar de lugar.",
      "comoBancaPensa": "A prioridade define quais pessoas ocupam o início da fila, mas permite variar a ordem entre elas."
    }
  },
  {
    "id": "PCPE-56440",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Análise combinatória",
    "subassunto": "Permutação com repetição",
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
    "enunciado": "Segundo o IBGE, o topônimo Camaçari, inicialmente escrito Camassary, de origem tupi-guarani, significa “árvore que chora”, devido ao fato de suas folhas ficarem cobertas de gotículas. Com todas as letras da palavra CAMASSARY é possível elaborar uma quantidade de anagramas igual a",
    "alternativas": [
      "504.",
      "3.024.",
      "30.240.",
      "60.480.",
      "362.880."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "CAMASSARY",
    "cognitivo": {
      "motivo": "Aplicar permutação com repetição para identificar a grandeza pedida.",
      "palavraCritica": "CAMASSARY"
    },
    "comentario": {
      "resolucao": "C. Das nove letras, A aparece três vezes e S aparece duas. Escolha três das nove posições para A e duas das seis restantes para S. Distribua C, M, R e Y nas quatro vagas livres.\n\nSe as três letras A recebessem etiquetas, cada palavra visual apareceria seis vezes. As duas etiquetas dos S duplicariam essa contagem novamente, totalizando doze registros de cada palavra.\n\nAlternativa por alternativa:\nA) Errada: 504 equivale a 9 × 8 × 7 e conta apenas três escolhas ordenadas.\nB) Errada: 3.024 é o produto de 9 × 8 × 7 × 6, que só posiciona as quatro letras únicas. Ainda há dez maneiras de dispor os três A e os dois S.\nC) Certa: 84 × 15 × 24 = 30.240 anagramas.\nD) Errada: 60.480 corrige apenas a repetição de A, contando duas vezes cada troca dos S.\nE) Errada: 362.880 trata as nove letras como distintas.",
      "fundamento": "Permutação de um multiconjunto\n\nDivida n! pelo produto dos fatoriais das multiplicidades. Aqui 9!/(3!2!) = 30.240. Cada sequência aparece 3! × 2! vezes se numerarmos as letras iguais. Dividindo, obtemos 9! ÷ (3! × 2!) = 30.240.",
      "macete": "Anote as multiplicidades ao lado de cada letra antes de calcular.",
      "erroComum": "Corrigir apenas a letra mais frequente.",
      "comoBancaPensa": "Trocar os dois S preserva a palavra, mesmo depois de fixadas as posições dos A."
    }
  },
  {
    "id": "PCPE-69708",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Análise combinatória",
    "subassunto": "Permutação com bloco ordenado",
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
    "enunciado": "João, Paulo e mais outras 3 pessoas estavam em uma fila para, individualmente, depor sobre determinado delito. Nessa fila, João estava imediatamente após Paulo. Nessa situação hipotética, a quantidade de possíveis ordens diferentes para os depoimentos é igual a",
    "alternativas": [
      "10.",
      "12.",
      "24.",
      "48.",
      "120."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "imediatamente após Paulo",
    "cognitivo": {
      "motivo": "Aplicar permutação com bloco ordenado para identificar a grandeza pedida.",
      "palavraCritica": "imediatamente após Paulo"
    },
    "comentario": {
      "resolucao": "C. Junte Paulo e João nessa ordem. A dupla ocupa um bloco que pode ser colocado antes, entre ou depois das outras três pessoas. Para cada uma das seis ordens dessas pessoas há quatro encaixes.\n\nHá quatro pontos de inserção da dupla numa fila de três pessoas. Com seis ordens para essas pessoas, a inserção fornece 4 × 6 = 24 e confirma a contagem por blocos.\n\nAlternativa por alternativa:\nA) Errada: Dez conta pares de posições entre cinco, inclusive posições separadas, e ignora a ordem dos demais.\nB) Errada: Doze divide por dois uma contagem em que a ordem da dupla já está fixa.\nC) Certa: Quatro encaixes vezes seis ordens produzem 24 filas.\nD) Errada: 48 admite também João imediatamente antes de Paulo.\nE) Errada: 120 inclui todas as filas, mesmo as que separam os dois.",
      "fundamento": "Contração de elementos consecutivos\n\nFixada a ordem de duas pessoas adjacentes, n pessoas passam a formar n − 1 unidades permutáveis. Três pessoas e um bloco formam quatro unidades distintas. Existem 4! × 1 = 24 ordens.",
      "macete": "Desenhe uma única ficha com as iniciais PJ.",
      "erroComum": "Multiplicar por dois por haver duas pessoas no bloco.",
      "comoBancaPensa": "A palavra imediatamente exige vizinhança e a palavra após fixa quem vem primeiro."
    }
  },
  {
    "id": "PCPE-64917",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Análise combinatória",
    "subassunto": "Arranjo simples de dez elementos tomados três a três",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2021,
    "origem": "CEBRASPE 2021, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Considere que, para realizar os procedimentos de vacinação, uma equipe tenha sido formada por três técnicos de enfermagem para exercer funções distintas. Um deles é responsável por registrar as informações do paciente nos sistemas; outro, por preparar a dose; e o terceiro, por aplicar. Considere ainda que um centro de saúde disponha de dez técnicos, todos igualmente hábeis nessas três funções. A propósito dessa situação hipotética, assinale a opção correspondente à quantidade de maneiras distintas que uma equipe pode ser formada.",
    "alternativas": [
      "30",
      "120",
      "1.000",
      "720"
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "funções distintas",
    "cognitivo": {
      "motivo": "Aplicar arranjo simples de dez elementos tomados três a três para identificar a grandeza pedida.",
      "palavraCritica": "funções distintas"
    },
    "comentario": {
      "resolucao": "D. Há dez escolhas para o registro. Depois que uma pessoa assume essa tarefa, sobram nove para preparar a dose e oito para aplicá-la. Trocar quem prepara com quem aplica já produz outra distribuição.\n\nO mesmo trio admite seis distribuições de tarefas. A escolha de 120 trios sem atribuir papéis é só a primeira etapa, pois cada trio precisa ser contado seis vezes.\n\nAlternativa por alternativa:\nA) Errada: 30 conta os pares possíveis de técnico e função isolada.\nB) Errada: 120 é o número de trios sem atribuir tarefas. Cada trio admite seis distribuições.\nC) Errada: 1.000 permite escolher a mesma pessoa para mais de uma tarefa.\nD) Certa: 10 × 9 × 8 = 720 distribuições de três profissionais em funções distintas.",
      "fundamento": "Arranjo de funções distintas\n\nA(n,k) = n!/(n − k)!. Para três funções, 10 × 9 × 8 = 720. Também é possível escolher um trio entre os dez técnicos e permutar seus integrantes nas três funções. O produto é C(10,3) × 3! = 120 × 6 = 720.",
      "macete": "Escreva registro, preparo e aplicação sobre três espaços e preencha um por vez.",
      "erroComum": "Parar a conta assim que escolher os três integrantes.",
      "comoBancaPensa": "A palavra equipe pode sugerir uma combinação. As atribuições específicas distinguem equipes formadas pelas mesmas pessoas."
    }
  },
  {
    "id": "PCPE-64923",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Análise combinatória",
    "subassunto": "Arranjo simples com duas funções distintas",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2019,
    "origem": "CEBRASPE 2019, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Em determinado órgão, sete servidores foram designados para implantar novo programa de atendimento ao público. Um desses servidores será o coordenador do programa, outro será o subcoordenador, e os demais serão agentes operacionais.\n\nNessa situação, a quantidade de maneiras distintas de distribuir esses sete servidores nessas funções é igual a",
    "alternativas": [
      "21.",
      "42.",
      "256.",
      "862.",
      "5.040."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "agentes operacionais",
    "cognitivo": {
      "motivo": "Aplicar arranjo simples com duas funções distintas para identificar a grandeza pedida.",
      "palavraCritica": "agentes operacionais"
    },
    "comentario": {
      "resolucao": "B. Cada um dos sete servidores pode coordenar o programa. Para cada coordenador, há seis escolhas de subcoordenador. Os cinco restantes assumem automaticamente a mesma função operacional.\n\nUm par de pessoas escolhido sem ordem admite duas chefias diferentes. Assim, os 21 pares possíveis levam a 42 resultados depois de decidir quem assume cada função.\n\nAlternativa por alternativa:\nA) Errada: 21 escolhe a dupla de chefia sem indicar quem ocupa cada cargo.\nB) Certa: 7 × 6 = 42 pares ordenados de chefes.\nC) Errada: 256 supera até os 49 pares que seriam possíveis se uma pessoa pudesse ocupar os dois cargos.\nD) Errada: 862 também excede o limite de 49 pares e não há outra função individual a preencher.\nE) Errada: 5.040 ordena todos os servidores, contando 120 vezes cada distribuição pelas trocas entre os agentes.",
      "fundamento": "Contagem de pares ordenados\n\nDois postos diferentes preenchidos sem reposição dão n(n − 1) pares. Para sete pessoas, 7 × 6 = 42. Das 7! ordenações, cada grupo de 5! permutações dos agentes representa a mesma distribuição. Assim, 7! ÷ 5! = 42.",
      "macete": "Conte apenas os cargos que distinguem seus ocupantes.",
      "erroComum": "Permutar também os cinco agentes operacionais.",
      "comoBancaPensa": "Inverter coordenador e subcoordenador altera a distribuição. Trocar dois agentes mantém todas as atribuições."
    }
  },
  {
    "id": "PCPE-65452",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Análise combinatória",
    "subassunto": "Arranjo sem repetição",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2018,
    "origem": "CEBRASPE 2018, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Três pessoas entraram em uma sala de cinema onde restavam apenas 5 assentos desocupados. Nesse caso, a quantidade de maneiras diferentes de essas pessoas ocuparem esses assentos é igual a",
    "alternativas": [
      "10.",
      "12.",
      "27.",
      "60.",
      "125."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "assentos desocupados",
    "cognitivo": {
      "motivo": "Aplicar arranjo sem repetição para identificar a grandeza pedida.",
      "palavraCritica": "assentos desocupados"
    },
    "comentario": {
      "resolucao": "D. Fixe a ordem em que as pessoas entram. A primeira encontra cinco lugares livres. Depois que ela se senta, a segunda pode escolher entre quatro lugares e a terceira entre três.\n\nOs dois lugares vazios são indistinguíveis como ocupantes. Permutá-los entre si não altera a distribuição observada, por isso o cálculo também pode ser escrito como 5!/2!.\n\nAlternativa por alternativa:\nA) Errada: Dez conta os conjuntos de três assentos ocupados, sem identificar quem se sentou em cada um.\nB) Errada: Doze seria o número de maneiras de acomodar as duas últimas pessoas se o lugar da primeira já estivesse definido.\nC) Errada: 27 pressupõe três opções em cada etapa, embora a quantidade de lugares livres diminua.\nD) Certa: 5 × 4 × 3 = 60 acomodações distintas.\nE) Errada: 125 permite que várias pessoas escolham o mesmo assento.",
      "fundamento": "Injeções em um conjunto de lugares\n\nDistribuir k pessoas distintas entre n lugares sem compartilhar lugares dá n!/(n − k)!. Aqui 5 × 4 × 3 = 60. Uma segunda contagem escolhe os três lugares e depois distribui as pessoas. C(5,3) × 3! = 10 × 6 = 60.",
      "macete": "Imagine duas pessoas trocando de lugar. Se o resultado muda, a ordem importa.",
      "erroComum": "Contar apenas quais cadeiras ficaram ocupadas.",
      "comoBancaPensa": "A pergunta distingue as pessoas. Mesmo mantendo as mesmas cadeiras vazias, há seis maneiras de ocupar as outras três."
    }
  },
  {
    "id": "PCPE-60125",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Análise combinatória",
    "subassunto": "Arranjo e combinação",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2021,
    "origem": "CEBRASPE 2021, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Considere que, para realizar um conjunto de visitas domiciliares, tenha sido selecionada, de um grupo de 10 APM (agente de pesquisa e mapeamento), uma equipe composta por um supervisor, um coordenador e quatro coletores de informações. Se todos os APM do grupo forem igualmente hábeis para o desempenho de qualquer uma dessas funções, a equipe poderá ser formada de",
    "alternativas": [
      "151 200 maneiras distintas.",
      "6 300 maneiras distintas.",
      "720 maneiras distintas.",
      "210 maneiras distintas.",
      "70 maneiras distintas."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "quatro coletores",
    "cognitivo": {
      "motivo": "Aplicar arranjo e combinação para identificar a grandeza pedida.",
      "palavraCritica": "quatro coletores"
    },
    "comentario": {
      "resolucao": "B. Escolha o supervisor de dez maneiras e o coordenador de nove. Dos oito agentes restantes, escolha quatro para coletar informações. Como todos os coletores exercem a mesma função, há C(8,4) = 70 grupos para cada dupla de chefia.\n\nTrocar os cargos dos chefes altera a formação. Trocar a ordem de listagem dos quatro coletores preserva a equipe. É por isso que o divisor 4! só se aplica ao segundo grupo.\n\nAlternativa por alternativa:\nA) Errada: 151.200 ordena os seis integrantes, repetindo cada equipe 4! vezes.\nB) Certa: 10 × 9 × 70 = 6.300 equipes.\nC) Errada: 720 ordena seis pessoas já escolhidas, sem selecionar os integrantes entre os dez disponíveis.\nD) Errada: 210 escolhe os seis integrantes entre dez, mas deixa os cargos indefinidos.\nE) Errada: 70 só conta os grupos de coletores depois de fixar as chefias.",
      "fundamento": "Escolhas ordenadas e subconjuntos\n\nPara dois chefes distintos e quatro funções iguais, o total é A(10,2) × C(8,4) = 90 × 70 = 6.300. Também se pode escolher a equipe primeiro. Entre os seis selecionados há seis opções para supervisor e cinco para coordenador. Assim, C(10,6) × 6 × 5 = 6.300.",
      "macete": "Separe os cargos individuais do grupo de funções iguais.",
      "erroComum": "Numerar os quatro coletores como se cada um tivesse uma tarefa exclusiva.",
      "comoBancaPensa": "Trocar supervisor e coordenador altera a equipe. Trocar a ordem dos nomes dos coletores preserva todas as funções."
    }
  },
  {
    "id": "PCPE-56713",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Probabilidade",
    "subassunto": "Probabilidade por contagem de combinações",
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
    "enunciado": "Uma equipe especial com quatro peritos será montada para examinar uma cena de crime. O delegado tem, à sua disposição, um grupo de 13 peritos, formado por 8 mulheres e 5 homens.\nSabendo que, na situação hipotética apresentada, serão sorteados aleatoriamente quatro peritos daquele grupo para compor a equipe, assinale a opção que corresponde à probabilidade de que o grupo tenha pelo menos 2 peritos homens.",
    "alternativas": [
      "56/143",
      "70/143",
      "73/143",
      "129/143",
      "84/143"
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "pelo menos 2",
    "cognitivo": {
      "motivo": "Aplicar probabilidade por contagem de combinações para identificar a grandeza pedida.",
      "palavraCritica": "pelo menos 2"
    },
    "comentario": {
      "resolucao": "C. Há C(13,4) = 715 equipes igualmente prováveis. Com dois homens e duas mulheres há C(5,2) × C(8,2) = 280 equipes. Com três homens e uma mulher há C(5,3) × 8 = 80. Com quatro homens há C(5,4) = 5.\n\nAs classes com dois, três e quatro homens são incompatíveis. A soma dos grupos favoráveis e dos 350 excluídos pelo complemento precisa recuperar todas as 715 equipes.\n\nAlternativa por alternativa:\nA) Errada: 56/143 equivale a 280/715 e inclui apenas dois homens exatos.\nB) Errada: 70/143 é a probabilidade complementar, de haver zero ou um homem.\nC) Certa: Somando os três casos, temos 365/715 = 73/143.\nD) Errada: 129/143 exclui somente as 70 equipes formadas só por mulheres, admitindo também um homem.\nE) Errada: 84/143 exigiria 420 equipes favoráveis, 55 além das 365 possíveis.",
      "fundamento": "Distribuição hipergeométrica\n\nEm amostra sem reposição, a probabilidade de k homens é C(5,k)C(8,4 − k)/C(13,4). Para k de 2 a 4, somam-se 365 casos em 715. Pelo complemento, exclua as C(8,4) = 70 equipes sem homens e as 5 × C(8,3) = 280 com um homem. Restam 715 − 350 = 365.",
      "macete": "Traduza pelo menos dois em uma lista de valores possíveis, 2, 3 e 4.",
      "erroComum": "Encerrar a contagem no caso de dois homens.",
      "comoBancaPensa": "O sorteio ocorre sem reposição. Como a ordem dos nomes sorteados não altera a equipe, use combinações no numerador e no denominador."
    }
  },
  {
    "id": "PCPE-37312",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Probabilidade",
    "subassunto": "Probabilidade condicional",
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
    "enunciado": "Certo polo de apoio de uma universidade tem acesso à informação de que 70% dos estudantes acessam o ambiente virtual de aprendizagem (AVA) diariamente, 40% participam de fóruns semanais e 30% acessam o AVA e participam dos fóruns.\n\nCom base na situação hipotética precedente, considerando apenas os estudantes que acessam o AVA diariamente, a probabilidade de um estudante participar dos fóruns é igual a",
    "alternativas": [
      "3/30",
      "3/10",
      "3/11",
      "3/7",
      "3/4"
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "acessam o AVA diariamente",
    "cognitivo": {
      "motivo": "Aplicar probabilidade condicional para identificar a grandeza pedida.",
      "palavraCritica": "acessam o AVA diariamente"
    },
    "comentario": {
      "resolucao": "D. Imagine 100 estudantes. A condição restringe a escolha aos 70 que acessam o AVA todos os dias. Desses, 30 também participam dos fóruns. A fração procurada é 30/70.\n\nA conta inversa recupera a interseção. Multiplique a frequência de acesso diário, 0,70, pela resposta 3/7. O resultado 0,30 é a parcela comum indicada no exercício.\n\nAlternativa por alternativa:\nA) Errada: 3/30 equivale a 10%, percentual dos que participam dos fóruns sem acesso diário entre todos os estudantes.\nB) Errada: 3/10 corresponde aos 30 que fazem ambas as atividades em cada 100 alunos.\nC) Errada: 3/11 resulta de somar 70 e 40 no denominador, contando a interseção duas vezes.\nD) Certa: Ao dividir 30 e 70 por dez, obtemos 3/7.\nE) Errada: 3/4 corresponde a 30/40 e responde à pergunta inversa, sobre acesso diário entre participantes dos fóruns.",
      "fundamento": "Definição de probabilidade condicionada\n\nA condição fixa um novo denominador, correspondente apenas aos casos que a satisfazem. A razão 30/70 simplifica para 3/7. Se A indica acesso diário e F indica participação, P(F | A) = P(F ∩ A) ÷ P(A) = 0,30 ÷ 0,70.",
      "macete": "Identifique quem ainda pode ser sorteado depois de aplicar a condição.",
      "erroComum": "Usar os 40 participantes como base do cálculo.",
      "comoBancaPensa": "A expressão considerando apenas define o denominador. Os 30 estudantes em comum entram no numerador."
    }
  },
  {
    "id": "PCPE-10289",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Probabilidade",
    "subassunto": "Probabilidade em espaço amostral reduzido",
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
    "enunciado": "Na situação descrita no texto 2A4-I, se uma munição for retirada da caixa, a probabilidade de essa munição ser do tipo S&W, sabendo-se que o comprimento do cartucho possui medida superior a 30 mm e inferior a 40 mm, será igual a",
    "alternativas": [
      "1/3",
      "6/25",
      "13/25",
      "18/25",
      "21/25"
    ],
    "gabarito": "A",
    "pegadinha": "troca-numerica",
    "palavraChave": "superior a 30 mm e inferior a 40 mm",
    "cognitivo": {
      "motivo": "Aplicar probabilidade em espaço amostral reduzido para identificar a grandeza pedida.",
      "palavraCritica": "superior a 30 mm e inferior a 40 mm"
    },
    "comentario": {
      "resolucao": "A. Separe os tipos dentro do intervalo. Super Comp, S&W e Revolver Long têm respectivamente 14, 12 e 10 unidades. Entre as 36 elegíveis, 12 são S&W.\n\nO filtro de diâmetro retira observações antes do sorteio considerado. Dividir por 50 responderia à pergunta sem a informação adicional sobre o intervalo.\n\nAlternativa por alternativa:\nA) Certa: 12/36 simplifica para 1/3.\nB) Errada: 6/25 equivale a 12/50 e ignora a informação sobre o comprimento.\nC) Errada: 13/25 equivale a 26/50 e reúne Super Comp e S&W sobre a caixa inteira.\nD) Errada: 18/25 equivale a 36/50 e mede a chance de o cartucho estar no intervalo.\nE) Errada: 21/25 equivale a 42/50 e exclui apenas os oito cartuchos abaixo de 30 mm.",
      "fundamento": "Equiprobabilidade sob restrição\n\nEm um conjunto condicionado de casos equiprováveis, divida a quantidade favorável elegível pelo total elegível. A fração 12/36 equivale a 1/3. Das 50 unidades, excluem-se 8 com 27,9 mm e 6 com 40,4 mm. Logo, P(S&W dado o intervalo) = 12 ÷ (50 − 8 − 6) = 1/3.",
      "macete": "Filtre pelos dois limites antes de somar as quantidades.",
      "erroComum": "Dividir por 50 mesmo depois de conhecer o intervalo.",
      "comoBancaPensa": "A condição altera o total elegível e preserva todas as 12 unidades do tipo solicitado."
    },
    "textoApoio": "Texto 2A4-I\n\nEm uma caixa de munições de calibre 38, há 5 tipos de cartuchos com comprimentos distintos. Certo policial contabilizou: 14 munições do tipo Super Comp, de comprimento igual a 32,5 mm; 12 munições do tipo S&W, de comprimento igual a 30,5 mm; 8 munições do tipo Revolver Short, de comprimento igual a 27,9 mm; 10 munições do tipo Revolver Long, de comprimento igual a 35,6 mm; e 6 munições do tipo Winchester, de comprimento igual a 40,4 mm."
  },
  {
    "id": "PCPE-56724",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Probabilidade",
    "subassunto": "Inclusão e exclusão para eventos independentes",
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
    "enunciado": "Considerando dois eventos independentes X e Y, tais que P(X ∪ Y) = 0,8 e P(X) = 0,5, assinale a opção que apresenta o valor da probabilidade P(Y ).",
    "alternativas": [
      "0,6",
      "0,5",
      "0,4",
      "0,3",
      "0,0"
    ],
    "gabarito": "A",
    "pegadinha": "troca-numerica",
    "palavraChave": "eventos independentes",
    "cognitivo": {
      "motivo": "Aplicar inclusão e exclusão para eventos independentes para identificar a grandeza pedida.",
      "palavraCritica": "eventos independentes"
    },
    "comentario": {
      "resolucao": "A. Chame P(Y) de p. Como os eventos são independentes, a probabilidade de ambos ocorrerem é 0,5p. Ao somar as probabilidades individuais, contamos essa parte duas vezes. Logo, 0,8 = 0,5 + p − 0,5p. Isolando p, temos 0,5p = 0,3 e p = 0,6.\n\nVerifique pelo evento contrário. Para que a união falhe, devem falhar os dois eventos. A chance é 0,5 × 0,4 = 0,2. Seu complemento recupera os 0,8 informados.\n\nAlternativa por alternativa:\nA) Certa: Com p = 0,6, a interseção vale 0,3 e a união chega a 0,8.\nB) Errada: Se p fosse 0,5, a união seria 0,75.\nC) Errada: O valor 0,4 é a probabilidade de Y não ocorrer.\nD) Errada: A diferença 0,8 − 0,5 mede a parte de Y fora de X.\nE) Errada: Se Y tivesse probabilidade zero, a união ficaria em 0,5.",
      "fundamento": "Fórmula da união com independência\n\nPara eventos independentes, a interseção mede o produto das probabilidades. Aqui 0,5 × 0,6 = 0,3. P(X ∪ Y) = P(X) + P(Y) − P(X)P(Y). Pelo complemento, a chance de nenhum ocorrer é 0,5 × 0,4 = 0,2, confirmando a união de 0,8.",
      "macete": "Desenhe dois círculos sobrepostos e conte a região comum uma única vez.",
      "erroComum": "Tratar independência como impossibilidade de ocorrência simultânea.",
      "comoBancaPensa": "A independência permite multiplicar as probabilidades para obter a interseção. Aqui a região comum corresponde a 30% dos resultados."
    }
  },
  {
    "id": "PCPE-56711",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Probabilidade",
    "subassunto": "Regra do produto para probabilidade conjunta",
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
    "enunciado": "Escolhendo-se um aluno do grupo de 200 alunos mencionados no texto 11A3-II de forma aleatória, a probabilidade de esse aluno não gostar de matemática e não ter atingido o nível mínimo de conhecimento é igual a",
    "alternativas": [
      "60%",
      "15%",
      "24%",
      "25%",
      "40%"
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "não gostar de matemática",
    "cognitivo": {
      "motivo": "Aplicar regra do produto para probabilidade conjunta para identificar a grandeza pedida.",
      "palavraCritica": "não gostar de matemática"
    },
    "comentario": {
      "resolucao": "C. Dos 200 alunos, 120 gostam de matemática. Restam 80 que não gostam. Entre estes, 60% ficaram abaixo do mínimo, ou seja, 48 alunos. Como o sorteio abrange todos os 200, a probabilidade pedida é 48/200 = 24%.\n\nUma vez calculado o número de estudantes com as duas características, volte à turma inteira para o sorteio. Usar somente o primeiro grupo como base devolveria a taxa condicional.\n\nAlternativa por alternativa:\nA) Errada: 60% toma como base apenas os 80 que não gostam da disciplina.\nB) Errada: 15% corresponde aos 30 alunos que gostam da disciplina e ficaram abaixo do mínimo, em relação aos 200.\nC) Certa: 24% reúne as duas condições e usa toda a turma como base.\nD) Errada: 25% é a taxa de desempenho insuficiente entre os que gostam de matemática.\nE) Errada: 40% inclui todos os que não gostam da disciplina, qualquer que seja o desempenho.",
      "fundamento": "Regra da cadeia para dois eventos\n\nMultiplique a fração do primeiro grupo pela fração que, dentro dele, também cumpre a segunda condição. Aqui a interseção reúne 48 de 200 alunos. Se N significa não gostar e I indica desempenho insuficiente, P(N ∩ I) = P(N) × P(I | N) = 0,40 × 0,60 = 0,24.",
      "macete": "Em uma árvore, siga o ramo dos 40% e depois o dos 60% dentro dele.",
      "erroComum": "Usar a taxa interna do subgrupo como resposta para o sorteio de toda a turma.",
      "comoBancaPensa": "A expressão de 200 alunos determina o denominador. O segundo percentual seleciona apenas parte dos 80 alunos do ramo escolhido."
    },
    "textoApoio": "Texto 11A3-II\n\nEm um grupo de 200 alunos, foi realizada uma pesquisa sobre o ensino de matemática. Desses alunos, 60% declararam gostar de matemática. No mesmo grupo de alunos, foi aplicado um teste de letramento matemático. No grupo que declarou gostar de matemática, 25% não atingiram o nível mínimo de conhecimento e, no grupo que declarou não gostar de matemática, esse índice foi de 60%."
  },
  {
    "id": "PCPE-10171",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Probabilidade",
    "subassunto": "União de eventos independentes",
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
    "enunciado": "Considerando três eventos independentes, E1, E2 e E3, e, tais que P(E1) = P(E2) = 0,4 e P(E3) = 0,2, e denotando seus eventos complementares respectivamente como, Ec1, Ec2 e Ec3, assinale a opção correta.",
    "alternativas": [
      "P(E1 ∪ Ec2 ∩ Ec3) = 0,688",
      "P(E1 ∩ E2 ∩ E3) = 0",
      "P(E1 ∪ E2 ∪ E3) = 1",
      "P(E1 ∩ E2 ∪ E3) = 0,2",
      "P(Ec1 ∩ Ec2 ∩ Ec3) = 0"
    ],
    "gabarito": "A",
    "pegadinha": "troca-numerica",
    "palavraChave": "três eventos independentes",
    "cognitivo": {
      "motivo": "Aplicar união de eventos independentes para identificar a grandeza pedida.",
      "palavraCritica": "três eventos independentes"
    },
    "comentario": {
      "resolucao": "A. Na opção A, calcule primeiro a interseção dos complementares de E2 e E3. Ela tem probabilidade 0,6 × 0,8 = 0,48. A união inclui todos os casos de E1 e, fora de E1, os casos em que nem E2 nem E3 ocorre. A soma é 0,4 + 0,6 × 0,48 = 0,688.\n\nOs 48% de casos em que os dois últimos eventos falham incluem parte de E1. Acrescente apenas 60% desses 48%, ou 28,8 pontos percentuais, aos 40% iniciais.\n\nAlternativa por alternativa:\nA) Certa: A parcela adicional fora de E1 vale 0,288. Somada a 0,4, confirma 0,688.\nB) Errada: A ocorrência simultânea dos três eventos tem probabilidade 0,4 × 0,4 × 0,2 = 0,032.\nC) Errada: A chance de ao menos um ocorrer é 1 − 0,288 = 0,712.\nD) Errada: A união de E3 com a interseção de E1 e E2 vale 0,2 + 0,8 × 0,16 = 0,328.\nE) Errada: Nenhum ocorrer tem probabilidade 0,6 × 0,6 × 0,8 = 0,288.",
      "fundamento": "Decomposição disjunta da união\n\nA ∪ B é a união disjunta de A com B fora de A. Na independência, P(A ∪ B) = P(A) + (1 − P(A))P(B). Para B igual à interseção dos complementares de E2 e E3, a independência dá P(E1 ∪ B) = P(E1) + P(B) − P(E1)P(B). Assim, 0,4 + 0,48 − 0,192 = 0,688.",
      "macete": "Separe a união em dois casos disjuntos, o primeiro evento e a parte do segundo que ficou de fora.",
      "erroComum": "Somar 0,4 e 0,48 sem descontar a sobreposição.",
      "comoBancaPensa": "A independência dos três eventos permite multiplicar também as probabilidades dos respectivos complementares."
    }
  },
  {
    "id": "PCPE-7282",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Funções",
    "subassunto": "Interseção de uma parábola com uma reta",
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
    "enunciado": "O governo estadual iniciou uma campanha publicitária com o intuito de informar a população a respeito do problema das ligações de ocorrências falsas para serviços de emergência oferecidos pelo SAMU e pelo corpo de bombeiros. Durante o ano em que a campanha foi veiculada, observou-se considerável redução no número de ocorrências falsas, fato que resultou em economia de recursos públicos. Os gastos relacionados à campanha em cada mês e o valor referente à economia de recursos públicos são descritos, respectivamente, pelas funções P(t) = - 2/5 . (t2 - 12t - 35) e E(t) = 2t + 9, em que P(t) e E(t) são dados em milhões de reais e t = 1 corresponde a primeiro de janeiro, t = 2, a primeiro de fevereiro e assim sucessivamente.  \n\nEm determinado momento, o valor gasto com a campanha mencionada foi igual ao valor economizado de recursos públicos em decorrência da campanha. A partir dessa informação, é correto afirmar que esse valor foi",
    "alternativas": [
      "inferior a 24,3 milhões.",
      "superior a 27,1 milhões.",
      "superior a 24,4 milhões e inferior a 24,9 milhões.",
      "superior a 25 milhões e inferior a 26,5 milhões.",
      "superior a 26,6 milhões e inferior a 27 milhões."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "valor gasto",
    "cognitivo": {
      "motivo": "Aplicar interseção de uma parábola com uma reta para identificar a grandeza pedida.",
      "palavraCritica": "valor gasto"
    },
    "comentario": {
      "resolucao": "D. Lendo t2 na transcrição como t², iguale as funções. Multiplicar por 5 dá −2t² + 24t + 70 = 10t + 45. Logo, 2t² − 14t − 25 = 0. A raiz positiva é (7 + √99)/2, aproximadamente 8,475. Substituindo em E(t), obtemos 16 + √99 milhões de reais.\n\nA raiz menor dá um instante negativo. Use a maior na expressão da receita e compare valores monetários com as alternativas. Como √99 é pouco menor que 10, a quantia se aproxima de 26 milhões por baixo.\n\nAlternativa por alternativa:\nA) Errada: O valor supera 25 milhões, logo supera 24,3 milhões.\nB) Errada: Como √99 é menor que 10, o resultado fica abaixo de 26 milhões.\nC) Errada: O teto de 24,9 milhões é inferior ao resultado de aproximadamente 25,95 milhões.\nD) Certa: O valor de 25,95 milhões pertence ao intervalo entre 25 e 26,5 milhões.\nE) Errada: O limite inferior de 26,6 milhões já supera o resultado.",
      "fundamento": "Igualdade de funções e fórmula quadrática\n\nNa interseção, as funções têm a mesma ordenada. Para ax² + bx + c = 0, as abscissas são (−b ± √Δ)/(2a). A equação quadrática tem discriminante 196 + 200 = 396. As raízes são (14 ± √396)/4. A negativa fica fora da campanha. A igualdade pressupõe tempo contínuo entre as datas indicadas.",
      "macete": "Depois de encontrar o instante, use a função linear para calcular o valor.",
      "erroComum": "Arredondar o instante para um mês inteiro antes de calcular a economia.",
      "comoBancaPensa": "A pergunta pede um valor em milhões. A raiz representa o tempo e precisa ser substituída em uma das funções."
    }
  },
  {
    "id": "PCPE-67021",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Funções",
    "subassunto": "Função afim e mudança de origem",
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
    "enunciado": "Considere que a população de Camaçari ao longo dos anos seja dada pela função P(t) = 5t + 250, em milhares de habitantes, em que t = 0 corresponde ao ano de 2010, t = 1 ao ano de 2011 e assim sucessivamente. Nesse caso, o número de habitantes de Camaçari em 2036 será",
    "alternativas": [
      "inferior a 364 mil.",
      "superior a 364 mil e inferior a 374 mil.",
      "superior a 374 mil e inferior a 385 mil.",
      "superior a 385 mil e inferior a 396 mil.",
      "superior a 396 mil."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "em 2036",
    "cognitivo": {
      "motivo": "Aplicar função afim e mudança de origem para identificar a grandeza pedida.",
      "palavraCritica": "em 2036"
    },
    "comentario": {
      "resolucao": "C. O ano de 2010 recebe o índice zero. Até 2036 decorrem 26 anos. O aumento previsto pelo modelo é de 26 × 5 = 130 mil habitantes. Somados aos 250 mil iniciais, resultam em 380 mil.\n\nConfira a escala por décadas. Em 2020 a projeção chega a 300 mil e em 2030 a 350 mil. Os seis anos seguintes somam 30 mil. Incluir 2010 como primeiro aumento deslocaria a estimativa em cinco mil.\n\nAlternativa por alternativa:\nA) Errada: O limite equivale a um aumento de 114 mil em relação a 2010. O modelo prevê 26 × 5 = 130 mil.\nB) Errada: Até o teto de 374 mil, o crescimento seria de 124 mil, seis mil a menos que a projeção.\nC) Certa: O valor 250 + 26 × 5 = 380 satisfaz 374 < 380 < 385, em milhares.\nD) Errada: O próprio limite de 385 mil exige 27 aumentos anuais de cinco mil, atingidos em 2037.\nE) Errada: Superar 396 mil exigiria crescer mais de 146 mil. Em 26 anos o acréscimo é de 130 mil.",
      "fundamento": "Modelo linear de taxa constante\n\nCom valor inicial P₀ e incremento anual r, P(t) = P₀ + rt. O argumento t conta anos transcorridos. Para um ano a, a população em milhares é 5(a − 2010) + 250. Em 2036, P(26) = 380.",
      "macete": "Subtraia o ano de referência antes de substituir o tempo.",
      "erroComum": "Contar 2010 como o primeiro ano de crescimento.",
      "comoBancaPensa": "O valor inicial já inclui a população em 2010. Cada intervalo anual acrescenta cinco mil habitantes no modelo."
    }
  },
  {
    "id": "PCPE-67020",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Funções",
    "subassunto": "Área sob o gráfico da velocidade",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2007,
    "origem": "CEBRASPE 2007, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "A velocidade de um avião, em m/s, t segundos após tocar o solo é determinada pela função V = 250 − 50t. Ao parar totalmente, o avião terá percorrido no solo a distância de",
    "alternativas": [
      "320 m.",
      "400 m.",
      "575 m.",
      "625 m."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "parar totalmente",
    "cognitivo": {
      "motivo": "Aplicar área sob o gráfico da velocidade para identificar a grandeza pedida.",
      "palavraCritica": "parar totalmente"
    },
    "comentario": {
      "resolucao": "D. Ao tocar o solo, o avião está a 250 m/s. A velocidade diminui 50 m/s a cada segundo e chega a zero em 5 segundos. Como a redução é uniforme, a velocidade média é (250 + 0)/2 = 125 m/s. Em 5 segundos, o avião percorre 625 m.\n\nManter 250 m/s por cinco segundos daria 1.250 m. Como o gráfico cai linearmente a zero, o triângulo ocupa metade do retângulo que representaria essa velocidade constante.\n\nAlternativa por alternativa:\nA) Errada: 320 m em 5 s exigiriam média de 64 m/s.\nB) Errada: 400 m em 5 s corresponderiam a 80 m/s de média.\nC) Errada: 575 m dariam média de 115 m/s, abaixo dos 125 m/s previstos.\nD) Certa: 125 m/s × 5 s = 625 m.",
      "fundamento": "Deslocamento com aceleração constante\n\nSob aceleração constante, Δs = (v inicial + v final)Δt/2. Aqui (250 + 0) × 5/2 = 625 m. Até a parada, a velocidade é não negativa. A distância é a área do triângulo de base 5 s e altura 250 m/s, ou seja, 5 × 250 ÷ 2 = 625 m.",
      "macete": "Desenhe a reta entre a velocidade inicial e o instante da parada.",
      "erroComum": "Multiplicar a velocidade inicial pelo tempo inteiro.",
      "comoBancaPensa": "O avião desacelera desde o primeiro instante. Usar 250 m/s durante todo o percurso dobraria a distância."
    }
  },
  {
    "id": "PCPE-7275",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Funções",
    "subassunto": "Máximo de uma função quadrática",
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
    "enunciado": "Em relação à situação apresentada no texto, é correto afirmar que o gasto máximo do governo estadual com a campanha ocorreu",
    "alternativas": [
      "no mês de maio e foi inferior a 27,5 milhões.",
      "no mês de junho e foi superior a 28 milhões.",
      "no mês de setembro e foi inferior a 29,5 milhões.",
      "no mês de julho e foi inferior a 28,5 milhões.",
      "no mês de agosto e foi superior a 29 milhões."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "gasto máximo",
    "cognitivo": {
      "motivo": "Aplicar máximo de uma função quadrática para identificar a grandeza pedida.",
      "palavraCritica": "gasto máximo"
    },
    "comentario": {
      "resolucao": "B. O gasto é dado por P. Lendo t2 como t², complete o quadrado para obter P(t) = 28,4 − 0,4(t − 6)². O termo subtraído é mínimo quando t = 6. Esse mês é junho e o gasto chega a 28,4 milhões de reais.\n\nCompare os meses vizinhos. Em ambos, o quadrado da diferença é um e a despesa cai 0,4 milhão. Quanto mais distante de junho, maior a parcela subtraída.\n\nAlternativa por alternativa:\nA) Errada: Em maio, P(5) = 28 milhões, acima de 27,5 milhões e abaixo do máximo.\nB) Certa: Junho corresponde ao vértice e 28,4 milhões superam 28 milhões.\nC) Errada: Setembro registra 24,8 milhões. A desigualdade vale, mas o pico já passou.\nD) Errada: Julho registra 28 milhões, o mesmo valor de maio e 0,4 milhão abaixo do máximo.\nE) Errada: Em agosto, P(8) = 26,8 milhões, abaixo de 29 milhões.",
      "fundamento": "Forma canônica da parábola\n\nEm a(t − h)² + k, com a negativo, o maior valor é k em t = h. Aqui h = 6 e k = 28,4. Como t² − 12t − 35 = (t − 6)² − 71, multiplicar por −2/5 produz uma parábola de concavidade para baixo com vértice em (6, 28,4).",
      "macete": "Identifique a função do gasto e confira as duas coordenadas do vértice.",
      "erroComum": "Escolher o mês apenas porque o gasto satisfaz a desigualdade da alternativa.",
      "comoBancaPensa": "A questão exige que o mês também seja o de maior gasto. A função E mede a economia e não entra nessa maximização."
    },
    "textoApoio": "O governo estadual iniciou uma campanha publicitária com o intuito de informar a população a respeito do problema das ligações de ocorrências falsas para serviços de emergência oferecidos pelo SAMU e pelo corpo de bombeiros. Durante o ano em que a campanha foi veiculada, observou-se considerável redução no número de ocorrências falsas, fato que resultou em economia de recursos públicos. Os gastos relacionados à campanha em cada mês e o valor referente à economia de recursos públicos são descritos, respectivamente, pelas funções P(t) = - 2/5 . ( t2 - 12t - 35) e E(t) = 2t + 9, em que P(t) e E(t) são dados em milhões de reais e t = 1 corresponde a primeiro de janeiro, t = 2, a primeiro de fevereiro e assim sucessivamente."
  },
  {
    "id": "PCPE-6977",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Funções",
    "subassunto": "Ordenada do vértice",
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
    "enunciado": "Se a função Q(i) = –i² + 40i + 84 expressar a quantidade Q(i) de chamadas telefônicas diárias, registrada em uma central de emergência, no i-ésimo dia de um certo mês, com i = 1, 2, 3, ..., 30, então a maior quantidade de chamadas diárias registrada nesse mês será igual a",
    "alternativas": [
      "1.936.",
      "484.",
      "20.",
      "459.",
      "42."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "maior quantidade de chamadas",
    "cognitivo": {
      "motivo": "Aplicar ordenada do vértice para identificar a grandeza pedida.",
      "palavraCritica": "maior quantidade de chamadas"
    },
    "comentario": {
      "resolucao": "B. Reescreva a função como Q(i) = 484 − (i − 20)². O quadrado é sempre não negativo e vale zero no dia 20, que pertence ao intervalo de 1 a 30. Nesse dia a central registra 484 chamadas.\n\nA questão pede distinguir o dia do valor registrado. O primeiro é a coordenada horizontal. O número de chamadas é calculado na função para esse dia.\n\nAlternativa por alternativa:\nA) Errada: 1.936 é o discriminante da equação Q(i) = 0. Para obter a altura do vértice aqui, ainda é preciso dividir por quatro.\nB) Certa: Q(20) = −400 + 800 + 84 = 484, o máximo do mês.\nC) Errada: 20 é o dia em que o pico ocorre.\nD) Errada: 459 é a quantidade dos dias 15 e 25, ambos a cinco dias do pico.\nE) Errada: 42 é uma raiz da função e fica fora do mês considerado.",
      "fundamento": "Vértice de uma parábola côncava\n\nSe a < 0, a função quadrática atinge o máximo em −b/(2a). Substituir o dia 20 devolve 484 chamadas. Para a = −1 e b = 40, o índice do vértice é −b/(2a) = 20. A concavidade é para baixo e o índice é inteiro e admissível, logo Q(20) é o máximo.",
      "macete": "Anote o par (dia, chamadas) e confira qual coordenada foi pedida.",
      "erroComum": "Responder com o dia do pico em vez da quantidade de chamadas.",
      "comoBancaPensa": "Em um domínio de dias inteiros, confira se o vértice está em um dia válido antes de usar sua altura."
    }
  },
  {
    "id": "PCPE-67059",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Funções",
    "subassunto": "Decaimento exponencial com temperatura ambiente constante",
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
    "enunciado": "Em uma investigação criminal, um perito verificou, quando da sua chegada, às 12h30min, que a temperatura de um corpo era de 32 °C. Uma hora depois, ao repetir a medição, verificou que a temperatura desse mesmo corpo era de 30 °C.\n\nA partir dessa situação hipotética, e considerando que a temperatura ambiente era de 22 °C e que a função que modela a variação da temperatura corporal T(t) em função do tempo t, em horas, seja dada na forma mostrada a seguir, em que TA é a temperatura ambiente, T1, a temperatura inicial medida pelo perito, e k, uma constante positiva, assinale a opção que corresponde ao horário em que a temperatura do corpo em questão era de 34,5 °C.\n\nT(t) = TA + (T1 − TA)(4/5)kt",
    "alternativas": [
      "11 h 15 min",
      "11 h 30 min",
      "11 h 45 min",
      "12 h 00 min",
      "12 h 15 min"
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "34,5 °C",
    "cognitivo": {
      "motivo": "Aplicar decaimento exponencial com temperatura ambiente constante para identificar a grandeza pedida.",
      "palavraCritica": "34,5 °C"
    },
    "comentario": {
      "resolucao": "B. Tome 12h30 como origem do tempo. A diferença entre o corpo e o ambiente passou de 10 °C para 8 °C em uma hora. Logo, a cada hora o modelo multiplica essa diferença por 0,8. Voltando uma hora, obtemos 10 ÷ 0,8 = 12,5 °C acima do ambiente. Somando 22 °C, chegamos aos 34,5 °C pedidos.\n\nTeste a resposta andando para a frente. O excesso inicial de 12,5 graus passa a 10 e depois a 8. Somado aos 22 do ambiente, reproduz 32 e 30 graus.\n\nAlternativa por alternativa:\nA) Errada: Às 11h15, t = −1,25 e o modelo fornece cerca de 35,22 °C.\nB) Certa: Às 11h30, t = −1 e a temperatura é 22 + 10 × 5/4 = 34,5 °C.\nC) Errada: Às 11h45, t = −0,75 e a temperatura é aproximadamente 33,82 °C.\nD) Errada: Ao meio-dia, meia hora antes da medição, o valor é cerca de 33,18 °C.\nE) Errada: Às 12h15, faltam 15 minutos para a medição e o valor é cerca de 32,57 °C.",
      "fundamento": "Reversão de decaimento geométrico\n\nSe a diferença para o ambiente é multiplicada por q a cada hora, recuperar a diferença anterior exige dividir por q. Na fórmula transcrita, kt é o expoente. Como (4/5)^k = (30 − 22)/(32 − 22) = 4/5, temos k = 1. Para o alvo, (4/5)^t = 12,5/10 = 5/4, portanto t = −1.",
      "macete": "Subtraia a temperatura ambiente antes de calcular a razão.",
      "erroComum": "Supor uma queda constante de 2 °C por hora.",
      "comoBancaPensa": "A queda de 2 °C vale para a hora observada. O fator constante atua sobre a diferença em relação ao ambiente."
    }
  },
  {
    "id": "PCPE-67057",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Funções",
    "subassunto": "Crescimento exponencial em períodos iguais",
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
    "enunciado": "Entre os anos de 1950 e 2010, a população da cidade de Joinville cresceu de forma aproximadamente exponencial. Segundo dados do IBGE, a população de Joinville era de aproximadamente 40 mil habitantes em 1950 e de 520 mil habitantes em 2010. O modelo de crescimento populacional é dado pela função P(t) = P₀∙eat, em que a é uma constante positiva, t = 0 corresponde ao ano de 1950 e cada unidade acrescida em t corresponde a 10 anos, por exemplo, o ano de 2070 corresponde a t = 12.\n\nNessa situação hipotética, considerando-se que eln x = x e que a cidade irá continuar crescendo segundo o modelo apresentado, é correto afirmar que a população estimada da cidade de Joinville, em 2070, será de",
    "alternativas": [
      "1 milhão e 600 mil habitantes.",
      "6 milhões e 760 mil habitantes.",
      "1 milhão e 40 mil habitantes.",
      "20 milhões e 800 mil habitantes.",
      "1 milhão de habitantes."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "em 2070",
    "cognitivo": {
      "motivo": "Aplicar crescimento exponencial em períodos iguais para identificar a grandeza pedida.",
      "palavraCritica": "em 2070"
    },
    "comentario": {
      "resolucao": "B. De 1950 a 2010 passam seis décadas. Nesse período, a população em milhares é multiplicada por 520 ÷ 40 = 13. De 2010 a 2070 passam outras seis décadas. Pelo modelo exponencial, aplica-se o mesmo fator aos 520 mil habitantes.\n\nO segundo intervalo começa com população treze vezes maior que a do primeiro. Usar o mesmo acréscimo absoluto substituiria o crescimento exponencial por uma progressão aritmética.\n\nAlternativa por alternativa:\nA) Errada: 1,6 milhão equivale a 40 vezes a população inicial. O fator acumulado em doze décadas é 169.\nB) Certa: 520 mil × 13 = 6.760.000 habitantes.\nC) Errada: 1,04 milhão apenas dobra a população de 2010. O fator de seis décadas é 13.\nD) Errada: 20,8 milhões equivalem a 520 mil vezes 40, confundindo o número inicial em milhares com o fator de crescimento.\nE) Errada: 1 milhão resulta de repetir o acréscimo absoluto de 480 mil, como em um modelo linear.",
      "fundamento": "Propriedade aditiva do expoente\n\nEm um modelo exponencial, o fator multiplicativo se repete em intervalos iguais. Assim 520.000 × 13 = 6.760.000. Lendo at como expoente de e, P(6)/P(0) = exp(6a) = 13. Como exp(12a) = exp(6a)², temos P(12) = 40.000 × 169.",
      "macete": "Marque os três anos em uma reta e escreva o mesmo multiplicador sobre cada intervalo.",
      "erroComum": "Repetir a diferença de habitantes em vez da razão.",
      "comoBancaPensa": "A projeção depende da hipótese de taxa constante. O fator pode ser calculado diretamente sem determinar a."
    }
  },
  {
    "id": "PCPE-67058",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Funções",
    "subassunto": "Funções inversas exponencial e logaritmo natural",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2010,
    "origem": "CEBRASPE 2010, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Uma pesquisa a respeito do crescimento populacional de certa comunidade constatou que esse crescimento varia segundo a lei P(t) = P₀·e^(0,1155t), em que e é a base do logaritmo natural, P₀ é a população da comunidade no início da pesquisa e P(t) é a população t anos depois do início da pesquisa. Nessa situação, tomando 0,693 como valor aproximado de ln 2, é correto afirmar que, 6 anos depois do início da pesquisa, a população inicial foi multiplicada por",
    "alternativas": [
      "6.",
      "5.",
      "4.",
      "3.",
      "2."
    ],
    "gabarito": "E",
    "pegadinha": "troca-numerica",
    "palavraChave": "6 anos",
    "cognitivo": {
      "motivo": "Aplicar funções inversas exponencial e logaritmo natural para identificar a grandeza pedida.",
      "palavraCritica": "6 anos"
    },
    "comentario": {
      "resolucao": "E. A razão entre a população final e a inicial é exp(0,1155t). Em seis anos, o expoente vale 0,1155 × 6 = 0,693. Com a aproximação fornecida, esse número é ln 2. Aplicar a exponencial devolve 2.\n\nDividir o valor final pelo inicial elimina a quantidade de partida. A igualdade exp(0,1155t) = 2 passa a uma equação linear quando se aplica o logaritmo natural.\n\nAlternativa por alternativa:\nA) Errada: Seis é a duração do período. Para multiplicar a população por seis, o expoente teria de ser ln 6.\nB) Errada: Um fator cinco exigiria ln 5, maior que 0,693.\nC) Errada: Quatro corresponde a duas duplicações, que levariam aproximadamente doze anos.\nD) Errada: Triplicar exigiria expoente ln 3, maior que o obtido.\nE) Certa: Como exp(ln 2) = 2, a população ao fim dos seis anos é aproximadamente o dobro da inicial.",
      "fundamento": "Tempo de duplicação exponencial\n\nPara taxa contínua positiva a, o tempo de duplicação é ln(2)/a. A razão 0,693/0,1155 dá 6. Na expressão transcrita, 0,1155t é o expoente de e. O tempo de duplicação satisfaz 0,1155t = ln 2, ou seja, t ≈ 0,693 ÷ 0,1155 = 6 anos.",
      "macete": "Compare o expoente calculado com o logaritmo dado antes de fazer aproximações.",
      "erroComum": "Usar 0,693 como fator de crescimento.",
      "comoBancaPensa": "A razão P(t)/P₀ é a exponencial do valor calculado. O tamanho inicial da população cancela na divisão."
    }
  },
  {
    "id": "PCPE-6972",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Progressões",
    "subassunto": "Termo geral da progressão aritmética",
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
    "enunciado": "Em determinado dia, uma central telefônica da segurança pública para chamadas de emergência registrou, entre 6 e 7 horas da manhã, um total de 12 ligações. Nesse dia, entre as 6 e as 19 horas, a quantidade de ligações por hora aumentou em progressão aritmética com razão igual a 4.\nNessa situação, a quantidade de ligações registrada entre 18 e 19 horas foi igual a",
    "alternativas": [
      "52.",
      "56.",
      "60.",
      "64.",
      "72."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "entre 18 e 19 horas",
    "cognitivo": {
      "motivo": "Aplicar termo geral da progressão aritmética para identificar a grandeza pedida.",
      "palavraCritica": "entre 18 e 19 horas"
    },
    "comentario": {
      "resolucao": "C. Identifique cada faixa pelo horário em que começa. A primeira começa às 6 h e já tem 12 ligações. Até a faixa iniciada às 18 h, há 18 − 6 = 12 aumentos de quatro ligações cada. Somando as 48 ligações adicionais às 12 iniciais, obtemos 60.\n\nConte as transições entre os horários. O primeiro registro já traz doze ligações e não recebe outro aumento no instante inicial. A diferença de horários fornece o número de acréscimos.\n\nAlternativa por alternativa:\nA) Errada: 52 ligações correspondem a dez aumentos, na faixa das 16 às 17 h.\nB) Errada: 56 ligações correspondem à faixa anterior, das 17 às 18 h.\nC) Certa: O 13º intervalo tem 12 + 12 × 4 = 60 ligações.\nD) Errada: 64 resulta de aplicar 13 aumentos, um a mais que o necessário.\nE) Errada: 72 exigiria 15 aumentos, além do período descrito.",
      "fundamento": "Soma de incrementos constantes\n\nCom doze intervalos de quatro ligações, o crescimento acumulado é 12 × 4 = 48 ligações. Em uma PA de razão r, o termo de ordem n é aₙ = a₁ + (n − 1)r. Para n = 13, temos a₁₃ = 12 + (13 − 1) × 4 = 60.",
      "macete": "Subtraia os horários de início das duas faixas para contar os aumentos.",
      "erroComum": "Confundir o número de faixas com o número de aumentos.",
      "comoBancaPensa": "A pergunta trata apenas da última hora. Somar todos os termos daria o total de chamadas do período inteiro."
    }
  },
  {
    "id": "PCPE-6971",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Progressões",
    "subassunto": "Progressão geométrica com valor inicial no mês zero",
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
    "enunciado": "Em uma central telefônica de serviços de emergência de certo município, 20% das chamadas recebidas eram trotes. Para resolver esse problema, a secretaria de segurança pública modernizou os sistemas de modo a coibir esse tipo de crime. Após a modernização do sistema, percebeu-se que a porcentagem mensal desse tipo de chamada decresceu em progressão geométrica com razão igual a 0,8 ao mês.\n\nConsiderando que 0,8¹² = 0,07 e que, no décimo segundo mês após a modernização, a quantidade de ligações recebidas na central telefônica tenha sido igual a 250.000, então o número de trotes recebidos no referido mês foi igual a",
    "alternativas": [
      "3.500.",
      "14.000.",
      "17.500.",
      "40.000.",
      "50.000."
    ],
    "gabarito": "A",
    "pegadinha": "troca-numerica",
    "palavraChave": "décimo segundo mês após a modernização",
    "cognitivo": {
      "motivo": "Aplicar progressão geométrica com valor inicial no mês zero para identificar a grandeza pedida.",
      "palavraCritica": "décimo segundo mês após a modernização"
    },
    "comentario": {
      "resolucao": "A. A taxa inicial de trotes era 20%. Em doze meses, ela foi multiplicada doze vezes por 0,8. Com a aproximação fornecida, restam 20% × 0,07 = 1,4% das chamadas do mês. Assim, 250.000 × 0,014 = 3.500 trotes.\n\nSepare o percentual inicial da taxa que o reduz. O valor 0,07 aproxima a fração que resta do percentual inicial depois de doze reduções, não a fração de todas as chamadas.\n\nAlternativa por alternativa:\nA) Certa: 1% de 250.000 são 2.500 chamadas e 0,4% são mais 1.000. A soma confirma 3.500.\nB) Errada: 14.000 equivalem a 5,6% das chamadas, quatro vezes a taxa calculada.\nC) Errada: 17.500 aplica 7% diretamente ao total e ignora que a taxa inicial era 20%.\nD) Errada: 40.000 usa a taxa de 16% obtida após apenas uma redução.\nE) Errada: 50.000 aplica a taxa original de 20%, sem nenhuma redução.",
      "fundamento": "Redução percentual composta\n\nUma redução de 20% conserva o fator 0,8 em cada etapa. Com a aproximação indicada, 250.000 × 0,20 × 0,07 = 3.500. Se p₀ = 0,20, então pₙ = p₀ × 0,8ⁿ. O valor de 0,8¹² é aproximadamente 0,06872. Para reproduzir o gabarito, use 0,07 conforme o enunciado.",
      "macete": "Calcule primeiro a porcentagem final e só depois o número de chamadas.",
      "erroComum": "Usar 0,07 como se fosse a proporção final de trotes.",
      "comoBancaPensa": "A razão atua sobre a porcentagem de trotes. O total de 250.000 é o volume de chamadas do próprio mês analisado."
    }
  },
  {
    "id": "PCPE-29283",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Progressões",
    "subassunto": "Termos consecutivos de uma progressão geométrica",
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
    "enunciado": "Nessa situação hipotética, a quantidade de processos protocolados nessa secretaria durante os meses de junho e julho de 2019 foi igual a",
    "alternativas": [
      "320.",
      "480.",
      "640.",
      "960.",
      "1.270."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "junho e julho",
    "cognitivo": {
      "motivo": "Aplicar termos consecutivos de uma progressão geométrica para identificar a grandeza pedida.",
      "palavraCritica": "junho e julho"
    },
    "comentario": {
      "resolucao": "D. Janeiro já conta como o primeiro mês, com 10 processos. Até junho ocorrem cinco duplicações, chegando a 10 × 2⁵ = 320. Em julho entram outros 640 processos. Juntos, os dois meses somam 960.\n\nJaneiro já tem dez processos. Conte as transições até junho, passando por 20 em fevereiro, 40 em março, 80 em abril e 160 em maio. Junho é o sexto termo, com cinco multiplicações. Julho acrescenta o dobro do valor de junho.\n\nAlternativa por alternativa:\nA) Errada: 320 considera apenas junho.\nB) Errada: 480 soma maio e junho, com 160 e 320 processos.\nC) Errada: 640 considera apenas julho.\nD) Certa: 320 + 640 = 960 processos nos meses pedidos.\nE) Errada: 1.270 acumula todos os meses de janeiro a julho.",
      "fundamento": "Soma de termos adjacentes de uma PG\n\nPara dois termos consecutivos de razão q, a soma é aₙ(1 + q). Aqui 320 × (1 + 2) = 960. Com razão 2, o termo de ordem n vale 10 × 2^(n − 1). A soma do sexto com o sétimo é 10 × 2⁵ × (1 + 2).",
      "macete": "Para dois meses consecutivos com duplicação, triplique o valor do primeiro mês pedido.",
      "erroComum": "Somar desde janeiro quando a pergunta delimita dois meses.",
      "comoBancaPensa": "A data inicial fixa o índice dos termos. O período de contagem começa em junho."
    },
    "textoApoio": "No dia 1.º de janeiro de 2019, uma nova secretaria foi criada em certo tribunal, a fim de receber todos os processos a serem protocolados nessa instituição. Durante o mês de janeiro de 2019, 10 processos foram protocolados nessa secretaria; a partir de então, a quantidade mensal de processos protocolados na secretaria durante esse ano formou uma progressão geométrica de razão igual a 2."
  },
  {
    "id": "PCPE-35461",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Inequações",
    "subassunto": "Sinal de um trinômio quadrático",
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
    "enunciado": "A quantidade de tentativas mensais de invasão virtual a uma rede de computadores vem sendo registrada durante certo tempo e, no último mês, essa quantidade foi igual ao maior valor de x que satisfaz a desigualdade \n-\n𝑥\n2\n+\n70\n𝑥\n-\n600\n≥\n0\n.\n\nNessa situação hipotética, a quantidade de tentativas de invasão virtual registradas no último mês foi igual a",
    "alternativas": [
      "10.",
      "35.",
      "60.",
      "625.",
      "2.500."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "maior valor de x",
    "cognitivo": {
      "motivo": "Aplicar sinal de um trinômio quadrático para identificar a grandeza pedida.",
      "palavraCritica": "maior valor de x"
    },
    "comentario": {
      "resolucao": "C. A potência aparece fragmentada na transcrição. A inequação quadrática é −x² + 70x − 600 ≥ 0. Fatorando, obtemos (x − 10)(60 − x) ≥ 0. Entre 10 e 60 os dois fatores são positivos. Nos extremos o produto é zero e fora do intervalo é negativo.\n\nx − 35\n\nAlternativa por alternativa:\nA) Errada: 10 é o menor valor permitido.\nB) Errada: 35 é a abscissa do vértice, onde a expressão atinge o máximo.\nC) Certa: 60 zera a expressão e qualquer valor maior torna o produto negativo.\nD) Errada: 625 é o valor da expressão em x = 35.\nE) Errada: 2.500 é o discriminante da equação associada.",
      "fundamento": "Sinal do produto de fatores lineares\n\nUm produto é não negativo se os fatores tiverem sinais iguais ou algum deles for zero. Aqui  A forma 625 − (x − 35)² mostra que a distância de x a 35 deve ser no máximo 25. Assim, 10 ≤ x ≤ 60.",
      "macete": "Marque os extremos com pontos fechados quando a igualdade for permitida.",
      "erroComum": "Calcular o máximo da expressão em vez do maior x admissível.",
      "comoBancaPensa": "A quantidade de tentativas é representada por x. Procure o extremo direito do conjunto solução."
    }
  },
  {
    "id": "PCPE-35442",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Inequações",
    "subassunto": "Inequação quadrática estrita",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2023,
    "origem": "CEBRASPE 2023, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Uma empresa verificou que só haverá lucro na venda de 100 unidades de determinado produto  e o seu preço p satisfizer à desigualdade - 10p2 + 480p - 4.320 > 0. Nesse caso, para que a empresa registre lucro na venda do produto, é necessário que",
    "alternativas": [
      "R$ 12,00 < p < R$ 36,00.",
      "p = R$ 1.440,00.",
      "p > 0.",
      "p > R$ 36,00.",
      "0 < p < R$ 12,00."
    ],
    "gabarito": "A",
    "pegadinha": "troca-numerica",
    "palavraChave": "registre lucro",
    "cognitivo": {
      "motivo": "Aplicar inequação quadrática estrita para identificar a grandeza pedida.",
      "palavraCritica": "registre lucro"
    },
    "comentario": {
      "resolucao": "A. Lendo p2 como p², fatoramos o lucro em 10(p − 12)(36 − p). Entre 12 e 36 os dois fatores variáveis são positivos. Nos extremos o lucro é zero. Fora desse intervalo os fatores têm sinais opostos.\n\nO ponto médio 24 produz fatores de sinais contrários. Já 12 e 36 anulam o produto, de modo que nenhum dos dois preços gera lucro estritamente positivo.\n\nAlternativa por alternativa:\nA) Certa: A faixa aberta de R$ 12 a R$ 36 descreve exatamente os preços com lucro positivo.\nB) Errada: 1.440 é o lucro máximo em reais, atingido quando o preço é R$ 24.\nC) Errada: Todo preço lucrativo é positivo, mas essa condição isolada inclui preços com prejuízo, como R$ 10.\nD) Errada: Acima de R$ 36 o fator 36 − p é negativo e o outro é positivo.\nE) Errada: Abaixo de R$ 12 o fator p − 12 é negativo e o outro é positivo.",
      "fundamento": "Inversão da desigualdade por fator negativo\n\nMultiplicar ou dividir por um número negativo inverte o sentido da desigualdade. O produto (p − 12)(p − 36) deve ser negativo. Dividindo por −10 e invertendo o sinal, resulta p² − 48p + 432 < 0. As raízes 12 e 36 têm soma 48 e produto 432.",
      "macete": "Teste R$ 24 entre as raízes e verifique se os extremos dão lucro.",
      "erroComum": "Incluir os preços de equilíbrio em uma faixa de lucro estritamente positivo.",
      "comoBancaPensa": "A redação usa necessário, o que também vale para p positivo. O gabarito A adota a leitura de que se pede a faixa completa de preços que satisfaz a inequação."
    }
  },
  {
    "id": "PCPE-69718",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Grandezas e medidas",
    "subassunto": "Conversão de área e proporcionalidade direta",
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
    "enunciado": "Em um setor comercial, o valor anual do IPTU é R$ 150,00 a cada 10 metros quadrados construídos. Considerando que esse setor tem 0,4 quilômetros quadrados de área construída, então, o valor total do IPTU a ser arrecadado em um ano pela prefeitura nesse setor será igual a",
    "alternativas": [
      "R$ 6.000.",
      "R$ 60.000.",
      "R$ 600.000.",
      "R$ 6.000.000.",
      "R$ 60.000.000."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "a cada 10 metros quadrados",
    "cognitivo": {
      "motivo": "Aplicar conversão de área e proporcionalidade direta para identificar a grandeza pedida.",
      "palavraCritica": "a cada 10 metros quadrados"
    },
    "comentario": {
      "resolucao": "D. Um quadrado com 1 km de lado mede 1.000 m em cada direção. Assim, 0,4 km² equivalem a 400.000 m². Dividindo a área por 10 m², obtemos 40.000 parcelas de R$ 150 por ano.\n\nFaça a conta de duas maneiras. Cada parcela de dez metros quadrados custa R$ 150. A mesma tarifa equivale a R$ 15 por metro quadrado. Ambas levam ao mesmo custo anual.\n\nAlternativa por alternativa:\nA) Errada: R$ 6.000 correspondem a apenas 400 m², resultado de usar o fator linear de conversão.\nB) Errada: R$ 60.000 cobririam 4.000 m², um centésimo da área informada.\nC) Errada: R$ 600.000 cobririam 40.000 m², um décimo da área.\nD) Certa: 40.000 × 150 = 6.000.000 de reais por ano.\nE) Errada: R$ 60 milhões resultam de cobrar R$ 150 por metro quadrado individual.",
      "fundamento": "Escala quadrática das unidades de área\n\nUma conversão linear por fator k implica conversão de área por k². Portanto 400.000 × 15 = 6.000.000 de reais ao ano. 1 km² = (1.000 m)² = 1.000.000 m². A tarifa unitária do problema é R$ 150 ÷ 10 = R$ 15 por m². Logo, 400.000 × 15 = 6.000.000.",
      "macete": "Escreva o preço por metro quadrado antes de multiplicar pela área.",
      "erroComum": "Usar o fator de conversão de comprimento para uma superfície.",
      "comoBancaPensa": "A área envolve duas dimensões e a tarifa cobre dez unidades de área. Cada etapa tem seu próprio fator."
    }
  },
  {
    "id": "PCPE-6970",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Grandezas e medidas",
    "subassunto": "Conversão de horas em minutos",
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
    "enunciado": "Uma equipe de bombeiros realiza determinado procedimento em 50 minutos. Se um treinamento for realizado para que esse tempo seja diminuído em 0,2 hora, então o tempo máximo que se deseja obter na realização desse procedimento após o treinamento será de",
    "alternativas": [
      "12 minutos.",
      "30 minutos.",
      "38 minutos.",
      "40 minutos.",
      "48 minutos."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "diminuído em 0,2 hora",
    "cognitivo": {
      "motivo": "Aplicar conversão de horas em minutos para identificar a grandeza pedida.",
      "palavraCritica": "diminuído em 0,2 hora"
    },
    "comentario": {
      "resolucao": "C. A redução é um quinto de hora. Como uma hora tem 60 minutos, a equipe deve economizar 60 ÷ 5 = 12 minutos. O tempo máximo após o treinamento é 50 − 12 = 38 minutos.\n\nA fração usa a hora como referência. Aplicá-la aos 50 minutos atuais produziria uma economia de dez minutos, dois a menos que o necessário. Confira que 38 + 12 recompõe o tempo inicial.\n\nAlternativa por alternativa:\nA) Errada: 12 minutos medem a economia desejada.\nB) Errada: 30 minutos resultariam de descontar 20 minutos, que equivalem a um terço de hora.\nC) Certa: 38 minutos deixam exatamente 12 minutos de redução em relação aos 50 iniciais.\nD) Errada: 40 minutos resultam de reduzir 20% dos 50 minutos iniciais.\nE) Errada: 48 minutos descontam só dois minutos.",
      "fundamento": "Subtração de durações em unidade comum\n\nA quinta parte de uma hora equivale a 0,2 × 60 = 12 minutos. Uma duração de h horas equivale a 60h minutos. A diferença entre o tempo inicial e a meta é 0,2 × 60 = 12 minutos.",
      "macete": "Associe cada décimo de hora a seis minutos.",
      "erroComum": "Interpretar 0,2 hora como 20% do tempo inicial.",
      "comoBancaPensa": "A unidade hora define a base da fração. A expressão diminuído em indica quanto subtrair."
    }
  },
  {
    "id": "PCPE-69717",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Grandezas e medidas",
    "subassunto": "Conversão entre unidades de tempo",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2023,
    "origem": "CEBRASPE 2023, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "Um acidente envolvendo um poste de distribuição de energia elétrica causou, em uma comunidade, um blecaute que durou exatamente 2,17 horas. Nessa situação hipotética, a duração do referido blecaute equivale a",
    "alternativas": [
      "2 horas, 1 minuto e 7 segundos.",
      "2 horas, 10 minutos e 12 segundos.",
      "2 horas, 17 minutos e 0 segundo.",
      "2 horas, 10 minutos e 20 segundos."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "2,17 horas",
    "cognitivo": {
      "motivo": "Aplicar conversão entre unidades de tempo para identificar a grandeza pedida.",
      "palavraCritica": "2,17 horas"
    },
    "comentario": {
      "resolucao": "B. Separe as duas horas inteiras. A fração de 0,17 hora equivale a 0,17 × 60 = 10,2 minutos. Separe os dez minutos inteiros e converta o restante em segundos. São 0,2 × 60 = 12 segundos.\n\nA parte decimal de um minuto mede uma fração de sessenta segundos. A conversão inversa confirma que (10 × 60 + 12)/3.600 = 0,17 hora.\n\nAlternativa por alternativa:\nA) Errada: Um minuto e sete segundos somam 67 segundos, muito abaixo dos 612 segundos da fração de hora.\nB) Certa: Dez minutos e doze segundos somam 612 segundos, exatamente 17 centésimos de hora.\nC) Errada: Dezessete minutos equivalem a 17/60 de hora, enquanto o enunciado indica 17/100.\nD) Errada: Dez minutos e vinte segundos somam 620 segundos, oito a mais que o devido.",
      "fundamento": "Conversão sexagesimal de frações de hora\n\nCada centésimo de hora representa 36 segundos. Dezessete centésimos dão 17 × 36 = 612 segundos. Uma hora tem 3.600 segundos. Logo, 17 × 3.600 ÷ 100 = 612 segundos. A divisão de 612 por 60 dá quociente 10 e resto 12.",
      "macete": "A cada etapa, multiplique apenas a parte decimal por 60.",
      "erroComum": "Ler os dígitos após a vírgula como minutos de um relógio.",
      "comoBancaPensa": "A escrita decimal divide a hora em centésimos. Para expressar a duração no relógio, agrupe os segundos de sessenta em sessenta."
    }
  },
  {
    "id": "PCPE-69719",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Grandezas e medidas",
    "subassunto": "Volume do paralelepípedo retângulo",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2018,
    "origem": "CEBRASPE 2018, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 100,
    "probReaparecer": 0.65,
    "enunciado": "O preço do litro de determinado produto de limpeza é igual a R$ 0,32. Se um recipiente tem a forma de um paralelepípedo retângulo reto, medindo internamente 1,2 dam × 125 cm × 0,08 hm, então o preço que se pagará para encher esse recipiente com o referido produto de limpeza será igual a",
    "alternativas": [
      "R$ 3,84.",
      "R$ 38,40.",
      "R$ 384,00.",
      "R$ 3.840,00.",
      "R$ 38.400,00."
    ],
    "gabarito": "E",
    "pegadinha": "troca-numerica",
    "palavraChave": "preço do litro",
    "cognitivo": {
      "motivo": "Aplicar volume do paralelepípedo retângulo para identificar a grandeza pedida.",
      "palavraCritica": "preço do litro"
    },
    "comentario": {
      "resolucao": "E. Converta as dimensões internas para metros. Temos 1,2 dam = 12 m, 125 cm = 1,25 m e 0,08 hm = 8 m. O volume é 12 × 1,25 × 8 = 120 m³. Como cada metro cúbico contém mil litros, a compra será de 120.000 litros.\n\nVerifique a unidade antes de multiplicar as dimensões. A conversão do metro cúbico para o litro envolve dez decímetros em cada uma das três dimensões, gerando o fator mil.\n\nAlternativa por alternativa:\nA) Errada: R$ 3,84 compram apenas 12 litros.\nB) Errada: R$ 38,40 resultam de cobrar por 120 litros, confundindo metros cúbicos com litros.\nC) Errada: R$ 384 pagam 1.200 litros, um centésimo do volume necessário.\nD) Errada: R$ 3.840 cobrem 12.000 litros, um décimo da capacidade.\nE) Certa: 120.000 × 0,32 = 38.400 reais.",
      "fundamento": "Volume de um prisma reto de base retangular\n\nPara base retangular ab e altura h, V = abh. Um decímetro cúbico corresponde a um litro. O volume é o produto das três dimensões. Em decímetros, 120 × 12,5 × 80 = 120.000 dm³. Cada dm³ equivale a um litro.",
      "macete": "Converta as três medidas em decímetros para obter litros diretamente.",
      "erroComum": "Aplicar o preço por litro ao volume expresso em metros cúbicos.",
      "comoBancaPensa": "O preço está vinculado à unidade de capacidade. Confira a unidade antes de multiplicar pelo preço."
    }
  },
  {
    "id": "PCPE-63258",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Escalas",
    "subassunto": "Razão entre distância gráfica e real",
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
    "enunciado": "Uma das informações básicas que compõem os mapas ambientais é a escala cartográfica. Um mapa no qual 10 cm correspondem a 5 km no terreno está na escala de",
    "alternativas": [
      "1:10.000.",
      "1:25.000.",
      "1:50.000.",
      "1:100.000.",
      "1:250.000."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "10 cm correspondem a 5 km",
    "cognitivo": {
      "motivo": "Aplicar razão entre distância gráfica e real para identificar a grandeza pedida.",
      "palavraCritica": "10 cm correspondem a 5 km"
    },
    "comentario": {
      "resolucao": "C. Divida as duas medidas por dez. Cada centímetro do mapa representa meio quilômetro no terreno. São 500 metros, ou 50.000 centímetros. A escala é 1:50.000.\n\nO denominador informa quantos centímetros reais cabem em um centímetro do mapa. Dividir 5 km pelos 10 cm desenhados dá 0,5 km por centímetro. Multiplique a escala encontrada por dez e volte a quilômetros para conferir.\n\nAlternativa por alternativa:\nA) Errada: Na escala 1:10.000, os 10 cm representam 1 km.\nB) Errada: Na escala 1:25.000, representam 2,5 km.\nC) Certa: Dez vezes 50.000 cm são 500.000 cm, exatamente 5 km.\nD) Errada: Com denominador 100.000, os 10 cm correspondem a 10 km.\nE) Errada: Com denominador 250.000, a distância real seria 25 km.",
      "fundamento": "Definição de escala cartográfica\n\nA escala é o quociente adimensional entre o comprimento no desenho e a distância correspondente no terreno. Expresse ambas as distâncias em centímetros. A razão 10/500.000 simplifica para 1/50.000.",
      "macete": "Descubra primeiro quanto vale um centímetro no terreno.",
      "erroComum": "Usar 500 como denominador sem converter metros em centímetros.",
      "comoBancaPensa": "A escala numérica é uma razão sem unidade. As unidades se cancelam quando são iguais."
    }
  },
  {
    "id": "PCPE-63259",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Escalas",
    "subassunto": "Distância gráfica em escala numérica",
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
    "enunciado": "Em um mapa na escala de 1:25.000, a distância entre dois pontos separados de 5 km no terreno será de",
    "alternativas": [
      "10 cm.",
      "15 cm.",
      "20 cm.",
      "25 cm.",
      "30 cm."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "separados de 5 km",
    "cognitivo": {
      "motivo": "Aplicar distância gráfica em escala numérica para identificar a grandeza pedida.",
      "palavraCritica": "separados de 5 km"
    },
    "comentario": {
      "resolucao": "C. Um centímetro no mapa equivale a 25.000 cm no terreno, ou 250 m. Para representar os 5.000 m reais, precisamos de 5.000 ÷ 250 = 20 centímetros.\n\nComece com uma distância menor. Um quilômetro exige quatro segmentos de 250 metros, portanto ocupa 4 cm no desenho. Repetir essa unidade cinco vezes produz os 20 cm. Essa é uma conversão de comprimento, por isso o fator não é elevado ao quadrado.\n\nAlternativa por alternativa:\nA) Errada: 10 cm representam 2.500 m, metade da distância pedida.\nB) Errada: 15 cm representam 3.750 m.\nC) Certa: 20 cm representam 5.000 m, exatamente 5 km.\nD) Errada: 25 cm representam 6.250 m.\nE) Errada: 30 cm representam 7.500 m.",
      "fundamento": "Redução linear em escala fixa\n\nA razão desenho/terreno é constante. Com N = 25.000, cada centímetro desenhado equivale a 250 metros. Se a escala é 1:N, a distância gráfica é a distância real dividida por N na mesma unidade. Aqui, 500.000 cm ÷ 25.000 = 20 cm.",
      "macete": "Nessa escala, quatro centímetros representam um quilômetro. Multiplique quatro por cinco.",
      "erroComum": "Dividir 5.000 metros por 25.000 e ler o resultado como centímetros.",
      "comoBancaPensa": "A divisão preserva a unidade usada na distância real. Se começar em metros, converta 0,2 m para 20 cm ao final."
    }
  },
  {
    "id": "PCPE-63280",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Escalas",
    "subassunto": "Conversão de quilômetros em distância gráfica",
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
    "enunciado": "Em um mapa na escala 1:250.000, a distância de 125 km entre duas cidades será de",
    "alternativas": [
      "5 cm.",
      "10 cm.",
      "20 cm.",
      "40 cm.",
      "50 cm."
    ],
    "gabarito": "E",
    "pegadinha": "troca-numerica",
    "palavraChave": "125 km",
    "cognitivo": {
      "motivo": "Aplicar conversão de quilômetros em distância gráfica para identificar a grandeza pedida.",
      "palavraCritica": "125 km"
    },
    "comentario": {
      "resolucao": "E. A escala 1:250.000 indica que cada centímetro do mapa cobre 250.000 cm reais. Isso equivale a 2,5 km. A distância entre as cidades ocupa 125 ÷ 2,5 = 50 cm no mapa.\n\nUse um trecho de referência. Quatro centímetros do mapa cobrem dez quilômetros. Doze trechos completos representam 120 km e ocupam 48 cm. Os cinco quilômetros finais acrescentam dois centímetros. Essa decomposição confirma a posição da vírgula.\n\nAlternativa por alternativa:\nA) Errada: 5 cm cobrem 12,5 km, um décimo do percurso.\nB) Errada: 10 cm equivalem a 25 km.\nC) Errada: 20 cm representam 50 km.\nD) Errada: 40 cm correspondem a 100 km, faltando 25 km.\nE) Certa: 50 × 2,5 km = 125 km, o que confirma os 50 cm.",
      "fundamento": "Proporcionalidade entre mapa e terreno\n\nEm escala 1:N, a medida real é N vezes a medida desenhada. Aqui 50 cm × 250.000 = 12.500.000 cm. Cada quilômetro tem 100.000 centímetros. Dividindo 12.500.000 cm por 250.000, obtemos 50 cm.",
      "macete": "Use um trecho de 10 cm como referência. São cinco trechos de 25 km.",
      "erroComum": "Ler 250.000 cm como 25 km e reduzir a resposta por um fator dez.",
      "comoBancaPensa": "Para interpretar o denominador em quilômetros por centímetro, divida por 100.000."
    }
  },
  {
    "id": "PCPE-6974",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Geometria plana",
    "subassunto": "Área do retângulo e porcentagem",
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
    "enunciado": "“...e, graças à atuação do corpo de bombeiros, apenas 5% da reserva florestal foi perdida no incêndio”. \n\nConsiderando-se que o formato da reserva florestal citada no trecho da reportagem precedente corresponda a um retângulo de 800 metros de largura por 1.200 metros de comprimento, conclui-se que a área queimada no incêndio, em m², corresponde a",
    "alternativas": [
      "760.",
      "1.140.",
      "48.000.",
      "192.000.",
      "480.000."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "5% da reserva",
    "cognitivo": {
      "motivo": "Aplicar área do retângulo e porcentagem para identificar a grandeza pedida.",
      "palavraCritica": "5% da reserva"
    },
    "comentario": {
      "resolucao": "C. A reserva ocupa 800 × 1.200 = 960.000 m². A cada 100 m² da reserva, 5 m² foram perdidos. Como 5% equivalem a um vigésimo, a área queimada foi de 960.000 ÷ 20 = 48.000 m².\n\nSepare perda e área preservada. Subtraindo 48.000 do total, sobram 912.000 m². Essa diferença corresponde a 95% da área, confirmando qual parcela foi atingida.\n\nAlternativa por alternativa:\nA) Errada: 760 é o resultado de manter 95% da largura de 800 metros. Essa conta fornece um comprimento.\nB) Errada: 1.140 corresponde a 95% do comprimento de 1.200 metros, também uma medida linear.\nC) Certa: 48.000 m² representam exatamente 5% dos 960.000 m².\nD) Errada: 192.000 m² correspondem a 20% da reserva.\nE) Errada: 480.000 m² equivalem à metade da área total, ou 50%.",
      "fundamento": "Fração percentual da área retangular\n\nPara largura l e comprimento c, uma fração p% da área mede lc × p/100. Aqui 5 × 9.600 = 48.000 m². A área é o produto das dimensões perpendiculares. Cada 1% corresponde a 960.000 ÷ 100 = 9.600 m². Cinco dessas partes somam 48.000 m².",
      "macete": "Calcule 10% da área e divida esse resultado por dois.",
      "erroComum": "Aplicar o percentual de perda separadamente às duas dimensões e multiplicar os resultados.",
      "comoBancaPensa": "A reportagem fornece a fração da superfície perdida. Aplicar a taxa aos dois lados produziria 0,05² da área."
    }
  },
  {
    "id": "PCPE-29024",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Geometria espacial",
    "subassunto": "Volume de prismas e pirâmides",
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
    "enunciado": "Durante uma atividade prática de modelagem geométrica, os estudantes de uma turma construíram maquetes de dois sólidos, uma pirâmide de base quadrada e um prisma reto de base quadrada, ambos com a mesma altura e a mesma área de base, feitos com o mesmo tipo de papel. Após a conclusão da atividade, um supervisor pedagógico solicitou que os estudantes comparassem os volumes dos dois sólidos.\n\nCom base nessa situação hipotética, é correto afirmar que",
    "alternativas": [
      "o volume do prisma é igual ao quadrado da área da base vezes a altura.",
      "a pirâmide e o prisma têm o mesmo volume, pois ambos têm base e altura idênticas.",
      "a pirâmide tem o dobro do volume do prisma, pois possui menos faces.",
      "a pirâmide tem um terço do volume do prisma, pois essa é a relação entre seus volumes.",
      "o volume da pirâmide é maior que o do prisma, pois o vértice daquela está acima do centro da base."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "mesma área de base",
    "cognitivo": {
      "motivo": "Aplicar volume de prismas e pirâmides para identificar a grandeza pedida.",
      "palavraCritica": "mesma área de base"
    },
    "comentario": {
      "resolucao": "D. Chame a área comum das bases de B e a altura de h. O prisma mantém a mesma seção ao longo da altura e tem volume Bh. A pirâmide afunila até o vértice e seu volume é Bh/3. Dividindo o segundo volume pelo primeiro, sobra 1/3.\n\nAdote uma base de 12 m² e uma altura de 3 m. O prisma ocupa 36 m³ e a pirâmide 12 m³. A divisão 12/36 ilustra por que o tamanho da base não interfere no resultado.\n\nAlternativa por alternativa:\nA) Errada: B já é uma área. Elevar B ao quadrado e multiplicar por h produziria uma unidade de comprimento à quinta potência.\nB) Errada: A igualdade das bases e alturas permite cancelar Bh na razão, mas o fator 1/3 permanece.\nC) Errada: O número de faces não determina a razão entre volumes. O dobro do volume do prisma excederia Bh.\nD) Certa: O volume da pirâmide é (B × h)/3, exatamente um terço de Bh.\nE) Errada: Mesmo com o vértice alinhado ao centro, o volume continua sendo Bh/3.",
      "fundamento": "Razão de volumes com mesma base e altura\n\nA base e a altura positivas são fatores comuns que se cancelam em (Bh/3)/(Bh). Se o lado da base quadrada mede a, os volumes são a²h e a²h/3. Portanto, três volumes da pirâmide equivalem ao volume do prisma.",
      "macete": "Escreva Bh para o prisma e acrescente o divisor três para a pirâmide.",
      "erroComum": "Usar o lado do quadrado como se fosse a área da base.",
      "comoBancaPensa": "A comparação envolve o espaço ocupado pelos sólidos. O tipo de papel usado nas maquetes é irrelevante."
    }
  },
  {
    "id": "PCPE-6975",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Geometria espacial",
    "subassunto": "Conservação do volume em cilindros",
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
    "enunciado": "Um reservatório com a forma de um cilindro circular reto de raio igual a 1 metro e altura igual a 3 metros, totalmente cheio, teve todo volume de água transferido para outra caixa de mesmo formato, porém com raio igual a 2 metros e altura igual a 4 metros.\nSabendo-se que a segunda caixa estava inicialmente vazia, é correto afirmar que a altura do nível de água nessa nova caixa é igual a",
    "alternativas": [
      "75 cm.",
      "300 cm.",
      "225 cm.",
      "150 cm.",
      "100 cm."
    ],
    "gabarito": "A",
    "pegadinha": "troca-numerica",
    "palavraChave": "altura do nível de água",
    "cognitivo": {
      "motivo": "Aplicar conservação do volume em cilindros para identificar a grandeza pedida.",
      "palavraCritica": "altura do nível de água"
    },
    "comentario": {
      "resolucao": "A. O primeiro cilindro contém π × 1² × 3 = 3π m³ de água. A base do segundo mede π × 2² = 4π m². Divida o volume transferido pela área da nova base. A coluna de água mede 3π ÷ 4π = 0,75 m, ou 75 cm.\n\nDobrar o raio quadruplica a área. Por isso a coluna ocupa a quarta parte da altura inicial. A conferência 4π × 0,75 = 3π recupera o volume transferido.\n\nAlternativa por alternativa:\nA) Certa: Com 0,75 m de altura, o volume é 4π × 0,75 = 3π m³, exatamente o volume transferido.\nB) Errada: Com 300 cm, seriam necessários 12π m³, quatro vezes o disponível.\nC) Errada: 225 cm é a queda de nível em relação aos 300 cm iniciais.\nD) Errada: 150 cm resultam de dividir a altura por dois, ignorando o quadrado do raio.\nE) Errada: 100 cm exigiriam 4π m³, acima dos 3π m³ transferidos.",
      "fundamento": "Invariância do produto área por altura\n\nCom volume fixo, a altura varia inversamente com o quadrado do raio da base cilíndrica. Sem perdas, πr₁²h₁ = πr₂²h₂. Assim, h₂ = 3 × (1/2)² = 0,75 m. Essa altura cabe na caixa de 4 m.",
      "macete": "Dobrar o raio quadruplica a base e reduz a altura da mesma água a um quarto.",
      "erroComum": "Usar os quatro metros da caixa como altura da água.",
      "comoBancaPensa": "A altura do recipiente indica o limite de enchimento. O nível depende do volume recebido e da área da base."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE213);
