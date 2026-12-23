/* QuestLab v2 · PC-PE · Lote 330 · Informática
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE330 = [
  {
    "id": "PCPE-54247",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Cookies e navegação",
    "subassunto": "Função dos cookies",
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
    "enunciado": "Ao navegar na internet, diversos tipos de dados são armazenados temporária ou permanentemente pelo navegador e pelos sítios eletrônicos visitados, com finalidades distintas.\n\nAssinale a opção que descreve corretamente a função dos cookies em um navegador de internet.",
    "alternativas": [
      "Armazenar cópias de páginas e recursos já acessados, com o objetivo de acelerar o carregamento em visitas futuras.",
      "Armazenar pequenas quantidades de dados enviadas por um sítio eletrônico, mantendo informações de sessão, preferências e autenticação do usuário.",
      "Criptografar integralmente o tráfego trocado entre o navegador e o servidor, independentemente do protocolo utilizado.",
      "Bloquear anúncios publicitários exibidos automaticamente durante a navegação.",
      "Traduzir endereços de domínio em endereços IP correspondentes durante o carregamento de uma página."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "a função dos cookies em um navegador de internet",
    "cognitivo": {
      "motivo": "O item descreve o cache como função do cookie.",
      "palavraCritica": "a função dos cookies em um navegador de internet"
    },
    "comentario": {
      "resolucao": "B. Cookies guardam pequenas quantidades de dados enviadas pelo sítio para manter sessão, preferências e autenticação. As outras opções descrevem cache, criptografia, bloqueador e DNS.\n\nAlternativa por alternativa:\nA) Errada: Guardar cópias de páginas é papel do cache do navegador.\nB) Certa: Correta: dados de sessão, preferências e autenticação.\nC) Errada: Criptografia do tráfego é função do HTTPS, não dos cookies.\nD) Errada: Bloquear anúncios é função de extensões ou do navegador.\nE) Errada: Traduzir nomes em endereços IP é o serviço DNS.",
      "fundamento": "Cookies x cache\n\nCookie é um pequeno arquivo de texto que o servidor pede ao navegador para guardar e reenviar nas visitas seguintes, com dados como identificador de sessão e preferências. Não é programa e não executa código. Cache guarda cópias de páginas e imagens para acelerar o carregamento, e o histórico registra os endereços visitados.",
      "macete": "Cookie guarda dado; cache guarda cópia.",
      "erroComum": "Confundir cookie com cache.",
      "comoBancaPensa": "O item descreve o cache como função do cookie."
    }
  },
  {
    "id": "PCPE-56438",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Cookies e navegação",
    "subassunto": "Persistência de sessão e carrinho",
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
    "enunciado": "Ao acessar novamente um sítio de compras, um usuário percebe que continua conectado à sua conta e que os itens colocados no carrinho na visita anterior permanecem registrados, embora ele não tenha informado nenhum dado nesse novo acesso.\n\nAssinale a alternativa que apresenta o nome dos pequenos arquivos gravados pelo sítio no navegador e responsáveis por esse comportamento.",
    "alternativas": [
      "Cache.",
      "Favoritos.",
      "Histórico.",
      "Extensões.",
      "Cookies."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "Assinale a alternativa que apresenta o nome dos pequenos arquivos",
    "cognitivo": {
      "motivo": "O item descreve o efeito e pede o nome.",
      "palavraCritica": "Assinale a alternativa que apresenta o nome dos pequenos arquivos"
    },
    "comentario": {
      "resolucao": "E. Os dados de sessão e de carrinho gravados pelo sítio no navegador são os cookies, que ele reenvia a cada acesso.\n\nAlternativa por alternativa:\nA) Errada: Cache guarda cópias de recursos, não mantém o login.\nB) Errada: Favoritos são atalhos salvos pelo próprio usuário.\nC) Errada: Histórico lista páginas visitadas, sem guardar o carrinho.\nD) Errada: Extensões são programas adicionais ao navegador.\nE) Certa: Correta: os cookies mantêm sessão e itens do carrinho.",
      "fundamento": "Cookie de sessão\n\nCookie é um pequeno arquivo de texto que o servidor pede ao navegador para guardar e reenviar nas visitas seguintes, com dados como identificador de sessão e preferências. Não é programa e não executa código. Cache guarda cópias de páginas e imagens para acelerar o carregamento, e o histórico registra os endereços visitados.",
      "macete": "Lembrar login e carrinho: cookie.",
      "erroComum": "Atribuir a lembrança ao histórico.",
      "comoBancaPensa": "O item descreve o efeito e pede o nome."
    }
  },
  {
    "id": "PCPE-59047",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Cookies e navegação",
    "subassunto": "Cookies, cache e metadados",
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
    "enunciado": "Durante a análise de um equipamento apreendido, verificou-se a existência de arquivos gravados pelo navegador e de informações associadas a fotografias armazenadas no dispositivo. Sobre cookies, cache e metadados, assinale a alternativa correta.",
    "alternativas": [
      "A navegação anônima impede que o provedor de acesso à internet e os sítios visitados identifiquem qualquer atividade do usuário, garantindo anonimato completo na rede.",
      "Os cookies são programas executáveis transferidos pelos sítios visitados, capazes de instalar códigos maliciosos e de assumir o controle do sistema operacional do usuário.",
      "O cache do navegador tem por finalidade específica armazenar, em texto claro e de forma obrigatória, todas as senhas digitadas pelo usuário nos formulários de autenticação dos sítios visitados.",
      "Os cookies são pequenos arquivos de texto gravados pelo navegador a pedido do sítio visitado, utilizados, entre outras finalidades, para manter a sessão do usuário autenticado e registrar preferências de navegação.",
      "Metadados são o próprio conteúdo principal de um arquivo, razão pela qual a remoção dos metadados de uma fotografia elimina integralmente a imagem nela registrada."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "Sobre cookies, cache e metadados",
    "cognitivo": {
      "motivo": "O item usa exageros com garantia completa.",
      "palavraCritica": "Sobre cookies, cache e metadados"
    },
    "comentario": {
      "resolucao": "D. Cookies são arquivos de texto gravados a pedido do sítio para sessão e preferências. A navegação anônima não esconde o usuário do provedor, cache não guarda senhas obrigatoriamente e metadados são dados sobre o arquivo.\n\nAlternativa por alternativa:\nA) Errada: O modo anônimo apenas evita registros locais; não garante anonimato na rede.\nB) Errada: Cookie não é executável e não assume o controle do sistema.\nC) Errada: O cache guarda recursos de páginas, não todas as senhas em texto claro.\nD) Certa: Correta: arquivos de texto para sessão e preferências.\nE) Errada: Metadados descrevem o arquivo; removê-los não apaga a imagem.",
      "fundamento": "Conceitos para a perícia\n\nCookie é um pequeno arquivo de texto que o servidor pede ao navegador para guardar e reenviar nas visitas seguintes, com dados como identificador de sessão e preferências. Não é programa e não executa código. Cache guarda cópias de páginas e imagens para acelerar o carregamento, e o histórico registra os endereços visitados. Metadados são dados sobre dados, como data, equipamento e localização de uma fotografia.",
      "macete": "Metadado descreve, não é o conteúdo.",
      "erroComum": "Achar que o modo anônimo oculta tudo.",
      "comoBancaPensa": "O item usa exageros com garantia completa."
    }
  },
  {
    "id": "PCPE-61586",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Internet e evidências digitais",
    "subassunto": "Logs e sincronização de horário",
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
    "enunciado": "Uma equipe de investigação recebeu a atribuição de reunir elementos sobre condutas praticadas por meio de perfis em redes sociais, com apoio em registros de sistemas e em pesquisas realizadas em fontes de acesso público.\n\nA respeito de evidências eletrônicas, logs, metadados e coleta em fontes abertas, assinale a afirmativa correta.",
    "alternativas": [
      "Os metadados de uma fotografia digital são criados apenas no momento em que a imagem é publicada em rede social, de modo que o arquivo original armazenado no aparelho não contém informação de data, de equipamento ou de localização.",
      "A coleta em fontes abertas dispensa a documentação do procedimento, uma vez que o conteúdo publicamente disponível poderá ser reapresentado a qualquer tempo nas mesmas condições em que foi encontrado.",
      "A preservação de uma publicação em rede social é satisfeita pela simples anotação do endereço eletrônico, sendo desnecessária a captura do conteúdo, pois a publicação permanece inalterada de forma definitiva.",
      "A evidência digital caracteriza-se pela impossibilidade de duplicação fiel, razão pela qual o exame deve recair sempre sobre o suporte original apreendido, e não sobre cópia dele extraída.",
      "Os logs registram eventos ocorridos em sistemas e equipamentos e, para servirem como evidência, precisam ter a integridade preservada e os horários sincronizados por fonte confiável de tempo, o que viabiliza a correlação entre registros de origens distintas."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "evidências eletrônicas, logs, metadados e coleta em fontes abertas",
    "cognitivo": {
      "motivo": "O item põe afirmações que dispensam cuidados.",
      "palavraCritica": "evidências eletrônicas, logs, metadados e coleta em fontes abertas"
    },
    "comentario": {
      "resolucao": "E. Logs registram eventos e só valem como prova se íntegros e com horários confiáveis, o que permite correlacioná-los. As demais afirmações negam os metadados, a documentação, a preservação ou a cópia forense.\n\nAlternativa por alternativa:\nA) Errada: O arquivo original também tem metadados de data e equipamento.\nB) Errada: A coleta precisa ser documentada, pois o conteúdo pode mudar ou sumir.\nC) Errada: Publicação pode ser apagada ou editada; o link não basta.\nD) Errada: A evidência digital permite cópia fiel verificada por hash.\nE) Certa: Correta: integridade e hora sincronizada viabilizam a correlação.",
      "fundamento": "Cadeia de custódia digital\n\nA evidência digital é volátil e facilmente alterável, mas pode ser copiada bit a bit, com verificação por função de hash. Na coleta em fontes abertas, registra-se data, hora, endereço e conteúdo capturado, preservando a cadeia de custódia (CPP, art. 158-A). O NTP sincroniza os relógios e permite ordenar eventos de máquinas diferentes.",
      "macete": "Sem hora confiável, não há correlação.",
      "erroComum": "Confiar no link como prova permanente.",
      "comoBancaPensa": "O item põe afirmações que dispensam cuidados."
    }
  },
  {
    "id": "PCPE-59046",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Computação em nuvem",
    "subassunto": "IaaS no setor público",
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
    "enunciado": "Um órgão estadual pretende migrar parte de sua infraestrutura de tecnologia da informação para a computação em nuvem, mantendo determinados sistemas em ambiente próprio. Sobre os modelos de serviço e de implantação em nuvem, assinale a alternativa correta.",
    "alternativas": [
      "No modelo SaaS, cabe ao cliente instalar, atualizar e manter o sistema operacional dos servidores em que a aplicação é executada, além de dimensionar o hardware necessário.",
      "No modelo PaaS, o provedor entrega ao usuário final um software pronto para uso imediato, acessado pelo navegador, sem qualquer atividade de desenvolvimento por parte do contratante.",
      "No modelo IaaS, o provedor disponibiliza recursos computacionais fundamentais, como processamento, armazenamento e rede, cabendo ao cliente instalar e gerenciar o sistema operacional e as aplicações que serão executadas.",
      "A nuvem híbrida caracteriza-se pela contratação simultânea de dois ou mais provedores de nuvem pública, sem qualquer integração com infraestrutura mantida pela própria organização.",
      "A nuvem comunitária é aquela oferecida gratuitamente ao público em geral, sem restrição de acesso e sem contrapartida contratual entre as partes envolvidas."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "modelos de serviço e de implantação em nuvem",
    "cognitivo": {
      "motivo": "O item troca as responsabilidades entre modelos.",
      "palavraCritica": "modelos de serviço e de implantação em nuvem"
    },
    "comentario": {
      "resolucao": "C. Na IaaS o provedor fornece processamento, armazenamento e rede, e o cliente administra sistema operacional e aplicações. As outras trocam as responsabilidades ou os conceitos de implantação.\n\nAlternativa por alternativa:\nA) Errada: No SaaS o cliente não administra sistema operacional nem hardware.\nB) Errada: PaaS é um ambiente de desenvolvimento, não software pronto.\nC) Certa: Correta: IaaS entrega recursos básicos e o cliente gerencia o resto.\nD) Errada: Híbrida exige integração entre infraestruturas distintas.\nE) Errada: Comunitária atende a grupo com interesses comuns, não ao público.",
      "fundamento": "Modelos de serviço e de implantação\n\nOs modelos de serviço são três. Na IaaS o provedor entrega processamento, armazenamento e rede, e o cliente administra sistema operacional e aplicações. Na PaaS entrega uma plataforma de desenvolvimento e execução, e o cliente cuida das aplicações e dos dados. No SaaS entrega o programa pronto, acessado pela internet. Quanto à implantação, há nuvem pública, privada, comunitária e híbrida, esta a ligação de infraestruturas distintas que permite portabilidade de dados e aplicações. A classificação é a do NIST.",
      "macete": "IaaS: infraestrutura; PaaS: plataforma; SaaS: programa.",
      "erroComum": "Tratar multinuvem como híbrida.",
      "comoBancaPensa": "O item troca as responsabilidades entre modelos."
    }
  },
  {
    "id": "PCPE-59222",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Computação em nuvem",
    "subassunto": "Máquinas virtuais sob contrato",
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
    "enunciado": "Uma organização contratou, junto a um provedor de computação em nuvem, um serviço no qual recebe capacidade de processamento, armazenamento e rede na forma de máquinas virtuais, cabendo à própria organização instalar, configurar e manter o sistema operacional e os aplicativos executados nessas máquinas. Assinale a alternativa que apresenta o modelo de serviço contratado.",
    "alternativas": [
      "SaaS (Software as a Service).",
      "PaaS (Platform as a Service).",
      "IaaS (Infrastructure as a Service).",
      "Nuvem híbrida.",
      "Nuvem comunitária."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "capacidade de processamento, armazenamento e rede na forma de máquinas virtuais",
    "cognitivo": {
      "motivo": "O item mistura serviço e implantação nas opções.",
      "palavraCritica": "capacidade de processamento, armazenamento e rede na forma de máquinas virtuais"
    },
    "comentario": {
      "resolucao": "C. Receber máquinas virtuais e cuidar do sistema operacional e dos programas é o modelo IaaS.\n\nAlternativa por alternativa:\nA) Errada: SaaS entrega a aplicação pronta, sem gestão de servidores.\nB) Errada: PaaS já traz o sistema operacional gerenciado pelo provedor.\nC) Certa: Correta: a organização instala e mantém o sistema nas máquinas.\nD) Errada: Híbrida é modelo de implantação, não de serviço.\nE) Errada: Comunitária também é modelo de implantação.",
      "fundamento": "Infraestrutura como serviço\n\nOs modelos de serviço são três. Na IaaS o provedor entrega processamento, armazenamento e rede, e o cliente administra sistema operacional e aplicações. Na PaaS entrega uma plataforma de desenvolvimento e execução, e o cliente cuida das aplicações e dos dados. No SaaS entrega o programa pronto, acessado pela internet. Quanto à implantação, há nuvem pública, privada, comunitária e híbrida, esta a ligação de infraestruturas distintas que permite portabilidade de dados e aplicações. A classificação é a do NIST.",
      "macete": "Quem cuida do sistema operacional? No IaaS, o cliente.",
      "erroComum": "Confundir implantação com serviço.",
      "comoBancaPensa": "O item mistura serviço e implantação nas opções."
    }
  },
  {
    "id": "PCPE-61772",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Computação em nuvem",
    "subassunto": "Associação de modelos",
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
    "enunciado": "A contratação de soluções em nuvem por órgãos públicos exige a correta identificação do modelo de serviço, pois dele decorre a divisão de responsabilidades entre o contratante e o provedor.\n\nRelacione os modelos listados a seguir às respectivas descrições.\n1. IaaS\n2. PaaS\n3. SaaS\n4. Nuvem híbrida\n( ) O provedor entrega recursos de infraestrutura virtualizada, como capacidade de processamento, armazenamento e rede, cabendo ao contratante instalar e gerenciar o sistema operacional e as aplicações.\n( ) A aplicação já pronta é disponibilizada pela internet, cabendo ao contratante apenas utilizá-la e ajustar os parâmetros de configuração oferecidos.\n( ) Duas ou mais infraestruturas distintas permanecem como entidades separadas, mas são interligadas por tecnologia que possibilita a portabilidade de dados e de aplicações entre elas.\n( ) O provedor disponibiliza um ambiente de desenvolvimento e execução, com linguagens, bibliotecas e serviços, cabendo ao contratante a gestão das aplicações que implanta.\n\nAssinale a opção que indica a relação correta, na ordem apresentada.",
    "alternativas": [
      "1 – 3 – 4 – 2.",
      "1 – 2 – 4 – 3.",
      "3 – 1 – 2 – 4.",
      "2 – 3 – 4 – 1.",
      "1 – 3 – 2 – 4."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "Relacione os modelos listados a seguir às respectivas descrições",
    "cognitivo": {
      "motivo": "O item monta sequências quase iguais.",
      "palavraCritica": "Relacione os modelos listados a seguir às respectivas descrições"
    },
    "comentario": {
      "resolucao": "A. Infraestrutura virtualizada é IaaS (1), aplicação pronta é SaaS (3), infraestruturas interligadas formam a nuvem híbrida (4) e ambiente de desenvolvimento é PaaS (2).\n\nAlternativa por alternativa:\nA) Certa: Correta: a ordem 1, 3, 4, 2 corresponde às quatro descrições.\nB) Errada: Troca o SaaS pela PaaS na segunda descrição.\nC) Errada: Começa com SaaS para uma descrição de infraestrutura.\nD) Errada: Começa com PaaS para uma descrição de infraestrutura.\nE) Errada: Inverte a nuvem híbrida e a plataforma nas duas últimas.",
      "fundamento": "Divisão de responsabilidades\n\nOs modelos de serviço são três. Na IaaS o provedor entrega processamento, armazenamento e rede, e o cliente administra sistema operacional e aplicações. Na PaaS entrega uma plataforma de desenvolvimento e execução, e o cliente cuida das aplicações e dos dados. No SaaS entrega o programa pronto, acessado pela internet. Quanto à implantação, há nuvem pública, privada, comunitária e híbrida, esta a ligação de infraestruturas distintas que permite portabilidade de dados e aplicações. A classificação é a do NIST.",
      "macete": "Pronto para usar é SaaS; interligado é híbrida.",
      "erroComum": "Trocar a ordem ao olhar só a primeira linha.",
      "comoBancaPensa": "O item monta sequências quase iguais."
    }
  },
  {
    "id": "PCPE-62891",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Internet e evidências digitais",
    "subassunto": "Intranet e extranet",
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
    "enunciado": "A respeito de Internet, intranet, computação em nuvem, ferramentas de pesquisa e correio eletrônico, assinale a opção correta.",
    "alternativas": [
      "A deep web corresponde exclusivamente a conteúdos ilícitos, acessíveis apenas por meio do navegador Tor, razão pela qual os termos deep web e dark web são sinônimos.",
      "No modelo de serviço em nuvem SaaS (software as a service), o cliente é responsável por instalar, configurar e atualizar o sistema operacional dos servidores virtuais em que o aplicativo contratado é executado.",
      "Na pesquisa realizada no Google, o operador site:, como em edital site:gov.br, restringe os resultados a arquivos cujo tipo seja o indicado após os dois-pontos.",
      "Ao se enviar uma mensagem de correio eletrônico com destinatários nos campos Para, Cc e Cco, todos os destinatários visualizam os endereços informados no campo Cco, que se diferencia do campo Cc apenas pela prioridade de entrega.",
      "A intranet é uma rede privada que utiliza as mesmas tecnologias e protocolos da Internet, como o TCP/IP e o HTTP, e, quando parte dela é disponibilizada, de forma controlada, a usuários externos autorizados, como parceiros e fornecedores, caracteriza-se uma extranet."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "Internet, intranet, computação em nuvem, ferramentas de pesquisa e correio eletrônico",
    "cognitivo": {
      "motivo": "O item junta cinco temas, cada um com um erro.",
      "palavraCritica": "Internet, intranet, computação em nuvem, ferramentas de pesquisa e correio eletrônico"
    },
    "comentario": {
      "resolucao": "E. A intranet usa os protocolos da internet numa rede privada; liberada de forma controlada a parceiros, forma uma extranet. As outras erram deep web, SaaS, operador site e Cco.\n\nAlternativa por alternativa:\nA) Errada: Deep web é todo conteúdo não indexado; dark web é uma parte dela.\nB) Errada: No SaaS o cliente não administra servidores nem sistema.\nC) Errada: O operador site: restringe ao domínio; tipo de arquivo usa filetype:.\nD) Errada: Destinatários não veem os endereços colocados em Cco.\nE) Certa: Correta: rede privada com TCP/IP e extensão controlada.",
      "fundamento": "Intranet, extranet e correio\n\nIntranet é rede privada da organização baseada em TCP/IP e HTTP; extranet é o acesso externo autorizado a parte dela. No correio, o campo Cco oculta seus destinatários dos demais. Na busca, site: limita o domínio e filetype: o formato. SaaS entrega o software pronto, e a deep web inclui páginas protegidas por senha, legítimas.",
      "macete": "Extranet: intranet aberta a parceiros.",
      "erroComum": "Tratar deep web e dark web como sinônimos.",
      "comoBancaPensa": "O item junta cinco temas, cada um com um erro."
    }
  },
  {
    "id": "PCPE-64767",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Computação em nuvem",
    "subassunto": "Sequência de modelos",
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
    "enunciado": "A computação em nuvem oferece recursos computacionais sob demanda, por meio da internet, em diferentes modelos de serviço. Relacione os modelos de serviço às respectivas descrições e assinale a alternativa com a sequência correta.\n\n1. IaaS (Infraestrutura como Serviço).\n2. PaaS (Plataforma como Serviço).\n3. SaaS (Software como Serviço).\n\n( ) O usuário acessa um aplicativo pronto, geralmente pelo navegador, como um serviço de correio eletrônico na web, sem gerenciar servidores nem sistema operacional.\n( ) O cliente contrata máquinas virtuais, armazenamento e recursos de rede, sendo responsável pela instalação e pela manutenção do sistema operacional e das aplicações.\n( ) O provedor oferece um ambiente pronto para desenvolvimento, teste e implantação de aplicações, com sistema operacional, bancos de dados e ferramentas já gerenciados.\n( ) Um editor de textos on-line é utilizado por uma equipe para editar documentos simultaneamente, com os arquivos armazenados nos servidores do provedor.",
    "alternativas": [
      "3 – 1 – 2 – 3.",
      "1 – 3 – 2 – 3.",
      "3 – 2 – 1 – 1.",
      "2 – 1 – 3 – 2.",
      "3 – 1 – 2 – 2."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "Relacione os modelos de serviço às respectivas descrições",
    "cognitivo": {
      "motivo": "O item repete o SaaS em duas linhas.",
      "palavraCritica": "Relacione os modelos de serviço às respectivas descrições"
    },
    "comentario": {
      "resolucao": "A. Aplicativo pronto no navegador é SaaS (3), máquinas virtuais são IaaS (1), ambiente de desenvolvimento é PaaS (2) e editor on-line colaborativo é SaaS (3).\n\nAlternativa por alternativa:\nA) Certa: Correta: a sequência é 3, 1, 2, 3, com o SaaS nas pontas.\nB) Errada: A primeira descrição é SaaS, não IaaS.\nC) Errada: Troca os modelos das duas primeiras descrições intermediárias.\nD) Errada: Começa com PaaS para um aplicativo pronto.\nE) Errada: A última descrição é SaaS, e não PaaS.",
      "fundamento": "Exemplos de cada modelo\n\nOs modelos de serviço são três. Na IaaS o provedor entrega processamento, armazenamento e rede, e o cliente administra sistema operacional e aplicações. Na PaaS entrega uma plataforma de desenvolvimento e execução, e o cliente cuida das aplicações e dos dados. No SaaS entrega o programa pronto, acessado pela internet. Quanto à implantação, há nuvem pública, privada, comunitária e híbrida, esta a ligação de infraestruturas distintas que permite portabilidade de dados e aplicações. A classificação é a do NIST.",
      "macete": "Editor on-line também é SaaS.",
      "erroComum": "Marcar PaaS para o editor colaborativo.",
      "comoBancaPensa": "O item repete o SaaS em duas linhas."
    }
  },
  {
    "id": "PCPE-54430",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Computação em nuvem",
    "subassunto": "Cenário de IaaS",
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
    "enunciado": "Uma empresa decidiu contratar um serviço de computação em nuvem no qual o provedor disponibiliza toda a infraestrutura de servidores, armazenamento e rede, cabendo à empresa contratante instalar e gerenciar seu próprio sistema operacional e as aplicações necessárias.\n\nAssinale a opção que indica corretamente o modelo de serviço de computação em nuvem contratado pela empresa nesse cenário.",
    "alternativas": [
      "SaaS (Software as a Service).",
      "PaaS (Platform as a Service).",
      "IaaS (Infrastructure as a Service).",
      "DaaS (Desktop as a Service), exclusivamente.",
      "Nenhuma das opções anteriores, pois o cenário não corresponde a um modelo de computação em nuvem."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "o provedor disponibiliza toda a infraestrutura de servidores",
    "cognitivo": {
      "motivo": "O item põe a opção nenhuma das anteriores como isca.",
      "palavraCritica": "o provedor disponibiliza toda a infraestrutura de servidores"
    },
    "comentario": {
      "resolucao": "C. A empresa recebe servidores, armazenamento e rede e instala seu próprio sistema e aplicações: é IaaS.\n\nAlternativa por alternativa:\nA) Errada: SaaS entrega aplicativos prontos para o usuário.\nB) Errada: PaaS já traz sistema e ambiente de desenvolvimento.\nC) Certa: Correta: infraestrutura do provedor, sistema do cliente.\nD) Errada: DaaS entrega área de trabalho virtual, outro serviço.\nE) Errada: O cenário é típico de um dos modelos conhecidos.",
      "fundamento": "Critério da IaaS\n\nOs modelos de serviço são três. Na IaaS o provedor entrega processamento, armazenamento e rede, e o cliente administra sistema operacional e aplicações. Na PaaS entrega uma plataforma de desenvolvimento e execução, e o cliente cuida das aplicações e dos dados. No SaaS entrega o programa pronto, acessado pela internet. Quanto à implantação, há nuvem pública, privada, comunitária e híbrida, esta a ligação de infraestruturas distintas que permite portabilidade de dados e aplicações. A classificação é a do NIST.",
      "macete": "Instala o sistema operacional: IaaS.",
      "erroComum": "Escolher PaaS por haver aplicações.",
      "comoBancaPensa": "O item põe a opção nenhuma das anteriores como isca."
    }
  },
  {
    "id": "PCPE-55551",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Computação em nuvem",
    "subassunto": "SaaS e armazenamento em nuvem",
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
    "enunciado": "A respeito de computação em nuvem (cloud computing) e de seus serviços de armazenamento e colaboração, assinale a alternativa correta.",
    "alternativas": [
      "No modelo SaaS (Software as a Service), cabe ao usuário gerenciar toda a infraestrutura física, o sistema operacional e a manutenção dos servidores.",
      "No modelo IaaS (Infrastructure as a Service), o provedor entrega ao cliente apenas aplicativos prontos para uso, sem qualquer controle sobre a infraestrutura.",
      "A nuvem pública caracteriza-se por ser de uso exclusivo de uma única organização, com acesso restrito e vedado a terceiros.",
      "Serviços como Google Drive, OneDrive e Dropbox são exemplos de firewalls corporativos voltados à filtragem de tráfego.",
      "No modelo SaaS, o usuário utiliza aplicativos prontos disponibilizados pela Internet, sem responsabilidade pela gestão da infraestrutura subjacente."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "computação em nuvem (cloud computing) e de seus serviços",
    "cognitivo": {
      "motivo": "O item usa marcas conhecidas em conceito errado.",
      "palavraCritica": "computação em nuvem (cloud computing) e de seus serviços"
    },
    "comentario": {
      "resolucao": "E. No SaaS o usuário usa aplicativos prontos pela internet e não gerencia a infraestrutura. As outras invertem responsabilidades ou conceitos.\n\nAlternativa por alternativa:\nA) Errada: No SaaS o provedor gerencia toda a infraestrutura.\nB) Errada: IaaS entrega infraestrutura, não aplicativos prontos.\nC) Errada: Nuvem pública é compartilhada; a privada é exclusiva.\nD) Errada: Drive, OneDrive e Dropbox são armazenamento, não firewalls.\nE) Certa: Correta: aplicativos prontos sem gestão da infraestrutura.",
      "fundamento": "Responsabilidades no SaaS\n\nOs modelos de serviço são três. Na IaaS o provedor entrega processamento, armazenamento e rede, e o cliente administra sistema operacional e aplicações. Na PaaS entrega uma plataforma de desenvolvimento e execução, e o cliente cuida das aplicações e dos dados. No SaaS entrega o programa pronto, acessado pela internet. Quanto à implantação, há nuvem pública, privada, comunitária e híbrida, esta a ligação de infraestruturas distintas que permite portabilidade de dados e aplicações. A classificação é a do NIST.",
      "macete": "SaaS: só usar.",
      "erroComum": "Inverter nuvem pública e privada.",
      "comoBancaPensa": "O item usa marcas conhecidas em conceito errado."
    }
  },
  {
    "id": "PCPE-59826",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Computação em nuvem",
    "subassunto": "Sincronização e compartilhamento",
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
    "enunciado": "A respeito dos serviços de armazenamento em nuvem, como o Microsoft OneDrive e o Google Drive, e de seus recursos de sincronização e compartilhamento, assinale a alternativa correta.",
    "alternativas": [
      "O OneDrive é um serviço desenvolvido pela Google e integrado de forma nativa ao Gmail, ao passo que o Google Drive pertence à Microsoft.",
      "A sincronização de uma pasta local com a nuvem exige a exclusão da cópia existente no dispositivo, de modo que o arquivo passa a existir apenas no servidor remoto.",
      "O acesso aos arquivos armazenados nesses serviços somente é possível com conexão ativa à Internet, pois não há qualquer recurso de disponibilidade offline.",
      "Esses serviços mantêm cópias sincronizadas entre o dispositivo e o servidor remoto, permitem o compartilhamento por link com definição de permissões e admitem a edição colaborativa de documentos.",
      "A adoção de armazenamento em nuvem dispensa políticas de backup e de controle de acesso, uma vez que o provedor assume integralmente a responsabilidade pelos dados do cliente."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "serviços de armazenamento em nuvem, como o Microsoft OneDrive",
    "cognitivo": {
      "motivo": "O item troca os donos dos serviços.",
      "palavraCritica": "serviços de armazenamento em nuvem, como o Microsoft OneDrive"
    },
    "comentario": {
      "resolucao": "D. Esses serviços sincronizam cópias entre dispositivo e servidor, compartilham por link com permissões e permitem edição simultânea.\n\nAlternativa por alternativa:\nA) Errada: OneDrive é da Microsoft e Google Drive é do Google.\nB) Errada: Sincronizar mantém cópia local e remota, sem exigir exclusão.\nC) Errada: Há disponibilidade offline para arquivos marcados.\nD) Certa: Correta: sincronização, permissões e coautoria.\nE) Errada: O cliente continua responsável por acesso e cópias de segurança.",
      "fundamento": "Armazenamento colaborativo\n\nOs serviços de armazenamento em nuvem mantêm cópias sincronizadas, com controle de versões, compartilhamento por usuário ou link com permissão de leitura, comentário ou edição, e edição colaborativa. Arquivos podem ser marcados como disponíveis offline e sincronizam ao voltar a conexão. A responsabilidade pelos dados é compartilhada, e a sincronização não substitui o backup: apagar num lado apaga no outro.",
      "macete": "Sincronizar não é fazer backup.",
      "erroComum": "Achar que o provedor assume tudo.",
      "comoBancaPensa": "O item troca os donos dos serviços."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE330);
