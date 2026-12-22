/* QuestLab v2 · PC-PE · Lote 231 · Matemática
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE231 = [
  {
    "id": "PCPE-56507",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Números inteiros",
    "subassunto": "Contagem de divisores positivos",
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
    "enunciado": "Uma central de logística da Polícia Civil recebeu 840 kits de perícia e pretende organizá-los em lotes, de modo que cada lote contenha exatamente a mesma quantidade de kits, sem que haja sobra.\n\nVariando-se apenas a quantidade de kits por lote, o número de maneiras distintas de formar esses lotes é igual a",
    "alternativas": [
      "28.",
      "30.",
      "31.",
      "32.",
      "36."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "sem que haja sobra",
    "cognitivo": {
      "motivo": "O critério de distinção é a quantidade de kits em cada lote. Não importa a identidade dos kits nem a ordem de distribuição.",
      "palavraCritica": "sem que haja sobra"
    },
    "comentario": {
      "resolucao": "D. Se cada lote receber d kits, serão formados 840 ÷ d lotes. Para a divisão ser exata, d precisa ser divisor positivo de 840. Fatore em etapas. Temos 840 = 84 × 10 = (2² × 3 × 7) × (2 × 5) = 2³ × 3 × 5 × 7. Um divisor pode conter zero, um, dois ou três fatores 2. Para cada um dos primos 3, 5 e 7, podemos incluí-lo ou deixá-lo de fora. São 4 × 2 × 2 × 2 = 32 escolhas.\n\nAlternativa por alternativa:\nA) Errada: Há oito divisores ímpares, obtidos só com 3, 5 e 7. Multiplicar cada um deles por 1, 2, 4 ou 8 produz quatro grupos de oito, incompatíveis com 28.\nB) Errada: O resultado 30 aparece ao excluir 1 e 840. O enunciado permite tanto lotes unitários quanto um lote único com todos os kits.\nC) Errada: Excluir só o divisor 1 deixaria 31 tamanhos. Um kit por lote também distribui os 840 kits sem sobra.\nD) Certa: Cada uma das 32 escolhas de expoentes determina um tamanho e, com ele, uma quantidade inteira de lotes. Nenhuma escolha se repete.\nE) Errada: Para obter 36 seriam necessários quatro tamanhos além dos gerados pela fatoração. Um fator primo novo ou um expoente maior faria a divisão deixar resto.",
      "fundamento": "Teorema da contagem de divisores\n\nSe n é o produto de potências de primos distintos com expoentes a, b, c e d, o total de divisores positivos é (a + 1)(b + 1)(c + 1)(d + 1). O acréscimo de 1 inclui o expoente zero. Para 840, o produto é (3 + 1)(1 + 1)³ = 32.",
      "macete": "Um lote com 8 kits e outro plano com 105 kits por lote representam a mesma escolha? Use esse par para lembrar qual quantidade pode variar.",
      "erroComum": "Contar apenas os pares de fatores, juntando os tamanhos 8 e 105 em uma única possibilidade.",
      "comoBancaPensa": "O critério de distinção é a quantidade de kits em cada lote. Não importa a identidade dos kits nem a ordem de distribuição."
    }
  },
  {
    "id": "PCPE-54048",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Números inteiros",
    "subassunto": "Mínimo múltiplo comum",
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
    "enunciado": "Durante uma operação de fiscalização, três equipes da polícia realizam rondas periódicas em uma mesma rodovia. A equipe Alfa retorna ao ponto de partida a cada 18 minutos, a equipe Bravo a cada 24 minutos e a equipe Charlie a cada 30 minutos.\n\nSabendo que as três equipes iniciaram suas rondas simultaneamente às 8h, o próximo instante em que elas retornarão juntas ao ponto de partida ocorrerá após",
    "alternativas": [
      "12h.",
      "12h30.",
      "13h.",
      "13h30.",
      "14h."
    ],
    "gabarito": "E",
    "pegadinha": "troca-numerica",
    "palavraChave": "próximo instante",
    "cognitivo": {
      "motivo": "A palavra próximo pede o menor múltiplo comum positivo. A partida simultânea fornece a referência para transformar o intervalo em horário.",
      "palavraCritica": "próximo instante"
    },
    "comentario": {
      "resolucao": "E. Conte os minutos a partir das 8h. A primeira volta conjunta exige um intervalo positivo divisível por 18, 24 e 30. As fatorações são 18 = 2 × 3², 24 = 2³ × 3 e 30 = 2 × 3 × 5. Com os maiores expoentes, obtemos 2³ × 3² × 5 = 360 minutos. São seis horas de rondas. Somando à partida, 8h + 6h = 14h. As opções expressam horários do relógio.\n\nAlternativa por alternativa:\nA) Errada: Às 12h passaram 240 minutos. Alfa completou 13 voltas em 234 minutos e já está seis minutos dentro da próxima.\nB) Errada: Às 12h30 passaram 270 minutos. Bravo completou 11 voltas em 264 minutos e ainda não concluiu a décima segunda.\nC) Errada: Às 13h passaram 300 minutos. Charlie completou dez voltas, mas Bravo está na metade de uma volta, pois 300 ÷ 24 = 12,5.\nD) Errada: Às 13h30 passaram 330 minutos. Para Alfa, 18 × 18 = 324 e sobram seis minutos. Não há coincidência das três.\nE) Certa: Às 14h, os 360 minutos correspondem a 20 voltas de Alfa, 15 de Bravo e 12 de Charlie. O mínimo múltiplo comum garante que esse é o primeiro reencontro.",
      "fundamento": "Sincronização de ciclos periódicos\n\nPara ciclos iniciados juntos, o primeiro retorno comum ocorre depois de t = MMC(18, 24, 30). Cada primo entra com o maior expoente encontrado, pois o intervalo deve conter todos os fatores necessários a cada divisão. O resultado 360 ÷ 60 = 6 mede a duração em horas.",
      "macete": "Pergunte em duas etapas. Quantos minutos precisam passar? Que horas o relógio marcará quando esse tempo passar?",
      "erroComum": "Tomar o MMC como leitura do relógio ou somar os minutos sem converter a unidade de tempo.",
      "comoBancaPensa": "A palavra próximo pede o menor múltiplo comum positivo. A partida simultânea fornece a referência para transformar o intervalo em horário."
    }
  },
  {
    "id": "PCPE-61881",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Números inteiros",
    "subassunto": "Equações e valor posicional",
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
    "enunciado": "Seja N um número inteiro e positivo de três algarismos. Sabe-se que a diferença entre cinco sextos de N e um terço de N é igual a 342.\n\nAlém disso, o algarismo das centenas é duas unidades menor que o algarismo das dezenas, enquanto o algarismo das unidades é a metade do algarismo das dezenas.\n\nA soma dos quadrados dos algarismos de N é:",
    "alternativas": [
      "110.",
      "113.",
      "116.",
      "119.",
      "122."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "soma dos quadrados",
    "cognitivo": {
      "motivo": "A equação já determina o número. A segunda parte proporciona uma verificação independente e a última frase muda o objeto da resposta.",
      "palavraCritica": "soma dos quadrados"
    },
    "comentario": {
      "resolucao": "C. Escreva um terço como dois sextos. A diferença pedida é (5/6 − 2/6)N = 3N/6 = N/2. Se a metade vale 342, então N = 684. Agora confira as posições. A centena 6 é duas unidades menor que a dezena 8 e a unidade 4 é metade de 8. A pergunta ainda exige elevar os três algarismos ao quadrado e somar os resultados.\n\nAlternativa por alternativa:\nA) Errada: Os quadrados da centena e da dezena já somam 36 + 64 = 100. Para chegar a 110, o quadrado da unidade teria de valer 10, mas a unidade é 4.\nB) Errada: O total 113 deixaria 13 para a última parcela. Esse número não é o quadrado de nenhum algarismo inteiro.\nC) Certa: Os três termos são 6² = 36, 8² = 64 e 4² = 16. A soma resulta em 116 e o número original satisfaz todas as condições.\nD) Errada: Com 119, faltaria justificar uma parcela de 19 depois dos primeiros 100. A relação entre dezena e unidade fixa essa parcela em (8 ÷ 2)² = 16.\nE) Errada: A soma 122 exigiria 22 como quadrado da unidade. Esse valor está entre 4² e 5² e não pode ser o quadrado de um algarismo.",
      "fundamento": "Distributividade e soma de quadrados\n\nA identidade aN − bN = (a − b)N permite isolar N = 342 ÷ (1/2) = 684. Para N = 100c + 10d + u, a expressão solicitada é c² + d² + u². Elevar a soma inteira ao quadrado acrescentaria produtos entre os algarismos.",
      "macete": "Recupere N pela fração e use as pistas dos algarismos como conferência. A última operação é somar antes ou depois de elevar ao quadrado?",
      "erroComum": "Calcular (6 + 8 + 4)² = 324, que corresponde ao quadrado da soma e inclui termos que a questão não pede.",
      "comoBancaPensa": "A equação já determina o número. A segunda parte proporciona uma verificação independente e a última frase muda o objeto da resposta."
    }
  },
  {
    "id": "PCPE-61811",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Números racionais",
    "subassunto": "Frações e porcentagem do total",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 135,
    "probReaparecer": 0.65,
    "enunciado": "Uma equipe de radiopatrulhamento percorreu determinado trajeto. No primeiro trecho percorreu 2,8 km. No segundo trecho percorreu 5/6 km. No terceiro trecho percorreu 1,35 km. Ao final, verificou-se que ainda faltavam exatamente 12,5% do percurso inicialmente planejado.\n\nA distância total prevista era",
    "alternativas": [
      "5,60 km",
      "5,70 km",
      "5,80 km",
      "5,92 km",
      "5,98 km"
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "12,5% do percurso",
    "cognitivo": {
      "motivo": "O enunciado usa exatamente para a fração restante. Isso exige preservar 5/6 na conta, mesmo que a resposta final precise ser arredondada.",
      "palavraCritica": "12,5% do percurso"
    },
    "comentario": {
      "resolucao": "B. A equipe ainda precisa percorrer 12,5% = 1/8 do trajeto. A soma dos trechos representa, portanto, 7/8 da distância planejada. Em quilômetros, 2,8 + 5/6 + 1,35 = 168/60 + 50/60 + 81/60 = 299/60. Para obter o percurso inteiro, multiplique por 8/7. O total exato é 598/105 km, ou 5,695238… km. Como as opções têm duas casas decimais, adote o arredondamento ao centésimo.\n\nAlternativa por alternativa:\nA) Errada: Com 5,60 km planejados, a parte percorrida seria 5,60 × 7/8 = 4,90 km. Os trechos somam cerca de 4,9833 km, acima disso.\nB) Certa: O valor exato começa por 5,6952. A terceira casa é 5 e há algarismos não nulos depois dela. Ao arredondar, 5,69 passa a 5,70 km.\nC) Errada: Um total de 5,80 km exigiria 5,075 km já percorridos. Essa distância ultrapassa a soma dos três trechos em mais de 90 metros.\nD) Errada: Sete oitavos de 5,92 km equivalem a 5,18 km. O percurso já realizado ainda não chegou a 5 km.\nE) Errada: Se o total fosse 5,98 km, os trechos precisariam somar 5,2325 km, cerca de 249 metros além do valor informado.\n\nAtenção: o valor exato é 598/105, cerca de 5,695 km. A alternativa B resulta do arredondamento para 5,70.",
      "fundamento": "Recuperação do total pela fração complementar\n\nSe D é a distância prevista e f a fração que falta, a distância realizada é R = (1 − f)D. Logo D = R/(1 − f) = (299/60)/(7/8) = 598/105 km. Nenhuma opção é exata. A resposta resulta da precisão indicada pelas alternativas.",
      "macete": "Desenhe oito partes iguais e marque sete como percorridas. Quanto vale uma parte em função da soma conhecida? Multiplique essa parte por oito.",
      "erroComum": "Somar 12,5% à distância já percorrida. A porcentagem que falta foi calculada sobre o trajeto inteiro, uma base maior.",
      "comoBancaPensa": "O enunciado usa exatamente para a fração restante. Isso exige preservar 5/6 na conta, mesmo que a resposta final precise ser arredondada."
    }
  },
  {
    "id": "PCPE-56703",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Razão e proporção",
    "subassunto": "Divisão proporcional",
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
    "enunciado": "Durante uma operação integrada, duas equipes policiais, Alfa e Bravo, apreenderam determinada quantidade de aparelhos celulares. A quantidade apreendida pela equipe Alfa e pela equipe Bravo estava na proporção de 3 para 5, respectivamente.\n\nSabendo que a equipe Bravo apreendeu 48 aparelhos a mais que a equipe Alfa, a quantidade total de aparelhos apreendidos pelas duas equipes foi igual a:",
    "alternativas": [
      "104",
      "120",
      "192",
      "216",
      "240"
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "48 aparelhos a mais",
    "cognitivo": {
      "motivo": "A alternativa 120 captura uma conta intermediária correta. A palavra total exige reunir as apreensões antes de responder.",
      "palavraCritica": "48 aparelhos a mais"
    },
    "comentario": {
      "resolucao": "C. Desenhe três partes iguais para Alfa e cinco para Bravo. Ao retirar de Bravo as três partes que correspondem à quantidade de Alfa, restam duas partes. Elas representam os 48 aparelhos de diferença. Cada parte vale 48 ÷ 2 = 24. Alfa apreendeu 3 × 24 = 72 aparelhos e Bravo, 5 × 24 = 120. Juntas, as equipes apreenderam 192.\n\nAlternativa por alternativa:\nA) Errada: Ao dividir 104 em oito partes, cada uma vale 13. As equipes teriam 39 e 65 aparelhos, com diferença de apenas 26.\nB) Errada: O valor 120 corresponde à apreensão de Bravo. Ele ainda precisa ser somado aos 72 aparelhos de Alfa.\nC) Certa: O total de oito partes vale 8 × 24 = 192. A verificação dá 120 − 72 = 48 e 72/120 = 3/5.\nD) Errada: Com 216 aparelhos, cada parte valeria 27. A diferença seria de 2 × 27 = 54 aparelhos, seis acima do dado.\nE) Errada: Um total de 240 produz as parcelas 90 e 150. A razão está correta, mas a diferença sobe para 60.",
      "fundamento": "Fator de proporcionalidade comum\n\nSe A/B = 3/5, escreva A = 3k e B = 5k. A diferença é B − A = 2k e a soma é A + B = 8k. A soma equivale a quatro vezes a diferença, de modo que também se pode calcular 4 × 48 = 192.",
      "macete": "Os 48 aparelhos correspondem às partes de uma equipe ou à distância entre as duas barras? Identifique primeiro o trecho conhecido.",
      "erroComum": "Usar 48 como valor de uma parte inteira da razão, embora a diferença entre cinco e três seja de duas partes.",
      "comoBancaPensa": "A alternativa 120 captura uma conta intermediária correta. A palavra total exige reunir as apreensões antes de responder."
    }
  },
  {
    "id": "PCPE-60157",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Razão e proporção",
    "subassunto": "Trabalho e tempo inversamente proporcionais",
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
    "enunciado": "Uma tarefa é executada em 3 horas e 20 minutos por 8 operários. A quantidade de operários a ser contratado, com o mesmo rendimento dos anteriores, que seria necessária, para executar a mesma tarefa, com tempo 40 minutos menor que que os 8 operários é igual a:",
    "alternativas": [
      "2.",
      "4.",
      "8.",
      "16.",
      "20."
    ],
    "gabarito": "A",
    "pegadinha": "troca-numerica",
    "palavraChave": "a ser contratado",
    "cognitivo": {
      "motivo": "A pergunta distingue o tamanho final do grupo e a quantidade de admissões. A conversão para minutos evita ainda interpretar 3h20 como 3,20 horas.",
      "palavraCritica": "a ser contratado"
    },
    "comentario": {
      "resolucao": "A. Converta o tempo inicial para minutos. Três horas e vinte minutos equivalem a 3 × 60 + 20 = 200 minutos. O prazo novo é 200 − 40 = 160 minutos. O trabalho exige 8 × 200 = 1.600 minutos de trabalho individual. Dividindo por 160, obtemos uma equipe de dez operários. Como os oito iniciais permanecem na tarefa, devem ser contratados 10 − 8 = 2.\n\nAlternativa por alternativa:\nA) Certa: Dois contratados elevam a equipe a dez. Em 160 minutos, os dez realizam exatamente os 1.600 minutos de trabalho individual necessários.\nB) Errada: Quatro admissões formariam uma equipe de doze. A duração cairia para 1.600 ÷ 12 = 133 minutos e 20 segundos, uma redução maior que a pedida.\nC) Errada: Contratar oito dobraria a equipe. A duração cairia pela metade, de 200 para 100 minutos, e a economia seria de 100 minutos.\nD) Errada: Somar dezesseis aos oito atuais daria 24 operários. Eles fariam o trabalho em 66 minutos e 40 segundos, muito antes do prazo calculado.\nE) Errada: Vinte novos operários elevariam o grupo a 28. O tempo seria 1.600 ÷ 28, pouco mais de 57 minutos, em vez de 160.",
      "fundamento": "Conservação do trabalho com produtividade constante\n\nPara a mesma tarefa e o mesmo rendimento individual, n₁t₁ = n₂t₂. Com x contratações, 8 × 200 = (8 + x) × 160. O prazo passa a 80% do inicial, então a equipe passa a 1/0,8 = 1,25 do tamanho inicial. O aumento de 25% sobre oito equivale a dois.",
      "macete": "Escreva 8 + x no lugar da nova equipe. Quando a equação estiver resolvida, o que representa x?",
      "erroComum": "Reduzir o tempo em 20% e aumentar o efetivo nos mesmos 20%, esquecendo que os fatores devem ser recíprocos.",
      "comoBancaPensa": "A pergunta distingue o tamanho final do grupo e a quantidade de admissões. A conversão para minutos evita ainda interpretar 3h20 como 3,20 horas."
    }
  },
  {
    "id": "PCPE-56526",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Razão e proporção",
    "subassunto": "Regra de três composta",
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
    "enunciado": "Durante uma operação de busca em área de mata, a Polícia Militar mobilizou 4 equipes de patrulhamento, que conseguiram vistoriar 96 km² em 8 horas, mantendo ritmo constante de trabalho.\n\nEm uma nova operação, será necessário vistoriar uma área de 180 km² em apenas 10 horas, utilizando equipes com o mesmo rendimento da operação anterior.\n\nNessas condições, o número mínimo de equipes necessárias será igual a",
    "alternativas": [
      "5.",
      "6.",
      "7.",
      "8.",
      "9."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "número mínimo de equipes",
    "cognitivo": {
      "motivo": "A palavra mínimo pede duas verificações. O efetivo escolhido precisa bastar e o efetivo imediatamente inferior precisa falhar.",
      "palavraCritica": "número mínimo de equipes"
    },
    "comentario": {
      "resolucao": "B. Quatro equipes trabalhando por oito horas fornecem 4 × 8 = 32 horas de trabalho de uma equipe. A produtividade é 96 ÷ 32 = 3 km² por equipe a cada hora. Na nova operação, cada equipe terá dez horas e poderá vistoriar 30 km². Dividindo a área prevista por essa capacidade, temos 180 ÷ 30 = 6 equipes. Para confirmar o mínimo, verifique a capacidade de cinco.\n\nAlternativa por alternativa:\nA) Errada: Cinco equipes cobrem 5 × 30 = 150 km² no prazo. Ainda restariam 30 km², o trabalho de uma equipe durante as dez horas.\nB) Certa: Seis equipes vistoriam 6 × 3 × 10 = 180 km². A meta é atingida exatamente e uma equipe a menos seria insuficiente.\nC) Errada: Sete equipes teriam capacidade de cobrir 210 km². Retirar uma delas ainda permite cumprir a meta no prazo.\nD) Errada: Oito equipes alcançariam 240 km² em dez horas. Essa capacidade ultrapassa a área necessária em 60 km², equivalentes a duas equipes.\nE) Errada: Nove equipes poderiam vistoriar 270 km². A folga de 90 km² mostra que três das nove são dispensáveis.",
      "fundamento": "Produtividade por equipe e por hora\n\nSe r é a taxa por equipe, A a área, n o número de equipes e t o tempo, então A = rnt. Mantendo r constante, n varia diretamente com a área e inversamente com o prazo. A comparação dá n = 4 × (180/96) × (8/10) = 6.",
      "macete": "Quanto uma equipe cobre em uma hora? E em dez? Use a segunda capacidade para dividir a nova área.",
      "erroComum": "Aplicar a razão 180/96 ao número de equipes e ignorar que o novo prazo oferece duas horas adicionais.",
      "comoBancaPensa": "A palavra mínimo pede duas verificações. O efetivo escolhido precisa bastar e o efetivo imediatamente inferior precisa falhar."
    }
  },
  {
    "id": "PCPE-62791",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Razão e proporção",
    "subassunto": "Proporcionalidade direta e inversa",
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
    "enunciado": "Pedro realizou a análise de três grandezas M, N e P, e chegou a seguine conclusão:\n\nM é diretamente proporcional a N.\nM é inversamente proporcional a P.\n\nExistem várias relações entre as três grandezas, uma delas é quando M vale 3500 N vale 12 e p vale 42.\n\nAssim, ajude Pedro a descobrir o valor de M, quando N vale 36 e P vale 49.",
    "alternativas": [
      "4.200.",
      "6.300.",
      "7.200.",
      "9.000.",
      "10.000."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "inversamente proporcional a P",
    "cognitivo": {
      "motivo": "A apresentação de duas proporcionalidades separadas permite resolver em etapas. A direção de cada mudança é mais importante que a ordem das contas.",
      "palavraCritica": "inversamente proporcional a P"
    },
    "comentario": {
      "resolucao": "D. Acompanhe uma mudança de cada vez. N passa de 12 para 36, ou seja, triplica. Mantido P, o valor de M passaria de 3.500 para 10.500. Agora P aumenta de 42 para 49. Como a relação com P é inversa, multiplique por 42/49 = 6/7. O resultado é 10.500 ÷ 7 × 6 = 9.000. A segunda mudança reduz parte do ganho da primeira.\n\nAlternativa por alternativa:\nA) Errada: O valor 4.200 equivale a apenas 40% de 10.500. A alteração de P exige conservar 6/7 do valor intermediário, bem mais que 40%.\nB) Errada: Para chegar a 6.300 seria preciso multiplicar 10.500 por 3/5. Isso corresponderia à mudança de P de 42 para 70, não para 49.\nC) Errada: Com M = 7.200, o produto M × P seria 352.800. Como N triplicou, o produto deveria chegar a 3 × 3.500 × 42 = 441.000.\nD) Certa: A verificação pela relação inversa dá 9.000 × 49 = 441.000. Esse é o triplo do produto inicial, acompanhando exatamente a variação de N.\nE) Errada: O valor 10.000 implicaria redução de apenas 500 em relação a 10.500. O fator 6/7 retira um sétimo, isto é, 1.500.",
      "fundamento": "Constante de proporcionalidade composta\n\nA relação é M = kN/P, logo k = MP/N. Os dados iniciais fornecem k = 3.500 × 42 ÷ 12 = 12.250. Substituindo os valores finais, M = 12.250 × 36 ÷ 49 = 9.000. Esse método também permite testar qualquer alternativa pelo mesmo k.",
      "macete": "Se apenas P aumentar, M sobe ou desce? Escolha entre 49/42 e 42/49 a fração que produz esse movimento.",
      "erroComum": "Colocar os dois valores novos no numerador e obter 12.250 como resposta, embora esse seja o valor da constante k.",
      "comoBancaPensa": "A apresentação de duas proporcionalidades separadas permite resolver em etapas. A direção de cada mudança é mais importante que a ordem das contas."
    }
  },
  {
    "id": "PCPE-62672",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Análise combinatória",
    "subassunto": "Anagramas com restrição de adjacência",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 135,
    "probReaparecer": 0.65,
    "enunciado": "Considere a palavra PERITO. Quantos anagramas existem nos quais duas vogais nunca são adjacentes?",
    "alternativas": [
      "36.",
      "72.",
      "144.",
      "576.",
      "720."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "duas vogais nunca são adjacentes",
    "cognitivo": {
      "motivo": "A opção 72 testa se o candidato impôs uma condição extra. Um exemplo com duas consoantes juntas basta para perceber a perda de casos.",
      "palavraCritica": "duas vogais nunca são adjacentes"
    },
    "comentario": {
      "resolucao": "C. Em PERITO, as consoantes são P, R e T e as vogais são E, I e O. Ordene primeiro as consoantes de 3! = 6 maneiras. Em uma dessas ordens, visualize as lacunas em _ P _ R _ T _. Para impedir que duas vogais se toquem, coloque no máximo uma em cada lacuna. Há quatro escolhas para a lacuna vazia e 3! = 6 ordens para distribuir as vogais nas demais. O produto é 6 × 4 × 6 = 144.\n\nAlternativa por alternativa:\nA) Errada: O produto 3! × 3! = 36 ordena os dois conjuntos de letras, mas considera apenas um padrão de ocupação das lacunas. Existem quatro.\nB) Errada: O dobro de 36 considera só as duas alternâncias perfeitas. Também são válidos anagramas com consoantes vizinhas, como EPRITO, pois as vogais continuam separadas.\nC) Certa: Cada ordem das consoantes admite quatro escolhas de lacuna livre e seis ordens das vogais. São 6 × 4 × 6 resultados distintos.\nD) Errada: O cálculo 6! − 144 = 576 conta o complemento, isto é, os anagramas em que pelo menos um par de vogais fica junto.\nE) Errada: As seis letras distintas geram 6! = 720 anagramas sem restrição. Essa conta aceita, por exemplo, EIOPRT, que agrupa todas as vogais.",
      "fundamento": "Método das lacunas e princípio multiplicativo\n\nCom c consoantes distintas há c + 1 lacunas, contando as duas extremidades. Para v vogais distintas sem adjacência, escolha v lacunas e permute as vogais nelas. Aqui, 3! × C(4, 3) × 3! = 6 × 4 × 6 = 144. Cada resultado revela uma única ordem de consoantes e uma única lacuna vazia.",
      "macete": "Escreva apenas PRT e marque os lugares disponíveis antes, entre e depois das letras. Uma lacuna interna pode ficar vazia?",
      "erroComum": "Exigir alternância perfeita entre vogais e consoantes. A proibição atinge apenas pares de vogais.",
      "comoBancaPensa": "A opção 72 testa se o candidato impôs uma condição extra. Um exemplo com duas consoantes juntas basta para perceber a perda de casos."
    }
  },
  {
    "id": "PCPE-62669",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Análise combinatória",
    "subassunto": "Arranjos e combinações",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 135,
    "probReaparecer": 0.65,
    "enunciado": "O comando de um batalhão da Polícia Militar dispõe de 5 sargentos e 8 soldados para uma operação. A equipe será formada por dois sargentos, um que atuará como comandante da operação e outro como motorista da viatura, e por três soldados, que farão o patrulhamento a pé e exercerão todos a mesma função. Considerando que qualquer sargento pode ser comandante ou motorista, o número de equipes distintas que podem ser formadas é igual a",
    "alternativas": [
      "76.",
      "560.",
      "1 120.",
      "1 287.",
      "6 720."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "todos a mesma função",
    "cognitivo": {
      "motivo": "Os postos dos sargentos são individualizados e o trabalho dos soldados é comum. Essa diferença determina onde dividir pelo fatorial.",
      "palavraCritica": "todos a mesma função"
    },
    "comentario": {
      "resolucao": "C. Escolha primeiro quem comanda. Qualquer um dos cinco sargentos pode assumir essa função. Restam quatro para dirigir, formando 5 × 4 = 20 duplas com cargos definidos. Para a patrulha a pé, escolher os soldados Ana, Bruno e Caio produz o mesmo trio em qualquer ordem. Por isso, divida 8 × 7 × 6 pelas 3! ordens de cada trio. São 56 trios para cada uma das 20 duplas.\n\nAlternativa por alternativa:\nA) Errada: A soma 20 + 56 = 76 trataria a escolha dos sargentos e a dos soldados como alternativas. Cada equipe precisa reunir os dois grupos.\nB) Errada: O produto C(5, 2) × C(8, 3) = 10 × 56 = 560 ignora quem comanda e quem dirige. Cada dupla admite duas distribuições de funções.\nC) Certa: As 20 duplas com funções definidas podem ser combinadas com qualquer um dos 56 trios. O produto é 1.120 equipes.\nD) Errada: Escolher cinco pessoas entre treze dá C(13, 5) = 1.287. Isso admite grupos sem dois sargentos e não distribui os cargos de comando e direção.\nE) Errada: O produto 5 × 4 × 8 × 7 × 6 = 6.720 conta cada patrulha seis vezes, uma para cada ordem dos mesmos três soldados.",
      "fundamento": "Princípio multiplicativo com funções distintas e equivalentes\n\nPara cargos distintos, o arranjo A(5, 2) = 5! / 3! conserva a ordem. Para três funções iguais, a combinação C(8, 3) = 8! / (3! × 5!) elimina as permutações internas. Assim, A(5, 2) × C(8, 3) = 20 × 56 = 1.120.",
      "macete": "Troque o comandante com o motorista. Depois troque dois soldados de lugar na lista. Qual dessas trocas realmente muda a equipe?",
      "erroComum": "Aplicar a mesma fórmula aos dois grupos apenas porque todos foram escolhidos para uma operação.",
      "comoBancaPensa": "Os postos dos sargentos são individualizados e o trabalho dos soldados é comum. Essa diferença determina onde dividir pelo fatorial."
    }
  },
  {
    "id": "PCPE-62670",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Análise combinatória",
    "subassunto": "Distribuição de funções",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 135,
    "probReaparecer": 0.65,
    "enunciado": "Uma companhia da Polícia Militar possui 9 policiais aptos a integrar uma força-tarefa. Inicialmente, serão escolhidos 4 desses policiais para compor a força-tarefa. Em seguida, entre os 4 escolhidos, um será designado coordenador e outro será designado relator, enquanto os outros dois atuarão como agentes de campo, sem distinção entre eles. Considerando que qualquer policial pode exercer qualquer uma dessas funções, o número de maneiras distintas de formar a força-tarefa com suas funções definidas é igual a",
    "alternativas": [
      "126.",
      "138.",
      "756.",
      "1 512",
      "3 024."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "sem distinção entre eles",
    "cognitivo": {
      "motivo": "A expressão em seguida separa a composição do grupo da distribuição de tarefas. Apenas duas funções têm identidade própria.",
      "palavraCritica": "sem distinção entre eles"
    },
    "comentario": {
      "resolucao": "D. Siga a ordem do enunciado. Primeiro escolha quatro dos nove policiais, sem atribuir funções. Há C(9, 4) = 126 grupos. Em cada grupo, qualquer um dos quatro pode coordenar e qualquer um dos três restantes pode relatar. Os outros dois já ficam definidos como agentes de campo. Como trocar esses agentes entre si não cria outra equipe, a conta termina em 126 × 4 × 3 = 1.512.\n\nAlternativa por alternativa:\nA) Errada: O número 126 identifica apenas os grupos de quatro integrantes. Cada um ainda admite doze distribuições dos dois cargos distintos.\nB) Errada: O resultado 138 vem de 126 + 12. Como cada grupo admite as doze distribuições, a segunda etapa multiplica a primeira.\nC) Errada: O produto 126 × C(4, 2) = 756 escolhe a dupla responsável pelos cargos, mas deixa de distinguir quem coordena e quem relata.\nD) Certa: Para cada um dos 126 grupos há quatro escolhas de coordenador e três de relator. Os dois lugares de campo não exigem nova ordenação.\nE) Errada: O arranjo 9 × 8 × 7 × 6 = 3.024 trata os agentes de campo como se tivessem postos diferentes. Dividir por 2! elimina essa duplicação.",
      "fundamento": "Contagem por etapas com postos indistinguíveis\n\nTambém se pode começar pelos cargos. Escolha coordenador e relator em 9 × 8 ordens e selecione dois agentes entre os sete restantes. Como C(7, 2) = 7 × 6 ÷ 2 = 21, o total é 9 × 8 × 21 = 1.512. A segunda contagem confirma a primeira.",
      "macete": "Depois de fixar quatro nomes, quantas escolhas ainda mudam a função de alguém? Pare quando sobrarem apenas os dois agentes de campo.",
      "erroComum": "Multiplicar por 4! depois de escolher o grupo e contar duas vezes a mesma equipe ao inverter os agentes.",
      "comoBancaPensa": "A expressão em seguida separa a composição do grupo da distribuição de tarefas. Apenas duas funções têm identidade própria."
    }
  },
  {
    "id": "PCPE-53274",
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
    "enunciado": "Uma pesquisa foi realizada com 400 policiais civis do estado do PR sobre a prática de exercícios físicos e o uso de suplementos alimentares. Os dados obtidos foram os seguintes:\n\n310 policiais civis usam suplementos alimentares;\n300 policiais civis praticam exercícios físicos;\n210 policiais civis praticam exercícios físicos e utilizam suplementos alimentares.\nTodos os policiais pesquisados praticam exercícios físicos ou utilizam suplementos alimentares.\n\nCom base nessas informações, qual é a probabilidade de um policial civil do estado do PR usar suplemento alimentar, dado que ele pratica exercícios físicos?",
    "alternativas": [
      "55%.",
      "60%.",
      "65%.",
      "70%.",
      "75%."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "dado que ele pratica exercícios físicos",
    "cognitivo": {
      "motivo": "Os dados permitem reconstruir a pesquisa inteira, mas a pergunta muda o universo de referência. A resposta se baseia na frequência observada entre os entrevistados.",
      "palavraCritica": "dado que ele pratica exercícios físicos"
    },
    "comentario": {
      "resolucao": "D. A informação depois de dado que restringe o sorteio aos 300 policiais que praticam exercícios. Nesse grupo, 210 também usam suplementos e os outros 90 praticam exercícios sem suplementação. A fração favorável é 210/300 = 7/10 = 70%. Os 100 usuários de suplementos que não praticam exercícios ficam fora da comparação.\n\nAlternativa por alternativa:\nA) Errada: Em um grupo de 300 praticantes, 55% representariam 165 usuários de suplementos. A pesquisa informa 45 usuários a mais nesse grupo.\nB) Errada: Aplicar 60% aos 300 praticantes produz 180 casos conjuntos, trinta abaixo dos 210 observados.\nC) Errada: A taxa de 65% deixaria 35% dos praticantes sem suplemento, ou seja, 105 policiais. A diferença 300 − 210 é de apenas 90.\nD) Certa: Entre os 300 praticantes, 210 usam suplementos. Dividir ambos os números por 30 mostra que sete em cada dez satisfazem a condição procurada.\nE) Errada: A razão 300/400 = 75% mede a frequência de atividade física na amostra inteira. A pergunta já informa que a pessoa pratica exercícios.",
      "fundamento": "Probabilidade de um evento sob condição conhecida\n\nSe S representa usar suplementos e E representa praticar exercícios, P(S dado E) = P(S ∩ E)/P(E) = (210/400)/(300/400) = 210/300. A união também confere, pois 310 + 300 − 210 = 400. Para a seleção entre os pesquisados, ninguém fica fora dos dois grupos.",
      "macete": "Cubra os números e releia só o trecho depois de dado que. Quem ainda pode ser selecionado? Esse grupo fornece o denominador.",
      "erroComum": "Usar 310 no denominador e calcular a pergunta inversa, a proporção de praticantes entre os usuários de suplementos.",
      "comoBancaPensa": "Os dados permitem reconstruir a pesquisa inteira, mas a pergunta muda o universo de referência. A resposta se baseia na frequência observada entre os entrevistados."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE231);
