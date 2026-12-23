/* QuestLab v2 · PC-PE · Lote 303 · Informática
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE303 = [
  {
    "id": "PCPE-56455",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Planilhas eletrônicas",
    "subassunto": "MÁXIMO menos MÍNIMO",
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
    "enunciado": "Em uma planilha do Microsoft Excel, em sua instalação padrão em português, as células A1, A2, A3 e A4 contêm, respectivamente, os valores 5, 12, 8 e 20. Na célula A5 foi digitada a fórmula =MÁXIMO(A1:A4)-MÍNIMO(A1:A4), seguida da tecla Enter.\n\nAssinale a opção que apresenta o valor exibido na célula A5.",
    "alternativas": [
      "5.",
      "8.",
      "12.",
      "15.",
      "20."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "Assinale a opção que apresenta o valor exibido na célula A5",
    "cognitivo": {
      "motivo": "O item combina duas funções simples numa só conta.",
      "palavraCritica": "Assinale a opção que apresenta o valor exibido na célula A5"
    },
    "comentario": {
      "resolucao": "D. MÁXIMO(A1:A4) devolve o maior valor, 20; MÍNIMO(A1:A4) devolve o menor, 5. A fórmula calcula a amplitude: 20 − 5 = 15.\n\nAlternativa por alternativa:\nA) Errada: 5 é o próprio mínimo do intervalo, sem a subtração que a fórmula manda fazer.\nB) Errada: 8 é um dos valores e não resulta de máximo menos mínimo.\nC) Errada: 12 é outro valor da lista, e 20 − 12 resultaria 8, o que não é o pedido.\nD) Certa: Correta: 20 menos 5 é igual a 15, a amplitude dos quatro valores.\nE) Errada: 20 é o máximo, esquecendo-se de subtrair o mínimo.",
      "fundamento": "Funções MÁXIMO e MÍNIMO do Excel\n\nMÁXIMO retorna o maior número de um conjunto e MÍNIMO o menor. A diferença entre os dois é a amplitude. Fórmula aplicada: =MÁXIMO(A1:A4)−MÍNIMO(A1:A4) = 20 − 5 = 15. Na prova, resolva em três passos: localize o maior (A4 = 20), localize o menor (A1 = 5) e só então subtraia. As funções ignoram células vazias e textos dentro do intervalo, de modo que apenas os quatro números entram na conta.",
      "macete": "Amplitude: maior menos menor.",
      "erroComum": "Parar no máximo ou no mínimo sem fazer a subtração.",
      "comoBancaPensa": "O item combina duas funções simples numa só conta."
    }
  },
  {
    "id": "PCPE-56515",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Planilhas eletrônicas",
    "subassunto": "SOMA seguida de multiplicação",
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
    "enunciado": "Em uma planilha do Microsoft Excel, as células A1, A2 e A3 contêm, respectivamente, os valores numéricos 10, 20 e 30. Na célula A4, o usuário digitou a fórmula =SOMA(A1:A3)*2 e, em seguida, pressionou a tecla Enter.\n\nO valor exibido na célula A4 é",
    "alternativas": [
      "30",
      "60",
      "70",
      "110",
      "120"
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "O valor exibido na célula A4 é",
    "cognitivo": {
      "motivo": "O item testa se o candidato aplica o fator a toda a soma.",
      "palavraCritica": "O valor exibido na célula A4 é"
    },
    "comentario": {
      "resolucao": "E. SOMA(A1:A3) = 10 + 20 + 30 = 60. Depois o resultado é multiplicado por 2: 60 × 2 = 120. A função é calculada antes da multiplicação.\n\nAlternativa por alternativa:\nA) Errada: 30 é apenas o valor de A3 e ignora a soma e o fator dois.\nB) Errada: 60 é a soma sem a multiplicação por dois que vem em seguida.\nC) Errada: 70 não sai de nenhuma ordem válida de operações com os três valores.\nD) Errada: 110 resultaria de somar e multiplicar apenas parte dos valores, o que a fórmula não faz.\nE) Certa: Correta: a soma é 60 e o dobro é 120.",
      "fundamento": "Precedência: função antes da multiplicação\n\nA função SOMA é avaliada e seu resultado entra na expressão; em seguida aplica-se o operador de multiplicação. =SOMA(A1:A3)*2 equivale a (10+20+30)*2 = 120. Para conferir, some antes de escalar: 10 e 20 dão 30, mais 30 dão 60, e o fator 2 dobra o total. Se a multiplicação estivesse dentro dos parênteses, como em SOMA(A1:A3*2), seria outra construção; aqui o *2 age sobre o resultado da função.",
      "macete": "Some primeiro, multiplique depois.",
      "erroComum": "Multiplicar apenas o último valor do intervalo.",
      "comoBancaPensa": "O item testa se o candidato aplica o fator a toda a soma."
    }
  },
  {
    "id": "PCPE-56530",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Planilhas eletrônicas",
    "subassunto": "Média aritmética no Excel",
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
    "enunciado": "Em uma planilha do Microsoft Excel (em português), em sua instalação padrão, as células B2, B3, B4 e B5 contêm, respectivamente, os valores numéricos 8, 6, 10 e 4. Em uma célula vazia da mesma planilha, foi digitada a fórmula =MÉDIA(B2:B5) e, em seguida, pressionada a tecla Enter.\n\nAssinale a alternativa que apresenta o resultado obtido nessa célula.",
    "alternativas": [
      "4.",
      "6.",
      "6,5.",
      "7.",
      "28."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "Assinale a alternativa que apresenta o resultado obtido nessa célula",
    "cognitivo": {
      "motivo": "O item oferece a soma como distrator óbvio.",
      "palavraCritica": "Assinale a alternativa que apresenta o resultado obtido nessa célula"
    },
    "comentario": {
      "resolucao": "D. MÉDIA(B2:B5) soma os quatro valores e divide pela quantidade: (8 + 6 + 10 + 4) ÷ 4 = 28 ÷ 4 = 7.\n\nAlternativa por alternativa:\nA) Errada: 4 é apenas o menor valor do intervalo, não a média.\nB) Errada: 6 é um dos dados e não representa a soma dividida por quatro.\nC) Errada: 6,5 resultaria de dividir 26 por 4, o que exige um valor diferente dos informados.\nD) Certa: Correta: 28 dividido por 4 resulta em 7.\nE) Errada: 28 é a soma, sem a divisão pela quantidade de células.",
      "fundamento": "Função MÉDIA do Excel\n\nMÉDIA calcula a média aritmética dos números do intervalo: soma dividida pela contagem de células numéricas. =MÉDIA(B2:B5) = 28/4 = 7. Confira a conta antes de marcar: 8 + 6 = 14, mais 10 = 24, mais 4 = 28; quatro células numéricas, logo 28 ÷ 4 = 7. Célula vazia ou com texto no intervalo ficaria fora da contagem, o que mudaria o divisor.",
      "macete": "Média = soma sobre quantidade.",
      "erroComum": "Marcar a soma por ela aparecer entre as opções.",
      "comoBancaPensa": "O item oferece a soma como distrator óbvio."
    }
  },
  {
    "id": "PCPE-59821",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Planilhas eletrônicas",
    "subassunto": "SOMASE com critério de texto",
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
    "enunciado": "Considere uma planilha do Microsoft Excel, em português, na qual o intervalo A2:A11 contém nomes de condutores, o intervalo B2:B11 contém os valores das multas aplicadas e o intervalo C2:C11 contém a situação de cada multa, com os textos Pago ou Pendente. Acerca das funções do Microsoft Excel, assinale a alternativa correta.",
    "alternativas": [
      "A fórmula =CONT.SE(B2:B11;\">1000\") retorna a soma dos valores superiores a 1000 existentes no intervalo indicado.",
      "A função SE admite apenas dois argumentos, o teste lógico e o valor para verdadeiro, sendo impossível definir um resultado para a condição falsa.",
      "A função PROCV realiza a procura na primeira linha do intervalo informado e retorna um valor da linha indicada pelo terceiro argumento.",
      "A fórmula =SOMASE(C2:C11;\"Pendente\";B2:B11) retorna a soma dos valores de B2:B11 correspondentes às linhas em que C2:C11 contém o texto Pendente.",
      "A função MÉDIA considera as células vazias do intervalo como valor zero, o que reduz o resultado final proporcionalmente à quantidade de células em branco."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "Acerca das funções do Microsoft Excel",
    "cognitivo": {
      "motivo": "O item põe quatro trocas de funções parecidas ao lado da descrição correta.",
      "palavraCritica": "Acerca das funções do Microsoft Excel"
    },
    "comentario": {
      "resolucao": "D. SOMASE(intervalo_critério; critério; intervalo_soma) soma, em B2:B11, os valores das linhas em que C2:C11 é Pendente. A alternativa D descreve corretamente.\n\nAlternativa por alternativa:\nA) Errada: CONT.SE conta células que atendem ao critério; para somar usa-se SOMASE.\nB) Errada: A função SE aceita três argumentos: teste, valor se verdadeiro e valor se falso.\nC) Errada: PROCV procura na primeira coluna e devolve valor de uma coluna; quem procura na primeira linha é PROCH.\nD) Certa: Correta: soma as multas cuja situação é Pendente.\nE) Errada: MÉDIA ignora células vazias; elas não entram como zero.",
      "fundamento": "SOMASE, CONT.SE, PROCV e MÉDIA\n\nSOMASE soma por critério, podendo ter intervalo de soma distinto do intervalo avaliado. CONT.SE apenas conta. PROCV é busca vertical, pela primeira coluna. MÉDIA desconsidera vazios e textos em intervalos. Repare na ordem dos argumentos, que difere entre as funções: SOMASE recebe primeiro o intervalo do critério, depois o critério e por último o que será somado; SOMASES, com vários critérios, começa pelo intervalo de soma.",
      "macete": "Contar é CONT.SE, somar é SOMASE.",
      "erroComum": "Confundir PROCV (vertical) com PROCH (horizontal).",
      "comoBancaPensa": "O item põe quatro trocas de funções parecidas ao lado da descrição correta."
    }
  },
  {
    "id": "PCPE-61380",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Planilhas eletrônicas",
    "subassunto": "Referência absoluta com cifrão",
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
    "enunciado": "No que se refere aos editores de planilhas eletrônicas Microsoft Excel e LibreOffice Calc, assinale a opção correta.",
    "alternativas": [
      "A função SOMA admite no máximo dois argumentos, razão pela qual o cálculo de uma coluna com dez valores exige o encadeamento de várias funções SOMA.",
      "A mensagem de erro #DIV/0! indica que a fórmula faz referência a um nome inexistente na pasta de trabalho, devendo esse nome ser corrigido pelo usuário.",
      "O LibreOffice Calc não reconhece arquivos no formato XLSX, de modo que a troca de planilhas com o Excel exige a conversão prévia para o formato CSV.",
      "A alça de preenchimento limita-se a duplicar o conteúdo da célula de origem, sem capacidade de completar sequências de datas, de dias da semana ou de números.",
      "O cifrão fixa a referência de uma célula: em =$B$2, a coluna e a linha permanecem inalteradas quando a fórmula é copiada para outras células da planilha."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "No que se refere aos editores de planilhas eletrônicas Microsoft Excel e LibreOffice Calc",
    "cognitivo": {
      "motivo": "O item reúne quatro limitações inventadas e uma regra básica correta.",
      "palavraCritica": "No que se refere aos editores de planilhas eletrônicas Microsoft Excel e LibreOffice Calc"
    },
    "comentario": {
      "resolucao": "E. O cifrão fixa a parte da referência que o segue: em =$B$2, coluna B e linha 2 não mudam ao copiar.\n\nAlternativa por alternativa:\nA) Errada: SOMA aceita vários argumentos e intervalos, até centenas, sem precisar encadear.\nB) Errada: #DIV/0! indica divisão por zero; nome inexistente gera #NOME?.\nC) Errada: O Calc abre e salva XLSX, sem necessidade de converter para CSV.\nD) Errada: A alça de preenchimento completa séries como datas, dias e números.\nE) Certa: Correta: a referência absoluta permanece fixa na cópia.",
      "fundamento": "Referências absolutas em planilhas\n\nEm Excel e Calc, $ antes da letra fixa a coluna e antes do número fixa a linha. Referência relativa (B2) se ajusta, mista ($B2 ou B$2) fixa só uma parte, e absoluta ($B$2) não muda. Teste mentalmente a cópia: =$B$2 levada duas linhas abaixo continua =$B$2; =B$2 levada para a coluna ao lado vira =C$2; =$B2 copiada para baixo vira =$B3. A tecla F4 alterna entre essas formas durante a edição da fórmula.",
      "macete": "O cifrão trava o que vem depois dele.",
      "erroComum": "Aceitar afirmações de limitação sobre SOMA ou sobre XLSX.",
      "comoBancaPensa": "O item reúne quatro limitações inventadas e uma regra básica correta."
    }
  },
  {
    "id": "PCPE-61693",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Planilhas eletrônicas",
    "subassunto": "CONT.SE contra SOMASE",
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
    "enunciado": "O controle de ocorrências registradas por uma unidade policial é mantido em uma planilha do Microsoft Excel do Microsoft 365, em português, na qual são utilizadas funções para consolidar quantidades e valores por tipo de registro.\n\nA respeito de funções, referências e mensagens de erro no Microsoft Excel, assinale a afirmativa correta.",
    "alternativas": [
      "A mensagem de erro #DIV/0! é exibida quando a fórmula faz referência a uma célula que foi excluída da planilha.",
      "Ao copiar a fórmula =$A$1+B2, contida na célula C1, para a célula C2, a referência $A$1 é automaticamente ajustada para $A$2, enquanto B2 permanece inalterada.",
      "A função SE admite um único teste lógico por fórmula, sendo tecnicamente impossível utilizá-la de forma aninhada dentro de outra função SE.",
      "A função CONT.SE conta as células de um intervalo que atendem a um critério informado, ao passo que a função SOMASE soma os valores das células que atendem ao critério estabelecido.",
      "A função PROCV realiza a busca do valor procurado ao longo da primeira linha do intervalo informado, retornando o resultado da coluna indicada."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "A respeito de funções, referências e mensagens de erro no Microsoft Excel",
    "cognitivo": {
      "motivo": "O item cobra quatro noções em uma só questão, trocando o comportamento em cada.",
      "palavraCritica": "A respeito de funções, referências e mensagens de erro no Microsoft Excel"
    },
    "comentario": {
      "resolucao": "D. CONT.SE conta quantas células atendem ao critério; SOMASE soma os valores das células que atendem. A alternativa D distingue as duas funções.\n\nAlternativa por alternativa:\nA) Errada: #DIV/0! é divisão por zero; referência excluída gera #REF!.\nB) Errada: $A$1 é absoluta e não muda; B2 é relativa e passa a B3 ao copiar para baixo.\nC) Errada: A função SE pode ser aninhada em outra SE.\nD) Certa: Correta: conta versus soma por critério.\nE) Errada: PROCV pesquisa na primeira coluna; a primeira linha é usada pelo PROCH.",
      "fundamento": "Contagem e soma condicional\n\nCONT.SE(intervalo; critério) devolve a contagem. SOMASE(intervalo; critério; [intervalo_soma]) devolve a soma. Erros: #DIV/0! divisão por zero, #REF! referência inválida, #NOME? nome não reconhecido. Um exemplo ajuda: com a coluna Tipo e a coluna Valor, =CONT.SE(tipo;\"Furto\") diz quantos registros são furtos, enquanto =SOMASE(tipo;\"Furto\";valor) diz quanto somam os valores desses registros. O critério é o mesmo; muda o que se devolve.",
      "macete": "Verbo da função: contar ou somar.",
      "erroComum": "Acreditar que a referência absoluta se ajusta na cópia.",
      "comoBancaPensa": "O item cobra quatro noções em uma só questão, trocando o comportamento em cada."
    }
  },
  {
    "id": "PCPE-62142",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Planilhas eletrônicas",
    "subassunto": "Cópia de fórmula com referência fixa",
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
    "enunciado": "Considere uma planilha do Microsoft Excel 365, em português, na qual as células A1, A2 e A3 contenham, respectivamente, os valores 4, 6 e 10, e as células B1, B2 e B3 contenham, respectivamente, os valores 3, 5 e 2. Na célula C1 foi digitada a fórmula =A1*$B$1 e, em seguida, essa fórmula foi copiada para as células C2 e C3. Assinale a alternativa que apresenta, respectivamente, os valores exibidos em C1, C2 e C3.",
    "alternativas": [
      "12, 30 e 20.",
      "12, 18 e 20.",
      "7, 11 e 12.",
      "12, 18 e 30.",
      "12, 12 e 12."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "respectivamente, os valores exibidos em C1, C2 e C3",
    "cognitivo": {
      "motivo": "O item cria opções que cada uma corresponde a um tratamento errado do cifrão.",
      "palavraCritica": "respectivamente, os valores exibidos em C1, C2 e C3"
    },
    "comentario": {
      "resolucao": "D. A fórmula =A1*$B$1 mantém B1 (3) fixo e ajusta a linha de A. C1 = 4×3 = 12; C2 = 6×3 = 18; C3 = 10×3 = 30.\n\nAlternativa por alternativa:\nA) Errada: Usa B2 e B3 para os fatores (6×5=30), o que só ocorreria sem o cifrão, mas ainda assim o terceiro seria 20.\nB) Errada: 12, 18 e 20 mistura o fator fixo em C2 com o fator B3 em C3.\nC) Errada: 7, 11 e 12 são somas, e a fórmula é uma multiplicação.\nD) Certa: Correta: 12, 18 e 30 com o fator fixo 3.\nE) Errada: A repetição do mesmo valor exigiria A fixo também.",
      "fundamento": "Cópia de fórmula com referência mista de fator fixo\n\nAo copiar para baixo, a parte relativa (A1) vira A2 e A3; a absoluta ($B$1) continua apontando para B1. Os resultados são 4×3, 6×3 e 10×3. Escreva as fórmulas resultantes para não errar: C1 é =A1*$B$1, C2 é =A2*$B$1 e C3 é =A3*$B$1. Os valores B2 = 5 e B3 = 2 não participam de nenhuma conta, e servem apenas para alimentar o distrator que ignora o cifrão.",
      "macete": "Cifrão trava B1; só A desce.",
      "erroComum": "Deixar o fator variar linha a linha.",
      "comoBancaPensa": "O item cria opções que cada uma corresponde a um tratamento errado do cifrão."
    }
  },
  {
    "id": "PCPE-66835",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Planilhas eletrônicas",
    "subassunto": "Precedência de operadores",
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
    "enunciado": "Um escrivão elaborou, no Microsoft Excel, em sua configuração padrão para o idioma português do Brasil, uma planilha de controle em que as células A1, B1 e C1 contêm, respectivamente, os valores 2, 3 e 4. Em seguida, digitou na célula D1 a fórmula =A1+B1*C1^2/4-1. Após a confirmação da fórmula, o valor exibido na célula D1 será",
    "alternativas": [
      "13",
      "18",
      "19",
      "37",
      "99"
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "o valor exibido na célula D1 será",
    "cognitivo": {
      "motivo": "O item usa quatro operações diferentes para flagrar a ordem errada.",
      "palavraCritica": "o valor exibido na célula D1 será"
    },
    "comentario": {
      "resolucao": "A. Ordem: potência, depois multiplicação e divisão da esquerda para a direita, por fim soma e subtração. C1^2 = 16; B1×16 = 48; 48÷4 = 12; 2 + 12 − 1 = 13.\n\nAlternativa por alternativa:\nA) Certa: Correta: potência primeiro, depois produto e divisão, então soma.\nB) Errada: 18 não resulta de nenhuma sequência válida das operações da fórmula.\nC) Errada: 19 surgiria de ignorar parte da divisão por quatro.\nD) Errada: 37 decorre de trocar a ordem das operações e não dividir corretamente.\nE) Errada: 99 sairia de somar antes de multiplicar, contrariando a precedência.",
      "fundamento": "Precedência aritmética no Excel\n\nSem parênteses, o Excel calcula ^, depois * e /, e por último + e −. =2+3*4^2/4−1 = 2+3*16/4−1 = 2+12−1 = 13. Faça a substituição antes de calcular: =2+3*4^2/4-1. Reescrever a expressão com os números e sublinhar a potência evita a leitura linear, que daria resultado diferente. Parênteses, quando existem, são sempre resolvidos antes de tudo.",
      "macete": "Expoente, multiplicação/divisão, soma/subtração.",
      "erroComum": "Calcular da esquerda para a direita como numa calculadora simples.",
      "comoBancaPensa": "O item usa quatro operações diferentes para flagrar a ordem errada."
    }
  },
  {
    "id": "PCPE-68152",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Planilhas eletrônicas",
    "subassunto": "Potência antes da divisão",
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
    "enunciado": "No Microsoft Excel 365, em sua configuração padrão, um usuário digitou na célula D2 a fórmula =10+6/2^2*4. Considerando a ordem de precedência dos operadores aritméticos, o resultado exibido na célula D2 será:",
    "alternativas": [
      "256",
      "46",
      "16",
      "10,375",
      "10,0234375"
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "o resultado exibido na célula D2 será",
    "cognitivo": {
      "motivo": "O item põe o quatro depois do expoente para induzir o agrupamento errado.",
      "palavraCritica": "o resultado exibido na célula D2 será"
    },
    "comentario": {
      "resolucao": "C. 2^2 = 4 é calculado primeiro; depois 6 ÷ 4 = 1,5; 1,5 × 4 = 6; por fim 10 + 6 = 16.\n\nAlternativa por alternativa:\nA) Errada: 256 resultaria de calcular (10+6)/2 e elevar ou multiplicar fora da ordem.\nB) Errada: 46 vem de somar 10 depois de um produto calculado incorretamente.\nC) Certa: Correta: a potência vem antes, e 10 + (6 ÷ 4) × 4 resulta 16.\nD) Errada: 10,375 resulta de dividir 6 por 2^(2×4), juntando o quatro ao expoente.\nE) Errada: 10,0234375 decorre de interpretar o expoente como 2×4 e dividir 6 por 256.",
      "fundamento": "Precedência: potência, divisão e multiplicação\n\nNo Excel, o operador ^ precede * e /, que têm o mesmo nível e são avaliados da esquerda para a direita. =10+6/2^2*4 = 10+6/4*4 = 16. Reescreva por etapas: 10 + 6/2^2*4, depois 10 + 6/4*4, depois 10 + 1,5*4 e, por fim, 10 + 6 = 16. O erro mais comum é agrupar o 2^2*4 como denominador, o que exigiria parênteses em torno desse produto.",
      "macete": "Divisão e multiplicação seguem a ordem de escrita.",
      "erroComum": "Fazer 2×4 antes da divisão.",
      "comoBancaPensa": "O item põe o quatro depois do expoente para induzir o agrupamento errado."
    }
  },
  {
    "id": "PCPE-69230",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Planilhas eletrônicas",
    "subassunto": "Operador de interseção por espaço",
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
    "enunciado": "Considere que, em uma planilha do Microsoft Excel, em português, as células A1, A2, A3, A4, A5 e A6 contenham, respectivamente, os valores 2, 4, 6, 8, 10 e 12. Se, na célula C1, for digitada a fórmula =SOMA(A1:A4 A3:A6), com um espaço entre as duas referências, o resultado exibido será",
    "alternativas": [
      "20.",
      "42.",
      "56.",
      "#NULO!",
      "14."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "com um espaço entre as duas referências",
    "cognitivo": {
      "motivo": "O item usa um operador pouco estudado com opções que refletem cada leitura.",
      "palavraCritica": "com um espaço entre as duas referências"
    },
    "comentario": {
      "resolucao": "E. O espaço é o operador de interseção: A1:A4 e A3:A6 têm em comum A3:A4, ou seja, 6 e 8. SOMA devolve 14.\n\nAlternativa por alternativa:\nA) Errada: 20 seria a soma de A1:A4, ignorando a interseção.\nB) Errada: 42 é a soma de todas as seis células, o que o espaço não faz.\nC) Errada: 56 somaria os dois intervalos com repetição, como faria o ponto e vírgula.\nD) Errada: #NULO! aparece quando os intervalos não se cruzam, e estes se cruzam.\nE) Certa: Correta: somam-se apenas A3 e A4, total 14.",
      "fundamento": "Operadores de referência: intervalo, união e interseção\n\nNo Excel, dois pontos formam intervalo, ponto e vírgula separam argumentos (união) e o espaço retorna a interseção. =SOMA(A1:A4 A3:A6) soma A3 e A4 = 14. Desenhe os dois intervalos na vertical: o primeiro vai de A1 a A4 e o segundo de A3 a A6; só A3 e A4 aparecem em ambos. Se houvesse ponto e vírgula, cada intervalo seria somado por inteiro, contando essas duas células duas vezes.",
      "macete": "Espaço cruza, ponto e vírgula junta.",
      "erroComum": "Somar tudo como se fosse união.",
      "comoBancaPensa": "O item usa um operador pouco estudado com opções que refletem cada leitura."
    }
  },
  {
    "id": "PCPE-54036",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Planilhas eletrônicas",
    "subassunto": "CONT.SE e outras funções",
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
    "enunciado": "No Microsoft Excel para Microsoft 365, em sua configuração padrão e versão em português, sobre funções e gráficos, assinale a alternativa correta.",
    "alternativas": [
      "A função CONT.SE retorna a quantidade de células de um intervalo que atendem a um critério específico definido pelo usuário.",
      "A função HOJE() exige que o usuário informe manualmente a data atual como argumento, não havendo atualização automática do valor retornado.",
      "A função MÉDIA desconsidera automaticamente células vazias do intervalo selecionado, mas inclui células contendo texto no cálculo, atribuindo a elas o valor zero.",
      "Gráficos de Pizza são recomendados para representar a evolução de um valor ao longo de diversos períodos de tempo consecutivos.",
      "Um gráfico criado a partir de dados de uma planilha do Excel não é atualizado automaticamente caso os valores de origem sejam posteriormente alterados."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "sobre funções e gráficos",
    "cognitivo": {
      "motivo": "O item mistura funções e gráficos para exigir leitura de cada item.",
      "palavraCritica": "sobre funções e gráficos"
    },
    "comentario": {
      "resolucao": "A. CONT.SE conta as células de um intervalo que atendem a um critério definido pelo usuário. As demais trazem comportamentos errados de funções e gráficos.\n\nAlternativa por alternativa:\nA) Certa: Correta: é exatamente o que CONT.SE faz.\nB) Errada: HOJE() não tem argumentos e atualiza sozinha.\nC) Errada: MÉDIA ignora tanto vazios quanto textos presentes no intervalo, sem lhes atribuir zero.\nD) Errada: Gráfico de pizza mostra proporções de um todo; evolução no tempo pede linhas.\nE) Errada: O gráfico vinculado aos dados é atualizado quando os valores mudam.",
      "fundamento": "Funções de contagem e gráficos do Excel\n\nCONT.SE(intervalo; critério) conta por condição. HOJE() não recebe argumentos. MÉDIA desconsidera textos e vazios em referências. Gráficos se atualizam com os dados de origem. Para gráficos, lembre a finalidade: colunas comparam categorias, linhas mostram tendência no tempo e pizza indica participação em um total. Para funções, verifique o que entra no cálculo e se o resultado se atualiza sozinho.",
      "macete": "Pizza é parte do todo; linha é tempo.",
      "erroComum": "Supor que textos entram como zero na média.",
      "comoBancaPensa": "O item mistura funções e gráficos para exigir leitura de cada item."
    }
  },
  {
    "id": "PCPE-56398",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Planilhas eletrônicas",
    "subassunto": "Data atual com HOJE",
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
    "enunciado": "No Microsoft Excel, em português e em sua configuração padrão, um servidor deseja que uma célula da planilha exiba sempre a data atual, sem a indicação do horário, atualizando-se automaticamente a cada nova abertura do arquivo.\n\nA função que deve ser utilizada nessa célula é",
    "alternativas": [
      "=AGORA()",
      "=DATA()",
      "=HOJE()",
      "=DIA()",
      "=DATAHORA()"
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "um servidor deseja que uma célula da planilha exiba sempre a data atual, sem a indicação do horário",
    "cognitivo": {
      "motivo": "O item destaca a exigência sem horário para eliminar AGORA.",
      "palavraCritica": "um servidor deseja que uma célula da planilha exiba sempre a data atual, sem a indicação do horário"
    },
    "comentario": {
      "resolucao": "C. HOJE() devolve só a data atual e se atualiza a cada recálculo, como na abertura do arquivo. AGORA() traria data e hora.\n\nAlternativa por alternativa:\nA) Errada: AGORA() retorna data e hora, o que o servidor não quer exibir.\nB) Errada: DATA() exige ano, mês e dia como argumentos e gera data fixa conforme informados.\nC) Certa: Correta: retorna a data atual sem horário e se atualiza.\nD) Errada: DIA() extrai o número do dia de uma data informada.\nE) Errada: DATAHORA não é a função nativa para obter a data corrente.",
      "fundamento": "Funções de data do Excel\n\nHOJE() retorna o número de série da data atual e é volátil, recalculada ao abrir o arquivo. AGORA() inclui o horário. DATA(ano; mês; dia) monta uma data específica. Se a intenção fosse registrar a data de um fato sem que mudasse depois, o caminho seria digitá-la ou usar Ctrl+; (ponto e vírgula), pois HOJE() sempre passa a mostrar o dia corrente. A formatação da célula define como a data aparece.",
      "macete": "Só data: HOJE; data e hora: AGORA.",
      "erroComum": "Escolher AGORA por também se atualizar.",
      "comoBancaPensa": "O item destaca a exigência sem horário para eliminar AGORA."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE303);
