/* QuestLab v2 · PC-PE · Lote 474 · Matemática
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE474 = [
  {
    "id": "PCPE-62673",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Potenciação e radiciação",
    "subassunto": "Racionalização de radicais",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2017,
    "origem": "CEBRASPE 2017, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "O número   é",
    "alternativas": [
      "superior a 1.000 e inferior a 1.500.",
      "superior a 1.500 e inferior a 2.000.",
      "superior a 2.000.",
      "inferior a 500.",
      "superior a 500 e inferior a 1.000."
    ],
    "gabarito": "A",
    "pegadinha": "troca-numerica",
    "palavraChave": "O número",
    "cognitivo": {
      "motivo": "O intervalo nas alternativas permite conferir com aproximação.",
      "palavraCritica": "O número"
    },
    "comentario": {
      "resolucao": "A. Racionalizando, 100(3√2 + 1)/(√2 – 1) = 100(7 + 4√2), aproximadamente 1.266.\n\nAlternativa por alternativa:\nA) Certa: Correta: o valor é cerca de 1.266. É a resposta.\nB) Errada: Errada: não chega a 1.500. Por isso, não serve.\nC) Errada: Errada: fica muito abaixo de 2.000.\nD) Errada: Errada: é maior que 500. Por isso, não serve.\nE) Errada: Errada: supera 1.000. Por isso, não serve.",
      "fundamento": "Matemática — radiciação e racionalização\n\nPrimeiro simplifica-se √18 = √(9·2) = 3√2. Para eliminar o radical do denominador, multiplicam-se numerador e denominador pelo conjugado √2 + 1. O denominador vira (√2)² – 1 = 1. No numerador, (3√2 + 1)(√2 + 1) = 6 + 3√2 + √2 + 1 = 7 + 4√2. Assim, o número é 100(7 + 4√2). Usando √2 ≈ 1,414, temos 100 × 12,657 ≈ 1.265,7, entre 1.000 e 1.500. Aproximar os radicais logo no começo acumula erro, enquanto a racionalização deixa a conta exata até o último passo.",
      "macete": "Conjugado: troca o sinal para sumir com a raiz.",
      "erroComum": "Errar √18 como 9 ou esquecer de distribuir o produto.",
      "comoBancaPensa": "O intervalo nas alternativas permite conferir com aproximação."
    },
    "textoApoio": "Expressão: 100 × (√18 + 1) / (√2 – 1)."
  },
  {
    "id": "PCPE-7316",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Porcentagem",
    "subassunto": "Porcentagem em tabela",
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
    "enunciado": "1.100 policiais militares foram destacados para atuar nos três distritos de Florianópolis, conforme a distribuição constante da tabela precedente.  Com base nessas informações e considerando que N seja igual ao número de policiais femininos que não foram destacados para atuar em Campeche somado ao número de policiais que foram destacados para atuar em Campeche, tem-se que N corresponde a",
    "alternativas": [
      "menos de 33% desse efetivo de policiais militares.",
      "mais de 34%, no entanto, menos de 38% desse efetivo de policiais militares.",
      "mais de 39%, no entanto, menos de 44% desse efetivo de policiais militares.",
      "mais de 45%, no entanto, menos de 52% desse efetivo de policiais militares.",
      "mais de 53% desse efetivo de policiais militares."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "destacados para atuar nos três distritos",
    "cognitivo": {
      "motivo": "A banca testa a leitura cuidadosa da condição composta.",
      "palavraCritica": "destacados para atuar nos três distritos"
    },
    "comentario": {
      "resolucao": "D. N = 220 mulheres fora de Campeche + 330 policiais de Campeche = 550, metade dos 1.100.\n\nAlternativa por alternativa:\nA) Errada: Errada: 550 é 50%, e não menos de 33%.\nB) Errada: Errada: 50% fica acima de 38%. Por isso, não serve.\nC) Errada: Errada: 50% também supera 44%. Por isso, não serve.\nD) Certa: Correta: 50% está entre 45% e 52%. É a resposta.\nE) Errada: Errada: 50% é menor que 53%. Por isso, não serve.",
      "fundamento": "Matemática — porcentagem e leitura de tabela\n\nAs mulheres que não foram para Campeche são as do Centro e do Ribeirão da Ilha: 140 + 80 = 220. O total enviado a Campeche é 240 homens mais 90 mulheres, 330 policiais. Logo, N = 220 + 330 = 550. Confere-se o total geral pela tabela: 350 + 140 + 240 + 90 + 200 + 80 = 1.100. A razão N/1.100 é 550/1.100 = 0,5, ou seja, 50% do efetivo. O enunciado combina dois grupos disjuntos: os homens do Centro e do Ribeirão da Ilha ficam de fora, e nenhuma policial é contada duas vezes.",
      "macete": "Quebre a frase em dois grupos antes de somar.",
      "erroComum": "Contar as mulheres de Campeche duas vezes.",
      "comoBancaPensa": "A banca testa a leitura cuidadosa da condição composta."
    },
    "textoApoio": "Tabela (local de atuação; efetivo masculino; efetivo feminino): Centro 350 e 140; Campeche 240 e 90; Ribeirão da Ilha 200 e 80."
  },
  {
    "id": "PCPE-64924",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Análise combinatória",
    "subassunto": "Arranjo simples",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2021,
    "origem": "CEBRASPE 2021, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Texto 1A3-I\n\nConsidere que os gráficos CA e CB apresentados representam, respectivamente, as quantidades mensais de clientes de dois mercados concorrentes A e B, desde o instante da sua inauguração simultânea, em t = 0, até os instantes em que esses mercados encerraram suas atividades, respectivamente, nos instantes tA e tB, em que t é dado em meses. Considere, ainda, que CA(t) = 300t – 3t² e que CB(t) = 120t – t².\n\nAinda tendo o texto 1A3-I como referência, suponha que 3 clientes do mercado A possam escolher, para retirar suas compras do mercado, qualquer um dos 5 caixas disponíveis, de forma a serem atendidos simultaneamente. Nessa situação, a quantidade de escolhas possíveis de caixas que esses clientes podem fazer é igual a",
    "alternativas": [
      "6.",
      "10.",
      "15.",
      "60.",
      "120."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "quantidade de escolhas possíveis de caixas",
    "cognitivo": {
      "motivo": "O texto longo traz dados que este item não usa.",
      "palavraCritica": "quantidade de escolhas possíveis de caixas"
    },
    "comentario": {
      "resolucao": "D. São 5 opções para o primeiro, 4 para o segundo e 3 para o terceiro: 60.\n\nAlternativa por alternativa:\nA) Errada: Errada: 6 é apenas 3!, a permutação dos clientes.\nB) Errada: Errada: 10 é a combinação C(5,3), que ignora quem vai a cada caixa.\nC) Errada: Errada: 15 é o produto 5 × 3. Por isso, não serve.\nD) Certa: Correta: 5 × 4 × 3 = 60. É a resposta.\nE) Errada: Errada: 120 é 5!, como se houvesse cinco clientes.",
      "fundamento": "Análise combinatória — arranjo simples\n\nOs três clientes são atendidos simultaneamente, portanto não podem ocupar o mesmo caixa. Importa qual cliente vai a qual caixa: trocar os caixas entre duas pessoas gera outra escolha. Pelo princípio multiplicativo, o primeiro cliente tem 5 caixas, o segundo 4 e o terceiro 3, o que dá A(5,3) = 5!/(5 – 3)! = 60. A combinação C(5,3) = 10 contaria apenas quais três caixas seriam usados, sem distribuí-los entre as pessoas. O gráfico e as funções do texto pertencem a itens anteriores e não interferem nesta contagem.",
      "macete": "Pessoas diferentes em lugares diferentes: a ordem importa.",
      "erroComum": "Usar combinação e responder 10.",
      "comoBancaPensa": "O texto longo traz dados que este item não usa."
    },
    "textoApoio": "Texto 1A3-I: os gráficos CA e CB mostram, num mesmo par de eixos (t em meses, C em clientes), duas parábolas que partem da origem; CA(t) tem o vértice em t1 e termina em tA; CB(t), mais baixa, tem o vértice em t2 e termina em tB; as curvas se cruzam em t3. Considere CA(t) = 300t – 3t² e CB(t) = 120t – t²."
  },
  {
    "id": "PCPE-56442",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Probabilidade",
    "subassunto": "Probabilidade da união",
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
    "enunciado": "Uma pesquisa feita com 1.040 visitantes do tradicional Mercado Cultural de Porto Velho revelou quais foram suas escolhas para o almoço durante o final de semana. A tabela a seguir apresenta o resultado da compilação das 1.040 fichas produzidas pelos pesquisadores.\n\n \n\nNessa situação hipotética, se uma das 1.040 pessoas visitantes for selecionada ao acaso, a probabilidade de ela ser mulher ou de ser alguém que almoçou pirarucu de casaca será",
    "alternativas": [
      "inferior a 0,75 e superior a 0,71.",
      "inferior a 0,70 e superior a 0,65.",
      "inferior a 0,64 e superior a 0,60.",
      "inferior a 0,59 e superior a 0,55.",
      "inferior a 0,54 e superior a 0,51."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "ser mulher ou de ser alguém",
    "cognitivo": {
      "motivo": "A palavra ou pede a união, não a interseção.",
      "palavraCritica": "ser mulher ou de ser alguém"
    },
    "comentario": {
      "resolucao": "B. P = (530 + 390 – 210)/1.040 = 710/1.040, cerca de 0,683.\n\nAlternativa por alternativa:\nA) Errada: Errada: 0,683 não chega a 0,71. Por isso, não serve.\nB) Certa: Correta: 0,683 está entre 0,65 e 0,70.\nC) Errada: Errada: o valor supera 0,64. Por isso, não serve.\nD) Errada: Errada: fica acima de 0,59. Por isso, não serve.\nE) Errada: Errada: fica muito acima de 0,54. Por isso, não serve.",
      "fundamento": "Probabilidade — união de eventos\n\nPara a união, usa-se P(A ou B) = P(A) + P(B) – P(A e B). Há 530 mulheres. O pirarucu de casaca foi pedido por 180 homens e 210 mulheres, 390 pessoas. As 210 mulheres desse prato aparecem nas duas contagens e devem ser descontadas uma vez. Assim, o número favorável é 530 + 390 – 210 = 710, e a probabilidade é 710/1.040 ≈ 0,6827. Um jeito equivalente é somar todas as mulheres (530) aos homens que pediram casaca (180), grupos sem sobreposição. O total de 1.040 confere com 510 homens mais 530 mulheres.",
      "macete": "Ou: soma e tira a interseção.",
      "erroComum": "Somar 530 + 390 e esquecer as 210 repetidas.",
      "comoBancaPensa": "A palavra ou pede a união, não a interseção."
    },
    "textoApoio": "Tabela (comida típica; homens; mulheres): pirarucu Rondon 150 e 120; caldeirada de peixe 100 e 110; mojica de peixe 80 e 90; pirarucu de casaca 180 e 210; total 510 e 530."
  },
  {
    "id": "PCPE-6976",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Funções",
    "subassunto": "Domínio de função com raízes",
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
    "enunciado": "O tempo para que uma unidade do corpo de bombeiros, após ser contatada, chegue a determinado setor da cidade é sempre um valor t (em minutos) que pertence ao domínio da\n\nNessa situação, caso a referida unidade do corpo de bombeiros se desloque para esse setor da cidade, o tempo, em minutos, será um valor entre",
    "alternativas": [
      "0 e 12.",
      "0 e 9.",
      "6 e 12.",
      "6 e 15.",
      "9 e 15."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "pertence ao domínio",
    "cognitivo": {
      "motivo": "A função disfarça um sistema de inequações.",
      "palavraCritica": "pertence ao domínio"
    },
    "comentario": {
      "resolucao": "D. As duas raízes exigem radicandos não negativos: t ≥ 6 e t ≤ 15.\n\nAlternativa por alternativa:\nA) Errada: Errada: abaixo de 6 a primeira raiz não existe.\nB) Errada: Errada: 9 não é limite de nenhuma das condições.\nC) Errada: Errada: o limite superior é 15, e não 12.\nD) Certa: Correta: o domínio é o intervalo de 6 a 15.\nE) Errada: Errada: o limite inferior é 6, e não 9.",
      "fundamento": "Funções — domínio de raiz quadrada\n\nUma raiz quadrada real só existe quando o radicando é maior ou igual a zero. Na primeira parcela, 2t – 12 ≥ 0 leva a t ≥ 6. Na segunda, 9 – 3t/5 ≥ 0 leva a 3t/5 ≤ 9 e, portanto, t ≤ 15. Como F(t) soma as duas raízes, é preciso satisfazer as duas condições ao mesmo tempo, o que é a interseção dos intervalos: 6 ≤ t ≤ 15. O tempo de chegada, em minutos, fica entre 6 e 15. Nos extremos uma das raízes vale zero, o que é permitido e não exclui o ponto.",
      "macete": "Cada raiz impõe uma condição; junte todas.",
      "erroComum": "Resolver apenas uma desigualdade ou inverter o sinal.",
      "comoBancaPensa": "A função disfarça um sistema de inequações."
    },
    "textoApoio": "Função F(t) = √(2t – 12) + √(9 – 3t/5)."
  },
  {
    "id": "PCPE-7272",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Funções",
    "subassunto": "Leitura de gráfico de função",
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
    "enunciado": "A figura precedente representa o gráfico de uma função f(x) no plano cartesiano xy. Considerando que f(x) seja sempre positiva para valores de x no intervalo (−ꝏ, −15] U [45, ꝏ), assinale a opção correta.",
    "alternativas": [
      "O gráfico da função f(x) está contido no primeiro quadrante do plano cartesiano.",
      "A função f(x) é uma função polinomial de grau no máximo 2.",
      "O conjunto Z = { x ∊ ℝ |  f(x) =0 } tem mais de seis elementos.",
      "O domínio da função f(x) está incluído no intervalo [−15, 45].",
      "A imagem da função f(x) está incluída no intervalo (−30.000, ꝏ)."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "representa o gráfico de uma função",
    "cognitivo": {
      "motivo": "Cada alternativa testa um conceito diferente de função.",
      "palavraCritica": "representa o gráfico de uma função"
    },
    "comentario": {
      "resolucao": "E. O menor valor desenhado fica perto de –29.000, acima de –30.000, e nos extremos a função é positiva.\n\nAlternativa por alternativa:\nA) Errada: Errada: o gráfico passa por outros quadrantes, pois há x e y negativos.\nB) Errada: Errada: quatro raízes exigem grau ao menos 4, se for polinomial.\nC) Errada: Errada: o gráfico corta o eixo x quatro vezes, não mais de seis.\nD) Errada: Errada: o domínio inclui valores além de –15 e de 45.\nE) Certa: Correta: a imagem fica acima de –30.000.",
      "fundamento": "Funções — imagem, domínio e zeros pelo gráfico\n\nO gráfico tem forma de W: desce de valores altos à esquerda, atinge um mínimo perto de x = –4 com y em torno de –29.000, sobe a um máximo local próximo de 16.000, desce a um segundo mínimo, cerca de –18.000, e volta a subir. Os zeros são quatro, um entre –15 e 0, outro entre 0 e 15, outro pouco antes de 30 e o último pouco antes de 45. Como f é positiva para x ≤ –15 e x ≥ 45, o menor valor está no intervalo central e é o primeiro mínimo. Portanto toda a imagem está no intervalo (–30.000, ∞).",
      "macete": "Imagem lê no eixo y; domínio, no eixo x.",
      "erroComum": "Confundir o número de raízes com o grau ou o domínio com o trecho desenhado.",
      "comoBancaPensa": "Cada alternativa testa um conceito diferente de função."
    },
    "textoApoio": "Gráfico de f(x), com eixo x marcado em –15, 15, 30 e 45 e eixo y de –30000 a 60000: a curva, em forma de W, desce da esquerda, cruza o eixo x em quatro pontos, tem mínimo próximo de –29000 (x pouco negativo), máximo local perto de 16000 (x um pouco acima de 15), novo mínimo perto de –18000 (x em torno de 37) e sobe novamente."
  },
  {
    "id": "PCPE-7267",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Progressão aritmética",
    "subassunto": "Soma de progressão aritmética",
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
    "enunciado": "A figura precedente apresenta o número de ocorrências de resgate atendidas pelo Corpo de Bombeiros nos primeiros cinco meses de 2022.\n\nConsiderando-se uma sequência de valores em progressão aritmética, em que o primeiro valor e o terceiro valor sejam correspondentes ao número de ocorrências de resgate atendidas, respectivamente, nos meses de janeiro e maio de 2022, conforme os dados da figura 1A3-I, é correto afirmar que a soma dos primeiros dez valores dessa sequência é",
    "alternativas": [
      "inferior a 8.637.",
      "superior a 8.638 e inferior a 8.644.",
      "superior a 8.645 e inferior a 8.651.",
      "superior a 8.659.",
      "superior a 8.652 e inferior a 8.658."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "progressão aritmética",
    "cognitivo": {
      "motivo": "A banca redefine a posição dos meses.",
      "palavraCritica": "progressão aritmética"
    },
    "comentario": {
      "resolucao": "B. a1 = 855 e a3 = 859 dão razão 2; a soma dos dez termos é 8.640.\n\nAlternativa por alternativa:\nA) Errada: Errada: 8.640 é maior que 8.637. Por isso, não serve.\nB) Certa: Correta: 8.640 está entre 8.638 e 8.644.\nC) Errada: Errada: a soma não passa de 8.645. Por isso, não serve.\nD) Errada: Errada: 8.640 fica abaixo de 8.659.\nE) Errada: Errada: 8.640 é menor que 8.652. Por isso, não serve.",
      "fundamento": "Progressão aritmética — soma dos termos\n\nNa figura, janeiro registra 855 ocorrências e maio, 859. Esses são o primeiro e o terceiro termos da progressão: a3 = a1 + 2r, logo 859 = 855 + 2r e r = 2. O décimo termo é a10 = a1 + 9r = 855 + 18 = 873. A soma dos dez primeiros é S10 = (a1 + a10)·10/2 = (855 + 873)·5 = 8.640. Atenção: maio não é o terceiro mês, mas o enunciado o coloca como o terceiro termo da sequência inventada, e não como o quinto. Ignorar essa redefinição levaria a razão 1 e a uma soma diferente.",
      "macete": "O terceiro termo está dois passos à frente do primeiro.",
      "erroComum": "Tratar maio como quinto termo e obter razão 1.",
      "comoBancaPensa": "A banca redefine a posição dos meses."
    },
    "textoApoio": "Gráfico de barras \"Número de Ocorrências de Resgate Atendidas\": Jan 855; Fev 857; Mar 852; Abr 856; Mai 859."
  },
  {
    "id": "PCPE-38914",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Geometria plana",
    "subassunto": "Perímetro de triângulo retângulo",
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
    "enunciado": "Diagrama 12A2\n\nO diagrama esquemático a seguir é composto por três figuras identificadas por A, B e C, que representam o Pórtico de Joinville, também conhecido como Pórtico da XV.\n\nO perímetro da figura identificada por B no diagrama 12A2 é:",
    "alternativas": [
      "inferior a 7,8 m.",
      "superior a 7,8 m e inferior a 8,6 m.",
      "superior a 8,6 m e inferior a 9,4 m.",
      "superior a 9,4 m e inferior a 10,2 m.",
      "superior a 10,2 m."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "perímetro da figura identificada",
    "cognitivo": {
      "motivo": "Testa a leitura das cotas e Pitágoras.",
      "palavraCritica": "perímetro da figura identificada"
    },
    "comentario": {
      "resolucao": "D. A figura B é um triângulo retângulo de catetos 4 m e 1,5 m; o perímetro é cerca de 9,77 m.\n\nAlternativa por alternativa:\nA) Errada: Errada: 9,77 m é muito maior que 7,8 m.\nB) Errada: Errada: passa de 8,6 m. Por isso, não serve.\nC) Errada: Errada: passa de 9,4 m. Por isso, não serve.\nD) Certa: Correta: 9,77 m está entre 9,4 e 10,2 m.\nE) Errada: Errada: não chega a 10,2 m. Por isso, não serve.",
      "fundamento": "Geometria plana — teorema de Pitágoras e perímetro\n\nNo desenho, cada triângulo B se apoia em uma base horizontal que vai da extremidade externa do pilar C até o início do triângulo A: 2 m + 2 m = 4 m. A altura é 1,5 m, a diferença de nível entre o topo de C e a base de A. A hipotenusa vale √(4² + 1,5²) = √18,25 ≈ 4,27 m. O perímetro é 4 + 1,5 + 4,27 ≈ 9,77 m, portanto entre 9,4 m e 10,2 m. Somar apenas os catetos daria 5,5 m, e usar base 2 m esqueceria metade da largura indicada na cota.",
      "macete": "Perímetro é contorno: não esqueça a hipotenusa.",
      "erroComum": "Usar 2 m como base e errar o comprimento da figura.",
      "comoBancaPensa": "Testa a leitura das cotas e Pitágoras."
    },
    "textoApoio": "Diagrama 12A2, \"Pórtico de Joinville\": no alto, o triângulo A sobre base de 6 m + 6 m, com altura de 6 m; de cada lado, um triângulo B escuro, de altura 1,5 m, que se estende por 2 m + 2 m até a borda externa; sob a borda externa, o retângulo C, de 2 m de largura e 3 m de altura."
  },
  {
    "id": "PCPE-30098",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Geometria plana",
    "subassunto": "Área por decomposição",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2018,
    "origem": "CEBRASPE 2018, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "O valor da área do triângulo ABC apresentado anteriormente é igual a",
    "alternativas": [
      "6 cm2",
      "7 cm2",
      "8 cm2",
      "12 cm2",
      "16 cm2"
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "área do triângulo ABC",
    "cognitivo": {
      "motivo": "Testa decomposição de figuras.",
      "palavraCritica": "área do triângulo ABC"
    },
    "comentario": {
      "resolucao": "C. Do retângulo de 4 por 6 subtraem-se os três triângulos externos, restando 8 cm².\n\nAlternativa por alternativa:\nA) Errada: Errada: 6 cm² seria apenas o triângulo da direita.\nB) Errada: Errada: 7 cm² não resulta da decomposição.\nC) Certa: Correta: 24 – (8 + 6 + 2) = 8 cm². É a resposta.\nD) Errada: Errada: 12 cm² é a metade do retângulo.\nE) Errada: Errada: 16 cm² é a soma das áreas externas.",
      "fundamento": "Geometria plana — área de triângulo inscrito em retângulo\n\nCompletando o retângulo pontilhado, ele tem 4 cm de largura e 6 cm de altura, área 24 cm². O ponto C fica no canto inferior direito, A no lado esquerdo a 4 cm da base e B no lado superior a 2 cm do canto direito, ou seja, a 2 cm do canto esquerdo. Fora do triângulo ABC há três triângulos retângulos: sob A, catetos 4 e 4, área 8; à direita, catetos 2 e 6, área 6; e no canto superior esquerdo, catetos 2 e 2, área 2. A área pedida é 24 – 16 = 8 cm². Não há fórmula direta porque nenhum lado de ABC é horizontal.",
      "macete": "Triângulo torto: retângulo menos as sobras.",
      "erroComum": "Calcular apenas uma das sobras ou somar em vez de subtrair.",
      "comoBancaPensa": "Testa decomposição de figuras."
    },
    "textoApoio": "Figura: triângulo ABC dentro de um retângulo pontilhado; B fica no topo, a 2 cm do canto superior direito; C, no canto inferior direito; A, no lado esquerdo, a 4 cm do canto inferior; cotas: 6 cm no lado direito, 4 cm na base e 4 cm de A até a base."
  },
  {
    "id": "PCPE-7269",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Geometria plana",
    "subassunto": "Área de figura composta",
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
    "enunciado": "A figura anterior apresenta diferentes partes do projeto de um quartel, em que A corresponde à vista superior do telhado, B corresponde à perspectiva frontal do telhado, e C corresponde à fachada do prédio.\n\nCom relação ao projeto apresentado na figura, considerando-se a fachada representada em C como uma figura plana, é correto afirmar que a área da fachada do quartel é",
    "alternativas": [
      "inferior a 20 m2.",
      "superior a 20,1 m2 e inferior a 20,5 m2.",
      "superior a 21,6 m2.",
      "superior a 20,6 m2 e inferior a 21 m2.",
      "superior a 21,1 m2 e inferior a 21,5 m2"
    ],
    "gabarito": "A",
    "pegadinha": "troca-numerica",
    "palavraChave": "área da fachada do quartel",
    "cognitivo": {
      "motivo": "O item exige ler as cotas e decompor.",
      "palavraCritica": "área da fachada do quartel"
    },
    "comentario": {
      "resolucao": "A. A área é 11 × 6,4 menos o vão retangular de 10 × 5 e o semicírculo de raio 1, cerca de 18,83 m².\n\nAlternativa por alternativa:\nA) Certa: Correta: 18,83 m² é inferior a 20 m².\nB) Errada: Errada: fica abaixo de 20,1 m². Por isso, não serve.\nC) Errada: Errada: não passa de 21,6 m². Por isso, não serve.\nD) Errada: Errada: fica longe de 20,6 m². Por isso, não serve.\nE) Errada: Errada: é menor que 21,1 m². Por isso, não serve.",
      "fundamento": "Geometria plana — área por subtração\n\nA fachada é um retângulo de largura 0,5 + 4 + 1 + 1 + 4 + 0,5 = 11 m e altura 5 + 1 + 0,4 = 6,4 m, com 70,4 m². Dele se retiram as partes vazias. Sob a viga há um retângulo entre os pilares, com 11 – 2 × 0,5 = 10 m de largura e 5 m de altura, 50 m². Acima dele, no centro, há um semicírculo de diâmetro 2 m (1 + 1) e altura 1 m, de área π·1²/2 ≈ 1,57 m². Logo, a fachada mede 70,4 – 50 – 1,57 ≈ 18,83 m². Trocar o raio por 2 ou esquecer o arco mudaria o resultado.",
      "macete": "Retângulo cheio menos os vazios.",
      "erroComum": "Esquecer o semicírculo ou usar 2 m como raio.",
      "comoBancaPensa": "O item exige ler as cotas e decompor."
    },
    "textoApoio": "Figura 1A3-II, \"Projeto de quartel de corpo de bombeiros\": A, vista superior do telhado, com profundidade de 12 m; B, vista frontal do telhado, uma faixa de 40 cm de altura encimada por um triângulo de 80 cm; C, fachada de altura 5 m + 1 m + 40 cm, com largura de 50 cm + 4 m + 1 m + 1 m + 4 m + 50 cm, uma abertura retangular de 5 m de altura entre os dois pilares de 50 cm e, sobre ela, um arco semicircular de raio 1 m no centro."
  },
  {
    "id": "PCPE-6973",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Geometria plana",
    "subassunto": "Teorema de Pitágoras",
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
    "enunciado": "Para alcançar o ponto B, localizado em uma parede, a 12 metros do solo, uma escada com 15 metros de comprimento foi apoiada no ponto A e no ponto B, conforme a figura a seguir.\n\nCom base nessas informações, para se alcançar o ponto C, localizado na parede 28 metros acima do ponto B, o tamanho da escada, que deve ser apoiada no ponto A e no ponto C, em metros, deverá ser igual a",
    "alternativas": [
      "24.",
      "27.",
      "37.",
      "41.",
      "43."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "escada com 15 metros de comprimento",
    "cognitivo": {
      "motivo": "Dois triângulos com um cateto comum.",
      "palavraCritica": "escada com 15 metros de comprimento"
    },
    "comentario": {
      "resolucao": "D. A base mede 9 m; para alcançar 40 m, a escada precisa de 41 m.\n\nAlternativa por alternativa:\nA) Errada: Errada: 24 não é a hipotenusa do triângulo ampliado.\nB) Errada: Errada: 27 é menor que a própria altura de 40 m.\nC) Errada: Errada: 37 não satisfaz o teorema. Por isso, não serve.\nD) Certa: Correta: √(40² + 9²) = 41. É a resposta.\nE) Errada: Errada: 43 é a soma de 15 com 28. Por isso, não serve.",
      "fundamento": "Geometria plana — teorema de Pitágoras\n\nPrimeiro acha-se a distância horizontal entre A e a parede, com a escada de 15 m e a altura de 12 m: x² = 15² – 12² = 81, logo x = 9 m. O ponto C está 28 m acima de B, a 12 + 28 = 40 m do solo. A nova escada é a hipotenusa do triângulo de catetos 40 e 9: L² = 1.600 + 81 = 1.681 e L = 41 m. Somar 15 + 28 = 43 não funciona porque as duas escadas partem do mesmo ponto A, mas têm direções diferentes. O par 9, 40, 41 é um terno pitagórico que vale memorizar.",
      "macete": "Ache a base primeiro e reaproveite no novo triângulo.",
      "erroComum": "Somar comprimentos de escadas de inclinações diferentes.",
      "comoBancaPensa": "Dois triângulos com um cateto comum."
    },
    "textoApoio": "Figura: parede vertical e solo com ângulo reto; ponto A no solo; B na parede, a 12 m do solo; C na parede, 28 m acima de B; escada de 15 m de A até B e nova escada de A até C."
  },
  {
    "id": "PCPE-7270",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Geometria espacial",
    "subassunto": "Volume de prisma",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2024,
    "origem": "CEBRASPE 2024, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 150,
    "probReaparecer": 0.55,
    "enunciado": "A figura anterior apresenta diferentes partes do projeto de um quartel, em que A corresponde à vista superior do telhado, B corresponde à perspectiva frontal do telhado, e C corresponde à fachada do prédio.\n\nConsiderando-se que o telhado do quartel apresentado na figura 1A3-II seja um sólido, é correto afirmar, de acordo com as medidas apresentadas em A e B, que o volume desse sólido é",
    "alternativas": [
      "inferior a 103,3 m3.",
      "superior a 103,4 m3 e inferior a 103,9 m3.",
      "superior a 104 m3 e inferior a 104,4 m3.",
      "superior a 105 m3.",
      "superior a 104,5 m3 e inferior a 104,9 m3."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "volume desse sólido",
    "cognitivo": {
      "motivo": "Os intervalos apertados exigem conta exata.",
      "palavraCritica": "volume desse sólido"
    },
    "comentario": {
      "resolucao": "D. A seção frontal tem 8,8 m²; multiplicada pela profundidade de 12 m, dá 105,6 m³.\n\nAlternativa por alternativa:\nA) Errada: Errada: 105,6 é maior que 103,3. Por isso, não serve.\nB) Errada: Errada: não fica entre 103,4 e 103,9.\nC) Errada: Errada: supera 104,4. Por isso, não serve.\nD) Certa: Correta: 105,6 m³ é superior a 105 m³.\nE) Errada: Errada: passa de 104,9. Por isso, não serve.",
      "fundamento": "Geometria espacial — volume de prisma\n\nO telhado é um prisma cuja base é a figura vista em B, com 11 m de largura (soma das cotas 0,5 + 4 + 1 + 1 + 4 + 0,5), formada por um retângulo de 0,40 m e um triângulo de 0,80 m de altura. A área do retângulo é 11 × 0,4 = 4,4 m² e a do triângulo, 11 × 0,8/2 = 4,4 m². A seção soma 8,8 m². Como o sólido se estende por 12 m, medida dada em A, o volume é 8,8 × 12 = 105,6 m³. Usar centímetros sem converter ou esquecer de dividir o triângulo por 2 são as falhas que os intervalos próximos tentam pegar.",
      "macete": "Volume de prisma: área da frente vezes profundidade.",
      "erroComum": "Esquecer a divisão por 2 do triângulo ou misturar unidades.",
      "comoBancaPensa": "Os intervalos apertados exigem conta exata."
    },
    "textoApoio": "Figura 1A3-II, \"Projeto de quartel de corpo de bombeiros\": A, vista superior do telhado, com profundidade de 12 m; B, vista frontal do telhado, uma faixa de 40 cm de altura encimada por um triângulo de 80 cm; C, fachada de altura 5 m + 1 m + 40 cm, com largura de 50 cm + 4 m + 1 m + 1 m + 4 m + 50 cm, uma abertura retangular de 5 m de altura entre os dois pilares de 50 cm e, sobre ela, um arco semicircular de raio 1 m no centro."
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE474);
