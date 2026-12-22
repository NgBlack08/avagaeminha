/* QuestLab v2 · PC-PE · Lote 294 · Informática
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE294 = [
  {
    "id": "PCPE-63083",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Word",
    "subassunto": "Sumário automático",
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
    "enunciado": "Nessa situação, para obter o resultado pretendido, o escrivão deverá",
    "alternativas": [
      "aplicar negrito e fonte maior a cada título e, em seguida, inserir o sumário pela guia Referências.",
      "aplicar os estilos Título 1 e Título 2 aos títulos e inserir o sumário pela guia Referências.",
      "inserir quebras de seção Próxima Página antes de cada capítulo, pois o sumário é gerado a partir das seções.",
      "marcar cada título com o comando Marcar Entrada, do grupo Índice, que monta o sumário automaticamente.",
      "usar o recurso Mala Direta, da guia Correspondências, vinculando os títulos a uma lista de dados."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "obter o resultado pretendido",
    "cognitivo": {
      "motivo": "O item verifica quais elementos o Word usa para montar e manter um sumário.",
      "palavraCritica": "obter o resultado pretendido"
    },
    "comentario": {
      "resolucao": "B. Aplique Título 1 aos capítulos e Título 2 aos subcapítulos. Insira um sumário automático na guia Referências. O Word usa a hierarquia dos títulos e a paginação para montar a lista, que pode ser atualizada depois.\n\nAlternativa por alternativa:\nA) Errada: Negrito e tamanho da fonte mudam a aparência do texto. Sem estilo de título ou nível de estrutura apropriado, o Word pode omitir esses parágrafos do sumário automático.\nB) Certa: Os estilos de título fornecem os níveis hierárquicos, e o sumário automático da guia Referências reúne as entradas com as páginas correspondentes.\nC) Errada: Quebras de seção permitem variar paginação, cabeçalhos, margens e outras configurações. Por si sós, não criam os níveis que alimentam o sumário.\nD) Errada: Marcar Entrada pertence ao índice remissivo, que organiza termos e indica as páginas em que ocorrem. O sumário usa a estrutura do documento.\nE) Errada: Mala Direta combina um documento modelo com registros de dados para gerar exemplares personalizados. Sua função é distinta da navegação por capítulos.",
      "fundamento": "Um modelo de sumário automático pode atualizar apenas a numeração das páginas ou toda a tabela. Se títulos foram incluídos, removidos ou renomeados, a atualização da tabela inteira incorpora a mudança.\n\nMicrosoft Support, Inserir um sumário e Criar e atualizar um índice remissivo.",
      "macete": "Diferencie as marcas visuais dos níveis de título que o Word reconhece automaticamente.",
      "erroComum": "Formatar os capítulos com aparência de título sem lhes atribuir um nível de estrutura.",
      "comoBancaPensa": "O item verifica quais elementos o Word usa para montar e manter um sumário."
    },
    "textoApoio": "Um escrivão está elaborando, no Microsoft Word 365, um relatório de investigação com vários capítulos e subcapítulos. Ele deseja incluir no início do documento um sumário que liste os títulos com os respectivos números de página e que possa ser atualizado após novas alterações no texto."
  },
  {
    "id": "PCPE-54034",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Word",
    "subassunto": "Mala Direta",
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
    "enunciado": "No Microsoft Word para Microsoft 365, em sua configuração padrão e versão em português, sobre o recurso de Mala Direta, disponível na guia Correspondências, assinale a alternativa correta.",
    "alternativas": [
      "A Mala Direta permite gerar documentos personalizados em massa, combinando um documento principal com uma fonte de dados externa, como uma planilha do Excel.",
      "A Mala Direta exige obrigatoriamente que a fonte de dados esteja em formato de banco de dados Access, não sendo compatível com planilhas do Excel.",
      "Os campos de mesclagem inseridos no documento principal são substituídos permanentemente pelos dados da primeira linha da fonte de dados, ainda antes da conclusão da mesclagem.",
      "A Mala Direta não permite a aplicação de filtros sobre os registros da fonte de dados, sendo obrigatório utilizar todos os registros disponíveis na mesclagem final.",
      "O resultado final da Mala Direta pode ser apenas impresso diretamente, não sendo possível gerar um novo documento do Word com todos os registros mesclados."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "recurso de Mala Direta",
    "cognitivo": {
      "motivo": "O item cobra a relação entre modelo, fonte, filtros e geração da saída.",
      "palavraCritica": "recurso de Mala Direta"
    },
    "comentario": {
      "resolucao": "A. O documento principal fornece o texto comum e os campos de mesclagem. A fonte de dados, como uma planilha do Excel, traz os valores de cada destinatário. O Word combina ambos para produzir versões específicas para os registros selecionados.\n\nAlternativa por alternativa:\nA) Certa: A alternativa descreve a finalidade da ferramenta e dá um exemplo compatível de fonte de dados. Cada linha selecionada fornece os valores para um destinatário.\nB) Errada: O Access é uma origem possível. Uma planilha Excel organizada em colunas para os campos e linhas para os destinatários também pode ser usada.\nC) Errada: A visualização insere valores na exibição de um registro por vez. Os campos continuam no documento principal e são resolvidos para cada destinatário na mesclagem.\nD) Errada: Em Editar Lista de Destinatários, é possível selecionar registros e usar critérios de filtro. Os registros selecionados determinam o conjunto final.\nE) Errada: Concluir e Mesclar pode gerar outro documento do Word com as cartas ou outros registros mesclados por meio de Editar Documentos Individuais.",
      "fundamento": "Os cabeçalhos da fonte identificam campos como Nome ou Endereço. Inserir os campos no modelo determina a posição dos valores. Visualizar Resultados permite conferir o preenchimento antes de gerar a saída.\n\nMicrosoft Support, Usar mala direta e Visualizar Resultados.",
      "macete": "Identifique o que permanece fixo no modelo e o que varia conforme cada registro.",
      "erroComum": "Confundir a prévia de um destinatário com a substituição definitiva dos campos no documento principal.",
      "comoBancaPensa": "O item cobra a relação entre modelo, fonte, filtros e geração da saída."
    }
  },
  {
    "id": "PCPE-55469",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Excel",
    "subassunto": "Soma, critérios e referências",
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
    "enunciado": "Considere uma planilha do Microsoft Excel, em português, na qual as células A1, A2 e A3 contêm, respectivamente, os valores 10, 20 e 30, e a célula B1 contém a fórmula =SOMA(A1:A3). A respeito de cálculos, referências e funções desse aplicativo, assinale a alternativa correta.",
    "alternativas": [
      "A referência $A$1 é classificada como relativa, pois o cifrão indica que tanto a coluna quanto a linha serão ajustadas automaticamente quando a fórmula for copiada.",
      "Ao copiar a fórmula contida em B1 para a célula B2, o intervalo A1:A3 permanecerá inalterado, uma vez que referências escritas sem cifrão não são ajustadas na cópia.",
      "A função CONT.SE conta as células de um intervalo que atendem a um critério informado, ao passo que a função CONT.NÚM conta as células do intervalo que contêm números.",
      "O operador de exponenciação é representado pelo símbolo &, que também pode ser utilizado para concatenar textos de duas células diferentes em uma mesma fórmula.",
      "A fórmula =SOMA(A1:A3) retornará a mensagem de erro #VALOR! sempre que o intervalo indicado contiver células vazias misturadas a valores numéricos."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "cálculos, referências e funções",
    "cognitivo": {
      "motivo": "O item testa distinções entre funções de agregação e regras de referência.",
      "palavraCritica": "cálculos, referências e funções"
    },
    "comentario": {
      "resolucao": "C. CONT.SE conta as células que satisfazem o critério fornecido. CONT.NÚM conta as células numéricas no intervalo dado. Na planilha, a fórmula em B1 calcula 10 + 20 + 30 = 60, enquanto CONT.NÚM aplicada ao mesmo intervalo retornaria 3.\n\nAlternativa por alternativa:\nA) Errada: Os cifrões de $A$1 travam coluna e linha. Em uma cópia da fórmula, a referência continua apontando para A1.\nB) Errada: Como A1:A3 é uma referência relativa, a cópia de B1 para B2 avança uma linha nas duas extremidades e resulta em =SOMA(A2:A4).\nC) Certa: CONT.SE usa um critério, como maior que 10, para decidir quais células entram na contagem. CONT.NÚM conta os valores numéricos do intervalo.\nD) Errada: O operador & concatena texto. Para potenciação, o Excel usa ^, como no exemplo =2^3, que retorna 8.\nE) Errada: Células vazias em um intervalo dado à função SOMA deixam a soma intacta. Com 10, célula vazia e 30, o resultado é 40.",
      "fundamento": "SOMA agrega os valores numéricos. CONT.NÚM devolve a quantidade de células numéricas. CONT.SE devolve a quantidade de células que correspondem ao teste, que pode ser numérico, textual ou referir-se a uma condição.\n\nMicrosoft Support, Função SOMA, Funções do Excel por categoria e Mover ou copiar uma fórmula no Excel.",
      "macete": "Verifique se é preciso somar valores, contar números ou contar células por critério.",
      "erroComum": "Tomar a ausência de cifrão como posição fixa ou confundir a quantidade de valores com sua soma.",
      "comoBancaPensa": "O item testa distinções entre funções de agregação e regras de referência."
    }
  },
  {
    "id": "PCPE-59040",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Excel",
    "subassunto": "Precedência de potência, multiplicação e soma",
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
    "enunciado": "Em uma planilha do Microsoft Excel, em português, a célula A1 contém o valor 2, a célula A2 contém o valor 3 e a célula A3 contém o valor 4. Na célula B1 foi digitada a fórmula =A1+A2*A3^2. Considerando as regras de precedência dos operadores aritméticos, assinale a alternativa que apresenta o resultado exibido em B1 e sua justificativa.",
    "alternativas": [
      "400, porque o Excel resolve os operadores estritamente da esquerda para a direita, na ordem em que aparecem na fórmula.",
      "146, porque a multiplicação, por ser operação de maior prioridade, é resolvida antes da exponenciação.",
      "50, porque a exponenciação é resolvida em primeiro lugar, seguida da multiplicação e, por último, da adição.",
      "Uma mensagem de erro do tipo #VALOR!, porque não é permitido combinar três operadores aritméticos distintos em uma mesma fórmula.",
      "20, porque a adição entre células adjacentes tem prioridade sobre as demais operações quando as referências pertencem à mesma coluna."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "regras de precedência dos operadores aritméticos",
    "cognitivo": {
      "motivo": "O item exige acertar o número e justificar o agrupamento que o produz.",
      "palavraCritica": "regras de precedência dos operadores aritméticos"
    },
    "comentario": {
      "resolucao": "C. Substitua as referências pelos valores em =2+3*4^2. Primeiro 4^2 = 16, depois 3 × 16 = 48 e, por fim, 2 + 48 = 50. A alternativa C apresenta o valor e a ordem corretos.\n\nAlternativa por alternativa:\nA) Errada: O valor 400 sai da leitura integral da esquerda para a direita, pois ((2 + 3) × 4)^2 = 400. Essa leitura desrespeita as prioridades dos operadores.\nB) Errada: O valor 146 sai de 2 + (3 × 4)^2. Ele agrupa indevidamente a multiplicação antes da potência que se aplica ao 4.\nC) Certa: A potência aplicada a 4 produz 16. Multiplicar por 3 e adicionar 2, nessa ordem, produz o valor exibido 50.\nD) Errada: A combinação dos três operadores é válida em uma só fórmula. As referências indicadas fornecem números adequados a todas as operações.\nE) Errada: O 20 coincide com (2 + 3) × 4 e deixa de aplicar a potência. Estar na mesma coluna é irrelevante para a prioridade da adição.",
      "fundamento": "Na expressão apresentada, ^ tem prioridade sobre *, e * tem prioridade sobre +. Parênteses podem mudar o agrupamento. Para operadores com a mesma prioridade, a avaliação segue da esquerda para a direita.\n\nMicrosoft Support, Operadores de cálculo e precedência no Excel.",
      "macete": "Escreva a expressão numérica e sublinhe a base da potência antes de começar a calcular.",
      "erroComum": "Aplicar avaliação da esquerda para a direita a operações de prioridades diferentes.",
      "comoBancaPensa": "O item exige acertar o número e justificar o agrupamento que o produz."
    }
  },
  {
    "id": "PCPE-59217",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Excel",
    "subassunto": "Contagem de números e células preenchidas",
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
    "enunciado": "Um usuário, utilizando o MS-Excel 365, em português e em sua configuração padrão, preencheu uma planilha da seguinte forma: na célula A1, digitou o número 10; na célula A2, digitou o número 20; na célula A3, digitou a palavra Aprovado; na célula A4, digitou o número 0; e deixou a célula A5 sem qualquer conteúdo. Em seguida, inseriu na célula B1 a fórmula =CONT.NÚM(A1:A5) e, na célula B2, a fórmula =CONT.VALORES(A1:A5). Assinale a alternativa que apresenta, respectivamente, os valores exibidos nas células B1 e B2.",
    "alternativas": [
      "2 e 3.",
      "3 e 4.",
      "3 e 5.",
      "4 e 4.",
      "4 e 5."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "valores exibidos nas células B1 e B2",
    "cognitivo": {
      "motivo": "O item separa zero, texto e vazio para testar os critérios das duas funções.",
      "palavraCritica": "valores exibidos nas células B1 e B2"
    },
    "comentario": {
      "resolucao": "B. CONT.NÚM conta A1, A2 e A4, pois 10, 20 e zero são números. Portanto, B1 exibe 3. CONT.VALORES conta também A3, que contém o texto Aprovado. Como A5 está realmente vazia, B2 exibe 4.\n\nAlternativa por alternativa:\nA) Errada: O par 2 e 3 exclui o zero de ambas as contagens. Zero é valor numérico e ocupa a célula A4.\nB) Certa: O número zero entra nas duas funções, o texto entra apenas em CONT.VALORES e a célula vazia fica fora de ambas. Isso dá 3 e 4.\nC) Errada: A contagem de números está correta. O segundo resultado precisaria contar A5, embora ela esteja completamente vazia.\nD) Errada: O segundo resultado está correto. Para chegar a 4 números, seria preciso incluir A3 ou A5, e nenhuma delas contém valor numérico.\nE) Errada: Os dois totais excedem os resultados efetivos. O texto entra somente em CONT.VALORES, e a última célula vazia fica fora das duas.",
      "fundamento": "CONT.NÚM conta valores numéricos no intervalo. CONT.VALORES conta conteúdo, inclusive texto e uma cadeia vazia produzida por fórmula, mas o caso apresenta uma célula sem conteúdo, que fica fora da contagem.\n\nMicrosoft Support, Função CONT.VALORES e Maneiras de contar valores em uma planilha.",
      "macete": "Classifique cada célula em número, outro conteúdo ou vazia, antes de somar as ocorrências.",
      "erroComum": "Tratar o valor zero como se a célula estivesse vazia.",
      "comoBancaPensa": "O item separa zero, texto e vazio para testar os critérios das duas funções."
    }
  },
  {
    "id": "PCPE-61215",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Excel",
    "subassunto": "Formatação condicional",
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
    "enunciado": "Acerca da formatação condicional no Microsoft Excel, assinale a opção correta.",
    "alternativas": [
      "A formatação condicional altera o valor armazenado na célula quando a condição definida pela regra é satisfeita pelo conteúdo.",
      "Cada intervalo admite uma única regra de formatação condicional, de modo que a criação de nova regra substitui a regra anterior.",
      "As regras de formatação condicional são estáticas: aplicadas uma vez, não acompanham a alteração posterior do conteúdo das células.",
      "A formatação condicional aplica formato à célula somente enquanto a condição da regra for atendida, sem alterar o conteúdo armazenado.",
      "A formatação condicional do tipo escala de cores exige que o usuário informe, para cada célula, a cor correspondente ao seu valor."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "formatação condicional no Microsoft Excel",
    "cognitivo": {
      "motivo": "O item distingue atualização dinâmica, múltiplas regras e escala automática de cores.",
      "palavraCritica": "formatação condicional no Microsoft Excel"
    },
    "comentario": {
      "resolucao": "D. A formatação condicional usa os valores das células ou o resultado de uma fórmula para aplicar formatos. Quando a condição deixa de ser satisfeita, a regra deixa de impor aquele formato à célula. O dado armazenado permanece disponível para os cálculos.\n\nAlternativa por alternativa:\nA) Errada: A regra atua sobre a apresentação, como cor, ícone ou barra de dados. O conteúdo digitado ou calculado continua sendo o mesmo.\nB) Errada: Um intervalo pode ter várias regras. O gerenciador permite editar sua ordem e controlar conflitos, inclusive com a opção Parar se Verdadeiro quando aplicável.\nC) Errada: As regras acompanham os valores ou fórmulas de que dependem. Uma nota alterada pode passar a satisfazer a condição e receber outro destaque.\nD) Certa: A opção preserva as duas propriedades do recurso, alterar o formato segundo a condição e manter o conteúdo da célula.\nE) Errada: Uma escala de cores atribui cores conforme os valores e os limites definidos para o intervalo. Ela dispensa preencher uma cor célula por célula.",
      "fundamento": "As regras podem realçar ocorrências acima de um limite ou indicar a posição de valores em uma escala. A edição do dado pode mudar a aplicação da regra sem regravar o conteúdo.\n\nMicrosoft Support, Utilizar formatação condicional para realçar informações no Excel.",
      "macete": "Separe o valor armazenado da aparência que o Excel aplica a ele.",
      "erroComum": "Confundir uma regra de exibição com uma função que muda o valor da célula.",
      "comoBancaPensa": "O item distingue atualização dinâmica, múltiplas regras e escala automática de cores."
    }
  },
  {
    "id": "PCPE-61338",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Excel",
    "subassunto": "Classificação por níveis e importação de texto",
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
    "enunciado": "O setor administrativo de uma unidade prisional mantém, no Microsoft Excel em versão 2016 ou superior, uma planilha com o registro de visitas, organizada em colunas de data, nome do visitante, grau de parentesco e ala de destino. O servidor responsável precisa apresentar os registros ordenados por ala e, dentro de cada ala, da data mais recente para a mais antiga. Além disso, deve incorporar à mesma pasta de trabalho uma tabela mantida em um arquivo de texto gerado por outro sistema. A respeito dos recursos da guia Dados aplicáveis a essa situação, assinale a alternativa correta.",
    "alternativas": [
      "O comando Classificar admite vários níveis de ordenação, aplicados em sequência, e o grupo Obter e Transformar Dados importa a tabela do arquivo de texto.",
      "A classificação de dados aceita um único critério por vez, de modo que a ordenação por ala e por data exige a criação prévia de uma coluna auxiliar concatenada.",
      "O comando Filtro exclui em definitivo da planilha as linhas que não atendem ao critério informado, sendo esse o recurso indicado para ordenar os registros.",
      "A importação do arquivo de texto é feita pelo comando Texto para Colunas, que estabelece um vínculo permanente entre a planilha e o arquivo de origem.",
      "A ordenação por data exige que a coluna esteja formatada como texto, pois o Excel classifica datas apenas em ordem alfabética do conteúdo exibido na célula."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "recursos da guia Dados",
    "cognitivo": {
      "motivo": "O item combina dois passos do fluxo de trabalho e troca os recursos que os executam.",
      "palavraCritica": "recursos da guia Dados"
    },
    "comentario": {
      "resolucao": "A. No Excel para Windows, configure a classificação primeiro por ala e depois por data, da mais recente para a mais antiga. Ainda na guia Dados, obtenha a tabela externa com o conector de texto ou CSV de Obter e Transformar Dados.\n\nAlternativa por alternativa:\nA) Certa: Classificar admite níveis. O primeiro agrupa os registros por ala, o segundo ordena as datas dentro de cada ala, e Obter e Transformar importa a tabela do arquivo de texto.\nB) Errada: O diálogo de classificação oferece Adicionar Nível. A ordenação por duas colunas pode ser definida diretamente, sem coluna auxiliar.\nC) Errada: Filtro oculta temporariamente as linhas fora do critério. Para organizar a sequência por ala e data, o comando apropriado é Classificar.\nD) Errada: Texto para Colunas divide dados já presentes na planilha, por exemplo, usando um delimitador. Importar dados de arquivo é uma tarefa executada pelo conector.\nE) Errada: No Excel, datas reconhecidas podem ser ordenadas cronologicamente. Se a coluna for mantida como texto, a ordem pode ser alfabética e divergir da sequência de datas.",
      "fundamento": "Em Dados, a classificação por níveis mantém as linhas dos registros unidas ao aplicar os critérios em sequência. A documentação do Power Query inclui Texto/CSV em Excel 2016 ou posterior para Windows. A disponibilidade de conectores depende da versão e plataforma.\n\nMicrosoft Support, Classificar dados, Importar ou exportar arquivos de texto e Origens de dados do Power Query em versões do Excel.",
      "macete": "Identifique o critério principal, o de desempate e se a origem dos dados já está na planilha ou em arquivo externo.",
      "erroComum": "Confundir a divisão de uma célula em colunas com a importação de uma tabela de outro arquivo.",
      "comoBancaPensa": "O item combina dois passos do fluxo de trabalho e troca os recursos que os executam."
    }
  },
  {
    "id": "PCPE-62249",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Excel",
    "subassunto": "Cópia e movimento de fórmulas",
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
    "enunciado": "Acerca de fórmulas e referências de células no Excel do Microsoft 365, assinale a opção correta.",
    "alternativas": [
      "Ao copiar a fórmula =A1+B1 da célula C1 para a célula C2, o Excel mantém a fórmula =A1+B1, pois as referências sem o símbolo $ são consideradas absolutas.",
      "Se a célula C1 contiver a fórmula =A1*$B$1 e ela for copiada para a célula C2, a fórmula em C2 será =A2*$B$1, pois a referência relativa é ajustada e a absoluta permanece fixa.",
      "Na referência mista $A1, tanto a coluna A quanto a linha 1 se ajustam livremente quando a fórmula é copiada, já que o símbolo $ só tem efeito em fórmulas com funções.",
      "A tecla F2, pressionada durante a edição de uma referência na fórmula, alterna a referência entre relativa, absoluta e mista, na sequência A1, $A$1, A$1 e $A1.",
      "Ao recortar a célula C1, que contém =A1+B1, e colá-la na célula D5, a fórmula passa a ser =B5+C5, da mesma forma que ocorreria na operação de copiar e colar."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "fórmulas e referências de células",
    "cognitivo": {
      "motivo": "O item cobra os efeitos da cópia e do recorte, a leitura do cifrão e o atalho de edição.",
      "palavraCritica": "fórmulas e referências de células"
    },
    "comentario": {
      "resolucao": "B. A cópia de C1 para C2 desloca a fórmula uma linha para baixo. A1 vira A2 porque é relativa. $B$1 mantém a coluna B e a linha 1 fixas. A fórmula copiada fica =A2*$B$1.\n\nAlternativa por alternativa:\nA) Errada: As duas referências são relativas. Ao copiar C1 para C2, =A1+B1 passa a =A2+B2.\nB) Certa: A1 acompanha a descida de uma linha e $B$1 permanece fixa. O resultado em C2 corresponde exatamente à opção.\nC) Errada: O cifrão em $A1 fixa a coluna A, mesmo em uma expressão sem funções. A linha 1 permanece relativa.\nD) Errada: O atalho que alterna entre tipos de referência na edição é F4. F2 coloca a célula em modo de edição.\nE) Errada: Recortar e colar move a fórmula. Nesse movimento, =A1+B1 preserva suas referências mesmo com D5 como novo endereço.",
      "fundamento": "Na cópia, cada coordenada sem cifrão acompanha o deslocamento. Em uma referência mista, apenas a coordenada antecedida de cifrão fica fixa. O movimento por recorte preserva as referências internas da fórmula.\n\nMicrosoft Support, Mover ou copiar uma fórmula no Excel e Atalhos de teclado no Excel.",
      "macete": "Identifique primeiro se a ação é copiar ou mover. Na cópia, confira separadamente coluna e linha.",
      "erroComum": "Aplicar ao recorte o ajuste automático próprio da cópia.",
      "comoBancaPensa": "O item cobra os efeitos da cópia e do recorte, a leitura do cifrão e o atalho de edição."
    }
  },
  {
    "id": "PCPE-62888",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Excel",
    "subassunto": "Referências mistas em cópia diagonal",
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
    "enunciado": "Em uma planilha do Microsoft Excel do Microsoft 365, a célula C3 contém a fórmula =A3*$B$1+B$2. Essa célula foi copiada, por meio da combinação de teclas CTRL + C, e colada, por meio da combinação CTRL + V, na célula D5.\n\nConsiderando essa situação hipotética, assinale a opção que apresenta a fórmula que passará a constar da célula D5.",
    "alternativas": [
      "=A5*$B$1+B$4",
      "=B5*$C$1+C$2",
      "=B5*$B$1+B$2",
      "=A3*$B$1+C$4",
      "=B5*$B$1+C$2"
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "fórmula que passará a constar da célula D5",
    "cognitivo": {
      "motivo": "O item verifica se o candidato aplica três tipos de referência na mesma cópia.",
      "palavraCritica": "fórmula que passará a constar da célula D5"
    },
    "comentario": {
      "resolucao": "E. De C3 para D5, a cópia avança uma coluna e duas linhas. A3 acompanha os dois deslocamentos e vira B5. $B$1 fica intacta. Em B$2, só a coluna pode avançar, produzindo C$2. O resultado é =B5*$B$1+C$2.\n\nAlternativa por alternativa:\nA) Errada: A referência A3 deveria avançar também na coluna, tornando-se B5. A linha de B$2 tem cifrão e deve permanecer 2.\nB) Errada: A opção desloca a coluna de $B$1 para C indevidamente. O cifrão à esquerda da letra mantém B fixa.\nC) Errada: A opção acerta o deslocamento de A3 e a referência absoluta, mas B$2 tem coluna relativa e precisa passar a C$2.\nD) Errada: A3 deve virar B5. Já B$2 permite mudar a coluna para C, mas fixa o número da linha em 2.\nE) Certa: A alternativa aplica cada deslocamento conforme o cifrão. Preserva $B$1, move A3 para B5 e transforma B$2 em C$2.",
      "fundamento": "Microsoft Support · Regras de cópia\n\nNas referências relativas, cada coordenada segue o deslocamento do endereço da fórmula. Em referências mistas, a posição exata do cifrão indica a única coordenada protegida.",
      "macete": "Calcule o deslocamento em duas dimensões antes de reescrever cada endereço.",
      "erroComum": "Ler B$2 como se a coluna também estivesse bloqueada ou deslocar a linha marcada com cifrão.",
      "comoBancaPensa": "O item verifica se o candidato aplica três tipos de referência na mesma cópia."
    }
  },
  {
    "id": "PCPE-66769",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Excel",
    "subassunto": "Precedência de divisão, multiplicação, soma e subtração",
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
    "enunciado": "Em uma planilha do Microsoft Excel 365, em sua configuração padrão, as células A1, B1, C1 e D1 contêm, respectivamente, os valores 20, 4, 2 e 3. Na célula E1, foi digitada a fórmula =A1+B1/C1*D1-B1. Nessa situação hipotética, assinale a opção que apresenta o valor exibido na célula E1 após o pressionamento da tecla Enter.",
    "alternativas": [
      "22",
      "32",
      "12",
      "18",
      "16,67"
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "valor exibido na célula E1",
    "cognitivo": {
      "motivo": "O item testa o desempate entre duas operações de mesma prioridade.",
      "palavraCritica": "valor exibido na célula E1"
    },
    "comentario": {
      "resolucao": "A. Substitua pelos valores em =20+4/2*3-4. Divisão e multiplicação têm a mesma prioridade, logo 4 ÷ 2 = 2 vem antes de 2 × 3 = 6. Restam 20 + 6 - 4 = 22, o valor da alternativa A.\n\nAlternativa por alternativa:\nA) Certa: Calcular 4 ÷ 2, multiplicar por 3 e então somar 6 e subtrair 4 de 20 dá 22.\nB) Errada: O 32 sai do cálculo da esquerda para a direita, ((20 + 4)/2) × 3 − 4, que ignora a precedência dos operadores.\nC) Errada: A parcela intermediária precisa ser adicionada aos 20. O valor 12 fica abaixo até de 20 menos 4, antes de considerar a adição dos 6.\nD) Errada: O valor 18 coincide com 20 + 2 - 4. Isso deixaria de multiplicar o quociente 2 por D1, cujo valor é 3.\nE) Errada: O valor arredondado 16,67 resulta de agrupar erroneamente 2 × 3 no denominador de 4 ÷ (2 × 3). A expressão original não tem esses parênteses.",
      "fundamento": "A lista de precedência põe multiplicação e divisão no mesmo nível, antes de adição e subtração. Para desempate no mesmo nível, usa-se a ordem da esquerda para a direita.\n\nMicrosoft Support, Operadores de cálculo e precedência no Excel.",
      "macete": "Resolva toda a parcela que contém divisão e multiplicação antes de voltar à soma e à subtração.",
      "erroComum": "Supor que, por aparecer ao lado do divisor, a multiplicação deve sempre ser calculada dentro do denominador.",
      "comoBancaPensa": "O item testa o desempate entre duas operações de mesma prioridade."
    }
  },
  {
    "id": "PCPE-55477",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Excel",
    "subassunto": "Função SE e teste lógico",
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
    "enunciado": "Em uma planilha do Microsoft Excel, em português, a célula A1 contém o valor 7 e a célula B1 contém a fórmula =SE(A1>=6;\"APROVADO\";\"REPROVADO\"). Considerando o funcionamento das funções nesse aplicativo e os recursos da caixa de diálogo Inserir Função, assinale a alternativa correta.",
    "alternativas": [
      "A função SE exige o preenchimento obrigatório do argumento correspondente ao valor falso.",
      "A caixa Inserir Função permite localizar apenas as funções da categoria Financeira.",
      "O operador >= não é reconhecido pelo Excel, que utiliza a forma => nas comparações.",
      "O conteúdo exibido em B1 será APROVADO, pois o teste lógico da função é verdadeiro.",
      "A função MÉDIA desconsidera os valores numéricos e calcula apenas as células de texto."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "funcionamento das funções nesse aplicativo",
    "cognitivo": {
      "motivo": "O item testa o resultado de uma fórmula junto com regras de sintaxe e interface.",
      "palavraCritica": "funcionamento das funções nesse aplicativo"
    },
    "comentario": {
      "resolucao": "D. O teste A1>=6 compara 7 com 6. Como 7 é maior ou igual a 6, o teste é verdadeiro, e SE seleciona APROVADO, que é o segundo argumento da fórmula. REPROVADO é o resultado reservado à condição falsa.\n\nAlternativa por alternativa:\nA) Errada: Na sintaxe documentada, valor_se_falso aparece entre colchetes. Isso indica que o argumento é opcional.\nB) Errada: Inserir Função permite pesquisar funções de categorias diferentes, como Lógica, Estatística ou Texto, além das financeiras.\nC) Errada: A comparação maior ou igual em fórmula usa >=, na ordem mostrada no enunciado. A sequência => está invertida.\nD) Certa: A condição de aprovação é verdadeira para o valor 7. Por isso, o Excel exibe o primeiro retorno, APROVADO.\nE) Errada: MÉDIA calcula a média aritmética de valores numéricos. Texto em células de um intervalo é desconsiderado nessa operação.",
      "fundamento": "Estrutura e retorno da função SE\n\nSE avalia um teste e retorna o argumento correspondente ao resultado lógico. Neste exemplo, a fronteira inclui o valor 6, já que foi usado maior ou igual.",
      "macete": "Calcule o teste usando o conteúdo da célula e só então leia o retorno correspondente.",
      "erroComum": "Inverter a ordem dos argumentos de retorno ou interpretar >= como se fosse apenas maior.",
      "comoBancaPensa": "O item testa o resultado de uma fórmula junto com regras de sintaxe e interface."
    }
  },
  {
    "id": "PCPE-55538",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Planilhas eletrônicas",
    "subassunto": "Referência absoluta em Excel e Calc",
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
    "enunciado": "No que se refere aos editores de planilhas eletrônicas (Microsoft Excel e LibreOffice Calc), assinale a alternativa correta.",
    "alternativas": [
      "A referência absoluta, indicada pelo cifrão (ex.: $A$1), mantém fixas a coluna e a linha quando a fórmula que a contém é copiada para outras células.",
      "No LibreOffice Calc, a extensão padrão dos arquivos é o formato .xlsx, próprio do pacote da Microsoft.",
      "O operador utilizado para a potenciação (exponenciação) nas fórmulas é o símbolo de cerquilha (#).",
      "A referência relativa (ex.: A1) permanece inalterada ao ser copiada, ao contrário da absoluta, que se ajusta automaticamente.",
      "A função SOMA desconsidera as células que contêm o valor zero, somando apenas números diferentes de zero."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "Microsoft Excel e LibreOffice Calc",
    "cognitivo": {
      "motivo": "O item verifica o comportamento comum das referências e características básicas dos dois editores.",
      "palavraCritica": "Microsoft Excel e LibreOffice Calc"
    },
    "comentario": {
      "resolucao": "A. $A$1 é referência absoluta nas duas coordenadas. A fórmula copiada mantém a coluna A porque existe um cifrão antes da letra e mantém a linha 1 porque existe um cifrão antes do número.\n\nAlternativa por alternativa:\nA) Certa: A alternativa é correta porque travar ambas as coordenadas preserva A1 quando se copia uma fórmula que contém $A$1.\nB) Errada: O formato nativo do Calc é Planilha OpenDocument, de extensão .ods. O aplicativo também consegue trabalhar com arquivos .xlsx.\nC) Errada: A potenciação é representada por ^. A cerquilha aparece em outros contextos e não é operador de potência.\nD) Errada: A referência sem cifrões acompanha o deslocamento da cópia. A absoluta $A$1 permanece fixa nas duas dimensões.\nE) Errada: SOMA não exclui zeros. Somar zero apenas não altera o total.",
      "fundamento": "Se uma fórmula em B2 é copiada para C3, uma ocorrência de A1 se torna B2 e $A$1 permanece $A$1. A distinção decorre do cifrão em cada coordenada, independentemente de a fórmula usar uma função.\n\nMicrosoft Support, Mover ou copiar uma fórmula no Excel e Função SOMA. LibreOffice Help, Endereços e referências e Formatos de arquivos XML.",
      "macete": "Leia cada cifrão como a trava do elemento imediatamente posterior.",
      "erroComum": "Confundir ausência de impacto no total com exclusão do zero pela função SOMA.",
      "comoBancaPensa": "O item verifica o comportamento comum das referências e características básicas dos dois editores."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE294);
