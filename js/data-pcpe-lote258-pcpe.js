/* QuestLab v2 · PC-PE · Lote 258 · Raciocínio Lógico
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE258 = [
  {
    "id": "PCPE-54364",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Inferência por disjunção",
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
    "enunciado": "Considere verdadeira a afirmação:\n\"Ou a ocorrência foi registrada eletronicamente ou foi registrado boletim manual.\"\nSabendo que não foi registrado boletim manual, conclui-se corretamente que",
    "alternativas": [
      "a ocorrência não foi registrada.",
      "a ocorrência foi registrada eletronicamente.",
      "os dois registros foram realizados.",
      "não há elementos suficientes para concluir.",
      "a ocorrência foi cancelada."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "não foi registrado boletim manual",
    "cognitivo": {
      "motivo": "Interpretar ausência do boletim manual como ausência de qualquer registro.",
      "palavraCritica": "não foi registrado boletim manual"
    },
    "comentario": {
      "resolucao": "B. A ocorrência foi registrada eletronicamente. A afirmação inicial exige que pelo menos uma das modalidades de registro tenha ocorrido. Como a modalidade manual foi descartada, resta necessariamente a eletrônica.\n\nAlternativa por alternativa:\nA) Errada: A ausência do boletim manual não autoriza concluir que também faltou o registro eletrônico. Isso deixaria a disjunção falsa.\nB) Certa: A premissa elimina a modalidade manual e torna obrigatório o registro eletrônico para que a afirmação seja verdadeira.\nC) Errada: A informação adicional exclui explicitamente o registro manual e, portanto, a realização dos dois registros.\nD) Errada: As duas premissas já determinam a modalidade eletrônica. A falta de detalhes sobre a ocorrência não impede essa conclusão.\nE) Errada: A premissa trata do modo de registro e não fornece informação sobre cancelamento da ocorrência.",
      "fundamento": "Represente “registro eletrônico” por P e “boletim manual registrado” por Q. A disjunção é verdadeira e Q é falso. Se P também fosse falso, nenhum dos termos sustentaria a disjunção. Logo, P é verdadeiro. A inferência vale tanto se o “ou” for entendido como inclusivo quanto se for entendido como exclusivo.\n\nSilogismo disjuntivo",
      "macete": "De P ∨ Q e ¬Q, conclui-se P. Como as duas modalidades não podem ser falsas juntas, a informação sobre Q determina a verdade de P.",
      "erroComum": "Achar que não há dados suficientes porque nada foi afirmado diretamente sobre o registro eletrônico.",
      "comoBancaPensa": "Interpretar ausência do boletim manual como ausência de qualquer registro."
    }
  },
  {
    "id": "PCPE-56521",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Disjunção entre proposições quantificadas",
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
    "enunciado": "Com base apenas nessas informações, conclui-se corretamente que",
    "alternativas": [
      "todas as viaturas foram vistoriadas.",
      "nenhuma viatura foi vistoriada.",
      "pelo menos uma viatura não foi vistoriada antes do início da operação.",
      "alguns policiais não iniciaram o patrulhamento.",
      "não é possível concluir qualquer informação."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "Com base apenas nessas informações",
    "cognitivo": {
      "motivo": "Trocar “nenhum iniciou sem autorização” por “ninguém iniciou” e perder a condição que define o contraexemplo.",
      "palavraCritica": "Com base apenas nessas informações"
    },
    "comentario": {
      "resolucao": "A. A segunda parte da fala do comandante é falsa porque alguns policiais iniciaram o patrulhamento sem autorização. Para que a disjunção seja verdadeira, a primeira parte precisa ser verdadeira. Assim, todas as viaturas foram vistoriadas antes da operação.\n\nAlternativa por alternativa:\nA) Certa: A existência de policiais sem autorização elimina a segunda parte da disjunção e exige a verdade da primeira.\nB) Errada: Se nenhuma viatura tivesse sido vistoriada, a primeira parte também seria falsa e a afirmação inicial não se sustentaria.\nC) Errada: A existência de viatura sem vistoria negaria a primeira parte, que precisa ser verdadeira dadas as premissas.\nD) Errada: As premissas registram que alguns iniciaram o patrulhamento sem autorização. Nada dizem sobre policiais que deixaram de iniciar a atividade.\nE) Errada: É possível concluir a vistoria de todas as viaturas pela negação da outra parte da disjunção.",
      "fundamento": "A segunda proposição diz que não existe policial que tenha iniciado o patrulhamento sem autorização. A constatação posterior fornece precisamente um contraexemplo e torna essa proposição falsa. Na primeira parte, “todas” qualifica as viaturas e a vistoria é anterior ao início. A conclusão deve conservar essas duas características.\n\nNegação de nenhum e silogismo disjuntivo",
      "macete": "A negação de “nenhum policial iniciou sem autorização” é “pelo menos um policial iniciou sem autorização”. Negada essa parte, segue-se a outra.",
      "erroComum": "Achar que o fato sobre os policiais nada diz sobre as viaturas, por serem assuntos diferentes.",
      "comoBancaPensa": "Trocar “nenhum iniciou sem autorização” por “ninguém iniciou” e perder a condição que define o contraexemplo."
    },
    "textoApoio": "Durante uma operação integrada da Polícia Militar do Espírito Santo, o comandante afirmou:\n\n\"Ou todas as viaturas foram vistoriadas antes do início da operação, ou nenhum policial iniciou o patrulhamento sem autorização.\"\n\nPosteriormente verificou-se que alguns policiais iniciaram o patrulhamento sem autorização."
  },
  {
    "id": "PCPE-65753",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Contraposição e eliminação de possibilidades",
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
    "enunciado": "Considerando verdadeiras todas as premissas apresentadas, assinale a opção que contém uma conclusão logicamente válida.",
    "alternativas": [
      "O suspeito participou do crime, mas não foi identificado pelas câmeras.",
      "O suspeito esteve no local dos fatos, embora não tenha utilizado um acesso não monitorado.",
      "O suspeito não participou do crime e não esteve no local dos fatos.",
      "O suspeito não participou do crime, mas necessariamente foi registrado pelas câmeras.",
      "Não é possível concluir se o suspeito participou ou não do crime."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "conclusão logicamente válida",
    "cognitivo": {
      "motivo": "Concluir pela ausência no local assim que se exclui o registro, esquecendo o acesso não monitorado.",
      "palavraCritica": "conclusão logicamente válida"
    },
    "comentario": {
      "resolucao": "C. As premissas implicam que o suspeito não esteve no local e não participou do crime. A equipe não identificou sua presença, o que exclui o registro pelas câmeras na cadeia dada. O acesso não monitorado também foi excluído.\n\nAlternativa por alternativa:\nA) Errada: A participação exigiria presença no local, mas as premissas excluem essa presença. A ausência de registro pelas câmeras não salva a conclusão da opção.\nB) Errada: Se o suspeito estivesse no local, alguma das alternativas de II teria ocorrido. As premissas eliminam ambas.\nC) Certa: Excluídos o registro e o acesso não monitorado, o suspeito não esteve no local. A premissa I permite concluir pela não participação.\nD) Errada: A premissa III e a falta de identificação impedem concluir que houve registro pelas câmeras. Elas implicam sua negação.\nE) Errada: A cadeia é suficiente para determinar a não participação, sem exigir informações adicionais sobre a investigação.",
      "fundamento": "Use I para ligar participação à presença, II para ligar presença ao menos a um dos dois caminhos e III para ligar registro à identificação. A negação de identificação torna falso o registro por contraposição de III. Com V, os dois caminhos de II ficam falsos. Logo, a presença também fica falsa. Aplicada a contraposição de I, conclui-se pela não participação.\n\nModus tollens com consequente disjuntivo",
      "macete": "De X → Y e ¬Y, segue-se ¬X. Em II, Y é “registro ou acesso”. Para negá-lo, foi preciso excluir separadamente os dois caminhos.",
      "erroComum": "Deixar a conclusão em aberto porque II oferece dois caminhos, sem notar que III com IV, e V, eliminam ambos.",
      "comoBancaPensa": "Concluir pela ausência no local assim que se exclui o registro, esquecendo o acesso não monitorado."
    },
    "textoApoio": "Durante uma investigação, o delegado responsável apresentou as seguintes premissas:\n\nI. Se o suspeito participou do crime, então esteve no local dos fatos.\n\nII. Se o suspeito esteve no local dos fatos, então foi registrado pelas câmeras ou utilizou um acesso não monitorado.\n\nIII. Se o suspeito foi registrado pelas câmeras, então sua presença foi identificada pela equipe de investigação.\n\nIV. A presença do suspeito não foi identificada pela equipe de investigação.\n\nV. O suspeito não utilizou um acesso não monitorado."
  },
  {
    "id": "PCPE-53327",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Sequências",
    "subassunto": "Período e resto na posição de uma letra",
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
    "enunciado": "Observe a sequência a seguir:\n\nPOLICIALPOLICIALPOLICIALPOLICIAL...\n\nConsiderando que a sequência apresentada repita seu padrão indefinidamente, determine a letra que ocupa a 502ª posição",
    "alternativas": [
      "P.",
      "O.",
      "L.",
      "I.",
      "C."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "502ª posição",
    "cognitivo": {
      "motivo": "Contar a partir de zero ou marcar o primeiro I sem localizar a posição pedida.",
      "palavraCritica": "502ª posição"
    },
    "comentario": {
      "resolucao": "D. A 502ª letra é I. O bloco POLICIAL contém oito letras. Como 502 = 8 × 62 + 6, a letra procurada é a sexta do próximo bloco.\n\nAlternativa por alternativa:\nA) Errada: P inicia o bloco. A posição 502 deixa resto seis, diferente do resto um necessário para cair nessa letra.\nB) Errada: O ocupa a segunda posição de cada bloco. Após 62 blocos completos, a contagem ainda avança seis posições.\nC) Errada: L aparece na terceira e na oitava posições. O resto seis não corresponde a nenhuma dessas duas posições.\nD) Certa: A quinta letra é C e a sexta é I. Por isso a 502ª posição corresponde ao segundo I do bloco.\nE) Errada: C ocupa a quinta posição. Na 502ª, a sequência já avançou uma letra além dela.",
      "fundamento": "Cada repetição tem oito posições, na ordem P, O, L, I, C, I, A e L. Sessenta e dois blocos cobrem 496 posições. As posições 497 a 502 percorrem as primeiras seis letras do bloco seguinte. A divisão aponta para a posição dentro do bloco e evita contar os 502 caracteres individualmente. Se o resto fosse zero, seria a oitava posição.\n\nDivisão euclidiana e indexação a partir de um",
      "macete": "Em 502 = 62 × 8 + 6, o quociente conta blocos completos e o resto conta posições no bloco seguinte.",
      "erroComum": "Contar uma posição a menos no bloco e marcar a 5ª letra (C) no lugar da 6ª (I).",
      "comoBancaPensa": "Contar a partir de zero ou marcar o primeiro I sem localizar a posição pedida."
    }
  },
  {
    "id": "PCPE-53328",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Sequências",
    "subassunto": "Sequência com diferenças ímpares",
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
    "enunciado": "Considerando a sequência numérica a seguir, qual será o próximo número?\n\n52, 53, 56, 61, 68, 77, 88, 101, ...",
    "alternativas": [
      "114.",
      "115.",
      "116.",
      "117.",
      "118."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "próximo número",
    "cognitivo": {
      "motivo": "Somar novamente a última diferença, como se os termos formassem uma progressão aritmética.",
      "palavraCritica": "próximo número"
    },
    "comentario": {
      "resolucao": "C. O próximo termo é 116. As diferenças sucessivas são 1, 3, 5, 7, 9, 11 e 13. A próxima diferença no padrão é 15. Logo, 101 + 15 = 116.\n\nAlternativa por alternativa:\nA) Errada: 114 resulta de somar 13 novamente. Pelo padrão, a diferença aumenta de dois em dois.\nB) Errada: 115 equivale a acrescentar 14. As diferenças observadas percorrem os ímpares consecutivos, e o próximo depois de 13 é 15.\nC) Certa: 116 mantém a regularidade, pois é o resultado da soma de 101 com a diferença seguinte, 15.\nD) Errada: 117 exige um salto de 16. Esse salto não segue o crescimento das diferenças por dois.\nE) Errada: 118 equivale a somar 17. Isso pularia o incremento de 15 que deve ocorrer antes dele.",
      "fundamento": "Subtraindo 52 de cada termo, obtêm-se 0, 1, 4, 9, 16, 25, 36 e 49. São os quadrados de zero a sete. Assim, outra forma de encontrar o próximo termo é somar a 52 o próximo quadrado, 8² = 64. A observação de quadrados é equivalente ao padrão das diferenças ímpares, pois (n + 1)² − n² = 2n + 1.\n\nDiferença constante entre os incrementos",
      "macete": "As primeiras diferenças crescem de duas em duas. Logo, a próxima é 13 + 2 = 15 e o novo termo é 101 + 15.",
      "erroComum": "Repetir a última diferença (13), como numa PA, e marcar 114.",
      "comoBancaPensa": "Somar novamente a última diferença, como se os termos formassem uma progressão aritmética."
    }
  },
  {
    "id": "PCPE-56516",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Sequências",
    "subassunto": "Fórmula quadrática pelo padrão das diferenças",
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
    "enunciado": "Durante um curso de formação da PMES, uma sequência numérica foi apresentada aos alunos: 3, 8, 15, 24, 35, 48,...\n\nMantido o padrão observado, o décimo termo dessa sequência é",
    "alternativas": [
      "120.",
      "123.",
      "128.",
      "135.",
      "143."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "décimo termo",
    "cognitivo": {
      "motivo": "Confundir o quadrado de 11 usado no cálculo do décimo termo com o índice do termo.",
      "palavraCritica": "décimo termo"
    },
    "comentario": {
      "resolucao": "A. O décimo termo é 120. Os termos seguem a regra aₙ = n(n + 2), que produz 3, 8, 15, 24, 35 e 48 para n de 1 a 6. Em n = 10, resulta 10 × 12 = 120.\n\nAlternativa por alternativa:\nA) Certa: 120 é 11² − 1 e mantém o mesmo padrão observado nos seis primeiros termos.\nB) Errada: Todo termo somado a 1 é um quadrado perfeito, e 123 + 1 = 124 não é.\nC) Errada: 128 + 1 = 129 não é quadrado perfeito, como exige a regra da sequência.\nD) Errada: 135 + 1 = 136 não é quadrado perfeito. O décimo termo é 11² − 1 = 120.\nE) Errada: 143 corresponde a 11 × 13. É o décimo primeiro termo, uma posição depois da solicitada.",
      "fundamento": "As diferenças observadas são 5, 7, 9, 11 e 13. A continuação adiciona 15, 17, 19 e 21 para obter o sétimo, oitavo, nono e décimo termos. A partir de 48, chegam-se respectivamente a 63, 80, 99 e 120. A regra alternativa aₙ = (n + 1)² − 1 produz os mesmos termos e permite calcular diretamente qualquer posição.\n\nSegundas diferenças constantes",
      "macete": "Os incrementos crescem de dois em dois. Para conferir a fórmula, some um a cada termo dado e observe os quadrados 4, 9, 16, 25, 36 e 49.",
      "erroComum": "Confundir a base 11 do quadrado com o índice do termo e responder o 11º (143).",
      "comoBancaPensa": "Confundir o quadrado de 11 usado no cálculo do décimo termo com o índice do termo."
    }
  },
  {
    "id": "PCPE-60159",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Sequências",
    "subassunto": "Recorrência multiplicativa com parcela fixa",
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
    "enunciado": "A sequência abaixo é formada a partir de certo padrão, cujos primeiros elementos são mostrados a seguir:\n\n3; 11; 35; 107; 323; …\n\nO próximo elemento dessa sequência é",
    "alternativas": [
      "969.",
      "971.",
      "973.",
      "975.",
      "979."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "próximo elemento",
    "cognitivo": {
      "motivo": "Parar no produto 323 × 3 e esquecer a parcela fixa.",
      "palavraCritica": "próximo elemento"
    },
    "comentario": {
      "resolucao": "B. O próximo termo é 971. Cada elemento da sequência após o primeiro é formado multiplicando o anterior por três e somando dois. Assim, 323 × 3 + 2 = 971.\n\nAlternativa por alternativa:\nA) Errada: 969 é apenas o triplo de 323. Falta adicionar a parcela fixa de dois.\nB) Certa: 971 aplica os dois passos da regra, primeiro multiplicar por três e depois acrescentar dois.\nC) Errada: 973 equivale a somar quatro ao triplo de 323 e altera a parcela fixa da recorrência.\nD) Errada: 975 corresponderia ao triplo mais seis. Essa soma não se mantém nas transições dadas.\nE) Errada: 979 corresponderia ao triplo mais dez. Não é a correção que transforma cada termo dado no seguinte.",
      "fundamento": "A regra pode ser conferida em cada transição. Três vezes 3 mais 2 é 11, três vezes 11 mais 2 é 35, e o mesmo cálculo produz 107 e 323. Outro teste usa a sequência 4, 12, 36, 108 e 324, obtida somando um a cada termo dado. Nela, cada termo é o triplo do anterior. O próximo é 972 e, ao retirar a unidade acrescentada, obtém-se 971.\n\nRecorrência e progressão geométrica deslocada",
      "macete": "Se aₙ₊₁ = 3aₙ + 2, então aₙ₊₁ + 1 = 3(aₙ + 1). A transformação confirma o fator três em todos os passos.",
      "erroComum": "Triplicar o último termo, esquecer o +2 e marcar 969.",
      "comoBancaPensa": "Parar no produto 323 × 3 e esquecer a parcela fixa."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE258);
