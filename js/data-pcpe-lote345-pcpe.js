/* QuestLab v2 · PC-PE · Lote 345 · Informática
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE345 = [
  {
    "id": "PCPE-55471",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Criptografia e assinatura digital",
    "subassunto": "Certificado digital e autoridade certificadora",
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
    "enunciado": "Ao acessar um serviço bancário pela Internet, um usuário abriu a janela de detalhes do certificado apresentado pelo sítio para conferir os dados de emissão e o prazo de validade. Considerando os conceitos de criptografia, certificado digital e assinatura digital, assinale a alternativa correta.",
    "alternativas": [
      "O certificado digital vincula uma chave pública ao seu titular e é emitido por uma Autoridade Certificadora, que atua como terceira parte confiável na validação dessa relação.",
      "Na criptografia simétrica, cada participante utiliza um par de chaves distintas, sendo a chave privada empregada para cifrar a mensagem e a chave pública para decifrá-la.",
      "A assinatura digital garante a confidencialidade da mensagem, pois o conteúdo assinado passa a trafegar cifrado e permanece ilegível para qualquer terceiro que o intercepte.",
      "A função de resumo criptográfico, conhecida como hash, é reversível, o que permite recuperar integralmente o documento original a partir do resumo que foi gerado.",
      "O certificado digital possui validade permanente, não sendo passível de revogação antes do término do prazo de expiração nele registrado pela autoridade emissora."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "abriu a janela de detalhes do certificado",
    "cognitivo": {
      "motivo": "O item mistura propriedades de cifragem, assinatura e hash.",
      "palavraCritica": "abriu a janela de detalhes do certificado"
    },
    "comentario": {
      "resolucao": "A. O certificado vincula a chave pública ao titular, e a autoridade certificadora atesta esse vínculo como terceira parte confiável.\n\nAlternativa por alternativa:\nA) Certa: Correta: vínculo entre chave pública e titular, atestado pela AC.\nB) Errada: Par de chaves é próprio da assimétrica; na simétrica a chave é única.\nC) Errada: Assinatura digital não oculta o conteúdo, só atesta autoria e integridade.\nD) Errada: O hash é de mão única e não permite recuperar o original.\nE) Errada: O certificado tem prazo e pode ser revogado antes do vencimento.",
      "fundamento": "Certificado digital\n\nNa assinatura digital, calcula-se o resumo do documento e cifra-se esse resumo com a chave privada do signatário; o destinatário usa a chave pública, contida no certificado, para recuperar o resumo e compará-lo ao recalculado. Se coincidirem, o conteúdo não mudou e veio de quem detém a chave privada. Na ICP-Brasil, instituída pela MP 2.200-2/2001, a autoridade certificadora atesta o vínculo entre pessoa e chave pública. Certificados podem ser revogados antes do prazo, por comprometimento de chave, com publicação em listas de revogação.",
      "macete": "Certificado = chave pública com fiador.",
      "erroComum": "Confundir assinar com cifrar.",
      "comoBancaPensa": "O item mistura propriedades de cifragem, assinatura e hash."
    }
  },
  {
    "id": "PCPE-59049",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Segurança da informação",
    "subassunto": "Integridade e disponibilidade",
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
    "enunciado": "A política de segurança da informação de um órgão público estabelece controles voltados à proteção dos dados institucionais, orientados pelos princípios básicos da área. A respeito desses princípios, assinale a alternativa correta.",
    "alternativas": [
      "A confidencialidade consiste em tornar a informação acessível a qualquer interessado, independentemente de autorização prévia, com o objetivo de assegurar transparência administrativa.",
      "A irretratabilidade, também denominada não repúdio, assegura ao autor de uma operação eletrônica a prerrogativa de negar posteriormente sua autoria, sempre que houver dúvida quanto ao registro.",
      "A autenticidade é obtida exclusivamente pela cifragem do conteúdo da mensagem, procedimento que impede sua leitura por terceiros e, por isso mesmo, confirma a identidade do remetente.",
      "A integridade assegura que a informação não seja alterada de forma não autorizada, ao passo que a disponibilidade garante que ela esteja acessível sempre que necessária aos usuários devidamente autorizados.",
      "A disponibilidade e a confidencialidade são princípios sinônimos, uma vez que ambos tratam da restrição de acesso à informação a pessoas autorizadas."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "controles voltados à proteção dos dados institucionais",
    "cognitivo": {
      "motivo": "O item inverte o sentido de cada princípio nas erradas.",
      "palavraCritica": "controles voltados à proteção dos dados institucionais"
    },
    "comentario": {
      "resolucao": "D. Integridade protege contra alteração não autorizada; disponibilidade garante o acesso quando necessário aos autorizados.\n\nAlternativa por alternativa:\nA) Errada: Confidencialidade restringe o acesso aos autorizados.\nB) Errada: Irretratabilidade impede que o autor negue a operação.\nC) Errada: A autenticidade depende de identificação e assinatura, não só de cifragem.\nD) Certa: Correta: definições de integridade e disponibilidade.\nE) Errada: São princípios distintos: um restringe, o outro garante acesso.",
      "fundamento": "Tríade CIA\n\nA ABNT NBR ISO/IEC 27000 define confidencialidade como a propriedade de a informação não ser disponibilizada a pessoas ou processos não autorizados; integridade como exatidão e completeza; e disponibilidade como acesso e uso sob demanda por entidade autorizada. Autenticidade e não repúdio complementam a tríade: a primeira atesta a origem; o segundo impede negar a autoria. Cifrar protege o sigilo, mas não prova quem escreveu; por isso confidencialidade e autenticidade são propriedades diferentes, atendidas por mecanismos diferentes.",
      "macete": "Sigilo, exatidão, acesso.",
      "erroComum": "Tratar confidencialidade e disponibilidade como sinônimos.",
      "comoBancaPensa": "O item inverte o sentido de cada princípio nas erradas."
    }
  },
  {
    "id": "PCPE-61340",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Criptografia e assinatura digital",
    "subassunto": "Funcionamento da assinatura digital",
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
    "enunciado": "Um documento oficial produzido em uma unidade prisional será encaminhado por meio eletrônico a outro órgão, que precisa ter certeza de que o arquivo recebido foi realmente emitido pelo servidor identificado e de que seu conteúdo não sofreu alteração no percurso. Para atender a essas duas exigências, o servidor aplicou ao arquivo uma assinatura digital, apoiada em certificado emitido por autoridade certificadora vinculada à ICP-Brasil. A respeito do funcionamento da assinatura digital e do certificado digital, assinale a alternativa correta.",
    "alternativas": [
      "A assinatura digital cifra todo o conteúdo do documento com a chave pública do signatário, garantindo, além da autenticidade, o sigilo da informação transmitida.",
      "O certificado digital é emitido pelo próprio signatário e tem como finalidade guardar a chave privada, que deve ser compartilhada com os destinatários do documento.",
      "A assinatura digital cifra, com a chave privada do signatário, o resumo criptográfico do documento, o que permite verificar sua autenticidade e sua integridade.",
      "A assinatura digital é a imagem digitalizada da assinatura manuscrita inserida no arquivo, razão pela qual dispensa o uso de chaves e de autoridade certificadora.",
      "A validade da assinatura é verificada com a chave privada do destinatário, que precisa estar previamente cadastrada na autoridade certificadora emissora."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "Um documento oficial produzido em uma unidade prisional",
    "cognitivo": {
      "motivo": "O item acrescenta sigilo ao que a assinatura não oferece.",
      "palavraCritica": "Um documento oficial produzido em uma unidade prisional"
    },
    "comentario": {
      "resolucao": "C. A assinatura cifra com a chave privada o resumo do documento, permitindo conferir autoria e integridade.\n\nAlternativa por alternativa:\nA) Errada: Assinar não cifra o conteúdo com chave pública nem dá sigilo.\nB) Errada: O certificado é emitido por autoridade certificadora e não leva a chave privada.\nC) Certa: Correta: hash cifrado com a chave privada do signatário.\nD) Errada: Imagem de assinatura manuscrita não é assinatura digital.\nE) Errada: A verificação usa a chave pública do signatário, não a do destinatário.",
      "fundamento": "Assinatura digital\n\nNa assinatura digital, calcula-se o resumo do documento e cifra-se esse resumo com a chave privada do signatário; o destinatário usa a chave pública, contida no certificado, para recuperar o resumo e compará-lo ao recalculado. Se coincidirem, o conteúdo não mudou e veio de quem detém a chave privada. Na ICP-Brasil, instituída pela MP 2.200-2/2001, a autoridade certificadora atesta o vínculo entre pessoa e chave pública. A chave privada nunca é compartilhada. O sigilo exigiria uma cifragem adicional com a chave pública do destinatário.",
      "macete": "Assino com a privada, confere-se com a pública.",
      "erroComum": "Trocar a chave do signatário pela do destinatário.",
      "comoBancaPensa": "O item acrescenta sigilo ao que a assinatura não oferece."
    }
  },
  {
    "id": "PCPE-61775",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Segurança da informação",
    "subassunto": "Mecanismo e princípio protegido",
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
    "enunciado": "A política de segurança de um órgão relaciona os controles adotados aos princípios da segurança da informação que cada um deles pretende assegurar.\n\nAssinale a opção que apresenta, de forma incorreta, a relação entre o mecanismo e o princípio que ele se destina a proteger.",
    "alternativas": [
      "Criptografia dos discos das estações de trabalho: confidencialidade das informações armazenadas.",
      "Cálculo e conferência de função de resumo criptográfico (hash) dos arquivos: integridade das informações.",
      "Certificado digital emitido por Autoridade Certificadora: autenticidade da identidade apresentada.",
      "Registro de logs com trilha de auditoria das operações realizadas: rastreabilidade das ações dos usuários.",
      "Autenticação multifator no acesso aos sistemas corporativos: disponibilidade dos serviços de rede."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "relaciona os controles adotados aos princípios",
    "cognitivo": {
      "motivo": "O item pede a relação errada e põe quatro certas.",
      "palavraCritica": "relaciona os controles adotados aos princípios"
    },
    "comentario": {
      "resolucao": "E. A autenticação multifator reforça a autenticidade e o controle de acesso, não a disponibilidade; por isso essa é a relação incorreta.\n\nAlternativa por alternativa:\nA) Errada: Cifrar o disco protege a confidencialidade em repouso: correta.\nB) Errada: Conferir o hash detecta alterações e protege a integridade: correta.\nC) Errada: O certificado confirma a identidade, logo apoia a autenticidade: correta.\nD) Errada: Logs permitem rastrear quem fez o quê: correta.\nE) Certa: Correta como resposta: MFA protege identidade, e não a disponibilidade.",
      "fundamento": "Controles e propriedades\n\nA ABNT NBR ISO/IEC 27000 define confidencialidade como a propriedade de a informação não ser disponibilizada a pessoas ou processos não autorizados; integridade como exatidão e completeza; e disponibilidade como acesso e uso sob demanda por entidade autorizada. Autenticidade e não repúdio complementam a tríade: a primeira atesta a origem; o segundo impede negar a autoria. Autenticação multifator combina fatores (algo que se sabe, se possui ou se é) para dificultar o acesso indevido. Disponibilidade se protege com redundância, cópias de segurança, balanceamento e planos de contingência.",
      "macete": "MFA cuida de quem entra, não de o serviço estar no ar.",
      "erroComum": "Associar qualquer controle de acesso à disponibilidade.",
      "comoBancaPensa": "O item pede a relação errada e põe quatro certas."
    }
  },
  {
    "id": "PCPE-54259",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Segurança da informação",
    "subassunto": "Autenticidade",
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
    "enunciado": "A segurança da informação é fundamentada em um conjunto de princípios que orientam a proteção de dados e sistemas contra acessos, alterações e indisponibilidades não autorizadas.\n\nUm sistema de e-mail corporativo passou a exigir, além da senha, um certificado digital instalado no dispositivo do remetente para o envio de mensagens, de modo a garantir que o destinatário possa confirmar, de forma inequívoca, quem efetivamente enviou cada mensagem. Assinale a opção que indica o princípio de segurança da informação diretamente reforçado por essa medida.",
    "alternativas": [
      "Disponibilidade.",
      "Confidencialidade.",
      "Autenticidade.",
      "Integridade.",
      "Rastreabilidade."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "confirmar, de forma inequívoca, quem efetivamente enviou",
    "cognitivo": {
      "motivo": "O item foca em uma só propriedade do mecanismo.",
      "palavraCritica": "confirmar, de forma inequívoca, quem efetivamente enviou"
    },
    "comentario": {
      "resolucao": "C. Saber quem enviou a mensagem é autenticidade, reforçada pelo certificado digital do remetente.\n\nAlternativa por alternativa:\nA) Errada: Disponibilidade trata do acesso quando necessário.\nB) Errada: Confidencialidade trata de quem pode ler o conteúdo.\nC) Certa: Correta: autenticidade confirma a origem.\nD) Errada: Integridade cuida de alteração do conteúdo, não da identidade.\nE) Errada: Rastreabilidade registra as ações ao longo do tempo.",
      "fundamento": "Propriedades da informação\n\nA ABNT NBR ISO/IEC 27000 define confidencialidade como a propriedade de a informação não ser disponibilizada a pessoas ou processos não autorizados; integridade como exatidão e completeza; e disponibilidade como acesso e uso sob demanda por entidade autorizada. Autenticidade e não repúdio complementam a tríade: a primeira atesta a origem; o segundo impede negar a autoria. A pergunta do enunciado é sobre a identidade do remetente. A assinatura digital também detecta alterações, mas o foco declarado é a origem, o que leva à autenticidade.",
      "macete": "Quem mandou? Autenticidade.",
      "erroComum": "Responder integridade porque há certificado.",
      "comoBancaPensa": "O item foca em uma só propriedade do mecanismo."
    }
  },
  {
    "id": "PCPE-54615",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Segurança da informação",
    "subassunto": "Confidencialidade",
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
    "enunciado": "Os princípios básicos da segurança da informação orientam a proteção dos dados nas organizações. A respeito desses princípios, assinale a alternativa correta.",
    "alternativas": [
      "A confidencialidade assegura que a informação seja acessível apenas a pessoas devidamente autorizadas.",
      "A integridade garante que os sistemas e serviços estejam sempre disponíveis aos usuários.",
      "A disponibilidade assegura que a informação não seja alterada de forma indevida.",
      "A autenticidade permite que qualquer usuário modifique livremente os dados armazenados.",
      "O não repúdio (irretratabilidade) possibilita que o autor de uma ação negue a sua autoria."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "Os princípios básicos da segurança da informação orientam",
    "cognitivo": {
      "motivo": "O item permuta definições entre os três pilares.",
      "palavraCritica": "Os princípios básicos da segurança da informação orientam"
    },
    "comentario": {
      "resolucao": "A. Confidencialidade é o acesso restrito a autorizados; as demais trocam ou negam os conceitos.\n\nAlternativa por alternativa:\nA) Certa: Correta: acesso somente a pessoas autorizadas.\nB) Errada: Estar sempre disponível é disponibilidade, não integridade.\nC) Errada: Impedir alteração indevida é integridade.\nD) Errada: Autenticidade verifica a origem, sem liberar alterações.\nE) Errada: O não repúdio impede a negativa de autoria.",
      "fundamento": "Conceitos da tríade\n\nA ABNT NBR ISO/IEC 27000 define confidencialidade como a propriedade de a informação não ser disponibilizada a pessoas ou processos não autorizados; integridade como exatidão e completeza; e disponibilidade como acesso e uso sob demanda por entidade autorizada. Autenticidade e não repúdio complementam a tríade: a primeira atesta a origem; o segundo impede negar a autoria. Os controles de confidencialidade incluem cifragem, controle de acesso por perfil e classificação da informação, aplicando o princípio do menor privilégio.",
      "macete": "Confidencial: só o autorizado vê.",
      "erroComum": "Trocar integridade por disponibilidade.",
      "comoBancaPensa": "O item permuta definições entre os três pilares."
    }
  },
  {
    "id": "PCPE-55552",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Segurança da informação",
    "subassunto": "Disponibilidade",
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
    "enunciado": "Acerca dos princípios básicos da segurança da informação, assinale a alternativa correta.",
    "alternativas": [
      "A integridade é o princípio que garante que a informação esteja acessível e utilizável sempre que requerida pelas pessoas autorizadas.",
      "A confidencialidade é o princípio que assegura que a informação não seja alterada de forma indevida, mantendo-se exata e completa.",
      "A disponibilidade é o princípio que assegura que a informação e os serviços associados estejam acessíveis e utilizáveis, quando requeridos, pelas pessoas autorizadas.",
      "A tríade básica da segurança da informação é composta pelos elementos vírus, worm e trojan.",
      "A confidencialidade garante que qualquer pessoa, autorizada ou não, tenha acesso irrestrito à informação."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "Acerca dos princípios básicos da segurança da informação",
    "cognitivo": {
      "motivo": "O item insere malwares no lugar da tríade.",
      "palavraCritica": "Acerca dos princípios básicos da segurança da informação"
    },
    "comentario": {
      "resolucao": "C. Disponibilidade é ter a informação e os serviços acessíveis e utilizáveis quando o autorizado precisar.\n\nAlternativa por alternativa:\nA) Errada: Acessibilidade quando requerida define disponibilidade, não integridade.\nB) Errada: Não sofrer alteração indevida é integridade.\nC) Certa: Correta: definição de disponibilidade.\nD) Errada: A tríade é confidencialidade, integridade e disponibilidade; os outros são malware.\nE) Errada: Confidencialidade restringe o acesso, não o libera.",
      "fundamento": "Tríade CIA\n\nA ABNT NBR ISO/IEC 27000 define confidencialidade como a propriedade de a informação não ser disponibilizada a pessoas ou processos não autorizados; integridade como exatidão e completeza; e disponibilidade como acesso e uso sob demanda por entidade autorizada. Autenticidade e não repúdio complementam a tríade: a primeira atesta a origem; o segundo impede negar a autoria. Vírus, worm e trojan são tipos de código malicioso que podem comprometer qualquer dos três pilares, e não fazem parte da própria tríade.",
      "macete": "Disponível é estar pronto quando pedido.",
      "erroComum": "Confundir ameaças com princípios.",
      "comoBancaPensa": "O item insere malwares no lugar da tríade."
    }
  },
  {
    "id": "PCPE-56399",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Segurança da informação",
    "subassunto": "Associação de premissas e definições",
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
    "enunciado": "Relacione adequadamente as premissas da segurança da informação às suas respectivas definições.\n\n1. Confidencialidade.\n\n2. Integridade.\n\n3. Disponibilidade.\n\n4. Irretratabilidade.\n\n(  ) Impede que o autor de uma operação negue, posteriormente, tê-la realizado.\n\n(  ) Assegura que a informação esteja acessível aos usuários autorizados sempre que for necessária.\n\n(  ) Garante que a informação seja acessada somente por quem tem autorização para tanto.\n\n(  ) Assegura que a informação não seja alterada de forma indevida.\n\nA sequência está correta em",
    "alternativas": [
      "1, 2, 3, 4.",
      "2, 3, 4, 1.",
      "3, 4, 1, 2.",
      "4, 3, 1, 2.",
      "4, 1, 3, 2."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "Relacione adequadamente as premissas",
    "cognitivo": {
      "motivo": "O item embaralha a sequência para testar leitura atenta.",
      "palavraCritica": "Relacione adequadamente as premissas"
    },
    "comentario": {
      "resolucao": "D. Negar autoria é barrado pela irretratabilidade (4); acesso quando preciso é disponibilidade (3); só autorizados é confidencialidade (1); sem alteração indevida é integridade (2). Sequência 4, 3, 1, 2.\n\nAlternativa por alternativa:\nA) Errada: A ordem 1-2-3-4 apenas repete a lista, sem casar as definições.\nB) Errada: Começa com integridade, mas a primeira frase é irretratabilidade.\nC) Errada: Começa com disponibilidade, que não trata de negar autoria.\nD) Certa: Correta: a sequência 4, 3, 1, 2 casa as definições.\nE) Errada: A segunda frase é disponibilidade, não confidencialidade.",
      "fundamento": "Premissas e definições\n\nA ABNT NBR ISO/IEC 27000 define confidencialidade como a propriedade de a informação não ser disponibilizada a pessoas ou processos não autorizados; integridade como exatidão e completeza; e disponibilidade como acesso e uso sob demanda por entidade autorizada. Autenticidade e não repúdio complementam a tríade: a primeira atesta a origem; o segundo impede negar a autoria. A estratégia é casar primeiro a frase inconfundível (negar a operação = irretratabilidade) e eliminar as opções que não começam com 4.",
      "macete": "Comece pela definição mais distintiva.",
      "erroComum": "Trocar disponibilidade por confidencialidade.",
      "comoBancaPensa": "O item embaralha a sequência para testar leitura atenta."
    }
  },
  {
    "id": "PCPE-62251",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Criptografia e assinatura digital",
    "subassunto": "Criptografia assimétrica",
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
    "enunciado": "A respeito de criptografia, assinale a opção correta.",
    "alternativas": [
      "Na criptografia assimétrica, uma mensagem cifrada com a chave pública do destinatário somente pode ser decifrada com a chave privada correspondente, o que garante a confidencialidade.",
      "Na criptografia simétrica, são utilizadas duas chaves distintas e matematicamente relacionadas, sendo uma delas divulgada livremente e a outra mantida em sigilo pelo emissor.",
      "A assinatura digital é gerada com a chave pública do remetente, e sua verificação pelo destinatário é realizada com a chave privada pertencente ao próprio remetente.",
      "A criptografia simétrica é mais lenta que a assimétrica, motivo pelo qual não é empregada para cifrar grandes volumes de dados nas conexões que utilizam o protocolo HTTPS.",
      "As funções de hash, como o SHA-256, são algoritmos de criptografia reversível, pois permitem recuperar a mensagem original a partir do resumo gerado pela função."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "A respeito de criptografia, assinale a opção correta",
    "cognitivo": {
      "motivo": "O item troca velocidade e reversibilidade nas erradas.",
      "palavraCritica": "A respeito de criptografia, assinale a opção correta"
    },
    "comentario": {
      "resolucao": "A. Cifrar com a chave pública do destinatário garante que só a privada dele decifre: confidencialidade.\n\nAlternativa por alternativa:\nA) Certa: Correta: sigilo com chave pública do destinatário.\nB) Errada: Duas chaves relacionadas caracterizam a assimétrica.\nC) Errada: A assinatura usa a chave privada do remetente e é conferida pela pública.\nD) Errada: A simétrica é mais rápida e cifra o volume de dados do HTTPS.\nE) Errada: Hash é de mão única e não recupera a mensagem.",
      "fundamento": "Criptografia simétrica e assimétrica\n\nCifragem simétrica usa a mesma chave para cifrar e decifrar (AES); a assimétrica usa par de chaves (RSA, curvas elípticas). Para sigilo, cifra-se com a chave pública do destinatário; para autoria, assina-se com a privada do remetente. Funções de resumo (SHA-256) são de mão única: não se reconstrói o original. No HTTPS, a assimétrica autentica o servidor e ajuda a combinar a chave de sessão, e a simétrica cifra o tráfego.",
      "macete": "Sigilo: pública do destino; autoria: privada da origem.",
      "erroComum": "Inverter o uso das chaves.",
      "comoBancaPensa": "O item troca velocidade e reversibilidade nas erradas."
    }
  },
  {
    "id": "PCPE-66776",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Criptografia e assinatura digital",
    "subassunto": "Sigilo em sistema assimétrico",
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
    "enunciado": "Um investigador precisa enviar à Promotoria um relatório sigiloso por e-mail e deseja assegurar que somente o promotor destinatário consiga ler o conteúdo, ainda que a mensagem seja interceptada durante a transmissão. Ambos possuem pares de chaves de um sistema de criptografia assimétrica, e cada um conhece apenas a chave pública do outro. Para alcançar esse objetivo, o investigador deve",
    "alternativas": [
      "cifrar o relatório com a sua própria chave privada, pois somente a chave privada do remetente é capaz de garantir o sigilo da mensagem.",
      "cifrar o relatório com a sua própria chave pública e enviar ao promotor a chave privada correspondente, para que ele possa decifrá-lo.",
      "gerar o hash do relatório e enviá-lo ao promotor, que poderá reconstituir o texto original a partir do resumo recebido.",
      "utilizar o algoritmo AES, que é assimétrico, para cifrar o relatório com a chave pública do promotor e decifrá-lo com a chave pública do remetente.",
      "cifrar o relatório com a chave pública do promotor, pois apenas a chave privada correspondente, mantida em poder do destinatário, permitirá decifrá-lo."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "deseja assegurar que somente o promotor destinatário",
    "cognitivo": {
      "motivo": "O item oferece AES como se fosse assimétrico.",
      "palavraCritica": "deseja assegurar que somente o promotor destinatário"
    },
    "comentario": {
      "resolucao": "E. Para que só o promotor leia, o investigador cifra com a chave pública do promotor; apenas a privada dele decifra.\n\nAlternativa por alternativa:\nA) Errada: A chave privada do remetente qualquer um reverte com a pública dele: não há sigilo.\nB) Errada: A chave privada nunca se envia a terceiros.\nC) Errada: Hash não permite reconstituir o relatório.\nD) Errada: AES é simétrico e não usa par público e privado.\nE) Certa: Correta: chave pública do destinatário.",
      "fundamento": "Uso das chaves\n\nCifragem simétrica usa a mesma chave para cifrar e decifrar (AES); a assimétrica usa par de chaves (RSA, curvas elípticas). Para sigilo, cifra-se com a chave pública do destinatário; para autoria, assina-se com a privada do remetente. Funções de resumo (SHA-256) são de mão única: não se reconstrói o original. Cifrar com a privada do remetente serve à assinatura, pois qualquer pessoa com a chave pública consegue abrir. Por isso o sigilo depende exclusivamente da chave privada do destinatário.",
      "macete": "Quem deve ler? Use a chave pública dele.",
      "erroComum": "Usar a própria chave privada para sigilo.",
      "comoBancaPensa": "O item oferece AES como se fosse assimétrico."
    }
  },
  {
    "id": "PCPE-56452",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Segurança da informação",
    "subassunto": "Violação de disponibilidade",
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
    "enunciado": "Após um ataque cibernético, o sistema de consulta processual de um órgão público ficou fora do ar por doze horas, o que impediu o acesso dos servidores autorizados às informações de que necessitavam, embora nenhum dado tenha sido alterado ou divulgado indevidamente.\n\nNessa situação hipotética, assinale a opção que apresenta a premissa da segurança da informação diretamente violada.",
    "alternativas": [
      "Confidencialidade.",
      "Integridade.",
      "Autenticidade.",
      "Irretratabilidade.",
      "Disponibilidade."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "ficou fora do ar por doze horas",
    "cognitivo": {
      "motivo": "O item deixa claro o que não aconteceu para excluir os outros pilares.",
      "palavraCritica": "ficou fora do ar por doze horas"
    },
    "comentario": {
      "resolucao": "E. O sistema indisponível a usuários autorizados, sem alteração ou vazamento, viola a disponibilidade.\n\nAlternativa por alternativa:\nA) Errada: Nenhum dado foi divulgado a quem não podia vê-lo.\nB) Errada: Os dados não sofreram nenhuma alteração no ataque.\nC) Errada: A origem das informações não está em discussão.\nD) Errada: Não há negativa de autoria no caso.\nE) Certa: Correta: acesso negado a quem tinha direito.",
      "fundamento": "Disponibilidade sob ataque\n\nA ABNT NBR ISO/IEC 27000 define confidencialidade como a propriedade de a informação não ser disponibilizada a pessoas ou processos não autorizados; integridade como exatidão e completeza; e disponibilidade como acesso e uso sob demanda por entidade autorizada. Autenticidade e não repúdio complementam a tríade: a primeira atesta a origem; o segundo impede negar a autoria. Ataques de negação de serviço e sequestro de dados atingem justamente esse pilar. Cópias de segurança, redundância e plano de recuperação reduzem o tempo fora do ar.",
      "macete": "Fora do ar: disponibilidade.",
      "erroComum": "Supor vazamento só por haver ataque.",
      "comoBancaPensa": "O item deixa claro o que não aconteceu para excluir os outros pilares."
    }
  },
  {
    "id": "PCPE-59050",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Criptografia e assinatura digital",
    "subassunto": "Assinatura digital e suas garantias",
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
    "enunciado": "Um documento eletrônico produzido por autoridade policial deve ser assinado digitalmente antes do envio ao Poder Judiciário. Sobre criptografia, assinatura digital e certificados digitais, assinale a alternativa correta.",
    "alternativas": [
      "Na assinatura digital, o remetente cifra o resumo criptográfico (hash) do documento com sua chave privada, e o destinatário verifica a assinatura utilizando a chave pública do remetente, o que confere autenticidade, integridade e não repúdio ao documento.",
      "A criptografia simétrica utiliza um par de chaves matematicamente relacionadas, sendo uma pública e outra privada, distribuídas separadamente entre os interlocutores.",
      "O certificado digital emitido por autoridade certificadora contém a chave privada de seu titular, que fica assim disponível para consulta por qualquer pessoa que receba o documento assinado.",
      "A assinatura digital, por si só, torna o conteúdo do documento ilegível a terceiros, assegurando a confidencialidade das informações nele contidas.",
      "As funções de resumo criptográfico são reversíveis, de modo que, a partir do resumo gerado, é possível reconstituir integralmente o documento que lhe deu origem."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "Um documento eletrônico produzido por autoridade policial",
    "cognitivo": {
      "motivo": "O item mistura confidencialidade com assinatura.",
      "palavraCritica": "Um documento eletrônico produzido por autoridade policial"
    },
    "comentario": {
      "resolucao": "A. O remetente cifra o hash com a chave privada e o destinatário confere com a pública, garantindo autenticidade, integridade e não repúdio.\n\nAlternativa por alternativa:\nA) Certa: Correta: descrição completa do mecanismo.\nB) Errada: Par de chaves é da criptografia assimétrica.\nC) Errada: O certificado contém a chave pública; a privada é secreta.\nD) Errada: Assinar não torna o conteúdo ilegível a terceiros.\nE) Errada: O hash não permite reconstituir o documento.",
      "fundamento": "Assinatura e certificado\n\nNa assinatura digital, calcula-se o resumo do documento e cifra-se esse resumo com a chave privada do signatário; o destinatário usa a chave pública, contida no certificado, para recuperar o resumo e compará-lo ao recalculado. Se coincidirem, o conteúdo não mudou e veio de quem detém a chave privada. Na ICP-Brasil, instituída pela MP 2.200-2/2001, a autoridade certificadora atesta o vínculo entre pessoa e chave pública. Por não cifrar o documento, a assinatura não assegura sigilo; para isso cifra-se o conteúdo com a chave pública do destinatário.",
      "macete": "Assinatura: autenticidade, integridade, não repúdio.",
      "erroComum": "Achar que assinar também esconde.",
      "comoBancaPensa": "O item mistura confidencialidade com assinatura."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE345);
