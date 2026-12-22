/* QuestLab v2 · PC-PE · Lote 241 · Informática
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE241 = [
  {
    "id": "PCPE-50282",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Segurança da informação",
    "subassunto": "Confidencialidade de dados pessoais",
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
    "enunciado": "No contexto mencionado no texto, é imprescindível garantir a proteção dos dados contra acessos não autorizados. Assinale a opção que indica o processo de segurança da informação cujo objetivo é a referida garantia.",
    "alternativas": [
      "Confidencialidade",
      "Integridade",
      "Disponibilidade",
      "Conformidade",
      "Autenticidade"
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "acessos não autorizados",
    "cognitivo": {
      "motivo": "O texto cita a LGPD como contexto amplo e depois isola uma ameaça específica. Leia esse recorte para identificar o atributo.",
      "palavraCritica": "acessos não autorizados"
    },
    "comentario": {
      "resolucao": "A. A garantia pedida controla quem pode conhecer os dados. Por exemplo, em um cadastro funcional, servidores autorizados podem consultar informações necessárias ao trabalho e os demais ficam impedidos de abrir esses registros. Esse controle de leitura é uma aplicação da confidencialidade.\n\nAlternativa por alternativa:\nA) Certa: A confidencialidade protege o sigilo das informações e limita seu acesso ou divulgação às pessoas e sistemas autorizados.\nB) Errada: A integridade protege contra alteração ou destruição indevida. Um dado pode permanecer intacto e ainda assim ser lido por quem não tem permissão.\nC) Errada: A disponibilidade envolve conseguir usar o dado ou o serviço quando houver necessidade autorizada. Um sistema pode estar acessível e expor informações a pessoas indevidas.\nD) Errada: A conformidade diz respeito ao cumprimento de normas, contratos ou políticas. É um objetivo mais amplo que não designa o atributo perguntado.\nE) Errada: A autenticidade verifica se a identidade ou origem alegada é genuína. Verificar a identidade ajuda no controle de acesso, mas não define por si só quem tem autorização.",
      "fundamento": "Lei 13.709/2018, arts. 1º e 46 · NIST, definição de confidencialidade\n\nO art. 46 da LGPD exige medidas técnicas e administrativas de segurança aptas a proteger dados pessoais de “acessos não autorizados”, entre outras ameaças. Restringir a consulta de uma ficha à equipe competente atende a uma parte desse dever.\n\nLei 13.709/2018, art. 46: “Os agentes de tratamento devem adotar medidas de segurança, técnicas e administrativas aptas a proteger os dados pessoais de acessos não autorizados e de situações acidentais ou ilícitas de destruição, perda, alteração, comunicação ou qualquer forma de tratamento inadequado ou ilícito.”",
      "macete": "Use três perguntas. Quem pode ler? O dado foi alterado? O serviço pode ser usado quando necessário? Elas recuperam confidencialidade, integridade e disponibilidade.",
      "erroComum": "Confundir autenticação com autorização leva a pensar que a identidade confirmada libera automaticamente o acesso ao cadastro.",
      "comoBancaPensa": "O texto cita a LGPD como contexto amplo e depois isola uma ameaça específica. Leia esse recorte para identificar o atributo."
    },
    "textoApoio": "A Lei Geral de Proteção de Dados tem como principal objetivo proteger os direitos fundamentais de liberdade e de privacidade e o livre desenvolvimento da personalidade da pessoa natural. Também tem como foco a criação de um cenário de segurança jurídica, com a padronização de regulamentos e práticas para promover a proteção aos dados pessoais de todo cidadão que esteja no Brasil, de acordo com os parâmetros internacionais existentes."
  },
  {
    "id": "PCPE-52506",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Segurança da informação",
    "subassunto": "Segmentação de rede e DMZ",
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
    "enunciado": "O dispositivo utilizado para se criar uma DMZ (zona desmilitarizada) e para se oferecer mais segurança ao ambiente de rede é chamado de",
    "alternativas": [
      "firewall.",
      "antivírus.",
      "arpanet.",
      ".mil.",
      "servidor."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "criar uma DMZ",
    "cognitivo": {
      "motivo": "A palavra dispositivo direciona para o controle de rede. A DMZ é a zona resultante da segmentação e da política aplicada.",
      "palavraCritica": "criar uma DMZ"
    },
    "comentario": {
      "resolucao": "A. Uma DMZ é um segmento de rede separado que pode abrigar serviços que precisam receber conexões externas. O firewall aplica a política de tráfego entre a Internet, esse segmento e a rede interna. Assim, permitir acesso a um serviço publicado não implica abrir o mesmo acesso aos sistemas internos.\n\nAlternativa por alternativa:\nA) Certa: O firewall controla o tráfego entre zonas com regras de passagem. É o equipamento ou função de segurança associado à separação da DMZ.\nB) Errada: O antivírus detecta software malicioso em arquivos e processos. Essa função não estabelece os limites de comunicação entre zonas de rede.\nC) Errada: A ARPANET foi uma rede histórica de pesquisa. O nome não identifica um controle de tráfego para estabelecer uma zona de segurança.\nD) Errada: O sufixo .mil é associado a nomes de domínio militares. Classificar um nome de domínio não segmenta a rede nem controla o tráfego.\nE) Errada: Um servidor pode oferecer serviços na DMZ ou até hospedar software com função de firewall. O nome genérico servidor não identifica a função pedida.",
      "fundamento": "NIST SP 800-41 Rev. 1 · Firewalls e zonas desmilitarizadas\n\nFirewalls controlam o fluxo entre redes ou hosts com posturas de segurança diferentes. A DMZ oferece um segmento separado para recursos com exposição diferenciada. A política deve limitar o tráfego a cada zona e preservar a separação da rede interna.",
      "macete": "Pense em três pontos. Internet, serviços expostos e rede interna. Identifique qual componente regula as passagens entre eles.",
      "erroComum": "Confundir o equipamento que hospeda um serviço com a função que filtra o acesso ao segmento leva à opção servidor.",
      "comoBancaPensa": "A palavra dispositivo direciona para o controle de rede. A DMZ é a zona resultante da segmentação e da política aplicada."
    }
  },
  {
    "id": "PCPE-52507",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Segurança da informação",
    "subassunto": "Classificação de ransomware",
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
    "enunciado": "Um tipo de malware que, ao infectar um computador, pode tanto criptografar dados de arquivos individuais quanto corromper algumas funções básicas do computador, realizando uma extorsão cuja recuperação é feita mediante algum tipo de resgate, é o",
    "alternativas": [
      "backdoor.",
      "rootkit.",
      "screenlogger.",
      "ransomware.",
      "spyware."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "algum tipo de resgate",
    "cognitivo": {
      "motivo": "O tipo é identificado pela combinação de bloqueio indevido e cobrança. A questão não exige que toda variante atue da mesma maneira.",
      "palavraCritica": "algum tipo de resgate"
    },
    "comentario": {
      "resolucao": "D. O comportamento decisivo é bloquear o acesso a dados ou a funções do computador para exigir resgate. Isso caracteriza ransomware. Algumas variantes criptografam arquivos e outras impedem o uso normal do sistema. A promessa do criminoso de restabelecer o acesso após pagamento não garante a recuperação.\n\nAlternativa por alternativa:\nA) Errada: Um backdoor oferece acesso por um caminho que contorna controles usuais. O tipo se define pelo acesso alternativo, independentemente de haver resgate.\nB) Errada: Um rootkit busca ocultar a presença ou a atuação de componentes maliciosos. A descrição concentra-se em bloquear o acesso para extorquir.\nC) Errada: Um screenlogger coleta capturas ou informações visíveis na tela. Registrar o que aparece na tela é diferente de condicionar seu uso a pagamento.\nD) Certa: Ransomware torna dados ou sistemas indisponíveis para pressionar a vítima a pagar. Essa extorsão corresponde ao comportamento descrito.\nE) Errada: Spyware coleta informações sem autorização e frequentemente sem que o usuário perceba. Essa coleta não pressupõe bloqueio com cobrança.",
      "fundamento": "CISA · StopRansomware Guide\n\nA CISA descreve ransomware como malware que pode tornar arquivos ou sistemas inutilizáveis, seguido de exigência de resgate. Em um incidente, restauração por backups íntegros e resposta orientada pela equipe responsável são caminhos de recuperação independentes da promessa do extorsionário.",
      "macete": "Priorize o objetivo declarado pelo enunciado. Espionagem indica coleta, ocultação indica dissimulação e resgate indica extorsão.",
      "erroComum": "Marcar spyware ou rootkit por associar qualquer programa oculto a malware, sem notar que só o ransomware cobra resgate.",
      "comoBancaPensa": "O tipo é identificado pela combinação de bloqueio indevido e cobrança. A questão não exige que toda variante atue da mesma maneira."
    }
  },
  {
    "id": "PCPE-55475",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Sistemas operacionais e aplicativos",
    "subassunto": "Gerenciador de Tarefas no Windows 10",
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
    "enunciado": "Ao perceber que um aplicativo deixou de responder em um computador com o Microsoft Windows 10, um servidor decidiu abrir o Gerenciador de Tarefas para verificar o consumo de recursos da máquina e encerrar o programa travado. A respeito desse utilitário do sistema, assinale a alternativa correta.",
    "alternativas": [
      "O utilitário apenas exibe os processos em execução, sem permitir que sejam encerrados.",
      "A guia Inicializar relaciona os programas que estão em execução naquele momento.",
      "O utilitário pode ser aberto diretamente pela combinação de teclas Ctrl + Shift + Esc.",
      "O encerramento de uma tarefa salva automaticamente os arquivos abertos no aplicativo.",
      "A guia Desempenho apresenta a relação das contas de usuário conectadas à máquina."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "programa travado",
    "cognitivo": {
      "motivo": "O item testa uma combinação de teclas e mistura funções de guias reais. Conferir a descrição de cada guia elimina os distratores.",
      "palavraCritica": "programa travado"
    },
    "comentario": {
      "resolucao": "C. Ctrl + Shift + Esc abre diretamente o Gerenciador de Tarefas no Windows 10. Depois de conferir o aplicativo na lista de processos, é possível selecionar Finalizar tarefa se ele não responder. Esse encerramento pode descartar alterações ainda não gravadas.\n\nAlternativa por alternativa:\nA) Errada: O utilitário permite encerrar processos e aplicativos em execução. Também mostra consumo de recursos para ajudar a identificar o programa.\nB) Errada: A guia Inicializar trata de aplicativos configurados para iniciar com a sessão. A lista de programas ativos naquele momento aparece em Processos.\nC) Certa: Ctrl + Shift + Esc abre o Gerenciador diretamente, sem passar pela tela de opções de segurança de Ctrl + Alt + Del.\nD) Errada: Finalizar a tarefa pode interromper o aplicativo sem que ele execute sua rotina normal de salvamento. Dados em memória podem ser perdidos.\nE) Errada: Desempenho exibe indicadores como CPU, memória, disco e rede. A guia Usuários concentra as informações sobre usuários e sessões.",
      "fundamento": "Microsoft Support · Atalhos de teclado e Gerenciador de Tarefas do Windows\n\nCtrl + Shift + Esc abre o Gerenciador. Ctrl + Alt + Del abre a tela de segurança, da qual também se pode chegar a ele. Dentro do utilitário, Processos e Desempenho respondem a perguntas diferentes, respectivamente sobre uso por programa e indicadores do sistema.",
      "macete": "Associe o atalho direto à tecla Esc e visualize as três guias. Processos, Desempenho e Inicializar atendem a tarefas distintas.",
      "erroComum": "Trocar inicialização da sessão por execução atual faz interpretar de maneira errada a lista de aplicativos que começam com o usuário.",
      "comoBancaPensa": "O item testa uma combinação de teclas e mistura funções de guias reais. Conferir a descrição de cada guia elimina os distratores."
    }
  },
  {
    "id": "PCPE-54029",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Sistemas operacionais e aplicativos",
    "subassunto": "Nomes reservados e arquivos do Windows 10",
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
    "enunciado": "Sobre operações com arquivos e pastas e nomes válidos no Windows 10, em sua configuração padrão e versão em português, assinale a alternativa correta.",
    "alternativas": [
      "O atributo \"Oculto\", aplicado a um arquivo ou pasta, impede definitivamente que o item seja localizado por ferramentas de busca do sistema, mesmo com a opção de exibir itens ocultos ativada.",
      "O recurso de criptografia EFS (Encrypting File System) do Windows 10 está disponível apenas em unidades formatadas no sistema de arquivos FAT32.",
      "Palavras reservadas pelo sistema operacional, como CON, PRN e AUX, não podem ser utilizadas isoladamente como nomes de arquivos ou pastas no Windows.",
      "A opção \"Copiar\" e a opção \"Mover\", embora utilizem áreas de transferência distintas, produzem exatamente o mesmo resultado final sobre o arquivo de origem.",
      "Arquivos compactados no formato ZIP, criados pelo Explorador de Arquivos do Windows 10, não podem ser extraídos sem a instalação de um programa de compactação externo."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "nomes válidos no Windows 10",
    "cognitivo": {
      "motivo": "A pergunta delimita a configuração padrão. A resposta é sobre o comportamento usual do Windows, sem depender de ferramentas especiais.",
      "palavraCritica": "nomes válidos no Windows 10"
    },
    "comentario": {
      "resolucao": "C. CON, PRN e AUX são nomes associados a dispositivos no espaço de nomes do Windows. Na configuração comum do Explorador de Arquivos, eles não são aceitos como nomes de arquivos ou pastas. Acrescentar uma extensão comum, como no exemplo CON.txt, também não torna o nome válido nesse contexto.\n\nAlternativa por alternativa:\nA) Errada: Oculto é um atributo de exibição. A localização pode depender das opções de visualização e busca, sem tornar o item definitivamente invisível.\nB) Errada: O EFS é tecnologia associada a volumes NTFS que a suportam, conforme a edição. FAT32 não oferece essa criptografia de arquivos.\nC) Certa: A opção preserva a regra de nomes reservados na interface padrão. CON, PRN e AUX são exemplos clássicos documentados pela Microsoft.\nD) Errada: Copiar preserva o arquivo na origem. Mover faz com que ele passe ao destino após a operação, sem manter a mesma entrada no local inicial.\nE) Errada: O Windows 10 tem suporte nativo a pastas ZIP. O Explorador pode extrair arquivos desse formato sem programa de compactação externo.",
      "fundamento": "Microsoft Learn · Naming Files, Paths, and Namespaces e File Encryption\n\nA documentação inclui CON, PRN, AUX e NUL entre os nomes reservados. A restrição se distingue de caracteres proibidos, como a barra em nomes comuns, e de atributos de exibição, como Oculto. Cada regra responde a uma camada diferente da operação com arquivos.",
      "macete": "Separe nome, atributo e formato. CON diz respeito ao nome, Oculto à exibição, e ZIP ao formato de compactação.",
      "erroComum": "Interpretar a possibilidade de criptografar arquivos na unidade como característica do FAT32 troca os recursos dos sistemas de arquivos.",
      "comoBancaPensa": "A pergunta delimita a configuração padrão. A resposta é sobre o comportamento usual do Windows, sem depender de ferramentas especiais."
    }
  },
  {
    "id": "PCPE-55956",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Sistemas operacionais e aplicativos",
    "subassunto": "Atalhos para arquivos e aplicativos",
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
    "enunciado": "Um servidor público do Ministério da Fazenda utiliza um computador com Windows 10 no seu dia a dia. Durante o expediente, ele precisa realizar as seguintes operações:\n\n(I) copiar um arquivo da pasta Documentos para um pen drive sem removê-lo da origem;\n(II) mover um arquivo da Área de Trabalho para a pasta Downloads, utilizando apenas o teclado;\n(III) excluir permanentemente um arquivo sem enviá-lo para a Lixeira;\n(IV) encerrar à força um programa que parou de responder.\n\nAssinale a alternativa que apresenta, respectivamente, os procedimentos CORRETOS para realizar as operações (I), (II), (III) e (IV):",
    "alternativas": [
      "Ctrl+C e Ctrl+V; Ctrl+X, navegar até Downloads e Ctrl+V; Delete; Alt+F4.",
      "Ctrl+C e Ctrl+V; Ctrl+X, navegar até Downloads e Ctrl+V; Shift+Delete; Ctrl+Alt+Del → Gerenciador de Tarefas → Finalizar Tarefa.",
      "Ctrl+X e Ctrl+V; Ctrl+C, navegar até Downloads e Ctrl+V; Shift+Delete; Alt+F4.",
      "Ctrl+C e Ctrl+V; Ctrl+X, navegar até Downloads e Ctrl+V; Del+Shift; Windows+D → Gerenciador de Tarefas.",
      "Ctrl+C e Ctrl+V; Ctrl+X, navegar até Downloads e Ctrl+V; Shift+Delete; Windows+R → mstsc."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "procedimentos CORRETOS",
    "cognitivo": {
      "motivo": "O item mantém as etapas iniciais corretas em mais de uma opção. Os atalhos de exclusão e encerramento funcionam como filtro final.",
      "palavraCritica": "procedimentos CORRETOS"
    },
    "comentario": {
      "resolucao": "B. A sequência é copiar e colar, recortar e colar, excluir sem passar pela Lixeira e finalizar o programa pelo Gerenciador de Tarefas. No Windows 10, Ctrl + Alt + Del abre opções de segurança e permite escolher o Gerenciador, onde se seleciona a tarefa que travou.\n\nAlternativa por alternativa:\nA) Errada: As duas primeiras etapas estão corretas. Delete sozinho não força o descarte fora da Lixeira e Alt + F4 solicita o fechamento da janela, que pode não responder.\nB) Certa: Ctrl + C mantém a origem, Ctrl + X seguido de colar move, Shift + Delete ignora a Lixeira e o Gerenciador permite forçar o encerramento.\nC) Errada: A primeira etapa moveria o arquivo em vez de mantê-lo na origem. A segunda copiaria, sem cumprir a exigência de mover.\nD) Errada: As operações iniciais de arquivo estão corretas. Windows + D mostra ou oculta a área de trabalho e não dá acesso direto ao Gerenciador de Tarefas.\nE) Errada: As três primeiras etapas condizem com o pedido. O comando mstsc abre o cliente de Área de Trabalho Remota, sem encerrar o programa travado.",
      "fundamento": "Microsoft Support · Atalhos de teclado no Windows\n\nCtrl + C copia, Ctrl + X recorta e Ctrl + V cola no destino. Shift + Delete exclui o item da perspectiva da interface sem enviá-lo antes à Lixeira. Essa exclusão não equivale a sanitização segura da mídia. Ctrl + Shift + Esc seria outra forma de abrir diretamente o Gerenciador.",
      "macete": "Confira o efeito esperado de cada ação antes da tecla. Manter a origem, retirar da origem, ignorar a Lixeira, encerrar um processo.",
      "erroComum": "Dar Alt + F4 a um aplicativo que não responde pode apenas solicitar seu encerramento normal, sem produzir o efeito de finalizar a tarefa.",
      "comoBancaPensa": "O item mantém as etapas iniciais corretas em mais de uma opção. Os atalhos de exclusão e encerramento funcionam como filtro final."
    }
  },
  {
    "id": "PCPE-55537",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Sistemas operacionais e aplicativos",
    "subassunto": "Área de transferência, atalhos e arquivos",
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
    "enunciado": "Acerca de noções dos sistemas operacionais Windows e Linux — envolvendo arquivos, atalhos, área de trabalho e área de transferência —, assinale a alternativa correta.",
    "alternativas": [
      "A área de transferência (clipboard) é o local em que os arquivos excluídos ficam permanentemente armazenados, de onde podem ser restaurados.",
      "No Windows, os comandos Copiar (Ctrl+C) e Colar (Ctrl+V) utilizam a área de transferência como local de armazenamento temporário do conteúdo selecionado.",
      "Um atalho, ao ser excluído, provoca automaticamente a exclusão do arquivo ou programa original ao qual ele faz referência.",
      "No Linux, o sistema de arquivos é organizado por letras de unidade (C:, D:), da mesma forma que no Windows.",
      "A área de trabalho (desktop) e a área de transferência são o mesmo recurso, apenas com nomes diferentes."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "área de transferência",
    "cognitivo": {
      "motivo": "O item põe recursos com nomes familiares em sistemas diferentes. O efeito observável da ação resolve a questão melhor que a semelhança dos nomes.",
      "palavraCritica": "área de transferência"
    },
    "comentario": {
      "resolucao": "B. Depois de copiar uma seleção no Windows, a área de transferência mantém os dados ou as referências necessárias para colá-la em outro local. O tipo de conteúdo pode ser texto, imagem ou item de arquivo. A área de transferência é um recurso distinto da Lixeira e da área de trabalho.\n\nAlternativa por alternativa:\nA) Errada: A Lixeira pode guardar itens excluídos para restauração, conforme o local e a opção usada. A área de transferência serve às operações de copiar, recortar e colar.\nB) Certa: Copiar disponibiliza o conteúdo para uma colagem subsequente. No Explorador, a área de transferência pode guardar referências a arquivos selecionados.\nC) Errada: Um atalho aponta para um alvo. Excluir o próprio atalho remove essa referência e normalmente deixa o alvo no local original.\nD) Errada: O Linux apresenta uma hierarquia a partir de /. Outros sistemas de arquivos costumam aparecer montados em diretórios dessa árvore, sem depender de letras como C: ou D:.\nE) Errada: O desktop é o espaço visual da interface para janelas e ícones. A área de transferência guarda temporariamente o que pode ser colado.",
      "fundamento": "Microsoft Support · Atalhos de teclado no Windows · Linux Foundation, FHS 3.0\n\nCtrl + C copia a seleção e Ctrl + V insere ou replica seu conteúdo conforme o aplicativo. No Linux, a raiz da hierarquia de caminhos é /. Os pontos de montagem integram sistemas de arquivos locais ou remotos à árvore.",
      "macete": "Compare três ações. Copiar texto alimenta a área de transferência, excluir um item pode enviá-lo à Lixeira, e apagar um atalho remove um apontador.",
      "erroComum": "Imaginar que copiar um arquivo exige gravar todos os seus bytes na área de transferência confunde o conteúdo referenciado com o mecanismo de transferência.",
      "comoBancaPensa": "O item põe recursos com nomes familiares em sistemas diferentes. O efeito observável da ação resolve a questão melhor que a semelhança dos nomes."
    }
  },
  {
    "id": "PCPE-53980",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Sistemas operacionais e aplicativos",
    "subassunto": "Painel de Controle e impressora padrão",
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
    "enunciado": "Sobre o Painel de Controle do Windows 10, em sua configuração padrão e versão em português, assinale a alternativa correta.",
    "alternativas": [
      "O item \"Dispositivos e Impressoras\" do Painel de Controle permite definir qual impressora será utilizada como padrão pelo sistema operacional.",
      "O recurso \"Programas Padrão\" permite associar tipos de arquivo a aplicativos específicos, sendo essa configuração válida apenas para arquivos de imagem.",
      "O Painel de Controle foi completamente removido do Windows 10, sendo substituído integralmente pelo aplicativo Configurações.",
      "A opção \"Programas e Recursos\" permite apenas visualizar a lista de softwares instalados, sendo necessário acessar o aplicativo Configurações para realizar a desinstalação.",
      "O item \"Contas de Usuário\" do Painel de Controle permite apenas alterar a senha de contas locais, não sendo possível alterar o tipo de conta (Administrador ou Padrão)."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "Painel de Controle do Windows 10",
    "cognitivo": {
      "motivo": "Os distratores negam funções que o Windows 10 oferece ou atribuem a um recurso o papel de outro.",
      "palavraCritica": "Painel de Controle do Windows 10"
    },
    "comentario": {
      "resolucao": "A. A interface clássica de Dispositivos e Impressoras no Windows 10 permite escolher uma impressora como padrão. Em versões com o gerenciamento automático de impressora padrão ativado, pode ser preciso desativar esse gerenciamento para fixar a escolha manual. O Windows também oferece um caminho pelo aplicativo Configurações.\n\nAlternativa por alternativa:\nA) Certa: O item clássico permite escolher uma impressora padrão, observadas as opções de gerenciamento automático e diferenças de interface entre versões.\nB) Errada: Associações de arquivo podem ser feitas para vários tipos. Por exemplo, um navegador pode ser escolhido para páginas HTML, sem relação com arquivos de imagem.\nC) Errada: O Windows 10 preservou o Painel de Controle ao lado de Configurações, embora algumas funções tenham sido deslocadas ou redirecionadas.\nD) Errada: No fluxo clássico, Programas e Recursos oferece a ação Desinstalar para programas compatíveis. Configurações também oferece meios de remoção.\nE) Errada: Contas de Usuário permite alterar tipos de conta com as permissões apropriadas. A capacidade não se limita à alteração de senhas locais.",
      "fundamento": "Microsoft Support · Set a default printer in Windows e Uninstall or remove apps and programs\n\nA impressora padrão é a seleção inicial usada por aplicativos que recorrem à preferência do Windows, sem impedir a escolha de outra impressora na hora de imprimir. O caminho clássico e o caminho por Configurações podem coexistir ou redirecionar o usuário conforme a compilação.",
      "macete": "Agrupe os itens por objeto. Dispositivos organiza periféricos, Programas e Recursos trata de softwares instalados e Contas de Usuário trata de perfis.",
      "erroComum": "Supor que a existência da interface Configurações eliminou todos os recursos do Painel de Controle leva a rejeitar uma função ainda disponível no fluxo clássico.",
      "comoBancaPensa": "Os distratores negam funções que o Windows 10 oferece ou atribuem a um recurso o papel de outro."
    }
  },
  {
    "id": "PCPE-56418",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Sistemas operacionais e aplicativos",
    "subassunto": "Atalhos com a tecla Windows",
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
    "enunciado": "Relacione os atalhos de teclado do Windows 11 da coluna da esquerda com a respectiva funcionalidade da coluna da direita.\n\n(1) Windows + E          (A) Bloqueia a sessão do usuário.\n\n(2) Windows + L          (B) Abre o Explorador de Arquivos.\n\n(3) Windows + D          (C) Exibe a área de trabalho.\n\nAssinale a alternativa que apresenta a relação correta.\n\n(Obs.: o caractere + foi utilizado apenas para interpretação.)",
    "alternativas": [
      "1A - 2B - 3C",
      "1B - 2A - 3C",
      "1C - 2A - 3B",
      "1B - 2C - 3A"
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "Windows + E",
    "cognitivo": {
      "motivo": "Como as opções preservam pelo menos uma associação plausível, recuperar dois pares independentes já permite conferir a resposta inteira.",
      "palavraCritica": "Windows + E"
    },
    "comentario": {
      "resolucao": "B. Windows + E abre o Explorador de Arquivos, Windows + L bloqueia a sessão e Windows + D mostra a área de trabalho. A combinação esperada é 1B, 2A e 3C. Mostrar o desktop ou bloquear a sessão não encerra por si só os aplicativos em execução.\n\nAlternativa por alternativa:\nA) Errada: A função de D está correta. A alternativa troca E, que abre o Explorador, com L, que bloqueia o acesso à sessão.\nB) Certa: O pareamento é completo. E abre o Explorador, L bloqueia a sessão e D alterna a exibição da área de trabalho.\nC) Errada: L foi associado corretamente. Mostrar o desktop compete a D, enquanto abrir o Explorador compete a E.\nD) Errada: E foi associado corretamente. A opção troca a função de L, que é bloquear, pela de D, que é mostrar a área de trabalho.",
      "fundamento": "Microsoft Support · Atalhos de teclado no Windows\n\nNos atalhos com a tecla Windows, E aciona o File Explorer, L aciona o bloqueio e D mostra ou oculta o desktop. Após o bloqueio, os aplicativos podem continuar abertos e o retorno à sessão requer desbloqueio.",
      "macete": "Use as iniciais em inglês. Explorer, lock e desktop. Depois leia a sequência das letras A, B e C na ordem dos números.",
      "erroComum": "Recordar as três funções mas responder na ordem da coluna direita troca a correspondência. Mantenha os números do comando como guia.",
      "comoBancaPensa": "Como as opções preservam pelo menos uma associação plausível, recuperar dois pares independentes já permite conferir a resposta inteira."
    }
  },
  {
    "id": "PCPE-56528",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Sistemas operacionais e aplicativos",
    "subassunto": "Layouts de Ajuste no Windows 11",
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
    "enunciado": "Durante o plantão, um servidor precisa manter abertas, lado a lado na mesma tela, a janela de um relatório e a janela do navegador. No Windows 11, ao posicionar o ponteiro do mouse sobre o botão Maximizar de uma janela, é exibido um pequeno painel com sugestões de disposição das janelas.\n\nAssinale a alternativa que apresenta o nome desse recurso do Windows 11.",
    "alternativas": [
      "Gerenciador de Tarefas.",
      "Área de Trabalho Remota.",
      "Layouts de Ajuste.",
      "Windows Hello.",
      "Explorador de Arquivos."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "botão Maximizar",
    "cognitivo": {
      "motivo": "A posição do ponteiro e a finalidade de manter duas janelas lado a lado identificam a função sem exigir um nome em inglês.",
      "palavraCritica": "botão Maximizar"
    },
    "comentario": {
      "resolucao": "C. O menu que aparece ao passar sobre Maximizar é dos Layouts de Ajuste. Ele oferece divisões da tela. Ao escolher uma região para o relatório, o sistema pode sugerir outra janela para preencher o espaço restante, tornando possível organizar relatório e navegador lado a lado.\n\nAlternativa por alternativa:\nA) Errada: O Gerenciador de Tarefas mostra aplicativos, processos e recursos. O painel descrito é um controle de organização de janelas.\nB) Errada: Área de Trabalho Remota permite acessar uma sessão em outro computador. O cenário só reorganiza janelas locais na mesma tela.\nC) Certa: Layouts de Ajuste apresenta arranjos prontos e permite encaixar a janela em uma das regiões no Windows 11.\nD) Errada: Windows Hello trata de autenticação com opções como PIN e biometria. Não organiza janelas abertas.\nE) Errada: O Explorador gerencia arquivos e pastas. Uma de suas janelas pode ser encaixada, mas o recurso pertence ao sistema de janelas.",
      "fundamento": "Microsoft Support · Snap Your Windows\n\nNo Windows 11, o menu Snap Layouts pode ser exibido ao passar sobre Maximizar ou usar Windows + Z. A quantidade de arranjos disponíveis varia com fatores como a área de tela e o suporte da janela. Snap Assist pode sugerir uma janela para completar o layout.",
      "macete": "Associe a pista visual ao atalho. Maximizar mostra os arranjos e Windows + Z oferece acesso ao mesmo tipo de seleção.",
      "erroComum": "Confundir encaixar uma janela com mover arquivos do Explorador troca a operação da interface pelo aplicativo que aparece nela.",
      "comoBancaPensa": "A posição do ponteiro e a finalidade de manter duas janelas lado a lado identificam a função sem exigir um nome em inglês."
    }
  },
  {
    "id": "PCPE-61227",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Sistemas operacionais e aplicativos",
    "subassunto": "Atalhos no Windows e no Office",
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
    "enunciado": "No que se refere a teclas de atalho no Windows e no Office, assinale a opção correta.",
    "alternativas": [
      "No Windows, a combinação Ctrl + L bloqueia a sessão do usuário e exibe a tela de entrada, sem encerrar os programas em execução.",
      "No Microsoft Excel, a tecla F2 recalcula todas as fórmulas da pasta de trabalho, função também obtida pela combinação Ctrl + F9.",
      "A tecla Print Screen envia a imagem da tela diretamente à impressora padrão, o que dispensa o uso de programa de edição de imagem.",
      "No Windows, o atalho Alt + Tab minimiza de uma só vez todas as janelas abertas e exibe ao usuário a área de trabalho do sistema.",
      "No Windows, o atalho Win + L bloqueia a sessão do usuário, e a tecla Alt exibe as letras de acesso da faixa de opções do Office."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "teclas de atalho no Windows e no Office",
    "cognitivo": {
      "motivo": "A questão combina funções de sistemas diferentes numa mesma alternativa. Confirme as duas metades antes de escolher.",
      "palavraCritica": "teclas de atalho no Windows e no Office"
    },
    "comentario": {
      "resolucao": "E. A tecla Windows com L bloqueia a sessão. Em aplicativos do Office para Windows que usam faixa de opções, pressionar Alt exibe as dicas de teclas para navegar na faixa. A alternativa combina corretamente um atalho do sistema com um recurso da interface dos aplicativos.\n\nAlternativa por alternativa:\nA) Errada: O modificador correto é Windows. Ctrl + L varia conforme o aplicativo e pode selecionar a barra de endereços em certos programas.\nB) Errada: F2 edita a célula ativa. F9 recalcula fórmulas conforme o modo de cálculo, e Ctrl + Alt + F9 força o cálculo de todas as fórmulas das pastas abertas.\nC) Errada: Print Screen captura a tela ou pode abrir o recorte conforme a configuração do Windows. O nome da tecla não determina envio direto a uma impressora.\nD) Errada: Alt + Tab alterna entre janelas ou aplicativos. Windows + D mostra a área de trabalho e é o comando que a alternativa descreve.\nE) Certa: Windows + L protege a sessão pelo bloqueio. Alt dá acesso por teclado aos comandos da faixa de opções nas interfaces compatíveis do Office.",
      "fundamento": "Microsoft Support · Atalhos no Windows e no Excel\n\nEm Excel para Windows, F2 inicia a edição da célula ativa. Para navegar pela faixa de opções, Alt exibe dicas de teclas. No sistema, Windows + L bloqueia e Alt + Tab alterna janelas. Os comandos atuam em níveis diferentes, aplicativo ou sistema.",
      "macete": "Diga primeiro o que o atalho deve controlar. Se for a sessão, pense no Windows. Se for uma célula ou a faixa, pense no aplicativo.",
      "erroComum": "Trocar Windows por Ctrl porque a letra L continua presente muda o comando. A tecla modificadora faz parte da identidade do atalho.",
      "comoBancaPensa": "A questão combina funções de sistemas diferentes numa mesma alternativa. Confirme as duas metades antes de escolher."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE241);
