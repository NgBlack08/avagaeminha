/* QuestLab v2 · PC-PE · Lote 484 · Estatística (inéditas A–E)
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE484 = [
  {
    "id": "PCPE-71527",
    "disciplina": "Estatística",
    "assunto": "Probabilidade",
    "subassunto": "Limite mínimo da interseção",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "Em determinada delegacia, a probabilidade de um inquérito conter prova pericial é igual a 0,6, e a de conter prova testemunhal é igual a 0,7. Sem nenhuma informação sobre a relação entre esses dois eventos, o menor valor possível para a probabilidade de um inquérito conter as duas provas é igual a",
    "alternativas": [
      "0.",
      "0,10.",
      "0,30.",
      "0,42.",
      "0,60."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "menor valor possível",
    "cognitivo": {
      "motivo": "Omite a independência e oferece o produto entre as opções.",
      "palavraCritica": "menor valor possível"
    },
    "comentario": {
      "resolucao": "C. A união não pode passar de 1. Logo, a interseção é de pelo menos 0,6 + 0,7 − 1 = 0,3.\n\nAlternativa por alternativa:\nA) Errada: Exigiria eventos mutuamente exclusivos, impossíveis aqui, porque 0,6 + 0,7 passa de 1.\nB) Errada: É a diferença entre as probabilidades, que não limita a interseção.\nC) Certa: É o que sobra quando a união atinge o valor máximo, 1.\nD) Errada: É 0,6 × 0,7, que só vale se os eventos forem independentes.\nE) Errada: É o maior valor possível: a interseção não supera a menor das duas probabilidades.",
      "fundamento": "Axiomas da probabilidade: P(A ∪ B) = P(A) + P(B) − P(A ∩ B) e P(A ∪ B) ≤ 1. Daí, P(A ∩ B) ≥ P(A) + P(B) − 1.",
      "macete": "Somou mais de 1? O excesso é a interseção mínima.",
      "erroComum": "Multiplicar as probabilidades sem que o enunciado fale em independência.",
      "comoBancaPensa": "Omite a independência e oferece o produto entre as opções."
    }
  },
  {
    "id": "PCPE-71528",
    "disciplina": "Estatística",
    "assunto": "Probabilidade",
    "subassunto": "Interseção a partir dos complementares",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "Considere dois eventos aleatórios A e B tais que P(A ∪ B) = 0,8. Se as probabilidades dos eventos complementares de A e de B são iguais a 0,5 e 0,3, respectivamente, então P(A ∩ B) é igual a",
    "alternativas": [
      "0.",
      "0,20.",
      "0,35.",
      "0,40.",
      "0,50."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "eventos complementares",
    "cognitivo": {
      "motivo": "Dá o complementar no lugar da probabilidade para testar a leitura.",
      "palavraCritica": "eventos complementares"
    },
    "comentario": {
      "resolucao": "D. P(A) = 1 − 0,5 = 0,5 e P(B) = 1 − 0,3 = 0,7. Então, P(A ∩ B) = 0,5 + 0,7 − 0,8 = 0,4.\n\nAlternativa por alternativa:\nA) Errada: Leva 0,5 e 0,3, que são dos complementares, direto para a fórmula: 0,5 + 0,3 − 0,8 = 0.\nB) Errada: É 1 − 0,8, a probabilidade de não ocorrer nenhum dos dois eventos.\nC) Errada: É 0,5 × 0,7, que supõe independência não informada.\nD) Certa: Usa P(A) e P(B), e não os complementares, na fórmula da união.\nE) Errada: É P(A), que só seria a interseção se A estivesse contido em B.",
      "fundamento": "P(A) = 1 − P(Aᶜ) e P(A ∩ B) = P(A) + P(B) − P(A ∪ B).",
      "macete": "Primeiro desfaça o complementar, depois use a união.",
      "erroComum": "Levar 0,5 e 0,3 direto para a fórmula.",
      "comoBancaPensa": "Dá o complementar no lugar da probabilidade para testar a leitura."
    }
  },
  {
    "id": "PCPE-71529",
    "disciplina": "Estatística",
    "assunto": "Probabilidade",
    "subassunto": "Eventos mutuamente exclusivos",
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
    "enunciado": "Se A e B são eventos mutuamente exclusivos, com P(A) = 0,3 e P(B) = 0,5, então é correto afirmar que",
    "alternativas": [
      "a probabilidade de não ocorrer A nem B é 0,2.",
      "a probabilidade de ocorrer A, dado que B ocorreu, é 0,3.",
      "a probabilidade de ocorrer A ou B é 0,65.",
      "a probabilidade de ocorrerem A e B é 0,15.",
      "os eventos A e B são independentes."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "mutuamente exclusivos",
    "cognitivo": {
      "motivo": "Preenche as opções com contas certas para eventos independentes.",
      "palavraCritica": "mutuamente exclusivos"
    },
    "comentario": {
      "resolucao": "A. Eventos exclusivos têm interseção zero. A união vale 0,3 + 0,5 = 0,8, e fora dela sobra 0,2.\n\nAlternativa por alternativa:\nA) Certa: É 1 − 0,8.\nB) Errada: Se B ocorreu, A não pode ocorrer: a condicional é zero.\nC) Errada: A união vale 0,8; 0,65 desconta uma interseção de 0,15 que não existe.\nD) Errada: A interseção é zero; 0,15 seria o produto, válido na independência.\nE) Errada: A independência exigiria interseção igual a 0,15, e ela é zero.",
      "fundamento": "Eventos mutuamente exclusivos: P(A ∩ B) = 0 e P(A ∪ B) = P(A) + P(B). Eventos independentes: P(A ∩ B) = P(A) · P(B).",
      "macete": "Exclusivos: um expulsa o outro. Independentes: um ignora o outro.",
      "erroComum": "Tratar exclusivo como sinônimo de independente.",
      "comoBancaPensa": "Preenche as opções com contas certas para eventos independentes."
    }
  },
  {
    "id": "PCPE-71530",
    "disciplina": "Estatística",
    "assunto": "Probabilidade",
    "subassunto": "União a partir de duas condicionais",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 150,
    "probReaparecer": 0.65,
    "enunciado": "Sejam A e B dois eventos aleatórios tais que P(A) = 0,4, P(B | A) = 0,25 e P(A | B) = 0,2. Nesse caso, P(A ∪ B) é igual a",
    "alternativas": [
      "0,90.",
      "0,80.",
      "0,70.",
      "0,60.",
      "0,50."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "P(A | B)",
    "cognitivo": {
      "motivo": "Encadeia três passos curtos e põe os resultados parciais nas opções.",
      "palavraCritica": "P(A | B)"
    },
    "comentario": {
      "resolucao": "B. P(A ∩ B) = 0,4 × 0,25 = 0,1. P(B) = 0,1 ÷ 0,2 = 0,5. A união é 0,4 + 0,5 − 0,1 = 0,8.\n\nAlternativa por alternativa:\nA) Errada: Soma P(A) e P(B) sem descontar a interseção.\nB) Certa: Desconta a interseção de 0,1 uma única vez.\nC) Errada: Desconta 0,4 × 0,5 = 0,2, como se os eventos fossem independentes.\nD) Errada: Soma P(A) = 0,4 com P(A | B) = 0,2, que não é a probabilidade de B.\nE) Errada: É P(B), etapa intermediária da conta.",
      "fundamento": "P(A ∩ B) = P(A) · P(B | A) = P(B) · P(A | B) e P(A ∪ B) = P(A) + P(B) − P(A ∩ B).",
      "macete": "A interseção é a ponte entre as duas condicionais.",
      "erroComum": "Parar em P(B) ou esquecer de descontar a interseção.",
      "comoBancaPensa": "Encadeia três passos curtos e põe os resultados parciais nas opções."
    }
  },
  {
    "id": "PCPE-71531",
    "disciplina": "Estatística",
    "assunto": "Probabilidade",
    "subassunto": "Pelo menos um, com independência",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "Um depósito de armas tem três sensores que funcionam de forma independente e detectam uma invasão com probabilidades iguais a 0,8, 0,7 e 0,5. A probabilidade de que pelo menos um dos sensores detecte uma invasão é igual a",
    "alternativas": [
      "0,03.",
      "0,28.",
      "0,67.",
      "0,72.",
      "0,97."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "pelo menos um",
    "cognitivo": {
      "motivo": "Troca “pelo menos um detecta” por “pelo menos um falha”.",
      "palavraCritica": "pelo menos um"
    },
    "comentario": {
      "resolucao": "E. A chance de os três falharem é 0,2 × 0,3 × 0,5 = 0,03. Pelo menos um detecta: 1 − 0,03 = 0,97.\n\nAlternativa por alternativa:\nA) Errada: É a probabilidade de nenhum sensor detectar.\nB) Errada: É 0,8 × 0,7 × 0,5, a probabilidade de os três detectarem.\nC) Errada: É a média aproximada das três probabilidades.\nD) Errada: É 1 − 0,28, a probabilidade de pelo menos um falhar.\nE) Certa: É o complementar de “nenhum detecta”.",
      "fundamento": "P(pelo menos um) = 1 − P(nenhum). Com independência, P(nenhum) é o produto das probabilidades de falha.",
      "macete": "“Pelo menos um” pede 1 menos “nenhum”.",
      "erroComum": "Tomar o complementar de “todos” no lugar do complementar de “nenhum”.",
      "comoBancaPensa": "Troca “pelo menos um detecta” por “pelo menos um falha”."
    }
  },
  {
    "id": "PCPE-71532",
    "disciplina": "Estatística",
    "assunto": "Probabilidade",
    "subassunto": "Exatamente um, com independência",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "Dois leitores automáticos de placas operam de forma independente. Diante de um veículo, o primeiro identifica a placa com probabilidade 0,9, e o segundo, com probabilidade 0,8. A probabilidade de que exatamente um dos leitores identifique a placa é igual a",
    "alternativas": [
      "0,02.",
      "0,18.",
      "0,26.",
      "0,28.",
      "0,72."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "exatamente um",
    "cognitivo": {
      "motivo": "Põe “exatamente um” ao lado de “no máximo um”, que daria 0,28.",
      "palavraCritica": "exatamente um"
    },
    "comentario": {
      "resolucao": "C. Há dois casos: só o primeiro, 0,9 × 0,2 = 0,18; só o segundo, 0,1 × 0,8 = 0,08. A soma é 0,26.\n\nAlternativa por alternativa:\nA) Errada: É 0,1 × 0,2, a probabilidade de nenhum identificar.\nB) Errada: Conta só o caso em que o primeiro identifica e o segundo falha.\nC) Certa: Soma os dois casos possíveis.\nD) Errada: É 1 − 0,72, que inclui também o caso de nenhum identificar.\nE) Errada: É 0,9 × 0,8, a probabilidade de os dois identificarem.",
      "fundamento": "P(exatamente um) = P(A) · P(Bᶜ) + P(Aᶜ) · P(B), para A e B independentes.",
      "macete": "Exatamente um: um acerta e o outro erra, nas duas ordens.",
      "erroComum": "Esquecer o segundo caso.",
      "comoBancaPensa": "Põe “exatamente um” ao lado de “no máximo um”, que daria 0,28."
    }
  },
  {
    "id": "PCPE-71533",
    "disciplina": "Estatística",
    "assunto": "Probabilidade",
    "subassunto": "Condicional em tabela de dupla entrada",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "A tabela apresenta 200 ocorrências registradas em um município. Se uma dessas ocorrências for selecionada ao acaso entre os roubos, a probabilidade de ela ter acontecido à noite é igual a",
    "alternativas": [
      "75%.",
      "60%.",
      "50%.",
      "40%.",
      "30%."
    ],
    "gabarito": "A",
    "pegadinha": "troca-sujeito",
    "palavraChave": "entre os roubos",
    "cognitivo": {
      "motivo": "Oferece a condicional invertida e a conjunta como respostas prontas.",
      "palavraCritica": "entre os roubos"
    },
    "comentario": {
      "resolucao": "A. Entre os 80 roubos, 60 aconteceram à noite: 60 ÷ 80 = 75%.\n\nAlternativa por alternativa:\nA) Certa: Divide pelo total de roubos, o grupo dado.\nB) Errada: É 60 ÷ 100: a chance de ser roubo entre as ocorrências da noite.\nC) Errada: É 100 ÷ 200: a proporção de ocorrências noturnas no total.\nD) Errada: É 80 ÷ 200: a proporção de roubos no total.\nE) Errada: É 60 ÷ 200: a chance de ser roubo e noturna, sem condicionar.",
      "fundamento": "P(noite | roubo) = P(noite ∩ roubo) ÷ P(roubo). Na tabela, basta usar a linha do grupo dado.",
      "macete": "O que vem depois de “entre” é o denominador.",
      "erroComum": "Trocar a condição e dividir pelo total da noite.",
      "comoBancaPensa": "Oferece a condicional invertida e a conjunta como respostas prontas."
    },
    "textoApoio": "Tabela (natureza; ocorrências de dia; ocorrências à noite; total): furto 80, 40, 120; roubo 20, 60, 80; total 100, 100, 200."
  },
  {
    "id": "PCPE-71534",
    "disciplina": "Estatística",
    "assunto": "Probabilidade",
    "subassunto": "Probabilidade total",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "As delegacias X, Y e Z respondem, respectivamente, por 50%, 30% e 20% dos inquéritos de uma regional. Têm diligência pendente 10% dos inquéritos de X, 20% dos de Y e 30% dos de Z. A probabilidade de que um inquérito dessa regional, escolhido ao acaso, tenha diligência pendente é igual a",
    "alternativas": [
      "6%.",
      "17%.",
      "20%.",
      "30%.",
      "60%."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "escolhido ao acaso",
    "cognitivo": {
      "motivo": "Usa taxas cuja média simples é um número redondo e tentador.",
      "palavraCritica": "escolhido ao acaso"
    },
    "comentario": {
      "resolucao": "B. Pondere cada taxa pelo peso da delegacia: 0,5 × 0,1 + 0,3 × 0,2 + 0,2 × 0,3 = 0,05 + 0,06 + 0,06 = 0,17.\n\nAlternativa por alternativa:\nA) Errada: É apenas a parcela de Y, igual à de Z, sem as demais.\nB) Certa: Soma as três parcelas ponderadas.\nC) Errada: É a média simples das taxas, que ignora o peso de cada delegacia.\nD) Errada: É a taxa de Z, a maior das três.\nE) Errada: É a soma das taxas, sem ponderar.",
      "fundamento": "Teorema da probabilidade total: P(D) = P(D | X) · P(X) + P(D | Y) · P(Y) + P(D | Z) · P(Z).",
      "macete": "Taxa vezes peso, e soma tudo.",
      "erroComum": "Fazer a média simples das taxas.",
      "comoBancaPensa": "Usa taxas cuja média simples é um número redondo e tentador."
    }
  },
  {
    "id": "PCPE-71535",
    "disciplina": "Estatística",
    "assunto": "Probabilidade",
    "subassunto": "Teorema de Bayes",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 150,
    "probReaparecer": 0.65,
    "enunciado": "Em um posto de fiscalização, 10% das bagagens contêm droga. Um cão farejador dá alerta em 90% das bagagens com droga e em 10% das bagagens sem droga. A probabilidade de que uma bagagem contenha droga, dado que houve alerta, é igual a",
    "alternativas": [
      "0,09.",
      "0,10.",
      "0,18.",
      "0,50.",
      "0,90."
    ],
    "gabarito": "D",
    "pegadinha": "troca-sujeito",
    "palavraChave": "dado que houve alerta",
    "cognitivo": {
      "motivo": "Explora o evento raro: um bom teste ainda gera muitos alertas falsos.",
      "palavraCritica": "dado que houve alerta"
    },
    "comentario": {
      "resolucao": "D. Alerta com droga: 0,1 × 0,9 = 0,09. Alerta sem droga: 0,9 × 0,1 = 0,09. Então, 0,09 ÷ 0,18 = 0,5.\n\nAlternativa por alternativa:\nA) Errada: É a probabilidade de a bagagem ter droga e haver alerta, sem dividir pelo total de alertas.\nB) Errada: É a probabilidade inicial de a bagagem conter droga, antes do alerta.\nC) Errada: É a probabilidade total de alerta, o denominador da conta.\nD) Certa: Metade dos alertas vem de bagagens com droga.\nE) Errada: É a probabilidade de alerta dado que há droga: a condição está invertida.",
      "fundamento": "Teorema de Bayes: P(D | A) = P(A | D) · P(D) ÷ [P(A | D) · P(D) + P(A | Dᶜ) · P(Dᶜ)].",
      "macete": "Imagine 1.000 bagagens: 90 alertas certos e 90 falsos.",
      "erroComum": "Responder 90%, confundindo P(alerta | droga) com P(droga | alerta).",
      "comoBancaPensa": "Explora o evento raro: um bom teste ainda gera muitos alertas falsos."
    }
  },
  {
    "id": "PCPE-71536",
    "disciplina": "Estatística",
    "assunto": "Probabilidade",
    "subassunto": "Independência em contagens",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "De 500 inquéritos, 200 tinham investigado preso e 150 foram relatados em menos de 30 dias. Para que os eventos “ter investigado preso” e “ser relatado em menos de 30 dias” sejam independentes na escolha ao acaso de um desses inquéritos, a quantidade de inquéritos com as duas características deve ser igual a",
    "alternativas": [
      "30.",
      "50.",
      "60.",
      "75.",
      "150."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "independentes",
    "cognitivo": {
      "motivo": "Pede a contagem no lugar da probabilidade para esconder a fórmula.",
      "palavraCritica": "independentes"
    },
    "comentario": {
      "resolucao": "C. A independência exige P(A ∩ B) = (200/500) × (150/500) = 0,4 × 0,3 = 0,12. E 0,12 × 500 = 60.\n\nAlternativa por alternativa:\nA) Errada: Confunde a quantidade com o percentual de relatados em menos de 30 dias, 30%.\nB) Errada: É a diferença 200 − 150, sem relação com independência.\nC) Certa: Mantém em 30% a proporção de relatados em menos de 30 dias entre os que tinham preso: 60 ÷ 200.\nD) Errada: Divide os 150 ao meio, mas os presos são 40%, e não 50%, do total.\nE) Errada: Supõe que todos os relatados em menos de 30 dias tinham preso.",
      "fundamento": "A e B são independentes quando P(A ∩ B) = P(A) · P(B). Em contagens: n(A ∩ B) = n(A) · n(B) ÷ N.",
      "macete": "Independência em tabela: total da linha vezes total da coluna, dividido pelo total geral.",
      "erroComum": "Dividir o grupo ao meio, como se independência fosse meio a meio.",
      "comoBancaPensa": "Pede a contagem no lugar da probabilidade para esconder a fórmula."
    }
  },
  {
    "id": "PCPE-71537",
    "disciplina": "Estatística",
    "assunto": "Probabilidade",
    "subassunto": "Extração sem reposição",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 150,
    "probReaparecer": 0.65,
    "enunciado": "Em uma equipe com quatro escrivães e seis agentes, dois servidores serão sorteados, sem reposição, para uma diligência. A probabilidade de que os dois sorteados ocupem o mesmo cargo é igual a",
    "alternativas": [
      "2/15.",
      "1/3.",
      "7/15.",
      "13/25.",
      "8/15."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "mesmo cargo",
    "cognitivo": {
      "motivo": "Coloca lado a lado o resultado com reposição e o do evento contrário.",
      "palavraCritica": "mesmo cargo"
    },
    "comentario": {
      "resolucao": "C. Dois escrivães: (4/10) × (3/9) = 12/90. Dois agentes: (6/10) × (5/9) = 30/90. A soma é 42/90 = 7/15.\n\nAlternativa por alternativa:\nA) Errada: É só o caso de dois escrivães, 12/90.\nB) Errada: É só o caso de dois agentes, 30/90.\nC) Certa: Soma os dois casos favoráveis.\nD) Errada: É 0,4² + 0,6² = 0,52, conta de sorteio com reposição.\nE) Errada: É a probabilidade de cargos diferentes, 48/90.",
      "fundamento": "Regra do produto com dependência: P(A ∩ B) = P(A) · P(B | A). Sem reposição, o segundo sorteio tem 9 servidores.",
      "macete": "Sem reposição, o denominador cai de 10 para 9.",
      "erroComum": "Manter 10 no segundo denominador.",
      "comoBancaPensa": "Coloca lado a lado o resultado com reposição e o do evento contrário."
    }
  },
  {
    "id": "PCPE-71538",
    "disciplina": "Estatística",
    "assunto": "Probabilidade",
    "subassunto": "Condicional com espaço amostral reduzido",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 150,
    "probReaparecer": 0.65,
    "enunciado": "Dois dados honestos, com faces numeradas de 1 a 6, são lançados. Sabendo-se que a soma dos resultados foi igual a 8, a probabilidade de que um dos dados tenha mostrado a face 3 é igual a",
    "alternativas": [
      "1/18.",
      "5/36.",
      "1/5.",
      "11/36.",
      "2/5."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "sabendo-se que",
    "cognitivo": {
      "motivo": "Usa um dado conhecido para testar se o candidato reduz o espaço amostral.",
      "palavraCritica": "sabendo-se que"
    },
    "comentario": {
      "resolucao": "E. A soma 8 ocorre em cinco pares: (2,6), (3,5), (4,4), (5,3) e (6,2). Dois deles têm a face 3: 2/5.\n\nAlternativa por alternativa:\nA) Errada: É 2/36: mantém os 36 pares, sem usar a informação da soma.\nB) Errada: É a probabilidade de a soma ser 8.\nC) Errada: Conta (3,5) e esquece (5,3).\nD) Errada: É a probabilidade de sair pelo menos uma face 3, sem a condição.\nE) Certa: São dois casos favoráveis em cinco possíveis.",
      "fundamento": "P(A | B) = n(A ∩ B) ÷ n(B), quando os resultados são equiprováveis. A condição reduz o espaço amostral.",
      "macete": "“Sabendo-se que”: risque o que ficou impossível e conte de novo.",
      "erroComum": "Continuar dividindo por 36.",
      "comoBancaPensa": "Usa um dado conhecido para testar se o candidato reduz o espaço amostral."
    }
  },
  {
    "id": "PCPE-71539",
    "disciplina": "Estatística",
    "assunto": "Probabilidade",
    "subassunto": "Propriedades da probabilidade condicional",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "Para quaisquer eventos A e B, com 0 < P(A) < 1 e 0 < P(B) < 1, é correto afirmar que",
    "alternativas": [
      "P(A | B) + P(Aᶜ | B) = 1.",
      "P(A | B) + P(A | Bᶜ) = 1.",
      "P(A | B) = P(B | A).",
      "P(A | B) ≥ P(A).",
      "P(A | B) = P(A) · P(B)."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "quaisquer eventos",
    "cognitivo": {
      "motivo": "Escreve cinco fórmulas parecidas e só uma vale sempre.",
      "palavraCritica": "quaisquer eventos"
    },
    "comentario": {
      "resolucao": "A. Fixada a condição B, ou A ocorre, ou não ocorre: as duas probabilidades somam 1.\n\nAlternativa por alternativa:\nA) Certa: O complementar vale para o evento, com a mesma condição.\nB) Errada: Muda a condição, e não o evento. Se A e B são independentes, a soma é 2 · P(A).\nC) Errada: Só há igualdade se P(A) = P(B) ou se a interseção for nula.\nD) Errada: A ocorrência de B pode reduzir a chance de A. Se forem exclusivos, a condicional é zero.\nE) Errada: O produto é a interseção de eventos independentes, e não a condicional.",
      "fundamento": "P(A | B) = P(A ∩ B) ÷ P(B). Com B fixo, a condicional obedece aos axiomas; logo, P(Aᶜ | B) = 1 − P(A | B).",
      "macete": "O complementar troca o que está antes da barra, nunca o que está depois.",
      "erroComum": "Aplicar o complementar à condição.",
      "comoBancaPensa": "Escreve cinco fórmulas parecidas e só uma vale sempre."
    }
  },
  {
    "id": "PCPE-71540",
    "disciplina": "Estatística",
    "assunto": "Probabilidade",
    "subassunto": "Independência e complementar",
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
    "enunciado": "Se A e B são eventos independentes, com P(A) = 0,3 e P(B) = 0,4, a probabilidade de ocorrer A e não ocorrer B é igual a",
    "alternativas": [
      "0,12.",
      "0,18.",
      "0,28.",
      "0,42.",
      "0,58."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "ocorrer A e não ocorrer B",
    "cognitivo": {
      "motivo": "Traz as quatro combinações possíveis de A e B entre as opções.",
      "palavraCritica": "ocorrer A e não ocorrer B"
    },
    "comentario": {
      "resolucao": "B. Se A e B são independentes, A e Bᶜ também são: 0,3 × 0,6 = 0,18.\n\nAlternativa por alternativa:\nA) Errada: É 0,3 × 0,4, a probabilidade de ocorrerem os dois.\nB) Certa: Multiplica P(A) por 1 − 0,4.\nC) Errada: É 0,7 × 0,4: ocorre B e não ocorre A.\nD) Errada: É 0,7 × 0,6: não ocorre nenhum dos dois.\nE) Errada: É a probabilidade de ocorrer A ou B, 0,3 + 0,4 − 0,12.",
      "fundamento": "Se A e B são independentes, então P(A ∩ Bᶜ) = P(A) · [1 − P(B)].",
      "macete": "A independência passa para os complementares.",
      "erroComum": "Trocar qual dos dois eventos deixa de ocorrer.",
      "comoBancaPensa": "Traz as quatro combinações possíveis de A e B entre as opções."
    }
  },
  {
    "id": "PCPE-71541",
    "disciplina": "Estatística",
    "assunto": "Probabilidade",
    "subassunto": "Nenhum de dois eventos",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "De 150 abordagens a veículos, 45 resultaram em multa, 30 em apreensão do veículo e 15 em multa e apreensão. Escolhida ao acaso uma dessas abordagens, a probabilidade de que ela não tenha resultado nem em multa nem em apreensão é igual a",
    "alternativas": [
      "1/10.",
      "2/5.",
      "1/2.",
      "3/5.",
      "9/10."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "nem em multa nem em apreensão",
    "cognitivo": {
      "motivo": "Informa a interseção por último, para que ela seja esquecida.",
      "palavraCritica": "nem em multa nem em apreensão"
    },
    "comentario": {
      "resolucao": "D. Com multa ou apreensão: 45 + 30 − 15 = 60. Sem nenhuma das duas: 150 − 60 = 90, e 90/150 = 3/5.\n\nAlternativa por alternativa:\nA) Errada: É 15/150, a probabilidade de haver as duas medidas.\nB) Errada: É 60/150, a probabilidade de haver multa ou apreensão, o contrário do que se pede.\nC) Errada: É 75/150: subtrai 45 e 30 de 150 sem devolver os 15 contados duas vezes.\nD) Certa: Desconta do total a união correta, de 60 abordagens.\nE) Errada: É 135/150, a probabilidade de não haver as duas medidas ao mesmo tempo.",
      "fundamento": "P(Aᶜ ∩ Bᶜ) = 1 − P(A ∪ B), com P(A ∪ B) = P(A) + P(B) − P(A ∩ B).",
      "macete": "“Nem um nem outro” é o que está fora da união.",
      "erroComum": "Contar duas vezes as abordagens com as duas medidas.",
      "comoBancaPensa": "Informa a interseção por último, para que ela seja esquecida."
    }
  },
  {
    "id": "PCPE-71542",
    "disciplina": "Estatística",
    "assunto": "Tamanho de amostra",
    "subassunto": "Tamanho para estimar a média",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "Pretende-se estimar o tempo médio de atendimento de uma central de emergência por amostragem aleatória simples, em população muito grande. O desvio padrão populacional é de 20 segundos, e a margem de erro máxima é de 4 segundos, com 95% de confiança (z = 1,96). O tamanho mínimo da amostra é igual a",
    "alternativas": [
      "10.",
      "25.",
      "49.",
      "96.",
      "97."
    ],
    "gabarito": "E",
    "pegadinha": "troca-numerica",
    "palavraChave": "tamanho mínimo",
    "cognitivo": {
      "motivo": "Escolhe números que dão 96,04 para cobrar o arredondamento.",
      "palavraCritica": "tamanho mínimo"
    },
    "comentario": {
      "resolucao": "E. n = (1,96 × 20 ÷ 4)² = 9,8² = 96,04. Com 96 a margem ainda passa de 4 segundos; o mínimo é 97.\n\nAlternativa por alternativa:\nA) Errada: É 9,8 arredondado, sem elevar ao quadrado.\nB) Errada: É (20 ÷ 4)², sem o valor de z.\nC) Errada: É 1,96 × 25: z não foi elevado ao quadrado.\nD) Errada: Arredonda para baixo e deixa a margem um pouco acima de 4 segundos.\nE) Certa: Arredonda 96,04 para cima, como o mínimo exige.",
      "fundamento": "n = (z · σ ÷ E)², com arredondamento para o inteiro seguinte.",
      "macete": "Tamanho mínimo de amostra arredonda sempre para cima.",
      "erroComum": "Arredondar pela regra comum e marcar 96.",
      "comoBancaPensa": "Escolhe números que dão 96,04 para cobrar o arredondamento."
    }
  },
  {
    "id": "PCPE-71543",
    "disciplina": "Estatística",
    "assunto": "Tamanho de amostra",
    "subassunto": "Proporção prévia e valor conservador",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 150,
    "probReaparecer": 0.65,
    "enunciado": "Para estimar uma proporção em população muito grande, com margem de erro de 2% e z = 2, um analista calculou uma amostra de 2.500 pessoas, com p = 0,5. Um estudo-piloto indicou, depois, que a proporção é próxima de 0,1. Refeito o cálculo com essa estimativa prévia, o tamanho da amostra passa a ser igual a",
    "alternativas": [
      "225.",
      "500.",
      "900.",
      "1.600.",
      "2.500."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "estimativa prévia",
    "cognitivo": {
      "motivo": "Fornece o resultado conservador para induzir a proporção direta.",
      "palavraCritica": "estimativa prévia"
    },
    "comentario": {
      "resolucao": "C. n = 2² × 0,1 × 0,9 ÷ 0,02² = 0,36 ÷ 0,0004 = 900.\n\nAlternativa por alternativa:\nA) Errada: Falta multiplicar por z² = 4.\nB) Errada: Reduz 2.500 na proporção de 0,1 para 0,5 e ignora o fator (1 − p).\nC) Certa: Usa p(1 − p) = 0,09 no lugar de 0,25.\nD) Errada: É a redução obtida, 2.500 − 900, e não o novo tamanho.\nE) Errada: Mantém p = 0,5 e despreza a estimativa prévia.",
      "fundamento": "n = z² · p(1 − p) ÷ E². O produto p(1 − p) é máximo, 0,25, quando p = 0,5.",
      "macete": "Longe de 0,5, a amostra encolhe na razão p(1 − p) ÷ 0,25.",
      "erroComum": "Fazer regra de três com p e esquecer 1 − p.",
      "comoBancaPensa": "Fornece o resultado conservador para induzir a proporção direta."
    }
  },
  {
    "id": "PCPE-71544",
    "disciplina": "Estatística",
    "assunto": "Tamanho de amostra",
    "subassunto": "Erro padrão e elementos adicionais",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 150,
    "probReaparecer": 0.65,
    "enunciado": "Em uma amostra aleatória simples com reposição de 36 elementos, o erro padrão da média é igual a 2. Para que o erro padrão caia para 1,5, mantido o desvio padrão populacional, a quantidade de elementos que devem ser acrescentados à amostra é igual a",
    "alternativas": [
      "12.",
      "28.",
      "48.",
      "64.",
      "100."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "acrescentados",
    "cognitivo": {
      "motivo": "Pede o acréscimo e coloca o total entre as opções.",
      "palavraCritica": "acrescentados"
    },
    "comentario": {
      "resolucao": "B. O desvio padrão é 2 × √36 = 12. O novo tamanho é (12 ÷ 1,5)² = 64. Faltam 64 − 36 = 28.\n\nAlternativa por alternativa:\nA) Errada: Supõe relação linear: 36 × 2 ÷ 1,5 = 48, e 48 − 36 = 12.\nB) Certa: Desconta do novo total os 36 elementos já incluídos.\nC) Errada: É o total obtido com relação linear, sem o quadrado.\nD) Errada: É o novo tamanho da amostra, e não o acréscimo.\nE) Errada: Soma 64 e 36, quando os 36 já fazem parte dos 64.",
      "fundamento": "Erro padrão da média: EP = σ ÷ √n. Logo, n = (σ ÷ EP)².",
      "macete": "Leia o final: total ou acréscimo?",
      "erroComum": "Marcar 64 sem subtrair os 36 já incluídos.",
      "comoBancaPensa": "Pede o acréscimo e coloca o total entre as opções."
    }
  },
  {
    "id": "PCPE-71545",
    "disciplina": "Estatística",
    "assunto": "Tamanho de amostra",
    "subassunto": "Fatores que alteram o tamanho da amostra",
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
    "enunciado": "No cálculo do tamanho de uma amostra aleatória simples para estimar a média de uma população, com margem de erro fixada em valor absoluto, o tamanho necessário aumenta, mantidas as demais condições, quando",
    "alternativas": [
      "se aceita uma margem de erro maior.",
      "se reduz o nível de confiança.",
      "se aplica a correção para população finita.",
      "a variância da população é maior.",
      "a média da população é menor."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "aumenta",
    "cognitivo": {
      "motivo": "Inverte o sentido de cada fator da fórmula.",
      "palavraCritica": "aumenta"
    },
    "comentario": {
      "resolucao": "D. Quanto mais os valores variam na população, mais elementos são necessários para a mesma precisão.\n\nAlternativa por alternativa:\nA) Errada: Margem maior exige menos elementos: ela está no denominador da fórmula.\nB) Errada: Menor confiança reduz z e, com ele, o tamanho da amostra.\nC) Errada: A correção para população finita diminui o tamanho calculado.\nD) Certa: A variância está no numerador da fórmula.\nE) Errada: A média não entra na fórmula, porque a margem foi fixada em valor absoluto.",
      "fundamento": "n = z² · σ² ÷ E². O tamanho cresce com a confiança e a variância e diminui com a margem de erro.",
      "macete": "Mais variação ou mais confiança, mais amostra. Mais erro tolerado, menos amostra.",
      "erroComum": "Achar que aceitar mais erro exige mais elementos.",
      "comoBancaPensa": "Inverte o sentido de cada fator da fórmula."
    }
  },
  {
    "id": "PCPE-71546",
    "disciplina": "Estatística",
    "assunto": "Tamanho de amostra",
    "subassunto": "Efeito do tamanho da população",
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
    "enunciado": "Para estimar a proporção de moradores que confiam na polícia, serão feitas duas pesquisas por amostragem aleatória simples: uma em município de 200 mil habitantes e outra em estado de 9 milhões. Com a mesma margem de erro, de 3%, o mesmo nível de confiança, de 95%, e a mesma estimativa prévia da proporção, de 0,5, a amostra do estado deverá ser",
    "alternativas": [
      "praticamente igual à do município.",
      "cerca de 45 vezes a do município.",
      "cerca de 7 vezes a do município.",
      "menor que a do município.",
      "do mesmo percentual da população que a do município."
    ],
    "gabarito": "A",
    "pegadinha": "generalizacao",
    "palavraChave": "mesma margem de erro",
    "cognitivo": {
      "motivo": "Contrasta populações muito diferentes para atrair a proporcionalidade.",
      "palavraCritica": "mesma margem de erro"
    },
    "comentario": {
      "resolucao": "A. Em populações grandes, o tamanho quase não depende de N: com p = 0,5 e z arredondado para 2, são cerca de 1.105 pessoas no município e 1.111 no estado.\n\nAlternativa por alternativa:\nA) Certa: A correção para população finita quase não tem efeito nos dois casos.\nB) Errada: 45 é a razão entre as populações, que não se transfere para as amostras.\nC) Errada: 7 é a raiz aproximada de 45; a raiz entra na relação com o erro, não com a população.\nD) Errada: Com a correção, a amostra do estado é ligeiramente maior, nunca menor.\nE) Errada: O que se mantém é o número de pessoas, e não o percentual da população.",
      "fundamento": "n₀ = z² · p(1 − p) ÷ E² não depende de N. A correção n = N · n₀ ÷ (N + n₀) só pesa quando n₀ é relevante diante de N.",
      "macete": "Para provar a sopa, basta a colher: o tamanho da panela pouco importa.",
      "erroComum": "Pensar que a amostra deve ser um percentual fixo da população.",
      "comoBancaPensa": "Contrasta populações muito diferentes para atrair a proporcionalidade."
    }
  },
  {
    "id": "PCPE-71547",
    "disciplina": "Estatística",
    "assunto": "Tamanho de amostra",
    "subassunto": "Mudança do nível de confiança",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "Uma amostra aleatória simples de 400 elementos garante certa margem de erro na estimação da média, com z = 2 (cerca de 95% de confiança). Para manter a mesma margem de erro com z = 3 (cerca de 99,7% de confiança), em população muito grande, o tamanho da amostra deve ser igual a",
    "alternativas": [
      "178.",
      "420.",
      "600.",
      "900.",
      "1.200."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "z = 3",
    "cognitivo": {
      "motivo": "Oferece a razão sem o quadrado como caminho mais curto.",
      "palavraCritica": "z = 3"
    },
    "comentario": {
      "resolucao": "D. O tamanho varia com o quadrado de z: 400 × (3 ÷ 2)² = 400 × 2,25 = 900.\n\nAlternativa por alternativa:\nA) Errada: Divide por 2,25: mais confiança pede amostra maior, e não menor.\nB) Errada: Usa a razão entre os níveis de confiança, 99,7 ÷ 95, que não entra na fórmula.\nC) Errada: Usa 3 ÷ 2 sem elevar ao quadrado.\nD) Certa: Aplica o quadrado da razão entre os valores de z.\nE) Errada: Multiplica 400 por 3 e ignora o valor anterior de z.",
      "fundamento": "n = z² · σ² ÷ E². Com σ e E fixos, n₂ = n₁ · (z₂ ÷ z₁)².",
      "macete": "Mudou z ou mudou o erro: a razão vai ao quadrado.",
      "erroComum": "Aumentar a amostra em 50%, na proporção direta de z.",
      "comoBancaPensa": "Oferece a razão sem o quadrado como caminho mais curto."
    }
  },
  {
    "id": "PCPE-71548",
    "disciplina": "Estatística",
    "assunto": "Tamanho de amostra",
    "subassunto": "Compensação da taxa de resposta",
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
    "enunciado": "O cálculo do tamanho amostral de uma pesquisa indicou a necessidade de 384 questionários respondidos. Espera-se que apenas 80% dos selecionados respondam. Para obter a quantidade necessária, a amostra a ser selecionada deve ter tamanho igual a",
    "alternativas": [
      "308.",
      "384.",
      "461.",
      "464.",
      "480."
    ],
    "gabarito": "E",
    "pegadinha": "troca-numerica",
    "palavraChave": "80% dos selecionados",
    "cognitivo": {
      "motivo": "Faz o acréscimo de 20% parecer equivalente à divisão por 0,8.",
      "palavraCritica": "80% dos selecionados"
    },
    "comentario": {
      "resolucao": "E. Se n é o total selecionado, 0,8 · n = 384. Logo, n = 384 ÷ 0,8 = 480.\n\nAlternativa por alternativa:\nA) Errada: Multiplica 384 por 0,8, o que reduz a amostra.\nB) Errada: Sem compensação, seriam esperadas só cerca de 307 respostas.\nC) Errada: Acrescenta 20% sobre 384: 80% de 461 são cerca de 369, abaixo do necessário.\nD) Errada: Soma 80 unidades, como se o percentual fosse uma quantidade.\nE) Certa: 80% de 480 são 384.",
      "fundamento": "Amostra selecionada = respostas necessárias ÷ taxa de resposta esperada.",
      "macete": "Perda esperada: divida pela taxa, não some a perda.",
      "erroComum": "Acrescentar 20% sobre o valor já calculado.",
      "comoBancaPensa": "Faz o acréscimo de 20% parecer equivalente à divisão por 0,8."
    }
  },
  {
    "id": "PCPE-71549",
    "disciplina": "Estatística",
    "assunto": "Tamanho de amostra",
    "subassunto": "Margem de erro para amostra dada",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "Em um tribunal com milhões de processos, sorteiam-se 400 por amostragem aleatória simples. Se o prazo de tramitação tem desvio padrão de 50 dias e se adota z = 1,96, a margem de erro na estimativa do prazo médio, em dias, é igual a",
    "alternativas": [
      "0,245.",
      "2,5.",
      "4,9.",
      "9,8.",
      "98."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "margem de erro",
    "cognitivo": {
      "motivo": "Mistura erro padrão, margem de erro e amplitude do intervalo.",
      "palavraCritica": "margem de erro"
    },
    "comentario": {
      "resolucao": "C. E = 1,96 × 50 ÷ √400 = 1,96 × 2,5 = 4,9 dias.\n\nAlternativa por alternativa:\nA) Errada: Divide por 400, e não por √400 = 20.\nB) Errada: É o erro padrão, 50 ÷ 20, sem multiplicar por z.\nC) Certa: É z vezes o erro padrão.\nD) Errada: É a amplitude total do intervalo, o dobro da margem de erro.\nE) Errada: É 1,96 × 50, sem levar em conta o tamanho da amostra.",
      "fundamento": "E = z · σ ÷ √n. É a fórmula do tamanho amostral isolada para o erro.",
      "macete": "Erro padrão vezes z dá a margem; o dobro dá a largura do intervalo.",
      "erroComum": "Parar no erro padrão.",
      "comoBancaPensa": "Mistura erro padrão, margem de erro e amplitude do intervalo."
    }
  },
  {
    "id": "PCPE-71550",
    "disciplina": "Estatística",
    "assunto": "Gráficos, tabelas e frequências",
    "subassunto": "Histograma com classes desiguais",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 150,
    "probReaparecer": 0.65,
    "enunciado": "A tabela mostra o tempo de resposta de 200 chamados, em classes de amplitudes diferentes. Em um histograma construído corretamente com esses dados, a barra mais alta será a da classe",
    "alternativas": [
      "0 |— 10.",
      "10 |— 20.",
      "20 |— 40.",
      "40 |— 80.",
      "80 |— 100."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "amplitudes diferentes",
    "cognitivo": {
      "motivo": "Dá a maior frequência à classe mais larga.",
      "palavraCritica": "amplitudes diferentes"
    },
    "comentario": {
      "resolucao": "B. Com classes desiguais, a altura é a densidade, frequência dividida pela amplitude. A maior é 40 ÷ 10 = 4 chamados por minuto.\n\nAlternativa por alternativa:\nA) Errada: Densidade 30 ÷ 10 = 3.\nB) Certa: Densidade 40 ÷ 10 = 4, a maior de todas.\nC) Errada: Densidade 50 ÷ 20 = 2,5.\nD) Errada: Tem a maior frequência, 60, mas em 40 minutos: densidade 1,5.\nE) Errada: Densidade 20 ÷ 20 = 1.",
      "fundamento": "No histograma, a área da barra é proporcional à frequência. Altura = frequência ÷ amplitude da classe.",
      "macete": "Classes desiguais: compare densidade, não frequência.",
      "erroComum": "Procurar a classe com a maior frequência.",
      "comoBancaPensa": "Dá a maior frequência à classe mais larga."
    },
    "textoApoio": "Tabela (tempo de resposta, em minutos; número de chamados): 0 |— 10: 30; 10 |— 20: 40; 20 |— 40: 50; 40 |— 80: 60; 80 |— 100: 20."
  },
  {
    "id": "PCPE-71551",
    "disciplina": "Estatística",
    "assunto": "Gráficos, tabelas e frequências",
    "subassunto": "Frequência acumulada",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "A tabela apresenta as frequências absolutas acumuladas dos prazos de conclusão de 80 laudos periciais. O percentual de laudos concluídos em mais de 20 e até 40 dias é igual a",
    "alternativas": [
      "30%.",
      "40%.",
      "50%.",
      "60%.",
      "90%."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "mais de 20 e até 40",
    "cognitivo": {
      "motivo": "Usa a tabela acumulada para que se marque 72 ÷ 80.",
      "palavraCritica": "mais de 20 e até 40"
    },
    "comentario": {
      "resolucao": "C. Até 40 dias são 72 laudos; até 20 dias, 32. No intervalo, 72 − 32 = 40, e 40 ÷ 80 = 50%.\n\nAlternativa por alternativa:\nA) Errada: É 24 ÷ 80: conta só a classe de 20 a 30 dias.\nB) Errada: É 32 ÷ 80: os laudos concluídos em até 20 dias.\nC) Certa: Subtrai as acumuladas dos dois limites.\nD) Errada: É 48 ÷ 80: todos os laudos com mais de 20 dias.\nE) Errada: É 72 ÷ 80: todos os laudos concluídos em até 40 dias.",
      "fundamento": "Frequência entre a e b = acumulada até b − acumulada até a. O total é a última frequência acumulada.",
      "macete": "Acumulada se subtrai, não se soma.",
      "erroComum": "Ler a frequência acumulada como se fosse a simples.",
      "comoBancaPensa": "Usa a tabela acumulada para que se marque 72 ÷ 80."
    },
    "textoApoio": "Tabela (prazo de conclusão, em dias; frequência acumulada de laudos): até 10: 12; até 20: 32; até 30: 56; até 40: 72; até 50: 80."
  },
  {
    "id": "PCPE-71552",
    "disciplina": "Estatística",
    "assunto": "Gráficos, tabelas e frequências",
    "subassunto": "Diagrama de ramo e folhas",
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
    "enunciado": "O diagrama de ramo e folhas apresenta o tempo, em dias, de cumprimento de um conjunto de mandados. Com base nele, assinale a opção correta.",
    "alternativas": [
      "A amplitude total é de 30 dias.",
      "A moda é de 3 dias.",
      "A mediana é de 23 dias.",
      "O conjunto tem quatro mandados.",
      "A maioria dos prazos é de 30 dias ou mais."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "ramo e folhas",
    "cognitivo": {
      "motivo": "Transforma detalhes do desenho em medidas erradas.",
      "palavraCritica": "ramo e folhas"
    },
    "comentario": {
      "resolucao": "A. O menor valor é 12 e o maior é 42: 42 − 12 = 30 dias.\n\nAlternativa por alternativa:\nA) Certa: Compara o maior e o menor valor.\nB) Errada: A moda é 23: o 3 é só a folha, que precisa do ramo 2.\nC) Errada: São 12 valores; a mediana é a média do 6.º e do 7.º: (23 + 27) ÷ 2 = 25.\nD) Errada: Quatro é o número de ramos; cada folha é um mandado, e são 12 folhas.\nE) Errada: São 5 de 12 valores: 31, 34, 36, 39 e 42.",
      "fundamento": "No ramo e folhas, cada folha é uma observação, e o valor completo junta ramo e folha.",
      "macete": "Conte folhas para saber n; junte o ramo para saber o valor.",
      "erroComum": "Ler a folha sozinha.",
      "comoBancaPensa": "Transforma detalhes do desenho em medidas erradas."
    },
    "textoApoio": "Diagrama de ramo e folhas (ramo = dezena; folha = unidade), em dias.\n\nRamo 1: folhas 2, 5, 8.\n\nRamo 2: folhas 0, 3, 3, 7.\n\nRamo 3: folhas 1, 4, 6, 9.\n\nRamo 4: folha 2."
  },
  {
    "id": "PCPE-71553",
    "disciplina": "Estatística",
    "assunto": "Gráficos, tabelas e frequências",
    "subassunto": "Diagrama de Pareto",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Um gestor quer mostrar quais poucos tipos de ocorrência concentram a maior parte dos registros de uma área. Para isso, pretende dispor os tipos em ordem decrescente de frequência e exibir também o percentual acumulado. O gráfico adequado é o",
    "alternativas": [
      "histograma.",
      "box-plot.",
      "diagrama de dispersão.",
      "diagrama de Pareto.",
      "gráfico de setores."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "ordem decrescente",
    "cognitivo": {
      "motivo": "Descreve o gráfico sem dizer o nome.",
      "palavraCritica": "ordem decrescente"
    },
    "comentario": {
      "resolucao": "D. O diagrama de Pareto junta barras em ordem decrescente e uma linha de percentual acumulado.\n\nAlternativa por alternativa:\nA) Errada: Representa variável quantitativa em classes, e tipo de ocorrência é qualitativa.\nB) Errada: Resume variável quantitativa por quartis e valores extremos.\nC) Errada: Mostra a relação entre duas variáveis quantitativas.\nD) Certa: Destaca as poucas categorias que respondem pela maior parte do total.\nE) Errada: Mostra a participação de cada parte, sem percentual acumulado.",
      "fundamento": "Diagrama de Pareto: barras de frequência em ordem decrescente e curva do percentual acumulado, para variável qualitativa.",
      "macete": "Pareto: ordena, acumula e mostra os poucos que pesam muito.",
      "erroComum": "Marcar histograma só porque há barras.",
      "comoBancaPensa": "Descreve o gráfico sem dizer o nome."
    }
  },
  {
    "id": "PCPE-71554",
    "disciplina": "Estatística",
    "assunto": "Gráficos, tabelas e frequências",
    "subassunto": "Eixo vertical truncado",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "Em um gráfico de barras, o eixo vertical começa em 900. A barra de 2024 indica 950 ocorrências, e a de 2025, 1.000. De 2024 para 2025, houve, aproximadamente,",
    "alternativas": [
      "aumento de 100% nas ocorrências e barra com o dobro da altura.",
      "aumento de 5,3% nas ocorrências e barra com o dobro da altura.",
      "aumento de 5,3% nas ocorrências e barra 5,3% mais alta.",
      "aumento de 50% nas ocorrências e barra 50% mais alta.",
      "aumento de 100% nas ocorrências e barra 5,3% mais alta."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "eixo vertical começa em 900",
    "cognitivo": {
      "motivo": "Usa o eixo cortado para que uma alta pequena pareça enorme.",
      "palavraCritica": "eixo vertical começa em 900"
    },
    "comentario": {
      "resolucao": "B. As ocorrências crescem 50 ÷ 950 ≈ 5,3%. Acima de 900, as barras medem 50 e 100: a segunda tem o dobro da altura.\n\nAlternativa por alternativa:\nA) Errada: Toma a altura visível da barra como se fosse o número de ocorrências.\nB) Certa: Separa o valor real do efeito visual do eixo cortado.\nC) Errada: As alturas só seriam proporcionais aos valores com o eixo a partir de zero.\nD) Errada: 50 é a diferença em ocorrências, e não em percentual.\nE) Errada: Inverte o aumento real e o aumento visual.",
      "fundamento": "Variação percentual = (valor final − valor inicial) ÷ valor inicial. Em barras, a altura só é proporcional ao valor se o eixo começa em zero.",
      "macete": "Antes da barra, olhe onde o eixo começa.",
      "erroComum": "Comparar alturas sem ler a escala.",
      "comoBancaPensa": "Usa o eixo cortado para que uma alta pequena pareça enorme."
    }
  },
  {
    "id": "PCPE-71555",
    "disciplina": "Estatística",
    "assunto": "Gráficos, tabelas e frequências",
    "subassunto": "Ângulo do gráfico de setores",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Em um gráfico de setores que representa 240 armas apreendidas, 90 são revólveres. O ângulo central do setor correspondente aos revólveres mede",
    "alternativas": [
      "37,5°.",
      "67,5°.",
      "90°.",
      "135°.",
      "225°."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "ângulo central",
    "cognitivo": {
      "motivo": "Escolhe uma frequência igual a um ângulo conhecido, 90.",
      "palavraCritica": "ângulo central"
    },
    "comentario": {
      "resolucao": "D. A fração é 90 ÷ 240 = 0,375, e 0,375 × 360° = 135°.\n\nAlternativa por alternativa:\nA) Errada: Usa o percentual, 37,5%, como se fosse a medida em graus.\nB) Errada: Calcula sobre 180°, meia circunferência.\nC) Errada: Repete a quantidade de revólveres como ângulo.\nD) Certa: Aplica a fração à circunferência inteira.\nE) Errada: É o ângulo das demais armas, 360° − 135°.",
      "fundamento": "Ângulo do setor = (frequência da categoria ÷ total) × 360°.",
      "macete": "Cada 1% vale 3,6 graus.",
      "erroComum": "Trocar percentual por grau.",
      "comoBancaPensa": "Escolhe uma frequência igual a um ângulo conhecido, 90."
    }
  },
  {
    "id": "PCPE-71556",
    "disciplina": "Estatística",
    "assunto": "Gráficos, tabelas e frequências",
    "subassunto": "Pontos percentuais e variação relativa",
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
    "enunciado": "Com base na tabela, a taxa de esclarecimento, que é a razão entre os inquéritos com autoria esclarecida e os instaurados, teve, de 2024 para 2025, aumento de",
    "alternativas": [
      "10 pontos percentuais, ou 10%.",
      "25 pontos percentuais, ou 10%.",
      "10 pontos percentuais, ou 50%.",
      "10 pontos percentuais, ou 20%.",
      "10 pontos percentuais, ou 25%."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "aumento de",
    "cognitivo": {
      "motivo": "Combina a diferença certa com variações relativas erradas e, em uma opção, troca as duas medidas.",
      "palavraCritica": "aumento de"
    },
    "comentario": {
      "resolucao": "E. As taxas são 200 ÷ 500 = 40% e 300 ÷ 600 = 50%. A diferença é de 10 pontos percentuais, e 10 ÷ 40 = 25%.\n\nAlternativa por alternativa:\nA) Errada: Trata ponto percentual e percentual como a mesma coisa.\nB) Errada: Troca as duas medidas: a diferença é 10, e a variação relativa é 25%.\nC) Errada: 50% é o aumento do número de esclarecidos, de 200 para 300.\nD) Errada: Divide pela taxa final, 50%, e não pela inicial.\nE) Certa: Usa a taxa inicial, 40%, como base da variação.",
      "fundamento": "Diferença entre taxas se mede em pontos percentuais. Variação relativa = diferença ÷ taxa inicial.",
      "macete": "Subtraiu taxas: pontos. Dividiu pela inicial: por cento.",
      "erroComum": "Dizer que a taxa subiu 10%.",
      "comoBancaPensa": "Combina a diferença certa com variações relativas erradas e, em uma opção, troca as duas medidas."
    },
    "textoApoio": "Tabela (ano; inquéritos instaurados; inquéritos com autoria esclarecida): 2024: 500, 200; 2025: 600, 300."
  },
  {
    "id": "PCPE-71557",
    "disciplina": "Estatística",
    "assunto": "Assimetria e curtose",
    "subassunto": "Mediana a partir do coeficiente de Bowley",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 150,
    "probReaparecer": 0.65,
    "enunciado": "O coeficiente quartílico de assimetria é definido por (Q₁ + Q₃ − 2Q₂) ÷ (Q₃ − Q₁), em que Q₁, Q₂ e Q₃ são os quartis. Em uma distribuição com Q₁ = 20 e Q₃ = 50, esse coeficiente é igual a −0,2. A mediana dessa distribuição é igual a",
    "alternativas": [
      "29.",
      "32.",
      "35.",
      "38.",
      "41."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "coeficiente quartílico",
    "cognitivo": {
      "motivo": "Dá o coeficiente pronto e pede o quartil que falta.",
      "palavraCritica": "coeficiente quartílico"
    },
    "comentario": {
      "resolucao": "D. 70 − 2Q₂ = −0,2 × 30 = −6. Então, 2Q₂ = 76 e Q₂ = 38.\n\nAlternativa por alternativa:\nA) Errada: Erra o sinal e ainda esquece de dividir por 2: 35 − 6.\nB) Errada: Usa coeficiente +0,2: 70 − 2Q₂ = 6.\nC) Errada: É o ponto médio entre os quartis, válido se o coeficiente fosse zero.\nD) Certa: Fica mais perto de Q₃, como pede a assimetria negativa.\nE) Errada: Esquece de dividir por 2: 35 + 6.",
      "fundamento": "A mediana é o segundo quartil, Q₂. Coeficiente negativo: Q₂ mais perto de Q₃; positivo: Q₂ mais perto de Q₁.",
      "macete": "Negativo empurra a mediana para a direita do ponto médio.",
      "erroComum": "Perder o sinal negativo na conta.",
      "comoBancaPensa": "Dá o coeficiente pronto e pede o quartil que falta."
    }
  },
  {
    "id": "PCPE-71558",
    "disciplina": "Estatística",
    "assunto": "Assimetria e curtose",
    "subassunto": "Segundo coeficiente de Pearson",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "Os tempos de deslocamento de uma equipe têm média de 48 minutos, mediana de 50 minutos e desvio padrão de 8 minutos. O segundo coeficiente de assimetria de Pearson, igual a três vezes a diferença entre a média e a mediana, dividido pelo desvio padrão, vale",
    "alternativas": [
      "−0,75.",
      "−0,25.",
      "0.",
      "0,25.",
      "0,75."
    ],
    "gabarito": "A",
    "pegadinha": "troca-numerica",
    "palavraChave": "segundo coeficiente de assimetria de Pearson",
    "cognitivo": {
      "motivo": "Coloca o mesmo número com os dois sinais.",
      "palavraCritica": "segundo coeficiente de assimetria de Pearson"
    },
    "comentario": {
      "resolucao": "A. 3 × (48 − 50) ÷ 8 = −6 ÷ 8 = −0,75: assimetria negativa, à esquerda.\n\nAlternativa por alternativa:\nA) Certa: Média menor que a mediana deixa o coeficiente negativo.\nB) Errada: Falta multiplicar a diferença por 3.\nC) Errada: Só valeria se média e mediana fossem iguais.\nD) Errada: Inverte a subtração e esquece o fator 3.\nE) Errada: Subtrai a média da mediana e troca o sinal.",
      "fundamento": "Segundo coeficiente de Pearson: A = 3 · (média − mediana) ÷ desvio padrão. O sinal acompanha média − mediana.",
      "macete": "A média vem primeiro na conta e puxa o sinal.",
      "erroComum": "Inverter a ordem da subtração.",
      "comoBancaPensa": "Coloca o mesmo número com os dois sinais."
    }
  },
  {
    "id": "PCPE-71559",
    "disciplina": "Estatística",
    "assunto": "Assimetria e curtose",
    "subassunto": "Ordem de média, mediana e moda",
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
    "enunciado": "Em uma vara criminal, a maior parte dos processos termina em poucos meses, mas alguns poucos levam anos. A distribuição tem uma só moda. O que se espera, em regra, para as medidas do tempo de duração é que",
    "alternativas": [
      "moda < mediana < média.",
      "média < mediana < moda.",
      "mediana < moda < média.",
      "moda < média < mediana.",
      "moda = mediana = média."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "poucos levam anos",
    "cognitivo": {
      "motivo": "Descreve a cauda com um caso concreto, sem usar o termo técnico.",
      "palavraCritica": "poucos levam anos"
    },
    "comentario": {
      "resolucao": "A. Os poucos processos muito longos formam cauda à direita e puxam a média para cima.\n\nAlternativa por alternativa:\nA) Certa: É a ordem típica da assimetria positiva, com cauda à direita.\nB) Errada: É a ordem típica da assimetria negativa, com cauda à esquerda.\nC) Errada: A mediana costuma ficar entre a moda e a média, e não abaixo da moda.\nD) Errada: Os valores extremos afetam mais a média do que a mediana.\nE) Errada: Vale para distribuição simétrica com uma só moda.",
      "fundamento": "Assimetria positiva, com cauda à direita: em regra, moda < mediana < média. Assimetria negativa: em regra, média < mediana < moda.",
      "macete": "A média corre atrás da cauda.",
      "erroComum": "Associar “maioria nos valores baixos” a assimetria à esquerda.",
      "comoBancaPensa": "Descreve a cauda com um caso concreto, sem usar o termo técnico."
    }
  },
  {
    "id": "PCPE-71560",
    "disciplina": "Estatística",
    "assunto": "Assimetria e curtose",
    "subassunto": "Coeficiente percentílico de curtose",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 150,
    "probReaparecer": 0.55,
    "enunciado": "O coeficiente percentílico de curtose é dado por K = (Q₃ − Q₁) ÷ [2 × (D₉ − D₁)], e a curva normal tem K = 0,263. Uma distribuição tem primeiro quartil 20, terceiro quartil 32, primeiro decil 10 e nono decil 40. Nesse caso, o valor de K e a classificação da curva são, respectivamente,",
    "alternativas": [
      "0,40, platicúrtica.",
      "0,40, leptocúrtica.",
      "0,20, mesocúrtica.",
      "0,20, platicúrtica.",
      "0,20, leptocúrtica."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "0,263",
    "cognitivo": {
      "motivo": "Combina o erro de conta com a classificação invertida.",
      "palavraCritica": "0,263"
    },
    "comentario": {
      "resolucao": "E. K = (32 − 20) ÷ [2 × (40 − 10)] = 12 ÷ 60 = 0,20. Abaixo de 0,263, a curva é leptocúrtica.\n\nAlternativa por alternativa:\nA) Errada: Esquece o 2 do denominador, e por isso K passa de 0,263.\nB) Errada: Esquece o 2 do denominador e ainda inverte a classificação.\nC) Errada: Mesocúrtica exigiria K igual a 0,263.\nD) Errada: A conta está certa, mas K acima de 0,263 é que indica platicúrtica.\nE) Certa: Valor e classificação corretos.",
      "fundamento": "K < 0,263: leptocúrtica. K = 0,263: mesocúrtica. K > 0,263: platicúrtica.",
      "macete": "No percentílico é ao contrário do momento: K menor, curva mais afilada.",
      "erroComum": "Achar que K baixo indica curva achatada.",
      "comoBancaPensa": "Combina o erro de conta com a classificação invertida."
    }
  },
  {
    "id": "PCPE-71561",
    "disciplina": "Estatística",
    "assunto": "Assimetria e curtose",
    "subassunto": "Assimetria e curtose após transformação linear",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.55,
    "enunciado": "Uma variável X tem coeficiente de assimetria igual a 0,8 e coeficiente de curtose igual a 4, ambos calculados pelos momentos centrados padronizados pelo desvio padrão. Se Y = 10 − 2X, então os coeficientes de assimetria e de curtose de Y são, respectivamente, iguais a",
    "alternativas": [
      "0,8 e 4.",
      "−0,8 e 4.",
      "−0,8 e −4.",
      "−1,6 e 8.",
      "8,4 e 2."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "Y = 10 − 2X",
    "cognitivo": {
      "motivo": "Usa uma transformação simples para testar o que cada medida enxerga.",
      "palavraCritica": "Y = 10 − 2X"
    },
    "comentario": {
      "resolucao": "B. Somar ou mudar a escala não altera a forma. O fator negativo inverte o lado da cauda e, com ele, só o sinal da assimetria.\n\nAlternativa por alternativa:\nA) Errada: Valeria se o fator que multiplica X fosse positivo.\nB) Certa: A assimetria troca de sinal, e a curtose não muda.\nC) Errada: A curtose usa a quarta potência, e o sinal desaparece.\nD) Errada: Multiplica a assimetria por −2 e a curtose por 2, mas os coeficientes não dependem da escala.\nE) Errada: Aplica a fórmula de Y aos próprios coeficientes.",
      "fundamento": "Assimetria = m₃ ÷ s³ e curtose = m₄ ÷ s⁴. Em Y = a + bX, a curtose se mantém, e a assimetria só troca de sinal se b < 0.",
      "macete": "Sinal negativo é espelho: vira a cauda e mantém o achatamento.",
      "erroComum": "Transformar os coeficientes como se fossem médias.",
      "comoBancaPensa": "Usa uma transformação simples para testar o que cada medida enxerga."
    }
  },
  {
    "id": "PCPE-71562",
    "disciplina": "Estatística",
    "assunto": "Tipos de variáveis",
    "subassunto": "Código numérico",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 60,
    "probReaparecer": 0.65,
    "enunciado": "Em um banco de dados de ocorrências, cada delegacia é identificada por um código numérico de 1 a 217, atribuído sem nenhum critério de ordem. A variável “código da delegacia” é",
    "alternativas": [
      "qualitativa nominal.",
      "qualitativa ordinal.",
      "quantitativa discreta.",
      "quantitativa contínua.",
      "quantitativa ordinal."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "código",
    "cognitivo": {
      "motivo": "Usa números inteiros para sugerir variável discreta.",
      "palavraCritica": "código"
    },
    "comentario": {
      "resolucao": "A. O número só dá nome à delegacia. Não mede nem conta nada, e não há ordem entre os códigos.\n\nAlternativa por alternativa:\nA) Certa: O código funciona como rótulo.\nB) Errada: Não há ordem: a delegacia 10 não está acima da 5.\nC) Errada: Discreta resulta de contagem, e o código não conta nada.\nD) Errada: Contínua resulta de medição, e o código não mede nada.\nE) Errada: Essa classe não existe na divisão usual: ordinal é tipo de qualitativa.",
      "fundamento": "Variável qualitativa nominal: categorias sem ordem, ainda que representadas por números.",
      "macete": "Faz sentido calcular a média? Se não faz, o número é só rótulo.",
      "erroComum": "Classificar como quantitativa tudo o que aparece em algarismos.",
      "comoBancaPensa": "Usa números inteiros para sugerir variável discreta."
    }
  },
  {
    "id": "PCPE-71563",
    "disciplina": "Estatística",
    "assunto": "Tipos de variáveis",
    "subassunto": "Classificação de três variáveis",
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
    "enunciado": "Em uma pesquisa sobre confrontos armados, foram registradas a gravidade da lesão (leve, grave ou gravíssima), a quantidade de disparos e a distância do disparo, em metros. Essas variáveis são, respectivamente,",
    "alternativas": [
      "qualitativa nominal, quantitativa discreta e quantitativa contínua.",
      "qualitativa ordinal, quantitativa contínua e quantitativa discreta.",
      "quantitativa discreta, quantitativa discreta e quantitativa contínua.",
      "qualitativa ordinal, quantitativa discreta e quantitativa discreta.",
      "qualitativa ordinal, quantitativa discreta e quantitativa contínua."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "respectivamente",
    "cognitivo": {
      "motivo": "Erra uma variável ou troca duas de lugar e mantém o resto certo.",
      "palavraCritica": "respectivamente"
    },
    "comentario": {
      "resolucao": "E. A gravidade tem categorias em ordem, os disparos são contados e a distância é medida.\n\nAlternativa por alternativa:\nA) Errada: As categorias de gravidade têm ordem, e por isso a variável não é nominal.\nB) Errada: Troca as duas últimas: disparo se conta, distância se mede.\nC) Errada: A gravidade é descrita por categorias, e não por números.\nD) Errada: A distância admite valores fracionados, como 2,35 metros.\nE) Certa: Classifica corretamente as três.",
      "fundamento": "Qualitativa ordinal: categorias com ordem. Quantitativa discreta: contagem. Quantitativa contínua: medição.",
      "macete": "Contou, discreta. Mediu, contínua. Ordenou categorias, ordinal.",
      "erroComum": "Tratar a gravidade como nominal.",
      "comoBancaPensa": "Erra uma variável ou troca duas de lugar e mantém o resto certo."
    }
  },
  {
    "id": "PCPE-71564",
    "disciplina": "Estatística",
    "assunto": "Tipos de variáveis",
    "subassunto": "Medida de posição para variável nominal",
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
    "enunciado": "Um relatório registra, para cada crime, o tipo de arma empregada (de fogo, branca, imprópria ou nenhuma). Para resumir essa variável, a medida de posição aplicável é a",
    "alternativas": [
      "média.",
      "mediana.",
      "moda.",
      "média ponderada.",
      "separatriz do terceiro quartil."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "medida de posição",
    "cognitivo": {
      "motivo": "Liga a classificação da variável à medida que ela admite.",
      "palavraCritica": "medida de posição"
    },
    "comentario": {
      "resolucao": "C. Tipo de arma é variável qualitativa nominal. Só é possível indicar a categoria mais frequente.\n\nAlternativa por alternativa:\nA) Errada: Exige valores numéricos que possam ser somados.\nB) Errada: Exige, no mínimo, categorias que possam ser ordenadas.\nC) Certa: Basta contar as frequências das categorias.\nD) Errada: É uma média com pesos e, por isso, também exige valores numéricos.\nE) Errada: Como a mediana, exige dados que possam ser ordenados.",
      "fundamento": "Nominal: moda. Ordinal: moda e mediana. Quantitativa: moda, mediana e média.",
      "macete": "Sem ordem e sem número, sobra a moda.",
      "erroComum": "Aplicar a mediana a categorias sem ordem.",
      "comoBancaPensa": "Liga a classificação da variável à medida que ela admite."
    }
  },
  {
    "id": "PCPE-71565",
    "disciplina": "Estatística",
    "assunto": "Tipos de variáveis",
    "subassunto": "Variáveis quantitativas discretas",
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
    "enunciado": "Assinale a opção em que ambas as variáveis são quantitativas discretas.",
    "alternativas": [
      "massa da droga apreendida e número de presos",
      "número de vítimas e quantidade de armas apreendidas",
      "número do inquérito e quantidade de testemunhas",
      "altura do suspeito e tempo de fuga",
      "grau de instrução e número de filhos"
    ],
    "gabarito": "B",
    "pegadinha": "verdade-mais-falso",
    "palavraChave": "ambas",
    "cognitivo": {
      "motivo": "Em três opções, junta uma variável discreta verdadeira a outra de tipo diferente.",
      "palavraCritica": "ambas"
    },
    "comentario": {
      "resolucao": "B. As duas resultam de contagem e só admitem valores inteiros.\n\nAlternativa por alternativa:\nA) Errada: A massa é medida e, por isso, contínua.\nB) Certa: Vítimas e armas são contadas.\nC) Errada: O número do inquérito é um código de identificação: qualitativa nominal.\nD) Errada: Altura e tempo são medidos: as duas são contínuas.\nE) Errada: O grau de instrução é qualitativa ordinal.",
      "fundamento": "Variável quantitativa discreta: valores que resultam de contagem, em geral inteiros. Contínua: valores de medição em um intervalo.",
      "macete": "Teste as duas: basta uma falhar para a opção cair.",
      "erroComum": "Aceitar “número do inquérito” por causa da palavra número.",
      "comoBancaPensa": "Em três opções, junta uma variável discreta verdadeira a outra de tipo diferente."
    }
  },
  {
    "id": "PCPE-71566",
    "disciplina": "Estatística",
    "assunto": "Tipos de variáveis",
    "subassunto": "Contagem de variáveis quantitativas",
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
    "enunciado": "A ficha funcional de um servidor contém as seguintes variáveis: matrícula, lotação, classe na carreira (primeira, segunda ou terceira), número de filhos, tempo de serviço, remuneração e telefone. A quantidade de variáveis quantitativas dessa ficha é igual a",
    "alternativas": [
      "sete.",
      "seis.",
      "cinco.",
      "quatro.",
      "três."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "quantitativas",
    "cognitivo": {
      "motivo": "Esconde códigos numéricos entre variáveis de contagem e de medida.",
      "palavraCritica": "quantitativas"
    },
    "comentario": {
      "resolucao": "E. São quantitativas o número de filhos, o tempo de serviço e a remuneração.\n\nAlternativa por alternativa:\nA) Errada: Inclui até a lotação, que apenas nomeia o setor.\nB) Errada: Exclui a lotação, mas inclui matrícula, classe e telefone.\nC) Errada: Inclui matrícula e telefone, que são códigos de identificação.\nD) Errada: Inclui uma variável qualitativa, como a classe, que é ordinal.\nE) Certa: As outras quatro são qualitativas: matrícula, lotação, classe e telefone.",
      "fundamento": "Quantitativas expressam contagem ou medida. Matrícula e telefone são qualitativas nominais; classe na carreira é qualitativa ordinal.",
      "macete": "Some duas matrículas: se o resultado não quer dizer nada, a variável não é quantitativa.",
      "erroComum": "Contar matrícula e telefone como números.",
      "comoBancaPensa": "Esconde códigos numéricos entre variáveis de contagem e de medida."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE484);
