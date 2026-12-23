/* QuestLab v2 · PC-PE · Lote 338 · Informática
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE338 = [
  {
    "id": "PCPE-62900",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Backup e nuvem",
    "subassunto": "Restauração com incrementais",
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
    "enunciado": "Em uma delegacia, adota-se a seguinte rotina de cópias de segurança: um backup completo (normal) é realizado todo domingo à noite, e backups incrementais são realizados de segunda-feira a sábado, sempre ao final do expediente. Em uma quinta-feira pela manhã, antes do início do expediente, o disco do servidor de arquivos falhou, e todos os dados precisaram ser recuperados.\n\nConsiderando essa situação hipotética, assinale a opção correta.",
    "alternativas": [
      "Para recuperar os dados até a última cópia disponível, basta restaurar o backup completo de domingo e o backup incremental de quarta-feira, pois cada backup incremental contém todas as alterações realizadas desde o último backup completo.",
      "Se a rotina utilizasse backups diferenciais no lugar dos incrementais, seria necessário restaurar o backup completo e todos os backups diferenciais da semana, o que tornaria a restauração mais demorada que a do modelo incremental.",
      "O backup incremental, por copiar todos os arquivos selecionados, independentemente de terem sido alterados, ocupa mais espaço de armazenamento que o backup completo.",
      "Para recuperar os dados até a última cópia disponível, devem ser restaurados o backup completo de domingo e, em seguida, os backups incrementais de segunda-feira, terça-feira e quarta-feira, nessa ordem.",
      "A sincronização automática de arquivos com um serviço de armazenamento em nuvem substitui integralmente a rotina de backup, pois a exclusão ou a cifragem de um arquivo no computador local não se reflete na cópia sincronizada."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "um backup completo (normal) é realizado todo domingo",
    "cognitivo": {
      "motivo": "O item pergunta o conjunto de restauração num dia da semana.",
      "palavraCritica": "um backup completo (normal) é realizado todo domingo"
    },
    "comentario": {
      "resolucao": "D. Para recuperar até a última cópia, restauram-se o completo de domingo e os incrementais de segunda, terça e quarta, nessa ordem, porque cada um só tem o que mudou desde o anterior.\n\nAlternativa por alternativa:\nA) Errada: O incremental de quarta só traz o que mudou desde terça.\nB) Errada: No diferencial bastam o completo e o último diferencial. Sincronização não é backup: exclusão, corrupção ou cifragem por código malicioso se propagam à cópia sincronizada, e a rotina precisa guardar versões anteriores.\nC) Errada: O incremental copia apenas o que mudou e ocupa menos.\nD) Certa: Correta: completo e todos os incrementais em sequência.\nE) Errada: Exclusão e cifragem também se propagam na sincronização.",
      "fundamento": "Tipos de backup\n\nO backup completo copia tudo o que foi selecionado. O incremental copia só o que mudou desde o último backup de qualquer tipo, o que o torna rápido e pequeno, mas exige, na restauração, o completo e todos os incrementais seguintes, em ordem. O diferencial copia o que mudou desde o último completo, de modo que bastam o completo e o último diferencial. Sincronização não é backup: exclusão, corrupção ou cifragem por código malicioso se propagam à cópia sincronizada, e a rotina precisa guardar versões anteriores.",
      "macete": "Incremental: restaurar todos em ordem.",
      "erroComum": "Tratar incremental como diferencial.",
      "comoBancaPensa": "O item pergunta o conjunto de restauração num dia da semana."
    }
  },
  {
    "id": "PCPE-61093",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Busca e navegadores",
    "subassunto": "Operadores de busca do Google",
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
    "enunciado": "Os mecanismos de busca, como o Google, oferecem operadores que refinam os resultados de uma pesquisa. Analise o texto abaixo.\n\nO operador ______ restringe os resultados a um site ou domínio específico; o operador ______ limita os resultados a um determinado tipo de arquivo, como PDF; e o uso de ______ faz com que a expressão seja pesquisada exatamente na ordem digitada.\n\nAssinale a alternativa que preencha correta e respectivamente as lacunas.",
    "alternativas": [
      "site: - filetype: - aspas duplas (\" \")",
      "link: - type: - parênteses ( )",
      "domain: - filetype: - asterisco (*)",
      "site: - format: - sinal de menos (-)",
      "inurl: - file: - colchetes [ ]"
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "O operador ______ restringe os resultados",
    "cognitivo": {
      "motivo": "O item inventa operadores com nomes plausíveis.",
      "palavraCritica": "O operador ______ restringe os resultados"
    },
    "comentario": {
      "resolucao": "A. Os operadores são site:, que limita ao domínio; filetype:, que limita ao tipo de arquivo; e aspas duplas, que buscam a frase exata.\n\nAlternativa por alternativa:\nA) Certa: Correta: site:, filetype: e aspas duplas.\nB) Errada: “link:” e parênteses não cumprem essas funções.\nC) Errada: “domain:” não é o operador de domínio e o asterisco é curinga.\nD) Errada: “format:” não existe, e o menos exclui termos.\nE) Errada: “inurl:” busca no endereço, e colchetes não são operador.",
      "fundamento": "Operadores básicos\n\nOs operadores refinam a consulta: site: restringe ao sítio ou domínio; filetype: ou ext: ao formato; aspas procuram a expressão exata na ordem digitada; o sinal de menos exclui termos; OR admite alternativas; o asterisco substitui palavras; e inurl: ou intitle: procuram no endereço ou no título.",
      "macete": "site, filetype e aspas.",
      "erroComum": "Trocar as aspas por parênteses.",
      "comoBancaPensa": "O item inventa operadores com nomes plausíveis."
    }
  },
  {
    "id": "PCPE-61585",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Busca e navegadores",
    "subassunto": "Deep web, dark web e perfil",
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
    "enunciado": "O enfrentamento da criminalidade praticada por meio de redes de computadores exige a compreensão das camadas em que o conteúdo da internet se organiza e das características que tornam determinados ambientes digitais especialmente propícios à prática delitiva.\n\nA respeito da deep web, da dark web e do perfil do criminoso cibernético, analise as afirmativas a seguir.\n\nI. A deep web corresponde ao conjunto de conteúdos não indexados pelos mecanismos de busca convencionais, como páginas protegidas por autenticação, bases de dados de acesso restrito e áreas internas de sistemas corporativos, não se confundindo com a dark web.\n\nII. A dark web é acessada por meio de redes de anonimização, como a Tor, cujo roteamento em camadas faz com que nenhum nó intermediário conheça simultaneamente a origem e o destino da comunicação.\n\nIII. A criminologia digital demonstra que o autor de delitos cibernéticos apresenta invariavelmente perfil técnico avançado, o que afasta a possibilidade de prática delitiva por agentes sem conhecimento especializado.\n\nEstá correto o que se afirma em",
    "alternativas": [
      "I, apenas.",
      "II, apenas.",
      "I e II, apenas.",
      "II e III, apenas.",
      "I, II e III."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "A respeito da deep web, da dark web e do perfil",
    "cognitivo": {
      "motivo": "O item põe uma generalização absoluta na III.",
      "palavraCritica": "A respeito da deep web, da dark web e do perfil"
    },
    "comentario": {
      "resolucao": "C. I e II estão corretas. A III é falsa: há crimes cibernéticos cometidos por pessoas sem conhecimento avançado, usando ferramentas prontas ou engenharia social.\n\nAlternativa por alternativa:\nA) Errada: II também está correta, além da afirmativa I.\nB) Errada: I também está correta, além da afirmativa II.\nC) Certa: Correta: apenas I e II estão certas.\nD) Errada: III é falsa, pois não há perfil invariável.\nE) Errada: III é falsa, logo a opção com as três não serve.",
      "fundamento": "Camadas da web e anonimato\n\nA web de superfície é indexada pelos buscadores; a deep web reúne conteúdos não indexados, como áreas protegidas por senha; a dark web é uma parte que exige software específico, como o Tor, cujo roteamento em camadas separa o conhecimento de origem e destino. O delito digital não exige perfil técnico: kits prontos e golpes por engenharia social estão ao alcance de leigos.",
      "macete": "Deep não é sinônimo de dark.",
      "erroComum": "Aceitar o estereótipo do especialista.",
      "comoBancaPensa": "O item põe uma generalização absoluta na III."
    }
  },
  {
    "id": "PCPE-69231",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Busca e navegadores",
    "subassunto": "Consulta combinada no Google",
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
    "enunciado": "Um policial deseja utilizar o buscador Google para localizar somente documentos no formato PDF, publicados em sites do domínio pi.gov.br, que contenham exatamente a expressão boletim de ocorrência, com as palavras nessa ordem. Considerando os operadores de pesquisa do Google, a consulta adequada é:",
    "alternativas": [
      "boletim + ocorrência site:pi.gov.br type:pdf",
      "\"boletim de ocorrência\" -site:pi.gov.br filetype:pdf",
      "\"boletim de ocorrência\" site:pi.gov.br filetype:pdf",
      "(boletim de ocorrência) domain:pi.gov.br ext=pdf",
      "boletim OR ocorrência site:pi.gov.br filetype:pdf"
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "somente documentos no formato PDF",
    "cognitivo": {
      "motivo": "O item altera um único símbolo em cada opção.",
      "palavraCritica": "somente documentos no formato PDF"
    },
    "comentario": {
      "resolucao": "C. A frase vai entre aspas, o domínio após site: e o formato após filetype:, sem sinal de menos.\n\nAlternativa por alternativa:\nA) Errada: Sem aspas não há expressão exata, e “type:” não é operador.\nB) Errada: O sinal de menos excluiria o domínio desejado.\nC) Certa: Correta: aspas, site: e filetype: combinados.\nD) Errada: Parênteses, domain: e ext= não têm essa sintaxe.\nE) Errada: OR busca uma ou outra palavra, não a frase.",
      "fundamento": "Montagem da consulta\n\nAspas exigem a expressão exata; site: limita ao domínio informado; filetype: limita ao tipo de arquivo. Os operadores não levam espaço entre os dois-pontos e o valor. O sinal de menos exclui resultados e o OR amplia a busca, o que contraria o pedido de localizar somente o que tem a frase completa naquele domínio e formato.",
      "macete": "Frase em aspas, site e filetype.",
      "erroComum": "Colocar menos antes do site.",
      "comoBancaPensa": "O item altera um único símbolo em cada opção."
    }
  },
  {
    "id": "PCPE-54038",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Busca e navegadores",
    "subassunto": "Atalho de downloads",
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
    "enunciado": "Sobre funcionalidades comuns aos navegadores Google Chrome, Mozilla Firefox e Microsoft Edge, em suas versões atualizadas, assinale a alternativa correta.",
    "alternativas": [
      "O atalho de teclado Ctrl + J abre o gerenciador de downloads na maioria dos navegadores baseados em Chromium, como Google Chrome e Microsoft Edge.",
      "Extensões instaladas em um navegador são executadas diretamente pelo sistema operacional, não havendo qualquer relação de dependência com o navegador em que foram instaladas.",
      "Favoritos salvos em um navegador são automaticamente sincronizados com os demais navegadores instalados no mesmo computador, independentemente do fabricante.",
      "O atalho Ctrl + Shift + T não possui qualquer funcionalidade nos navegadores modernos, sendo um atalho reservado exclusivamente para uso futuro.",
      "O modo de tela cheia (F11) altera permanentemente a resolução de exibição do monitor enquanto estiver ativo."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "funcionalidades comuns aos navegadores Google Chrome",
    "cognitivo": {
      "motivo": "O item mistura fatos verdadeiros e invenções.",
      "palavraCritica": "funcionalidades comuns aos navegadores Google Chrome"
    },
    "comentario": {
      "resolucao": "A. Ctrl + J abre os downloads nos navegadores baseados em Chromium, como Chrome e Edge. Extensões dependem do navegador, favoritos não se sincronizam entre fabricantes e Ctrl + Shift + T reabre guias fechadas.\n\nAlternativa por alternativa:\nA) Certa: Correta: Ctrl + J abre o gerenciador de downloads.\nB) Errada: Extensões rodam dentro do navegador, não no sistema.\nC) Errada: Não há sincronização automática entre fabricantes.\nD) Errada: Ctrl + Shift + T reabre a última guia fechada.\nE) Errada: A tela cheia não altera a resolução do monitor.",
      "fundamento": "Atalhos e recursos comuns\n\nEntre os atalhos mais cobrados estão Ctrl + J para downloads, Ctrl + H para histórico, Ctrl + T para nova guia, Ctrl + Shift + T para reabrir a última guia, Ctrl + L para a barra de endereços e F11 para tela cheia. Extensões são complementos instalados em cada navegador, e favoritos sincronizam apenas pela conta do próprio navegador.",
      "macete": "J de downloads, H de histórico.",
      "erroComum": "Achar que favoritos migram sozinhos.",
      "comoBancaPensa": "O item mistura fatos verdadeiros e invenções."
    }
  },
  {
    "id": "PCPE-56549",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Busca e navegadores",
    "subassunto": "Modo InPrivate",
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
    "enunciado": "Um servidor utilizará um computador de uso compartilhado para consultar um sítio de pesquisa. Para que o histórico, os cookies e os dados digitados em formulários não permaneçam no equipamento depois que a janela for fechada, ele decide usar o modo de navegação privativa do Microsoft Edge (em português).\n\nAssinale a alternativa que apresenta o nome desse modo no Microsoft Edge.",
    "alternativas": [
      "Modo Anônimo.",
      "Modo Leitura.",
      "Modo Eficiência.",
      "Modo Quiosque.",
      "Navegação InPrivate."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "o nome desse modo no Microsoft Edge",
    "cognitivo": {
      "motivo": "O item cobra a nomenclatura do fabricante.",
      "palavraCritica": "o nome desse modo no Microsoft Edge"
    },
    "comentario": {
      "resolucao": "E. No Edge a navegação privativa chama-se InPrivate.\n\nAlternativa por alternativa:\nA) Errada: Anônimo é o nome usado no Google Chrome.\nB) Errada: O modo de leitura apenas simplifica a página.\nC) Errada: O modo eficiência poupa recursos e bateria.\nD) Errada: O quiosque limita o uso do navegador a tarefa definida.\nE) Certa: Correta: InPrivate é o modo privativo do Edge.",
      "fundamento": "Nome do modo em cada navegador\n\nA navegação privativa, chamada anônima no Chrome e InPrivate no Edge, não guarda histórico, cookies nem dados de formulário depois de encerradas as janelas. Não criptografa o tráfego nem esconde o endereço IP: provedor, administrador da rede e sítios continuam capazes de registrar o acesso. Arquivos baixados e favoritos criados permanecem no computador. O modo serve sobretudo para quem usa equipamento compartilhado, e não substitui ferramentas de anonimização nem proteção contra programas maliciosos.",
      "macete": "Edge: InPrivate; Chrome: anônimo.",
      "erroComum": "Marcar Anônimo pelo hábito com o Chrome.",
      "comoBancaPensa": "O item cobra a nomenclatura do fabricante."
    }
  },
  {
    "id": "PCPE-59824",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Busca e navegadores",
    "subassunto": "Cookies e modo privativo",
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
    "enunciado": "Acerca dos recursos dos navegadores de Internet, notadamente do armazenamento local de dados de navegação e do modo de navegação privativa, assinale a alternativa correta.",
    "alternativas": [
      "A navegação anônima impede que o provedor de acesso e o sítio visitado identifiquem o acesso realizado, pois oculta integralmente o endereço IP do usuário.",
      "Os cookies são programas executáveis instalados no computador do usuário, com capacidade de executar rotinas em segundo plano e de alterar arquivos do sistema.",
      "O cache do navegador armazena, por padrão, as senhas digitadas pelo usuário em texto claro, o que dispensa o uso de gerenciadores de senhas.",
      "Os favoritos são mantidos exclusivamente em servidores do fabricante do navegador e se perdem sempre que a janela do programa é fechada.",
      "Os cookies são pequenos arquivos de texto gravados pelo navegador a pedido do sítio visitado, empregados para manter a sessão e as preferências do usuário; na navegação anônima, eles são descartados ao final da sessão."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "armazenamento local de dados de navegação",
    "cognitivo": {
      "motivo": "O item exagera o poder do modo privativo.",
      "palavraCritica": "armazenamento local de dados de navegação"
    },
    "comentario": {
      "resolucao": "E. Cookies são arquivos de texto pedidos pelo sítio para sessão e preferências e, na navegação privativa, são descartados ao fim da sessão.\n\nAlternativa por alternativa:\nA) Errada: O modo privativo não oculta o endereço IP.\nB) Errada: Cookies não são programas executáveis.\nC) Errada: O cache não guarda senhas em texto claro por padrão.\nD) Errada: Favoritos ficam no dispositivo e podem ser sincronizados.\nE) Certa: Correta: arquivos de texto descartados ao fim da sessão privada.",
      "fundamento": "Dados locais do navegador\n\nA navegação privativa, chamada anônima no Chrome e InPrivate no Edge, não guarda histórico, cookies nem dados de formulário depois de encerradas as janelas. Não criptografa o tráfego nem esconde o endereço IP: provedor, administrador da rede e sítios continuam capazes de registrar o acesso. Arquivos baixados e favoritos criados permanecem no computador. O modo serve sobretudo para quem usa equipamento compartilhado, e não substitui ferramentas de anonimização nem proteção contra programas maliciosos. Cookie é texto, e o cache guarda cópias de páginas para acelerar o acesso.",
      "macete": "Cookie: texto, não programa.",
      "erroComum": "Pensar que o anônimo esconde o IP.",
      "comoBancaPensa": "O item exagera o poder do modo privativo."
    }
  },
  {
    "id": "PCPE-61094",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Busca e navegadores",
    "subassunto": "Verdadeiro ou falso de atalhos",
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
    "enunciado": "Analise as afirmativas abaixo sobre os navegadores Google Chrome, Microsoft Edge e Mozilla Firefox, em suas versões atuais, e dê valores Verdadeiro (V) ou Falso (F).\n\n(   ) O atalho Ctrl + Shift + T reabre a última guia fechada.\n\n(   ) O atalho Ctrl + H abre a página de downloads do navegador.\n\n(   ) O Microsoft Edge atual é baseado no projeto de código aberto Chromium.\n\n(   ) A navegação anônima impede que o provedor de Internet identifique os sites acessados.\n\nAssinale a alternativa que apresenta a sequência correta de cima para baixo.",
    "alternativas": [
      "V - V - F - F",
      "V - F - V - F",
      "F - F - V - V",
      "V - F - F - V",
      "F - V - V - F"
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "dê valores Verdadeiro (V) ou Falso (F)",
    "cognitivo": {
      "motivo": "O item testa quatro itens numa sequência.",
      "palavraCritica": "dê valores Verdadeiro (V) ou Falso (F)"
    },
    "comentario": {
      "resolucao": "B. Ctrl + Shift + T reabre a guia (V); Ctrl + H abre o histórico, não os downloads (F); o Edge usa o Chromium (V); o modo anônimo não esconde os sites do provedor (F).\n\nAlternativa por alternativa:\nA) Errada: A segunda é falsa e a terceira verdadeira.\nB) Certa: Correta: V, F, V, F na ordem das afirmativas.\nC) Errada: A primeira é verdadeira e a quarta é falsa.\nD) Errada: A terceira é verdadeira e a quarta é falsa.\nE) Errada: A primeira é verdadeira, e Ctrl + H não abre downloads.",
      "fundamento": "Atalhos, motor e privacidade\n\nA navegação privativa, chamada anônima no Chrome e InPrivate no Edge, não guarda histórico, cookies nem dados de formulário depois de encerradas as janelas. Não criptografa o tráfego nem esconde o endereço IP: provedor, administrador da rede e sítios continuam capazes de registrar o acesso. Arquivos baixados e favoritos criados permanecem no computador. O modo serve sobretudo para quem usa equipamento compartilhado, e não substitui ferramentas de anonimização nem proteção contra programas maliciosos. Ctrl + H abre o histórico; Ctrl + J, os downloads. O Edge atual e o Chrome usam o Chromium, e o Firefox usa o Gecko.",
      "macete": "H é histórico; J é download.",
      "erroComum": "Trocar o atalho do histórico pelo de downloads.",
      "comoBancaPensa": "O item testa quatro itens numa sequência."
    }
  },
  {
    "id": "PCPE-61381",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Busca e navegadores",
    "subassunto": "Privacidade no modo privado",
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
    "enunciado": "Acerca dos programas de navegação Microsoft Edge, Mozilla Firefox e Google Chrome, assinale a opção correta.",
    "alternativas": [
      "O modo de navegação anônima do Google Chrome criptografa todo o tráfego do usuário, impedindo que o provedor de acesso identifique os sítios visitados na sessão.",
      "Encerrada a sessão, a navegação privada não conserva histórico nem cookies no equipamento, mas não oculta a atividade ao provedor de acesso nem ao sítio visitado.",
      "Os cookies são programas executáveis instalados pelo navegador para verificar a presença de vírus nas páginas acessadas, sendo removidos ao fim de cada sessão.",
      "No Microsoft Edge, a tecla F5 abre a caixa de pesquisa de texto na página exibida, recurso equivalente ao acionamento de Ctrl + L nos demais navegadores.",
      "O cache do navegador armazena as senhas de acesso aos sítios visitados e, por esse motivo, sua limpeza apaga as credenciais salvas pelo gerenciador de senhas."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "programas de navegação Microsoft Edge, Mozilla Firefox e Google Chrome",
    "cognitivo": {
      "motivo": "O item troca funções de teclas.",
      "palavraCritica": "programas de navegação Microsoft Edge, Mozilla Firefox e Google Chrome"
    },
    "comentario": {
      "resolucao": "B. A navegação privada não guarda histórico nem cookies no aparelho, mas não oculta a atividade ao provedor ou ao sítio.\n\nAlternativa por alternativa:\nA) Errada: O modo anônimo não criptografa o tráfego.\nB) Certa: Correta: descreve o alcance real do modo privado.\nC) Errada: Cookies são arquivos de dados, não antivírus.\nD) Errada: F5 recarrega a página; a busca na página é Ctrl + F.\nE) Errada: Limpar o cache não apaga as senhas salvas.",
      "fundamento": "Alcance do modo privado\n\nA navegação privativa, chamada anônima no Chrome e InPrivate no Edge, não guarda histórico, cookies nem dados de formulário depois de encerradas as janelas. Não criptografa o tráfego nem esconde o endereço IP: provedor, administrador da rede e sítios continuam capazes de registrar o acesso. Arquivos baixados e favoritos criados permanecem no computador. O modo serve sobretudo para quem usa equipamento compartilhado, e não substitui ferramentas de anonimização nem proteção contra programas maliciosos. F5 atualiza a página, Ctrl + F busca texto e Ctrl + L vai à barra de endereços.",
      "macete": "Privado no aparelho, visível na rede.",
      "erroComum": "Atribuir criptografia ao modo anônimo.",
      "comoBancaPensa": "O item troca funções de teclas."
    }
  },
  {
    "id": "PCPE-62135",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Busca e navegadores",
    "subassunto": "Coleções do Edge",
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
    "enunciado": "Considerando o navegador Microsoft Edge, em sua instalação padrão em português, assinale a alternativa correta.",
    "alternativas": [
      "A navegação InPrivate, além de não gravar o histórico e os cookies no dispositivo, torna o endereço IP do usuário invisível para os sítios visitados e para o provedor de acesso.",
      "Os Favoritos do Edge somente podem ser sincronizados entre dispositivos por meio da conta Microsoft, não existindo recurso de exportação para arquivo no formato HTML.",
      "O recurso Coleções permite reunir páginas, trechos de texto, imagens e anotações em grupos temáticos, cujo conteúdo pode ser exportado para o Microsoft Word ou para o Microsoft Excel.",
      "O modo Internet Explorer, disponível no Edge, permite abrir sítios legados, mas exige a instalação separada do navegador Internet Explorer 11 no Windows 11.",
      "O Leitor Imersivo converte automaticamente a página exibida em um arquivo PDF e o salva na pasta Downloads do usuário."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "navegador Microsoft Edge, em sua instalação padrão",
    "cognitivo": {
      "motivo": "O item acrescenta uma função falsa a recursos reais.",
      "palavraCritica": "navegador Microsoft Edge, em sua instalação padrão"
    },
    "comentario": {
      "resolucao": "C. O recurso Coleções reúne páginas, textos, imagens e notas em grupos, com envio para o Word ou o Excel. As demais opções erram a privacidade, a exportação, o modo IE e o Leitor Imersivo.\n\nAlternativa por alternativa:\nA) Errada: InPrivate não esconde o endereço IP de ninguém.\nB) Errada: Favoritos podem ser exportados em arquivo HTML.\nC) Certa: Correta: agrupamento temático com exportação.\nD) Errada: O modo Internet Explorer não exige instalar o IE11.\nE) Errada: O Leitor Imersivo simplifica a leitura, sem gerar PDF.",
      "fundamento": "Recursos do Edge\n\nO Edge oferece Favoritos, sincronizáveis pela conta Microsoft e exportáveis em HTML; Coleções, para agrupar conteúdos; modo Internet Explorer, para sítios antigos, sem instalar outro navegador; e Leitor Imersivo, que limpa a página e pode lê-la em voz alta. O InPrivate só afeta o que fica no próprio dispositivo.",
      "macete": "Coleções: agrupar e exportar.",
      "erroComum": "Confundir Leitor Imersivo com salvar em PDF.",
      "comoBancaPensa": "O item acrescenta uma função falsa a recursos reais."
    }
  },
  {
    "id": "PCPE-65465",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Busca e navegadores",
    "subassunto": "Downloads e favoritos no anônimo",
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
    "enunciado": "Considerando o navegador Google Chrome, versão em português, em sua configuração padrão, um usuário abriu uma janela anônima por meio do atalho Ctrl + Shift + N, acessou alguns sites, fez o download de um arquivo PDF e adicionou uma das páginas visitadas aos favoritos. Após fechar todas as janelas anônimas, é correto afirmar que",
    "alternativas": [
      "o histórico de navegação dessa sessão ficará registrado na página Histórico, porém oculto para os demais usuários do computador.",
      "o arquivo PDF baixado e a página adicionada aos favoritos permanecerão salvos no computador.",
      "o arquivo PDF baixado será excluído automaticamente do computador.",
      "o provedor de internet e o administrador da rede não puderam registrar os sites acessados durante a sessão.",
      "os cookies criados durante a sessão continuarão disponíveis para a próxima janela anônima que for aberta."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "abriu uma janela anônima por meio do atalho Ctrl + Shift + N",
    "cognitivo": {
      "motivo": "O item descreve ações e pede o que sobra.",
      "palavraCritica": "abriu uma janela anônima por meio do atalho Ctrl + Shift + N"
    },
    "comentario": {
      "resolucao": "B. Arquivos baixados e favoritos criados durante a sessão anônima continuam salvos depois de fechada. O histórico e os cookies são descartados, e a rede ainda pode registrar os acessos.\n\nAlternativa por alternativa:\nA) Errada: O histórico da sessão anônima não é registrado.\nB) Certa: Correta: o PDF e o favorito permanecem no computador.\nC) Errada: O navegador não apaga arquivos baixados pelo usuário.\nD) Errada: Provedor e administrador podem registrar os acessos.\nE) Errada: Os cookies somem ao fechar todas as janelas anônimas.",
      "fundamento": "O que o modo anônimo conserva\n\nA navegação privativa, chamada anônima no Chrome e InPrivate no Edge, não guarda histórico, cookies nem dados de formulário depois de encerradas as janelas. Não criptografa o tráfego nem esconde o endereço IP: provedor, administrador da rede e sítios continuam capazes de registrar o acesso. Arquivos baixados e favoritos criados permanecem no computador. O modo serve sobretudo para quem usa equipamento compartilhado, e não substitui ferramentas de anonimização nem proteção contra programas maliciosos.",
      "macete": "Baixou ou favoritou: fica.",
      "erroComum": "Achar que tudo da sessão é apagado.",
      "comoBancaPensa": "O item descreve ações e pede o que sobra."
    }
  },
  {
    "id": "PCPE-55548",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Correio eletrônico",
    "subassunto": "IMAP e sincronização",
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
    "enunciado": "Acerca do uso do correio eletrônico e de seus protocolos, assinale a alternativa correta.",
    "alternativas": [
      "O protocolo SMTP é utilizado para o recebimento das mensagens na caixa postal do destinatário.",
      "O protocolo IMAP baixa as mensagens do servidor para o dispositivo local e, em seguida, as remove do servidor, sem qualquer sincronização.",
      "O protocolo IMAP mantém as mensagens armazenadas no servidor e sincroniza seu estado entre os diversos dispositivos do usuário.",
      "O protocolo POP3 é utilizado exclusivamente para o envio de mensagens de correio eletrônico entre servidores.",
      "Não é possível anexar arquivos a mensagens enviadas por meio do protocolo SMTP."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "do correio eletrônico e de seus protocolos",
    "cognitivo": {
      "motivo": "O item inverte os protocolos nas opções.",
      "palavraCritica": "do correio eletrônico e de seus protocolos"
    },
    "comentario": {
      "resolucao": "C. O IMAP mantém as mensagens no servidor e sincroniza o estado entre dispositivos. SMTP envia, POP3 recebe e anexos trafegam com codificação MIME.\n\nAlternativa por alternativa:\nA) Errada: SMTP serve ao envio das mensagens, não à recepção.\nB) Errada: Baixar e remover é o comportamento típico do POP3.\nC) Certa: Correta: mensagens no servidor, sincronizadas.\nD) Errada: POP3 é usado para receber mensagens.\nE) Errada: Anexos são possíveis, com codificação MIME.",
      "fundamento": "Protocolos de correio\n\nSMTP transfere mensagens do cliente ao servidor e entre servidores. POP3 baixa as mensagens para o dispositivo, em regra apagando-as do servidor. IMAP deixa-as no servidor, com pastas e marcação de leitura sincronizadas entre aparelhos. A extensão MIME permite enviar anexos e conteúdos não textuais.",
      "macete": "SMTP envia; POP3 baixa; IMAP sincroniza.",
      "erroComum": "Trocar as funções de envio e recepção.",
      "comoBancaPensa": "O item inverte os protocolos nas opções."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE338);
