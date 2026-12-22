/* QuestLab v2 · PC-PE · Lote 217 · Informática
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE217 = [
  {
    "id": "PCPE-52509",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Editor de textos",
    "subassunto": "Configuração de página",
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
    "enunciado": "No MS Word, a orientação da página é um recurso de configuração de página adequado para permitir alternância entre os modos",
    "alternativas": [
      "recuo e espaçamento.",
      "cabeçalho e rodapé.",
      "A4 e carta.",
      "linha e coluna.",
      "retrato e paisagem."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "orientação da página",
    "cognitivo": {
      "motivo": "As alternativas misturam comandos próximos na interface. A ação pedida mantém o formato do papel e troca o eixo mais longo da página.",
      "palavraCritica": "orientação da página"
    },
    "comentario": {
      "resolucao": "E. Imagine uma folha A4 em pé. Ao girá-la um quarto de volta, a borda maior passa a ficar na horizontal. A folha continua A4. O que mudou foi a orientação, de retrato para paisagem.\n\nUma tabela com muitas colunas ilustra a utilidade do recurso. Ao escolher paisagem, você ganha largura para as colunas, embora passe a ter menos altura disponível na página.\n\nAlternativa por alternativa:\nA) Errada: Recuo desloca o parágrafo em relação às margens e espaçamento regula distâncias entre linhas ou parágrafos. Nenhum deles gira a página.\nB) Errada: Cabeçalho e rodapé são regiões superior e inferior que podem coexistir em qualquer orientação.\nC) Errada: A4 e carta indicam dimensões do papel. Tanto uma folha A4 quanto uma carta podem ser usadas em retrato ou em paisagem.\nD) Errada: Linha e coluna identificam direções na organização de uma tabela. Alterá-las muda a disposição dos dados.\nE) Certa: Retrato dispõe a folha com maior dimensão vertical. Paisagem dispõe a mesma folha com maior dimensão horizontal.",
      "fundamento": "Microsoft Word — Orientação do papel\n\nEm Layout, a opção Orientação oferece Retrato e Paisagem. Na folha A4, a mudança troca largura e altura de 21 × 29,7 cm para 29,7 × 21 cm, mantendo a área.",
      "macete": "Se uma página ficou mais larga e mais baixa, qual dimensão do papel foi acrescentada? Nenhuma. A folha apenas girou.",
      "erroComum": "Escolher A4 e carta porque a seleção do tamanho também está no grupo de configuração de página.",
      "comoBancaPensa": "As alternativas misturam comandos próximos na interface. A ação pedida mantém o formato do papel e troca o eixo mais longo da página."
    }
  },
  {
    "id": "PCPE-52508",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Sistemas operacionais",
    "subassunto": "Compartilhamento de arquivos",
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
    "enunciado": "No Explorador de Arquivos do Windows, a opção que permite disponibilizar um arquivo na nuvem para um usuário, seja por meio do seu endereço de email ou envio do link de acesso ao arquivo, é",
    "alternativas": [
      "Exibir online.",
      "Compartilhar.",
      "Conceder acesso a.",
      "Abrir com.",
      "Enviar para."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "disponibilizar um arquivo na nuvem",
    "cognitivo": {
      "motivo": "A expressão “na nuvem” distingue o convite do OneDrive das permissões de rede local.",
      "palavraCritica": "disponibilizar um arquivo na nuvem"
    },
    "comentario": {
      "resolucao": "B. A pista é o modo de entrega. O usuário quer indicar um destinatário ou criar um link para um arquivo que já está na nuvem. No Explorador integrado ao OneDrive, essas duas possibilidades aparecem em Compartilhar.\n\nAo convidar alguém pelo endereço eletrônico, você indica com quem deseja compartilhar. Ao copiar o link, pode encaminhá-lo pelo canal escolhido. O alcance do link depende das permissões configuradas.\n\nAlternativa por alternativa:\nA) Errada: Exibir online abre o conteúdo no serviço web. Ver o arquivo na própria conta não concede acesso a outra pessoa.\nB) Certa: Compartilhar abre as opções para convidar pessoas e obter um link de acesso ao arquivo armazenado online.\nC) Errada: Conceder acesso a é associado às permissões de compartilhamento em rede no Windows. O comando procurado reúne convite por email e link de nuvem.\nD) Errada: Abrir com permite escolher o aplicativo que vai ler o arquivo. A escolha vale para a abertura, sem criar um convite.\nE) Errada: Enviar para encaminha o item a um destino, por exemplo uma pasta compactada. Enviar uma cópia e autorizar acesso ao original são operações diferentes.",
      "fundamento": "Microsoft Windows — Compartilhamento pelo OneDrive\n\nNo Explorador, o fluxo de compartilhamento de um item sincronizado permite indicar pessoas ou copiar um link. Uma pessoa com acesso de leitura pode consultar o arquivo sem ganhar autorização para editar.",
      "macete": "Se o autor alterar o documento amanhã, o destinatário deve ver a versão atual? Pense no link para o original.",
      "erroComum": "Escolher Enviar para por associação com o verbo enviar no enunciado.",
      "comoBancaPensa": "A expressão “na nuvem” distingue o convite do OneDrive das permissões de rede local."
    }
  },
  {
    "id": "PCPE-37908",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Sistemas operacionais",
    "subassunto": "Monitoramento de processos",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2025,
    "origem": "CEBRASPE 2025, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 60,
    "probReaparecer": 0.6,
    "enunciado": "Durante a execução de tarefas no ambiente Windows, um usuário percebeu que o sistema estava lento. Com o objetivo de verificar quais programas estavam consumindo mais recursos do computador, ele utilizou uma ferramenta nativa do sistema operacional que apresenta informações acerca do uso de CPU, de memória, de disco e de rede, denominada",
    "alternativas": [
      "Windows Defender.",
      "Gerenciador de Arquivos.",
      "Central de Segurança.",
      "Painel de Controle.",
      "Gerenciador de Tarefas."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "quais programas",
    "cognitivo": {
      "motivo": "O pronome “quais” exige identificar programas individualmente. Uma medida global do computador seria insuficiente.",
      "palavraCritica": "quais programas"
    },
    "comentario": {
      "resolucao": "E. A pergunta pede identificar o responsável pelo consumo de recursos. Abra o Gerenciador de Tarefas e compare as linhas da guia Processos. Cada linha associa um aplicativo ou processo ao uso de recursos naquele momento.\n\nSe a CPU estiver pouco ocupada, ainda pode haver uso intenso do disco. Ordenar a coluna Disco mostra quais processos concentram as transferências. Repita a comparação na coluna relevante antes de atribuir a lentidão a um programa.\n\nAlternativa por alternativa:\nA) Errada: O Defender cuida da proteção contra ameaças. Uma verificação de segurança não fornece a comparação pedida entre todos os programas em execução.\nB) Errada: O gerenciador de arquivos organiza pastas e documentos. O tamanho de um arquivo no disco não informa a memória que um processo está usando.\nC) Errada: A Central de Segurança reúne informações de proteção, como o estado do antivírus, sem classificar programas por uso instantâneo de CPU.\nD) Errada: O Painel de Controle reúne configurações do sistema. Sua lista de programas instalados pode incluir aplicativos que nem estão em execução.\nE) Certa: O Gerenciador de Tarefas relaciona processos ativos às medidas de CPU, memória, disco e rede, permitindo localizar os maiores consumidores.",
      "fundamento": "Microsoft Windows — Guia Processos do Gerenciador de Tarefas\n\nA guia Processos detalha a utilização por processo. A guia Desempenho oferece uma visão geral por recurso. Uma CPU a 90% revela carga elevada, mas só o detalhamento permite atribuir parcelas dessa carga a programas.",
      "macete": "Qual tela abriria para descobrir o aplicativo que mais usa memória agora? Use Ctrl + Shift + Esc e procure Processos.",
      "erroComum": "Confundir espaço ocupado por arquivos com atividade de leitura e gravação naquele instante.",
      "comoBancaPensa": "O pronome “quais” exige identificar programas individualmente. Uma medida global do computador seria insuficiente."
    }
  },
  {
    "id": "PCPE-36077",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Editor de textos",
    "subassunto": "Sumário automático",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2021,
    "origem": "CEBRASPE 2021, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 60,
    "probReaparecer": 0.6,
    "enunciado": "No Word 2016, é possível construir um sumário automático, que pode ser atualizado sempre que se alterar o texto utilizado para criar os itens do sumário. Para construir esse tipo de sumário, o Word utiliza como entrada",
    "alternativas": [
      "as notas de rodapé.",
      "as referências cruzadas.",
      "os títulos no documento.",
      "as caixas de texto."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "sumário automático",
    "cognitivo": {
      "motivo": "A palavra “entrada” pergunta de onde vêm os dados. O comando para inserir o sumário é outra etapa.",
      "palavraCritica": "sumário automático"
    },
    "comentario": {
      "resolucao": "C. O Word monta a lista a partir dos títulos que identificam as divisões do documento. No procedimento padrão, aplique Título 1 aos capítulos e Título 2 às seções internas. Essa hierarquia permite ao programa distinguir o nome de uma seção de um parágrafo comum.\n\nFaça um teste mental. Se “Método” virar “Procedimentos”, atualizar apenas os números de página conserva o texto antigo. Atualizar o sumário inteiro incorpora a mudança no título.\n\nAlternativa por alternativa:\nA) Errada: Notas de rodapé acrescentam explicações ligadas a pontos do texto. Um capítulo pode entrar no sumário sem conter nenhuma nota.\nB) Errada: Referências cruzadas apontam para elementos já existentes, como figuras ou seções. Não é preciso inserir uma referência a cada capítulo para gerar o sumário.\nC) Certa: Os títulos fornecem as entradas e seus níveis organizam os recuos do sumário. Alterar um título e atualizar a tabela permite refletir a edição.\nD) Errada: Uma caixa de texto é um contêiner para posicionar conteúdo. Criá-la não atribui ao conteúdo o nível de capítulo ou seção.",
      "fundamento": "Microsoft Word 2016 — Estilos de título e níveis de estrutura\n\nNa configuração padrão, o sumário automático usa a estrutura de títulos. Um texto comum em negrito pode ter a mesma aparência de um capítulo sem receber o estilo ou o nível que o torna uma entrada.",
      "macete": "Um título ficou fora do sumário. Antes de redigitá-lo, confira qual estilo o parágrafo recebeu.",
      "erroComum": "Supor que aumentar a fonte ou aplicar negrito seja suficiente para identificar uma seção.",
      "comoBancaPensa": "A palavra “entrada” pergunta de onde vêm os dados. O comando para inserir o sumário é outra etapa."
    }
  },
  {
    "id": "PCPE-34910",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Editor de textos",
    "subassunto": "Gerenciamento de documentos",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2021,
    "origem": "CEBRASPE 2021, prova não identificada; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 60,
    "probReaparecer": 0.6,
    "enunciado": "No MS Word, para criar um documento novo a partir de um documento existente, deve-se selecionar, no menu Arquivo, a opção",
    "alternativas": [
      "Imprimir.",
      "Salvar como.",
      "Salvar.",
      "Compartilhar.",
      "Salvar como PDF."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "documento novo a partir de um documento existente",
    "cognitivo": {
      "motivo": "A palavra “existente” indica que já há um arquivo nomeado. Isso muda o efeito de Salvar em relação ao primeiro salvamento de um documento em branco.",
      "palavraCritica": "documento novo a partir de um documento existente"
    },
    "comentario": {
      "resolucao": "B. Você tem um relatório de maio e quer usar sua estrutura no relatório de junho. Abra o arquivo de maio e, antes de editar, use Salvar como para gravar o de junho com outro nome. O novo arquivo começa com o mesmo conteúdo e pode ser alterado separadamente.\n\nO teste é conferir o resultado esperado. Ao terminar, você deve conseguir reabrir o relatório de maio intacto e o de junho como documento editável.\n\nAlternativa por alternativa:\nA) Errada: Imprimir envia a representação das páginas a uma impressora ou saída de impressão. Isso não cria, por padrão, outro documento editável do Word.\nB) Certa: Salvar como permite escolher outro nome ou destino para a cópia. Manter o formato de documento do Word preserva a edição no novo arquivo.\nC) Errada: Salvar grava as alterações no arquivo ativo já nomeado. Usá-lo após editar o original pode substituir o conteúdo que se queria preservar.\nD) Errada: Compartilhar convida outras pessoas a acessar o documento. Todos podem continuar trabalhando no mesmo arquivo.\nE) Errada: Salvar como PDF gera um formato voltado à distribuição com layout fixo. A questão pede outro documento de trabalho do Word.",
      "fundamento": "Microsoft Word — Gravação de uma cópia editável\n\nNa nomenclatura cobrada na prova de 2021, Salvar como permite criar outro arquivo a partir do atual. Em versões do Microsoft 365, especialmente com arquivos na nuvem, a opção equivalente pode aparecer como Salvar uma Cópia.",
      "macete": "Salvar como: você passa a trabalhar no arquivo novo. Confira o nome na barra de título antes de editar.",
      "erroComum": "Começar a substituir os dados do original antes de separar a cópia, principalmente com salvamento automático.",
      "comoBancaPensa": "A palavra “existente” indica que já há um arquivo nomeado. Isso muda o efeito de Salvar em relação ao primeiro salvamento de um documento em branco."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE217);
