/* QuestLab v2 · PC-PE · Lote 275 · Informática
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE275 = [
  {
    "id": "PCPE-59032",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows 11",
    "subassunto": "Criptografia de unidade com BitLocker",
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
    "enunciado": "Notebooks funcionais de um órgão de segurança pública são frequentemente transportados para diligências externas, o que aumenta o risco de furto dos equipamentos e de acesso indevido aos dados neles armazenados. A respeito dos recursos nativos de segurança do Microsoft Windows 11, assinale a alternativa correta.",
    "alternativas": [
      "O Controle de Conta de Usuário (UAC) tem por finalidade bloquear o acesso do equipamento à internet sempre que for detectada uma tentativa de instalação de programa não assinado digitalmente.",
      "O BitLocker é o antivírus nativo do Windows 11, responsável por identificar códigos maliciosos por meio de assinaturas atualizadas periodicamente e por colocá-los em quarentena.",
      "O Firewall do Microsoft Defender atua removendo códigos maliciosos já instalados no equipamento, a partir da comparação dos arquivos do disco com uma base de assinaturas mantida pelo fabricante.",
      "O Windows Hello armazena obrigatoriamente as imagens biométricas do usuário em servidores do fabricante, de modo que o reconhecimento facial somente funciona quando o equipamento está conectado à internet.",
      "O BitLocker é o recurso nativo de criptografia de unidade de disco do Windows, que protege os dados gravados contra acesso não autorizado em caso de furto do equipamento, podendo apoiar-se no chip TPM para o armazenamento e a liberação das chaves de criptografia."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "recursos nativos de segurança do Microsoft Windows 11",
    "cognitivo": {
      "motivo": "O item troca a finalidade dos componentes do Windows para verificar se o mecanismo corresponde ao risco narrado.",
      "palavraCritica": "recursos nativos de segurança do Microsoft Windows 11"
    },
    "comentario": {
      "resolucao": "E. O BitLocker protege os dados em repouso por meio da criptografia da unidade. Em um notebook perdido ou furtado, essa proteção dificulta a leitura do conteúdo por quem não tem autorização. O TPM pode proteger material de chave e condicionar sua liberação às verificações do sistema.\n\nAlternativa por alternativa:\nA) Errada: O UAC controla pedidos de elevação de privilégios, como os de certos instaladores. A conexão de rede não é bloqueada pela função descrita.\nB) Errada: O BitLocker protege dados da unidade por criptografia. Detecção de malware e quarentena são funções de um antivírus.\nC) Errada: O firewall aplica regras ao tráfego de rede. A análise e remoção de arquivos maliciosos pertencem ao antivírus.\nD) Errada: O Windows Hello permite autenticação por PIN ou biometria no dispositivo. Os dados biométricos não precisam ser enviados aos servidores da Microsoft.\nE) Certa: A alternativa identifica a proteção dos dados no disco e o papel do TPM na proteção e liberação do material de chave.",
      "fundamento": "Microsoft Learn, BitLocker e TPM\n\nA criptografia de unidade protege dados armazenados quando a unidade permanece bloqueada. O TPM pode integrar a proteção ao processo de inicialização. Em uma sessão já desbloqueada, continuam relevantes as permissões e os demais controles de acesso.",
      "macete": "Identifique o risco específico. Para exposição dos dados da unidade após perda física, pense em criptografia do armazenamento.",
      "erroComum": "Misturar proteção de disco, filtragem de rede, autenticação e defesa contra malware porque todos são recursos de segurança.",
      "comoBancaPensa": "O item troca a finalidade dos componentes do Windows para verificar se o mecanismo corresponde ao risco narrado."
    }
  },
  {
    "id": "PCPE-54589",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows 11",
    "subassunto": "Funções do Gerenciador de Tarefas",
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
    "enunciado": "O Gerenciador de Tarefas do Windows 11 é uma ferramenta de monitoramento e controle do sistema. Acerca desse recurso, assinale a alternativa correta.",
    "alternativas": [
      "O Gerenciador de Tarefas permite encerrar, por meio do botão Finalizar tarefa, aplicativos que estejam travados ou sem resposta.",
      "O atalho de teclado que abre diretamente o Gerenciador de Tarefas é Ctrl + C.",
      "A guia Desempenho é utilizada para desinstalar programas instalados no computador.",
      "O Gerenciador de Tarefas não exibe informações sobre o uso de CPU e de memória.",
      "Não é possível desabilitar programas de inicialização por meio do Gerenciador de Tarefas."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "Gerenciador de Tarefas",
    "cognitivo": {
      "motivo": "A questão exige reconhecer que a ferramenta reúne funções operacionais e de monitoramento, em seções diferentes.",
      "palavraCritica": "Gerenciador de Tarefas"
    },
    "comentario": {
      "resolucao": "A. O Gerenciador de Tarefas lista os processos em execução e permite selecionar um aplicativo sem resposta e acionar Finalizar tarefa. A aba Desempenho, por sua vez, apresenta indicadores de utilização, como CPU e memória.\n\nAlternativa por alternativa:\nA) Certa: Finalizar tarefa pode encerrar o aplicativo selecionado mesmo quando ele não responde. Alterações ainda não salvas podem ser perdidas.\nB) Errada: Ctrl+C é associado a copiar em interfaces de edição. Ctrl+Shift+Esc abre diretamente o Gerenciador de Tarefas.\nC) Errada: A aba Desempenho apresenta uso de recursos e gráficos. A desinstalação é tratada nas configurações de aplicativos.\nD) Errada: CPU e memória são exemplos dos indicadores que o Gerenciador de Tarefas exibe.\nE) Errada: A área de aplicativos de inicialização permite desabilitar a execução automática de itens compatíveis.",
      "fundamento": "Monitoramento e controle de processos no Windows 11\n\nO Gerenciador de Tarefas separa atividades de diagnóstico e intervenção. A lista de processos permite identificar um aplicativo em execução. A área de desempenho permite avaliar se os recursos do equipamento estão sob carga.",
      "macete": "Distinga a tela que mostra processos da tela que resume o consumo de recursos e da tela que gerencia a inicialização.",
      "erroComum": "Confundir encerrar um aplicativo agora com desinstalá-lo ou impedir que ele volte a iniciar automaticamente.",
      "comoBancaPensa": "A questão exige reconhecer que a ferramenta reúne funções operacionais e de monitoramento, em seções diferentes."
    }
  },
  {
    "id": "PCPE-56435",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows 11",
    "subassunto": "Encerramento seletivo de aplicativo",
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
    "enunciado": "Durante o expediente, um servidor percebe que um dos aplicativos abertos em seu computador com Windows 11, em português, parou de responder aos comandos. Ele deseja verificar quais programas estão em execução e encerrar apenas aquele que travou, sem precisar reiniciar o equipamento.\n\nAssinale a alternativa que apresenta a ferramenta do Windows 11 adequada a essa finalidade.",
    "alternativas": [
      "Explorador de Arquivos.",
      "Gerenciador de Tarefas.",
      "Painel de Controle.",
      "Prompt de Comando.",
      "Windows Update."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "encerrar apenas aquele que travou",
    "cognitivo": {
      "motivo": "O cenário pede a ferramenta que reúne visualização e encerramento seletivo, evitando uma intervenção no computador inteiro.",
      "palavraCritica": "encerrar apenas aquele que travou"
    },
    "comentario": {
      "resolucao": "B. O Gerenciador de Tarefas é a ferramenta gráfica que lista aplicativos e processos em execução e permite encerrar só o aplicativo que deixou de responder. O procedimento atua no processo selecionado e dispensa reiniciar o equipamento inteiro.\n\nAlternativa por alternativa:\nA) Errada: O Explorador de Arquivos é voltado à navegação e ao gerenciamento de arquivos e pastas. Sua lista não é a de aplicativos em execução.\nB) Certa: O Gerenciador de Tarefas permite identificar o aplicativo com falha na lista e selecionar Finalizar tarefa.\nC) Errada: O Painel de Controle reúne configurações tradicionais, mas não é a ferramenta de monitoramento e encerramento direto pedida.\nD) Errada: O Prompt exige conhecer comandos. Ele não apresenta a lista gráfica de aplicativos com o botão de encerrar tarefa.\nE) Errada: O Windows Update administra atualizações. Ele não é usado para selecionar e encerrar o aplicativo sem resposta.",
      "fundamento": "Processos em execução no Windows 11\n\nO atalho Ctrl+Shift+Esc leva diretamente ao Gerenciador de Tarefas. Em Processos, a identificação do aplicativo permite escolher o item correto antes de encerrar. O encerramento forçado pode descartar trabalho que não foi salvo dentro do aplicativo.",
      "macete": "Procure o verbo da tarefa. Para inspecionar o que roda agora e agir sobre um processo específico, use o gerenciador.",
      "erroComum": "Escolher uma ferramenta de configuração por ela atuar no sistema, embora o problema esteja em um processo em execução.",
      "comoBancaPensa": "O cenário pede a ferramenta que reúne visualização e encerramento seletivo, evitando uma intervenção no computador inteiro."
    }
  },
  {
    "id": "PCPE-61596",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows 11",
    "subassunto": "Firmware, driver, utilitário e patch",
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
    "enunciado": "A padronização dos procedimentos de instalação e de atualização dos equipamentos exige que o servidor distinga com clareza as diferentes categorias de programas presentes em um computador.\n\nRelacione os tipos de programa listados a seguir às respectivas descrições.\n\n1. Firmware\n2. Driver\n3. Software utilitário\n4. Patch\n\n( ) Programa que permite ao sistema operacional comunicar-se corretamente com um dispositivo de hardware específico, traduzindo comandos genéricos em instruções compreendidas pelo equipamento.\n( ) Atualização pontual distribuída pelo fabricante para corrigir uma falha ou uma vulnerabilidade identificada em um programa já instalado.\n( ) Programa gravado em memória não volátil do próprio equipamento, responsável por controlar suas funções básicas independentemente do sistema operacional.\n( ) Programa auxiliar voltado à manutenção e à otimização do ambiente, como desfragmentadores de unidades e compactadores de arquivos.\n\nAssinale a opção que indica a relação correta, na ordem apresentada.",
    "alternativas": [
      "1 – 4 – 2 – 3.",
      "2 – 4 – 1 – 3.",
      "2 – 1 – 4 – 3.",
      "3 – 4 – 1 – 2.",
      "1 – 2 – 3 – 4."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "respectivas descrições",
    "cognitivo": {
      "motivo": "A questão força a classificação de quatro funções que podem coexistir em um único equipamento.",
      "palavraCritica": "respectivas descrições"
    },
    "comentario": {
      "resolucao": "B. A sequência é 2–4–1–3. Driver faz a interface com o dispositivo, patch corrige pontualmente um programa existente, firmware controla funções básicas do equipamento e utilitário auxilia em tarefas de manutenção ou operação.\n\nAlternativa por alternativa:\nA) Errada: A opção troca firmware e driver. O primeiro espaço descreve a interface usada pelo sistema operacional, e o terceiro descreve código do equipamento.\nB) Certa: A sequência associa corretamente a comunicação com o hardware, a correção pontual, o código embarcado e o programa auxiliar.\nC) Errada: A primeira e a última posições estão corretas, mas o firmware ocupa o segundo espaço, que é do patch, e o patch ocupa o terceiro, que é do firmware.\nD) Errada: A manutenção caracteriza o utilitário, no fim da lista. Já o programa que faz a interface com o hardware é o driver.\nE) Errada: Ler os itens na ordem em que foram numerados não resolve as definições. A comunicação com o dispositivo já exige o número 2 na primeira posição.",
      "fundamento": "Função de cada categoria de software\n\nUma impressora pode ter firmware próprio e depender de um driver no computador para receber trabalhos do sistema. Um patch pode corrigir defeito em um componente já instalado. Um utilitário, como um compactador, atende a uma tarefa auxiliar do usuário.",
      "macete": "Associe cada descrição ao seu papel antes de olhar as sequências. “Correção pontual” fixa a segunda posição.",
      "erroComum": "Confundir o código que opera no aparelho com o componente que o sistema usa para se comunicar com ele.",
      "comoBancaPensa": "A questão força a classificação de quatro funções que podem coexistir em um único equipamento."
    }
  },
  {
    "id": "PCPE-55476",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Word",
    "subassunto": "Notas de rodapé e notas de fim",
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
    "enunciado": "Ao revisar um relatório técnico no Microsoft Word, em português, um escrivão precisou inserir esclarecimentos numerados ao pé das páginas, organizar as citações bibliográficas e atualizar o índice de ilustrações do documento. Todos esses comandos estão reunidos na guia Referências. Assinale a alternativa correta a respeito desses recursos.",
    "alternativas": [
      "A nota de fim é inserida ao final de cada página que contenha uma marca de referência.",
      "A nota de rodapé é exibida ao final da página em que se encontra a marca de referência.",
      "O comando Inserir Legenda destina-se à criação de notas de rodapé numeradas.",
      "O grupo Sumário é utilizado para registrar as fontes bibliográficas no estilo APA.",
      "A exclusão da marca de referência no texto preserva o conteúdo da nota correspondente."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "guia Referências",
    "cognitivo": {
      "motivo": "O item reúne cinco ferramentas da guia Referências para verificar se cada uma é reconhecida pela finalidade.",
      "palavraCritica": "guia Referências"
    },
    "comentario": {
      "resolucao": "B. A nota de rodapé aparece, no arranjo convencional, ao pé da página em que está sua marca. A nota de fim é reunida no término do documento ou da seção. A posição da marca no texto é o que vincula o conteúdo da nota à passagem comentada.\n\nAlternativa por alternativa:\nA) Errada: A nota de fim é reunida no fim do documento ou de uma seção, conforme a configuração. Ela não é repetida ao final de cada página com referência.\nB) Certa: A nota de rodapé é vinculada à marca no texto e, na apresentação padrão, fica no pé da página que a contém.\nC) Errada: Inserir Legenda identifica elementos como figuras ou tabelas com rótulos e numeração. A nota de rodapé pertence a outro comando.\nD) Errada: Sumário organiza entradas e páginas a partir dos títulos. O registro de fontes e a escolha do estilo APA pertencem aos recursos de citações e bibliografia.\nE) Errada: Ao excluir a marca no corpo do texto, o Word exclui também a nota vinculada e pode atualizar a numeração das demais.",
      "fundamento": "Microsoft Support, notas de rodapé e notas de fim\n\nA marca é a âncora da nota. Alterar o texto explicativo diretamente muda seu conteúdo, enquanto excluir a marca elimina a nota. Legendas, citações e sumário também ficam em Referências, mas gerenciam elementos diferentes.",
      "macete": "Veja se a explicação deve ficar na mesma página, ser reunida ao final ou identificar uma figura. Escolha o comando pela função.",
      "erroComum": "Confundir recursos com numeração automática só porque eles aparecem na mesma guia.",
      "comoBancaPensa": "O item reúne cinco ferramentas da guia Referências para verificar se cada uma é reconhecida pela finalidade."
    }
  },
  {
    "id": "PCPE-59223",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Word",
    "subassunto": "Nota vinculada ao texto de uma página",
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
    "enunciado": "No MS-Word 365, em português e em sua configuração padrão, um usuário deseja inserir, na parte inferior da mesma página em que se encontra o termo comentado, uma nota explicativa numerada automaticamente e vinculada a esse termo, de modo que a nota o acompanhe caso o texto seja reposicionado em outra página. Assinale a alternativa que apresenta o recurso adequado e a guia em que ele se encontra.",
    "alternativas": [
      "Nota de rodapé, na guia Referências.",
      "Nota de fim, na guia Referências.",
      "Comentário, na guia Revisão.",
      "Rodapé, na guia Inserir.",
      "Legenda, na guia Referências."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "nota explicativa numerada automaticamente",
    "cognitivo": {
      "motivo": "O item separa um elemento ligado ao fluxo do texto de um elemento pertencente ao layout da página.",
      "palavraCritica": "nota explicativa numerada automaticamente"
    },
    "comentario": {
      "resolucao": "A. Insira uma nota de rodapé pela guia Referências. O Word cria uma marca numerada no local selecionado e uma nota vinculada. Se a edição deslocar a marca para outra página, a nota acompanha a referência na paginação.\n\nAlternativa por alternativa:\nA) Certa: Nota de rodapé reúne as três condições pedidas: posição inferior na mesma página, numeração automática e vínculo com o texto.\nB) Errada: A nota de fim pode ter numeração e vínculo, mas sua exibição é reunida no final do documento ou da seção.\nC) Errada: Comentários são anotações de revisão ligadas a passagens do texto. Sua apresentação não é a de uma nota numerada ao pé da página.\nD) Errada: Rodapé é a faixa reservada a elementos da página, como identificação ou número. Ele não cria a marca que acompanha o termo comentado.\nE) Errada: Legenda identifica objetos como figuras ou tabelas. Ela não cria o vínculo de nota explicativa exigido.",
      "fundamento": "Notas de rodapé no Word 365\n\nNa guia Referências, o comando Inserir Nota de Rodapé cria a marca e abre a área da nota. A numeração é gerenciada pelo editor, podendo ser recalculada quando novas notas entram antes da nota já criada.",
      "macete": "A combinação de marca no texto, numeração e posição ao pé da página diferencia nota de rodapé da região de rodapé.",
      "erroComum": "Inserir a explicação no rodapé da página e esperar que ela acompanhe automaticamente o trecho quando o conteúdo mudar.",
      "comoBancaPensa": "O item separa um elemento ligado ao fluxo do texto de um elemento pertencente ao layout da página."
    }
  },
  {
    "id": "PCPE-61404",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Word",
    "subassunto": "Grupos e comandos da guia Layout",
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
    "enunciado": "No Microsoft Word 365, em português do Brasil, a guia Layout reúne comandos relacionados à configuração da página e à disposição dos elementos no documento. A respeito dos recursos disponíveis nessa guia, assinale a alternativa correta.",
    "alternativas": [
      "Os comandos Margens, Orientação e Tamanho integram o grupo Configurar Página, que disponibiliza também o comando Quebras, utilizado para inserir quebras de página, de coluna e de seção no documento.",
      "O comando Colunas localiza-se no grupo Parágrafo da guia Layout e permite dividir o texto do documento em, no máximo, três colunas.",
      "O ajuste de Recuo, à esquerda e à direita, e de Espaçamento, antes e depois, só pode ser realizado pela guia Página Inicial, não estando disponível na guia Layout.",
      "O comando Marca d'Água, responsável por inserir texto ou imagem ao fundo das páginas, integra o grupo Configurar Página da guia Layout.",
      "Os comandos do grupo Organizar, como Quebra de Texto Automática e Alinhar, permanecem sempre habilitados na guia Layout, independentemente de haver objeto gráfico selecionado no documento."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "guia Layout",
    "cognitivo": {
      "motivo": "A questão cobra tanto a localização dos comandos quanto as condições em que eles ficam disponíveis.",
      "palavraCritica": "guia Layout"
    },
    "comentario": {
      "resolucao": "A. Na guia Layout, o grupo Configurar Página reúne comandos que definem a estrutura da página, como Margens, Orientação, Tamanho e Quebras. O comando Quebras permite escolher o limite adequado entre conteúdos, colunas ou seções.\n\nAlternativa por alternativa:\nA) Certa: A alternativa identifica o grupo correto e inclui, no menu Quebras, opções de página, coluna e seção.\nB) Errada: Colunas fica em Configurar Página. A opção Mais Colunas permite configurar um número além das predefinições de uma, duas ou três.\nC) Errada: O grupo Parágrafo da guia Layout permite definir recuos esquerdo e direito e espaçamento antes e depois.\nD) Errada: No Word 365 para desktop, Marca-d’Água fica em Design, no grupo Plano de Fundo da Página.\nE) Errada: Recursos de organização de objetos podem ficar indisponíveis ou ter opções limitadas conforme a seleção e a disposição do objeto.",
      "fundamento": "Estrutura da página, parágrafo e objeto\n\nEm Layout, a configuração de margens e orientação afeta a página ou a seção. Recuos e espaçamento atuam nos parágrafos. Os comandos de posicionamento e quebra de texto têm relação com a disposição de imagens ou objetos.",
      "macete": "Classifique o alvo do comando: página, parágrafo ou objeto. Depois localize o grupo de ferramentas correspondente.",
      "erroComum": "Tratar opções exibidas de início em um menu como se definissem o limite máximo do aplicativo.",
      "comoBancaPensa": "A questão cobra tanto a localização dos comandos quanto as condições em que eles ficam disponíveis."
    }
  },
  {
    "id": "PCPE-62256",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Word",
    "subassunto": "Exportação em PDF no Word 2019",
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
    "enunciado": "No Microsoft Word 2019 (em português), um usuário finalizou um ofício e precisa gerar uma versão em PDF que preserve o layout, a formatação, as fontes e as imagens do documento. Considerando a configuração padrão do programa, assinale a alternativa que apresenta um procedimento correto para essa finalidade.",
    "alternativas": [
      "Acessar a guia Arquivo, clicar em Exportar e selecionar a opção Criar Documento PDF/XPS, escolhendo em seguida o local e o nome do arquivo.",
      "Acessar a guia Layout, abrir Configurar Página e alterar o tipo de arquivo para PDF na aba Papel, salvando o documento com o atalho CTRL+B.",
      "Acessar a guia Inserir, clicar em Objeto e escolher a opção Arquivo PDF, que converte automaticamente o documento aberto para esse formato.",
      "Acessar a guia Revisão, clicar em Proteger e selecionar Restringir Edição, opção que transforma o documento em um arquivo PDF somente leitura.",
      "Acessar a guia Exibir, ativar o Modo de Leitura e pressionar CTRL+P, procedimento que grava o documento em PDF sem abrir caixas de diálogo."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "versão em PDF",
    "cognitivo": {
      "motivo": "O comando pede um procedimento correto na versão citada. A exportação nativa satisfaz a finalidade.",
      "palavraCritica": "versão em PDF"
    },
    "comentario": {
      "resolucao": "A. No Word 2019 para desktop, Arquivo > Exportar > Criar Documento PDF/XPS abre o fluxo de publicação. O usuário escolhe o PDF, o local e o nome. A finalidade do formato é manter a apresentação do documento para consulta e distribuição.\n\nAlternativa por alternativa:\nA) Certa: O procedimento usa o exportador nativo e permite definir tipo, localização e nome do arquivo de saída.\nB) Errada: Configurar Página altera parâmetros como papel e margens. Essa área não muda o formato do arquivo salvo.\nC) Errada: Inserir Objeto incorpora ou referencia conteúdo em um documento. Ele não exporta o documento aberto como PDF.\nD) Errada: Restringir Edição serve para controlar alterações no documento. A opção não converte o arquivo para PDF.\nE) Errada: Ctrl+P abre a interface de impressão. Produzir um PDF nessa via depende da escolha de uma impressora PDF e da confirmação de saída.",
      "fundamento": "Publicação em PDF ou XPS\n\nA documentação do Office orienta selecionar PDF na publicação, conferir o intervalo de páginas e ajustar a qualidade se necessário. O PDF conserva a paginação e a apresentação da saída, sujeitas às opções aplicadas na exportação.",
      "macete": "Para produzir outro arquivo a partir do documento inteiro, procure comandos de arquivo e exportação, não de inserção.",
      "erroComum": "Confundir proteger a edição, abrir o painel de impressão e exportar um arquivo para outro formato.",
      "comoBancaPensa": "O comando pede um procedimento correto na versão citada. A exportação nativa satisfaz a finalidade."
    }
  },
  {
    "id": "PCPE-55468",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Word",
    "subassunto": "Sumário automático e estilos de título",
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
    "enunciado": "No Microsoft Word, em português, um escrivão precisou padronizar a formatação de um relatório extenso e inserir, no início do documento, um índice das seções que o compõem. Considerando os recursos disponíveis nas guias desse editor de textos, assinale a alternativa correta.",
    "alternativas": [
      "A tecla de atalho Ctrl + Enter insere no documento uma quebra de seção do tipo contínua, o que mantém o texto seguinte na mesma página em que o cursor se encontrava.",
      "O recurso Pincel de Formatação transfere para o trecho de destino o conteúdo textual selecionado na origem, preservando integralmente a formatação já existente no destino.",
      "A geração automática de um sumário depende da aplicação prévia dos estilos de título aos parágrafos que serão indexados, pois é essa marcação que define a hierarquia do documento.",
      "O recurso Controlar Alterações, quando desativado, remove automaticamente do documento todas as marcações de revisão que haviam sido registradas até aquele momento.",
      "A conversão do documento para o formato PDF exige a instalação de suplemento externo, pois o Word não dispõe de recurso nativo para gerar arquivos nesse formato."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "índice das seções",
    "cognitivo": {
      "motivo": "A questão distingue formatação visual, estrutura do documento e operações de revisão ou exportação.",
      "palavraCritica": "índice das seções"
    },
    "comentario": {
      "resolucao": "C. O sumário automático padrão usa a hierarquia dos títulos. Aplicar Título 1 às principais seções e Título 2 às subseções dá ao Word níveis que ele pode reunir como entradas no sumário, com referência às páginas.\n\nAlternativa por alternativa:\nA) Errada: Ctrl+Enter insere quebra de página. A quebra contínua de seção é selecionada no menu Quebras da guia Layout.\nB) Errada: O Pincel de Formatação copia a formatação da origem para o destino. O texto do destino permanece.\nC) Certa: No sumário automático padrão, os estilos de título determinam quais parágrafos entram e em que nível hierárquico aparecem.\nD) Errada: Desativar Controlar Alterações impede o rastreamento de novas edições. As alterações anteriores só são resolvidas ao aceitar ou rejeitar as marcações.\nE) Errada: As versões atuais do Word para desktop oferecem exportação nativa de PDF. Não é necessário instalar suplemento só para converter.",
      "fundamento": "Sumário automático no Word\n\nA Microsoft orienta aplicar estilos de título antes de inserir o sumário automático. Um sumário personalizado permite ajustar os níveis e outros critérios disponíveis, mas mudar somente a aparência de um título, por exemplo deixando-o em negrito, não lhe atribui a hierarquia necessária ao sumário padrão.",
      "macete": "Classifique os títulos no corpo do texto e depois insira ou atualize o sumário na guia Referências.",
      "erroComum": "Formatar o título visualmente e presumir que o Word identificou automaticamente sua posição hierárquica.",
      "comoBancaPensa": "A questão distingue formatação visual, estrutura do documento e operações de revisão ou exportação."
    }
  },
  {
    "id": "PCPE-61216",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Word",
    "subassunto": "Tabulação com preenchimento e listas",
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
    "enunciado": "Acerca de marcadores, numeração e tabulação no Word, assinale a opção correta.",
    "alternativas": [
      "A tecla Tab, pressionada no início de um item já numerado, encerra a numeração automática e converte esse item em texto comum.",
      "As paradas de tabulação podem ser definidas na régua ou na caixa Tabulação, que admite preenchimento com pontos entre o texto e a parada.",
      "A lista de vários níveis exige a criação de um estilo personalizado, pois o Word não oferece galeria com listas de níveis predefinidos.",
      "O recurso de marcadores admite apenas os símbolos da galeria padrão, não sendo possível empregar caracteres de outras fontes como marcador.",
      "A numeração automática não se ajusta quando um item é inserido no meio da lista, o que exige a renumeração manual dos itens seguintes."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "marcadores, numeração e tabulação",
    "cognitivo": {
      "motivo": "O item contrapõe personalização, automação de listas e alinhamento por tabulações.",
      "palavraCritica": "marcadores, numeração e tabulação"
    },
    "comentario": {
      "resolucao": "B. As paradas de tabulação podem ser posicionadas na régua ou definidas na caixa Tabulação do Word para desktop. Na caixa, é possível escolher um preenchimento, como pontos, que ocupa o espaço até a posição da parada.\n\nAlternativa por alternativa:\nA) Errada: No contexto de listas, Tab pode aumentar o recuo ou mudar o nível. Ela não converte automaticamente o item numerado em texto comum.\nB) Certa: A régua e a caixa Tabulação permitem posicionar paradas. A opção de preenchimento por pontos produz o pontilhado até a parada.\nC) Errada: A galeria de Lista de Vários Níveis inclui esquemas predefinidos. Criar um estilo é uma opção adicional.\nD) Errada: Definir Novo Marcador permite escolher símbolos, inclusive com outras fontes, quando disponíveis.\nE) Errada: A numeração automática se atualiza ao inserir um item no meio da mesma lista. A renumeração manual contraria a função do recurso.",
      "fundamento": "Paradas de tabulação e preenchimento\n\nTabulação alinha o texto a uma posição definida, sem depender de sucessivos espaços. O preenchimento é associado à parada. Listas numeradas automatizam uma sequência de itens e podem operar com níveis e recuos próprios.",
      "macete": "Se a tarefa pede pontilhado até um valor alinhado, defina a parada e o preenchimento correspondente.",
      "erroComum": "Confundir o efeito da tecla Tab dentro de uma lista com as opções da caixa Tabulação.",
      "comoBancaPensa": "O item contrapõe personalização, automação de listas e alinhamento por tabulações."
    }
  },
  {
    "id": "PCPE-61337",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Word",
    "subassunto": "Seções independentes para cabeçalhos e paginação",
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
    "enunciado": "Um servidor foi encarregado de editar, no Microsoft Word, o relatório anual de uma unidade prisional. O documento reúne três capítulos e precisa atender às seguintes exigências: cada capítulo deve começar em uma nova página, exibir no cabeçalho um título próprio, diferente dos demais capítulos, e ter a numeração de páginas reiniciada em 1. Ao alterar o cabeçalho de um capítulo, o servidor observou que a alteração se repetia em todo o documento. Para que cada capítulo possa ter cabeçalho e numeração independentes, o recurso que deve ser inserido entre os capítulos é a:",
    "alternativas": [
      "quebra de linha.",
      "quebra de coluna.",
      "quebra de página.",
      "quebra de seção.",
      "quebra automática de texto."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "cabeçalho e numeração independentes",
    "cognitivo": {
      "motivo": "O item combina três exigências e espera a quebra que cria limites para a formatação, além de apenas iniciar outra página.",
      "palavraCritica": "cabeçalho e numeração independentes"
    },
    "comentario": {
      "resolucao": "D. Use uma quebra de seção do tipo Próxima Página entre os capítulos. Ela cria um novo trecho com configurações próprias e inicia o capítulo em outra página. Na nova seção, desative Vincular ao Anterior no cabeçalho e configure a numeração para iniciar em 1.\n\nAlternativa por alternativa:\nA) Errada: A quebra de linha inicia outra linha no mesmo contexto de seção. Ela não cria novas configurações de página.\nB) Errada: A quebra de coluna desloca o texto para a coluna seguinte sem dar independência ao cabeçalho ou à numeração.\nC) Errada: A quebra de página muda a página em que o texto continua. Se a seção for a mesma, as configurações continuam compartilhadas.\nD) Certa: A quebra de seção permite iniciar outra página, editar um cabeçalho independente e reiniciar a sequência de números.\nE) Errada: A quebra automática de texto organiza o fluxo do conteúdo, mas não cria a separação de configurações exigida.",
      "fundamento": "Quebras de seção e vínculo entre cabeçalhos\n\nAs seções podem manter cabeçalhos e rodapés vinculados por padrão. Para fazer alterações independentes, remova o vínculo na área correspondente. Em Formatar Números de Página, use Iniciar em para configurar a primeira página como 1.",
      "macete": "Para só avançar no documento, basta quebra de página. Para mudar cabeçalho ou paginação, crie outra seção.",
      "erroComum": "Criar a seção e esquecer de desligar Vincular ao Anterior antes de editar o cabeçalho.",
      "comoBancaPensa": "O item combina três exigências e espera a quebra que cria limites para a formatação, além de apenas iniciar outra página."
    }
  },
  {
    "id": "PCPE-63909",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Word",
    "subassunto": "Atalhos do Word 365 em português",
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
    "enunciado": "No Microsoft Word 365, versão em português, os atalhos de teclado agilizam a edição de documentos. Considerando a configuração padrão do programa, assinale a afirmativa correta.",
    "alternativas": [
      "Ctrl+B aplica o efeito negrito ao texto selecionado.",
      "Ctrl+S salva o documento atual.",
      "Ctrl+Enter insere uma quebra de página manual na posição do cursor.",
      "Ctrl+G centraliza o parágrafo em que o cursor está posicionado.",
      "Ctrl+L abre a caixa de diálogo Substituir."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "atalhos de teclado",
    "cognitivo": {
      "motivo": "O item usa sequências familiares em outros idiomas e inclui uma combinação que executa corretamente a quebra de página.",
      "palavraCritica": "atalhos de teclado"
    },
    "comentario": {
      "resolucao": "C. Ctrl+Enter insere uma quebra manual de página na posição do cursor. O texto posterior passa para a página seguinte, permanecendo na mesma seção. A ação difere de inserir linhas até o texto chegar ao fim da página.\n\nAlternativa por alternativa:\nA) Errada: No Word para Windows localizado em português do Brasil, Ctrl+B salva o documento. Para negrito, a documentação indica Ctrl+N.\nB) Errada: Ctrl+S aplica sublinhado no conjunto localizado. O atalho de salvar indicado para essa configuração é Ctrl+B.\nC) Certa: Ctrl+Enter insere a quebra manual de página na posição do cursor, conforme o comando pedido.\nD) Errada: A centralização é feita com Ctrl+E. No Word em português, Ctrl+G alinha o parágrafo à direita.\nE) Errada: No Word em português, Ctrl+L abre Localizar. O atalho de Substituir é Ctrl+U.",
      "fundamento": "Microsoft Support, atalhos de teclado do Word\n\nOs atalhos de edição dependem da plataforma e da configuração de idioma. O comando da alternativa correta opera sobre a paginação, sem iniciar outra seção. A distinção importa quando cabeçalhos ou numeração devem mudar entre partes de um documento.",
      "macete": "Em questões de atalhos, confirme o idioma e o aplicativo antes de usar uma combinação aprendida em outra interface.",
      "erroComum": "Aplicar o mnemônico inglês de um atalho mesmo quando o enunciado especifica o Word localizado em português.",
      "comoBancaPensa": "O item usa sequências familiares em outros idiomas e inclui uma combinação que executa corretamente a quebra de página."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE275);
