/* QuestLab v2 · PC-PE · Lote 227 · Informática
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE227 = [
  {
    "id": "PCPE-4772",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows",
    "subassunto": "Sincronização de arquivos",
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
    "enunciado": "Assinale a opção que apresenta o aplicativo da Microsoft que permite realizar becape automático de arquivos, fotos e configurações, bem como sincronizá-los com todos os dispositivos utilizados pelo usuário com sistema operacional Windows.",
    "alternativas": [
      "Onedrive.",
      "Teams.",
      "Bing.",
      "Sharepoint.",
      "Outlook."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "becape automático",
    "cognitivo": {
      "motivo": "O trecho sobre arquivos pessoais diferencia o OneDrive das ferramentas de colaboração. A palavra configurações amplia o enunciado além da função isolada do cliente.",
      "palavraCritica": "becape automático"
    },
    "comentario": {
      "resolucao": "A. Pense no que deve acontecer quando o usuário abre outro computador e entra com a mesma conta. Para reencontrar fotos e documentos, precisa que as pastas escolhidas estejam sincronizadas com o armazenamento em nuvem. Entre as opções, o OneDrive cumpre esse papel. A menção às configurações exige uma ressalva. O Windows também usa a conta Microsoft e opções próprias de backup para guardar preferências.\n\nAlternativa por alternativa:\nA) Certa: O OneDrive sincroniza arquivos das pastas protegidas e permite acessá-los nos dispositivos conectados à conta. É o componente de armazenamento procurado.\nB) Errada: O Teams reúne conversas, reuniões e colaboração. Ao compartilhar arquivos, pode usar o próprio OneDrive ou o SharePoint como armazenamento.\nC) Errada: O Bing permite pesquisar na Web. Uma conta usada no buscador não estabelece uma cópia automática das pastas do computador.\nD) Errada: O SharePoint organiza sites e bibliotecas de equipes. Mesmo quando uma biblioteca é sincronizada no computador, o cliente de sincronização pode ser o OneDrive.\nE) Errada: O Outlook sincroniza itens como mensagens e compromissos. Essa sincronização não cobre as pastas de fotos e documentos do Windows.",
      "fundamento": "Microsoft Support — Backup do Windows e OneDrive\n\nA documentação explica que os arquivos das pastas selecionadas são “sincronizados com o OneDrive”. Já as preferências compatíveis são tratadas pelas opções do Backup do Windows associadas à conta Microsoft. A escolha do OneDrive identifica o serviço de arquivos e não implica que o aplicativo copie sozinho todas as configurações do sistema.",
      "macete": "Ao trocar de PC, onde você procura as fotos e onde escolhe quais preferências lembrar? Separe armazenamento de configuração.",
      "erroComum": "Atribuir ao aplicativo de nuvem a restauração integral do computador só porque os arquivos reaparecem após o login.",
      "comoBancaPensa": "O trecho sobre arquivos pessoais diferencia o OneDrive das ferramentas de colaboração. A palavra configurações amplia o enunciado além da função isolada do cliente."
    }
  },
  {
    "id": "PCPE-53151",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows",
    "subassunto": "Elementos da interface",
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
    "enunciado": "Assinale a opção que corresponde ao elemento especificamente projetado na interface do Windows que permite ao usuário visualizar os programas abertos e alternar entre eles.",
    "alternativas": [
      "Windows Explorer",
      "Área de Trabalho",
      "Lixeira",
      "Barra de Tarefas",
      "Menu Iniciar"
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "alternar entre eles",
    "cognitivo": {
      "motivo": "O verbo visualizar poderia sugerir a área de trabalho. A exigência de alternar entre programas já abertos delimita a função procurada.",
      "palavraCritica": "alternar entre eles"
    },
    "comentario": {
      "resolucao": "D. Imagine que um navegador ocupa toda a tela e uma planilha está aberta atrás dele. Para trazer a planilha à frente, procure o botão do aplicativo na barra de tarefas. Se houver várias janelas agrupadas, as miniaturas ajudam a escolher a desejada. O elemento pedido precisa indicar o que está em execução e permitir a mudança de janela.\n\nAlternativa por alternativa:\nA) Errada: O Explorador de Arquivos apresenta unidades, pastas e documentos. Ele próprio pode ter várias janelas representadas na barra de tarefas.\nB) Errada: A área de trabalho é o espaço onde aparecem janelas e atalhos. Um atalho pode continuar ali com o programa fechado.\nC) Errada: A Lixeira reúne itens excluídos que ainda podem ser restaurados. Seu conteúdo não acompanha quais aplicativos estão ativos.\nD) Certa: A barra de tarefas mostra indicadores de aplicativos abertos e permite selecionar uma janela por meio do respectivo botão ou da prévia.\nE) Errada: O menu Iniciar ajuda a encontrar e executar aplicativos instalados. A lista de instalados inclui programas sem nenhuma janela aberta.",
      "fundamento": "Microsoft Support — Funções da barra de tarefas\n\nA Microsoft inclui entre as funções da barra “alternar entre janelas abertas”. Um aplicativo fixado pode exibir o ícone mesmo fechado. Para identificar a execução, observe também o indicador associado ao botão e as janelas disponíveis na prévia.",
      "macete": "Feche o aplicativo sem desafixá-lo. O que permanece na barra e o que desaparece?",
      "erroComum": "Tomar a simples presença de um ícone fixado como prova de que há uma janela aberta.",
      "comoBancaPensa": "O verbo visualizar poderia sugerir a área de trabalho. A exigência de alternar entre programas já abertos delimita a função procurada."
    }
  },
  {
    "id": "PCPE-4770",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows",
    "subassunto": "Política de Grupo Local",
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
    "enunciado": "No Windows 10, para se configurar e gerenciar as políticas de grupo, a fim de restringir o acesso a aplicativos e funcionalidades específicas para diferentes usuários do sistema operacional no nível de máquina ou usuário, deve-se",
    "alternativas": [
      "utilizar o Editor de Política de Grupo Local para criar e aplicar políticas que restrinjam o acesso a recursos e configurações para usuários e grupos específicos.",
      "instalar um software de terceiros especializado em gerenciamento de políticas de segurança para configurar as restrições necessárias.",
      "editar diretamente o sistema de registro do Windows para modificar as configurações relacionadas ao acesso a aplicativos e funcionalidades.",
      "modificar as configurações de Contas de Usuário no Painel de Controle para limitar as permissões e direitos dos usuários.",
      "ajustar as permissões de pastas e arquivos por meio do Explorador de Arquivos para controlar o acesso a aplicativos e recursos específicos."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "máquina ou usuário",
    "cognitivo": {
      "motivo": "As opções propõem formas de restringir algum acesso. O critério decisivo é a administração explícita de políticas nos dois escopos.",
      "palavraCritica": "máquina ou usuário"
    },
    "comentario": {
      "resolucao": "A. A restrição pode acompanhar o computador ou a conta que iniciou a sessão. Essa diferença de alcance corresponde às duas grandes áreas do Editor de Política de Grupo Local. Nas edições compatíveis do Windows 10, como Pro e Enterprise, o administrador pode abrir gpedit.msc e localizar a diretiva no ramo adequado ao alvo.\n\nAlternativa por alternativa:\nA) Certa: O editor permite administrar diretivas locais de computador e de usuário. Para distinguir usuários locais, é possível selecionar o objeto de política apropriado no console de gerenciamento.\nB) Errada: Instalar outro produto não é requisito para usar as diretivas locais disponíveis em edições do Windows que incluem o editor.\nC) Errada: Diversas diretivas gravam valores no Registro, mas a edição direta de chaves não oferece a estrutura de administração de objetos de Política de Grupo.\nD) Errada: As opções de contas permitem, por exemplo, mudar o tipo de uma conta. Isso não expõe o conjunto de diretivas de máquina e usuário.\nE) Errada: Permissões sobre um executável podem impedir sua abertura. Essa medida isolada não administra políticas de funcionalidades do Windows nos dois níveis pedidos.",
      "fundamento": "Microsoft Learn — Escopo das políticas administrativas\n\nA documentação distingue “Computer Configuration” e “User Configuration”, em português, Configuração do Computador e Configuração do Usuário. A primeira reúne políticas aplicáveis à máquina e a segunda reúne as referentes ao usuário. A edição Home não inclui o editor local por padrão.",
      "macete": "Se outra pessoa entrar no mesmo computador, a restrição deve acompanhá-la? Use a resposta para decidir qual ramo consultar.",
      "erroComum": "Escolher o Registro por conhecer onde uma configuração é armazenada e desconsiderar a ferramenta pedida para administrar diretivas.",
      "comoBancaPensa": "As opções propõem formas de restringir algum acesso. O critério decisivo é a administração explícita de políticas nos dois escopos."
    }
  },
  {
    "id": "PCPE-44084",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows",
    "subassunto": "Assistentes de inteligência artificial",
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
    "enunciado": "Caso um usuário deseje acionar a instância de inteligência artificial do Windows 11, ele pode fazê-lo por meio do assistente conhecido como",
    "alternativas": [
      "Producer.",
      "Siri.",
      "Gemini.",
      "Copilot.",
      "Authentic."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "Windows 11",
    "cognitivo": {
      "motivo": "A pergunta cobra o nome do produto. Não exige memorizar um atalho que pode mudar entre versões.",
      "palavraCritica": "Windows 11"
    },
    "comentario": {
      "resolucao": "D. A questão pede o nome do assistente de IA da Microsoft acessível no Windows 11. A pista é a associação entre o produto e seu fornecedor. Copilot é o nome usado pela Microsoft para o assistente que recebe solicitações em linguagem natural. A forma de abri-lo pode variar conforme a versão e a configuração do computador.\n\nAlternativa por alternativa:\nA) Errada: Producer não é a denominação usada pela Microsoft para o assistente de IA no Windows 11.\nB) Errada: Siri é o assistente da Apple, associado a dispositivos como iPhone e Mac. O enunciado situa o usuário no ambiente Microsoft.\nC) Errada: Gemini é o assistente do Google. Poder acessá-lo em um navegador no Windows não o transforma no assistente da Microsoft.\nD) Certa: O Microsoft Copilot é o aplicativo de assistência por IA que pode ser aberto no Windows para enviar perguntas e outras solicitações.\nE) Errada: Authentic não identifica o assistente da Microsoft. A semelhança com termos de autenticação não indica uma ferramenta de IA.",
      "fundamento": "Microsoft Support — Acesso ao assistente no Windows\n\nO suporte identifica o produto como “Microsoft Copilot” e descreve seu acesso no Windows. A identificação vale independentemente de haver uma tecla dedicada no teclado ou um ícone fixado na barra de tarefas do dispositivo.",
      "macete": "Associe cada fornecedor ao seu assistente de memória. Que nome corresponde à Apple, ao Google e à Microsoft?",
      "erroComum": "Escolher qualquer serviço de IA que possa ser aberto no navegador de um computador com Windows.",
      "comoBancaPensa": "A pergunta cobra o nome do produto. Não exige memorizar um atalho que pode mudar entre versões."
    }
  },
  {
    "id": "PCPE-52515",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows",
    "subassunto": "Histórico de Arquivos",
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
    "enunciado": "No MS Windows, uma das opções para se fazer o backup apenas das pastas e arquivos selecionados pelo usuário, indicando-se a periodicidade e o período de disponibilidade do backup, é chamada de",
    "alternativas": [
      "Fazer o backup de arquivos no OneDrive.",
      "Fazer backup usando Histórico de arquivos.",
      "Fazer backup agora.",
      "Fazer backup em uma unidade diferente.",
      "Restaurar arquivos de um backup atual."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "periodicidade",
    "cognitivo": {
      "motivo": "Várias alternativas são comandos da área de backup. Só o nome do recurso que administra versões atende simultaneamente às duas condições temporais.",
      "palavraCritica": "periodicidade"
    },
    "comentario": {
      "resolucao": "B. Há duas decisões independentes. A primeira é de quanto em quanto tempo salvar uma versão. A segunda é por quanto tempo mantê-la disponível para recuperação. No Histórico de Arquivos, o usuário configura a proteção das pastas incluídas e as regras para guardar versões anteriores. Uma execução avulsa não resolve as duas necessidades.\n\nAlternativa por alternativa:\nA) Errada: O OneDrive sincroniza as pastas protegidas na nuvem. O par de ajustes de frequência de cópia e retenção local descrito na questão identifica outro recurso.\nB) Certa: O Histórico de Arquivos salva versões do conteúdo incluído em uma unidade de destino e permite definir a frequência das cópias e a retenção.\nC) Errada: Fazer backup agora solicita uma execução imediata. Essa ordem não define quando ocorrerão as próximas cópias nem a idade de descarte.\nD) Errada: Usar uma unidade diferente muda o destino das cópias. A pergunta trata dos intervalos de gravação e conservação.\nE) Errada: Restaurar recupera conteúdo de uma cópia já disponível. A configuração pedida antecede a necessidade de recuperação.",
      "fundamento": "Microsoft Learn — Políticas locais do Histórico de Arquivos\n\nO Histórico de Arquivos separa a frequência das cópias do tempo de retenção das versões salvas. Por exemplo, salvar a cada hora e manter versões por um mês são decisões diferentes. A interface para ajustá-las varia conforme a versão do Windows.",
      "macete": "Frequência diz quando nasce a próxima versão. Retenção diz por quanto tempo a versão antiga fica guardada.",
      "erroComum": "Tratar a periodicidade de gravação como se ela também determinasse a data de descarte das versões.",
      "comoBancaPensa": "Várias alternativas são comandos da área de backup. Só o nome do recurso que administra versões atende simultaneamente às duas condições temporais."
    }
  },
  {
    "id": "PCPE-52510",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Word",
    "subassunto": "Controle e exibição de alterações",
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
    "enunciado": "Tal recurso chama-se",
    "alternativas": [
      "Salvar como.",
      "Marcação Simples.",
      "Mostrar Comentários.",
      "Ortografia e Gramática.",
      "Comparar."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "Tal recurso",
    "cognitivo": {
      "motivo": "A redação aproxima rastreamento e visibilidade. A ausência de Controlar Alterações nas alternativas torna decisivo reconhecer o modo de exibição.",
      "palavraCritica": "Tal recurso"
    },
    "comentario": {
      "resolucao": "B. Há duas operações no Word. Controlar Alterações registra as edições. Marcação Simples mostra uma indicação discreta de que há revisões no trecho, sem exibir todos os detalhes no corpo do texto. Como a opção de ativar o registro não aparece na lista, o gabarito indica o modo de visualização. Para acompanhar novas edições na prática, ative antes o controle.\n\nAlternativa por alternativa:\nA) Errada: Salvar como gera um arquivo com outro nome, local ou formato. Uma segunda cópia não identifica automaticamente cada mudança realizada.\nB) Certa: A Marcação Simples sinaliza na margem os trechos que contêm alterações controladas. É a opção de exibição aceita pela banca.\nC) Errada: Mostrar Comentários dá acesso às observações dos revisores. Pode haver comentários sem alterações de texto ou formatação e vice-versa.\nD) Errada: A verificação ortográfica e gramatical aponta problemas linguísticos. Ela não mantém o histórico das edições feitas pelo revisor.\nE) Errada: Comparar confronta duas versões e pode gerar um documento com as diferenças. A situação pede a visualização de revisões durante a edição de um texto.",
      "fundamento": "Microsoft Support — Registro de revisões e Marcação Simples\n\nSegundo a Microsoft, a Marcação Simples indica as revisões por “uma linha vermelha na margem”. Para examinar inserções, exclusões e mudanças de formatação em detalhe, use Todas as Marcações e confira os tipos exibidos. Alternar a exibição não aceita nem rejeita as revisões.",
      "macete": "Controlar Alterações (Ctrl+Shift+E) registra a edição. Marcação Simples só mostra um sinal na margem.",
      "erroComum": "Aprender pelo gabarito que mudar a visualização basta para começar a registrar as próximas edições.",
      "comoBancaPensa": "A redação aproxima rastreamento e visibilidade. A ausência de Controlar Alterações nas alternativas torna decisivo reconhecer o modo de exibição."
    },
    "textoApoio": "Ao se revisar um texto no MS Word, é possível realizar alterações no texto e na formatação do documento de modo que tais mudanças fiquem visíveis para fins de rastreamento."
  },
  {
    "id": "PCPE-45134",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Excel",
    "subassunto": "Referências mistas",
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
    "enunciado": "Considere que determinado usuário do Microsoft Excel saiba que, por meio da fixação de células, é possível fazer referências absolutas em células. Nessa situação, para fixar a coluna da célula A1 em fórmulas que a referenciam, o referido usuário poderá utilizar o comando",
    "alternativas": [
      "$A1.",
      "$A$1.",
      "A1$.",
      "A1.",
      "A$1."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "fixar a coluna",
    "cognitivo": {
      "motivo": "Uma cópia apenas horizontal daria o mesmo resultado com $A1 e $A$1. A cópia diagonal revela a diferença que separa as opções.",
      "palavraCritica": "fixar a coluna"
    },
    "comentario": {
      "resolucao": "A. Em A1, a letra identifica a coluna e o número identifica a linha. Para manter A e permitir que a linha acompanhe a cópia, escreva =$A1. Se a fórmula estiver em C2 e for copiada para D3, o deslocamento será de uma coluna à direita e uma linha abaixo. A referência resultante será $A2. Esse teste distingue a fixação só da coluna da fixação da célula inteira.\n\nAlternativa por alternativa:\nA) Certa: O cifrão imediatamente antes de A conserva a coluna. Sem cifrão antes do 1, a linha continua relativa e acompanha a cópia.\nB) Errada: A referência $A$1 também fixa a coluna, mas acrescenta a fixação da linha. Ela permaneceria $A$1 até na cópia para baixo, excedendo a fixação específica pedida.\nC) Errada: A1$ coloca o sinal depois do componente numérico. No estilo A1, a marca de fixação deve preceder o componente escolhido.\nD) Errada: Sem cifrão, tanto a coluna como a linha são relativas. No deslocamento de C2 para D3, A1 passaria a B2.\nE) Errada: Em A$1, o cifrão protege a linha 1. A coluna continua livre para mudar de A para B na cópia para a direita.",
      "fundamento": "Microsoft Support — Posição do cifrão no estilo A1\n\nA Microsoft caracteriza $A1 como “coluna absoluta e linha relativa”. O enunciado não diz expressamente que a linha deve permanecer livre. O gabarito adota a leitura de fixar apenas a coluna, pois, se fosse necessário manter igualmente a linha, a escrita adequada seria $A$1.",
      "macete": "Cubra o cifrão e pergunte qual símbolo vem imediatamente depois dele. Esse é o componente que ficará parado na cópia.",
      "erroComum": "Marcar a referência totalmente absoluta ao ler o início do enunciado e deixar de conferir qual parte se pede para fixar.",
      "comoBancaPensa": "Uma cópia apenas horizontal daria o mesmo resultado com $A1 e $A$1. A cópia diagonal revela a diferença que separa as opções."
    }
  },
  {
    "id": "PCPE-37905",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Excel",
    "subassunto": "Referências mistas e funções",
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
    "enunciado": "No uso de planilhas eletrônicas para análise de dados, diversas funções e tipos de referência influenciam diretamente a consistência e o comportamento das fórmulas. Em relação às planilhas eletrônicas, assinale a opção correta.",
    "alternativas": [
      "A função MÉDIA ignora células vazias e zeros no cálculo, pois ambos são tratados como valores ausentes.",
      "Em planilhas eletrônicas, a função CONT.VALORES considera células vazias como zero, o que permite contabilizar registros mesmo quando não há conteúdo explícito.",
      "A função SOMASE permite aplicar um critério sobre um intervalo e somar valores de outro intervalo correspondente, desde que ambos possuam a mesma dimensão.",
      "Referências mistas, como $B3 ou C$2, controlam a fixação parcial de linha ou coluna, permitindo que apenas parte da referência se ajuste quando a fórmula é copiada para outras células.",
      "A função de busca PROCV(VLOOKUP) permite localizar valores em colunas posicionadas tanto à direita quanto à esquerda da coluna utilizada como chave de busca."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "tipos de referência",
    "cognitivo": {
      "motivo": "A questão fala genericamente em planilhas. A referência mista pode ser demonstrada diretamente e o comportamento do Excel fornece um contraexemplo à condição imposta na alternativa sobre SOMASE.",
      "palavraCritica": "tipos de referência"
    },
    "comentario": {
      "resolucao": "D. Aplique o mesmo deslocamento às duas referências mistas. Ao copiar a fórmula =$B3+C$2 uma coluna à direita e uma linha abaixo, a primeira parcela passa a $B4 e a segunda a D$2. O B ficou fixo na primeira e o 2 ficou fixo na segunda. O exemplo mostra como uma única fórmula pode preservar uma coluna de dados e uma linha de cabeçalhos.\n\nAlternativa por alternativa:\nA) Errada: Em um intervalo com 8, zero e uma célula vazia, MÉDIA calcula (8 + 0)/2 = 4. A célula vazia fica fora do divisor, mas o zero participa.\nB) Errada: CONT.VALORES não conta uma célula realmente vazia. Uma célula com zero ou uma fórmula que retorna texto vazio possui conteúdo e entra na contagem.\nC) Errada: No Excel, dimensões iguais são recomendadas. Se o critério cobre A1:A3 e o intervalo de soma informado é B1:B2, SOMASE pode usar B1:B3 a partir da primeira célula. O item erra ao tornar obrigatório o que é recomendação. Quem exige intervalos do mesmo tamanho é SOMASES.\nD) Certa: Em $B3, só a linha se ajusta. Em C$2, só a coluna se ajusta. O cifrão protege exatamente o componente que o segue.\nE) Errada: O PROCV tradicional busca na primeira coluna da matriz e devolve um valor dessa coluna ou de outra à direita. Não retorna diretamente uma coluna à esquerda da chave.",
      "fundamento": "Microsoft Support — Referências mistas e alcance de SOMASE\n\nA referência mista pode ter “uma linha absoluta e uma coluna relativa”, como C$2. Já em SOMASE, a Microsoft usa “should be the same size and shape”, isto é, recomenda o mesmo tamanho e formato. A documentação também explica o cálculo quando os tamanhos diferem. Essa distinção afasta a exigência absoluta no Excel.",
      "macete": "Copie mentalmente a fórmula na diagonal. Qual letra e qual número permaneceram iguais? Depois compare uma célula sem conteúdo com outra que contém zero.",
      "erroComum": "Transferir a exigência de dimensões coincidentes de SOMASES para qualquer função de soma condicional.",
      "comoBancaPensa": "A questão fala genericamente em planilhas. A referência mista pode ser demonstrada diretamente e o comportamento do Excel fornece um contraexemplo à condição imposta na alternativa sobre SOMASE."
    }
  },
  {
    "id": "PCPE-33024",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Redes de computadores",
    "subassunto": "Redes locais",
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
    "enunciado": "A respeito de redes locais (LAN), assinale a opção correta.",
    "alternativas": [
      "As LAN utilizam exclusivamente tecnologia sem fio para garantir mobilidade total dos dispositivos.",
      "O protocolo principal utilizado em LAN é o HTTP, que garante comunicação direta entre switches e roteadores.",
      "As LAN são projetadas para conectar dispositivos em diferentes cidades, por meio de enlaces de longa distância.",
      "Uma característica comum das LAN é a alta taxa de transferência de dados em distâncias curtas, como em área interna a um edifício.",
      "As LAN, cuja instalação requer autorização federal, são geralmente administradas por provedores de Internet."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "redes locais",
    "cognitivo": {
      "motivo": "A questão mistura a definição de rede local, que é de alcance geográfico, com meios de transmissão e requisitos que não a definem.",
      "palavraCritica": "redes locais"
    },
    "comentario": {
      "resolucao": "D. Considere estações de trabalho que trocam arquivos com um servidor no mesmo prédio. A rede que interliga esses equipamentos tem alcance local e pode oferecer alta taxa de transferência no percurso interno. A conexão permanece local tanto para uma estação ligada por cabo quanto para um computador conectado ao ponto de acesso sem fio.\n\nAlternativa por alternativa:\nA) Errada: Ethernet cabeada e Wi-Fi podem coexistir na mesma LAN. A tecnologia sem fio é uma opção de acesso, não uma exigência.\nB) Errada: HTTP é um protocolo de aplicação usado na Web. A comutação de quadros Ethernet em uma LAN não depende de mensagens HTTP entre equipamentos.\nC) Errada: Interligar redes de cidades distantes é uma aplicação típica de uma WAN. Cada unidade pode ter sua própria LAN conectada ao enlace de longa distância.\nD) Certa: O interior de um edifício exemplifica o alcance restrito. Altas taxas de transferência são comuns nesse ambiente, embora o desempenho dependa dos equipamentos e do meio.\nE) Errada: Uma organização pode administrar sua rede interna sem entregá-la ao provedor de Internet. Eventuais normas sobre equipamentos ou frequências não tornam a autorização federal requisito universal de toda LAN.",
      "fundamento": "Cisco — Abrangência de uma rede local\n\nA Cisco descreve os dispositivos de uma LAN como situados em “a single, limited area”, ou seja, em uma única área delimitada. A abrangência geográfica orienta a classificação. A velocidade é uma característica usual, sem um número mínimo de megabits por segundo que defina uma LAN.",
      "macete": "Se o link de Internet cair, quais equipamentos do prédio ainda podem trocar arquivos entre si? Delimite a rede necessária para essa troca.",
      "erroComum": "Interpretar alta velocidade como critério suficiente para chamar qualquer enlace, inclusive interurbano, de LAN.",
      "comoBancaPensa": "A questão mistura a definição de rede local, que é de alcance geográfico, com meios de transmissão e requisitos que não a definem."
    }
  },
  {
    "id": "PCPE-50262",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Computação em nuvem",
    "subassunto": "Comunicação como serviço",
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
    "enunciado": "De acordo com a obra Informática: conceitos básicos, de Fernando de Castro Velloso, o tipo de computação em nuvem caracterizado pelo uso de uma solução de comunicação unificada hospedada em datacenter do provedor ou do fabricante é denominado",
    "alternativas": [
      "CaaS.",
      "SaaS.",
      "DaaS.",
      "PaaS.",
      "IaaS."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "comunicação unificada",
    "cognitivo": {
      "motivo": "A referência à obra delimita o vocabulário cobrado. A mesma sigla pode ter outro significado em perguntas sobre orquestração de contêineres.",
      "palavraCritica": "comunicação unificada"
    },
    "comentario": {
      "resolucao": "A. O cliente contrata uma solução de comunicação operada pelo fornecedor. Em vez de manter sua própria central, por exemplo, pode usar voz, mensagens e conferências hospedadas externamente. Na terminologia adotada pela questão, o C de CaaS vem de Communications. O tipo de serviço entregue ao cliente distingue a resposta das demais modalidades também hospedadas em datacenters.\n\nAlternativa por alternativa:\nA) Certa: Communications as a Service designa a oferta de recursos de comunicação como serviço. O contexto resolve a ambiguidade da sigla, também empregada para contêineres em outros materiais.\nB) Errada: SaaS descreve genericamente o consumo de aplicações prontas em nuvem. Pode abranger um aplicativo de comunicação, mas a questão pede a denominação específica da oferta unificada.\nC) Errada: DaaS pode identificar a entrega de desktops virtuais ou de dados como serviço. Nenhuma dessas leituras caracteriza o conjunto integrado de chamadas e mensagens.\nD) Errada: PaaS fornece um ambiente para desenvolver e implantar aplicações. Aqui o usuário consome as funções de comunicação já oferecidas pelo provedor.\nE) Errada: IaaS disponibiliza recursos de infraestrutura, como processamento, rede e armazenamento. O cliente descrito recebe uma solução funcional acima dessa camada.",
      "fundamento": "Communications as a Service e modelos do NIST SP 800-145\n\nA sigla CaaS é usada no mercado para Communications as a Service, comunicação como serviço. O NIST descreve SaaS como a possibilidade de “use the provider’s applications running on a cloud infrastructure”, usar aplicações do provedor executadas em infraestrutura de nuvem. CaaS é aqui uma denominação específica do setor, fora da lista dos três modelos básicos do NIST.",
      "macete": "Complete a frase com o que o cliente recebe pronto. Ele contrata servidores, um ambiente de desenvolvimento ou comunicação?",
      "erroComum": "Decidir pela presença de um datacenter, detalhe comum a vários serviços, e ignorar a finalidade da solução.",
      "comoBancaPensa": "A referência à obra delimita o vocabulário cobrado. A mesma sigla pode ter outro significado em perguntas sobre orquestração de contêineres."
    }
  },
  {
    "id": "PCPE-5695",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Pesquisa na Internet",
    "subassunto": "Operadores de pesquisa",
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
    "enunciado": "Assinale a opção em que está apresentado corretamente o comando a ser utilizado caso se queira localizar, por meio da pesquisa do Google, os termos SEFAZ AC no título de uma página.",
    "alternativas": [
      "SEFAZ AC in caption",
      "allintitle:SEFAZ AC",
      "+ SEFAZ AC",
      "top SEFAZ AC",
      "~ SEFAZ AC"
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "no título",
    "cognitivo": {
      "motivo": "O comando especifica localização e quantidade de termos. A parte title identifica o campo e all indica o alcance sobre as duas palavras.",
      "palavraCritica": "no título"
    },
    "comentario": {
      "resolucao": "B. O pedido tem duas condições. A busca deve considerar SEFAZ e AC, e ambos precisam ocorrer no título da página. Na sintaxe cobrada, escreva allintitle:SEFAZ AC. O prefixo vem antes da primeira palavra, sem espaço após os dois-pontos. O espaço entre SEFAZ e AC separa os termos. Não há exigência de que sejam vizinhos ou estejam nessa ordem.\n\nAlternativa por alternativa:\nA) Errada: A expressão in caption no fim da consulta não restringe a busca ao campo de título. Ela pode acrescentar palavras que o usuário não pretendia pesquisar.\nB) Certa: O operador allintitle: aplica o filtro de título a todos os termos subsequentes. Assim, tanto SEFAZ quanto AC devem constar desse campo.\nC) Errada: O sinal de adição não escolhe o título como campo de pesquisa. Mesmo exigir a presença de uma palavra não determinaria em que parte da página ela aparece.\nD) Errada: A palavra top pode integrar a consulta como texto comum. Não é uma instrução para limitar a busca ao título.\nE) Errada: O til não impõe condição de localização no título. A antiga associação do símbolo a termos relacionados também não atenderia ao pedido.",
      "fundamento": "Google — Escopo dos operadores de título\n\nNa documentação de pesquisa do Google, “allintitle:” estende a restrição a todos os termos da consulta. A construção equivalente para esse exemplo é intitle:SEFAZ intitle:AC. Usar apenas intitle:SEFAZ AC deixaria a segunda palavra sem a mesma restrição explícita.",
      "macete": "Se apenas SEFAZ estiver no título e AC aparecer só no corpo, a página atende ao pedido? Use a resposta para decidir quantas palavras precisam do filtro.",
      "erroComum": "Confundir a busca de uma expressão entre aspas com a escolha do campo em que as palavras devem aparecer.",
      "comoBancaPensa": "O comando especifica localização e quantidade de termos. A parte title identifica o campo e all indica o alcance sobre as duas palavras."
    }
  },
  {
    "id": "PCPE-5699",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Navegadores",
    "subassunto": "Navegação segura do Chrome",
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
    "enunciado": "No Google Chrome, existe recurso que envia ao Google, em tempo real, informações a respeito da atividade do usuário, incluindo URL de página visitada e uma pequena amostra do conteúdo da página, dos downloads, das atividades da extensão e das informações do sistema. Esse recurso, relacionado à privacidade e à segurança, é conhecido como",
    "alternativas": [
      "gestão de chave de segurança.",
      "gestão de certificados.",
      "navegação segura.",
      "guia de privacidade.",
      "gestão de cookies de terceiros."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "pequena amostra",
    "cognitivo": {
      "motivo": "O enunciado descreve um nível específico e oferece como resposta a categoria superior. Reconhecer essa relação evita procurar um nome ausente nas opções.",
      "palavraCritica": "pequena amostra"
    },
    "comentario": {
      "resolucao": "C. A pista é o conjunto de informações usado para avaliar riscos em tempo real. O Chrome pode encaminhar à Navegação segura do Google o endereço e amostras relacionadas à página, aos downloads e às extensões. A descrição corresponde ao nível de proteção reforçada desse recurso. O gabarito indica o nome da funcionalidade mais ampla, pois as opções não distinguem seus níveis.\n\nAlternativa por alternativa:\nA) Errada: Uma chave de segurança ajuda a comprovar a identidade do usuário no acesso a uma conta. Ela não analisa o conteúdo das páginas visitadas.\nB) Errada: O gerenciamento de certificados lida com credenciais digitais e relações de confiança. Um site pode usar HTTPS e ainda assim apresentar conteúdo enganoso.\nC) Certa: A Navegação segura avalia ameaças em sites, arquivos e extensões. A proteção reforçada explica o envio adicional de informações descrito no enunciado.\nD) Errada: O Guia de privacidade conduz o usuário por escolhas de configuração. Ele pode apresentar recursos de proteção, mas não executa a análise de ameaças citada.\nE) Errada: Os controles de cookies de terceiros regulam o uso de dados por sites incorporados em outros contextos. Eles não são o serviço que examina downloads em busca de riscos.",
      "fundamento": "Ajuda do Google Chrome — Proteção reforçada da Navegação segura\n\nO Google menciona o envio de “uma pequena amostra do conteúdo da página” na proteção reforçada. A amostra ajuda a identificar ameaças novas. O envio de todo o conjunto descrito não deve ser atribuído indistintamente a qualquer nível de proteção, nem confundido com o modo anônimo.",
      "macete": "Qual recurso pode avisar sobre uma página enganosa e também sobre um arquivo perigoso? Depois identifique o nível associado às amostras extras.",
      "erroComum": "Escolher o Guia de privacidade porque o enunciado menciona dados enviados, sem verificar a finalidade da análise.",
      "comoBancaPensa": "O enunciado descreve um nível específico e oferece como resposta a categoria superior. Reconhecer essa relação evita procurar um nome ausente nas opções."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE227);
