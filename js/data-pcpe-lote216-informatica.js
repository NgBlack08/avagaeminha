/* QuestLab v2 · PC-PE · Lote 216 · Informática
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE216 = [
  {
    "id": "PCPE-50276",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Computação em nuvem",
    "subassunto": "Controle do sistema operacional em IaaS",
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
    "enunciado": "Um instituto médico-legal deseja disponibilizar um sistema interno de gestão pericial que possa ser acessado remotamente por suas unidades regionais. A instituição pretende executar aplicações próprias desenvolvidas internamente, manter controle total sobre o sistema operacional e as configurações do ambiente, e evitar a aquisição e manutenção direta de servidores físicos, delegando a infraestrutura subjacente ao provedor do serviço.\n\nConsiderando a situação hipotética e os modelos de computação em nuvem, assinale a opção em que é corretamente apresentada a solução que atende integralmente às necessidades da instituição.",
    "alternativas": [
      "Software como serviço.",
      "Plataforma como serviço.",
      "Infraestrutura como serviço.",
      "Armazenamento em nuvem como serviço."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "controle total sobre o sistema operacional",
    "cognitivo": {
      "motivo": "O acesso remoto cabe nos três modelos. Quem instala as atualizações do sistema operacional é que separa IaaS de PaaS.",
      "palavraCritica": "controle total sobre o sistema operacional"
    },
    "comentario": {
      "resolucao": "C. O instituto quer instalar o próprio sistema e administrar o sistema operacional da máquina virtual. Pode fazer as duas coisas em IaaS enquanto o provedor cuida do servidor físico.\n\nSepare a aplicação pericial do sistema que a executa. Se a equipe precisa escolher e atualizar o sistema operacional da máquina virtual, entregar somente um ambiente para publicar código deixa uma exigência sem atendimento.\n\nAlternativa por alternativa:\nA) Errada: O instituto receberia um aplicativo pronto.\nB) Errada: A equipe poderia publicar código, mas o provedor administraria o sistema operacional.\nC) Certa: A equipe controla o sistema convidado e instala a aplicação pericial.\nD) Errada: Espaço para guardar arquivos, por si só, não oferece um ambiente de execução.",
      "fundamento": "NIST SP 800-145 · Infrastructure as a Service (IaaS)\n\n“has control over operating systems, storage, and deployed applications”\n\nTradução livre — tem controle sobre sistemas operacionais, armazenamento e aplicações implantadas.\n\nO cliente administra o sistema operacional da máquina virtual. O provedor mantém a infraestrutura que a hospeda.",
      "macete": "Se o instituto só precisasse publicar o código e deixasse o sistema operacional com o provedor, qual modelo serviria? PaaS.",
      "erroComum": "Escolher PaaS ao ler “aplicações próprias” e parar antes do requisito de controle.",
      "comoBancaPensa": "O acesso remoto cabe nos três modelos. Quem instala as atualizações do sistema operacional é que separa IaaS de PaaS."
    }
  },
  {
    "id": "PCPE-50273",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Computação em nuvem",
    "subassunto": "Gestão da aplicação em SaaS",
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
    "enunciado": "Assinale a opção que apresenta a arquitetura de computação em nuvem na qual a aplicação e o gerenciamento de recursos como espaço em disco, capacidade de rede, sistema operacional e servidores são feitos exclusivamente pelo provedor de serviços.",
    "alternativas": [
      "PaaS (platform as a service).",
      "IaaS (infrastructure as a service).",
      "Multilayer process.",
      "SaaS (software as a service).",
      "Client/server architecture."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "exclusivamente pelo provedor",
    "cognitivo": {
      "motivo": "A palavra “aplicação” completa a lista de responsabilidades e elimina PaaS.",
      "palavraCritica": "exclusivamente pelo provedor"
    },
    "comentario": {
      "resolucao": "D. Comece pela aplicação. Se até ela fica sob gestão do provedor, o cliente usa um software pronto. Esse é o modelo SaaS.\n\nPercorra as camadas de baixo para cima. O hardware pode ficar com o provedor nos três modelos. O sistema operacional ainda deixa PaaS e SaaS na disputa. A gestão da aplicação pelo provedor elimina a última dúvida. A equipe cliente ainda responde por decisões como quem pode usar suas contas.\n\nAlternativa por alternativa:\nA) Errada: Em PaaS, o cliente ainda gerencia a aplicação que publicou.\nB) Errada: Em IaaS, ele gerencia também o sistema operacional convidado.\nC) Errada: Organizar o processamento em camadas não define quem administra o software.\nD) Certa: O provedor opera a aplicação e as camadas que a sustentam.\nE) Errada: Cliente e servidor descrevem papéis na comunicação. Vários serviços usam essa arquitetura.",
      "fundamento": "NIST SP 800-145 · Software as a Service (SaaS)\n\n“to use the provider’s applications running on a cloud infrastructure”\n\nTradução livre — usar as aplicações do provedor executadas em uma infraestrutura de nuvem.\n\nO usuário pode ajustar preferências da conta mesmo quando o provedor administra a aplicação.",
      "macete": "Se você mudar a assinatura do seu webmail, passa a administrar o serviço? Não. É uma preferência da conta.",
      "erroComum": "Marcar PaaS porque o provedor cuida dos servidores e do sistema operacional.",
      "comoBancaPensa": "A palavra “aplicação” completa a lista de responsabilidades e elimina PaaS."
    }
  },
  {
    "id": "PCPE-50269",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Computação em nuvem",
    "subassunto": "Responsabilidades em IaaS, PaaS e SaaS",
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
    "enunciado": "Os modelos de serviço em nuvem (cloud computing) definem os diferentes níveis de controle e responsabilidade compartilhada entre o provedor e o consumidor. A respeito desses modelos, analise as características técnicas descritas a seguir.\n\nI — Fornece infraestrutura computacional virtualizada (processamento, armazenamento e rede), na qual o consumidor detém o controle sobre o sistema operacional, o armazenamento e os aplicativos instalados, mas não gerencia a infraestrutura física subjacente.\n\nII — Oferece uma plataforma que inclui sistemas operacionais, linguagens de programação, bibliotecas e ferramentas de desenvolvimento, permitindo que o consumidor crie e gerencie seus próprios aplicativos, sem o ônus de administrar os servidores e sistemas operacionais subjacentes.\n\nIII — Disponibiliza aplicativos de software prontos para o uso final por meio da Internet, nos quais o consumidor gerencia apenas configurações específicas do usuário, não tendo controle sobre a infraestrutura, os sistemas operacionais ou as capacidades individuais da aplicação.\n\nAssinale a opção que identifica corretamente os modelos descritos em I, II e III, respectivamente.",
    "alternativas": [
      "PaaS, SaaS e IaaS",
      "IaaS, PaaS e SaaS",
      "SaaS, PaaS e IaaS",
      "PaaS, IaaS e SaaS",
      "IaaS, SaaS e PaaS"
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "respectivamente",
    "cognitivo": {
      "motivo": "B e E começam com IaaS. Para desempatar, identifique em qual trecho o consumidor cria a aplicação.",
      "palavraCritica": "respectivamente"
    },
    "comentario": {
      "resolucao": "B. Em I, o cliente administra o sistema operacional, logo IaaS. Em II, publica código em uma plataforma pronta, logo PaaS. Em III, usa o aplicativo fornecido, logo SaaS.\n\nUse o trecho II para desempatar. A equipe publica seu próprio aplicativo. Ela pode ajustar a configuração permitida pelo ambiente sem receber privilégios administrativos no sistema operacional que o hospeda.\n\nAlternativa por alternativa:\nA) Errada: I exige controle do sistema operacional, ausente em PaaS.\nB) Certa: A sequência acompanha o que o cliente recebe em cada caso. Primeiro infraestrutura, depois plataforma e por fim software.\nC) Errada: A ordem inverte os extremos. O aplicativo pronto aparece em III.\nD) Errada: II deixa o sistema operacional com o provedor, o que afasta IaaS.\nE) Errada: II permite criar aplicações. III entrega a aplicação já pronta.",
      "fundamento": "NIST SP 800-145 · Platform as a Service (PaaS)\n\n“has control over the deployed applications and possibly configuration settings for the application-hosting environment”\n\nTradução livre — tem controle sobre as aplicações implantadas e possivelmente sobre os ajustes do ambiente que as hospeda.\n\nUma mesma equipe pode administrar uma máquina virtual em IaaS, publicar uma API em PaaS e usar um webmail em SaaS.",
      "macete": "Tampe as siglas e nomeie o que o cliente administra em cada trecho. Depois recupere a sequência.",
      "erroComum": "Associar a palavra “software” a SaaS mesmo quando o cliente desenvolve e publica esse software.",
      "comoBancaPensa": "B e E começam com IaaS. Para desempatar, identifique em qual trecho o consumidor cria a aplicação."
    }
  },
  {
    "id": "PCPE-37955",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Computação em nuvem",
    "subassunto": "Sistema operacional convidado",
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
    "enunciado": "O modelo de computação em nuvem no qual as aplicações, os dados e o sistema operacional são, geralmente, gerenciados pelo próprio usuário é conhecido como",
    "alternativas": [
      "Plataforma como serviço (PaaS).",
      "Container como serviço (CaaS).",
      "Software como serviço (SaaS).",
      "Função como serviço (FaaS).",
      "Infraestrutura como serviço (IaaS)."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "gerenciados pelo próprio usuário",
    "cognitivo": {
      "motivo": "Dados e aplicações podem ficar sob gestão do usuário em PaaS. O terceiro elemento da lista decide.",
      "palavraCritica": "gerenciados pelo próprio usuário"
    },
    "comentario": {
      "resolucao": "E. O usuário administra até o sistema operacional. Entre as opções, IaaS é o modelo que normalmente lhe dá esse controle sobre a máquina virtual.\n\nImagine uma equipe que precisa alterar as configurações do sistema convidado e instalar nele um servidor de aplicação. Em uma plataforma gerenciada, ela pode escolher a versão da linguagem e publicar código sem obter aquele nível de acesso. A diferença está na camada que a equipe consegue administrar.\n\nAlternativa por alternativa:\nA) Errada: A plataforma mantém o sistema operacional para o desenvolvedor.\nB) Errada: Gerenciar imagens de contêiner não implica administrar o sistema do host.\nC) Errada: O provedor opera o software pronto.\nD) Errada: O cliente envia funções para execução em ambiente gerenciado.\nE) Certa: O cliente instala e mantém o sistema convidado e as aplicações.",
      "fundamento": "NIST SP 800-145 · Infrastructure as a Service (IaaS)\n\n“the consumer is able to deploy and run arbitrary software”\n\nTradução livre — o consumidor pode implantar e executar software de sua escolha.\n\nO sistema convidado roda dentro da máquina virtual. O controle desse sistema não exige acesso ao equipamento físico.",
      "macete": "Quem aplica uma correção no sistema convidado de uma máquina virtual autogerenciada? O cliente.",
      "erroComum": "Confundir a escolha de bibliotecas da imagem de um contêiner com o controle do sistema operacional do host.",
      "comoBancaPensa": "Dados e aplicações podem ficar sob gestão do usuário em PaaS. O terceiro elemento da lista decide."
    }
  },
  {
    "id": "PCPE-36136",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Computação em nuvem",
    "subassunto": "Software de gestão como serviço",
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
    "enunciado": "A área de negócio de uma empresa necessita utilizar uma solução para gerenciar suas vendas e seu relacionamento com os clientes. Essa solução não utilizará os recursos computacionais da empresa nem será feito nenhum tipo de instalação nos computadores.\nNessa situação hipotética, a arquitetura em nuvem que atenderá a necessidade da área de negócio da empresa é a do tipo",
    "alternativas": [
      "KaaS (Kubernetes as a Service).",
      "DBaaS (Database as a Service).",
      "IaC (Infrastructure as Code).",
      "SaaS (Software as a Service).",
      "HaaS (Hardware as a Service)."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "gerenciar suas vendas",
    "cognitivo": {
      "motivo": "Outros serviços também são remotos. A necessidade de uma função de negócio pronta distingue a resposta.",
      "palavraCritica": "gerenciar suas vendas"
    },
    "comentario": {
      "resolucao": "D. A área comercial quer usar um sistema de relacionamento com clientes já disponível pela rede. Um CRM oferecido como SaaS atende a essa demanda sem instalação local.\n\nSiga o fluxo do vendedor. Ele abre o navegador, entra na conta e registra uma negociação. A solução precisa entregar essas funções comerciais desde o primeiro acesso. Contratar apenas a camada de armazenamento ou a execução de servidores deixaria a construção desse aplicativo a cargo da empresa.\n\nAlternativa por alternativa:\nA) Errada: Um ambiente Kubernetes ajuda a executar contêineres. Ainda seria preciso fornecer o CRM.\nB) Errada: Um banco gerenciado guarda registros, mas falta a interface para gerir vendas.\nC) Errada: IaC automatiza a configuração da infraestrutura por código.\nD) Certa: A equipe acessa as funções comerciais do aplicativo oferecido pelo provedor.\nE) Errada: Contratar hardware não entrega por si só um aplicativo de vendas.",
      "fundamento": "NIST SP 800-145 · Software as a Service (SaaS)\n\n“through either a thin client interface, such as a web browser”\n\nTradução livre — por uma interface de cliente leve, como um navegador web.\n\nO objeto contratado é o uso da aplicação. Um CRM online pode oferecer cadastro, histórico e acompanhamento de vendas.",
      "macete": "Pergunte o que o vendedor precisa abrir no primeiro dia. Uma tela de clientes ou um console de infraestrutura?",
      "erroComum": "Usar apenas a ausência de instalação como prova de SaaS.",
      "comoBancaPensa": "Outros serviços também são remotos. A necessidade de uma função de negócio pronta distingue a resposta."
    }
  },
  {
    "id": "PCPE-4495",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Computação em nuvem",
    "subassunto": "Armazenamento de arquivos",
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
    "enunciado": "Para o armazenamento de arquivos diversos em nuvem, é correto o uso do",
    "alternativas": [
      "Google Chrome.",
      "Mozila Thunderbird.",
      "OneDrive.",
      "Spotify.",
      "NordVPN."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "armazenamento de arquivos diversos",
    "cognitivo": {
      "motivo": "Todos os nomes remetem a serviços ou aplicativos conectados. O verbo “armazenar” restringe a escolha.",
      "palavraCritica": "armazenamento de arquivos diversos"
    },
    "comentario": {
      "resolucao": "C. O OneDrive oferece espaço online para guardar e sincronizar arquivos. O navegador pode dar acesso ao serviço, mas é a conta do OneDrive que mantém os arquivos.\n\nPense em um arquivo de texto guardado em uma conta online. Depois de concluir o envio, abra a mesma conta em outro aparelho. O documento permanece disponível porque o serviço mantém a cópia remota. O programa usado para chegar à conta pode mudar. Esse teste distingue o local de armazenamento do meio de acesso.\n\nAlternativa por alternativa:\nA) Errada: Chrome é o navegador usado para acessar páginas.\nB) Errada: Thunderbird é um cliente de correio eletrônico.\nC) Certa: OneDrive permite guardar, sincronizar e compartilhar arquivos.\nD) Errada: Spotify é voltado à reprodução de conteúdo de áudio.\nE) Errada: NordVPN oferece conexão por rede privada virtual.",
      "fundamento": "Armazenamento em nuvem\n\nUm documento enviado ao OneDrive pelo Chrome continua disponível na mesma conta em outro navegador.",
      "macete": "Feche o navegador. Em qual serviço você procura o arquivo em outro computador?",
      "erroComum": "Confundir o aplicativo usado para enviar o arquivo com o serviço que o armazena.",
      "comoBancaPensa": "Todos os nomes remetem a serviços ou aplicativos conectados. O verbo “armazenar” restringe a escolha."
    }
  },
  {
    "id": "PCPE-50267",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Internet e navegação",
    "subassunto": "Cookies e estado de sessão",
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
    "enunciado": "Os marcadores digitais automaticamente inseridos por websites nos discos rígidos dos computadores são denominados",
    "alternativas": [
      "Criptografia.",
      "Cookies.",
      "Códigos HTML.",
      "Tecnologias de vigilância.",
      "Camada de soquetes segura."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "marcadores digitais",
    "cognitivo": {
      "motivo": "O enunciado usa “discos rígidos” de forma simplificada. O conceito cobrado é o dado mantido pelo navegador.",
      "palavraCritica": "marcadores digitais"
    },
    "comentario": {
      "resolucao": "B. O site pode enviar um cookie ao navegador. Em requisições posteriores compatíveis, o navegador pode devolver esse valor e permitir que o site reconheça a sessão.\n\nAo visitar uma loja, o navegador pode receber um identificador de sessão e enviá-lo de volta ao abrir o carrinho. Os itens do pedido podem permanecer no servidor. Basta que o identificador permita localizar o carrinho correto.\n\nAlternativa por alternativa:\nA) Errada: Criptografia protege informações e não designa o marcador.\nB) Certa: Cookies são dados que o navegador mantém para uso em requisições compatíveis.\nC) Errada: HTML estrutura o conteúdo da página.\nD) Errada: Vigilância descreve um possível uso. Há também cookies de sessão e de preferências.\nE) Errada: SSL diz respeito à proteção da comunicação.",
      "fundamento": "RFC 6265, seção 1 · HTTP State Management Mechanism\n\n“an HTTP server can pass name/value pairs and associated metadata (called cookies) to a user agent”\n\nTradução livre — um servidor HTTP pode transmitir a um agente de usuário pares de nome e valor e metadados associados, chamados cookies.\n\nO servidor pode enviar Set-Cookie na resposta. O navegador pode enviar Cookie na requisição seguinte. Um cookie de sessão não exige gravação permanente em disco.",
      "macete": "Qual cabeçalho vem do servidor? Set-Cookie. Qual pode voltar ao servidor? Cookie.",
      "erroComum": "Achar que todo cookie serve para rastrear pessoas ou que sempre fica salvo no disco.",
      "comoBancaPensa": "O enunciado usa “discos rígidos” de forma simplificada. O conceito cobrado é o dado mantido pelo navegador."
    }
  },
  {
    "id": "PCPE-43259",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Redes de computadores",
    "subassunto": "Abrangência geográfica de redes",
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
    "enunciado": "Determinada tecnologia de rede de comunicação é implementada para disponibilizar acesso a serviços web a usuários localizados em cidades geograficamente distantes. Os equipamentos utilizados na rede são conectados por meio de cabos de fibras ópticas, o que torna privado o formato das conexões entre os usuários.\nNessa situação, o modelo da rede adotada é do tipo",
    "alternativas": [
      "LAN.",
      "VPN.",
      "MAN.",
      "WAN.",
      "ISP."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "cidades geograficamente distantes",
    "cognitivo": {
      "motivo": "A distância resolve o item. A menção à privacidade desvia a atenção para uma propriedade que o meio físico não assegura.",
      "palavraCritica": "cidades geograficamente distantes"
    },
    "comentario": {
      "resolucao": "D. A rede liga cidades distantes, o que caracteriza uma WAN. A fibra informa o meio de transmissão. Sozinha, ela não garante privacidade nem demonstra a existência de uma VPN.\n\nFaça duas classificações independentes. Pelo alcance, uma ligação entre cidades muito distantes ultrapassa a escala local e metropolitana. Pela forma de acesso, uma conexão pode ser restrita ou usar um túnel. A informação geográfica é suficiente para a primeira classificação e o tipo de cabo não decide a segunda.\n\nAlternativa por alternativa:\nA) Errada: Uma LAN atende uma área local, como um escritório.\nB) Errada: Uma VPN cria uma rede privada virtual. O texto não descreve um túnel virtual.\nC) Errada: Uma MAN cobre uma área metropolitana.\nD) Certa: Uma WAN interliga pontos distribuídos por grandes distâncias.\nE) Errada: ISP designa o provedor de acesso à Internet.",
      "fundamento": "Classificação de redes por abrangência: LAN, MAN, WAN\n\nUma empresa pode usar uma VPN sobre uma WAN. A primeira descreve uma conexão lógica e a segunda descreve o alcance da rede.",
      "macete": "Se a fibra fosse substituída por rádio entre as mesmas cidades, a classificação mudaria? Continuaria WAN.",
      "erroComum": "Tomar “privado” como prova de VPN ou atribuir sigilo ao cabo de fibra.",
      "comoBancaPensa": "A distância resolve o item. A menção à privacidade desvia a atenção para uma propriedade que o meio físico não assegura."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE216);
