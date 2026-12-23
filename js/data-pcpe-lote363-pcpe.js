/* QuestLab v2 · PC-PE · Lote 363 · Informática
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE363 = [
  {
    "id": "PCPE-55553",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Códigos maliciosos",
    "subassunto": "Ransomware",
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
    "enunciado": "A respeito dos códigos maliciosos (malware) e de suas características, assinale a alternativa correta.",
    "alternativas": [
      "O worm é um malware que depende de um arquivo hospedeiro e da ação do usuário para se propagar, não conseguindo se replicar de forma autônoma.",
      "O ransomware é um código malicioso que restringe o acesso da vítima aos seus dados, geralmente por criptografia, e exige o pagamento de um resgate para restabelecer o acesso.",
      "O cavalo de troia (trojan) caracteriza-se por se autorreplicar e infectar automaticamente outros arquivos, sem depender de qualquer disfarce.",
      "O spyware é um programa de segurança cuja função é proteger o computador contra a ação de vírus e worms.",
      "Vírus e worm são termos sinônimos, pois ambos necessitam de um arquivo hospedeiro para existir e se propagar."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "códigos maliciosos (malware)",
    "cognitivo": {
      "motivo": "Uma alternativa correta convive com inversões clássicas.",
      "palavraCritica": "códigos maliciosos (malware)"
    },
    "comentario": {
      "resolucao": "B. O ransomware restringe o acesso aos dados, em geral cifrando-os, e exige resgate.\n\nAlternativa por alternativa:\nA) Errada: Errada: a descrição é de vírus; o worm se propaga sozinho e sem hospedeiro.\nB) Certa: Correta: criptografa ou bloqueia os dados e cobra para liberar.\nC) Errada: Errada: o trojan não se autorreplica; ele se disfarça de programa legítimo.\nD) Errada: Errada: spyware coleta informações do usuário e não o protege.\nE) Errada: Errada: vírus e worm se distinguem exatamente pelo hospedeiro.",
      "fundamento": "Tipos de malware\n\nOs códigos maliciosos se distinguem pela forma de agir e de se espalhar. Vírus precisa de um hospedeiro e de execução; worm é autônomo e usa a rede; trojan se disfarça de programa útil; ransomware cifra e extorque; spyware espiona e inclui o keylogger; adware exibe propaganda; rootkit oculta a presença do invasor. Sistema atualizado, antivírus, privilégios mínimos e cópias de segurança isoladas reduzem o dano de todos eles.",
      "macete": "Ransomware sequestra dados; worm anda sozinho.",
      "erroComum": "Inverter as definições de vírus e worm.",
      "comoBancaPensa": "Uma alternativa correta convive com inversões clássicas."
    }
  },
  {
    "id": "PCPE-56430",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Golpes e engenharia social",
    "subassunto": "Phishing por e-mail",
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
    "enunciado": "Um usuário recebeu uma mensagem de correio eletrônico, aparentemente enviada por seu banco, informando o bloqueio da conta e solicitando que ele clicasse em um link para confirmar a senha e o número do cartão.\n\nAssinale a alternativa que apresenta o nome dessa prática.",
    "alternativas": [
      "Firewall.",
      "Backup.",
      "Phishing.",
      "Criptografia."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "aparentemente enviada por seu banco",
    "cognitivo": {
      "motivo": "Questão de nomenclatura com distratores que não são golpes.",
      "palavraCritica": "aparentemente enviada por seu banco"
    },
    "comentario": {
      "resolucao": "C. Mensagem falsa em nome do banco, com link para capturar senha e cartão, é phishing.\n\nAlternativa por alternativa:\nA) Errada: Errada: firewall é barreira que controla tráfego, não uma prática de golpe.\nB) Errada: Errada: backup é cópia de segurança, sem relação com o golpe.\nC) Certa: Correta: o golpe se passa por instituição para obter dados.\nD) Errada: Errada: criptografia protege dados; não é o nome da fraude.",
      "fundamento": "Engenharia social\n\nA engenharia social explora a confiança, o medo e a urgência. O phishing usa mensagem que imita instituição e leva a página falsa; o pharming adultera a resolução de nomes, de modo que mesmo o endereço correto conduz ao site falso. Conferir o remetente e o endereço, não usar links recebidos e habilitar autenticação multifator reduzem o risco. Na dúvida, o usuário deve procurar a instituição por um canal que já conheça.",
      "macete": "Banco falso pedindo dados: phishing.",
      "erroComum": "Associar o golpe a um mecanismo de segurança só por falar de senha.",
      "comoBancaPensa": "Questão de nomenclatura com distratores que não são golpes."
    }
  },
  {
    "id": "PCPE-56439",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Códigos maliciosos",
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
    "enunciado": "A rede de uma repartição pública apresentou lentidão acentuada após a infecção de um dos computadores por um código malicioso que, sem depender de arquivo hospedeiro nem de qualquer ação dos usuários, criou cópias de si mesmo e as enviou automaticamente aos demais equipamentos conectados.\n\nAssinale a alternativa que apresenta o tipo de malware descrito.",
    "alternativas": [
      "Worm.",
      "Vírus.",
      "Cavalo de troia.",
      "Spyware.",
      "Adware."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "lentidão acentuada após a infecção",
    "cognitivo": {
      "motivo": "A lentidão da rede e a falta de ação do usuário identificam o worm.",
      "palavraCritica": "lentidão acentuada após a infecção"
    },
    "comentario": {
      "resolucao": "A. Copiar a si mesmo e enviar-se aos outros computadores, sem hospedeiro nem ação do usuário, é próprio do worm.\n\nAlternativa por alternativa:\nA) Certa: Correta: o worm se replica e se propaga pela rede sozinho.\nB) Errada: Errada: o vírus precisa de arquivo hospedeiro e de execução.\nC) Errada: Errada: o trojan depende de o usuário instalar o programa disfarçado.\nD) Errada: Errada: o spyware monitora o usuário e não se espalha por si.\nE) Errada: Errada: o adware exibe anúncios indesejados.",
      "fundamento": "Tipos de malware\n\nOs códigos maliciosos se distinguem pela forma de agir e de se espalhar. Vírus precisa de um hospedeiro e de execução; worm é autônomo e usa a rede; trojan se disfarça de programa útil; ransomware cifra e extorque; spyware espiona e inclui o keylogger; adware exibe propaganda; rootkit oculta a presença do invasor. Sistema atualizado, antivírus, privilégios mínimos e cópias de segurança isoladas reduzem o dano de todos eles.",
      "macete": "Sem hospedeiro e sem clique: worm.",
      "erroComum": "Marcar vírus por ser o nome mais conhecido.",
      "comoBancaPensa": "A lentidão da rede e a falta de ação do usuário identificam o worm."
    }
  },
  {
    "id": "PCPE-56527",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Golpes e engenharia social",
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
    "enunciado": "Um usuário recebe uma mensagem de correio eletrônico, aparentemente enviada por seu banco, informando que a conta será bloqueada em 24 horas e solicitando que ele clique em um link para confirmar a senha e o número do cartão.\n\nA prática em que o golpista se passa por instituição legítima, por meio de mensagem falsa, para obter dados pessoais da vítima é denominada",
    "alternativas": [
      "Becape diferencial",
      "Criptografia simétrica",
      "Desfragmentação",
      "Phishing",
      "Firewall"
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "conta será bloqueada em 24 horas",
    "cognitivo": {
      "motivo": "Os distratores pertencem a outros capítulos da informática.",
      "palavraCritica": "conta será bloqueada em 24 horas"
    },
    "comentario": {
      "resolucao": "D. Passar-se por instituição legítima em mensagem falsa para obter dados é phishing.\n\nAlternativa por alternativa:\nA) Errada: Errada: becape diferencial é um tipo de cópia de segurança.\nB) Errada: Errada: criptografia simétrica usa a mesma chave para cifrar e decifrar.\nC) Errada: Errada: desfragmentação reorganiza arquivos no disco.\nD) Certa: Correta: a fraude imita o banco para capturar senha e cartão.\nE) Errada: Errada: firewall filtra conexões de rede.",
      "fundamento": "Engenharia social\n\nA engenharia social explora a confiança, o medo e a urgência. O phishing usa mensagem que imita instituição e leva a página falsa; o pharming adultera a resolução de nomes, de modo que mesmo o endereço correto conduz ao site falso. Conferir o remetente e o endereço, não usar links recebidos e habilitar autenticação multifator reduzem o risco. Na dúvida, o usuário deve procurar a instituição por um canal que já conheça.",
      "macete": "Urgência mais link mais pedido de dados: phishing.",
      "erroComum": "Desconsiderar o prazo de 24 horas, sinal típico de pressão.",
      "comoBancaPensa": "Os distratores pertencem a outros capítulos da informática."
    }
  },
  {
    "id": "PCPE-59051",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Códigos maliciosos",
    "subassunto": "Ransomware e recuperação",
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
    "enunciado": "Uma delegacia registrou ocorrência em que os arquivos de uma empresa foram tornados inacessíveis e seus responsáveis passaram a receber exigência de pagamento em criptomoeda para a liberação dos dados. Sobre códigos maliciosos e ataques relacionados, assinale a alternativa correta.",
    "alternativas": [
      "O worm depende necessariamente de um programa hospedeiro para se replicar, característica que o distingue do vírus, capaz de propagar-se de forma autônoma pela rede.",
      "O phishing consiste em sobrecarregar um servidor com volume excessivo de requisições simultâneas, tornando o serviço indisponível aos usuários legítimos.",
      "O cavalo de troia caracteriza-se pela autorreplicação automática entre equipamentos da rede, dispensando qualquer ação do usuário para se instalar no sistema.",
      "A engenharia social explora exclusivamente vulnerabilidades técnicas de software, não sendo eficaz contra organizações que mantenham seus sistemas atualizados.",
      "O ransomware é o código malicioso que cifra os dados da vítima e exige pagamento de resgate para o restabelecimento do acesso, sendo a manutenção de cópias de segurança off-line uma das medidas mais eficazes de recuperação."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "arquivos de uma empresa foram tornados inacessíveis",
    "cognitivo": {
      "motivo": "O enunciado pede o nome implícito e a resposta acrescenta a medida de recuperação.",
      "palavraCritica": "arquivos de uma empresa foram tornados inacessíveis"
    },
    "comentario": {
      "resolucao": "E. É ransomware: cifra dados e cobra resgate, e cópias off-line são a melhor forma de recuperação.\n\nAlternativa por alternativa:\nA) Errada: Errada: o worm não precisa de hospedeiro; quem precisa é o vírus.\nB) Errada: Errada: sobrecarregar servidor com requisições é negação de serviço.\nC) Errada: Errada: o trojan não se autorreplica automaticamente.\nD) Errada: Errada: a engenharia social explora pessoas, e não só falhas de software.\nE) Certa: Correta: descreve o sequestro por criptografia e a defesa pela cópia isolada.",
      "fundamento": "Ransomware\n\nOs códigos maliciosos se distinguem pela forma de agir e de se espalhar. Vírus precisa de um hospedeiro e de execução; worm é autônomo e usa a rede; trojan se disfarça de programa útil; ransomware cifra e extorque; spyware espiona e inclui o keylogger; adware exibe propaganda; rootkit oculta a presença do invasor. Sistema atualizado, antivírus, privilégios mínimos e cópias de segurança isoladas reduzem o dano de todos eles.",
      "macete": "Cópia off-line salva quando tudo é cifrado.",
      "erroComum": "Achar que sistema atualizado afasta a engenharia social.",
      "comoBancaPensa": "O enunciado pede o nome implícito e a resposta acrescenta a medida de recuperação."
    }
  },
  {
    "id": "PCPE-59221",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Golpes e engenharia social",
    "subassunto": "Phishing e página falsa",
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
    "enunciado": "Um servidor público recebeu, em sua caixa de entrada de correio eletrônico, uma mensagem que reproduzia a identidade visual de uma instituição bancária e informava a necessidade urgente de atualização cadastral. Ao clicar no link contido na mensagem, foi direcionado a uma página muito semelhante à do banco, na qual lhe foram solicitados o número da conta e a senha. Assinale a alternativa que apresenta corretamente o nome do golpe descrito.",
    "alternativas": [
      "Phishing.",
      "Pharming.",
      "Ransomware.",
      "Keylogger.",
      "Negação de serviço (DoS)."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "reproduzia a identidade visual",
    "cognitivo": {
      "motivo": "A diferença entre phishing e pharming é o modo de chegar à página.",
      "palavraCritica": "reproduzia a identidade visual"
    },
    "comentario": {
      "resolucao": "A. A mensagem com identidade do banco que leva a página imitada para capturar conta e senha é phishing.\n\nAlternativa por alternativa:\nA) Certa: Correta: a isca é a mensagem que induz o usuário a clicar e informar os dados.\nB) Errada: Errada: no pharming, o desvio ocorre sem isca, por adulteração da resolução de nomes.\nC) Errada: Errada: ransomware cifra arquivos e pede resgate.\nD) Errada: Errada: keylogger registra as teclas por programa instalado.\nE) Errada: Errada: negação de serviço torna um sistema indisponível.",
      "fundamento": "Phishing e pharming\n\nA engenharia social explora a confiança, o medo e a urgência. O phishing usa mensagem que imita instituição e leva a página falsa; o pharming adultera a resolução de nomes, de modo que mesmo o endereço correto conduz ao site falso. Conferir o remetente e o endereço, não usar links recebidos e habilitar autenticação multifator reduzem o risco. Na dúvida, o usuário deve procurar a instituição por um canal que já conheça.",
      "macete": "Clicou em link recebido: phishing.",
      "erroComum": "Marcar pharming só porque há um site falso.",
      "comoBancaPensa": "A diferença entre phishing e pharming é o modo de chegar à página."
    }
  },
  {
    "id": "PCPE-59829",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Golpes e engenharia social",
    "subassunto": "Pharming",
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
    "enunciado": "A respeito dos golpes aplicados na Internet e das técnicas de engenharia social utilizadas por atacantes, assinale a alternativa correta.",
    "alternativas": [
      "O phishing depende necessariamente da exploração de uma falha técnica no navegador da vítima, sendo impossível sua ocorrência quando o programa está atualizado.",
      "O pharming e o spam são expressões equivalentes, pois ambos designam o envio em massa de mensagens publicitárias não solicitadas.",
      "A engenharia social ocorre exclusivamente por mensagens de correio eletrônico, não se configurando em contatos telefônicos ou presenciais.",
      "A exibição do cadeado e do protocolo HTTPS no navegador constitui garantia de que o sítio acessado é legítimo e de que a instituição por ele representada é idônea.",
      "No pharming, o atacante corrompe a resolução de nomes, por meio do arquivo hosts ou do servidor DNS consultado, e direciona a vítima a um sítio falso ainda que o endereço tenha sido digitado corretamente."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "golpes aplicados na Internet",
    "cognitivo": {
      "motivo": "As erradas abusam de necessariamente, exclusivamente e garantia.",
      "palavraCritica": "golpes aplicados na Internet"
    },
    "comentario": {
      "resolucao": "E. No pharming, a resolução de nomes é corrompida e o usuário vai ao site falso mesmo digitando o endereço certo.\n\nAlternativa por alternativa:\nA) Errada: Errada: o phishing explora a pessoa e não depende de falha no navegador.\nB) Errada: Errada: spam é envio em massa; pharming é desvio por resolução de nomes.\nC) Errada: Errada: a engenharia social também ocorre por telefone e presencialmente.\nD) Errada: Errada: o cadeado indica conexão cifrada, e não a idoneidade do site.\nE) Certa: Correta: descreve o envenenamento de DNS ou a alteração do arquivo hosts.",
      "fundamento": "Phishing, pharming e HTTPS\n\nA engenharia social explora a confiança, o medo e a urgência. O phishing usa mensagem que imita instituição e leva a página falsa; o pharming adultera a resolução de nomes, de modo que mesmo o endereço correto conduz ao site falso. Conferir o remetente e o endereço, não usar links recebidos e habilitar autenticação multifator reduzem o risco. Na dúvida, o usuário deve procurar a instituição por um canal que já conheça.",
      "macete": "HTTPS cifra, mas não garante honestidade.",
      "erroComum": "Confiar no cadeado como prova de autenticidade do negócio.",
      "comoBancaPensa": "As erradas abusam de necessariamente, exclusivamente e garantia."
    }
  },
  {
    "id": "PCPE-61778",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Códigos maliciosos",
    "subassunto": "Correlação de ameaças",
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
    "enunciado": "O atendimento a ocorrências envolvendo dispositivos comprometidos exige a correta identificação do tipo de ameaça relatada pela vítima.\n\nRelacione os termos listados a seguir às respectivas descrições.\n1. Ransomware\n2. Cavalo de Troia\n3. Worm\n4. Phishing\n( ) Código malicioso que se propaga automaticamente pela rede, explorando falhas e criando cópias de si mesmo, sem necessidade de um arquivo hospedeiro.\n( ) Mensagem fraudulenta que simula comunicação legítima de instituição conhecida, com o objetivo de induzir a vítima a fornecer dados pessoais ou credenciais de acesso.\n( ) Programa que cifra os arquivos da vítima e condiciona a devolução do acesso ao pagamento de um resgate.\n( ) Programa aparentemente legítimo e útil que, ao ser executado, instala no equipamento funcionalidades maliciosas não informadas ao usuário.\n\nAssinale a opção que indica a relação correta, na ordem apresentada.",
    "alternativas": [
      "3 – 4 – 1 – 2.",
      "3 – 1 – 4 – 2.",
      "2 – 4 – 1 – 3.",
      "1 – 4 – 3 – 2.",
      "3 – 2 – 1 – 4."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "Relacione os termos listados",
    "cognitivo": {
      "motivo": "A primeira lacuna já elimina três alternativas.",
      "palavraCritica": "Relacione os termos listados"
    },
    "comentario": {
      "resolucao": "A. A ordem é worm, phishing, ransomware e cavalo de Troia, ou seja, 3, 4, 1, 2.\n\nAlternativa por alternativa:\nA) Certa: Correta: 3, 4, 1, 2 corresponde às quatro descrições na ordem.\nB) Errada: Errada: troca o phishing pelo ransomware na segunda posição.\nC) Errada: Errada: começa pelo trojan, que não se propaga sozinho.\nD) Errada: Errada: inicia com ransomware, que não descreve propagação autônoma.\nE) Errada: Errada: troca a segunda descrição por worm e inverte a última.",
      "fundamento": "Tipos de malware\n\nOs códigos maliciosos se distinguem pela forma de agir e de se espalhar. Vírus precisa de um hospedeiro e de execução; worm é autônomo e usa a rede; trojan se disfarça de programa útil; ransomware cifra e extorque; spyware espiona e inclui o keylogger; adware exibe propaganda; rootkit oculta a presença do invasor. Sistema atualizado, antivírus, privilégios mínimos e cópias de segurança isoladas reduzem o dano de todos eles.",
      "macete": "Propaga: worm; isca: phishing; cifra: ransomware; disfarça: trojan.",
      "erroComum": "Preencher por eliminação sem conferir a primeira lacuna.",
      "comoBancaPensa": "A primeira lacuna já elimina três alternativas."
    }
  },
  {
    "id": "PCPE-62253",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Códigos maliciosos",
    "subassunto": "Verdadeiro ou falso",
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
    "enunciado": "Os malwares são programas desenvolvidos para executar ações danosas em dispositivos. Sobre os tipos de malware e as ameaças relacionadas, informe se é verdadeiro (V) ou falso (F) o que se afirma a seguir e assinale a alternativa com a sequência correta.\n\n( ) O worm se propaga automaticamente pelas redes, explorando vulnerabilidades, sem precisar se anexar a outros arquivos.\n\n( ) O ransomware torna inacessíveis os dados de um equipamento, geralmente por criptografia, e exige resgate para restabelecer o acesso.\n\n( ) O phishing é um tipo de vírus que se instala no computador e se multiplica inserindo cópias de si mesmo em outros arquivos.\n\n( ) O keylogger é um tipo de spyware capaz de capturar e armazenar as teclas digitadas pelo usuário.",
    "alternativas": [
      "V – F – V – F.",
      "F – V – F – V.",
      "V – V – F – V.",
      "V – V – V – F.",
      "F – F – V – V."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "informe se é verdadeiro",
    "cognitivo": {
      "motivo": "A terceira afirmação é a única falsa e mistura golpe com vírus.",
      "palavraCritica": "informe se é verdadeiro"
    },
    "comentario": {
      "resolucao": "C. São verdadeiras a primeira, a segunda e a quarta; o phishing não é vírus que se multiplica em arquivos.\n\nAlternativa por alternativa:\nA) Errada: Errada: começa com V mas marca o ransomware como falso.\nB) Errada: Errada: a primeira afirmação é verdadeira.\nC) Certa: Correta: V, V, F, V é a sequência que confere.\nD) Errada: Errada: o keylogger é de fato um tipo de spyware.\nE) Errada: Errada: as duas primeiras afirmações são verdadeiras.",
      "fundamento": "Phishing e keylogger\n\nOs códigos maliciosos se distinguem pela forma de agir e de se espalhar. Vírus precisa de um hospedeiro e de execução; worm é autônomo e usa a rede; trojan se disfarça de programa útil; ransomware cifra e extorque; spyware espiona e inclui o keylogger; adware exibe propaganda; rootkit oculta a presença do invasor. Sistema atualizado, antivírus, privilégios mínimos e cópias de segurança isoladas reduzem o dano de todos eles. Já o phishing é golpe de engenharia social, e não um programa que se replica.",
      "macete": "Phishing é golpe, não vírus.",
      "erroComum": "Classificar todo perigo digital como tipo de vírus.",
      "comoBancaPensa": "A terceira afirmação é a única falsa e mistura golpe com vírus."
    }
  },
  {
    "id": "PCPE-63085",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Golpes e engenharia social",
    "subassunto": "Credenciais e autenticação multifator",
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
    "enunciado": "Um servidor de uma delegacia recebeu um e-mail que parecia ter sido enviado pelo setor de tecnologia do órgão. A mensagem pedia que ele clicasse em um link e informasse seu login e sua senha para evitar o bloqueio da conta. Após o servidor fornecer os dados, terceiros acessaram o sistema interno com essas credenciais.\n\nNessa situação hipotética, o golpe sofrido e a medida que mais reduziria o risco de acesso indevido, mesmo com a senha comprometida, são, respectivamente,",
    "alternativas": [
      "ransomware e backup em nuvem.",
      "phishing e autenticação multifator.",
      "DDoS e firewall pessoal.",
      "spyware e criptografia do disco.",
      "pharming e antivírus atualizado."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "parecia ter sido enviado pelo setor de tecnologia",
    "cognitivo": {
      "motivo": "A questão pede golpe e remédio; os dois precisam encaixar.",
      "palavraCritica": "parecia ter sido enviado pelo setor de tecnologia"
    },
    "comentario": {
      "resolucao": "B. É phishing, e a autenticação multifator protege mesmo com a senha vazada, pois exige um segundo fator.\n\nAlternativa por alternativa:\nA) Errada: Errada: não houve cifragem de arquivos, e backup não impede o acesso.\nB) Certa: Correta: o e-mail falso é phishing e o segundo fator barra o uso só da senha.\nC) Errada: Errada: DDoS indisponibiliza serviços e firewall pessoal não impede login com senha.\nD) Errada: Errada: não há espião instalado, e criptografar o disco não protege a conta remota.\nE) Errada: Errada: não houve desvio de DNS, e o antivírus não bloqueia credencial vazada.",
      "fundamento": "Phishing e segundo fator\n\nA engenharia social explora a confiança, o medo e a urgência. O phishing usa mensagem que imita instituição e leva a página falsa; o pharming adultera a resolução de nomes, de modo que mesmo o endereço correto conduz ao site falso. Conferir o remetente e o endereço, não usar links recebidos e habilitar autenticação multifator reduzem o risco. Na dúvida, o usuário deve procurar a instituição por um canal que já conheça.",
      "macete": "Senha vazada: o segundo fator segura.",
      "erroComum": "Escolher backup como proteção contra roubo de credenciais.",
      "comoBancaPensa": "A questão pede golpe e remédio; os dois precisam encaixar."
    }
  },
  {
    "id": "PCPE-65466",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Códigos maliciosos",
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
    "enunciado": "Em relação aos códigos maliciosos (malwares), assinale a alternativa que apresenta o tipo de programa capaz de se propagar automaticamente pelas redes, enviando cópias de si mesmo de computador para computador, sem a necessidade de se anexar a outros arquivos ou programas e sem precisar ser executado explicitamente pelo usuário.",
    "alternativas": [
      "Vírus.",
      "Cavalo de Troia (Trojan).",
      "Spyware.",
      "Worm.",
      "Ransomware."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "propagar automaticamente pelas redes",
    "cognitivo": {
      "motivo": "A descrição é a definição clássica do worm.",
      "palavraCritica": "propagar automaticamente pelas redes"
    },
    "comentario": {
      "resolucao": "D. Quem envia cópias de si pela rede sem anexar-se a arquivos nem ser executado pelo usuário é o worm.\n\nAlternativa por alternativa:\nA) Errada: Errada: o vírus se anexa a arquivos e precisa ser executado.\nB) Errada: Errada: o trojan depende do usuário e não se replica.\nC) Errada: Errada: o spyware coleta dados e não se propaga sozinho.\nD) Certa: Correta: o worm é o programa autônomo de propagação.\nE) Errada: Errada: o ransomware tem como marca a extorsão, não a forma de propagação.",
      "fundamento": "Tipos de malware\n\nOs códigos maliciosos se distinguem pela forma de agir e de se espalhar. Vírus precisa de um hospedeiro e de execução; worm é autônomo e usa a rede; trojan se disfarça de programa útil; ransomware cifra e extorque; spyware espiona e inclui o keylogger; adware exibe propaganda; rootkit oculta a presença do invasor. Sistema atualizado, antivírus, privilégios mínimos e cópias de segurança isoladas reduzem o dano de todos eles.",
      "macete": "Autônomo e pela rede: worm.",
      "erroComum": "Escolher ransomware por ser ameaça em evidência.",
      "comoBancaPensa": "A descrição é a definição clássica do worm."
    }
  },
  {
    "id": "PCPE-69225",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Códigos maliciosos",
    "subassunto": "Worm em incidente",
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
    "enunciado": "Durante a análise de um incidente em uma unidade policial, verificou-se que um código malicioso havia se espalhado por diversas estações da rede local em poucos minutos, explorando uma vulnerabilidade não corrigida do sistema operacional, sem que nenhum usuário tivesse aberto anexos de e-mail ou executado programas. Considerando essa situação hipotética e os conceitos relativos a códigos maliciosos, assinale a opção correta.",
    "alternativas": [
      "O comportamento descrito é característico de um vírus, já que esse tipo de malware se propaga de forma autônoma pela rede, sem depender de arquivo hospedeiro nem de qualquer ação do usuário.",
      "Caso estivesse presente nas estações comprometidas, um rootkit teria como principal finalidade cifrar os dados armazenados e exigir o pagamento de resgate para liberar o acesso a eles.",
      "O comportamento descrito é característico de um worm, que se replica e se propaga automaticamente pela rede, explorando vulnerabilidades, sem necessidade de se anexar a outro programa nem de ser executado pelo usuário.",
      "Um keylogger instalado nas estações comprometidas teria como função capturar imagens da tela no momento em que o mouse é clicado, de modo a contornar a proteção oferecida por teclados virtuais.",
      "O cavalo de troia distingue-se dos demais códigos maliciosos por se autorreplicar e enviar cópias de si mesmo a outros computadores, o que o torna a categoria mais provável para o caso narrado."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "análise de um incidente em uma unidade policial",
    "cognitivo": {
      "motivo": "Além de identificar o caso, a questão testa definições de três outras pragas.",
      "palavraCritica": "análise de um incidente em uma unidade policial"
    },
    "comentario": {
      "resolucao": "C. Espalhar-se em minutos por vulnerabilidade, sem ação de usuários, é comportamento de worm.\n\nAlternativa por alternativa:\nA) Errada: Errada: o vírus depende de hospedeiro e de execução.\nB) Errada: Errada: o rootkit esconde o invasor; cifrar e cobrar é ransomware.\nC) Certa: Correta: replicação automática pela rede, explorando falhas, é do worm.\nD) Errada: Errada: capturar a tela no clique é função de screenlogger, não de keylogger.\nE) Errada: Errada: o trojan não se autorreplica.",
      "fundamento": "Tipos de malware\n\nOs códigos maliciosos se distinguem pela forma de agir e de se espalhar. Vírus precisa de um hospedeiro e de execução; worm é autônomo e usa a rede; trojan se disfarça de programa útil; ransomware cifra e extorque; spyware espiona e inclui o keylogger; adware exibe propaganda; rootkit oculta a presença do invasor. Sistema atualizado, antivírus, privilégios mínimos e cópias de segurança isoladas reduzem o dano de todos eles.",
      "macete": "Exploração de falha sem clique: worm.",
      "erroComum": "Confundir keylogger com screenlogger.",
      "comoBancaPensa": "Além de identificar o caso, a questão testa definições de três outras pragas."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE363);
