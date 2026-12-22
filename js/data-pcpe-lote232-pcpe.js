/* QuestLab v2 · PC-PE · Lote 232 · Raciocínio Lógico
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE232 = [
  {
    "id": "PCPE-53326",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Estruturas lógicas",
    "subassunto": "Associação de informações",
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
    "enunciado": "Sabendo que Bruno, Carlos e Lucas são investigador, perito criminal e delegado, não necessariamente nessa ordem, analise as seguintes informações:\n\nO perito criminal, que trabalha com Bruno, é o único que sabe usar o software de análise forense.\nCarlos trabalha com Bruno.\nO delegado não trabalha com Carlos.\n\nConsiderando o exposto, é correto afirmar que:",
    "alternativas": [
      "Carlos é investigador.",
      "Carlos é delegado.",
      "Bruno é perito criminal.",
      "Lucas é investigador.",
      "Lucas é delegado."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "O delegado não trabalha com Carlos",
    "cognitivo": {
      "motivo": "A informação sobre o software identifica uma habilidade exclusiva. A dedução dos cargos depende de cruzar a pista do delegado com a parceria entre Carlos e Bruno.",
      "palavraCritica": "O delegado não trabalha com Carlos"
    },
    "comentario": {
      "resolucao": "E. Na leitura usual desses problemas, trabalhar com alguém relaciona duas pessoas distintas. Assim, o perito que trabalha com Bruno não é Bruno, e o delegado que não trabalha com Carlos é uma pessoa diferente de Carlos. Bruno também não pode ser delegado, pois Carlos trabalha com ele. Sobra Lucas para a delegacia. Entre Bruno e Carlos, só Carlos pode ser perito. Bruno é o investigador.\n\nAlternativa por alternativa:\nA) Errada: Com Lucas na função de delegado, o perito precisa ser um dos outros dois. Como trabalha com Bruno, só pode ser Carlos, que não fica com a investigação.\nB) Errada: A pista final contrapõe o delegado a Carlos. Atribuir a função a Carlos faria a pista falar de uma relação dele consigo mesmo, fora da convenção do problema.\nC) Errada: O perito trabalha com Bruno. A pista distingue o titular da perícia da pessoa com quem ele trabalha.\nD) Errada: Se Lucas fosse investigador, o delegado teria de ser Bruno ou Carlos. A parceria entre os dois e a última pista eliminam essas possibilidades.\nE) Certa: Lucas é o único nome disponível para delegado. A distribuição se completa com Carlos na perícia e Bruno na investigação.",
      "fundamento": "Exclusão em uma correspondência um a um\n\nCada cargo pertence a uma única pessoa e cada pessoa recebe um único cargo. Na coluna de delegado, elimine Carlos pela distinção entre os participantes e Bruno porque trabalha com Carlos. Na coluna de perito, elimine Bruno e o delegado já identificado. O conhecimento do software acompanha o perito e não cria outro cargo.",
      "macete": "Faça uma coluna para delegado. Qual nome sai pela forma de enunciar a pista e qual sai pela relação de trabalho já confirmada?",
      "erroComum": "Concluir que Carlos é perito sem antes eliminar Bruno e o delegado dessa função.",
      "comoBancaPensa": "A informação sobre o software identifica uma habilidade exclusiva. A dedução dos cargos depende de cruzar a pista do delegado com a parceria entre Carlos e Bruno."
    }
  },
  {
    "id": "PCPE-60160",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Estruturas lógicas",
    "subassunto": "Associação de informações",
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
    "enunciado": "Estas são as informações de Marina, Patrícia e Renata:\n\nIdades: 29, 36 e 41 anos, não necessariamente nessa ordem.\nProfissões: médica, advogada e professora, não necessariamente nessa ordem.\n\nA seguir são conhecidas algumas informações das três personagens:\n\nMarina não tem 41 anos e mora no mesmo bairro da médica.\nA professora adora conversar com Marina.\nRenata já possuía mais de  10 anos quando nasceu a professora.\n\nMarque a alternativa correta.",
    "alternativas": [
      "Marina é médica e possui 36 anos.",
      "Patrícia é professora e possui 41 anos.",
      "Marina é advogada e possui 29 anos.",
      "Patrícia é médica e possui 29 anos.",
      "Renata é médica e possui 41 anos."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "quando nasceu a professora",
    "cognitivo": {
      "motivo": "As quatro opções incorretas acertam uma característica e erram a outra. Conferir só a idade ou só a profissão não resolve o item.",
      "palavraCritica": "quando nasceu a professora"
    },
    "comentario": {
      "resolucao": "E. Comece pela diferença de idade. Entre 29, 36 e 41, as distâncias são 7, 5 e 12 anos. Só a distância entre 41 e 29 supera dez. Renata tem 41 anos e a professora, 29. A professora conversa com Marina, portanto é Patrícia. Marina fica com 36 anos. Como Marina e a médica são apresentadas como vizinhas de bairro distintas, a médica é Renata e a advogada é Marina.\n\nAlternativa por alternativa:\nA) Errada: Marina tem de fato 36 anos. A pista do bairro a distingue da médica e a conversa com a professora elimina a outra profissão, restando a advocacia.\nB) Errada: Patrícia é a professora, mas ocupa a ponta mais jovem do par com diferença superior a dez anos. Os 41 anos pertencem a Renata.\nC) Errada: A profissão de Marina está correta. A idade de 29 anos já pertence à professora, por isso Marina recebe os 36 anos restantes.\nD) Errada: A idade de Patrícia é 29 anos. A profissão ligada a essa idade pela pista do nascimento é professora, e não médica.\nE) Certa: Renata ocupa a ponta mais velha do único par compatível. Como as outras duas são professora e advogada, Renata é a médica de 41 anos.",
      "fundamento": "Comparação de diferenças e eliminação de possibilidades\n\nA pista temporal impõe idade de Renata − idade da professora > 10. Como 41 − 36 = 5, 36 − 29 = 7 e 41 − 29 = 12, o sentido da diferença fixa quem é a mais velha. Depois, cada profissão atribuída elimina uma opção para as demais.",
      "macete": "Que duas idades permitem a diferença pedida? Antes de distribuir as profissões, escreva qual idade pertence a Renata e qual pertence à professora.",
      "erroComum": "Confundir a idade de Marina com a da professora por ler as duas pessoas na mesma frase.",
      "comoBancaPensa": "As quatro opções incorretas acertam uma característica e erram a outra. Conferir só a idade ou só a profissão não resolve o item."
    }
  },
  {
    "id": "PCPE-65751",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Estruturas lógicas",
    "subassunto": "Ordenação",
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
    "enunciado": "Durante uma cerimônia de formação policial, seis militares, identificados pelas letras A, B, C, D, E e F, foram posicionados em uma única fila, um atrás do outro. Sabe-se que:\n\nO militar C ocupa a terceira posição.\nO militar E está imediatamente à frente de C.\nO militar A está à frente de D.\nO militar F está atrás de C, mas à frente de B.\nO militar B ocupa a última posição.\n\nConsiderando que a primeira posição corresponde ao início da fila, assinale a opção correta.",
    "alternativas": [
      "O militar A ocupa necessariamente a primeira posição.",
      "O militar D ocupa necessariamente a última posição.",
      "O militar F ocupa necessariamente a quarta posição.",
      "O militar E ocupa necessariamente a primeira posição.",
      "O militar B ocupa necessariamente a quinta posição."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "imediatamente à frente de C",
    "cognitivo": {
      "motivo": "A palavra necessariamente exige procurar uma segunda ordenação. A troca de D por F preserva todas as relações e elimina conclusões sobre qual dos dois vem primeiro.",
      "palavraCritica": "imediatamente à frente de C"
    },
    "comentario": {
      "resolucao": "A. Numere as posições de 1 a 6. C está em 3, E ocupa 2 por vir imediatamente antes de C, e B fecha a fila em 6. Restam 1, 4 e 5 para A, D e F. F precisa estar depois de C, então não pode ocupar 1. D também não pode abrir a fila, porque A deve vir antes dele. A primeira posição é necessariamente de A. D e F podem trocar de lugar.\n\nAlternativa por alternativa:\nA) Certa: A posição 1 não admite F nem D. Como os demais militares já têm lugares definidos, A é a única possibilidade.\nB) Errada: O último é B. Nas duas formações possíveis, D ocupa a quarta ou a quinta posição.\nC) Errada: F pode ficar em 4, mas a fila A, E, C, D, F, B também atende às pistas e coloca F em 5.\nD) Errada: A posição imediatamente anterior à terceira é a segunda. Colocar E em 1 deixaria alguém entre E e C.\nE) Errada: B deve fechar uma fila de seis militares. O quinto lugar ainda deixa um militar atrás dele.",
      "fundamento": "Ordem relativa e vizinhança imediata\n\nSe pos(X) representa a posição de X, temos pos(E) = pos(C) − 1 = 2 e 3 < pos(F) < 6. A condição pos(A) < pos(D) fixa A em 1. As únicas filas são A, E, C, D, F, B e A, E, C, F, D, B. Uma conclusão necessária vale em ambas.",
      "macete": "Quais posições ainda estão livres depois de colocar E, C e B? Tente ocupar a primeira com cada um dos três nomes restantes.",
      "erroComum": "Interpretar atrás de C como imediatamente atrás de C e fixar F em 4 sem autorização da pista.",
      "comoBancaPensa": "A palavra necessariamente exige procurar uma segunda ordenação. A troca de D por F preserva todas as relações e elimina conclusões sobre qual dos dois vem primeiro."
    }
  },
  {
    "id": "PCPE-65750",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Estruturas lógicas",
    "subassunto": "Verdades e mentiras",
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
    "enunciado": "Durante uma atividade de treinamento em uma unidade policial, cinco agentes, André, Bruno, Carlos, Daniel e Eduardo, estavam responsáveis pela organização de equipamentos de comunicação. Ao final da atividade, constatou-se que um dos agentes havia danificado acidentalmente um dos aparelhos.\n\nQuestionados sobre o ocorrido, os cinco agentes apresentaram as seguintes declarações:\n\nAndré: “Eu não danifiquei o aparelho.”\nBruno: “Foi Carlos ou Eduardo quem danificou o aparelho.”\nCarlos: “Bruno está mentindo.”\nDaniel: “Eu não danifiquei o aparelho, e André também não.”\nEduardo: “Foi o Carlos quem danificou o aparelho.”\n\nSabendo-se que exatamente um dos agentes danificou o equipamento e que uma, e apenas uma, das cinco declarações é falsa, assinale a opção que identifica corretamente o responsável pelo dano.",
    "alternativas": [
      "André.",
      "Bruno.",
      "Carlos.",
      "Daniel.",
      "Eduardo."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "uma, e apenas uma",
    "cognitivo": {
      "motivo": "O depoimento que acusa outro de mentir permite reduzir a investigação a três verdades obrigatórias. Uma delas identifica diretamente o responsável.",
      "palavraCritica": "uma, e apenas uma"
    },
    "comentario": {
      "resolucao": "C. Carlos afirma que Bruno mente. Logo, as falas de Bruno e Carlos têm valores opostos e já contêm exatamente uma falsidade. Como o total permitido é um, André, Daniel e Eduardo precisam dizer a verdade. Eduardo aponta Carlos. Teste essa hipótese na ordem das falas. André é inocente, Bruno inclui Carlos, Carlos nega uma fala verdadeira, Daniel inocenta os dois indicados e Eduardo acerta. A sequência é V, V, F, V, V.\n\nAlternativa por alternativa:\nA) Errada: Se André causou o dano, sua negativa é falsa. A fala de Daniel também é falsa porque inclui a inocência de André. Já existem duas falsidades.\nB) Errada: Com Bruno responsável, Carlos e Eduardo são inocentes. Bruno erra ao atribuir o dano a um deles e Eduardo também erra ao apontar Carlos.\nC) Certa: Se Carlos foi o responsável, Bruno disse a verdade e Carlos mentiu ao contradizê-lo. As outras três declarações permanecem verdadeiras.\nD) Errada: Se Daniel danificou o aparelho, sua própria declaração e a acusação de Eduardo são falsas. Bruno também erra ao limitar os suspeitos a Carlos e Eduardo.\nE) Errada: Com Eduardo responsável, Bruno acerta a disjunção. Carlos mente ao negar a fala de Bruno e Eduardo mente ao acusar Carlos, somando duas falsidades.",
      "fundamento": "Proposições contraditórias e contagem de falsidades\n\nChame de P a afirmação de que Carlos ou Eduardo causou o dano. A fala de Carlos é ¬P. Para P verdadeiro ou falso, o par P e ¬P contém uma única falsidade. Restam 1 − 1 = 0 falsidades disponíveis para as três outras falas. A declaração de Daniel conta como uma conjunção única.",
      "macete": "Localize duas falas que nunca possam ser verdadeiras juntas nem falsas juntas. Quantas mentiras ainda podem aparecer fora desse par?",
      "erroComum": "Contar as duas partes da declaração de Daniel como depoimentos independentes e passar a trabalhar com seis declarações.",
      "comoBancaPensa": "O depoimento que acusa outro de mentir permite reduzir a investigação a três verdades obrigatórias. Uma delas identifica diretamente o responsável."
    }
  },
  {
    "id": "PCPE-56480",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Tradução de proposições",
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
    "enunciado": "Considere a proposição:\n\n\"A investigação será concluída se, e somente se, houver provas suficientes e não houver nulidade processual.\"\n\nSejam:\n\np: há provas suficientes;\nq: há nulidade processual;\nr: a investigação será concluída.\n\nAssinale a alternativa que representa a linguagem simbólica correta da proposição.",
    "alternativas": [
      "(p ∧ ¬q) → r",
      "r → (p ∧ ¬q)",
      "(p ∨ ¬q) ↔ r",
      "r ↔ (p ∧ ¬q)",
      "r ↔ (p ∨ ¬q)"
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "se, e somente se",
    "cognitivo": {
      "motivo": "A ordem dos lados pode variar numa bicondicional. O teste decisivo é conferir o conectivo interno e o alcance da negação.",
      "palavraCritica": "se, e somente se"
    },
    "comentario": {
      "resolucao": "D. Comece pela afirmação sobre a conclusão da investigação, representada por r. Depois da expressão se, e somente se aparecem duas condições simultâneas. Haver provas suficientes é p. Não haver nulidade é ¬q, pois q foi definido na forma afirmativa. O bloco completo é p ∧ ¬q. A equivalência entre a conclusão e esse bloco se escreve r ↔ (p ∧ ¬q).\n\nAlternativa por alternativa:\nA) Errada: A seta afirma que as duas condições bastam para concluir a investigação. Ela ainda permite r verdadeiro com p falso, caso que a equivalência exclui.\nB) Errada: Essa direção exige as condições quando há conclusão. Falta assegurar que, satisfeitas as duas condições, a investigação seja concluída.\nC) Errada: Inverter os lados da bicondicional seria permitido. O erro é usar ou, que deixaria a ausência de nulidade bastar mesmo sem provas suficientes.\nD) Certa: O símbolo ↔ reúne os dois sentidos da condição. Dentro dos parênteses, ∧ conserva o e e a negação afeta somente a existência de nulidade.\nE) Errada: Com a disjunção, p verdadeiro já tornaria o bloco verdadeiro mesmo se q também fosse verdadeiro. Isso aceitaria provas suficientes acompanhadas de nulidade.",
      "fundamento": "Bicondicional como duas implicações\n\nPara X = p ∧ ¬q, vale r ↔ X ≡ (r → X) ∧ (X → r). Se p e q forem verdadeiros, X = V ∧ F = F. A equivalência exige então r falso. Esse caso distingue a conjunção da disjunção nas alternativas.",
      "macete": "Traduza primeiro a parte que vem depois de somente se. Quantas condições precisam valer juntas? Depois desenhe as duas setas entre o bloco e r.",
      "erroComum": "Usar uma única seta por reconhecer a palavra se e deixar passar a exigência de reciprocidade.",
      "comoBancaPensa": "A ordem dos lados pode variar numa bicondicional. O teste decisivo é conferir o conectivo interno e o alcance da negação."
    }
  },
  {
    "id": "PCPE-53229",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Tradução de proposições",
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
    "enunciado": "Considere as sentenças abaixo:\n\np: Carlos não passará no concurso.\n\nq: Carlos estudou muito.\n\nAssinale a alternativa que expressa corretamente o significado da sentença lógica p ↔ q.",
    "alternativas": [
      "Ou Carlos estuda muito ou Carlos passará no concurso.",
      "Carlos passará no concurso se, e somente se, Carlos estudou muito.",
      "Se Carlos não estudou muito, então passará no concurso.",
      "Ou Carlos não estuda muito ou Carlos não passará no concurso.",
      "Carlos não passará no concurso se, e somente se, Carlos estudou muito."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "p ↔ q",
    "cognitivo": {
      "motivo": "O item pede a tradução das proposições dadas. Nas opções com ou repetido, vale observar a mudança de tempo verbal antes de comparar as formas lógicas.",
      "palavraCritica": "p ↔ q"
    },
    "comentario": {
      "resolucao": "E. Leia cada letra com a frase inteira que a define. A letra p já significa “Carlos não passará no concurso” e q significa “Carlos estudou muito”. O sinal ↔ liga essas frases por se, e somente se. A tradução conserva a negativa de p e o tempo passado de q, por mais inesperada que pareça a relação entre estudar muito e não passar.\n\nAlternativa por alternativa:\nA) Errada: A opção fala de estudar no presente. Se dissesse estudou muito, a disjunção exclusiva entre q e a aprovação seria equivalente a p ↔ q. A mudança de tempo impede identificar a primeira oração com q.\nB) Errada: Afirmar que Carlos passará troca p por ¬p. Se ele estudou muito e não passar, a fórmula original é verdadeira e essa versão é falsa.\nC) Errada: A frase traduz ¬q → ¬p, equivalente a p → q. Falta a volta q → p. Por exemplo, estudar muito e passar satisfaz essa condicional, mas não a bicondicional.\nD) Errada: Não estuda descreve o presente e não equivale a não estudou. Se o tempo fosse corrigido, o ou exclusivo entre ¬q e p também expressaria a igualdade dos valores de p e q.\nE) Certa: A opção mantém integralmente as duas sentenças e liga a não aprovação ao estudo passado nos dois sentidos exigidos por ↔.",
      "fundamento": "Leitura da equivalência lógica\n\nA expressão p ↔ q é verdadeira nos pares (V, V) e (F, F). Aqui esses pares representam, respectivamente, estudar muito e não passar, ou não estudar muito e passar. O símbolo não afirma que um evento causou o outro.",
      "macete": "Cubra as opções e leia p e q por extenso, incluindo a palavra não e o tempo de estudou. Que expressão liga as duas frases sem modificá-las?",
      "erroComum": "Retirar a negativa de p para produzir uma frase mais intuitiva sobre o resultado de quem estuda.",
      "comoBancaPensa": "O item pede a tradução das proposições dadas. Nas opções com ou repetido, vale observar a mudança de tempo verbal antes de comparar as formas lógicas."
    }
  },
  {
    "id": "PCPE-53320",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Negação de proposições",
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
    "enunciado": "Considerando as proposições abaixo, assinale a alternativa que corretamente interpreta a proposição composta a seguir:\n\np: “Hoje não está frio”.\n\nq: “Não vou levar agasalho”.\n\np ∧ (¬q)",
    "alternativas": [
      "Hoje não está frio e vou levar agasalho.",
      "Hoje está  frio e não vou levar agasalho.",
      "Hoje não está frio e não vou levar agasalho.",
      "Hoje está  frio e vou levar agasalho.",
      "Hoje está quente e não vou levar agasalho."
    ],
    "gabarito": "A",
    "pegadinha": "negacao-dupla",
    "palavraChave": "¬q",
    "cognitivo": {
      "motivo": "O item explora a diferença entre uma letra sem negação externa e uma frase escrita na forma afirmativa. Aqui até p, que permanece intacto, contém não.",
      "palavraCritica": "¬q"
    },
    "comentario": {
      "resolucao": "A. Substitua as letras antes de interpretar a conjunção. A primeira parte é p, portanto fica “Hoje não está frio”. A segunda é ¬q. Como q já diz “Não vou levar agasalho”, negá-la equivale a afirmar “Vou levar agasalho”. O sinal ∧ exige que as duas partes sejam mantidas juntas. É perfeitamente possível levar a peça por precaução, mesmo sem frio.\n\nAlternativa por alternativa:\nA) Certa: A primeira oração reproduz p e a segunda afirma a decisão de levar agasalho, que corresponde à negação de q. A ligação por e preserva a conjunção.\nB) Errada: A frase afirma que está frio e conserva a decisão de não levar agasalho. A estrutura resultante é ¬p ∧ q, com a negação na letra errada.\nC) Errada: Aqui as duas definições são repetidas sem mudança. A fórmula seria p ∧ q, pois a decisão de não levar a peça continua intacta.\nD) Errada: A decisão de levar o agasalho está correta, mas a previsão de frio nega também p. A fórmula passa a ser ¬p ∧ ¬q.\nE) Errada: Um dia sem frio pode ser ameno, sem estar quente. Além de introduzir uma condição mais forte, a opção conserva q em vez de negá-la.",
      "fundamento": "Dupla negação na substituição de uma proposição\n\nSe L representa levar agasalho, então q = ¬L e ¬q = ¬(¬L) ≡ L. Logo p ∧ ¬q equivale a p ∧ L. O símbolo de negação imediatamente antes de q não tem alcance sobre p, que já contém uma negativa na linguagem comum.",
      "macete": "Leia apenas q e formule a decisão oposta. Agora junte essa nova frase ao p original sem tocar na previsão do tempo.",
      "erroComum": "Acrescentar uma palavra negativa ao texto final só porque a fórmula traz o símbolo ¬, sem abrir a definição da letra.",
      "comoBancaPensa": "O item explora a diferença entre uma letra sem negação externa e uma frase escrita na forma afirmativa. Aqui até p, que permanece intacto, contém não."
    }
  },
  {
    "id": "PCPE-53228",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Valores lógicos dos conectivos",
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
    "enunciado": "Dadas a proposições simples a seguir:\n\np = V;\n\nq = V;\n\nr = F;\n\ns = F.\n\nAnalise as seguintes operações:\n\n~p ∧ q\nr ∨ ~q\ns → ~p\n\nO resultado é falso em:",
    "alternativas": [
      "Apenas I.",
      "Apenas II.",
      "Apenas III.",
      "Apenas I e II.",
      "Apenas II e III."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "s → ~p",
    "cognitivo": {
      "motivo": "A ordem das operações fornece a numeração usada nas respostas. O contraste entre as duas últimas evidencia por que o conectivo precisa ser lido antes do resultado.",
      "palavraCritica": "s → ~p"
    },
    "comentario": {
      "resolucao": "D. Numere as três operações de cima para baixo como I, II e III. Como p e q são verdadeiras, ~p e ~q são falsas. Na primeira linha, ~p ∧ q resulta em F ∧ V = F. Na segunda, r ∨ ~q resulta em F ∨ F = F. Na terceira, s → ~p resulta em F → F = V. A pergunta pede as linhas falsas, que são a primeira e a segunda.\n\nAlternativa por alternativa:\nA) Errada: I realmente é falsa, pois o primeiro componente da conjunção falha. A seleção está incompleta porque os dois componentes da disjunção em II também são falsos.\nB) Errada: II é falsa, mas a verdade de q não basta para tornar I verdadeira. A conjunção exige também a verdade de ~p.\nC) Errada: III é a única operação verdadeira. Seu antecedente s é falso, o que impede o único caso de falsidade da condicional.\nD) Certa: I falha por conter ~p falso e II falha por não conter qualquer parcela verdadeira. III permanece verdadeira, exatamente como exige essa seleção.\nE) Errada: A inclusão de II procede. A opção substitui I, que é falsa, por III, que é verdadeira mesmo com consequente falso.",
      "fundamento": "Condições de falsidade de ∧, ∨ e →\n\nA conjunção é falsa com ao menos uma parcela falsa. A disjunção inclusiva é falsa somente com as duas parcelas falsas. A implicação é falsa exclusivamente em V → F. Nas três linhas, os pares de entrada são (F, V), (F, F) e (F, F), mas cada conectivo aplica uma regra diferente.",
      "macete": "Compare só as duas últimas linhas depois das substituições. Por que os mesmos dois valores F e F dão resultados opostos?",
      "erroComum": "Classificar a condicional como falsa olhando apenas para o consequente ~p e esquecer que s também é falso.",
      "comoBancaPensa": "A ordem das operações fornece a numeração usada nas respostas. O contraste entre as duas últimas evidencia por que o conectivo precisa ser lido antes do resultado."
    }
  },
  {
    "id": "PCPE-53322",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Falsidade da condicional",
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
    "enunciado": "Considerando as proposições simples p e q, a proposição composta a seguir é falsa quando:\n\n(p ∨ q) → ¬p.",
    "alternativas": [
      "p for falso e q for verdadeiro.",
      "p for falso e q for falso.",
      "p for verdadeiro, independentemente de q.",
      "q for verdadeiro, independentemente de p.",
      "q for falso, independentemente de p."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "é falsa quando",
    "cognitivo": {
      "motivo": "A mesma letra aparece nos dois lados da seta. Descobrir seu valor pelo consequente resolve ao mesmo tempo a condição de entrada.",
      "palavraCritica": "é falsa quando"
    },
    "comentario": {
      "resolucao": "C. Para derrubar a implicação, o antecedente p ∨ q precisa ser verdadeiro e o consequente ¬p precisa ser falso. Comece por essa última exigência. Ela obriga p a ser verdadeiro. Com isso, p ∨ q já está garantido, qualquer que seja q. As duas linhas que tornam a fórmula falsa são (V, V) e (V, F), na ordem p, q.\n\nAlternativa por alternativa:\nA) Errada: Com p falso e q verdadeiro, o antecedente vale V e ¬p também vale V. A expressão V → V é verdadeira.\nB) Errada: Com os dois falsos, o antecedente é F e o consequente é V. A condicional F → V é verdadeira.\nC) Certa: Sempre que p vale V, a disjunção vale V e ¬p vale F. Esse é precisamente o caso de falsidade, tanto com q verdadeiro quanto com q falso.\nD) Errada: Fixar q verdadeiro assegura o antecedente, mas não derruba ¬p. O par (F, V) é um contraexemplo à independência de p.\nE) Errada: Com q falso, o par (V, F) torna a condicional falsa, mas (F, F) a torna verdadeira. O resultado ainda depende de p.",
      "fundamento": "Eliminação da implicação e absorção\n\nPela equivalência A → B ≡ ¬A ∨ B, a fórmula vira ¬(p ∨ q) ∨ ¬p. Aplicando De Morgan, chega-se a (¬p ∧ ¬q) ∨ ¬p ≡ ¬p. A expressão inteira tem, portanto, valor oposto ao de p.",
      "macete": "Qual valor derruba o consequente? Depois de fixá-lo, ainda é preciso escolher q para garantir o antecedente?",
      "erroComum": "Tomar q verdadeiro como condição suficiente de falsidade ao perceber que ele já garante a primeira parte da implicação.",
      "comoBancaPensa": "A mesma letra aparece nos dois lados da seta. Descobrir seu valor pelo consequente resolve ao mesmo tempo a condição de entrada."
    }
  },
  {
    "id": "PCPE-56505",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Número de linhas da tabela-verdade",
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
    "enunciado": "Considere a proposição:\n\n\"Se o investigado não comparecer à audiência ou se comparecer e permanecer em silêncio, então o relatório final não será concluído.\"\n\nAssinale a alternativa correta.",
    "alternativas": [
      "A proposição possui quatro proposições simples distintas e sua tabela-verdade possui 16 linhas.",
      "A proposição possui três proposições simples distintas e sua tabela-verdade possui 8 linhas.",
      "A proposição possui cinco proposições simples distintas e sua tabela-verdade possui 32 linhas.",
      "As negações presentes na proposição aumentam o número de proposições simples para cinco.",
      "A tabela-verdade da proposição possui 12 linhas"
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "comparecer e permanecer em silêncio",
    "cognitivo": {
      "motivo": "O verbo comparecer aparece duas vezes no antecedente. A repetição testa se o candidato distingue uma nova ocorrência de uma nova proposição.",
      "palavraCritica": "comparecer e permanecer em silêncio"
    },
    "comentario": {
      "resolucao": "B. Escolha uma letra para cada afirmação básica. C significa que o investigado comparece, S que permanece em silêncio e R que o relatório é concluído. A frase fica [¬C ∨ (C ∧ S)] → ¬R. A primeira ocorrência de comparecer aparece negada e a segunda, afirmada. São dois usos da mesma proposição. Com três letras independentes há 2 × 2 × 2 = 8 linhas.\n\nAlternativa por alternativa:\nA) Errada: Dezesseis linhas corresponderiam a quatro letras independentes. C e ¬C não podem ser escolhidas livremente, pois o valor de uma determina o da outra.\nB) Certa: Há três proposições básicas, cada uma com duas possibilidades de verdade. A tabela completa percorre as oito combinações de C, S e R.\nC) Errada: Cinco letras exigiriam cinco afirmações elementares distintas. O bloco comparecer e permanecer em silêncio é uma composição de duas já contadas.\nD) Errada: A negação troca V por F e F por V. Calcular ¬C e ¬R pode exigir colunas auxiliares, mas não acrescenta escolhas independentes.\nE) Errada: Doze não é uma potência inteira de dois. A tabela completa dobra de tamanho a cada nova letra, passando de quatro para oito e depois para dezesseis.",
      "fundamento": "Princípio multiplicativo aplicado à tabela-verdade\n\nCom n proposições simples distintas, há 2ⁿ valorações. Aqui n = 3 e 2³ = 8. Fixados C e S, ainda se pode escolher R verdadeiro ou falso. As quatro combinações de C e S geram duas linhas cada. A análise formal independe da plausibilidade prática das combinações.",
      "macete": "Risque temporariamente os conectivos e agrupe cada frase com sua negativa. Quantas decisões de verdadeiro ou falso restam?",
      "erroComum": "Contar o número de ocorrências das frases ou o de colunas de cálculo em vez de contar as variáveis independentes.",
      "comoBancaPensa": "O verbo comparecer aparece duas vezes no antecedente. A repetição testa se o candidato distingue uma nova ocorrência de uma nova proposição."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE232);
