/* QuestLab v2 · PC-PE · Lote 212 · Raciocínio Lógico
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE212 = [
  {
    "id": "PCPE-62620",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Estruturas lógicas",
    "subassunto": "Ordenação",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2022,
    "origem": "CEBRASPE 2022, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 60,
    "probReaparecer": 0.6,
    "enunciado": "Em certo dia, para um atendimento médico, Bruna (B) chegou antes de Vitória (V) e de Marcia (M); e Alda (A) chegou depois de Marcia (M) e antes de Vitória (V). Nessa situação, assinale a opção que apresenta a ordem de chegada dessas pacientes.",
    "alternativas": [
      "B-M-V-A",
      "B-A-V-M",
      "B-V-A-M",
      "B-M-A-V"
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "depois de Marcia e antes de Vitória",
    "cognitivo": {
      "motivo": "A primeira pista deixa M e V sem ordem entre si. A segunda resolve o empate.",
      "palavraCritica": "depois de Marcia e antes de Vitória"
    },
    "comentario": {
      "resolucao": "D. Alda fica entre Marcia e Vitória. Bruna precede Marcia e, por consequência, abre a fila.\n\nDesenhe quatro vagas. A segunda pista exige M antes de A e A antes de V. Como B deve anteceder inclusive a primeira dessas três pessoas, não há espaço para inseri-la entre elas. Confira a vizinhança de A em cada fila.\n\nAlternativa por alternativa:\nA) Errada: Vitória veio depois de Alda. A aparece na última vaga e já não pode ter V à direita.\nB) Errada: Alda não pode preceder Marcia. A segunda vaga precisa ser de M para que ela anteceda A.\nC) Errada: Vitória teria chegado antes de Alda. V na segunda vaga deixaria M e A depois dela.\nD) Certa: Bruna abre a fila e a sequência M, A, V satisfaz as duas comparações. A ocupa a terceira posição, entre M na segunda e V na quarta.",
      "fundamento": "Ordem estrita\n\nSe x precede y e y precede z, então x precede z. A cadeia ocupa as quatro vagas sem empate. B < M e M < A < V implicam B < M < A < V.",
      "macete": "Monte primeiro o trio que contém Alda.",
      "erroComum": "Tratar a ordem dos nomes na primeira frase como ordem de chegada.",
      "comoBancaPensa": "A primeira pista deixa M e V sem ordem entre si. A segunda resolve o empate."
    }
  },
  {
    "id": "PCPE-45315",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Estruturas lógicas",
    "subassunto": "Ordenação",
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
    "enunciado": "Arnaldo, Beatriz, Carlos, Denise e Evaldo chegaram a uma reunião em momentos diferentes. Sabe-se que:\n\nBeatriz e Denise chegaram depois de Arnaldo;\nCarlos e Evaldo não chegaram antes de Beatriz;\nBeatriz e Carlos chegaram antes de Denise;\napenas uma dessas pessoas chegou depois de Carlos.\n\nAssinale a opção que apresenta a correta ordem de chegada dessas pessoas a essa reunião, da primeira até a última.",
    "alternativas": [
      "Arnaldo / Beatriz / Denise / Carlos / Evaldo",
      "Arnaldo / Evaldo / Beatriz / Carlos / Denise",
      "Arnaldo / Beatriz / Evaldo / Carlos / Denise",
      "Beatriz / Arnaldo / Evaldo / Carlos / Denise",
      "Carlos / Arnaldo / Evaldo / Denise / Beatriz"
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "apenas uma depois de Carlos",
    "cognitivo": {
      "motivo": "A expressão “não chegaram antes” significa que chegaram depois, pois os instantes são distintos.",
      "palavraCritica": "apenas uma depois de Carlos"
    },
    "comentario": {
      "resolucao": "C. Carlos é o quarto. Denise vem depois dele, logo é a quinta. Arnaldo precede Beatriz, que precede Evaldo, fechando as três primeiras posições.\n\nDenise só pode ficar na única vaga depois de Carlos. Isso exclui qualquer sequência em que Evaldo ou outra pessoa encerre a fila. Entre os três restantes, Beatriz precisa ter Arnaldo à esquerda e Evaldo à direita.\n\nAlternativa por alternativa:\nA) Errada: Denise aparece antes de Carlos. A terceira posição pertence a Evaldo, pois Denise encerra a fila.\nB) Errada: Evaldo chega antes de Beatriz. A ordem das três primeiras vagas quebra a relação B antes de E.\nC) Certa: A sequência A, B, E, C, D respeita todas as pistas. Há uma única pessoa depois de Carlos e duas depois de Evaldo.\nD) Errada: Beatriz aparece antes de Arnaldo. A precedência de Arnaldo sobre Beatriz é obrigatória.\nE) Errada: Carlos em primeiro teria quatro pessoas depois dele. Com quatro pessoas atrás dele, a contagem excederia em três o permitido.",
      "fundamento": "Posição em fila\n\nSe a posição é p, restam n − p pessoas atrás. Fixar uma extremidade reduz o problema às vagas livres. Em uma fila sem empates de n pessoas, quem tem k pessoas atrás ocupa a posição n − k. Aqui, 5 − 1 = 4.",
      "macete": "Comece pela pista que fixa uma posição.",
      "erroComum": "Ignorar que os horários diferentes excluem empate com Beatriz.",
      "comoBancaPensa": "A expressão “não chegaram antes” significa que chegaram depois, pois os instantes são distintos."
    }
  },
  {
    "id": "PCPE-7315",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Proposições simples e compostas",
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
    "enunciado": "\"A variedade de espécies presentes na produção de plantas ornamentais no Vale do Itajaí é consequência de avanços expressivos nas áreas de pesquisa em botânica.\"\n\nO trecho de texto precedente pode ser expresso corretamente pela expressão lógica",
    "alternativas": [
      "P.",
      "P ˅ Q.",
      "P ↔ Q.",
      "P ˄ Q.",
      "P → Q."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "é consequência de",
    "cognitivo": {
      "motivo": "O vocabulário sugere causalidade, mas o teste é a estrutura da frase.",
      "palavraCritica": "é consequência de"
    },
    "comentario": {
      "resolucao": "A. A frase atribui uma origem à variedade de espécies. Os avanços em botânica aparecem como complemento nominal, sem uma segunda oração declarativa autônoma.\n\nExperimente julgar separadamente o trecho que nomeia os avanços. Ele apenas designa um fato, sem afirmar que esses avanços ocorreram em certa data ou lugar. A frase só admite um julgamento global sobre a relação descrita.\n\nAlternativa por alternativa:\nA) Certa: P representa a afirmação inteira. Uma letra basta para representar o predicado atribuído ao sujeito.\nB) Errada: Não se oferecem duas possibilidades. O símbolo ∨ exigiria alternativas que pudessem ser julgadas uma a uma.\nC) Errada: Não há duas condições recíprocas. A leitura de ida e volta precisaria de dois enunciados independentes.\nD) Errada: Não há duas asserções coordenadas. Os nomes ligados dentro de um sintagma não fornecem duas afirmações.\nE) Errada: A relação causal é descrita por um predicado, sem duas proposições ligadas por uma condição. Falta um antecedente afirmado como oração, ao qual se possa associar uma consequência.",
      "fundamento": "Proposição simples\n\nFormalize a oração inteira como P. Para introduzir Q seria preciso encontrar uma segunda asserção com valor lógico próprio. Uma só afirmação recebe um valor lógico. Nomes de fatos dentro dela não constituem automaticamente proposições.",
      "macete": "Localize o que se afirma sobre o sujeito.",
      "erroComum": "Transformar a palavra “consequência” em seta automaticamente.",
      "comoBancaPensa": "O vocabulário sugere causalidade, mas o teste é a estrutura da frase."
    }
  },
  {
    "id": "PCPE-7314",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Número de linhas da tabela-verdade",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2023,
    "origem": "CEBRASPE 2023, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 60,
    "probReaparecer": 0.6,
    "enunciado": "((P ˄ S) → (Q ˅ R)) → ((~R ˅ P) → (~Q ˅ ~S)\n\nO número de linhas da tabela verdade da proposição lógica precedente é igual a",
    "alternativas": [
      "2.",
      "4.",
      "8.",
      "16.",
      "32."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "Linhas da tabela-verdade",
    "cognitivo": {
      "motivo": "O comando pede o total de combinações de entrada. Cada uma das 4 afirmações recebe um valor mesmo quando a coluna final já pode ser determinada.",
      "palavraCritica": "Linhas da tabela-verdade"
    },
    "comentario": {
      "resolucao": "D. Separe os 4 componentes distintos (P / Q / R / S). Cada componente pode assumir V ou F. Portanto, 2^4 = 16 linhas.\n\nAtribua uma coluna a cada componente na ordem indicada. Ao alternar o último valor, você obtém dois finais para cada início possível. As combinações são VVVV, VVVF, VVFV, VVFF, VFVV, VFVF, VFFV, VFFF, FVVV, FVVF, FVFV, FVFF, FFVV, FFVF, FFFV, FFFF. Uma negação inverte uma coluna existente. Ela não cria outra escolha independente.\n\nAlternativa por alternativa:\nA) Errada: 2 linhas correspondem a 1 proposição simples. Essa contagem omite 3 em relação às 4 identificadas. O cálculo dessa opção é 2^1 = 2.\nB) Errada: 4 linhas correspondem a 2 proposições simples. Essa contagem omite 2 em relação às 4 identificadas. O cálculo dessa opção é 2^2 = 4.\nC) Errada: 8 linhas correspondem a 3 proposições simples. Essa contagem omite 1 em relação às 4 identificadas. O cálculo dessa opção é 2^3 = 8.\nD) Certa: As 4 proposições admitem 16 combinações de V e F. O cálculo dessa opção é 2^4 = 16.\nE) Errada: 32 linhas correspondem a 5 proposições simples. Essa contagem acrescenta 1 em relação às 4 identificadas. O cálculo dessa opção é 2^5 = 32.",
      "fundamento": "Princípio multiplicativo\n\nPara n proposições simples distintas há 2ⁿ atribuições, pois cada sequência parcial admite dois prolongamentos. Cada nova variável dobra o total de valorações. Para este item, 2 × 2 × 2 × 2 = 16.",
      "macete": "Marque uma letra por afirmação distinta e duplique o total a cada letra nova.",
      "erroComum": "Contar novamente as letras que reaparecem negadas.",
      "comoBancaPensa": "O comando pede o total de combinações de entrada. Cada uma das 4 afirmações recebe um valor mesmo quando a coluna final já pode ser determinada."
    }
  },
  {
    "id": "PCPE-62623",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Negação de proposições",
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
    "enunciado": "Considerando as condições descritas nessa situação hipotética, assinale a opção que corresponde corretamente a uma proposição composta logicamente verdadeira que pode ser concluída pela delegada.",
    "alternativas": [
      "“O álibi do suspeito não é verdadeiro e ele não estava no cinema.”",
      "“O álibi do suspeito é verdadeiro e ele estava no cinema.”",
      "“O álibi do suspeito não é verdadeiro e ele estava no cinema.”",
      "“O álibi do suspeito é verdadeiro e ele não estava no cinema.”"
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "condicional falsa",
    "cognitivo": {
      "motivo": "O enunciado dá o valor da frase toda. Recupere a única combinação que produz F.",
      "palavraCritica": "condicional falsa"
    },
    "comentario": {
      "resolucao": "D. Seja A o álibi verdadeiro e C a presença no cinema. Para A → C ser falsa, A precisa ser verdadeira e C falsa.\n\nMonte as quatro linhas na ordem (A,C). VV cumpre a previsão. VF é a quebra procurada. FV e FF deixam a hipótese sem efeito porque o álibi não é verdadeiro. A negação deve selecionar apenas a segunda linha.\n\nAlternativa por alternativa:\nA) Errada: Com A falsa, a condicional seria verdadeira. É a linha FF. A ausência no cinema sozinha não basta.\nB) Errada: Com C verdadeira, não há violação da promessa. É a linha VV, justamente a confirmação do que se previa.\nC) Errada: A falsa e C verdadeira tornam a implicação verdadeira. É a linha FV, em que se foi ao cinema sem que a hipótese fosse exigida.\nD) Certa: A ∧ ¬C reproduz a única linha falsa. É a linha VF, em que o álibi exige uma presença que não se verificou.",
      "fundamento": "Negação da condicional\n\nA negação de uma regra condicional descreve a violação da regra. Exige a hipótese e a ausência do resultado. ¬(A → C) ≡ A ∧ ¬C.",
      "macete": "Mantenha a condição e negue o resultado.",
      "erroComum": "Negar os dois termos simultaneamente.",
      "comoBancaPensa": "O enunciado dá o valor da frase toda. Recupere a única combinação que produz F."
    },
    "textoApoio": "Durante interrogatório de um suspeito, a delegada analisa a veracidade das afirmações apresentadas. No contexto do interrogatório, ela sabe que é logicamente falsa a seguinte proposição composta: “Se o álibi do suspeito é verdadeiro, então o suspeito estava no cinema.”."
  },
  {
    "id": "PCPE-64337",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Leis de De Morgan",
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
    "enunciado": "A seguir, são apresentadas as duas primeiras colunas de uma tabela-verdade, em que P e Q representam proposições lógicas simples. \n\nA última coluna dessa tabela-verdade é a seguinte.\n\nCom base nas informações precedentes, e considerando os conectivos lógicos usuais de conjunção (˄), disjunção (˅), negação (¬) e condicional (→), assinale a opção que apresenta corretamente a proposição lógica que corresponde à última coluna da tabela-verdade.",
    "alternativas": [
      "P ˅ (¬ Q)",
      "P ˄ (¬ Q)",
      "(¬ P) → Q",
      "(¬ P) ˅ Q",
      "(¬ P) ˄ (¬ Q)"
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "última coluna",
    "cognitivo": {
      "motivo": "A linha FF elimina três expressões. VV elimina a disjunção restante.",
      "palavraCritica": "última coluna"
    },
    "comentario": {
      "resolucao": "E. A única linha verdadeira tem P e Q falsas. Exija simultaneamente ¬P e ¬Q.\n\nCompare cada fórmula com a coluna fornecida, lendo de cima para baixo. Três opções já divergem nas duas primeiras linhas. A implicação exige cuidado adicional porque um antecedente falso torna a seta verdadeira.\n\nAlternativa por alternativa:\nA) Errada: Com V,V, P já torna a disjunção verdadeira. A coluna V,V,F,V aceita casos proibidos com P verdadeira.\nB) Errada: É verdadeira na segunda linha, V,F. A coluna F,V,F,F seleciona P verdadeira e Q falsa.\nC) Errada: Em F,F resulta V → F, falso. A coluna V,V,V,F é o complemento da coluna solicitada.\nD) Errada: Em V,V o termo Q já basta para o resultado ser verdadeiro. A coluna V,F,V,V também aceita P falsa com Q verdadeira.\nE) Certa: Somente F,F produz V ∧ V. Ao negar as duas entradas antes de aplicar o “e”, só a última linha sobrevive.",
      "fundamento": "Lei de De Morgan\n\nUma disjunção inclusiva falha somente com duas parcelas falsas. Sua negação seleciona exatamente essa linha. ¬P ∧ ¬Q ≡ ¬(P ∨ Q). Na ordem VV, VF, FV, FF, a coluna é F, F, F, V.",
      "macete": "Comece pela linha cujo valor só aparece uma vez.",
      "erroComum": "Confundir ambas falsas com ao menos uma falsa.",
      "comoBancaPensa": "A linha FF elimina três expressões. VV elimina a disjunção restante."
    },
    "textoApoio": "Tabela fornecida (P | Q | resultado), na ordem original:\nV | V | F\nV | F | F\nF | V | F\nF | F | V"
  },
  {
    "id": "PCPE-45651",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Proposições simples e compostas",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2022,
    "origem": "CEBRASPE 2022, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Considere, ainda, o texto a seguir: O direito do trabalho e a justiça social são os pilares de uma organização de trabalho mais justa e igualitária, e, por essa razão, o currículo do ensino médio inclui disciplinas sobre cidadania, direitos humanos e empreendedorismo consciente.\n\nTendo em vista essas informações, o texto precedente pode ser expresso corretamente pela proposição lógica",
    "alternativas": [
      "P",
      "P ⌃ Q",
      "P → Q",
      "(P ⌃ Q) → (R ⌃ S ⌃ T)",
      "(P ⌃ Q) → R"
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "por essa razão",
    "cognitivo": {
      "motivo": "A banca distingue a ligação de orações da coordenação de nomes.",
      "palavraCritica": "por essa razão"
    },
    "comentario": {
      "resolucao": "C. Na leitura da banca, P afirma quais são os pilares e Q descreve o currículo. A expressão “por essa razão” introduz Q como consequência de P.\n\nFaça duas perguntas. Qual é a afirmação sobre os pilares? O que o currículo inclui em razão disso? As enumerações respondem dentro de cada oração. A opção esperada traduz a direção da justificativa, embora a linguagem natural também afirme os dois fatos.\n\nAlternativa por alternativa:\nA) Errada: Falta a afirmação sobre o currículo. Uma letra omite a passagem da justificativa ao resultado.\nB) Errada: A conjunção apenas acumula os fatos e perde a direção pretendida. P ∧ Q exige os dois fatos, mas não marca qual deles fundamenta o outro.\nC) Certa: P → Q representa a relação de fundamento e consequência adotada no item. A seta parte da justificativa e aponta para a inclusão curricular.\nD) Errada: Os três temas são objetos de uma mesma inclusão curricular. Separar os objetos do verbo multiplicaria artificialmente as conclusões.\nE) Errada: O sujeito composto integra uma única afirmação sobre os pilares. Dois nomes no sujeito não obrigam a criar dois antecedentes.",
      "fundamento": "Formalização proposicional\n\nUma única atribuição a um sujeito composto pode ser representada por uma letra. A segunda atribuição recebe outra letra. Na convenção do item, “P e, por essa razão, Q” é modelado por P → Q. A implicação material, por si, não expressa causalidade.",
      "macete": "Separe as orações antes de contar os “e”.",
      "erroComum": "Converter cada enumeração em conjunção lógica.",
      "comoBancaPensa": "A banca distingue a ligação de orações da coordenação de nomes."
    }
  },
  {
    "id": "PCPE-44000",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Número de linhas da tabela-verdade",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "CEBRASPE 2026, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 60,
    "probReaparecer": 0.6,
    "enunciado": "P: “Se sou livre, faço o que não quero.”\n\nConsiderando o texto CG1A6, assinale a opção que apresenta o número de linhas da tabela-verdade associada à proposição P.",
    "alternativas": [
      "4",
      "8",
      "16",
      "32",
      "64"
    ],
    "gabarito": "A",
    "pegadinha": "troca-numerica",
    "palavraChave": "Linhas da tabela-verdade",
    "cognitivo": {
      "motivo": "O comando pede o total de combinações de entrada. Cada uma das 2 afirmações recebe um valor mesmo quando a coluna final já pode ser determinada.",
      "palavraCritica": "Linhas da tabela-verdade"
    },
    "comentario": {
      "resolucao": "A. Separe os 2 componentes distintos (sou livre / faço o que não quero). Cada componente pode assumir V ou F. Portanto, 2^2 = 4 linhas.\n\nAtribua uma coluna a cada componente na ordem indicada. Ao alternar o último valor, você obtém dois finais para cada início possível. As combinações são VV, VF, FV, FF. Uma negação inverte uma coluna existente. Ela não cria outra escolha independente.\n\nAlternativa por alternativa:\nA) Certa: As 2 proposições admitem 4 combinações de V e F. O cálculo dessa opção é 2^2 = 4.\nB) Errada: 8 linhas correspondem a 3 proposições simples. Essa contagem acrescenta 1 em relação às 2 identificadas. O cálculo dessa opção é 2^3 = 8.\nC) Errada: 16 linhas correspondem a 4 proposições simples. Essa contagem acrescenta 2 em relação às 2 identificadas. O cálculo dessa opção é 2^4 = 16.\nD) Errada: 32 linhas correspondem a 5 proposições simples. Essa contagem acrescenta 3 em relação às 2 identificadas. O cálculo dessa opção é 2^5 = 32.\nE) Errada: 64 linhas correspondem a 6 proposições simples. Essa contagem acrescenta 4 em relação às 2 identificadas. O cálculo dessa opção é 2^6 = 64.",
      "fundamento": "Princípio multiplicativo\n\nPara n proposições simples distintas há 2ⁿ atribuições, pois cada sequência parcial admite dois prolongamentos. Cada nova variável dobra o total de valorações. Para este item, 2 × 2 = 4.",
      "macete": "Marque uma letra por afirmação distinta e duplique o total a cada letra nova.",
      "erroComum": "Contar “não quero” como afirmação independente do objeto de “faço”.",
      "comoBancaPensa": "O comando pede o total de combinações de entrada. Cada uma das 2 afirmações recebe um valor mesmo quando a coluna final já pode ser determinada."
    }
  },
  {
    "id": "PCPE-44011",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Número de linhas da tabela-verdade",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2024,
    "origem": "CEBRASPE 2024, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 60,
    "probReaparecer": 0.6,
    "enunciado": "Com base nas informações do texto CB2-A4, o número de linhas da tabela-verdade correspondente à proposição D1 é igual a",
    "alternativas": [
      "2.",
      "32.",
      "4.",
      "8.",
      "16."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "Linhas da tabela-verdade",
    "cognitivo": {
      "motivo": "O comando pede o total de combinações de entrada. Cada uma das 2 afirmações recebe um valor mesmo quando a coluna final já pode ser determinada.",
      "palavraCritica": "Linhas da tabela-verdade"
    },
    "comentario": {
      "resolucao": "C. Separe os 2 componentes distintos (entendo a operação / aceito a operação). Cada componente pode assumir V ou F. Portanto, 2^2 = 4 linhas.\n\nAtribua uma coluna a cada componente na ordem indicada. Ao alternar o último valor, você obtém dois finais para cada início possível. As combinações são VV, VF, FV, FF. Uma negação inverte uma coluna existente. Ela não cria outra escolha independente.\n\nAlternativa por alternativa:\nA) Errada: 2 linhas correspondem a 1 proposição simples. Essa contagem omite 1 em relação às 2 identificadas. O cálculo dessa opção é 2^1 = 2.\nB) Errada: 32 linhas correspondem a 5 proposições simples. Essa contagem acrescenta 3 em relação às 2 identificadas. O cálculo dessa opção é 2^5 = 32.\nC) Certa: As 2 proposições admitem 4 combinações de V e F. O cálculo dessa opção é 2^2 = 4.\nD) Errada: 8 linhas correspondem a 3 proposições simples. Essa contagem acrescenta 1 em relação às 2 identificadas. O cálculo dessa opção é 2^3 = 8.\nE) Errada: 16 linhas correspondem a 4 proposições simples. Essa contagem acrescenta 2 em relação às 2 identificadas. O cálculo dessa opção é 2^4 = 16.",
      "fundamento": "Princípio multiplicativo\n\nPara n proposições simples distintas há 2ⁿ atribuições, pois cada sequência parcial admite dois prolongamentos. Cada nova variável dobra o total de valorações. Para este item, 2 × 2 = 4.",
      "macete": "Marque uma letra por afirmação distinta e duplique o total a cada letra nova.",
      "erroComum": "Incluir os detalhes de D2 quando o comando restringe a análise a D1.",
      "comoBancaPensa": "O comando pede o total de combinações de entrada. Cada uma das 2 afirmações recebe um valor mesmo quando a coluna final já pode ser determinada."
    },
    "textoApoio": "Certo consultor de investimentos apresentou as seguintes afirmações a respeito de seu comportamento diante de alternativas de investimento a ele oferecidas:\nD1: “Se eu não entendo a operação oferecida, não a aceito.”\nD2: “Se quero entrar em uma operação e não entendo os detalhes, não entro em operação vendida.”"
  },
  {
    "id": "PCPE-44008",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Número de linhas da tabela-verdade",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2024,
    "origem": "CEBRASPE 2024, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 60,
    "probReaparecer": 0.6,
    "enunciado": "Assinale a opção que apresenta o número de linhas da tabela-verdade associada à proposição P do texto CB3A3-I.",
    "alternativas": [
      "2",
      "4",
      "8",
      "16",
      "32"
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "Linhas da tabela-verdade",
    "cognitivo": {
      "motivo": "O comando pede o total de combinações de entrada. Cada uma das 2 afirmações recebe um valor mesmo quando a coluna final já pode ser determinada.",
      "palavraCritica": "Linhas da tabela-verdade"
    },
    "comentario": {
      "resolucao": "B. Separe os 2 componentes distintos (houve tentativa de desgaste / a artilharia teve sucesso). Cada componente pode assumir V ou F. Portanto, 2^2 = 4 linhas.\n\nAtribua uma coluna a cada componente na ordem indicada. Ao alternar o último valor, você obtém dois finais para cada início possível. As combinações são VV, VF, FV, FF. Uma negação inverte uma coluna existente. Ela não cria outra escolha independente.\n\nAlternativa por alternativa:\nA) Errada: 2 linhas correspondem a 1 proposição simples. Essa contagem omite 1 em relação às 2 identificadas. O cálculo dessa opção é 2^1 = 2.\nB) Certa: As 2 proposições admitem 4 combinações de V e F. O cálculo dessa opção é 2^2 = 4.\nC) Errada: 8 linhas correspondem a 3 proposições simples. Essa contagem acrescenta 1 em relação às 2 identificadas. O cálculo dessa opção é 2^3 = 8.\nD) Errada: 16 linhas correspondem a 4 proposições simples. Essa contagem acrescenta 2 em relação às 2 identificadas. O cálculo dessa opção é 2^4 = 16.\nE) Errada: 32 linhas correspondem a 5 proposições simples. Essa contagem acrescenta 3 em relação às 2 identificadas. O cálculo dessa opção é 2^5 = 32.",
      "fundamento": "Princípio multiplicativo\n\nPara n proposições simples distintas há 2ⁿ atribuições, pois cada sequência parcial admite dois prolongamentos. Cada nova variável dobra o total de valorações. Para este item, 2 × 2 = 4.",
      "macete": "Marque uma letra por afirmação distinta e duplique o total a cada letra nova.",
      "erroComum": "Contar o “mas” como terceira variável ou somar um átomo pela negação.",
      "comoBancaPensa": "O comando pede o total de combinações de entrada. Cada uma das 2 afirmações recebe um valor mesmo quando a coluna final já pode ser determinada."
    },
    "textoApoio": "Texto CB3A3-I \n\nP: “O adversário tentou desgastar o candidato, mas a artilharia contra ele não teve sucesso.”"
  },
  {
    "id": "PCPE-44005",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Número de linhas da tabela-verdade",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2024,
    "origem": "CEBRASPE 2024, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 60,
    "probReaparecer": 0.6,
    "enunciado": "Assinale a opção que apresenta o número de linhas da tabela-verdade da proposição P4 do texto CB2A3-I.",
    "alternativas": [
      "2",
      "4",
      "8",
      "16",
      "32"
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "Linhas da tabela-verdade",
    "cognitivo": {
      "motivo": "O comando pede o total de combinações de entrada. Cada uma das 2 afirmações recebe um valor mesmo quando a coluna final já pode ser determinada.",
      "palavraCritica": "Linhas da tabela-verdade"
    },
    "comentario": {
      "resolucao": "B. Separe os 2 componentes distintos (haverá menor geração de caixa / a capacidade de distribuir dividendos ficará comprometida). Cada componente pode assumir V ou F. Portanto, 2^2 = 4 linhas.\n\nAtribua uma coluna a cada componente na ordem indicada. Ao alternar o último valor, você obtém dois finais para cada início possível. As combinações são VV, VF, FV, FF. Uma negação inverte uma coluna existente. Ela não cria outra escolha independente.\n\nAlternativa por alternativa:\nA) Errada: 2 linhas correspondem a 1 proposição simples. Essa contagem omite 1 em relação às 2 identificadas. O cálculo dessa opção é 2^1 = 2.\nB) Certa: As 2 proposições admitem 4 combinações de V e F. O cálculo dessa opção é 2^2 = 4.\nC) Errada: 8 linhas correspondem a 3 proposições simples. Essa contagem acrescenta 1 em relação às 2 identificadas. O cálculo dessa opção é 2^3 = 8.\nD) Errada: 16 linhas correspondem a 4 proposições simples. Essa contagem acrescenta 2 em relação às 2 identificadas. O cálculo dessa opção é 2^4 = 16.\nE) Errada: 32 linhas correspondem a 5 proposições simples. Essa contagem acrescenta 3 em relação às 2 identificadas. O cálculo dessa opção é 2^5 = 32.",
      "fundamento": "Princípio multiplicativo\n\nPara n proposições simples distintas há 2ⁿ atribuições, pois cada sequência parcial admite dois prolongamentos. Cada nova variável dobra o total de valorações. Para este item, 2 × 2 = 4.",
      "macete": "Marque uma letra por afirmação distinta e duplique o total a cada letra nova.",
      "erroComum": "Incluir a cotação das ações, que pertence a P5.",
      "comoBancaPensa": "O comando pede o total de combinações de entrada. Cada uma das 2 afirmações recebe um valor mesmo quando a coluna final já pode ser determinada."
    },
    "textoApoio": "Texto CB2A3-I \n\nP1: Se as projeções de investimento forem superestimadas, a previsão de capex não se confirmará.\n\nP2: Se a previsão de capex não se confirmar, haverá menor geração de caixa.\n\nP3: Se as projeções conservadoras de produção se confirmarem, haverá menor geração de caixa.\n\nP4: Se houver menor geração de caixa, a capacidade da empresa de distribuir dividendos atraentes estará comprometida.\n\nP5: Se a capacidade da empresa de distribuir dividendos atraentes estiver comprometida, a cotação das ações cairá.\n\nC: A cotação das ações caiu."
  },
  {
    "id": "PCPE-44001",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Número de linhas da tabela-verdade",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2024,
    "origem": "CEBRASPE 2024, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 60,
    "probReaparecer": 0.6,
    "enunciado": "“O chefe não me falou sobre isso, mas, se eu for convidado, aceitarei a tarefa.” \n\nO número de linhas da tabela-verdade associada à proposição CB1A3-I é igual a",
    "alternativas": [
      "2.",
      "4.",
      "8.",
      "16.",
      "32."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "Linhas da tabela-verdade",
    "cognitivo": {
      "motivo": "O comando pede o total de combinações de entrada. Cada uma das 3 afirmações recebe um valor mesmo quando a coluna final já pode ser determinada.",
      "palavraCritica": "Linhas da tabela-verdade"
    },
    "comentario": {
      "resolucao": "C. Separe os 3 componentes distintos (o chefe falou / serei convidado / aceitarei a tarefa). Cada componente pode assumir V ou F. Portanto, 2^3 = 8 linhas.\n\nAtribua uma coluna a cada componente na ordem indicada. Ao alternar o último valor, você obtém dois finais para cada início possível. As combinações são VVV, VVF, VFV, VFF, FVV, FVF, FFV, FFF. Uma negação inverte uma coluna existente. Ela não cria outra escolha independente.\n\nAlternativa por alternativa:\nA) Errada: 2 linhas correspondem a 1 proposição simples. Essa contagem omite 2 em relação às 3 identificadas. O cálculo dessa opção é 2^1 = 2.\nB) Errada: 4 linhas correspondem a 2 proposições simples. Essa contagem omite 1 em relação às 3 identificadas. O cálculo dessa opção é 2^2 = 4.\nC) Certa: As 3 proposições admitem 8 combinações de V e F. O cálculo dessa opção é 2^3 = 8.\nD) Errada: 16 linhas correspondem a 4 proposições simples. Essa contagem acrescenta 1 em relação às 3 identificadas. O cálculo dessa opção é 2^4 = 16.\nE) Errada: 32 linhas correspondem a 5 proposições simples. Essa contagem acrescenta 2 em relação às 3 identificadas. O cálculo dessa opção é 2^5 = 32.",
      "fundamento": "Princípio multiplicativo\n\nPara n proposições simples distintas há 2ⁿ atribuições, pois cada sequência parcial admite dois prolongamentos. Cada nova variável dobra o total de valorações. Para este item, 2 × 2 × 2 = 8.",
      "macete": "Marque uma letra por afirmação distinta e duplique o total a cada letra nova.",
      "erroComum": "Contar o trecho condicional inteiro como um único átomo.",
      "comoBancaPensa": "O comando pede o total de combinações de entrada. Cada uma das 3 afirmações recebe um valor mesmo quando a coluna final já pode ser determinada."
    }
  },
  {
    "id": "PCPE-44013",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Número de linhas da tabela-verdade",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2023,
    "origem": "CEBRASPE 2023, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 60,
    "probReaparecer": 0.6,
    "enunciado": "O número de linhas da tabela-verdade associada à proposição “Você me acha linda porque você gosta de mim” é igual a",
    "alternativas": [
      "4.",
      "8.",
      "16.",
      "32.",
      "64."
    ],
    "gabarito": "A",
    "pegadinha": "troca-numerica",
    "palavraChave": "Linhas da tabela-verdade",
    "cognitivo": {
      "motivo": "O comando pede o total de combinações de entrada. Cada uma das 2 afirmações recebe um valor mesmo quando a coluna final já pode ser determinada.",
      "palavraCritica": "Linhas da tabela-verdade"
    },
    "comentario": {
      "resolucao": "A. Separe os 2 componentes distintos (você me acha linda / você gosta de mim). Cada componente pode assumir V ou F. Portanto, 2^2 = 4 linhas.\n\nAtribua uma coluna a cada componente na ordem indicada. Ao alternar o último valor, você obtém dois finais para cada início possível. As combinações são VV, VF, FV, FF. Uma negação inverte uma coluna existente. Ela não cria outra escolha independente.\n\nAlternativa por alternativa:\nA) Certa: As 2 proposições admitem 4 combinações de V e F. O cálculo dessa opção é 2^2 = 4.\nB) Errada: 8 linhas correspondem a 3 proposições simples. Essa contagem acrescenta 1 em relação às 2 identificadas. O cálculo dessa opção é 2^3 = 8.\nC) Errada: 16 linhas correspondem a 4 proposições simples. Essa contagem acrescenta 2 em relação às 2 identificadas. O cálculo dessa opção é 2^4 = 16.\nD) Errada: 32 linhas correspondem a 5 proposições simples. Essa contagem acrescenta 3 em relação às 2 identificadas. O cálculo dessa opção é 2^5 = 32.\nE) Errada: 64 linhas correspondem a 6 proposições simples. Essa contagem acrescenta 4 em relação às 2 identificadas. O cálculo dessa opção é 2^6 = 64.",
      "fundamento": "Princípio multiplicativo\n\nPara n proposições simples distintas há 2ⁿ atribuições, pois cada sequência parcial admite dois prolongamentos. Cada nova variável dobra o total de valorações. Para este item, 2 × 2 = 4.",
      "macete": "Marque uma letra por afirmação distinta e duplique o total a cada letra nova.",
      "erroComum": "Contar “porque” como variável adicional.",
      "comoBancaPensa": "O comando pede o total de combinações de entrada. Cada uma das 2 afirmações recebe um valor mesmo quando a coluna final já pode ser determinada."
    }
  },
  {
    "id": "PCPE-44009",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Número de linhas da tabela-verdade",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2023,
    "origem": "CEBRASPE 2023, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 60,
    "probReaparecer": 0.6,
    "enunciado": "O número de linhas da tabela-verdade associada à primeira afirmação de Bruno no texto CG2A2-I é igual a",
    "alternativas": [
      "2.",
      "4.",
      "8.",
      "16.",
      "32."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "Linhas da tabela-verdade",
    "cognitivo": {
      "motivo": "O comando pede o total de combinações de entrada. Cada uma das 2 afirmações recebe um valor mesmo quando a coluna final já pode ser determinada.",
      "palavraCritica": "Linhas da tabela-verdade"
    },
    "comentario": {
      "resolucao": "B. Separe os 2 componentes distintos (você está errado / meu time é multicampeão). Cada componente pode assumir V ou F. Portanto, 2^2 = 4 linhas.\n\nAtribua uma coluna a cada componente na ordem indicada. Ao alternar o último valor, você obtém dois finais para cada início possível. As combinações são VV, VF, FV, FF. Uma negação inverte uma coluna existente. Ela não cria outra escolha independente.\n\nAlternativa por alternativa:\nA) Errada: 2 linhas correspondem a 1 proposição simples. Essa contagem omite 1 em relação às 2 identificadas. O cálculo dessa opção é 2^1 = 2.\nB) Certa: As 2 proposições admitem 4 combinações de V e F. O cálculo dessa opção é 2^2 = 4.\nC) Errada: 8 linhas correspondem a 3 proposições simples. Essa contagem acrescenta 1 em relação às 2 identificadas. O cálculo dessa opção é 2^3 = 8.\nD) Errada: 16 linhas correspondem a 4 proposições simples. Essa contagem acrescenta 2 em relação às 2 identificadas. O cálculo dessa opção é 2^4 = 16.\nE) Errada: 32 linhas correspondem a 5 proposições simples. Essa contagem acrescenta 3 em relação às 2 identificadas. O cálculo dessa opção é 2^5 = 32.",
      "fundamento": "Princípio multiplicativo\n\nPara n proposições simples distintas há 2ⁿ atribuições, pois cada sequência parcial admite dois prolongamentos. Cada nova variável dobra o total de valorações. Para este item, 2 × 2 = 4.",
      "macete": "Marque uma letra por afirmação distinta e duplique o total a cada letra nova.",
      "erroComum": "Incluir a segunda fala de Bruno sobre a Champions League.",
      "comoBancaPensa": "O comando pede o total de combinações de entrada. Cada uma das 2 afirmações recebe um valor mesmo quando a coluna final já pode ser determinada."
    },
    "textoApoio": "Texto CG2A2-I\nO diálogo a seguir apresenta uma discussão sobre futebol.\nAlvin: Seu time é muito ruim...\nBruno: Você está errado, pois meu time é multicampeão de inúmeros torneios.\nAlvin: [seu time] nunca foi campeão da Champions League.\nBruno: [meu time] foi campeão da Champions League todas as vezes que disputou esse campeonato."
  },
  {
    "id": "PCPE-44006",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Número de linhas da tabela-verdade",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2023,
    "origem": "CEBRASPE 2023, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 60,
    "probReaparecer": 0.6,
    "enunciado": "A quantidade de linhas da tabela-verdade associada à proposição P, mencionada no texto CB1A2-I, é igual a",
    "alternativas": [
      "32.",
      "16.",
      "8.",
      "2.",
      "4."
    ],
    "gabarito": "E",
    "pegadinha": "troca-numerica",
    "palavraChave": "Linhas da tabela-verdade",
    "cognitivo": {
      "motivo": "O comando pede o total de combinações de entrada. Cada uma das 2 afirmações recebe um valor mesmo quando a coluna final já pode ser determinada.",
      "palavraCritica": "Linhas da tabela-verdade"
    },
    "comentario": {
      "resolucao": "E. Separe os 2 componentes distintos (o juiz atendeu ao pedido / o juiz determinou a suspensão). Cada componente pode assumir V ou F. Portanto, 2^2 = 4 linhas.\n\nAtribua uma coluna a cada componente na ordem indicada. Ao alternar o último valor, você obtém dois finais para cada início possível. As combinações são VV, VF, FV, FF. Uma negação inverte uma coluna existente. Ela não cria outra escolha independente.\n\nAlternativa por alternativa:\nA) Errada: 32 linhas correspondem a 5 proposições simples. Essa contagem acrescenta 3 em relação às 2 identificadas. O cálculo dessa opção é 2^5 = 32.\nB) Errada: 16 linhas correspondem a 4 proposições simples. Essa contagem acrescenta 2 em relação às 2 identificadas. O cálculo dessa opção é 2^4 = 16.\nC) Errada: 8 linhas correspondem a 3 proposições simples. Essa contagem acrescenta 1 em relação às 2 identificadas. O cálculo dessa opção é 2^3 = 8.\nD) Errada: 2 linhas correspondem a 1 proposição simples. Essa contagem omite 1 em relação às 2 identificadas. O cálculo dessa opção é 2^1 = 2.\nE) Certa: As 2 proposições admitem 4 combinações de V e F. O cálculo dessa opção é 2^2 = 4.",
      "fundamento": "Princípio multiplicativo\n\nPara n proposições simples distintas há 2ⁿ atribuições, pois cada sequência parcial admite dois prolongamentos. Cada nova variável dobra o total de valorações. Para este item, 2 × 2 = 4.",
      "macete": "Marque uma letra por afirmação distinta e duplique o total a cada letra nova.",
      "erroComum": "Contar uma única afirmação porque o sujeito é o mesmo.",
      "comoBancaPensa": "O comando pede o total de combinações de entrada. Cada uma das 2 afirmações recebe um valor mesmo quando a coluna final já pode ser determinada."
    },
    "textoApoio": "Texto CB1A2-I\n\nConsidere-se a seguinte proposição P.\n\nP: “O juiz atendeu ao pedido do promotor e determinou a suspensão do porte de arma do suspeito.”"
  },
  {
    "id": "PCPE-44004",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Número de linhas da tabela-verdade",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2022,
    "origem": "CEBRASPE 2022, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 60,
    "probReaparecer": 0.6,
    "enunciado": "O número de linhas da tabela-verdade associada à proposição P, mencionada no texto CG2A2-I, é",
    "alternativas": [
      "2.",
      "4.",
      "32.",
      "8.",
      "16."
    ],
    "gabarito": "E",
    "pegadinha": "troca-numerica",
    "palavraChave": "Linhas da tabela-verdade",
    "cognitivo": {
      "motivo": "O comando pede o total de combinações de entrada. Cada uma das 4 afirmações recebe um valor mesmo quando a coluna final já pode ser determinada.",
      "palavraCritica": "Linhas da tabela-verdade"
    },
    "comentario": {
      "resolucao": "E. Separe os 4 componentes distintos (subestimou os adversários / gostou do que viu / extravasou aflição / externou incômodo). Cada componente pode assumir V ou F. Portanto, 2^4 = 16 linhas.\n\nAtribua uma coluna a cada componente na ordem indicada. Ao alternar o último valor, você obtém dois finais para cada início possível. As combinações são VVVV, VVVF, VVFV, VVFF, VFVV, VFVF, VFFV, VFFF, FVVV, FVVF, FVFV, FVFF, FFVV, FFVF, FFFV, FFFF. Uma negação inverte uma coluna existente. Ela não cria outra escolha independente.\n\nAlternativa por alternativa:\nA) Errada: 2 linhas correspondem a 1 proposição simples. Essa contagem omite 3 em relação às 4 identificadas. O cálculo dessa opção é 2^1 = 2.\nB) Errada: 4 linhas correspondem a 2 proposições simples. Essa contagem omite 2 em relação às 4 identificadas. O cálculo dessa opção é 2^2 = 4.\nC) Errada: 32 linhas correspondem a 5 proposições simples. Essa contagem acrescenta 1 em relação às 4 identificadas. O cálculo dessa opção é 2^5 = 32.\nD) Errada: 8 linhas correspondem a 3 proposições simples. Essa contagem omite 1 em relação às 4 identificadas. O cálculo dessa opção é 2^3 = 8.\nE) Certa: As 4 proposições admitem 16 combinações de V e F. O cálculo dessa opção é 2^4 = 16.",
      "fundamento": "Princípio multiplicativo\n\nPara n proposições simples distintas há 2ⁿ atribuições, pois cada sequência parcial admite dois prolongamentos. Cada nova variável dobra o total de valorações. Para este item, 2 × 2 × 2 × 2 = 16.",
      "macete": "Marque uma letra por afirmação distinta e duplique o total a cada letra nova.",
      "erroComum": "Contar apenas os dois blocos causais e ignorar as conjunções internas.",
      "comoBancaPensa": "O comando pede o total de combinações de entrada. Cada uma das 4 afirmações recebe um valor mesmo quando a coluna final já pode ser determinada."
    },
    "textoApoio": "Considere a seguinte proposição.\nP : Como subestimou a inteligência dos adversários e não gostou do que viu, o candidato extravasou aflição e externou seu incômodo."
  },
  {
    "id": "PCPE-7311",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Tautologia",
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
    "enunciado": "Assinale a opção que corresponde a uma tautologia lógica.",
    "alternativas": [
      "(P ˄ Q) ↔ (~P ˅ Q)",
      "(P ˄ Q) ˄ R ↔ ((R ˄ Q) → P)",
      "(~P ˅ Q) ↔ (P ˅ ~Q)",
      "(P → Q) ˅ (R ˄ S) ↔ ((P ˅ Q) ˄ R ˄ S)",
      "(~P → ~Q) ↔ (Q → P)"
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "contraposição",
    "cognitivo": {
      "motivo": "Um único contraexemplo elimina cada uma das quatro primeiras opções.",
      "palavraCritica": "contraposição"
    },
    "comentario": {
      "resolucao": "E. Tome ¬P → ¬Q. Inverta a ordem e negue os dois termos. A contrapositiva é Q → P, logo a bicondicional vale em todas as linhas.\n\nA forma mais rápida de eliminar as quatro primeiras fórmulas é testar entradas que façam suas conjunções falhar ou suas disjunções divergir. Na última, elimine as duas setas. ¬P → ¬Q dá ¬¬P ∨ ¬Q, enquanto Q → P dá ¬Q ∨ P. A comutação iguala os resultados.\n\nAlternativa por alternativa:\nA) Errada: Com P e Q falsas, os lados valem F e V. A negação de P basta para a disjunção da direita.\nB) Errada: Com tudo falso, a conjunção é falsa e a implicação é verdadeira. O antecedente R ∧ Q falso torna a seta verdadeira.\nC) Errada: Com P verdadeira e Q falsa, os lados valem F e V. O primeiro “ou” perde as duas parcelas, enquanto o segundo conserva P.\nD) Errada: Com tudo falso, P → Q é verdadeira e a conjunção à direita é falsa. O antecedente P falso libera a condicional sem satisfazer a conjunção.\nE) Certa: Ambos os lados se reduzem a P ∨ ¬Q. Mesmo quando ambos são falsos, a comparação ↔ devolve V.",
      "fundamento": "Contraposição\n\nPara refutar X ↔ Y, encontre uma única atribuição em que X e Y discordem. X → Y ≡ ¬Y → ¬X. Duas expressões equivalentes ligadas por ↔ formam uma tautologia.",
      "macete": "Compare os lados procurando uma linha divergente.",
      "erroComum": "Trocar apenas a ordem das condições.",
      "comoBancaPensa": "Um único contraexemplo elimina cada uma das quatro primeiras opções."
    }
  },
  {
    "id": "PCPE-7306",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Tautologia",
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
    "enunciado": "Assinale a opção em que é apresentada uma tautologia.",
    "alternativas": [
      "Trabalho se, e somente se, ganho dinheiro.",
      "Trabalhando ou não, ganharei dinheiro.",
      "Se trabalho, ganho dinheiro, se não ganho dinheiro, não trabalho.",
      "Se trabalho, ganho dinheiro, se não trabalho, não ganho.",
      "Trabalho ou não e ganho dinheiro ou não."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "terceiro excluído",
    "cognitivo": {
      "motivo": "A plausibilidade econômica não garante verdade em todas as valorações.",
      "palavraCritica": "terceiro excluído"
    },
    "comentario": {
      "resolucao": "E. Escreva T para trabalhar e G para ganhar. A última frase reúne duas alternativas exaustivas, (T ∨ ¬T) ∧ (G ∨ ¬G).\n\nImagine quatro situações, trabalhar e ganhar, trabalhar sem ganhar, ganhar sem trabalhar e não fazer nenhum dos dois. Uma tautologia precisa sobreviver inclusive às duas situações em que trabalho e ganho não coincidem.\n\nAlternativa por alternativa:\nA) Errada: Trabalhar sem ganhar torna a bicondicional falsa. T e G ficam diferentes, o que contraria a exigência de equivalência.\nB) Errada: A frase ainda promete ganhar, o que pode ser falso. O caso T falso e G falso basta para desmentir o ganho garantido.\nC) Errada: Se trabalhar e não ganhar, as duas condicionais falham. T → G e sua contrapositiva ¬G → ¬T falham juntas nesse caso.\nD) Errada: Ganhar sem trabalhar viola a segunda condição. Com T falso e G verdadeiro, ¬T → ¬G apresenta V → F.\nE) Certa: Cada par cobre V e F e a conjunção fica V ∧ V. Cada evento é confrontado com o próprio complemento, sem depender do outro.",
      "fundamento": "Terceiro excluído\n\nA conjunção de duas tautologias continua verdadeira. Nenhuma relação causal entre T e G é necessária. Para toda proposição X, X ∨ ¬X é verdadeira.",
      "macete": "Agrupe cada afirmação com a própria negação.",
      "erroComum": "Supor que trabalhar garante renda por necessidade lógica.",
      "comoBancaPensa": "A plausibilidade econômica não garante verdade em todas as valorações."
    }
  },
  {
    "id": "PCPE-13335",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Tautologia",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2022,
    "origem": "CEBRASPE 2022, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "CE",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Uma frase afirmativa que possa ser classificada em verdadeira ou falsa é uma proposição. Para formular composições de proposições simples, a lógica matemática faz uso de alguns conectivos padronizados: a conjunção (e, indicada por ˄); a disjunção (ou, indicada por ˅); a condicional (se… então, indicada por →); e a bicondicional (se, e somente se, indicada por ↔). Também tem-se a negação, indicada por ¬, que age sobre uma proposição sozinha, negando seu sentido. Algumas sentenças, denominadas sentenças abertas, não são consideradas proposições porque seu valor-verdade depende de uma ou mais variáveis; elas podem ser transformadas em proposições pelo uso de um quantificador universal (para qualquer x) ou de um quantificador existencial (existe x).\n\nConsiderando essas informações, e que ℤ representa o conjunto dos números inteiros, julgue o item seguinte.\n\nA proposição [(p → r) ˄ (q → r)] → [r → (p ˅ q)] é sempre verdadeira, independentemente do valor-verdade das proposições p, q e r.",
    "gabarito": "E",
    "pegadinha": "termo-absoluto",
    "palavraChave": "a inversão da implicação",
    "cognitivo": {
      "motivo": "O “sempre” permite encerrar a prova assim que surgir uma linha falsa.",
      "palavraCritica": "a inversão da implicação"
    },
    "comentario": {
      "resolucao": "Errado. Tome p = q = F e r = V. As duas condições iniciais são verdadeiras, mas r → (p ∨ q) vale V → F. A expressão completa é falsa.\n\nAnálise do item:\nCalcule X = (p → r) ∧ (q → r) e Y = r → (p ∨ q). A seta só falha quando a primeira coluna intermediária é V e a segunda é F.\np q r | X | Y | X → Y\nV V V | V | V | V\nV V F | F | V | V\nV F V | V | V | V\nV F F | F | V | V\nF V V | V | V | V\nF V F | F | V | V\nF F V | V | F | F\nF F F | V | V | V\nAtribuições que refutam o “sempre”, na ordem p q r — F F V.\nNa penúltima linha, r é verdadeiro sem que p ou q precise ser verdadeiro. A recíproca acrescentaria uma exigência que as primeiras setas não trazem.",
      "fundamento": "Contraexemplo\n\nDuas condições suficientes para r não esgotam todas as maneiras de obter r. [(F → V) ∧ (F → V)] → [V → (F ∨ F)] = V → F = F.",
      "macete": "Para derrubar a seta interna da direita, comece exigindo r e descarte as duas possíveis causas.",
      "erroComum": "Ler as setas de ida como uma lista completa de causas possíveis.",
      "comoBancaPensa": "O “sempre” permite encerrar a prova assim que surgir uma linha falsa."
    }
  },
  {
    "id": "PCPE-13327",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Tautologia",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2022,
    "origem": "CEBRASPE 2022, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "CE",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Julgue o item a seguir, considerando que as proposições lógicas simples sejam representadas por letras maiúsculas e utilizem como conectivos lógicos os símbolos ˄ (conjunção), ˅ (disjunção), ⇒ (condicional) e ⇔ (bicondicional).\n\nA expressão (Q ˄ (P ⇒ Q)) ⇒ P ˅ Q é uma tautologia.",
    "gabarito": "C",
    "pegadinha": "termo-absoluto",
    "palavraChave": "a presença de Q nos dois blocos",
    "cognitivo": {
      "motivo": "A condição adicional estreita as hipóteses sem retirar a informação suficiente para concluir.",
      "palavraCritica": "a presença de Q nos dois blocos"
    },
    "comentario": {
      "resolucao": "Certo. Se Q é falsa, o antecedente inteiro é falso. Se Q é verdadeira, a disjunção final é verdadeira. Não sobra caso com V → F.\n\nAnálise do item:\nCalcule X = Q ∧ (P → Q) e Y = P ∨ Q. A seta só falha quando a primeira coluna intermediária é V e a segunda é F.\nP Q | X | Y | X → Y\nV V | V | V | V\nV F | F | V | V\nF V | V | V | V\nF F | F | F | V\nTodas as combinações dão V na última coluna.\nCompare as duas linhas com Q falso. Mesmo na linha em que o resultado P ∨ Q também é falso, a seta parte de F e por isso continua verdadeira.",
      "fundamento": "Adição disjuntiva\n\nAo simplificar uma conjunção verdadeira, qualquer uma das parcelas pode ser usada separadamente. Aqui basta Q. Q ∧ (P → Q) implica Q, e Q implica P ∨ Q.",
      "macete": "Cubra o parêntese P ⇒ Q e procure a letra que reaparece depois da seta principal.",
      "erroComum": "Tentar provar P quando o consequente só pede uma das parcelas.",
      "comoBancaPensa": "A condição adicional estreita as hipóteses sem retirar a informação suficiente para concluir."
    }
  },
  {
    "id": "PCPE-15032",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Equivalências lógicas",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2021,
    "origem": "CEBRASPE 2021, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "CE",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Com relação a lógica proposicional, julgue o item a seguir.\n\nUma tautologia é uma proposição composta em que seu valor lógico será sempre verdadeiro, independentemente do valor lógico das proposições que a estruturam. Nesse sentido, considerando-se p e q como proposições, a proposição composta p ∧ q ↔ ~(p → ~q) é uma tautologia.",
    "gabarito": "C",
    "pegadinha": "termo-absoluto",
    "palavraChave": "a negação da condicional",
    "cognitivo": {
      "motivo": "A banca usa a seta dupla para perguntar se dois cálculos produzem a mesma coluna.",
      "palavraCritica": "a negação da condicional"
    },
    "comentario": {
      "resolucao": "Certo. Negue p → ¬q mantendo p e negando ¬q. O resultado é p ∧ q, exatamente o lado esquerdo.\n\nAnálise do item:\nCalcule X = p ∧ q e Y = ¬(p → ¬q). A bicondicional aceita tanto V com V quanto F com F. Procure duas colunas diferentes na mesma linha.\np q | X | Y | X ↔ Y\nV V | V | V | V\nV F | F | F | V\nF V | F | F | V\nF F | F | F | V\nTodas as combinações dão V na última coluna.\nA primeira linha dá V dos dois lados. Nas outras três, as duas expressões internas dão F. A coluna final compara esses resultados e registra quatro coincidências.",
      "fundamento": "Dupla negação\n\nUma implicação só falha com antecedente verdadeiro e consequente falso. Quando o consequente é ¬q, sua falsidade exige q verdadeiro. ¬(p → ¬q) ≡ p ∧ ¬¬q ≡ p ∧ q.",
      "macete": "Circule os dois sinais que passam a atuar sobre q depois de eliminar a seta.",
      "erroComum": "Trocar a negação de toda a implicação pela negação apenas do antecedente.",
      "comoBancaPensa": "A banca usa a seta dupla para perguntar se dois cálculos produzem a mesma coluna."
    }
  },
  {
    "id": "PCPE-15352",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Tautologia",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2020,
    "origem": "CEBRASPE 2020, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "CE",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Considere que as seguintes proposições sejam verdadeiras.\n\nP: “Se o processo foi relatado e foi assinado, então ele foi discutido em reunião”.\nQ: “Se o processo não foi relatado, então ele não foi assinado”.\n\nCom base nessas informações, julgue o item a seguir.\n\nO valor lógico da proposição Q → (P ∨ Q) é sempre verdadeiro.",
    "gabarito": "C",
    "pegadinha": "termo-absoluto",
    "palavraChave": "a adição disjuntiva",
    "cognitivo": {
      "motivo": "A palavra “sempre” pede uma garantia estrutural que continua valendo fora do caso narrado.",
      "palavraCritica": "a adição disjuntiva"
    },
    "comentario": {
      "resolucao": "Certo. A conclusão contém a própria condição Q. Se Q vale V, P ∨ Q vale V. Se Q vale F, a implicação é verdadeira por antecedente falso.\n\nAnálise do item:\nCalcule X = Q e Y = P ∨ Q. A seta só falha quando a primeira coluna intermediária é V e a segunda é F.\nP Q | X | Y | X → Y\nV V | V | V | V\nV F | F | V | V\nF V | V | V | V\nF F | F | F | V\nTodas as combinações dão V na última coluna.\nA última linha é o teste mais exigente. Nem P nem Q ocorre, mas também não foi satisfeita a hipótese que exigiria pelo menos um deles.",
      "fundamento": "Implicação material\n\nA disjunção inclusiva de uma proposição com sua negação cobre os dois valores possíveis. P não restringe essa cobertura. Q → (P ∨ Q) ≡ ¬Q ∨ P ∨ Q ≡ V.",
      "macete": "Substitua as histórias dos processos por duas fichas P e Q. Qual ficha aparece dos dois lados?",
      "erroComum": "Gastar tempo deduzindo se o processo chegou a ser assinado.",
      "comoBancaPensa": "A palavra “sempre” pede uma garantia estrutural que continua valendo fora do caso narrado."
    }
  },
  {
    "id": "PCPE-15379",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Tautologia",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2018,
    "origem": "CEBRASPE 2018, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "CE",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "A respeito de lógica proposicional, julgue o item que se segue.\n\nSe P, Q e R forem proposições simples e se ~R indicar a negação da proposição R, então, independentemente dos valores lógicos V = verdadeiro ou F = falso de P, Q e R, a proposição P→Q ∨(~R) será sempre V.",
    "gabarito": "E",
    "pegadinha": "termo-absoluto",
    "palavraChave": "a disjunção falsa",
    "cognitivo": {
      "motivo": "A diferença entre R e ¬R seleciona uma única linha entre oito.",
      "palavraCritica": "a disjunção falsa"
    },
    "comentario": {
      "resolucao": "Errado. Faça Q falsa e R verdadeira. Assim, Q ∨ ¬R vale F. Com P verdadeira, a condicional falha.\n\nAnálise do item:\nCalcule X = P e Y = Q ∨ ¬R. A seta só falha quando a primeira coluna intermediária é V e a segunda é F.\nP Q R | X | Y | X → Y\nV V V | V | V | V\nV V F | V | V | V\nV F V | V | F | F\nV F F | V | V | V\nF V V | F | V | V\nF V F | F | V | V\nF F V | F | F | V\nF F F | F | V | V\nAtribuições que refutam o “sempre”, na ordem P Q R — V F V.\nNote que inverter apenas R na linha de falha já resolve o problema. Com R falso, o termo negado passa a garantir o consequente.",
      "fundamento": "Contraexemplo\n\nNegar R inverte seu valor antes de calcular o “ou”. Para anular a disjunção, as duas parcelas precisam ser falsas. V → (F ∨ ¬V) = V → F = F.",
      "macete": "Construa o contraexemplo de trás para a frente, começando pelo resultado desejado F.",
      "erroComum": "Atribuir F a R ao tentar zerar a parcela que já vem negada.",
      "comoBancaPensa": "A diferença entre R e ¬R seleciona uma única linha entre oito."
    }
  },
  {
    "id": "PCPE-15378",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Tautologia",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2018,
    "origem": "CEBRASPE 2018, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "CE",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "As proposições P, Q e R a seguir referem-se a um ilícito penal envolvendo João, Carlos, Paulo e Maria:\n\nP: “João e Carlos não são culpados”.\nQ: “Paulo não é mentiroso”.\nR: “Maria é inocente”.\n\nConsiderando que ~X representa a negação da proposição X, julgue o item a seguir.\n\nIndependentemente de quem seja culpado, a proposição {P → (~Q)} → {Q V [(~Q) V R]} será sempre verdadeira, isto é, será uma tautologia.",
    "gabarito": "C",
    "pegadinha": "termo-absoluto",
    "palavraChave": "o terceiro excluído",
    "cognitivo": {
      "motivo": "Os nomes escondem uma redundância lógica que independe dos fatos do caso.",
      "palavraCritica": "o terceiro excluído"
    },
    "comentario": {
      "resolucao": "Certo. No consequente, reagrupe Q ∨ (¬Q ∨ R). O par Q ∨ ¬Q garante V, qualquer que seja R.\n\nAnálise do item:\nCalcule X = P → ¬Q e Y = Q ∨ (¬Q ∨ R). A seta só falha quando a primeira coluna intermediária é V e a segunda é F.\nP Q R | X | Y | X → Y\nV V V | F | V | V\nV V F | F | V | V\nV F V | V | V | V\nV F F | V | V | V\nF V V | V | V | V\nF V F | V | V | V\nF F V | V | V | V\nF F F | V | V | V\nTodas as combinações dão V na última coluna.\nMesmo quando a primeira seta é falsa, o bloco final permanece verdadeiro. A relação entre os dois blocos não depende de determinar a culpa de ninguém.",
      "fundamento": "Associatividade\n\nA troca de parênteses em uma cadeia de disjunções preserva o resultado. Uma parcela verdadeira basta para toda a cadeia. Q ∨ (¬Q ∨ R) ≡ (Q ∨ ¬Q) ∨ R ≡ V.",
      "macete": "Leia primeiro o bloco sobre Paulo e Maria e procure um par de opostos.",
      "erroComum": "Procurar um culpado para descobrir o valor de P antes de examinar a conclusão.",
      "comoBancaPensa": "Os nomes escondem uma redundância lógica que independe dos fatos do caso."
    }
  },
  {
    "id": "PCPE-15377",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Leis de De Morgan",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2018,
    "origem": "CEBRASPE 2018, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "CE",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Julgue o item que segue, a respeito de lógica proposicional.\n\nSe P e Q forem proposições simples, então a proposição ¬[P ∨ (¬Q)] ↔ [(¬P) ∧ Q] é uma tautologia.",
    "gabarito": "C",
    "pegadinha": "termo-absoluto",
    "palavraChave": "a lei de De Morgan",
    "cognitivo": {
      "motivo": "A equivalência depende de duas operações sucessivas, a troca de conectivo e a simplificação dos sinais.",
      "palavraCritica": "a lei de De Morgan"
    },
    "comentario": {
      "resolucao": "Certo. A negação externa troca o ou por e e nega cada parcela. A segunda parcela já era ¬Q, por isso volta a Q.\n\nAnálise do item:\nCalcule X = ¬(P ∨ ¬Q) e Y = ¬P ∧ Q. A bicondicional aceita tanto V com V quanto F com F. Procure duas colunas diferentes na mesma linha.\nP Q | X | Y | X ↔ Y\nV V | F | F | V\nV F | F | F | V\nF V | V | V | V\nF F | F | F | V\nTodas as combinações dão V na última coluna.\nSó a terceira linha satisfaz as duas expressões internas. Nela, P é falso e Q é verdadeiro, por isso as duas parcelas do “ou” negado falham juntas.",
      "fundamento": "De Morgan\n\nA negação de uma disjunção exige a falsidade simultânea de suas parcelas. Duas negações consecutivas se cancelam. ¬(P ∨ ¬Q) ≡ ¬P ∧ ¬¬Q ≡ ¬P ∧ Q.",
      "macete": "Imagine que os dois termos dentro dos colchetes precisam falhar. Qual valor derruba ¬Q?",
      "erroComum": "Conservar o conectivo “ou” ao distribuir a negação externa.",
      "comoBancaPensa": "A equivalência depende de duas operações sucessivas, a troca de conectivo e a simplificação dos sinais."
    }
  },
  {
    "id": "PCPE-15371",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Tautologia",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2018,
    "origem": "CEBRASPE 2018, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "CE",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Julgue o seguinte item, relativo à lógica proposicional e à lógica de argumentação.\n\nSe P e Q são proposições simples, então a proposição [P → Q] ∧ P é uma tautologia, isto é, independentemente dos valores lógicos V ou F atribuídos a P e Q, o valor lógico de [P → Q] ∧ P será sempre V.",
    "gabarito": "E",
    "pegadinha": "termo-absoluto",
    "palavraChave": "a conjunção externa",
    "cognitivo": {
      "motivo": "Falta a seta que levaria das premissas à conclusão do modus ponens.",
      "palavraCritica": "a conjunção externa"
    },
    "comentario": {
      "resolucao": "Errado. Quando P é falsa, a condicional é verdadeira, mas a conjunção ainda exige P. O valor final é F.\n\nAnálise do item:\nCalcule X = P → Q e Y = P. O resultado exige duas entradas verdadeiras. Uma única entrada falsa derruba a conjunção.\nP Q | X | Y | X ∧ Y\nV V | V | V | V\nV F | F | V | F\nF V | V | F | F\nF F | V | F | F\nAtribuições que refutam o “sempre”, na ordem P Q — V F, F V, F F.\nHá uma linha verdadeira e três falsas. A fórmula é uma contingência. A existência da primeira linha impede classificá-la também como contradição.",
      "fundamento": "Absorção por distributividade\n\nA conjunção distribui-se sobre a disjunção. Uma parcela contraditória pode ser retirada do “ou” sem afetar a outra. (¬P ∨ Q) ∧ P ≡ (¬P ∧ P) ∨ (Q ∧ P) ≡ P ∧ Q.",
      "macete": "Teste a letra que aparece sozinha depois do “e” antes de abrir os colchetes.",
      "erroComum": "Confundir uma regra de inferência válida com uma fórmula sempre verdadeira.",
      "comoBancaPensa": "Falta a seta que levaria das premissas à conclusão do modus ponens."
    }
  },
  {
    "id": "PCPE-15368",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Equivalências lógicas",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2018,
    "origem": "CEBRASPE 2018, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "CE",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Julgue o item seguinte, relativo à lógica proposicional e de argumentação.\n\nSe P e Q são proposições lógicas simples, então a proposição composta S = [P → Q] ↔ [Q ∨ (~P)] é uma tautologia, isto é, independentemente dos valores lógicos V ou F atribuídos a P e Q, o valor lógico de S será sempre V.",
    "gabarito": "C",
    "pegadinha": "termo-absoluto",
    "palavraChave": "a equivalência da condicional",
    "cognitivo": {
      "motivo": "A troca de ordem dificulta reconhecer a forma disjuntiva da condicional.",
      "palavraCritica": "a equivalência da condicional"
    },
    "comentario": {
      "resolucao": "Certo. Elimine a seta usando ¬P ∨ Q. A ordem dos termos de uma disjunção pode ser trocada livremente.\n\nAnálise do item:\nCalcule X = P → Q e Y = Q ∨ ¬P. A bicondicional aceita tanto V com V quanto F com F. Procure duas colunas diferentes na mesma linha.\nP Q | X | Y | X ↔ Y\nV V | V | V | V\nV F | F | F | V\nF V | V | V | V\nF F | V | V | V\nTodas as combinações dão V na última coluna.\nNa segunda linha, P é verdadeiro e Q é falso. A condicional e a disjunção falham ao mesmo tempo. A igualdade entre os dois resultados mantém a bicondicional verdadeira.",
      "fundamento": "Comutatividade\n\nUma disjunção tem o mesmo valor quando seus termos trocam de posição. A seta, ao contrário, tem direção. P → Q ≡ ¬P ∨ Q ≡ Q ∨ ¬P.",
      "macete": "Compare as situações de falha de cada lado. Em ambos, procure cobrança de Q quando P ocorre.",
      "erroComum": "Negar Q só porque ele passou a ocupar a primeira posição.",
      "comoBancaPensa": "A troca de ordem dificulta reconhecer a forma disjuntiva da condicional."
    }
  },
  {
    "id": "PCPE-15353",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Tautologia",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2018,
    "origem": "CEBRASPE 2018, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "CE",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Considere as proposições P e Q a seguir.\n\nP: Todo processo que tramita no tribunal A ou é enviado para tramitar no tribunal B ou no tribunal C. \nQ: Todo processo que tramita no tribunal C é enviado para tramitar no tribunal B.\n\nA partir dessas proposições, julgue o item seguinte.\n\nA proposição ¬P → [P → Q], em que ¬P denota a negação da proposição P, é uma tautologia, isto é, todos os elementos de sua tabela-verdade são V (verdadeiro).",
    "gabarito": "C",
    "pegadinha": "termo-absoluto",
    "palavraChave": "os antecedentes opostos",
    "cognitivo": {
      "motivo": "As histórias dos tribunais não impõem nenhuma conta com conjuntos para resolver a fórmula.",
      "palavraCritica": "os antecedentes opostos"
    },
    "comentario": {
      "resolucao": "Certo. Se P é verdadeira, ¬P é falsa e a seta externa já vale V. Se P é falsa, P → Q é verdadeira, garantindo o consequente.\n\nAnálise do item:\nCalcule X = ¬P e Y = P → Q. A seta só falha quando a primeira coluna intermediária é V e a segunda é F.\nP Q | X | Y | X → Y\nV V | F | V | V\nV F | F | F | V\nF V | V | V | V\nF F | V | V | V\nTodas as combinações dão V na última coluna.\nTentar falsificar a expressão produz um conflito. A hipótese externa exigiria P falso, enquanto a falha da seta interna exigiria P verdadeiro.",
      "fundamento": "Eliminação das setas\n\nCada seta pode ser substituída pela disjunção entre a negação de sua hipótese e sua conclusão. Na externa surge ¬¬P. ¬P → (P → Q) ≡ P ∨ ¬P ∨ Q ≡ V.",
      "macete": "Tente exigir simultaneamente ¬P na entrada e a falha da seta interna.",
      "erroComum": "Usar a mesma hipótese para as duas setas apesar dos sinais opostos.",
      "comoBancaPensa": "As histórias dos tribunais não impõem nenhuma conta com conjuntos para resolver a fórmula."
    }
  },
  {
    "id": "PCPE-11212",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Tautologia",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2017,
    "origem": "CEBRASPE 2017, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "CE",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "A respeito de proposições lógicas, julgue o item a seguir.\n\nSe P e Q forem proposições simples, então a proposição composta Q∨(Q→P) é uma tautologia.",
    "gabarito": "C",
    "pegadinha": "termo-absoluto",
    "palavraChave": "o par complementar",
    "cognitivo": {
      "motivo": "A mesma letra desempenha dois papéis que impedem a falsidade simultânea das parcelas.",
      "palavraCritica": "o par complementar"
    },
    "comentario": {
      "resolucao": "Certo. Se Q é verdadeira, a primeira parcela basta. Se Q é falsa, a condicional Q → P é verdadeira.\n\nAnálise do item:\nCalcule X = Q e Y = Q → P. O “ou” inclusivo só falha quando as duas entradas são falsas ao mesmo tempo.\nP Q | X | Y | X ∨ Y\nV V | V | V | V\nV F | F | V | V\nF V | V | F | V\nF F | F | V | V\nTodas as combinações dão V na última coluna.\nA seta interna só falha na terceira linha, com Q verdadeiro e P falso. É justamente nessa linha que a parcela isolada Q já assegura o resultado.",
      "fundamento": "Terceiro excluído\n\nUma proposição ou seu complemento cobre todos os casos. Aqui o complemento aparece ao expandir a implicação interna. Q ∨ (Q → P) ≡ Q ∨ ¬Q ∨ P ≡ V.",
      "macete": "Ao testar Q falso, releia o papel que Q exerce dentro do parêntese.",
      "erroComum": "Exigir P verdadeiro para aceitar uma condicional de antecedente falso.",
      "comoBancaPensa": "A mesma letra desempenha dois papéis que impedem a falsidade simultânea das parcelas."
    }
  },
  {
    "id": "PCPE-64083",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Leis de De Morgan",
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
    "enunciado": "P: “O adversário tentou desgastar o candidato, mas a artilharia contra ele não teve sucesso.”\n\nAssinale a opção que apresenta uma negação da proposição P.",
    "alternativas": [
      "O adversário não tentou desgastar o candidato ou a artilharia contra ele teve sucesso.",
      "O adversário não tentou desgastar o candidato, mas a artilharia contra ele teve sucesso.",
      "Se a artilharia contra o candidato não teve sucesso, o adversário tentou desgastá-lo.",
      "Se o adversário não tentou desgastar o candidato, então a artilharia contra ele não teve sucesso.",
      "O adversário tentou não desgastar o candidato, mas a artilharia contra ele teve sucesso."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "mas",
    "cognitivo": {
      "motivo": "O contraste retórico não altera a tabela da conjunção.",
      "palavraCritica": "mas"
    },
    "comentario": {
      "resolucao": "A. A frase afirma tentativa T e ausência de sucesso ¬S. Basta que a tentativa não tenha ocorrido ou que tenha havido sucesso para refutar a conjunção.\n\nO “mas” acrescenta contraste retórico e funciona como “e” no cálculo. Teste T falso e S falso. A declaração de origem cai porque não houve tentativa, mesmo sem sucesso da artilharia. A negação precisa aceitar esse caso.\n\nAlternativa por alternativa:\nA) Certa: ¬T ∨ S é a negação pedida. Também aceita a tentativa bem-sucedida, que derruba a segunda parcela original.\nB) Errada: Exige as duas mudanças simultâneas. Falha no teste porque exige sucesso mesmo sem tentativa.\nC) Errada: ¬S → T equivale a S ∨ T e admite a frase original. Quando T vale V e S vale F, tanto a opção como a frase original valem V.\nD) Errada: ¬T → ¬S equivale a T ∨ ¬S e admite a frase original. Uma frase e sua negação jamais poderiam ser verdadeiras juntas.\nE) Errada: Tentar evitar desgaste difere de não tentar desgastar. Além disso, exige sucesso. A intenção de evitar um resultado acrescenta uma ação que o contraexemplo dispensa.",
      "fundamento": "De Morgan\n\nNegar que dois fatos ocorram juntos equivale a permitir a falha de qualquer um deles. ¬(T ∧ ¬S) ≡ ¬T ∨ S.",
      "macete": "Leia “mas” como “e” antes de negar.",
      "erroComum": "Manter a conjunção depois de negar as parcelas.",
      "comoBancaPensa": "O contraste retórico não altera a tabela da conjunção."
    }
  },
  {
    "id": "PCPE-65965",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica de primeira ordem",
    "subassunto": "Quantificadores",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "CEBRASPE 2026, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.55,
    "enunciado": "P: “Existe pelo menos uma unidade de atendimento da secretaria da fazenda em que todos os servidores são auditores fiscais ou assistentes de arrecadação.”\n\n \n\nAssinale a opção em que é apresentada a negação lógica da proposição P precedente.",
    "alternativas": [
      "Em todas as unidades de atendimento da secretaria da fazenda, existe pelo menos um servidor que é auditor fiscal e não é assistente de arrecadação.",
      "Em todas as unidades de atendimento da secretaria da fazenda, existe pelo menos um servidor que não é auditor fiscal ou não é assistente de arrecadação.",
      "Em todas as unidades de atendimento da secretaria da fazenda, existe pelo menos um servidor que é auditor fiscal ou assistente de arrecadação.",
      "Em todas as unidades de atendimento da secretaria da fazenda, existe pelo menos um servidor que não é auditor fiscal e assistente de arrecadação.",
      "Em todas as unidades de atendimento da secretaria da fazenda, existe pelo menos um servidor que não é auditor fiscal e não é assistente de arrecadação."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "em todas as unidades",
    "cognitivo": {
      "motivo": "A exceção deve existir em cada unidade, podendo ser uma pessoa diferente em cada uma.",
      "palavraCritica": "em todas as unidades"
    },
    "comentario": {
      "resolucao": "E. Para impedir que uma unidade tenha só servidores dos dois cargos, encontre em cada unidade alguém fora de ambos.\n\nTrabalhe de fora para dentro. Primeiro elimine a possibilidade de uma unidade inteiramente adequada. Depois procure, em cada unidade, um servidor fora da união dos dois cargos. O servidor que serve de exemplo pode mudar de uma unidade para outra.\n\nAlternativa por alternativa:\nA) Errada: O servidor descrito ainda é auditor. O cargo de auditor já o inclui na união.\nB) Errada: Quem só é auditor já satisfaz “não é assistente”, mas pertence ao grupo permitido. O “ou” deixa passar uma pessoa que só exerça um dos dois cargos.\nC) Errada: Exige um integrante do grupo permitido. Encontrar alguém dentro da união não demonstra que outro esteja fora.\nD) Errada: Um assistente ainda está no grupo. Mesmo sem ser auditor, o servidor ainda satisfaz a segunda condição.\nE) Certa: Em cada unidade há alguém que não exerce nenhum dos dois cargos. A dupla exclusão fornece a testemunha que impede a universal em cada unidade.",
      "fundamento": "Negação de quantificadores\n\nAo negar uma existência, exige-se que todas as unidades falhem no teste. Em cada uma basta uma testemunha da falha. ¬∃u ∀s (A ∨ B) ≡ ∀u ∃s (¬A ∧ ¬B), com s restrito aos servidores de u.",
      "macete": "Troque existe por todo, todo por existe e só então negue o predicado.",
      "erroComum": "Trocar os quantificadores e esquecer De Morgan.",
      "comoBancaPensa": "A exceção deve existir em cada unidade, podendo ser uma pessoa diferente em cada uma."
    }
  },
  {
    "id": "PCPE-62905",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Negação de proposições",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2025,
    "origem": "CEBRASPE 2025, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "A partir do texto, assinale a opção que apresenta, corretamente, a negação da proposição expressa por João.",
    "alternativas": [
      "Como bife cozido e bem passado.",
      "Só não como bife cozido ou bem passado.",
      "Não como bife nem cozido nem bem passado.",
      "O bife não estava cozido, nem estava bem passado, mas o comi.",
      "Como bife cozido ou bem passado."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "só como",
    "cognitivo": {
      "motivo": "A posição de “só” determina o sentido da seta.",
      "palavraCritica": "só como"
    },
    "comentario": {
      "resolucao": "D. João impõe uma condição necessária. Se come o bife, ele deve ser cozido ou bem passado. O contraexemplo é comer sem atender a nenhuma condição.\n\nEscreva C para comer, Z para cozido e B para bem passado. A expressão “só” restringe o que pode ser comido. Não obriga João a comer um bife por estar cozido. Para violar a restrição, é indispensável que ele de fato coma.\n\nAlternativa por alternativa:\nA) Errada: Comer com os dois atributos respeita a regra. A disjunção admite inclusive as duas características ao mesmo tempo.\nB) Errada: Muda a restrição sem relatar consumo fora das condições. Uma nova regra de preferência não comprova que houve uma refeição proibida.\nC) Errada: Recusar os tipos citados não prova ter comido outro. Com C falso a implicação inicial fica verdadeira.\nD) Certa: Confirma o consumo e afasta os dois atributos. Com C verdadeiro e Z e B falsos, a seta tem saída falsa.\nE) Errada: Descreve consumo permitido. Uma característica permitida já torna verdadeiro o consequente.",
      "fundamento": "Negação da implicação\n\nUma condição necessária deve ocorrer sempre que a ação ocorrer. A falta de uma entre duas opções permitidas ainda deixa a outra disponível. ¬[C → (Z ∨ B)] ≡ C ∧ ¬Z ∧ ¬B.",
      "macete": "Procure uma refeição que viole a regra.",
      "erroComum": "Ler “só como” como promessa de comer todo bife adequado.",
      "comoBancaPensa": "A posição de “só” determina o sentido da seta."
    },
    "textoApoio": "João foi jantar na casa de amigos e, ao perceber que seria servido bife, proferiu a seguinte afirmação: “Só como bife cozido ou bem passado.”"
  },
  {
    "id": "PCPE-64354",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Equivalências lógicas",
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
    "enunciado": "Assinale a opção em que é corretamente apresentada uma proposição que é logicamente equivalente à proposição “Se não há débito fiscal, então não há cobrança.”.",
    "alternativas": [
      "Há débito fiscal e há cobrança.",
      "Há débito fiscal ou não há cobrança.",
      "Não há débito fiscal ou não há cobrança.",
      "Não há débito fiscal e não há cobrança.",
      "Não há débito fiscal ou há cobrança."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "não há débito",
    "cognitivo": {
      "motivo": "A banca usa duas negativas para testar qual termo muda na conversão.",
      "palavraCritica": "não há débito"
    },
    "comentario": {
      "resolucao": "B. Escreva D para débito e C para cobrança. A condição é ¬D. Negá-la na conversão para disjunção produz D.\n\nA cobrança sem débito é o único cenário que desmente a regra. Use esse cenário para eliminar opções permissivas e depois confira se a fórmula restante conserva os três cenários permitidos, inclusive débito sem cobrança.\n\nAlternativa por alternativa:\nA) Errada: D ∧ C exclui o caso sem débito e sem cobrança, aceito no original. Ela exige simultaneamente dois fatos que a condição não impõe.\nB) Certa: D ∨ ¬C só falha quando há cobrança sem débito. Quando D vale F e C vale V, ambas as parcelas caem.\nC) Errada: ¬D ∨ ¬C aceita cobrança sem débito. Com D falso, o primeiro termo esconde justamente a cobrança indevida.\nD) Errada: Obriga a inexistência dos dois fatos. Basta existir débito sem cobrança para essa conjunção ficar falsa e a regra original continuar verdadeira.\nE) Errada: ¬D ∨ C exige cobrança quando há débito, o que não foi afirmado. Com D verdadeiro e C falso as duas parcelas caem sem violar a regra inicial.",
      "fundamento": "Implicação material\n\nA identidade X → Y ≡ ¬X ∨ Y vale inclusive quando X já contém uma negação. ¬D → ¬C ≡ ¬¬D ∨ ¬C ≡ D ∨ ¬C.",
      "macete": "Negue o antecedente inteiro.",
      "erroComum": "Esquecer a dupla negação.",
      "comoBancaPensa": "A banca usa duas negativas para testar qual termo muda na conversão."
    }
  },
  {
    "id": "PCPE-62903",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica de primeira ordem",
    "subassunto": "Quantificadores",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "CEBRASPE 2026, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 60,
    "probReaparecer": 0.6,
    "enunciado": "Considere as funções a seguir.\n\nservidor(x) = 'x é servidor público'\neconomista(x) = 'x estudou economia'\n\nA partir das informações precedentes, assinale a opção que corresponde ao significado, em língua natural, da expressão ∃! x, (servidor(x) ^ ~economista(x)).",
    "alternativas": [
      "Existe pelo menos um servidor público que estudou economia.",
      "Existe pelo menos um servidor público que não estudou economia.",
      "Existe um único servidor público que não estudou economia.",
      "Nenhum servidor público não estudou economia.",
      "Todos os servidores públicos não estudaram economia."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "∃!",
    "cognitivo": {
      "motivo": "A função economista recebe o significado dado no enunciado.",
      "palavraCritica": "∃!"
    },
    "comentario": {
      "resolucao": "C. O ponto de exclamação exige exatamente um indivíduo com as duas propriedades, ser servidor e não ter estudado economia.\n\nImagine dois servidores que nunca estudaram economia. Uma afirmação puramente existencial continua verdadeira, mas a fórmula com exclamação passa a ser falsa. Agora retire ambos. Uma negativa universal pode valer mesmo quando falta a pessoa exigida.\n\nAlternativa por alternativa:\nA) Errada: Inverte o predicado sobre economia. Um servidor que estudou não satisfaz a propriedade negada.\nB) Errada: Admite vários servidores nessa condição. A leitura “pelo menos um” passa no teste dos dois servidores.\nC) Certa: Preserva unicidade e negação. As duas exigências descartam tanto zero quanto duas testemunhas.\nD) Errada: Exclui justamente a testemunha exigida. Sem nenhum exemplo, a parte existencial falha.\nE) Errada: Estende a característica a todos sem garantir unicidade. Uma afirmação sobre todos não fixa em um o tamanho do grupo.",
      "fundamento": "Existência única\n\nA existência única combina pelo menos uma testemunha e no máximo uma testemunha. F reúne simultaneamente as duas propriedades. ∃!x F(x) ≡ ∃x [F(x) ∧ ∀y (F(y) → y = x)].",
      "macete": "Leia ∃! como “existe exatamente um”.",
      "erroComum": "Confundir ao menos um com um único.",
      "comoBancaPensa": "A função economista recebe o significado dado no enunciado."
    }
  },
  {
    "id": "PCPE-7307",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Número de linhas da tabela-verdade",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2023,
    "origem": "CEBRASPE 2023, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 60,
    "probReaparecer": 0.6,
    "enunciado": "Considerando a sentença apresentada no texto CB1A3 e que Pedro seja um dos elementos do conjunto V, assinale a opção em que é corretamente apresentado o número de linhas da tabela-verdade da proposição P(Pedro).",
    "alternativas": [
      "2.",
      "32.",
      "4.",
      "8.",
      "16."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "Linhas da tabela-verdade",
    "cognitivo": {
      "motivo": "O comando pede o total de combinações de entrada. Cada uma das 3 afirmações recebe um valor mesmo quando a coluna final já pode ser determinada.",
      "palavraCritica": "Linhas da tabela-verdade"
    },
    "comentario": {
      "resolucao": "D. Separe os 3 componentes distintos (Pedro é pego em flagrante / há determinação judicial contra Pedro / Pedro será preso). Cada componente pode assumir V ou F. Portanto, 2^3 = 8 linhas.\n\nAtribua uma coluna a cada componente na ordem indicada. Ao alternar o último valor, você obtém dois finais para cada início possível. As combinações são VVV, VVF, VFV, VFF, FVV, FVF, FFV, FFF. Uma negação inverte uma coluna existente. Ela não cria outra escolha independente.\n\nAlternativa por alternativa:\nA) Errada: 2 linhas correspondem a 1 proposição simples. Essa contagem omite 2 em relação às 3 identificadas. O cálculo dessa opção é 2^1 = 2.\nB) Errada: 32 linhas correspondem a 5 proposições simples. Essa contagem acrescenta 2 em relação às 3 identificadas. O cálculo dessa opção é 2^5 = 32.\nC) Errada: 4 linhas correspondem a 2 proposições simples. Essa contagem omite 1 em relação às 3 identificadas. O cálculo dessa opção é 2^2 = 4.\nD) Certa: As 3 proposições admitem 8 combinações de V e F. O cálculo dessa opção é 2^3 = 8.\nE) Errada: 16 linhas correspondem a 4 proposições simples. Essa contagem acrescenta 1 em relação às 3 identificadas. O cálculo dessa opção é 2^4 = 16.",
      "fundamento": "Princípio multiplicativo\n\nPara n proposições simples distintas há 2ⁿ atribuições, pois cada sequência parcial admite dois prolongamentos. Cada nova variável dobra o total de valorações. Para este item, 2 × 2 × 2 = 8.",
      "macete": "Marque uma letra por afirmação distinta e duplique o total a cada letra nova.",
      "erroComum": "Contar Pedro como quarta variável após substituir x.",
      "comoBancaPensa": "O comando pede o total de combinações de entrada. Cada uma das 3 afirmações recebe um valor mesmo quando a coluna final já pode ser determinada."
    },
    "textoApoio": "Na sentença aberta P(x), a seguir apresentada, x corresponde a um indivíduo tomado no conjunto universo V.\n\nP(x): Se for pego em flagrante delito ou houver determinação judicial contra si, x será preso."
  },
  {
    "id": "PCPE-16002",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica de primeira ordem",
    "subassunto": "Sentenças abertas",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2022,
    "origem": "CEBRASPE 2022, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "CE",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "P: “Se me mandou mensagem, meu filho lembrou-se de mim e quer ser lembrado por mim”.\n\nConsiderando a proposição P apresentada, julgue o item seguinte.\n\nNa proposição P, permitindo-se variar, em certo conjunto de pessoas, o sujeito e o objeto de cada verbo de suas proposições simples constituintes, tem-se uma sentença aberta, que também pode ser expressa por quem mandou mensagem, lembrou-se e quer ser lembrado.",
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "a variável livre",
    "cognitivo": {
      "motivo": "A instrução de variar os participantes muda o estatuto lógico da frase inicialmente fechada.",
      "palavraCritica": "a variável livre"
    },
    "comentario": {
      "resolucao": "Certo. Ao substituir as pessoas fixas por x e y, o resultado passa a depender de quem enviou a mensagem e de quem a recebeu. A leitura de “quem” aqui mantém os referentes em aberto.\n\nAnálise do item:\nFixe y como destinatário e tome x como remetente. Se Ana escreveu a Bia, lembrou dela e deseja ser lembrada por ela, o teste dá V → (V ∧ V), que vale V. Se Caio escreveu a Bia e se lembrou dela, mas não deseja ser lembrado, dá V → (V ∧ F), que vale F. Os dois pares podem coexistir no mesmo domínio. Enquanto x e y ficam livres, não há uma resposta única.",
      "fundamento": "Sentença aberta\n\nUm predicado com variáveis livres só recebe valor determinado em uma interpretação depois de fixar os referentes ou fechar as variáveis por quantificação. M(x,y) → [L(x,y) ∧ D(x,y)], com D representando o desejo de x de ser lembrado por y.",
      "macete": "Pergunte de quem partiu a mensagem e a quem se refere “mim”.",
      "erroComum": "Interpretar automaticamente o pronome “quem” como quantificador universal explícito.",
      "comoBancaPensa": "A instrução de variar os participantes muda o estatuto lógico da frase inicialmente fechada."
    }
  },
  {
    "id": "PCPE-21646",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica de primeira ordem",
    "subassunto": "Quantificadores",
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
    "enunciado": "Considere a seguinte proposição categórica O.\n\nO: “Nem todo carneiro é dócil”.\n\nConsiderando que x pertença ao conjunto T de todos os animais do mundo, que C(x) represente simbolicamente a propriedade “x é carneiro” e que D(x) represente simbolicamente a propriedade “x é dócil”, assinale a opção que apresenta uma representação simbólica correta da proposição O na linguagem da lógica de primeira ordem.",
    "alternativas": [
      "∀x (C(x) → ¬D(x))",
      "∀x (C(x) → D(x))",
      "¬∃x (C(x) Λ D(x))",
      "∃x (C(x) Λ ¬D(x))",
      "∃x (C(x) Λ D(x))"
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "nem todo",
    "cognitivo": {
      "motivo": "Um rebanho misto satisfaz a frase e derruba A e C.",
      "palavraCritica": "nem todo"
    },
    "comentario": {
      "resolucao": "D. Para refutar “todo carneiro é dócil”, basta um animal que seja carneiro e não seja dócil.\n\nImagine dois carneiros, um dócil e outro agressivo. A frase universal já é falsa. Logo, sua negação tem de ser verdadeira nesse rebanho misto e falsa em um rebanho inteiramente dócil. Use os dois testes em cada fórmula.\n\nAlternativa por alternativa:\nA) Errada: Exige que nenhum seja dócil. O primeiro animal do exemplo torna essa universal falsa.\nB) Errada: Repete a universal que se quer negar. O segundo animal é um contraexemplo à condicional universal.\nC) Errada: Também exclui qualquer carneiro dócil. O exemplar dócil mostra que a interseção das classes não é vazia.\nD) Certa: Exibe a exceção exigida. O animal agressivo satisfaz C e falha em D, como exigido.\nE) Errada: Exibe um carneiro dócil e nada informa sobre os demais. Essa existência também vale se todos forem dóceis.",
      "fundamento": "Particular negativa\n\nA negação de uma universal afirmativa é particular negativa. O indivíduo escolhido deve pertencer à classe mencionada. ¬∀x (C(x) → D(x)) ≡ ∃x (C(x) ∧ ¬D(x)).",
      "macete": "Traduza “nem todo” por “algum não”.",
      "erroComum": "Trocar nem todo por nenhum.",
      "comoBancaPensa": "Um rebanho misto satisfaz a frase e derruba A e C."
    }
  },
  {
    "id": "PCPE-12470",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica de argumentação",
    "subassunto": "Regras de inferência",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2010,
    "origem": "CEBRASPE 2010, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Um argumento válido é uma sequência finita de proposições em que algumas são chamadas premissas e assumidas como verdadeiras, e as demais são conclusões que se garantem verdadeiras em consequência da veracidade das premissas e de conclusões previamente estabelecidas.\n\nSuponha que a proposição \"Se Josué foi aprovado no concurso e mudou de cidade, então Josué mudou de emprego\" seja uma premissa de um argumento. Se a proposição \"Josué não mudou de emprego\" for outra premissa desse argumento, uma conclusão que garante sua validade é expressa pela proposição.",
    "alternativas": [
      "Josué foi aprovado no concurso e não mudou de cidade.",
      "Josué não foi aprovado no concurso e mudou de cidade.",
      "Josué não foi aprovado no concurso ou não mudou de cidade.",
      "Se Josué não mudou de emprego, então Josué não mudou de cidade.",
      "Se Josué não mudou de emprego, então Josué não foi aprovado no concurso."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "não mudou de emprego",
    "cognitivo": {
      "motivo": "A conclusão precisa valer para todas as combinações compatíveis.",
      "palavraCritica": "não mudou de emprego"
    },
    "comentario": {
      "resolucao": "C. Negar a consequência derruba o conjunto das duas condições. Pelo menos uma falhou, mas não sabemos qual.\n\nEscreva A para aprovação, M para mudança de cidade e E para mudança de emprego. Com E falso, descarte apenas o par (V,V) para A e M. Os pares (V,F), (F,V) e (F,F) continuam possíveis. Uma conclusão necessária precisa valer em todos os três.\n\nAlternativa por alternativa:\nA) Errada: A aprovação não está garantida. O par (F,V) contraria esse cenário.\nB) Errada: A mudança de cidade não está garantida. O par (V,F) também é permitido.\nC) Certa: A disjunção inclui os casos em que uma ou ambas falham. Em cada par restante há pelo menos um F.\nD) Errada: Pode ter mudado de cidade sem aprovação. Com E falso e M verdadeiro, a seta sugerida falha.\nE) Errada: Pode ter sido aprovado sem mudar de cidade. Com E falso e A verdadeiro, o consequente sugerido é falso.",
      "fundamento": "Modus tollens e De Morgan\n\nSe a consequência é falsa, o antecedente da implicação verdadeira precisa falhar. Negar a conjunção não identifica qual parcela falhou. (A ∧ M) → E, ¬E ⊢ ¬(A ∧ M) ≡ ¬A ∨ ¬M.",
      "macete": "Trate o antecedente como um bloco.",
      "erroComum": "Escolher uma causa específica para a falha.",
      "comoBancaPensa": "A conclusão precisa valer para todas as combinações compatíveis."
    }
  },
  {
    "id": "PCPE-12463",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica de argumentação",
    "subassunto": "Regras de inferência",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2009,
    "origem": "CEBRASPE 2009, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Considere que todas as proposições da sequência a seguir sejam premissas verdadeiras.\n\nA FINEP não contribui para ampliação do conhecimento ou a FINEP visa ao aumento das exportações.\nA FINEP financia a realização de pesquisas.\nSe a FINEP financia a realização de pesquisas, então a FINEP contribui para ampliação do conhecimento.\n\nAssinale a opção correspondente à proposição que é uma conclusão verdadeira em consequência dessas premissas.",
    "alternativas": [
      "A FINEP não visa ao aumento das exportações.",
      "A FINEP não financia a realização de pesquisas.",
      "A FINEP visa ao aumento das exportações.",
      "A FINEP não contribui para ampliação do conhecimento.",
      "A FINEP não financia a realização de pesquisas nem contribui para ampliação do conhecimento."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "financia pesquisas",
    "cognitivo": {
      "motivo": "Uma premissa intermediária elimina uma das possibilidades da disjunção.",
      "palavraCritica": "financia pesquisas"
    },
    "comentario": {
      "resolucao": "C. O financiamento é dado. Pela terceira premissa há contribuição para o conhecimento. Na primeira, a parcela negativa cai e resta o objetivo de aumentar exportações.\n\nUse F para financiamento, C para contribuição e E para objetivo de exportação. Comece pelo fato isolado F. A seta impede F verdadeiro com C falso. Substitua C por V na primeira premissa. Ela fica Falso ∨ E, de modo que E precisa valer V.\n\nAlternativa por alternativa:\nA) Errada: Contradiz a única parcela possível da primeira premissa. Com E falso, nenhuma parcela da disjunção se sustentaria.\nB) Errada: Contradiz a segunda premissa. O financiamento consta expressamente como fato.\nC) Certa: É o termo restante após excluir a ausência de contribuição. A conclusão descreve um objetivo, sem prometer o efetivo aumento das exportações.\nD) Errada: Contradiz a consequência do financiamento. Essa negativa faria a terceira premissa valer V → F.\nE) Errada: Nega dois fatos assegurados. A primeira negação já contradiz F e a segunda colide com C.",
      "fundamento": "Modus ponens e silogismo disjuntivo\n\nA afirmação do antecedente permite concluir seu consequente. Em uma disjunção verdadeira, excluir uma parcela força a outra. F, F → C ⊢ C. De ¬C ∨ E e C resulta E.",
      "macete": "Comece pela afirmação sem conectivo.",
      "erroComum": "Ler o primeiro ou isoladamente.",
      "comoBancaPensa": "Uma premissa intermediária elimina uma das possibilidades da disjunção."
    }
  },
  {
    "id": "PCPE-12485",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica de argumentação",
    "subassunto": "Validade de argumentos",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2025,
    "origem": "CEBRASPE 2025, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "CE",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Julgue o item que se segue, referente ao raciocínio analítico e à estrutura da argumentação.\n\nO argumento a seguir é um exemplo de argumento válido, uma vez que a verdade da conclusão está embutida na verdade das premissas.\n\n“Quando chove na minha rua, ela fica alagada. Minha rua está alagada. Logo, choveu na minha rua.”",
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "a afirmação do consequente",
    "cognitivo": {
      "motivo": "Uma explicação plausível no cotidiano pode falhar como dedução obrigatória.",
      "palavraCritica": "a afirmação do consequente"
    },
    "comentario": {
      "resolucao": "Errado. Uma tubulação rompida pode alagar a rua em dia seco. Nesse cenário as duas premissas são verdadeiras e a conclusão é falsa.\n\nAnálise do item:\nChame de C a chuva e de A o alagamento. Verifique o caso da tubulação. Premissa 1, C → A, vale F → V, portanto V. Premissa 2, A, vale V pela água na rua. Conclusão, C, vale F porque o dia está seco. Como o cenário preserva ambas as premissas, ele refuta a validade. Para deduzir chuva seria preciso acrescentar A → C.",
      "fundamento": "Falácia de afirmação do consequente\n\nUma regra suficiente garante o efeito na presença da causa. Para recuperar a causa a partir do efeito seria necessária a recíproca. C → A e A não implicam C. Tome C = F e A = V.",
      "macete": "Procure outra fonte de água que explique a mesma cena.",
      "erroComum": "Tratar chuva como condição necessária do alagamento.",
      "comoBancaPensa": "Uma explicação plausível no cotidiano pode falhar como dedução obrigatória."
    }
  },
  {
    "id": "PCPE-12497",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica de argumentação",
    "subassunto": "Validade de argumentos",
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
    "enunciado": "O fato de a proposição “Se tiro boas notas, sou aprovado.” ser uma premissa do argumento apresentado no texto CB2A3-I significa que",
    "alternativas": [
      "deve-se sempre supor a veracidade da proposição para se verificar a validade do argumento.",
      "tal proposição é sempre verdadeira.",
      "a veracidade da proposição implica a validade do argumento.",
      "a validade do argumento implica a veracidade da proposição."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "premissa",
    "cognitivo": {
      "motivo": "Aqui, sem estudo, boas notas ou aprovação, as duas condicionais podem ser verdadeiras e a conclusão falsa.",
      "palavraCritica": "premissa"
    },
    "comentario": {
      "resolucao": "A. Para testar a validade, suponha verdadeiras as premissas e tente falsificar a conclusão. Isso vale inclusive para a condicional sobre boas notas.\n\nSepare a verdade de uma sentença da validade de uma passagem entre sentenças. Considere a premissa “Se tiro boas notas, sou aprovado”. A regra sozinha pode valer quando não tiro boas notas e não sou aprovado. Ela não demonstra por si só que fui aprovado.\n\nAlternativa por alternativa:\nA) Certa: É a hipótese usada no teste de validade. A suposição é local ao teste e não exige prova factual da premissa.\nB) Errada: Ser premissa não torna uma frase tautológica. Tirar boas notas e ser reprovado falsificaria a condição do exemplo.\nC) Errada: Uma premissa verdadeira não garante a conclusão. Também é preciso verificar se existe uma conclusão falsa compatível com todas as hipóteses.\nD) Errada: Um argumento válido pode ter premissas factualmente falsas. Uma dedução pode preservar a verdade sempre que suas hipóteses valham, mesmo que hoje não valham.",
      "fundamento": "Validade dedutiva\n\nSupor as premissas verdadeiras restringe o teste aos casos em que todas elas valem simultaneamente. Um argumento é inválido se existe uma valoração com todas as premissas verdadeiras e a conclusão falsa.",
      "macete": "Separe a hipótese de trabalho da verdade factual.",
      "erroComum": "Confundir assumir com demonstrar.",
      "comoBancaPensa": "Aqui, sem estudo, boas notas ou aprovação, as duas condicionais podem ser verdadeiras e a conclusão falsa."
    },
    "textoApoio": "Texto CB2A3-I\n\nSe estudo para concurso e vou bem nas provas, tiro boas notas.\n\nSe tiro boas notas, sou aprovado.\n\nLogo, sou aprovado."
  },
  {
    "id": "PCPE-62622",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica de argumentação",
    "subassunto": "Regras de inferência",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2022,
    "origem": "CEBRASPE 2022, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Considere que as proposições P, Q e R, a seguir, sejam premissas de um argumento lógico.\n• P: “Se estudo, fico bem preparado para as provas.”\n• Q: “Se fico bem preparado para as provas, tiro boas notas.”\n• R: “Se tiro boas notas, sou aprovado.”\nConsiderando essas informações, assinale a opção que apresenta uma proposição que, assumida como conclusão, torna esse argumento válido.",
    "alternativas": [
      "“Estudo, fico bem preparado para as provas, tiro boas notas e sou aprovado.”",
      "“Sou aprovado.”",
      "“Se estudo, sou aprovado.”",
      "“Se não estudo, não sou aprovado.”"
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "se estudo",
    "cognitivo": {
      "motivo": "O encadeamento garante uma condição suficiente para a aprovação.",
      "palavraCritica": "se estudo"
    },
    "comentario": {
      "resolucao": "C. Estudar leva a preparo, preparo a boas notas e boas notas a aprovação. A cadeia conserva a hipótese inicial.\n\nEncadeie as duas primeiras setas e obtenha E → N. Combine esse resultado com N → A. A hipótese de estudo foi usada para percorrer a cadeia e precisa reaparecer na conclusão. As regras permanecem verdadeiras até num caso em que todos os fatos sejam falsos.\n\nAlternativa por alternativa:\nA) Errada: Nenhuma premissa afirma que houve estudo. Uma conjunção afirmaria os quatro fatos sem condição.\nB) Errada: Falta confirmar a condição inicial. Se todos forem falsos, as premissas valem e a aprovação falha.\nC) Certa: Liga a primeira condição à última consequência. Nenhum elo permite partir de E verdadeiro e chegar a A falso.\nD) Errada: Pode haver aprovação sem estudo. Com E falso e A verdadeiro as premissas podem valer, mas essa opção falha.",
      "fundamento": "Silogismo hipotético\n\nSe X implica Y e Y implica Z, então X implica Z. A conclusão preserva a direção das setas. E → P, P → N, N → A ⊢ E → A.",
      "macete": "Conserve o primeiro “se”.",
      "erroComum": "Destacar a aprovação como fato consumado.",
      "comoBancaPensa": "O encadeamento garante uma condição suficiente para a aprovação."
    }
  },
  {
    "id": "PCPE-63830",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica de argumentação",
    "subassunto": "Regras de inferência",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2024,
    "origem": "CEBRASPE 2024, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 60,
    "probReaparecer": 0.6,
    "enunciado": "“Eu fiz um bom trabalho. Toda vez que faço um bom trabalho, sou elogiado pelo chefe. Portanto, eu fui elogiado pelo chefe.” Considerando que o argumento precedente seja válido, assinale a opção que apresenta o tipo de regra de inferência utilizado nesse argumento.",
    "alternativas": [
      "adição disjuntiva",
      "silogismo hipotético",
      "simplificação conjuntiva",
      "modus tollens",
      "modus ponens"
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "fiz um bom trabalho",
    "cognitivo": {
      "motivo": "A expressão “toda vez” apresenta a regra condicional.",
      "palavraCritica": "fiz um bom trabalho"
    },
    "comentario": {
      "resolucao": "E. A primeira frase confirma o antecedente da regra geral. Assim se conclui o elogio do chefe.\n\nT representa fazer um bom trabalho e E representa receber elogio. A regra geral veda um bom trabalho sem elogio. O relato confirma exatamente o fato que ativa essa regra. Se o elogio fosse falso, a segunda premissa teria a forma V → F.\n\nAlternativa por alternativa:\nA) Errada: Adição introduziria um “ou”. O resultado esperado seria, por exemplo, T ∨ E, e não E isoladamente.\nB) Errada: O silogismo hipotético encadeia duas condicionais. Só há uma seta e um fato particular.\nC) Errada: Não se extrai uma parcela de uma conjunção. Seria necessário partir de algo como T ∧ E.\nD) Errada: Modus tollens partiria da ausência de elogio. Essa regra concluiria ¬T a partir de ¬E.\nE) Certa: A afirmação do antecedente permite afirmar o consequente. A conclusão é a parte à direita da seta que tem T à esquerda.",
      "fundamento": "Modus ponens\n\nNa regra X, X → Y ⊢ Y, a verdade de X exclui a única forma de aceitar a seta sem testar Y. T, T → E ⊢ E.",
      "macete": "Compare o fato dado com o lado esquerdo da seta.",
      "erroComum": "Confundir confirmação do antecedente com negação do consequente.",
      "comoBancaPensa": "A expressão “toda vez” apresenta a regra condicional."
    }
  },
  {
    "id": "PCPE-62624",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Estruturas lógicas",
    "subassunto": "Razão e proporção",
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
    "enunciado": "Assinale a opção em que o resultado da operação relacionada às duas grandezas mencionadas diminui com a passagem do tempo.",
    "alternativas": [
      "diferença entre as alturas de filho e pai, ambos vivos, nessa ordem",
      "soma das alturas de filho e pai, ambos vivos",
      "quociente entre as alturas de filho e pai, ambos vivos, nessa ordem",
      "diferença entre as idades de pai e filho, ambos vivos, nessa ordem",
      "quociente entre as idades de pai e filho, ambos vivos, nessa ordem"
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "quociente das idades",
    "cognitivo": {
      "motivo": "A expressão “nessa ordem” define o numerador.",
      "palavraCritica": "quociente das idades"
    },
    "comentario": {
      "resolucao": "E. Se a diferença de idade é d > 0 e o filho tem idade x > 0, a razão é (x + d)/x = 1 + d/x. Com o tempo, x cresce e d fica fixo.\n\nO enunciado pede uma grandeza que necessariamente diminua. Para descartar uma candidata basta exibir uma situação em que ela fique constante ou aumente. Já a razão das idades cai para quaisquer idades positivas com o pai mais velho.\n\nAlternativa por alternativa:\nA) Errada: A diferença de alturas pode permanecer constante. Dois adultos de altura estável conservam a diferença.\nB) Errada: A soma das alturas pode aumentar. Se só o filho cresce, a soma cresce junto.\nC) Errada: A razão das alturas pode aumentar durante o crescimento do filho. Com o pai medindo 180 cm, passar de 90 a 120 cm aumenta a razão de 1/2 para 2/3.\nD) Errada: Ambas as idades crescem no mesmo ritmo, preservando a diferença. Somar os mesmos dez anos aos dois cancela o acréscimo na subtração.\nE) Certa: A parcela positiva d/x diminui e a razão se aproxima de 1. O mesmo intervalo de anos representa uma fração cada vez menor da idade do filho.",
      "fundamento": "Razões\n\nPara d positivo e x crescente, d/x decresce estritamente. A soma de uma constante conserva essa ordem. Por exemplo, 40/10 = 4. Dez anos depois, 50/20 = 2,5.",
      "macete": "Separe a diferença constante antes de dividir.",
      "erroComum": "Inverter a ordem de pai e filho.",
      "comoBancaPensa": "A expressão “nessa ordem” define o numerador."
    }
  },
  {
    "id": "PCPE-62621",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Estruturas lógicas",
    "subassunto": "Múltiplos e divisores",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2022,
    "origem": "CEBRASPE 2022, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Os pacientes Antônio, Mário e Helena foram atendidos em um consultório odontológico em 15/10/2021. Para dar continuação ao tratamento, eles foram orientados a regressar ao consultório, periodicamente, de acordo com a seguinte escala:\n\n - Antônio deve regressar uma vez a cada 8 meses;\n\n- Mário deve regressar uma vez a cada 12 meses;\n\n- Helena deve regressar uma vez a cada 16 meses.\n\n De acordo com a escala sugerida, assinale a opção que contenha o mês em que os três pacientes retornarão juntos ao consultório odontológico.",
    "alternativas": [
      "Fevereiro de 2022.",
      "Outubro de 2025.",
      "Outubro de 2024.",
      "Fevereiro de 2023."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "retornarão juntos",
    "cognitivo": {
      "motivo": "O calendário só entra depois de achar o período comum.",
      "palavraCritica": "retornarão juntos"
    },
    "comentario": {
      "resolucao": "B. O primeiro reencontro exige um intervalo múltiplo de 8, 12 e 16 meses. São 48 meses, quatro anos após outubro de 2021.\n\nConte meses decorridos, atribuindo zero ao encontro inicial. Os múltiplos positivos de 16 até 48 são 16, 32 e 48. Apenas o último também é divisível por 12. Como 8 divide 16, o terceiro requisito fica satisfeito automaticamente.\n\nAlternativa por alternativa:\nA) Errada: Passaram apenas quatro meses. Nem o ciclo mais curto, de oito meses, terminou.\nB) Certa: 48 meses correspondem a 6, 4 e 3 ciclos, respectivamente. Os 48 meses fecham quatro anos e conservam o mês de outubro.\nC) Errada: 36 meses não completam ciclos de 8 nem de 16. Dividir 36 por 16 deixa resto 4, logo falta sincronização.\nD) Errada: 16 meses não completam o ciclo de 12. O ciclo de 12 já recomeçou e está no quarto mês.",
      "fundamento": "Mínimo múltiplo comum\n\nO primeiro múltiplo comum positivo reúne cada fator primo com o maior expoente exigido por qualquer ciclo. 8 = 2³, 12 = 2² × 3 e 16 = 2⁴. MMC = 2⁴ × 3 = 48.",
      "macete": "Use a maior potência de cada fator primo.",
      "erroComum": "Tomar o maior intervalo como múltiplo dos demais.",
      "comoBancaPensa": "O calendário só entra depois de achar o período comum."
    }
  },
  {
    "id": "PCPE-63211",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Estruturas lógicas",
    "subassunto": "Razão e proporção",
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
    "enunciado": "Considerando-se essas informações, é correto afirmar que, em condições normais, sempre que o dispositivo abrir a torneira automaticamente, ela permanecerá aberta por um tempo t, de modo que",
    "alternativas": [
      "t ≤ 1 hora;",
      "1 hora < t ≤ 2 horas.",
      "2 hora < t ≤ 3 horas.",
      "3 hora < t ≤ 4 horas.",
      "t > 4 horas."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "torneira aberta",
    "cognitivo": {
      "motivo": "O acionamento automático começa com meio tanque e mantém o consumo.",
      "palavraCritica": "torneira aberta"
    },
    "comentario": {
      "resolucao": "B. A cada hora entra metade do tanque e os frangos consomem um sexto. O ganho líquido é um terço por hora. Para repor metade são necessárias 1,5 hora, ou 90 minutos.\n\nUse um tanque de seis unidades para dispensar as frações. Faltam três unidades. A entrada fornece três por hora e o consumo retira uma no mesmo intervalo. Em uma hora entram duas unidades líquidas. Falta uma, que exige mais meia hora.\n\nAlternativa por alternativa:\nA) Errada: Uma hora só bastaria sem consumo. Ao fim de uma hora ainda falta um sexto do tanque.\nB) Certa: Uma hora e meia está entre uma e duas horas. Em 90 minutos entram 4,5 unidades e saem 1,5, saldo de três.\nC) Errada: Três horas seriam necessárias para repor o tanque inteiro com consumo. Em duas horas já haveria capacidade para repor quatro unidades.\nD) Errada: Em três horas a vazão líquida já reporia um tanque inteiro. O intervalo começa depois do instante de enchimento.\nE) Errada: Em quatro horas a reposição necessária já teria terminado. O limite inferior supera em mais de duas horas o tempo necessário.",
      "fundamento": "Vazões simultâneas\n\nVazões constantes com sentidos opostos entram com sinais contrários. A variação de volume é a vazão resultante multiplicada pelo tempo. t = volume ÷ vazão líquida = (1/2) ÷ (1/2 − 1/6) = 3/2 h.",
      "macete": "Subtraia as vazões antes de dividir o volume.",
      "erroComum": "Usar o tempo da limpeza, quando os frangos estão ausentes.",
      "comoBancaPensa": "O acionamento automático começa com meio tanque e mantém o consumo."
    },
    "textoApoio": "Os frangos de uma granja, em condições normais, levariam 6 horas para beber, a uma taxa constante, toda a água de determinado bebedouro completamente cheio e que não estivesse sendo reabastecido. No entanto, um dispositivo de reabastecimento abre automaticamente uma torneira para enchê-lo sempre que a quantidade de água desse bebedouro atinge a metade de sua capacidade. Esse dispositivo desliga automaticamente a torneira assim que o bebedouro alcança sua capacidade máxima. Os frangos são retirados do local apenas para limpeza do bebedouro, situação em que o recipiente é completamente esvaziado e limpo para ser reabastecido. Finalizado esse processo de limpeza, a torneira demora 2 horas para encher o bebedouro completamente, e os frangos retornam ao local somente depois disso."
  },
  {
    "id": "PCPE-12496",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica de argumentação",
    "subassunto": "Validade de argumentos",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2023,
    "origem": "CEBRASPE 2023, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "CE",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "P1: Não há uma prova com o nome do aluno nos arquivos do professor.\n\n\nP2: Se não há uma prova com o nome do aluno nos arquivos do professor, então o aluno esqueceu-se de colocar seu nome na prova, não a fez ou, se a fez, o professor perdeu a prova dele.\n\n\nP3: Não há prova sem nome nos arquivos do professor.\n\n\nP4: Se não há prova sem nome nos arquivos do professor, então o aluno não se esqueceu de colocar seu nome na prova.\n\n\nP5: A assinatura do aluno não consta da lista de presença do dia da prova.\n\n\nP6: Se a assinatura do aluno não consta da lista de presença do dia da prova, então o aluno não fez a prova.\nTendo como referência as proposições P1 a P6, anteriormente apresentadas, julgue o item a seguir.\n\n \n\n\nÉ válido o argumento que toma por premissas as proposições P1 a P6 e, por conclusão, a proposição “esqueceu-se de colocar seu nome na prova”.",
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "a negação da conclusão",
    "cognitivo": {
      "motivo": "A presença de uma alternativa compatível com a ausência do aluno impede concluir esquecimento.",
      "palavraCritica": "a negação da conclusão"
    },
    "comentario": {
      "resolucao": "Errado. P3 e P4 garantem que o aluno não esqueceu o nome. P5 e P6 asseguram que ele não fez a prova, o que já satisfaz a disjunção em P2.\n\nAnálise do item:\nConsidere um aluno ausente. P1 e P3 valem V porque não há prova dele com nome nem outra sem identificação no arquivo. P5 vale V pela falta de assinatura. Faça “esqueceu o nome” valer F e “fez a prova” valer F. P4 e P6 ficam V → V. Em P2, a parcela “não a fez” vale V, logo toda a disjunção é verdadeira, independentemente da hipótese de perda. As seis premissas foram preservadas e a conclusão ficou falsa.",
      "fundamento": "Contraexemplo\n\nA validade exclui qualquer cenário que satisfaça as premissas e negue a conclusão. Uma disjunção verdadeira admite parcelas falsas. Sem prova arquivada e sem assinatura, tome “não fez a prova” verdadeira e “esqueceu o nome” falsa. P1 a P6 permanecem verdadeiras.",
      "macete": "Comece pelos pares P3/P4 e P5/P6 e só depois volte à frase mais longa.",
      "erroComum": "Escolher a primeira possibilidade de P2 como se fosse consequência isolada.",
      "comoBancaPensa": "A presença de uma alternativa compatível com a ausência do aluno impede concluir esquecimento."
    }
  },
  {
    "id": "PCPE-11211",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Leis de De Morgan",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2021,
    "origem": "CEBRASPE 2021, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "CE",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Considerando os conectivos lógicos usuais, assumindo que as letras maiúsculas representam proposições lógicas e considerando que o símbolo ⁓ representa a negação, julgue o item a seguir, relacionados à lógica proposicional.\n\nA expressão ⁓(P˄(⁓Q)) ↔ (Q˅(⁓P)) é uma tautologia.",
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "a negação de uma conjunção",
    "cognitivo": {
      "motivo": "As parcelas aparecem invertidas para testar se o leitor compara valores ou apenas a escrita.",
      "palavraCritica": "a negação de uma conjunção"
    },
    "comentario": {
      "resolucao": "Certo. Distribua a negação sobre P ∧ ¬Q. Resulta ¬P ∨ Q, a mesma disjunção do lado direito em ordem inversa.\n\nAnálise do item:\nCalcule X = ¬(P ∧ ¬Q) e Y = Q ∨ ¬P. A bicondicional aceita tanto V com V quanto F com F. Procure duas colunas diferentes na mesma linha.\nP Q | X | Y | X ↔ Y\nV V | V | V | V\nV F | F | F | V\nF V | V | V | V\nF F | V | V | V\nTodas as combinações dão V na última coluna.\nCompare primeiro as colunas intermediárias, sem exigir que cada uma seja sempre verdadeira. Na linha com P verdadeiro e Q falso, ambos valem F e a equivalência continua satisfeita.",
      "fundamento": "De Morgan\n\nA negação de uma conjunção pede a falha de pelo menos uma parcela. Inverter a ordem do “ou” preserva o valor. ¬(P ∧ ¬Q) ≡ ¬P ∨ Q ≡ Q ∨ ¬P.",
      "macete": "Resolva os dois sinais sobre Q antes de alinhar as letras dos dois lados.",
      "erroComum": "Trocar a ordem das letras e levar junto a negação que pertence a P.",
      "comoBancaPensa": "As parcelas aparecem invertidas para testar se o leitor compara valores ou apenas a escrita."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE212);
