/* QuestLab v2 · PC-PE · Lote 321 · Informática
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE321 = [
  {
    "id": "PCPE-56434",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Internet",
    "subassunto": "Funcionamento do Tor",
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
    "enunciado": "Durante a apuração de um crime praticado por meio da internet, uma equipe policial precisou distinguir as camadas de conteúdo da rede e compreender o funcionamento das ferramentas empregadas para alcançá-las.\n\nA respeito desse tema, assinale a opção correta.",
    "alternativas": [
      "O acesso aos serviços da dark web dispensa programa específico, bastando digitar o endereço desejado em qualquer navegador convencional.",
      "A deep web é formada exclusivamente por sítios de conteúdo ilícito, razão pela qual o simples acesso a essa camada configura conduta criminosa.",
      "Os mecanismos de busca convencionais indexam integralmente o conteúdo protegido por autenticação, como as caixas de correio eletrônico dos usuários.",
      "O Tor encaminha o tráfego por uma sucessão de nós intermediários, cada um conhecendo apenas o ponto anterior e o seguinte, o que dificulta a identificação da origem da conexão.",
      "Os endereços da dark web terminados em .onion são resolvidos pelo sistema de nomes de domínio tradicional da internet, da mesma forma que os demais domínios."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "distinguir as camadas de conteúdo da rede",
    "cognitivo": {
      "motivo": "O item cerca a resposta de absolutos sobre acesso e indexação.",
      "palavraCritica": "distinguir as camadas de conteúdo da rede"
    },
    "comentario": {
      "resolucao": "D. O Tor faz o tráfego passar por nós intermediários, cada um conhecendo apenas o vizinho anterior e o seguinte, o que dificulta apontar a origem. As demais afirmativas tratam a dark web como acessível por navegador comum, confundem deep web com crime e atribuem aos buscadores e ao DNS o que não fazem.\n\nAlternativa por alternativa:\nA) Errada: A dark web exige software específico, como o navegador Tor.\nB) Errada: A deep web inclui conteúdo lícito protegido, como e-mail e sistemas internos.\nC) Errada: Buscadores não indexam conteúdo atrás de autenticação.\nD) Certa: Correta: roteamento em camadas por nós que só conhecem os vizinhos.\nE) Errada: Endereços .onion não são resolvidos pelo DNS tradicional.",
      "fundamento": "Roteamento em cebola e camadas da web\n\nA rede Tor protege a origem da conexão com criptografia em camadas: o cliente escolhe um circuito de três retransmissores, o de entrada, o intermediário e o de saída, e cada um só conhece o anterior e o seguinte. Serviços em domínios .onion só são alcançados de dentro da rede e não passam pelo DNS comum. O anonimato é reforçado, mas não absoluto, pois falhas do usuário, correlação de tráfego e vulnerabilidades permitem identificação.",
      "macete": "Tor: cada nó só vê o anterior e o próximo.",
      "erroComum": "Achar que navegador comum acessa a dark web.",
      "comoBancaPensa": "O item cerca a resposta de absolutos sobre acesso e indexação."
    }
  },
  {
    "id": "PCPE-56548",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Internet",
    "subassunto": "Deep Web e conteúdo autenticado",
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
    "enunciado": "Ao realizar uma pesquisa em um mecanismo de busca, um usuário percebe que páginas como a caixa de entrada do seu correio eletrônico e o extrato do seu banco não aparecem entre os resultados, embora estejam disponíveis na Internet. Essas páginas exigem autenticação e não são indexadas pelos buscadores.\n\nAssinale a alternativa que apresenta o nome dado a essa camada de conteúdo da Internet.",
    "alternativas": [
      "Deep Web.",
      "Surface Web.",
      "Intranet.",
      "Extranet.",
      "Dark Web."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "não são indexadas pelos buscadores",
    "cognitivo": {
      "motivo": "O item usa exemplos do dia a dia para testar a diferença entre camadas.",
      "palavraCritica": "não são indexadas pelos buscadores"
    },
    "comentario": {
      "resolucao": "A. Páginas que exigem autenticação, como correio eletrônico e extrato bancário, não são indexadas e pertencem à Deep Web. Surface Web é o conteúdo indexado, e Dark Web exige software específico; intranet e extranet são redes restritas, não camadas da web.\n\nAlternativa por alternativa:\nA) Certa: Correta: conteúdo não indexado por exigir login é Deep Web.\nB) Errada: Surface Web é justamente a parte indexada pelos buscadores.\nC) Errada: Intranet é rede privada de uma organização, não uma camada da web.\nD) Errada: Extranet é a intranet estendida a parceiros.\nE) Errada: Dark Web é a parte que exige ferramenta específica, como o Tor.",
      "fundamento": "Camadas da web\n\nA Surface Web é a parte indexada pelos buscadores. A Deep Web reúne o que os robôs não indexam, como páginas atrás de login, resultados de formulários e intranets, na maioria lícitos. A Dark Web é a fração da rede que exige software específico, como o Tor, para ser acessada. Acessar essas camadas não é crime em si: o ilícito está na conduta praticada.",
      "macete": "Login e não indexado: Deep Web.",
      "erroComum": "Confundir Deep Web com Dark Web.",
      "comoBancaPensa": "O item usa exemplos do dia a dia para testar a diferença entre camadas."
    }
  },
  {
    "id": "PCPE-59823",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Internet",
    "subassunto": "Resolução de nomes",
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
    "enunciado": "A respeito dos conceitos de Internet, dos nomes de domínio e dos serviços que viabilizam o acesso a sítios eletrônicos, assinale a alternativa correta.",
    "alternativas": [
      "O DNS é o serviço que converte nomes de domínio em endereços IP, operando de forma hierárquica e distribuída, com servidores raiz, servidores de domínios de topo e servidores autoritativos.",
      "Uma URL e um endereço IP são expressões equivalentes, pois ambos identificam de modo idêntico o recurso e o protocolo utilizados no acesso.",
      "O protocolo HTTPS dispensa a consulta ao serviço de nomes, uma vez que a criptografia empregada já localiza o servidor de destino na rede.",
      "As conexões por fibra óptica transmitem dados por meio de pulsos elétricos em condutores de cobre, o que explica sua maior suscetibilidade a interferências eletromagnéticas.",
      "O registro de domínios terminados em .br é realizado diretamente pelos provedores de acesso, sem intermediação de entidade responsável pela administração desses nomes no país."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "conceitos de Internet, dos nomes de domínio",
    "cognitivo": {
      "motivo": "O item mistura um acerto técnico com quatro trocas de conceito.",
      "palavraCritica": "conceitos de Internet, dos nomes de domínio"
    },
    "comentario": {
      "resolucao": "A. O DNS converte nomes de domínio em endereços IP de forma hierárquica e distribuída, com servidores raiz, de domínios de topo e autoritativos. As demais opções igualam URL a IP, fazem o HTTPS dispensar o DNS, confundem fibra com cobre e negam a administração dos domínios .br.\n\nAlternativa por alternativa:\nA) Certa: Correta: descrição precisa do funcionamento do DNS.\nB) Errada: A URL identifica recurso e protocolo; o IP identifica a interface na rede.\nC) Errada: O HTTPS não dispensa o DNS para localizar o servidor.\nD) Errada: A fibra óptica usa pulsos de luz e é imune a interferência eletromagnética.\nE) Errada: Domínios .br são administrados pelo Registro.br, do NIC.br.",
      "fundamento": "DNS e infraestrutura da internet\n\nO endereço que se digita é uma URL, composta por protocolo, nome do servidor e caminho. O DNS é um sistema hierárquico e distribuído, com servidores raiz, de domínios de topo e autoritativos, que traduz o nome em endereço IP antes da conexão. O HTTPS criptografa a comunicação por TLS e autentica o servidor por certificado, mas não substitui a resolução de nomes. No Brasil, o registro de domínios .br é administrado pelo Registro.br, do NIC.br.",
      "macete": "DNS: nome vira IP.",
      "erroComum": "Tratar URL e IP como sinônimos.",
      "comoBancaPensa": "O item mistura um acerto técnico com quatro trocas de conceito."
    }
  },
  {
    "id": "PCPE-61250",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Internet",
    "subassunto": "Partes de uma URL",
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
    "enunciado": "A respeito de URL, links e impressão de páginas, assinale a opção correta.",
    "alternativas": [
      "O protocolo indicado no início da URL define o idioma em que a página será apresentada pelo navegador ao usuário que a solicitou.",
      "Os links internos de uma página remetem sempre a outro domínio, ao passo que os links externos apontam para a própria página exibida.",
      "Na URL https://www.gov.br/pf/pt-br, o trecho https indica o protocolo; www.gov.br, o nome do servidor; e /pf/pt-br, o caminho do recurso.",
      "A impressão de uma página da Internet reproduz necessariamente o resultado exibido na tela, sem possibilidade de ajuste pelo usuário.",
      "O endereço IP e a URL são expressões equivalentes, razão pela qual o navegador dispensa a consulta ao serviço de nomes de domínio."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "A respeito de URL, links e impressão de páginas",
    "cognitivo": {
      "motivo": "O item troca conceitos simples em frases bem redigidas.",
      "palavraCritica": "A respeito de URL, links e impressão de páginas"
    },
    "comentario": {
      "resolucao": "C. Em https://www.gov.br/pf/pt-br, https é o protocolo, www.gov.br o nome do servidor e /pf/pt-br o caminho do recurso. O idioma, o tipo de link e a impressão não funcionam como as demais alternativas descrevem.\n\nAlternativa por alternativa:\nA) Errada: O protocolo define a forma de comunicação, não o idioma.\nB) Errada: Link interno aponta para o mesmo site ou página; externo, para outro domínio.\nC) Certa: Correta: protocolo, servidor e caminho identificados corretamente.\nD) Errada: A impressão permite ajustar escala, páginas e cabeçalhos antes de imprimir.\nE) Errada: A URL é traduzida via DNS; não equivale ao endereço IP.",
      "fundamento": "Estrutura de uma URL\n\nO endereço que se digita é uma URL, composta por protocolo, nome do servidor e caminho. O DNS é um sistema hierárquico e distribuído, com servidores raiz, de domínios de topo e autoritativos, que traduz o nome em endereço IP antes da conexão. O HTTPS criptografa a comunicação por TLS e autentica o servidor por certificado, mas não substitui a resolução de nomes. No Brasil, o registro de domínios .br é administrado pelo Registro.br, do NIC.br.",
      "macete": "Protocolo, servidor, caminho.",
      "erroComum": "Confundir link interno com externo.",
      "comoBancaPensa": "O item troca conceitos simples em frases bem redigidas."
    }
  },
  {
    "id": "PCPE-61414",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Internet",
    "subassunto": "Atalho da navegação privativa",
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
    "enunciado": "Considerando os navegadores de internet Google Chrome, Mozilla Firefox e Microsoft Edge, em suas versões atuais para o sistema operacional Windows, em português, assinale a alternativa que apresenta corretamente a função associada ao atalho de teclado indicado.",
    "alternativas": [
      "Ctrl + Shift + N, no Google Chrome e no Microsoft Edge, abre uma janela de navegação anônima ou InPrivate, na qual o histórico de navegação não é gravado no dispositivo, sem que isso torne o usuário anônimo perante o provedor de acesso e os sites visitados.",
      "Ctrl + T reabre a última guia fechada, restaurando o endereço anteriormente acessado.",
      "F5 adiciona a página em exibição à lista de favoritos do navegador.",
      "Ctrl + J exibe a barra de pesquisa na página, permitindo localizar palavras no documento carregado.",
      "Ctrl + H remove permanentemente todo o histórico de navegação, sem exibir qualquer caixa de diálogo de confirmação."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "função associada ao atalho de teclado indicado",
    "cognitivo": {
      "motivo": "O item ancora uma ressalva correta na alternativa certa.",
      "palavraCritica": "função associada ao atalho de teclado indicado"
    },
    "comentario": {
      "resolucao": "A. Ctrl+Shift+N abre janela anônima no Chrome e InPrivate no Edge: o histórico não é salvo no dispositivo, mas o provedor e os sites continuam identificando a conexão. As outras opções trocam a função dos atalhos.\n\nAlternativa por alternativa:\nA) Certa: Correta: janela privativa, sem anonimato perante a rede.\nB) Errada: Ctrl+T abre uma nova guia; reabrir a fechada é Ctrl+Shift+T.\nC) Errada: F5 recarrega a página; favoritos usam Ctrl+D.\nD) Errada: Ctrl+J abre os downloads; localizar na página é Ctrl+F.\nE) Errada: Ctrl+H apenas mostra o histórico, sem apagá-lo.",
      "fundamento": "Atalhos dos navegadores\n\nAtalhos comuns a Chrome, Edge e Firefox no Windows: Ctrl+T abre guia; Ctrl+Shift+T reabre a guia fechada; Ctrl+W fecha; Ctrl+J abre downloads; Ctrl+H, o histórico; Ctrl+D adiciona aos favoritos; Ctrl+F localiza na página; F5 recarrega. A janela anônima, Ctrl+Shift+N no Chrome e no Edge e Ctrl+Shift+P no Firefox, não grava histórico e cookies ao fechar, mas não oculta a atividade do provedor nem dos sites.",
      "macete": "Anônima não grava, mas não esconde.",
      "erroComum": "Trocar Ctrl+T com Ctrl+Shift+T.",
      "comoBancaPensa": "O item ancora uma ressalva correta na alternativa certa."
    }
  },
  {
    "id": "PCPE-61418",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Internet",
    "subassunto": "Conteúdo não indexado",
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
    "enunciado": "A respeito dos conceitos de Surface Web, Deep Web e Dark Web, assinale a alternativa correta.",
    "alternativas": [
      "A Deep Web corresponde ao conjunto de conteúdos que não são indexados pelos mecanismos de busca convencionais, nele se incluindo páginas protegidas por autenticação, como caixas de correio eletrônico, sistemas de internet banking e intranets corporativas.",
      "As expressões Deep Web e Dark Web são sinônimas, pois ambas designam exclusivamente os ambientes da internet utilizados para a prática de crimes cibernéticos.",
      "A Surface Web é composta pelas páginas que exigem autenticação prévia do usuário, ao passo que a Deep Web reúne os sítios livremente indexados por mecanismos de busca como Google e Bing.",
      "O acesso à Dark Web é realizado por navegadores convencionais, como o Google Chrome, bastando digitar na barra de endereços o domínio desejado, sem necessidade de qualquer software específico.",
      "A utilização da rede Tor assegura anonimato absoluto ao usuário, sendo tecnicamente impossível qualquer forma de identificação ou de rastreamento de quem a emprega."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "conceitos de Surface Web, Deep Web e Dark Web",
    "cognitivo": {
      "motivo": "O item inverte definições e usa palavras como absoluto e exclusivamente.",
      "palavraCritica": "conceitos de Surface Web, Deep Web e Dark Web"
    },
    "comentario": {
      "resolucao": "A. A Deep Web é o conjunto de conteúdos não indexados pelos buscadores convencionais, incluindo caixas de correio, internet banking e intranets. Não é sinônimo de Dark Web nem de crime.\n\nAlternativa por alternativa:\nA) Certa: Correta: definição de Deep Web com exemplos lícitos.\nB) Errada: Deep Web e Dark Web não são sinônimas nem sempre criminosas.\nC) Errada: As definições de Surface Web e Deep Web estão invertidas.\nD) Errada: A Dark Web exige software específico, como o Tor.\nE) Errada: O Tor não garante anonimato absoluto.",
      "fundamento": "Camadas e anonimato\n\nA Surface Web é a parte indexada pelos buscadores. A Deep Web reúne o que os robôs não indexam, como páginas atrás de login, resultados de formulários e intranets, na maioria lícitos. A Dark Web é a fração da rede que exige software específico, como o Tor, para ser acessada. Acessar essas camadas não é crime em si: o ilícito está na conduta praticada. A rede Tor protege a origem da conexão com criptografia em camadas: o cliente escolhe um circuito de três retransmissores, o de entrada, o intermediário e o de saída, e cada um só conhece o anterior e o seguinte. Serviços em domínios .onion só são alcançados de dentro da rede e não passam pelo DNS comum. O anonimato é reforçado, mas não absoluto, pois falhas do usuário, correlação de tráfego e vulnerabilidades permitem identificação.",
      "macete": "Deep é o não indexado; Dark precisa de software.",
      "erroComum": "Aceitar anonimato absoluto como característica do Tor.",
      "comoBancaPensa": "O item inverte definições e usa palavras como absoluto e exclusivamente."
    }
  },
  {
    "id": "PCPE-61767",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Internet",
    "subassunto": "DNS e registros de navegação",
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
    "enunciado": "Durante a análise preliminar de um equipamento, o servidor precisa compreender de que maneira o navegador localiza os endereços acessados e quais registros permanecem gravados no computador após a navegação.\n\nA respeito de serviços da internet e de registros de navegação, assinale a afirmativa correta.",
    "alternativas": [
      "Os cookies são arquivos executáveis gravados pelo navegador e capazes de instalar programas no equipamento sem a interferência do usuário.",
      "O DNS converte nomes de domínio em endereços IP por meio de uma estrutura hierárquica e distribuída de servidores, o que dispensa a memorização de sequências numéricas pelos usuários.",
      "O cache do navegador armazena as credenciais de acesso aos sítios visitados, sendo o local em que as senhas ficam gravadas de forma criptografada.",
      "A navegação privativa impede que o provedor de acesso e os sítios visitados identifiquem a origem das requisições, garantindo o anonimato completo do usuário.",
      "O uso do protocolo HTTPS torna desnecessária a consulta ao DNS, uma vez que o certificado digital do sítio já contém o endereço IP do servidor de destino."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "registros permanecem gravados no computador",
    "cognitivo": {
      "motivo": "O item mistura funções de registros do navegador.",
      "palavraCritica": "registros permanecem gravados no computador"
    },
    "comentario": {
      "resolucao": "B. O DNS traduz nomes em endereços IP por uma hierarquia distribuída, poupando a memorização de números. Cookies são arquivos de dados, o cache guarda cópias de recursos, a navegação privativa não garante anonimato e o HTTPS não substitui o DNS.\n\nAlternativa por alternativa:\nA) Errada: Cookies são dados textuais, não programas executáveis.\nB) Certa: Correta: conversão de nomes em IP por estrutura hierárquica.\nC) Errada: O cache guarda arquivos de páginas; senhas ficam no gerenciador de senhas.\nD) Errada: A navegação privativa não oculta a origem perante provedor e sites.\nE) Errada: O certificado autentica o servidor, mas não fornece o IP.",
      "fundamento": "Cookies, cache e DNS\n\nO endereço que se digita é uma URL, composta por protocolo, nome do servidor e caminho. O DNS é um sistema hierárquico e distribuído, com servidores raiz, de domínios de topo e autoritativos, que traduz o nome em endereço IP antes da conexão. O HTTPS criptografa a comunicação por TLS e autentica o servidor por certificado, mas não substitui a resolução de nomes. No Brasil, o registro de domínios .br é administrado pelo Registro.br, do NIC.br.",
      "macete": "Cookie é dado, cache é cópia, DNS é tradução.",
      "erroComum": "Imaginar que cache armazena senhas.",
      "comoBancaPensa": "O item mistura funções de registros do navegador."
    }
  },
  {
    "id": "PCPE-62250",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Internet",
    "subassunto": "Campos de destinatário no e-mail",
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
    "enunciado": "Com relação ao uso de correio eletrônico, assinale a opção correta.",
    "alternativas": [
      "No endereço de correio eletrônico agente@policia.pe.gov.br, o trecho que antecede o símbolo @ identifica o domínio do provedor responsável por hospedar a caixa postal.",
      "Os destinatários incluídos no campo Cc (com cópia) não conseguem visualizar os endereços inseridos no campo Para, o que garante a privacidade da lista de envio.",
      "Os destinatários incluídos no campo Cco (com cópia oculta) recebem a mensagem, mas seus endereços não são exibidos aos demais destinatários da mensagem.",
      "A opção Encaminhar envia automaticamente a mensagem a todos os destinatários originais, inclusive àqueles que haviam sido incluídos no campo Cco.",
      "Ao utilizar a opção Responder a todos, os arquivos anexados à mensagem original são reenviados automaticamente a todos os destinatários da resposta."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "uso de correio eletrônico",
    "cognitivo": {
      "motivo": "O item inverte o comportamento de cada botão do cliente de e-mail.",
      "palavraCritica": "uso de correio eletrônico"
    },
    "comentario": {
      "resolucao": "C. Quem está em cópia oculta recebe a mensagem sem ter o endereço exibido aos demais destinatários. No endereço, o que antecede a arroba é o usuário; Cc vê o campo Para; encaminhar não reenvia aos originais; e anexos não seguem na resposta.\n\nAlternativa por alternativa:\nA) Errada: O trecho antes da arroba identifica o usuário; o domínio vem depois.\nB) Errada: Destinatários em cópia veem os endereços do campo Para.\nC) Certa: Correta: cópia oculta não expõe os endereços.\nD) Errada: Encaminhar envia apenas aos destinatários que o usuário indicar.\nE) Errada: Responder a todos, em regra, não reenvia os anexos.",
      "fundamento": "Para, Cc e Cco\n\nOs campos Para e Cc são visíveis a todos os destinatários; o Cco oculta os endereços de quem nele está. Responder envia só ao remetente; responder a todos inclui os destinatários visíveis; encaminhar permite escolher novos destinatários e, em geral, leva os anexos. No endereço eletrônico, o nome do usuário fica antes da arroba e o domínio depois dela, podendo indicar a instituição e o país.",
      "macete": "Cco: recebe sem aparecer.",
      "erroComum": "Achar que responder a todos reenvia anexos.",
      "comoBancaPensa": "O item inverte o comportamento de cada botão do cliente de e-mail."
    }
  },
  {
    "id": "PCPE-62252",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Internet",
    "subassunto": "Intranet e nuvem",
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
    "enunciado": "Uma unidade da Polícia Militar mantém um portal interno, acessível apenas por servidores autenticados, no qual são publicadas escalas de serviço e normas internas. A instituição também avalia contratar serviços de computação em nuvem para armazenar documentos. Considerando os conceitos de internet, intranet e computação em nuvem, assinale a alternativa correta.",
    "alternativas": [
      "A intranet utiliza as mesmas tecnologias e protocolos da internet, como TCP/IP e HTTP, porém seu acesso é restrito aos usuários autorizados da organização.",
      "A intranet, por ser uma rede privada, não pode ser acessada por navegadores web, exigindo programas específicos instalados no servidor da instituição.",
      "No modelo SaaS, a instituição contratante é responsável por instalar, atualizar e manter o sistema operacional dos servidores que executam o aplicativo.",
      "A extranet é uma rede totalmente isolada da internet, utilizada exclusivamente pelos funcionários internos, sem permitir o acesso de parceiros externos.",
      "No modelo IaaS, o provedor entrega um aplicativo pronto para uso, como um editor de textos on-line, sem que o cliente tenha acesso à infraestrutura virtual."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "mantém um portal interno, acessível apenas por servidores autenticados",
    "cognitivo": {
      "motivo": "O item pede uma definição básica e troca modelos de nuvem nas outras.",
      "palavraCritica": "mantém um portal interno, acessível apenas por servidores autenticados"
    },
    "comentario": {
      "resolucao": "A. A intranet usa as mesmas tecnologias e protocolos da internet, como TCP/IP e HTTP, com acesso restrito aos autorizados. As opções sobre nuvem e extranet trocam as responsabilidades e o alcance.\n\nAlternativa por alternativa:\nA) Certa: Correta: mesmas tecnologias, acesso restrito.\nB) Errada: A intranet é acessada normalmente por navegadores web.\nC) Errada: No SaaS o provedor cuida do sistema operacional e da manutenção.\nD) Errada: A extranet permite justamente o acesso de parceiros externos.\nE) Errada: No IaaS o provedor entrega infraestrutura; aplicativo pronto é SaaS.",
      "fundamento": "Redes privadas e modelos de nuvem\n\nInternet é a rede mundial pública baseada na pilha TCP/IP. A intranet é uma rede privada que usa as mesmas tecnologias, acessível por navegador, mas restrita aos autorizados. A extranet é a extensão controlada da intranet a parceiros externos. O acesso remoto costuma ser protegido por VPN, que cria um túnel criptografado sobre a internet. Na nuvem, SaaS entrega o aplicativo pronto, PaaS a plataforma e IaaS a infraestrutura virtual.",
      "macete": "Intranet é internet privada.",
      "erroComum": "Confundir SaaS com IaaS.",
      "comoBancaPensa": "O item pede uma definição básica e troca modelos de nuvem nas outras."
    }
  },
  {
    "id": "PCPE-64691",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Internet",
    "subassunto": "Extranet para terceirizadas",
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
    "enunciado": "Uma corporação militar mantém um portal interno, acessível apenas por seus servidores, no qual são publicados escalas de serviço, normativos e formulários. Parte desse portal é disponibilizada, mediante login e senha, às empresas terceirizadas responsáveis pela manutenção das viaturas. Considerando os conceitos de internet, intranet e extranet, assinale a alternativa correta.",
    "alternativas": [
      "A intranet utiliza protocolos próprios e incompatíveis com os da internet, motivo pelo qual o seu conteúdo não pode ser acessado por meio de navegadores comuns, como o Microsoft Edge ou o Google Chrome.",
      "A parte do portal disponibilizada às empresas terceirizadas caracteriza uma internet pública, pois qualquer acesso feito por usuários externos à instituição transforma a rede privada em uma rede aberta.",
      "A intranet é uma rede privada que utiliza as mesmas tecnologias e protocolos da internet, como o TCP/IP e o HTTP, e a extensão controlada de parte de seus recursos a parceiros externos autorizados caracteriza uma extranet.",
      "Por ser uma rede privada, a intranet deve obrigatoriamente funcionar sem qualquer conexão física com a internet, sendo vedado o acesso remoto de servidores por meio de VPN.",
      "Extranet é o nome dado à intranet quando ela passa a ser acessada exclusivamente por meio de redes sem fio (Wi-Fi), dentro das instalações da própria instituição."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "empresas terceirizadas responsáveis pela manutenção das viaturas",
    "cognitivo": {
      "motivo": "O item apresenta o cenário e troca o nome da rede nas alternativas.",
      "palavraCritica": "empresas terceirizadas responsáveis pela manutenção das viaturas"
    },
    "comentario": {
      "resolucao": "C. A intranet é rede privada com as tecnologias da internet, e a abertura controlada de parte dela a parceiros externos autorizados é uma extranet. Acesso externo controlado não transforma a rede em pública.\n\nAlternativa por alternativa:\nA) Errada: A intranet usa protocolos da internet e é acessada por navegadores comuns.\nB) Errada: Parte aberta com login continua restrita; é extranet, não internet pública.\nC) Certa: Correta: definição de intranet e de extranet.\nD) Errada: A intranet pode ter ligação com a internet e acesso remoto por VPN.\nE) Errada: Extranet se define pelo acesso externo autorizado, não por Wi-Fi.",
      "fundamento": "Intranet e extranet\n\nInternet é a rede mundial pública baseada na pilha TCP/IP. A intranet é uma rede privada que usa as mesmas tecnologias, acessível por navegador, mas restrita aos autorizados. A extranet é a extensão controlada da intranet a parceiros externos. O acesso remoto costuma ser protegido por VPN, que cria um túnel criptografado sobre a internet. Na nuvem, SaaS entrega o aplicativo pronto, PaaS a plataforma e IaaS a infraestrutura virtual.",
      "macete": "Parceiro com senha: extranet.",
      "erroComum": "Considerar pública a rede que recebe usuários de fora.",
      "comoBancaPensa": "O item apresenta o cenário e troca o nome da rede nas alternativas."
    }
  },
  {
    "id": "PCPE-68160",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Internet",
    "subassunto": "Componentes do endereço",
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
    "enunciado": "Considere a URL https://www.exemplo.gov.br/servicos/index.html. Sobre os componentes dessa URL, assinale a alternativa correta:",
    "alternativas": [
      "O trecho \"https\" indica o protocolo utilizado, que provê comunicação criptografada entre o navegador e o servidor.",
      "O trecho \"www.exemplo.gov.br\" corresponde ao endereço de e-mail do responsável pelo site.",
      "O trecho \"/servicos/index.html\" corresponde ao domínio de primeiro nível do endereço.",
      "O trecho \".br\" identifica o tipo de organização, indicando que se trata de um órgão governamental.",
      "A presença do prefixo \"www\" é obrigatória em toda URL válida na internet."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "Sobre os componentes dessa URL",
    "cognitivo": {
      "motivo": "O item troca partes do endereço entre si.",
      "palavraCritica": "Sobre os componentes dessa URL"
    },
    "comentario": {
      "resolucao": "A. O trecho https indica o protocolo, que provê comunicação criptografada entre navegador e servidor. O nome do servidor não é e-mail, o caminho não é domínio de topo, o .br indica o país e o www é opcional.\n\nAlternativa por alternativa:\nA) Certa: Correta: https é o protocolo com criptografia.\nB) Errada: Www.exemplo.gov.br é o nome do servidor, não um e-mail.\nC) Errada: /servicos/index.html é o caminho do recurso.\nD) Errada: .br indica o país; o tipo governamental é o gov.\nE) Errada: O prefixo www não é obrigatório em um endereço válido.",
      "fundamento": "Domínios e protocolo\n\nO endereço que se digita é uma URL, composta por protocolo, nome do servidor e caminho. O DNS é um sistema hierárquico e distribuído, com servidores raiz, de domínios de topo e autoritativos, que traduz o nome em endereço IP antes da conexão. O HTTPS criptografa a comunicação por TLS e autentica o servidor por certificado, mas não substitui a resolução de nomes. No Brasil, o registro de domínios .br é administrado pelo Registro.br, do NIC.br.",
      "macete": ".br é país; .gov é tipo.",
      "erroComum": "Atribuir ao .br a natureza governamental.",
      "comoBancaPensa": "O item troca partes do endereço entre si."
    }
  },
  {
    "id": "PCPE-55549",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Internet",
    "subassunto": "Protocolo na URL e busca",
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
    "enunciado": "A respeito de navegação na Internet, endereços (URL), links e mecanismos de busca, assinale a alternativa correta.",
    "alternativas": [
      "Em uma URL como https://www.policia.gov.br/servicos, o elemento https identifica o protocolo de comunicação utilizado no acesso ao recurso.",
      "O uso de aspas duplas em uma expressão de busca amplia os resultados, retornando páginas que contenham qualquer uma das palavras isoladamente.",
      "Os cookies são programas maliciosos (vírus) que se instalam no navegador para danificar o sistema operacional.",
      "A navegação anônima (privada) torna o usuário completamente invisível, inclusive para o provedor de acesso e para os sítios visitados.",
      "URL e endereço IP são exatamente a mesma coisa, apenas escritos de formas diferentes pelo navegador."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "navegação na Internet, endereços (URL), links e mecanismos de busca",
    "cognitivo": {
      "motivo": "O item testa mitos comuns sobre navegação.",
      "palavraCritica": "navegação na Internet, endereços (URL), links e mecanismos de busca"
    },
    "comentario": {
      "resolucao": "A. Em https://www.policia.gov.br/servicos, https é o protocolo de comunicação usado no acesso. Aspas restringem a busca, cookies não são vírus, a navegação privada não torna invisível e URL não é o mesmo que IP.\n\nAlternativa por alternativa:\nA) Certa: Correta: https é o protocolo de acesso ao recurso.\nB) Errada: Aspas buscam a expressão exata, restringindo os resultados.\nC) Errada: Cookies são arquivos de dados, e não programas maliciosos.\nD) Errada: O provedor e os sites continuam podendo identificar o acesso.\nE) Errada: A URL é o endereço textual de um recurso; o IP, o endereço de rede.",
      "fundamento": "Busca, cookies e URL\n\nAtalhos comuns a Chrome, Edge e Firefox no Windows: Ctrl+T abre guia; Ctrl+Shift+T reabre a guia fechada; Ctrl+W fecha; Ctrl+J abre downloads; Ctrl+H, o histórico; Ctrl+D adiciona aos favoritos; Ctrl+F localiza na página; F5 recarrega. A janela anônima, Ctrl+Shift+N no Chrome e no Edge e Ctrl+Shift+P no Firefox, não grava histórico e cookies ao fechar, mas não oculta a atividade do provedor nem dos sites. Em buscadores, aspas exigem a frase exata, o sinal de menos exclui um termo e o operador site: limita a pesquisa a um domínio.",
      "macete": "Aspas estreitam a busca.",
      "erroComum": "Tratar cookie como vírus.",
      "comoBancaPensa": "O item testa mitos comuns sobre navegação."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE321);
