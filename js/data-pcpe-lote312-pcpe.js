/* QuestLab v2 · PC-PE · Lote 312 · Informática
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE312 = [
  {
    "id": "PCPE-56437",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Planilhas eletrônicas",
    "subassunto": "Soma condicional por setor",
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
    "enunciado": "Em uma planilha do Microsoft Excel 365, em português, um servidor registrou, na coluna A, o setor responsável por cada despesa e, na coluna B, o valor correspondente. Ele precisa obter o total gasto apenas pelo setor de Logística, sem alterar a organização dos dados já lançados.\n\nAssinale a alternativa que apresenta a função adequada a essa finalidade.",
    "alternativas": [
      "SOMA.",
      "CONT.SE.",
      "MÉDIASE.",
      "SOMASE.",
      "SE."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "o total gasto apenas pelo setor de Logística",
    "cognitivo": {
      "motivo": "O item oferece toda a família condicional para testar a operação certa.",
      "palavraCritica": "o total gasto apenas pelo setor de Logística"
    },
    "comentario": {
      "resolucao": "D. SOMASE soma os valores de um intervalo que atendem a um critério: =SOMASE(A:A;\"Logística\";B:B) totaliza só as despesas do setor, sem reorganizar os dados.\n\nAlternativa por alternativa:\nA) Errada: SOMA totaliza tudo, sem distinguir setores.\nB) Errada: CONT.SE apenas conta as linhas do setor, não soma valores.\nC) Errada: MÉDIASE daria a média por setor, não o total.\nD) Certa: Correta: soma apenas os valores que atendem ao critério do setor.\nE) Errada: SE testa uma condição e devolve um valor, sem somar o intervalo.",
      "fundamento": "SOMASE e funções condicionais\n\nSOMASE(intervalo_critério; critério; intervalo_soma) soma apenas as células correspondentes ao critério. CONT.SE conta e MÉDIASE calcula a média com a mesma lógica; para vários critérios usa-se SOMASES, cuja sintaxe começa pelo intervalo de soma. Nenhuma delas exige ordenar ou filtrar a planilha, o que preserva os dados lançados. Para resolver a questão, identifique o verbo do enunciado: obter o total pede soma, e a restrição a um setor pede a variante condicional.",
      "macete": "Total de um grupo: SOMASE.",
      "erroComum": "Confundir contar registros com somar valores.",
      "comoBancaPensa": "O item oferece toda a família condicional para testar a operação certa."
    }
  },
  {
    "id": "PCPE-54035",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Planilhas eletrônicas",
    "subassunto": "Formatação condicional e filtros",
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
    "enunciado": "No Microsoft Excel para Microsoft 365, em sua configuração padrão e versão em português, sobre Formatação Condicional e os recursos de classificação e filtro, assinale a alternativa correta.",
    "alternativas": [
      "A Formatação Condicional permite aplicar formatos visuais às células automaticamente, com base em regras definidas pelo usuário sobre o valor ou conteúdo da célula.",
      "O Filtro, disponível na guia Dados, remove permanentemente da planilha as linhas que não atendem aos critérios definidos pelo usuário.",
      "A classificação de dados no Excel pode ser realizada apenas em ordem alfabética crescente, não havendo suporte a critérios numéricos ou personalizados.",
      "Barras de Dados e Escalas de Cor, recursos da Formatação Condicional, alteram o valor numérico armazenado na célula, e não apenas sua aparência visual.",
      "O Filtro Avançado, do Excel, permite aplicar critérios de filtragem apenas sobre uma única coluna por vez, não sendo possível combinar múltiplos critérios simultaneamente."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "sobre Formatação Condicional e os recursos de classificação e filtro",
    "cognitivo": {
      "motivo": "O item cria limitações inexistentes nas opções falsas.",
      "palavraCritica": "sobre Formatação Condicional e os recursos de classificação e filtro"
    },
    "comentario": {
      "resolucao": "A. A Formatação Condicional aplica formatos automaticamente conforme regras sobre o valor ou o conteúdo; muda a aparência sem alterar os dados.\n\nAlternativa por alternativa:\nA) Certa: Correta: formatos automáticos por regra do usuário.\nB) Errada: O filtro apenas oculta linhas, sem excluí-las.\nC) Errada: A classificação aceita números, datas, texto e listas personalizadas.\nD) Errada: Barras e escalas só mudam a aparência, não o valor.\nE) Errada: O filtro avançado permite múltiplos critérios e colunas.",
      "fundamento": "Formatação condicional, classificação e filtro\n\nNa guia Página Inicial, a formatação condicional oferece regras de realce, barras de dados, escalas de cor e ícones. Na guia Dados, o filtro oculta temporariamente as linhas fora do critério e a classificação reordena por um ou mais níveis, incluindo ordem crescente, decrescente e listas personalizadas. O filtro avançado usa um intervalo de critérios, o que permite combinar condições E e OU em várias colunas e ainda copiar o resultado para outro local. Ao resolver, separe o que muda a exibição (formatação e filtro) do que muda a ordem das linhas (classificação); nenhum desses recursos apaga dados ou altera o valor guardado na célula.",
      "macete": "Condicional pinta, filtro esconde, nada apaga.",
      "erroComum": "Acreditar que filtrar elimina os dados.",
      "comoBancaPensa": "O item cria limitações inexistentes nas opções falsas."
    }
  },
  {
    "id": "PCPE-62890",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Software de apresentação",
    "subassunto": "Slide Mestre no PowerPoint",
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
    "enunciado": "Um agente precisa padronizar uma apresentação do Microsoft PowerPoint do Microsoft 365 com 40 slides, de modo que o brasão da instituição apareça na mesma posição em todos os slides e que a fonte de todos os títulos seja alterada de uma só vez.\n\nAcerca dos recursos do PowerPoint, assinale a opção correta.",
    "alternativas": [
      "Ao inserir o brasão e alterar a fonte do título no Slide Mestre, acessado pela guia Exibir, as alterações são aplicadas aos layouts vinculados a esse mestre e, consequentemente, aos slides que utilizam esses layouts.",
      "O modo de exibição Classificação de Slides é o mais indicado para editar o texto dos espaços reservados de cada slide, pois exibe os slides individualmente e em tamanho ampliado.",
      "Os efeitos disponíveis na guia Transições definem a forma como os objetos de um slide, como textos e imagens, entram, se movem ou saem durante a apresentação.",
      "A tecla F5 inicia a apresentação a partir do slide selecionado, enquanto a combinação SHIFT + F5 inicia a apresentação sempre a partir do primeiro slide.",
      "O modo de exibição Anotações apresenta os slides em tela inteira para o público e oculta as anotações do orador, que ficam disponíveis apenas no modo de exibição Normal."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "Acerca dos recursos do PowerPoint",
    "cognitivo": {
      "motivo": "O item inverte atalhos e nomes de efeitos entre as opções.",
      "palavraCritica": "Acerca dos recursos do PowerPoint"
    },
    "comentario": {
      "resolucao": "A. Inserir o brasão e alterar a fonte no Slide Mestre (guia Exibir) propaga as mudanças aos layouts e aos slides que os usam.\n\nAlternativa por alternativa:\nA) Certa: Correta: o mestre controla layouts e slides.\nB) Errada: A Classificação de Slides mostra miniaturas, próprias para reordenar, não para editar texto.\nC) Errada: Transições atuam na troca entre slides; entrada e saída de objetos são animações.\nD) Errada: F5 inicia do começo; SHIFT+F5, do slide atual.\nE) Errada: A visualização de Anotações mostra o slide com o campo de anotações; a apresentação em tela cheia é o modo Apresentação.",
      "fundamento": "Slide Mestre e modos de exibição\n\nO Slide Mestre define o tema, fontes, posições e elementos comuns, como logotipos, para todos os layouts ligados a ele. Alterar o mestre evita repetir o trabalho slide a slide. Transições são efeitos entre slides; animações, sobre objetos. A Classificação de Slides serve para reorganizar, excluir ou duplicar, e o modo Apresentador exibe ao orador as anotações em outra tela enquanto o público vê apenas o slide. Um cuidado prático: slides com formatação aplicada manualmente podem não herdar a mudança do mestre, pois a formatação local prevalece; nesse caso, redefinir o slide pela guia Página Inicial reaplica o layout.",
      "macete": "Mudança geral: Slide Mestre.",
      "erroComum": "Confundir transição com animação.",
      "comoBancaPensa": "O item inverte atalhos e nomes de efeitos entre as opções."
    }
  },
  {
    "id": "PCPE-54195",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Redes de computadores",
    "subassunto": "Função do DNS",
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
    "enunciado": "O sistema de nomes de domínio (DNS) é um dos componentes fundamentais para o funcionamento da internet, permitindo a tradução entre nomes de domínio e endereços IP.\n\nAssinale a opção que descreve corretamente a função do protocolo DNS (Domain Name System).",
    "alternativas": [
      "Criptografar o tráfego de dados entre o navegador e o servidor web, garantindo a confidencialidade da comunicação.",
      "Traduzir nomes de domínio (como www.exemplo.com.br) em endereços IP correspondentes, permitindo a localização de servidores na rede.",
      "Atribuir dinamicamente endereços IP aos dispositivos conectados a uma rede local.",
      "Estabelecer um túnel criptografado entre dois pontos de uma rede, permitindo o acesso remoto seguro.",
      "Filtrar pacotes de rede com base em regras predefinidas, bloqueando acessos não autorizados."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "Assinale a opção que descreve corretamente a função do protocolo DNS",
    "cognitivo": {
      "motivo": "O item põe a função de quatro outras tecnologias nas opções.",
      "palavraCritica": "Assinale a opção que descreve corretamente a função do protocolo DNS"
    },
    "comentario": {
      "resolucao": "B. O DNS traduz nomes de domínio em endereços IP, permitindo localizar servidores.\n\nAlternativa por alternativa:\nA) Errada: Criptografar o tráfego é papel do TLS, usado no HTTPS.\nB) Certa: Correta: resolução de nomes em endereços IP.\nC) Errada: Atribuir IP dinamicamente é função do DHCP.\nD) Errada: Criar túnel cifrado é papel de uma VPN.\nE) Errada: Filtrar pacotes por regras é função do firewall.",
      "fundamento": "DNS e serviços de rede\n\nO DNS é um sistema hierárquico e distribuído: o resolvedor consulta servidores raiz, de domínio de topo e autoritativos até obter o registro (A para IPv4, AAAA para IPv6). Opera tipicamente na porta 53. Não se confunde com DHCP, que entrega configurações de rede, nem com mecanismos de segurança como TLS, VPN e firewall, que protegem ou filtram a comunicação. Respostas são guardadas em cache pelo tempo definido em cada registro. Para eliminar, associe cada verbo à sua tecnologia: criptografar é TLS, atribuir endereço é DHCP, tunelar é VPN, filtrar é firewall e traduzir nome é DNS.",
      "macete": "DNS é a agenda: nome vira número.",
      "erroComum": "Trocar DNS por DHCP.",
      "comoBancaPensa": "O item põe a função de quatro outras tecnologias nas opções."
    }
  },
  {
    "id": "PCPE-55550",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Redes de computadores",
    "subassunto": "IPv4 e IPv6",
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
    "enunciado": "A respeito de redes de computadores, de seus tipos e do endereçamento IP, assinale a alternativa correta.",
    "alternativas": [
      "O endereço IPv4 é composto por 128 bits, enquanto o IPv6 utiliza apenas 32 bits.",
      "Uma rede LAN (Local Area Network) caracteriza-se por interligar dispositivos entre diferentes países e continentes.",
      "As redes sem fio Wi-Fi seguem o padrão IEEE 802.3, o mesmo utilizado nas redes Ethernet cabeadas.",
      "O endereço IPv4 é composto por 32 bits, representados por quatro octetos em notação decimal (ex.: 192.168.1.1), ao passo que o IPv6 utiliza 128 bits.",
      "O IPv6 foi criado para reduzir o número de endereços disponíveis em relação ao IPv4, tornando a Internet mais restrita."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "A respeito de redes de computadores, de seus tipos e do endereçamento IP",
    "cognitivo": {
      "motivo": "O item insere três erros numéricos ou de padrão antes da correta.",
      "palavraCritica": "A respeito de redes de computadores, de seus tipos e do endereçamento IP"
    },
    "comentario": {
      "resolucao": "D. IPv4 usa 32 bits, em quatro octetos decimais, e IPv6 usa 128 bits.\n\nAlternativa por alternativa:\nA) Errada: Os tamanhos estão trocados: IPv4 tem 32 e IPv6 128 bits.\nB) Errada: LAN é rede local; a que liga países é a WAN.\nC) Errada: Wi-Fi segue o IEEE 802.11; 802.3 é Ethernet cabeada.\nD) Certa: Correta: 32 bits no IPv4 e 128 no IPv6.\nE) Errada: O IPv6 ampliou o espaço de endereços.",
      "fundamento": "Endereçamento IP e tipos de rede\n\nO IPv4 é escrito como quatro números de 0 a 255 separados por pontos, o que dá cerca de 4,3 bilhões de endereços. O IPv6 usa oito grupos hexadecimais separados por dois-pontos, com espaço muito maior, criado para superar o esgotamento. Quanto à abrangência, LAN cobre local restrito, MAN uma cidade e WAN grandes distâncias; redes Wi-Fi seguem a família IEEE 802.11. Para fixar os tamanhos, repare que o IPv4 de exemplo, 192.168.1.1, tem quatro blocos de 8 bits, total de 32, enquanto um IPv6 tem oito blocos de 16 bits, total de 128. Confira cada par de números trocados nas opções antes de marcar.",
      "macete": "32 e 128; 802.3 cabo, 802.11 sem fio.",
      "erroComum": "Trocar os números de bits.",
      "comoBancaPensa": "O item insere três erros numéricos ou de padrão antes da correta."
    }
  },
  {
    "id": "PCPE-56421",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Redes de computadores",
    "subassunto": "HTTPS e o cadeado",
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
    "enunciado": "Ao acessar o sítio de uma instituição financeira, um usuário observa que o endereço exibido pelo navegador começa por uma sigla que indica o uso de comunicação cifrada, sinalizada também pelo ícone de um cadeado.\n\nAssinale a alternativa que apresenta o protocolo correspondente.",
    "alternativas": [
      "FTP.",
      "SMTP.",
      "DNS.",
      "HTTPS."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "o endereço exibido pelo navegador começa por uma sigla que indica o uso de comunicação cifrada",
    "cognitivo": {
      "motivo": "O item oferece protocolos conhecidos de outras funções.",
      "palavraCritica": "o endereço exibido pelo navegador começa por uma sigla que indica o uso de comunicação cifrada"
    },
    "comentario": {
      "resolucao": "D. O HTTPS é o HTTP sobre TLS, que cifra a comunicação e é sinalizado pelo cadeado.\n\nAlternativa por alternativa:\nA) Errada: FTP transfere arquivos e não cifra por padrão.\nB) Errada: SMTP serve ao envio de mensagens de correio.\nC) Errada: DNS resolve nomes em endereços, sem cifrar a navegação.\nD) Certa: Correta: é o protocolo da web com comunicação cifrada.",
      "fundamento": "HTTPS com TLS\n\nHTTPS usa o TLS para autenticar o servidor por certificado digital e cifrar os dados trocados, por padrão na porta 443. O cadeado indica conexão cifrada e certificado válido, mas não garante que o dono do sítio seja honesto: golpistas também obtêm certificados. Por isso, além do cadeado, confira o nome de domínio completo antes de digitar dados. FTP, SMTP e DNS têm funções distintas e não são o protocolo da página. Na prova, separe as siglas pela tarefa de cada uma: transferir arquivos é FTP, enviar correio é SMTP, resolver nomes é DNS e navegar com segurança é HTTPS. O enunciado menciona cifra e cadeado, o que só combina com a última.",
      "macete": "Cadeado e https: canal cifrado.",
      "erroComum": "Entender cadeado como prova de site confiável.",
      "comoBancaPensa": "O item oferece protocolos conhecidos de outras funções."
    }
  },
  {
    "id": "PCPE-56519",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Redes de computadores",
    "subassunto": "O que o https garante",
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
    "enunciado": "Ao acessar o sítio de seu banco para consultar o saldo da conta, um usuário observa que o endereço exibido na barra do navegador começa com https e que, ao lado dele, é apresentado o ícone de um cadeado.\n\nEsses indicativos significam que a comunicação entre o navegador e o sítio",
    "alternativas": [
      "Dispensa o uso de senha para o acesso à conta do usuário",
      "Garante que o computador do usuário esteja livre de vírus",
      "É criptografada, o que dificulta a leitura dos dados por quem intercepte o tráfego",
      "Ocorre exclusivamente dentro de uma intranet corporativa",
      "Impede que o sítio grave cookies no computador do usuário"
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "Esses indicativos significam que a comunicação entre o navegador e o sítio",
    "cognitivo": {
      "motivo": "O item exagera os benefícios do protocolo em quatro opções.",
      "palavraCritica": "Esses indicativos significam que a comunicação entre o navegador e o sítio"
    },
    "comentario": {
      "resolucao": "C. Significam que o tráfego é cifrado, dificultando a leitura por quem o intercepte.\n\nAlternativa por alternativa:\nA) Errada: O HTTPS não dispensa a senha de acesso.\nB) Errada: Não assegura que o computador esteja sem vírus.\nC) Certa: Correta: protege o conteúdo em trânsito.\nD) Errada: Não implica intranet; é usado na internet aberta.\nE) Errada: Não impede cookies; o site continua podendo gravá-los.",
      "fundamento": "Criptografia em trânsito pelo HTTPS\n\nO HTTPS protege o conteúdo entre o navegador e o servidor por meio do TLS. Essa proteção vale para o caminho, não para as pontas: um computador infectado ainda pode capturar o que é digitado antes da cifragem, e o site continua recebendo os dados. Também não substitui autenticação, nem controla cookies. Resolva perguntando o que a cifra faz: esconder o conteúdo de um interceptador. A pergunta pede o que o indicativo significa, e não tudo o que um site pode fazer. A opção correta fala em dificultar a leitura por interceptadores, formulação prudente; as demais atribuem ao protocolo efeitos sobre senha, vírus, rede interna ou cookies.",
      "macete": "Cifra protege o caminho, não o computador.",
      "erroComum": "Atribuir ao cadeado funções de antivírus.",
      "comoBancaPensa": "O item exagera os benefícios do protocolo em quatro opções."
    }
  },
  {
    "id": "PCPE-59044",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Redes de computadores",
    "subassunto": "DNS e DHCP",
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
    "enunciado": "Ao conectar um notebook à rede sem fio de uma unidade policial, o equipamento recebe automaticamente um endereço de rede e passa a acessar sítios da internet pelos respectivos nomes de domínio. Sobre endereçamento IP e os protocolos envolvidos nesse cenário, assinale a alternativa correta.",
    "alternativas": [
      "O endereço IPv4 é composto por 128 bits, representados por oito grupos de dígitos hexadecimais separados por dois-pontos.",
      "O DNS realiza a resolução de nomes a partir de uma base centralizada em um único servidor mundial, arranjo que assegura a inexistência de divergências entre as respostas fornecidas.",
      "As faixas 10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16 correspondem a endereços públicos, roteáveis diretamente na internet e atribuídos individualmente a cada equipamento de uma rede local.",
      "O DNS traduz nomes de domínio em endereços IP, operando por padrão na porta 53, ao passo que o DHCP atribui automaticamente aos hosts da rede parâmetros como endereço IP, máscara de sub-rede e gateway padrão.",
      "O DHCP tem por função converter o endereço físico MAC de uma interface em endereço IP definitivo e imutável, que acompanha o equipamento em qualquer rede a que venha a se conectar."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "o equipamento recebe automaticamente um endereço de rede e passa a acessar sítios",
    "cognitivo": {
      "motivo": "O item reúne três protocolos para trocar as funções.",
      "palavraCritica": "o equipamento recebe automaticamente um endereço de rede e passa a acessar sítios"
    },
    "comentario": {
      "resolucao": "D. DNS traduz nomes em IP, na porta 53; o DHCP entrega automaticamente IP, máscara, gateway e outros parâmetros.\n\nAlternativa por alternativa:\nA) Errada: O IPv4 tem 32 bits; a descrição é do IPv6.\nB) Errada: O DNS é distribuído, não centralizado em um único servidor.\nC) Errada: Essas faixas são privadas, não roteáveis na internet.\nD) Certa: Correta: descreve corretamente os papéis do DNS e do DHCP.\nE) Errada: Quem relaciona IP a MAC é o ARP; DHCP não cria endereço imutável.",
      "fundamento": "DNS, DHCP e faixas privadas\n\nO DHCP concede endereços por um período (lease) a partir de um servidor, evitando configuração manual. O DNS é hierárquico e distribuído, com cache que pode gerar divergências temporárias. As faixas 10/8, 172.16/12 e 192.168/16 são privadas e precisam de NAT para sair à internet. A conversão de IP em endereço físico na rede local é feita pelo ARP. No cenário do enunciado, o notebook que entra na rede sem fio recebe os parâmetros pelo DHCP e, ao abrir um sítio pelo nome, consulta o DNS. Essa sequência explica as duas funções citadas e ajuda a eliminar as opções que as trocam.",
      "macete": "DHCP dá endereço; DNS traduz nome.",
      "erroComum": "Tomar endereço privado por público.",
      "comoBancaPensa": "O item reúne três protocolos para trocar as funções."
    }
  },
  {
    "id": "PCPE-55470",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Internet",
    "subassunto": "Navegação privativa",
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
    "enunciado": "Durante uma consulta realizada na Internet em um computador de uso compartilhado da unidade policial, o servidor optou por utilizar o modo de navegação privativa oferecido pelo navegador. A respeito de navegadores, cookies e conceitos relacionados à Internet, assinale a alternativa correta.",
    "alternativas": [
      "O modo de navegação privativa impede o registro do histórico e dos cookies no computador utilizado, mas não oculta a atividade do usuário perante o provedor de acesso e os sites visitados.",
      "Os cookies são pequenos programas executáveis armazenados pelo navegador, capazes de instalar automaticamente aplicativos no computador do usuário durante a navegação.",
      "O cache do navegador guarda cópias de elementos das páginas já acessadas, o que aumenta o consumo de dados a cada novo acesso realizado ao mesmo endereço eletrônico.",
      "A presença do protocolo HTTPS no endereço garante que o sítio acessado é idôneo e que não se trata de página criada com a finalidade de aplicar golpes em usuários.",
      "Os favoritos e o histórico de navegação são armazenados exclusivamente nos servidores do fabricante do navegador, não permanecendo qualquer registro no dispositivo utilizado."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "o servidor optou por utilizar o modo de navegação privativa",
    "cognitivo": {
      "motivo": "O item exagera ou inverte o efeito de cada recurso.",
      "palavraCritica": "o servidor optou por utilizar o modo de navegação privativa"
    },
    "comentario": {
      "resolucao": "A. A navegação privativa evita gravar histórico e cookies no computador, mas não torna o usuário invisível para o provedor e os sites.\n\nAlternativa por alternativa:\nA) Certa: Correta: efeito local, sem anonimato na rede.\nB) Errada: Cookies são arquivos de texto com dados, não programas executáveis.\nC) Errada: O cache reduz o consumo ao reaproveitar elementos.\nD) Errada: HTTPS cifra a conexão, sem atestar a idoneidade do site.\nE) Errada: Favoritos e histórico ficam no dispositivo, podendo ser sincronizados.",
      "fundamento": "Cookies, cache e modo privativo\n\nNo modo privativo, o navegador descarta histórico, cookies e dados de formulário ao fechar a janela; downloads e favoritos salvos permanecem. O provedor, a rede da unidade e o próprio site continuam podendo registrar o acesso. O cache guarda cópias locais para acelerar o carregamento. Cookies guardam preferências e sessões, mas não executam código sozinhos. Num computador compartilhado, o modo privativo ajuda a não deixar rastros para o próximo usuário, mas não dispensa sair das contas e fechar todas as janelas; também não protege contra programas que capturam o teclado já instalados na máquina.",
      "macete": "Privativo é privacidade local, não anonimato.",
      "erroComum": "Achar que o modo privativo esconde do provedor.",
      "comoBancaPensa": "O item exagera ou inverte o efeito de cada recurso."
    }
  },
  {
    "id": "PCPE-55478",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Internet",
    "subassunto": "Conversão de nomes em IP",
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
    "enunciado": "Um investigador precisou explicar a um colega o que ocorre entre a digitação de um endereço na barra do navegador e a exibição da página solicitada na tela do computador. A respeito de conceitos de Internet, endereçamento e serviços associados, assinale a alternativa correta.",
    "alternativas": [
      "O protocolo FTP tem por finalidade traduzir endereços IP em nomes de domínio.",
      "A intranet caracteriza-se por ser uma rede pública, aberta a qualquer usuário da Internet.",
      "Em uma URL, o trecho que antecede os dois-pontos identifica o servidor consultado.",
      "O endereço IP é atribuído apenas a servidores, não sendo utilizado por computadores clientes.",
      "O DNS é o serviço responsável por converter nomes de domínio em endereços IP."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "o que ocorre entre a digitação de um endereço na barra do navegador e a exibição da página",
    "cognitivo": {
      "motivo": "O item põe erros sobre partes da URL entre definições.",
      "palavraCritica": "o que ocorre entre a digitação de um endereço na barra do navegador e a exibição da página"
    },
    "comentario": {
      "resolucao": "E. O DNS converte o nome de domínio em endereço IP, primeiro passo do acesso à página.\n\nAlternativa por alternativa:\nA) Errada: FTP transfere arquivos; tradução é do DNS.\nB) Errada: A intranet é privada, de acesso restrito.\nC) Errada: Antes dos dois-pontos vem o esquema (protocolo), não o servidor.\nD) Errada: Todo dispositivo na rede tem IP, inclusive clientes.\nE) Certa: Correta: é exatamente a função do serviço DNS.",
      "fundamento": "Fluxo de acesso a uma URL\n\nAo digitar https://www.exemplo.com/pagina, o navegador identifica o esquema (https), consulta o DNS para obter o IP do domínio, abre a conexão, negocia o TLS e pede o recurso /pagina. Cada máquina na rede usa um IP, seja servidor ou cliente. Intranet emprega essas mesmas tecnologias, mas com acesso restrito à organização.",
      "macete": "Esquema, domínio, caminho: nessa ordem.",
      "erroComum": "Confundir protocolo com nome do servidor.",
      "comoBancaPensa": "O item põe erros sobre partes da URL entre definições."
    }
  },
  {
    "id": "PCPE-55504",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Internet",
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
    "enunciado": "A respeito dos conceitos de Internet, intranet e extranet, assinale a alternativa correta.",
    "alternativas": [
      "A intranet, por ser uma rede corporativa interna, não pode utilizar o protocolo TCP/IP nem navegadores, empregando tecnologia totalmente distinta da Internet.",
      "A extranet é sinônimo de Internet, caracterizando-se pelo acesso público e irrestrito a qualquer usuário da rede mundial.",
      "A intranet é uma rede privada corporativa que utiliza as mesmas tecnologias da Internet (TCP/IP, navegadores e servidores web), porém com acesso restrito aos membros da organização.",
      "A Internet é uma rede privada, mantida e controlada por uma única empresa mundial, que concede acesso apenas a assinantes cadastrados.",
      "A extranet é uma rede totalmente isolada, sem qualquer comunicação com usuários externos à organização."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "A respeito dos conceitos de Internet, intranet e extranet",
    "cognitivo": {
      "motivo": "O item nega à intranet o que justamente a caracteriza.",
      "palavraCritica": "A respeito dos conceitos de Internet, intranet e extranet"
    },
    "comentario": {
      "resolucao": "C. A intranet é rede privada que usa as tecnologias da Internet com acesso restrito aos membros da organização.\n\nAlternativa por alternativa:\nA) Errada: A intranet usa justamente TCP/IP e navegadores.\nB) Errada: A extranet é acesso controlado a terceiros autorizados, não a Internet pública.\nC) Certa: Correta: tecnologia da internet com acesso restrito.\nD) Errada: A Internet é rede pública sem dono único.\nE) Errada: A extranet existe para comunicar com usuários externos autorizados.",
      "fundamento": "Três redes: pública, interna e estendida\n\nInternet é a rede mundial pública; intranet é a rede interna com os mesmos protocolos e acesso restrito; extranet estende parte da intranet a parceiros, fornecedores ou clientes autorizados, em geral com autenticação e canais cifrados. A diferença central está em quem pode acessar, não na tecnologia empregada. Exemplo prático: o portal interno de uma corporação policial, visível só na rede institucional, é intranet; quando um órgão parceiro recebe acesso autenticado a parte desse portal, tem-se a extranet; o sítio aberto ao público está na Internet.",
      "macete": "Muda o público, não o protocolo.",
      "erroComum": "Imaginar a intranet com tecnologia própria.",
      "comoBancaPensa": "O item nega à intranet o que justamente a caracteriza."
    }
  },
  {
    "id": "PCPE-56422",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Internet",
    "subassunto": "Extensões, favoritos e webmail",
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
    "enunciado": "Quanto aos conceitos básicos de Internet e de navegadores, analise as afirmativas abaixo e dê valores Verdadeiro (V) ou Falso (F).\n\n(  ) A extensão de um arquivo baixado da Internet não influencia o programa que será usado para abri-lo.\n\n(  ) Os favoritos são endereços salvos pelo próprio usuário para acesso posterior.\n\n(  ) O correio eletrônico pode ser acessado por meio de navegador, no formato conhecido como webmail.\n\nAssinale a alternativa que apresenta a sequência correta de cima para baixo.",
    "alternativas": [
      "V - V - F",
      "V - F - V",
      "F - V - V",
      "F - F - V"
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "analise as afirmativas abaixo e dê valores Verdadeiro (V) ou Falso (F)",
    "cognitivo": {
      "motivo": "O item mistura uma falsa com duas verdadeiras.",
      "palavraCritica": "analise as afirmativas abaixo e dê valores Verdadeiro (V) ou Falso (F)"
    },
    "comentario": {
      "resolucao": "C. F: a extensão ajuda o sistema a escolher o programa. V: favoritos são endereços salvos pelo usuário. V: webmail é o correio acessado pelo navegador.\n\nAlternativa por alternativa:\nA) Errada: A primeira é falsa e a terceira verdadeira, o contrário do que afirma.\nB) Errada: Traz a primeira como verdadeira e a segunda como falsa.\nC) Certa: Correta: a sequência falso, verdadeiro, verdadeiro.\nD) Errada: Erra a segunda afirmativa, pois favoritos são salvos pelo usuário.",
      "fundamento": "Extensões de arquivo, favoritos e webmail\n\nA extensão (.pdf, .docx) é usada pelo sistema operacional para associar o arquivo a um programa; alterá-la pode impedir a abertura correta, embora não mude o conteúdo. Favoritos guardam endereços escolhidos pelo usuário. Webmail é o serviço de correio acessado pelo navegador, diferente de um cliente instalado como o Outlook. Na resolução por eliminação, a primeira afirmativa é claramente falsa, pois um arquivo .pdf abre no leitor de PDF justamente pela extensão. Isso descarta as opções que começam por V e deixa apenas a que traz F, V, V e a que traz F, F, V.",
      "macete": "Extensão associa o programa.",
      "erroComum": "Achar a extensão irrelevante para abrir o arquivo.",
      "comoBancaPensa": "O item mistura uma falsa com duas verdadeiras."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE312);
