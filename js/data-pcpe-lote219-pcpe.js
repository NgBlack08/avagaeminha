/* QuestLab v2 · PC-PE · Lote 219 · Matemática
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE219 = [
  {
    "id": "PCPE-61879",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Porcentagem",
    "subassunto": "Variação em pontos percentuais",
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
    "enunciado": "Em determinado curso de formação profissional, 40% dos alunos já possuem certificação em primeiros socorros. Sabe-se que, caso 30 alunos que atualmente não possuem a certificação fossem aprovados no exame e passassem a obtê-la, o percentual de alunos certificados passaria a ser de 55%.\n\nCom base nessa situação, o número atual de alunos certificados é necessariamente múltiplo de:",
    "alternativas": [
      "3.",
      "5.",
      "7.",
      "9.",
      "11."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "30 alunos",
    "cognitivo": {
      "motivo": "O adjetivo “atual” seleciona o instante da contagem. Verifique a pergunta outra vez depois de encontrar o total.",
      "palavraCritica": "30 alunos"
    },
    "comentario": {
      "resolucao": "B. Os 30 aprovados já fazem parte da turma. A quantidade total de alunos fica constante e só muda o grupo dos certificados. A passagem de 40% para 55% corresponde a 15 pontos percentuais. Se 15% da turma representam 30 alunos, então 5% correspondem a 10 e 40% correspondem a 80. É sobre os 80 certificados atuais que se testa a divisibilidade.\n\nAlternativa por alternativa:\nA) Errada: A soma dos algarismos de 80 é 8, que não é divisível por 3. O quociente inteiro é 26, com resto 2.\nB) Certa: O último algarismo é zero. A divisão 80 ÷ 5 dá 16 sem resto, satisfazendo a condição pedida.\nC) Errada: Os múltiplos vizinhos de 7 são 77 e 84. Dividir 80 por 7 deixa resto 3.\nD) Errada: A soma dos algarismos precisaria ser múltipla de 9. O valor 80 fica uma unidade abaixo de 9 × 9.\nE) Errada: Como 11 × 7 = 77 e 11 × 8 = 88, nenhum inteiro multiplicado por 11 produz 80.",
      "fundamento": "Diferença de proporções com denominador fixo\n\nPara um total N constante, a mudança na quantidade é N vezes a diferença entre as taxas. Aqui 30 = N(0,55 − 0,40), logo N = 200. Antes, 0,40 × 200 = 80. Depois, 110/200 = 55%, confirmando a mudança.",
      "macete": "Se os aprovados já estavam matriculados, qual número deve ficar idêntico nas duas frações? O total da turma.",
      "erroComum": "Testar a divisibilidade de 110, número futuro de certificados. Esse valor também seria múltiplo de 11.",
      "comoBancaPensa": "O adjetivo “atual” seleciona o instante da contagem. Verifique a pergunta outra vez depois de encontrar o total."
    }
  },
  {
    "id": "PCPE-61804",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Porcentagem",
    "subassunto": "Percentual de um subgrupo",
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
    "enunciado": "Durante uma operação de fiscalização de trânsito, uma equipe da PMESP verificou que:30% dos veículos abordados apresentavam alguma irregularidade documental; dentre esses veículos irregulares, 40% também possuíam infrações relativas ao estado de conservação; exatamente 168 veículos possuíam simultaneamente as duas irregularidades.\n\nO número total de veículos abordados foi",
    "alternativas": [
      "1.120",
      "1.280",
      "1.400",
      "1.560",
      "1.680"
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "dentre esses veículos irregulares",
    "cognitivo": {
      "motivo": "“Dentre esses” altera a base da segunda taxa. O termo “simultaneamente” pede a interseção dos dois grupos.",
      "palavraCritica": "dentre esses veículos irregulares"
    },
    "comentario": {
      "resolucao": "C. Volte dos 168 veículos com dois problemas até o total abordado. Os 168 correspondem a 40% dos veículos com problema documental. Dividir 168 por 0,40 dá 420 veículos nesse grupo. Como esses 420 representam 30% de todas as abordagens, a equipe verificou 420 ÷ 0,30 = 1.400 veículos.\n\nAlternativa por alternativa:\nA) Errada: Com 1.120 veículos, 30% seriam 336. Tomar 40% desse grupo daria 134,4, incompatível com a contagem inteira de 168.\nB) Errada: Do total de 1.280, somente 384 teriam problema documental. O segundo filtro resultaria em 153,6, abaixo de 168.\nC) Certa: De 1.400 abordagens, 420 têm problema documental e 0,40 × 420 = 168 têm também problema de conservação.\nD) Errada: A primeira seleção daria 468 veículos. A segunda taxa aplicada a 468 produziria 187,2, acima do número observado.\nE) Errada: Multiplicar 1.680 por 0,12 daria 201,6. Para obter 168 desse total seria preciso usar 10%, em desacordo com os filtros.",
      "fundamento": "Regra do produto para frequências condicionais\n\nSe D indica problema documental e C indica problema de conservação, a proporção comum é P(D ∩ C) = P(D) × P(C | D). O produto 0,30 × 0,40 = 0,12 informa que 12 em cada 100 abordados têm ambos os problemas. Logo, 168/0,12 = 1.400.",
      "macete": "Desenhe o grupo de 168 dentro do de 420. Qual percentual permite sair de cada círculo?",
      "erroComum": "Somar 30% e 40% como se fossem parcelas separadas de um único total.",
      "comoBancaPensa": "“Dentre esses” altera a base da segunda taxa. O termo “simultaneamente” pede a interseção dos dois grupos."
    }
  },
  {
    "id": "PCPE-56525",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Porcentagem",
    "subassunto": "Complementos sucessivos",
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
    "enunciado": "A Polícia Militar do Espírito Santo (PM-ES) realizou uma pesquisa de satisfação com 1.200 moradores sobre o patrulhamento preventivo em determinado município.\n\nVerificou-se que: 45% dos entrevistados avaliaram o patrulhamento como bom; entre os demais entrevistados, 40% avaliaram o serviço como regular, e os restantes o classificaram como ruim.\n\nCom base nessas informações, o número de entrevistados que avaliaram o patrulhamento como ruim é igual a",
    "alternativas": [
      "360.",
      "384.",
      "396.",
      "420.",
      "432."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "entre os demais entrevistados",
    "cognitivo": {
      "motivo": "O conjunto de referência muda no segundo percentual. O valor pedido é o saldo depois de duas retiradas.",
      "palavraCritica": "entre os demais entrevistados"
    },
    "comentario": {
      "resolucao": "C. Separe primeiro os moradores que responderam “bom”. São 0,45 × 1.200 = 540 pessoas. Restam 660, e só agora entra a segunda taxa. Dos 660, 40% escolheram “regular”, ou seja, 264 pessoas. Os 660 − 264 = 396 restantes escolheram “ruim”. Confira somando as três respostas, 540 + 264 + 396 = 1.200.\n\nAlternativa por alternativa:\nA) Errada: Se 360 tivessem avaliado como ruim, sobrariam 300 respostas regulares. Isso seria 300/660, cerca de 45,45%, acima dos 40%.\nB) Errada: Com 384 avaliações ruins, o grupo regular teria 276 pessoas. São 12 além das 264 exigidas pela taxa de 40%.\nC) Certa: A razão 396/660 é 0,60. É exatamente a parte dos demais entrevistados que não respondeu “regular”.\nD) Errada: Retirar 420 dos 660 deixaria apenas 240 respostas regulares, cerca de 36,36% do grupo.\nE) Errada: Sobram 228 avaliações regulares se 432 forem ruins. Essa contagem fica 36 abaixo da necessária.",
      "fundamento": "Multiplicação das frações remanescentes\n\nDepois de retirar uma fração p e depois uma fração q do saldo, a parcela final do total é (1 − p)(1 − q). Para esta pesquisa, 0,55 × 0,60 = 0,33. Assim, 33% de 1.200 correspondem a 396 pessoas.",
      "macete": "Faça o teste com cem moradores. Dos 55 que não disseram “bom”, quantos ainda restam após retirar 22?",
      "erroComum": "Aplicar os 40% diretamente aos 1.200 entrevistados, aumentando artificialmente o grupo regular.",
      "comoBancaPensa": "O conjunto de referência muda no segundo percentual. O valor pedido é o saldo depois de duas retiradas."
    }
  },
  {
    "id": "PCPE-56522",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Porcentagem",
    "subassunto": "Concentração de misturas",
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
    "enunciado": "Durante um treinamento da Polícia Militar do Espírito Santo (PM-ES), foram preparados dois recipientes contendo solução desinfetante para higienização de equipamentos.\n\nO Recipiente A contém 30 litros de solução, dos quais 12% correspondem ao produto concentrado.\n\nO Recipiente B contém 50 litros de solução, dos quais 18% correspondem ao produto concentrado.\n\nAs duas soluções foram misturadas em um único reservatório. A porcentagem de produto concentrado na mistura obtida é igual a",
    "alternativas": [
      "14,25%.",
      "15,00%.",
      "15,75%.",
      "16,50%.",
      "17,25%."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "misturadas em um único reservatório",
    "cognitivo": {
      "motivo": "Os volumes distintos tornam a média simples um distrator plausível. A conservação dos litros de concentrado permite testar cada alternativa.",
      "palavraCritica": "misturadas em um único reservatório"
    },
    "comentario": {
      "resolucao": "C. Calcule os litros de produto concentrado antes de misturar. No recipiente A, 12% de 30 L dão 3,6 L. No B, 18% de 50 L dão 9 L. No total, há 12,6 L de concentrado em 80 L de solução. A fração 12,6/80 vale 0,1575, equivalente a 15,75%.\n\nAlternativa por alternativa:\nA) Errada: Uma concentração de 14,25% corresponderia a 11,4 L. Além da falta de 1,2 L, essa taxa ficaria mais perto da solução de menor volume.\nB) Errada: A média simples de 12% e 18% é 15%. Isso atribui o mesmo peso às soluções, embora B tenha 20 L a mais que A.\nC) Certa: Multiplicar 80 L por 0,1575 recupera os 12,6 L obtidos pela soma das duas quantidades de concentrado.\nD) Errada: Aplicar 16,5% a 80 L exigiria 13,2 L de concentrado. Faltariam 0,6 L para atingir essa proporção.\nE) Errada: A taxa de 17,25% implica 13,8 L de concentrado, 1,2 L acima da quantidade que entrou no reservatório.",
      "fundamento": "Média ponderada pelos volumes\n\nCom volumes aditivos e sem perdas, a concentração final é (V₁c₁ + V₂c₂)/(V₁ + V₂). Usando as taxas em porcentagem, (30 × 12 + 50 × 18)/80 = 15,75. A taxa fica mais próxima de 18 porque o segundo recipiente fornece 5/8 do volume.",
      "macete": "Antes da conta, marque o ponto médio entre 12 e 18. Para qual lado o recipiente maior deve puxar a resposta?",
      "erroComum": "Somar as concentrações sem convertê-las em quantidades de produto.",
      "comoBancaPensa": "Os volumes distintos tornam a média simples um distrator plausível. A conservação dos litros de concentrado permite testar cada alternativa."
    }
  },
  {
    "id": "PCPE-54049",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Porcentagem",
    "subassunto": "Mudança de base percentual",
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
    "enunciado": "Em um navio de cruzeiro, 32% dos passageiros são turistas estrangeiros e os demais são brasileiros. Sabe-se que há 204 passageiros brasileiros a bordo.\n\nAlém disso, os turistas estrangeiros ocupam exatamente 1/4 da capacidade total de passageiros do navio.\n\nO número total de vagas para passageiros nesse navio é igual a:",
    "alternativas": [
      "360",
      "384",
      "400",
      "432",
      "480"
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "capacidade total de passageiros",
    "cognitivo": {
      "motivo": "O número de estrangeiros é a mesma quantidade nas duas proporções. Ele conecta os dois totais.",
      "palavraCritica": "capacidade total de passageiros"
    },
    "comentario": {
      "resolucao": "B. Há dois totais na pergunta. O primeiro é a quantidade de pessoas a bordo. Como os estrangeiros são 32%, os brasileiros representam 68%. Os 204 brasileiros correspondem, portanto, a 0,68 do número de passageiros. Dividindo 204 por 0,68, chegamos a 300 pessoas embarcadas. Destas, 300 − 204 = 96 são estrangeiras. Agora passe para a lotação do navio. Se 96 ocupam um quarto das vagas, há 4 × 96 = 384 vagas.\n\nAlternativa por alternativa:\nA) Errada: Um quarto de 360 é 90. Seis estrangeiros ficariam fora dessa contagem, que precisa abranger os 96.\nB) Certa: A divisão 384/4 recupera os 96 estrangeiros. Com os 204 brasileiros, há 300 passageiros e ainda 84 vagas livres.\nC) Errada: Um quarto de 400 é 100. Isso exigiria quatro estrangeiros além dos que representam 32% dos 300 embarcados.\nD) Errada: Se a capacidade fosse 432, o grupo estrangeiro teria 108 pessoas. Com 204 brasileiros haveria 312 a bordo, acima dos 300 calculados.\nE) Errada: Para uma capacidade de 480 seriam necessários 120 estrangeiros. Eles seriam 120/324, cerca de 37% das pessoas a bordo.",
      "fundamento": "Reconstrução do todo pela fração conhecida\n\nSe uma parte P representa a fração f de um todo T, então T = P/f. Na primeira etapa, T = 204/(1 − 0,32) = 300 passageiros. Na segunda, a capacidade é (0,32 × 300)/(1/4) = 384 lugares.",
      "macete": "Escreva a unidade ao lado de cada total. Você encontrou pessoas embarcadas ou vagas disponíveis?",
      "erroComum": "Igualar os 32% dos passageiros aos 25% da lotação sem distinguir os denominadores.",
      "comoBancaPensa": "O número de estrangeiros é a mesma quantidade nas duas proporções. Ele conecta os dois totais."
    }
  },
  {
    "id": "PCPE-53266",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Porcentagem",
    "subassunto": "Descontos sucessivos",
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
    "enunciado": "Um televisor era vendido nas Lojas ALTENFELDER por R$ 2.535,42. Como a mercadoria não era vendida há quase 3 meses, o dono dessa loja decidiu reduzir o preço do televisor em 10%. Passaram-se mais três meses e a mercadoria ainda não conseguiu ser vendida, o do de maneira radical decidiu dar mais outra redução, só que agora, reduziu 20%.\n\nPara conhecer o novo preço de venda, basta multiplicar R$ 2.535,42 por:",
    "alternativas": [
      "8/25.",
      "18/25.",
      "7/10.",
      "3/10.",
      "3/400."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "outra redução",
    "cognitivo": {
      "motivo": "O preço com centavos convida a fazer operações longas. O comando “basta multiplicar” permite resolver só com os fatores.",
      "palavraCritica": "outra redução"
    },
    "comentario": {
      "resolucao": "B. O problema pede o fator que transforma o preço inicial no preço final. Depois de reduzir 10%, a loja conserva 90% do preço. O desconto seguinte deixa 80% desse valor já reduzido. Multiplique 0,90 × 0,80 = 0,72. A fração equivalente é 72/100 = 18/25. O preço original em reais só seria necessário se a pergunta pedisse o valor da venda.\n\nAlternativa por alternativa:\nA) Errada: A fração 8/25 equivale a 32%. Isso faria uma mercadoria de R$ 100 cair para R$ 32, quando os dois descontos a levam a R$ 72.\nB) Certa: Dividir 18 por 25 produz 0,72. Multiplicar o valor de etiqueta por esse fator preserva os 72% que restaram.\nC) Errada: O fator 7/10 preservaria 70% do preço. Ele surge ao somar 10% e 20% sobre uma base que na realidade diminuiu.\nD) Errada: A fração 3/10 equivale a 30%. Além de somar os descontos, essa resposta trataria a redução como valor que restou.\nE) Errada: O multiplicador 3/400 vale 0,0075. Em uma base de R$ 100, sobrariam somente R$ 0,75, o que exigiria desconto de 99,25%.",
      "fundamento": "Composição multiplicativa de reduções\n\nPara preço inicial P e descontos d₁ e d₂, o valor final é P(1 − d₁)(1 − d₂). A redução total equivale a d₁ + d₂ − d₁d₂. Aqui 0,10 + 0,20 − 0,02 = 0,28. Subtrair 28% do preço deixa 72%.",
      "macete": "Use uma etiqueta de R$ 100. Quanto vale o segundo desconto em reais depois de baixar a etiqueta para R$ 90?",
      "erroComum": "Descontar R$ 20 de cada R$ 100 originais na segunda etapa, quando o novo desconto corresponde a R$ 18.",
      "comoBancaPensa": "O preço com centavos convida a fazer operações longas. O comando “basta multiplicar” permite resolver só com os fatores."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE219);
