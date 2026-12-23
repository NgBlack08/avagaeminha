/* QuestLab v2 · PC-PE · Lote 358 · Informática
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE358 = [
  {
    "id": "PCPE-59828",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Firewall e antivírus",
    "subassunto": "Papel de cada ferramenta",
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
    "enunciado": "Acerca dos agentes de segurança empregados na proteção de redes e de dispositivos, assinale a alternativa correta.",
    "alternativas": [
      "O firewall controla o tráfego de rede com base em regras de endereço, porta e protocolo, mas não substitui o antivírus, que atua sobre arquivos e processos maliciosos presentes no dispositivo.",
      "O antivírus dispensa atualizações periódicas, pois a detecção é feita exclusivamente por análise de comportamento, técnica que independe de qualquer base de assinaturas.",
      "O firewall do sistema operacional atua apenas sobre o tráfego de entrada, sendo tecnicamente impossível restringir as conexões de saída iniciadas por programas instalados.",
      "A autenticação multifator consiste em exigir duas senhas distintas do usuário, ambas pertencentes ao fator de conhecimento, o que dobra a segurança do processo de acesso.",
      "O IDS bloqueia automaticamente o tráfego considerado suspeito, ao passo que o IPS apenas registra os eventos observados e emite alertas ao administrador."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "proteção de redes e de dispositivos",
    "cognitivo": {
      "motivo": "O item troca papéis de ferramentas parecidas para testar as fronteiras entre elas.",
      "palavraCritica": "proteção de redes e de dispositivos"
    },
    "comentario": {
      "resolucao": "A. Firewall filtra conexões por endereço, porta e protocolo; o antivírus examina arquivos e processos no dispositivo, e um não substitui o outro.\n\nAlternativa por alternativa:\nA) Certa: Correta: descreve a filtragem do firewall e a análise de arquivos pelo antivírus.\nB) Errada: Errada: assinaturas precisam de atualização, mesmo quando há análise de comportamento.\nC) Errada: Errada: o firewall do sistema também pode criar regras para bloquear tráfego de saída.\nD) Errada: Errada: duas senhas são do mesmo fator, o conhecimento; não há múltiplos fatores.\nE) Errada: Errada: as funções estão invertidas; o IDS alerta, e o IPS bloqueia.",
      "fundamento": "Defesa em camadas\n\nSegurança de estações e redes usa camadas complementares. O firewall decide quais conexões passam; o antivírus procura código malicioso, por assinatura, heurística e comportamento; o IDS observa e alerta, enquanto o IPS intervém em linha e bloqueia. A autenticação multifator exige fatores diferentes: saber, ter ou ser.",
      "macete": "Firewall: trânsito; antivírus: arquivo; IDS avisa, IPS age.",
      "erroComum": "Acreditar que uma ferramenta elimina a necessidade das demais.",
      "comoBancaPensa": "O item troca papéis de ferramentas parecidas para testar as fronteiras entre elas."
    }
  },
  {
    "id": "PCPE-61383",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Pragas virtuais",
    "subassunto": "Ransomware e becape",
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
    "enunciado": "Acerca de procedimentos de segurança, de pragas virtuais e de aplicativos de segurança, assinale a opção correta.",
    "alternativas": [
      "O ransomware cifra os arquivos da vítima e exige pagamento de resgate pela chave de decifração, tendo no becape íntegro e isolado a principal medida de recuperação.",
      "O worm depende da execução de um arquivo hospedeiro pelo usuário para se propagar, ao contrário do vírus, que se replica sozinho e se dissemina pela rede.",
      "O phishing é o programa espião instalado no equipamento da vítima para registrar as teclas digitadas, motivo pelo qual ele é classificado como um tipo de spyware.",
      "O firewall pessoal examina os arquivos gravados no disco e remove os códigos maliciosos encontrados, o que dispensa a instalação de um programa antivírus.",
      "A sincronização automática de pastas em serviço de nuvem equivale a um becape, pois preserva as versões anteriores de cada arquivo por prazo indeterminado."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "procedimentos de segurança, de pragas virtuais",
    "cognitivo": {
      "motivo": "Uma alternativa certa acompanha trocas clássicas entre worm, vírus, phishing e spyware.",
      "palavraCritica": "procedimentos de segurança, de pragas virtuais"
    },
    "comentario": {
      "resolucao": "A. O ransomware cifra arquivos e cobra resgate; um becape íntegro e isolado permite recuperar os dados sem pagar.\n\nAlternativa por alternativa:\nA) Certa: Correta: descreve o sequestro por criptografia e a recuperação por cópia isolada.\nB) Errada: Errada: inverte os conceitos; o worm se propaga sozinho, e o vírus depende do hospedeiro.\nC) Errada: Errada: phishing é isca por mensagem enganosa; o que registra teclas é o keylogger.\nD) Errada: Errada: o firewall filtra conexões e não remove códigos gravados no disco.\nE) Errada: Errada: a sincronização replica alterações e exclusões; não equivale a becape com versões permanentes.",
      "fundamento": "Resposta a ransomware\n\nA principal defesa de recuperação é a cópia de segurança mantida desconectada ou imutável, pois o código malicioso tenta cifrar tudo o que alcança, inclusive unidades de rede e pastas sincronizadas. Atualizar sistemas e controlar privilégios reduzem a chance de infecção, mas não dispensam o becape testado.",
      "macete": "Becape isolado é o que salva quando os arquivos são cifrados.",
      "erroComum": "Tratar pasta sincronizada em nuvem como cópia de segurança completa.",
      "comoBancaPensa": "Uma alternativa certa acompanha trocas clássicas entre worm, vírus, phishing e spyware."
    }
  },
  {
    "id": "PCPE-56431",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Firewall e antivírus",
    "subassunto": "Definição de firewall",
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
    "enunciado": "Em uma repartição pública, foi instalado um mecanismo de segurança responsável por controlar o tráfego entre a rede interna e a Internet, permitindo ou bloqueando conexões conforme regras previamente definidas pelo administrador.\n\nAssinale a alternativa que apresenta o nome desse mecanismo.",
    "alternativas": [
      "Firewall.",
      "Antivírus.",
      "Cookie.",
      "Navegador."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "controlar o tráfego entre a rede interna e a Internet",
    "cognitivo": {
      "motivo": "Questão direta de conceito, com distratores de outras funções do computador.",
      "palavraCritica": "controlar o tráfego entre a rede interna e a Internet"
    },
    "comentario": {
      "resolucao": "A. O mecanismo que permite ou bloqueia conexões entre a rede interna e a Internet, segundo regras, é o firewall.\n\nAlternativa por alternativa:\nA) Certa: Correta: o firewall aplica regras ao tráfego entre redes.\nB) Errada: Errada: o antivírus procura código malicioso em arquivos e processos, não governa o tráfego.\nC) Errada: Errada: cookie é um pequeno arquivo de dados guardado pelo navegador, sem função de filtro.\nD) Errada: Errada: o navegador serve para acessar páginas, não para impor regras de rede.",
      "fundamento": "Barreira de rede\n\nO firewall fica no ponto de passagem entre redes com níveis de confiança diferentes, ou na própria máquina, e compara cada conexão com a política definida pelo administrador. Pode ser implementado em equipamento dedicado, em roteador ou em programa, e seus registros ajudam a detectar tentativas de acesso indevidas. O que não está liberado costuma ser negado por padrão.",
      "macete": "Regras de tráfego entre redes: firewall.",
      "erroComum": "Confundir o filtro de conexões com a proteção contra arquivos infectados.",
      "comoBancaPensa": "Questão direta de conceito, com distratores de outras funções do computador."
    }
  },
  {
    "id": "PCPE-61095",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Firewall e antivírus",
    "subassunto": "Filtro de pacotes",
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
    "enunciado": "O firewall é um dos principais mecanismos de proteção de computadores e redes. Sobre esse recurso, assinale a alternativa correta.",
    "alternativas": [
      "O firewall é um tipo de antivírus capaz de localizar e remover códigos maliciosos já instalados no computador.",
      "O firewall atua apenas sobre o tráfego de entrada, não sendo capaz de bloquear conexões de saída iniciadas pelo próprio computador.",
      "Com o firewall ativado, dispensa-se o uso de antivírus, pois ele impede qualquer tipo de ataque, inclusive o phishing.",
      "O firewall do tipo filtro de pacotes stateless analisa cada pacote isoladamente, com base em informações como endereços IP, portas e protocolo.",
      "O Firewall do Windows só pode ser ativado quando o computador está conectado a uma rede pública."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "principais mecanismos de proteção",
    "cognitivo": {
      "motivo": "O item certo usa termo técnico, e os errados exageram o poder do firewall.",
      "palavraCritica": "principais mecanismos de proteção"
    },
    "comentario": {
      "resolucao": "D. O filtro stateless decide cada pacote isoladamente, olhando endereços IP, portas e protocolo, sem acompanhar o estado da conexão.\n\nAlternativa por alternativa:\nA) Errada: Errada: firewall não é antivírus nem remove códigos já instalados.\nB) Errada: Errada: é possível filtrar tanto o tráfego de entrada quanto o de saída.\nC) Errada: Errada: o firewall não impede todo ataque, e o phishing depende muito do usuário.\nD) Certa: Correta: descreve o filtro de pacotes sem estado.\nE) Errada: Errada: o Firewall do Windows atua em redes de domínio, privadas e públicas.",
      "fundamento": "Stateless e stateful\n\nO filtro sem estado é simples e rápido: cada pacote é comparado com as regras, sem memória dos anteriores. Já o filtro com estado mantém uma tabela das conexões e aceita respostas legítimas sem regra específica. Firewalls de aplicação vão além e examinam o conteúdo do protocolo, como o HTTP.",
      "macete": "Stateless olha um pacote; stateful acompanha a conversa.",
      "erroComum": "Atribuir ao filtro de pacotes a capacidade de ler o conteúdo das mensagens.",
      "comoBancaPensa": "O item certo usa termo técnico, e os errados exageram o poder do firewall."
    }
  },
  {
    "id": "PCPE-66765",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Firewall e antivírus",
    "subassunto": "Windows 11",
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
    "enunciado": "Acerca dos programas antivírus e do firewall, utilizados na proteção de estações de trabalho com o sistema operacional Windows 11, assinale a opção correta.",
    "alternativas": [
      "O firewall é o programa responsável por remover arquivos infectados por vírus, substituindo integralmente o antivírus nas estações de trabalho protegidas.",
      "O Microsoft Defender Antivírus é desativado de forma permanente sempre que o Firewall do Windows está ativo, o que evita conflitos entre as duas ferramentas.",
      "O firewall controla o tráfego de rede de entrada e de saída com base em regras e pode bloquear conexões não autorizadas, mas não substitui o antivírus na detecção de arquivos maliciosos.",
      "A detecção por assinatura, utilizada pelos antivírus, identifica qualquer malware inédito, ainda não catalogado, o que dispensa atualizações periódicas da ferramenta.",
      "A quarentena consiste na exclusão definitiva e irreversível do arquivo suspeito, sem que exista possibilidade de restauração do arquivo pelo usuário."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "estações de trabalho com o sistema operacional Windows 11",
    "cognitivo": {
      "motivo": "As erradas usam termos absolutos, como qualquer e permanente, que denunciam o erro.",
      "palavraCritica": "estações de trabalho com o sistema operacional Windows 11"
    },
    "comentario": {
      "resolucao": "C. No Windows 11, o firewall controla conexões de entrada e saída, e a proteção contra arquivos maliciosos continua sendo do antivírus.\n\nAlternativa por alternativa:\nA) Errada: Errada: o firewall não remove arquivos infectados nem substitui o antivírus.\nB) Errada: Errada: o Defender Antivírus e o Firewall do Windows funcionam em conjunto.\nC) Certa: Correta: separa corretamente o controle de tráfego da detecção de arquivos.\nD) Errada: Errada: a assinatura só reconhece o que já foi catalogado e exige atualização.\nE) Errada: Errada: a quarentena isola o arquivo, que pode ser restaurado em caso de falso positivo.",
      "fundamento": "Segurança no Windows\n\nA Segurança do Windows reúne proteção contra vírus e ameaças, com o Microsoft Defender Antivírus, e proteção de firewall e rede, com perfis de domínio, rede privada e pública. O antivírus combina assinaturas, heurística e proteção em nuvem. A quarentena impede a execução do arquivo sem apagá-lo de imediato. O perfil público, mais restritivo, convém a redes desconhecidas, como as de aeroportos e cafés.",
      "macete": "Quarentena isola, não apaga.",
      "erroComum": "Achar que detecção por assinatura pega qualquer ameaça inédita.",
      "comoBancaPensa": "As erradas usam termos absolutos, como qualquer e permanente, que denunciam o erro."
    }
  },
  {
    "id": "PCPE-68154",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Firewall e antivírus",
    "subassunto": "Definição",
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
    "enunciado": "Em uma rede corporativa, o recurso de segurança que tem como função principal controlar o tráfego que entra e sai da rede ou do computador, permitindo ou bloqueando conexões de acordo com um conjunto de regras previamente definidas, é denominado:",
    "alternativas": [
      "antivírus.",
      "firewall.",
      "backup.",
      "criptografia.",
      "spyware."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "controlar o tráfego que entra e sai",
    "cognitivo": {
      "motivo": "Questão de definição, em que o verbo controlar indica a resposta.",
      "palavraCritica": "controlar o tráfego que entra e sai"
    },
    "comentario": {
      "resolucao": "B. A função de controlar o tráfego de entrada e saída segundo regras é do firewall.\n\nAlternativa por alternativa:\nA) Errada: Errada: o antivírus detecta códigos maliciosos, não filtra o tráfego por regras.\nB) Certa: Correta: é a definição de firewall.\nC) Errada: Errada: backup é cópia de segurança para restauração de dados.\nD) Errada: Errada: criptografia protege o sigilo dos dados, sem decidir quais conexões passam.\nE) Errada: Errada: spyware é programa malicioso de espionagem, o oposto de uma proteção.",
      "fundamento": "Controles de segurança\n\nCada controle protege uma propriedade distinta: o firewall restringe o acesso pela rede, a criptografia garante confidencialidade, o becape sustenta a disponibilidade e o antivírus combate códigos maliciosos. Associar a descrição ao verbo principal ajuda: filtrar, cifrar, copiar ou detectar.",
      "macete": "Filtrar conexões por regras é firewall.",
      "erroComum": "Escolher criptografia por associar qualquer proteção ao sigilo.",
      "comoBancaPensa": "Questão de definição, em que o verbo controlar indica a resposta."
    }
  },
  {
    "id": "PCPE-54260",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Autenticação e auditoria",
    "subassunto": "Trilhas de auditoria",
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
    "enunciado": "Uma organização deseja implementar um mecanismo de segurança que registre, de forma detalhada, todas as ações realizadas por cada usuário em seus sistemas críticos, permitindo, posteriormente, a reconstituição de eventos em caso de incidente de segurança.\n\nAssinale a opção que indica o mecanismo de segurança da informação adequado a essa finalidade.",
    "alternativas": [
      "Criptografia simétrica.",
      "Registro de logs e trilhas de auditoria.",
      "Firewall de aplicação.",
      "Backup incremental.",
      "Autenticação multifator."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "reconstituição de eventos",
    "cognitivo": {
      "motivo": "A palavra reconstituição aponta diretamente para o registro de eventos.",
      "palavraCritica": "reconstituição de eventos"
    },
    "comentario": {
      "resolucao": "B. Registrar ações de cada usuário e permitir reconstituir eventos é a função dos logs e das trilhas de auditoria.\n\nAlternativa por alternativa:\nA) Errada: Errada: a criptografia simétrica protege o sigilo, mas não registra ações.\nB) Certa: Correta: logs e trilhas permitem saber quem fez o quê, quando e onde.\nC) Errada: Errada: o firewall de aplicação filtra requisições; não é o registro de todas as ações do usuário.\nD) Errada: Errada: o becape incremental copia alterações, sem atribuir ações a usuários.\nE) Errada: Errada: a autenticação multifator confirma a identidade no acesso, sem registrar o que foi feito.",
      "fundamento": "Responsabilização\n\nTrilhas de auditoria sustentam a responsabilização e a investigação de incidentes. Para servirem de prova, devem registrar identidade, data, hora, origem e operação, ser protegidas contra alteração, ter relógios sincronizados e ser guardadas pelo prazo definido na política da organização. Centralizar os registros em servidor separado reduz o risco de um invasor apagá-los.",
      "macete": "Saber quem fez o quê pede log protegido.",
      "erroComum": "Pensar que autenticar o usuário já registra tudo o que ele fará.",
      "comoBancaPensa": "A palavra reconstituição aponta diretamente para o registro de eventos."
    }
  },
  {
    "id": "PCPE-56400",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Autenticação e auditoria",
    "subassunto": "Segundo fator",
    "concurso": "PCPE",
    "cargo": [
      "Agente",
      "Escrivão"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "CE",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "A autenticação em duas etapas acrescenta, à senha, um segundo fator de verificação, como o código temporário gerado em aplicativo autenticador, de modo que o conhecimento isolado da senha deixa de ser suficiente para o acesso à conta do usuário.",
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "A autenticação em duas etapas",
    "cognitivo": {
      "motivo": "O texto afirma apenas que a senha isolada deixa de bastar, o que é verdadeiro.",
      "palavraCritica": "A autenticação em duas etapas"
    },
    "comentario": {
      "resolucao": "Certo. Item certo: com o segundo fator, como o código do aplicativo autenticador, saber a senha não basta para entrar.\n\nAnálise do item:\nCerto. A autenticação em duas etapas soma à senha uma segunda verificação, normalmente algo que o usuário possui, como o celular com o aplicativo que gera códigos temporários. Assim, quem descobrir somente a senha não conclui o acesso. Isso não torna a conta invulnerável: o usuário ainda pode ser enganado por páginas falsas que capturam o código na hora.",
      "fundamento": "Fatores de autenticação\n\nOs fatores clássicos são conhecimento (senha, PIN), posse (celular, chave física) e característica pessoal (biometria). O ganho vem de combinar categorias diferentes. O código de uso único muda em curtos intervalos, o que dificulta a reutilização por quem o observe.",
      "macete": "Senha mais posse: só a senha não entra.",
      "erroComum": "Julgar errado por achar que o item promete segurança absoluta.",
      "comoBancaPensa": "O texto afirma apenas que a senha isolada deixa de bastar, o que é verdadeiro."
    },
    "textoApoio": "A respeito de segurança da informação, julgue o item a seguir."
  },
  {
    "id": "PCPE-59052",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Autenticação e auditoria",
    "subassunto": "Fatores distintos",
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
    "enunciado": "Um sistema de consulta a bases de dados sensíveis exige a adoção de controles de acesso compatíveis com a criticidade das informações tratadas. Sobre autenticação, controle de acesso e registros de auditoria, assinale a alternativa correta.",
    "alternativas": [
      "A exigência de senha seguida de PIN configura autenticação multifator, pois são solicitadas duas credenciais diferentes ao mesmo usuário.",
      "A autenticação multifator combina fatores de categorias distintas — algo que o usuário sabe, algo que o usuário possui e algo que o usuário é —, elevando a segurança em relação ao uso isolado de senha.",
      "Os registros de auditoria devem permanecer editáveis pelos usuários do sistema, de modo que eventuais equívocos de digitação possam ser corrigidos diretamente nas trilhas geradas.",
      "O princípio do menor privilégio recomenda conceder a cada usuário o maior conjunto possível de permissões, evitando interrupções decorrentes de solicitações de acesso durante a rotina de trabalho.",
      "Diante de um incidente de segurança, a primeira providência recomendada é a formatação imediata dos equipamentos envolvidos, a fim de eliminar rapidamente qualquer vestígio do código malicioso."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "controles de acesso compatíveis",
    "cognitivo": {
      "motivo": "Os distratores invertem boas práticas conhecidas, como o menor privilégio.",
      "palavraCritica": "controles de acesso compatíveis"
    },
    "comentario": {
      "resolucao": "B. A autenticação multifator combina fatores de categorias diferentes, como saber, possuir e ser.\n\nAlternativa por alternativa:\nA) Errada: Errada: senha e PIN são duas coisas que o usuário sabe; o fator é um só.\nB) Certa: Correta: descreve a combinação de categorias distintas de autenticação.\nC) Errada: Errada: registros de auditoria devem ser protegidos contra alteração.\nD) Errada: Errada: o menor privilégio concede só o necessário à função.\nE) Errada: Errada: formatar de imediato destrói evidências; primeiro se contém e se preserva.",
      "fundamento": "Controle de acesso e incidentes\n\nAlém da autenticação forte, o controle de acesso aplica o menor privilégio e a separação de funções, e os registros precisam ser íntegros. Diante de um incidente, a resposta segue etapas: identificar, conter, preservar evidências, erradicar e recuperar, com lições aprendidas ao final.",
      "macete": "Multifator exige categorias diferentes, não duas senhas.",
      "erroComum": "Contar o número de credenciais em vez de olhar a categoria de cada uma.",
      "comoBancaPensa": "Os distratores invertem boas práticas conhecidas, como o menor privilégio."
    }
  },
  {
    "id": "PCPE-54149",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Criminologia digital",
    "subassunto": "Perfil e vitimização",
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
    "enunciado": "Estudos de criminologia digital têm buscado traçar o perfil do criminoso cibernético e identificar os fatores associados à vitimização digital de usuários da internet.\n\nAssinale a opção correta acerca desse tema.",
    "alternativas": [
      "O perfil do criminoso cibernético é homogêneo, restringindo-se exclusivamente a indivíduos com elevado conhecimento técnico em programação e redes de computadores.",
      "A vitimização digital independe de qualquer comportamento do usuário na internet, sendo determinada exclusivamente por fatores externos alheios à exposição de dados pessoais.",
      "Fatores como a exposição excessiva de informações pessoais em redes sociais e a adoção de comportamentos de risco online estão associados a maior vitimização digital, ao passo que o perfil do criminoso cibernético é heterogêneo, variando desde indivíduos com elevado conhecimento técnico até aqueles que utilizam ferramentas prontas, sem domínio técnico aprofundado.",
      "A dark web constitui o único ambiente digital criminógeno relevante para o estudo da criminologia digital, não havendo outros ambientes a serem considerados nessa análise.",
      "A preservação de evidências digitais é irrelevante para a elucidação de crimes cibernéticos, bastando o depoimento da vítima para a responsabilização do agressor."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "Estudos de criminologia digital",
    "cognitivo": {
      "motivo": "Só a opção equilibrada evita palavras como exclusivamente e único.",
      "palavraCritica": "Estudos de criminologia digital"
    },
    "comentario": {
      "resolucao": "C. O perfil dos autores é variado, e a exposição de dados e os comportamentos de risco aumentam a chance de vitimização.\n\nAlternativa por alternativa:\nA) Errada: Errada: há autores sem domínio técnico que usam ferramentas prontas.\nB) Errada: Errada: o comportamento do usuário influencia o risco, embora não o torne culpado.\nC) Certa: Correta: associa exposição e risco à vitimização e reconhece perfis heterogêneos.\nD) Errada: Errada: redes sociais, mensageiros e fóruns abertos também são ambientes relevantes.\nE) Errada: Errada: a preservação de evidências digitais é essencial à apuração.",
      "fundamento": "Fatores de risco e perfil\n\nA criminologia digital adapta a teoria das atividades rotineiras: há risco quando um ofensor motivado encontra um alvo exposto sem proteção adequada. Identificar fatores de vitimização orienta a prevenção, sem transferir a responsabilidade à vítima. A prova digital exige coleta e cadeia de custódia cuidadosas.",
      "macete": "Perfil heterogêneo e exposição aumentam o risco.",
      "erroComum": "Imaginar o criminoso cibernético sempre como um especialista.",
      "comoBancaPensa": "Só a opção equilibrada evita palavras como exclusivamente e único."
    }
  },
  {
    "id": "PCPE-54263",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Pragas virtuais",
    "subassunto": "Phishing",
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
    "enunciado": "Um usuário recebeu um e-mail que aparentava ser de seu banco, solicitando a atualização urgente de seus dados cadastrais por meio de um link. Ao clicar no link, o usuário foi direcionado a uma página muito semelhante ao sítio oficial do banco, onde inseriu seus dados de acesso, os quais foram capturados por criminosos.\n\nAssinale a opção que classifica corretamente o golpe sofrido pelo usuário.",
    "alternativas": [
      "Ransomware, pois o objetivo do golpe foi bloquear o acesso à conta bancária do usuário.",
      "Phishing, pois o golpista se passou por uma instituição confiável para induzir o usuário a fornecer dados sensíveis.",
      "Ataque de negação de serviço, pois o objetivo foi indisponibilizar o acesso ao sítio do banco.",
      "Spyware, pois o golpe dependeu da instalação prévia de um programa espião no dispositivo do usuário.",
      "Worm, pois o golpe se propagou automaticamente para os contatos do usuário sem qualquer ação de sua parte."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "aparentava ser de seu banco",
    "cognitivo": {
      "motivo": "O enunciado narra o passo a passo do golpe, e basta nomeá-lo.",
      "palavraCritica": "aparentava ser de seu banco"
    },
    "comentario": {
      "resolucao": "B. O e-mail falso que se passa pelo banco e leva a uma página imitada para capturar credenciais é phishing.\n\nAlternativa por alternativa:\nA) Errada: Errada: ransomware cifra ou bloqueia arquivos e exige resgate.\nB) Certa: Correta: há impersonação de instituição para obter dados sensíveis.\nC) Errada: Errada: negação de serviço torna um recurso indisponível, sem coletar senhas.\nD) Errada: Errada: o golpe não dependeu de programa espião instalado antes.\nE) Errada: Errada: não houve propagação automática; o usuário clicou no link.",
      "fundamento": "Engenharia social\n\nO phishing explora confiança e urgência, por mensagem que imita instituições, com link para página falsa. Variações conhecidas são o spear phishing, dirigido a alvo específico, o smishing, por SMS, e o vishing, por voz. A proteção está em conferir o endereço e não usar links recebidos para acessar contas.",
      "macete": "Banco falso que pede dados: phishing.",
      "erroComum": "Confundir a página imitada com programa espião instalado.",
      "comoBancaPensa": "O enunciado narra o passo a passo do golpe, e basta nomeá-lo."
    }
  },
  {
    "id": "PCPE-54608",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Pragas virtuais",
    "subassunto": "Worm",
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
    "enunciado": "A respeito dos códigos maliciosos (malwares) e de suas principais características, assinale a alternativa correta.",
    "alternativas": [
      "O worm é um código malicioso capaz de se autorreplicar e se propagar automaticamente pela rede, sem depender de um arquivo hospedeiro.",
      "O cavalo de Troia (trojan) caracteriza-se por se autorreplicar automaticamente, assim como um vírus de computador.",
      "O ransomware tem como principal finalidade a exibição de propagandas indesejadas na tela do usuário.",
      "O spyware é um programa cuja função é proteger o computador contra invasões externas.",
      "O vírus de computador dispensa qualquer arquivo ou programa hospedeiro para infectar o sistema."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "códigos maliciosos (malwares)",
    "cognitivo": {
      "motivo": "Cada errada atribui a uma praga o traço de outra.",
      "palavraCritica": "códigos maliciosos (malwares)"
    },
    "comentario": {
      "resolucao": "A. O worm se replica e se espalha pela rede sozinho, sem precisar de arquivo hospedeiro.\n\nAlternativa por alternativa:\nA) Certa: Correta: descreve a autorreplicação autônoma do worm.\nB) Errada: Errada: o cavalo de Troia se disfarça de programa legítimo e, em regra, não se replica.\nC) Errada: Errada: a exibição de propagandas é própria do adware; o ransomware cobra resgate.\nD) Errada: Errada: spyware monitora e coleta informações do usuário, não o protege.\nE) Errada: Errada: o vírus precisa de um hospedeiro para se anexar e propagar.",
      "fundamento": "Classificação de malware\n\nMalware é o gênero de todo programa feito para causar dano. O que separa vírus e worm é o hospedeiro: o vírus se insere em arquivos ou programas e depende de sua execução, enquanto o worm é um programa autônomo que explora falhas e se propaga. O trojan engana pelo disfarce. Spyware coleta dados, adware exibe anúncios e ransomware sequestra arquivos.",
      "macete": "Worm anda sozinho; vírus precisa de carona.",
      "erroComum": "Trocar as características de vírus e worm, pegadinha recorrente.",
      "comoBancaPensa": "Cada errada atribui a uma praga o traço de outra."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE358);
