/* QuestLab v2 · PC-PE · Lote 254 · Informática
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE254 = [
  {
    "id": "PCPE-61403",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows 11",
    "subassunto": "Histórico da Área de Transferência",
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
    "enunciado": "No Microsoft Windows 11, em português e em sua configuração padrão, a Área de Transferência é o recurso responsável por armazenar temporariamente os conteúdos copiados ou recortados pelo usuário. A respeito desse recurso e dos atalhos de teclado a ele associados, assinale a alternativa correta.",
    "alternativas": [
      "O atalho Ctrl + X remove o item selecionado e o envia diretamente para a Lixeira, de onde ele poderá ser recuperado posteriormente por meio do atalho Ctrl + V.",
      "O histórico da Área de Transferência, acionado pelo atalho Windows + V, precisa ser habilitado pelo usuário e permite colar itens copiados anteriormente, além de fixar itens para que não sejam removidos quando o computador for reiniciado.",
      "A Área de Transferência armazena exclusivamente arquivos e pastas selecionados no Explorador de Arquivos, não sendo possível utilizá-la para transferir trechos de texto ou imagens entre aplicativos.",
      "O atalho Ctrl + C move o conteúdo selecionado para a Área de Transferência, de modo que esse conteúdo deixa de existir no local de origem.",
      "Ao se pressionar Ctrl + V, o conteúdo é colado no destino e imediatamente descartado da Área de Transferência, o que impede que uma mesma cópia seja colada mais de uma vez."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "armazenar temporariamente",
    "cognitivo": {
      "motivo": "Os distratores trocam ações de exclusão, recorte e cópia e atribuem à colagem um descarte inexistente.",
      "palavraCritica": "armazenar temporariamente"
    },
    "comentario": {
      "resolucao": "B. Windows + V abre o painel do histórico da Área de Transferência. No primeiro uso, se o histórico estiver desativado, o usuário pode habilitá-lo ali. Com ele ativo, pode escolher um item anterior para colar e fixar itens que deseja conservar após reiniciar.\n\nAlternativa por alternativa:\nA) Errada: Ctrl + X aciona Recortar. A Lixeira é usada pela exclusão de itens elegíveis e a restauração é um comando próprio.\nB) Certa: Windows + V abre o histórico, em que é possível escolher itens anteriores e fixá-los para que sobrevivam à reinicialização.\nC) Errada: A Área de Transferência também transporta texto e imagens entre aplicativos compatíveis. O histórico aceita determinados formatos.\nD) Errada: Ctrl + C apenas copia a seleção para a Área de Transferência. O original permanece no lugar.\nE) Errada: Colar uma cópia não consome o conteúdo da Área de Transferência. É possível repetir a colagem em destinos compatíveis.",
      "fundamento": "Ctrl + C, Ctrl + X e Ctrl + V correspondem a copiar, recortar e colar. Essas operações básicas funcionam mesmo quando o histórico está desativado. Uma vez habilitado, o painel conserva múltiplos itens de formatos compatíveis, como texto e imagens, dentro dos limites do recurso. A reinicialização limpa as entradas que não foram fixadas. No Explorador, recortar um arquivo prepara a movimentação que se completa ao colar em outro local.\n\nO Suporte da Microsoft documenta a ativação em Windows + V e a preservação dos itens fixados após reiniciar.",
      "macete": "Associe Windows + V a escolher uma cópia anterior. Use Ctrl + V para colar o conteúdo atual sem abrir a lista.",
      "erroComum": "Confundir a ativação do histórico com um requisito para copiar e colar normalmente.",
      "comoBancaPensa": "Os distratores trocam ações de exclusão, recorte e cópia e atribuem à colagem um descarte inexistente."
    }
  },
  {
    "id": "PCPE-65460",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows 11",
    "subassunto": "Criação de áreas de trabalho virtuais",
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
    "enunciado": "Considerando o sistema operacional Microsoft Windows 11, em sua instalação padrão, versão em português, um usuário deseja organizar suas atividades criando uma nova área de trabalho virtual, separada daquela que está em uso, sem fechar os programas já abertos. Assinale a alternativa que apresenta o atalho de teclado que executa diretamente essa ação. Obs.: Win representa a tecla com o logotipo do Windows, e o sinal de + indica o pressionamento simultâneo das teclas.",
    "alternativas": [
      "Win + D",
      "Win + Tab",
      "Win + Ctrl + D",
      "Win + Ctrl + F4",
      "Win + L"
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "nova área de trabalho virtual",
    "cognitivo": {
      "motivo": "A palavra “diretamente” diferencia um atalho de execução do atalho de acesso à interface da Visão de Tarefas.",
      "palavraCritica": "nova área de trabalho virtual"
    },
    "comentario": {
      "resolucao": "C. Win + Ctrl + D cria uma área de trabalho virtual e leva o usuário até ela. As janelas já abertas na área anterior continuam disponíveis quando ele volta para ela.\n\nAlternativa por alternativa:\nA) Errada: Win + D mostra ou oculta a área de trabalho atual, sem criar um espaço virtual adicional.\nB) Errada: Win + Tab abre a Visão de Tarefas. É possível criar uma área de trabalho pela interface, mas o atalho sozinho não a cria.\nC) Certa: Win + Ctrl + D executa diretamente a criação de outra área de trabalho virtual.\nD) Errada: Win + Ctrl + F4 fecha a área de trabalho virtual em uso. A função pedida é criar uma nova.\nE) Errada: Win + L bloqueia o computador e mantém a sessão, sem criar área de trabalho virtual.",
      "fundamento": "O Windows oferece duas formas pertinentes ao caso. A Visão de Tarefas permite administrar áreas de trabalho com controles na tela. Win + Ctrl + D realiza a criação em uma única combinação e atende à exigência de execução direta. Para voltar à área anterior, pode-se usar Win + Ctrl + seta para a esquerda se a nova área estiver imediatamente à direita dela.\n\nA tabela da Microsoft registra Win + Ctrl + D para criação e Win + Ctrl + F4 para fechamento de áreas de trabalho virtuais.",
      "macete": "Compare os dois atalhos com D. Com Ctrl, a ação cria uma área virtual. Sem Ctrl, ela mostra ou oculta a área atual.",
      "erroComum": "Marcar Win + Tab só porque a opção de criar está disponível na tela aberta por esse atalho.",
      "comoBancaPensa": "A palavra “diretamente” diferencia um atalho de execução do atalho de acesso à interface da Visão de Tarefas."
    }
  },
  {
    "id": "PCPE-69227",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows 11",
    "subassunto": "Abertura do Explorador e bloqueio da sessão",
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
    "enunciado": "No Windows 11, em português, em sua configuração padrão, um policial militar precisa abrir rapidamente o Explorador de Arquivos para localizar um relatório e, em seguida, ao se ausentar da mesa, impedir que outras pessoas utilizem sua sessão, sem encerrar os programas que estão abertos. Para realizar essas duas ações, ele deve utilizar, respectivamente, as teclas de atalho",
    "alternativas": [
      "Windows + D e Windows + L.",
      "Windows + E e Windows + L.",
      "Windows + E e Ctrl + Alt + Del, seguido da opção Sair.",
      "Windows + R e Windows + D.",
      "Windows + I e Windows + M."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "respectivamente",
    "cognitivo": {
      "motivo": "O item combina a primeira ação correta com o encerramento da sessão para testar a leitura da segunda ação.",
      "palavraCritica": "respectivamente"
    },
    "comentario": {
      "resolucao": "B. A primeira ação é abrir o Explorador de Arquivos com Windows + E. A segunda é bloquear a sessão com Windows + L, que mantém os programas abertos e pede autenticação para retornar, conforme a configuração de entrada.\n\nAlternativa por alternativa:\nA) Errada: O segundo atalho bloqueia corretamente, mas Windows + D só mostra ou oculta a área de trabalho.\nB) Certa: Windows + E abre o Explorador e Windows + L bloqueia o computador sem encerrar a sessão.\nC) Errada: A abertura do Explorador está correta. Escolher Sair encerra a sessão e fecha seus programas.\nD) Errada: Windows + R abre Executar e Windows + D mostra ou oculta a área de trabalho.\nE) Errada: Windows + I abre Configurações. Windows + M minimiza as janelas, deixando a sessão acessível.",
      "fundamento": "A ordem importa porque o servidor localiza o relatório antes de sair da mesa. Windows + E abre a ferramenta que dá acesso a pastas e arquivos. Windows + L protege o acesso à sessão que permanece aberta. O menu de segurança de Ctrl + Alt + Del também oferece Bloquear, mas a alternativa C manda selecionar Sair, que produz um efeito diferente.\n\nA Microsoft lista Windows + E para abrir o Explorador de Arquivos e Windows + L para bloquear o computador.",
      "macete": "Separe a dupla por objetivo. E abre o Explorador e L aciona o bloqueio.",
      "erroComum": "Escolher Sair como sinônimo de Bloquear quando o enunciado exige manter programas abertos.",
      "comoBancaPensa": "O item combina a primeira ação correta com o encerramento da sessão para testar a leitura da segunda ação."
    }
  },
  {
    "id": "PCPE-55467",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows 11",
    "subassunto": "Movimentação na mesma unidade e atributos",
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
    "enunciado": "Um agente de polícia, ao organizar os arquivos digitais de um inquérito em um computador com o Microsoft Windows 11, em sua configuração padrão, precisou copiar, mover e ocultar documentos gravados no disco local. A respeito das operações com arquivos e pastas nesse sistema operacional, assinale a alternativa correta.",
    "alternativas": [
      "O atributo Somente leitura, quando aplicado a um arquivo, impede que ele seja excluído da unidade pelo próprio usuário que o criou, garantindo a preservação do documento armazenado.",
      "Ao arrastar um arquivo com o mouse de uma pasta para outra situada na mesma unidade de disco, o sistema executa, por padrão, a movimentação do item, e não a sua cópia.",
      "A combinação de teclas Shift + Delete envia o arquivo selecionado para a Lixeira, permitindo que ele seja restaurado posteriormente para a pasta de origem.",
      "O atributo Oculto aplica criptografia ao conteúdo do arquivo, de modo que somente a conta de usuário que definiu o atributo conseguirá abrir o documento.",
      "O campo Tamanho em disco, exibido nas propriedades do arquivo, apresenta sempre valor idêntico ao campo Tamanho, independentemente do sistema de arquivos utilizado."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "copiar, mover e ocultar",
    "cognitivo": {
      "motivo": "Os distratores atribuem aos atributos e às operações efeitos que eles não têm, como criptografia no Oculto e proteção contra exclusão no Somente leitura.",
      "palavraCritica": "copiar, mover e ocultar"
    },
    "comentario": {
      "resolucao": "B. No Explorador de Arquivos, o arraste comum entre duas pastas da mesma unidade move o arquivo por padrão. Concluída a operação, o destino é o novo local do item.\n\nAlternativa por alternativa:\nA) Errada: Somente leitura restringe a gravação no arquivo, mas não protege contra exclusão. O próprio usuário pode desmarcar o atributo.\nB) Certa: Entre pastas do mesmo volume, o arraste padrão é uma movimentação do item.\nC) Errada: Shift + Delete exclui sem passar pela Lixeira. A restauração pelo ícone da Lixeira não se aplica a essa exclusão.\nD) Errada: Oculto controla a exibição em listagens comuns. Esse atributo sozinho não cifra os dados nem restringe por conta quem pode abri-los.\nE) Errada: Tamanho em disco representa espaço alocado. O tamanho lógico mede os bytes do arquivo, que podem ocupar uma quantidade diferente de espaço.",
      "fundamento": "Há três conceitos separados. A ação padrão do arraste depende da relação entre origem e destino. Atributos descrevem como o arquivo é tratado, enquanto permissões determinam o acesso autorizado. O espaço alocado pode ser maior que o tamanho lógico, por exemplo, quando um arquivo pequeno ocupa uma unidade de alocação inteira. A opção correta se limita ao efeito do arraste no mesmo volume.\n\nO arraste copia entre volumes e move dentro do mesmo volume. Oculto e Somente leitura são atributos do arquivo, e nenhum deles criptografa o conteúdo.",
      "macete": "Antes de julgar o arraste, compare as unidades da origem e do destino. Se forem iguais, pense em mover.",
      "erroComum": "Tratar Oculto como proteção de acesso ou Somente leitura como uma garantia contra exclusão.",
      "comoBancaPensa": "Os distratores atribuem aos atributos e às operações efeitos que eles não têm, como criptografia no Oculto e proteção contra exclusão no Somente leitura."
    }
  },
  {
    "id": "PCPE-59220",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows 11",
    "subassunto": "Cópia por arraste entre unidades",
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
    "enunciado": "Um usuário do Windows 11, em sua configuração padrão, abriu o Explorador de Arquivos e selecionou o arquivo Relatorio.docx, armazenado na pasta Documentos do Disco Local (C:). Em seguida, arrastou esse arquivo com o botão esquerdo do mouse, sem pressionar qualquer tecla, e o soltou sobre uma pasta localizada em um pen drive identificado como unidade E:. Assinale a alternativa que apresenta corretamente o resultado dessa operação.",
    "alternativas": [
      "O arquivo é movido para a unidade E:, deixando de existir na unidade C:.",
      "O arquivo é copiado para a unidade E:, permanecendo também na unidade C:.",
      "É criado na unidade E: um atalho que aponta para o arquivo original da unidade C:.",
      "O arquivo é enviado para a Lixeira e, em seguida, restaurado na unidade E:.",
      "É exibida uma janela para que o usuário escolha entre mover, copiar ou criar atalho."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "pen drive identificado",
    "cognitivo": {
      "motivo": "A letra diferente da unidade e a ausência de tecla modificadora são as pistas centrais do item.",
      "palavraCritica": "pen drive identificado"
    },
    "comentario": {
      "resolucao": "B. Ao arrastar Relatorio.docx de C para uma pasta em E com o botão esquerdo e sem tecla modificadora, o Explorador copia o arquivo. Após a conclusão, ele pode ser encontrado no pen drive e na pasta Documentos.\n\nAlternativa por alternativa:\nA) Errada: A movimentação seria a ação padrão para duas pastas do mesmo volume. O destino E está em outra unidade.\nB) Certa: A operação padrão entre as unidades indicadas é copiar. O arquivo de origem permanece no disco local.\nC) Errada: A criação de atalho muda o tipo da operação e não é a ação padrão entre esses volumes.\nD) Errada: A transferência entre pastas não envolve o envio do item para a Lixeira nem restauração posterior.\nE) Errada: O menu com opções de transferência é associado ao arraste com o botão direito. O caso descreve o botão esquerdo.",
      "fundamento": "O enunciado fornece três dados que resolvem o caso. A origem está no Disco Local, o destino está em outro volume e nenhum modificador é pressionado. Assim, vale a cópia padrão entre volumes no Explorador. Se o usuário mantivesse Shift até soltar, solicitaria a movimentação. O nome e a extensão do relatório não influenciam a escolha da ação nesse caso.\n\nRegra do Explorador de Arquivos: ao soltar um arquivo em outro volume, o resultado padrão é a cópia. No mesmo volume, é a movimentação.",
      "macete": "Identifique origem e destino antes de ler as opções. Depois confirme qual botão e quais teclas foram usados.",
      "erroComum": "Interpretar qualquer arraste como retirada do arquivo do local onde ele estava.",
      "comoBancaPensa": "A letra diferente da unidade e a ausência de tecla modificadora são as pistas centrais do item."
    }
  },
  {
    "id": "PCPE-61382",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows 11",
    "subassunto": "Extensões, atalhos e compactação",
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
    "enunciado": "A respeito de conceitos de organização e de gerenciamento de informações, arquivos, pastas e programas, assinale a opção correta.",
    "alternativas": [
      "O atalho ocupa, no disco, espaço equivalente ao do arquivo original, uma vez que contém uma cópia integral do conteúdo para o qual ele aponta.",
      "Dois arquivos com o mesmo nome e a mesma extensão podem coexistir em uma única pasta, desde que apresentem tamanhos ou datas de criação diferentes.",
      "A compactação em formato ZIP reduz o espaço ocupado e, por eliminar em definitivo os dados redundantes, impede a recuperação integral do conteúdo original.",
      "No Windows, a extensão indica qual programa deve abrir o arquivo; renomeá-la não converte o conteúdo e pode tornar o arquivo inacessível ao aplicativo a ela associado.",
      "A exclusão de uma pasta envia para a Lixeira somente a pasta vazia, permanecendo os arquivos nela armazenados em seu local de origem, no disco."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "gerenciamento de informações",
    "cognitivo": {
      "motivo": "A alternativa correta exige distinguir o nome visível, a associação de abertura e a estrutura do arquivo.",
      "palavraCritica": "gerenciamento de informações"
    },
    "comentario": {
      "resolucao": "D. A extensão participa da identificação do tipo de arquivo e de sua associação a um aplicativo. Renomeá-la altera o nome e pode levar o Windows a oferecer um programa incompatível, pois os dados continuam no formato original.\n\nAlternativa por alternativa:\nA) Errada: Um atalho guarda informações de referência ao destino. Ele não contém uma cópia integral do arquivo apontado.\nB) Errada: Nome e extensão iguais identificam a mesma entrada no diretório. Tamanhos e datas distintos não removem o conflito de nomes.\nC) Errada: O ZIP conserva os dados necessários à extração integral. Reduzir redundância na representação não elimina informações do conteúdo original.\nD) Certa: A associação pode mudar quando se troca a extensão, mas a alteração de nome não converte o formato do arquivo.\nE) Errada: A exclusão da pasta abrange os itens que ela contém. Quando seu envio à Lixeira é permitido, os itens não ficam na pasta anterior.",
      "fundamento": "Se um arquivo .docx for renomeado para .pdf, seus bytes continuam estruturados como documento do Word. O Windows pode tentar abri-lo com o aplicativo associado a PDF, que pode rejeitar o conteúdo. Uma conversão precisa ler os dados e gravá-los na estrutura do formato de destino. Separadamente, um ZIP pode arquivar uma ou mais entradas e preserva o conteúdo para extração.\n\nMudar a extensão altera apenas o nome do arquivo. O conteúdo continua no formato original até ser convertido por um programa.",
      "macete": "Imagine a troca de .docx para .pdf. A aparência do nome muda, e o formato só muda ao exportar ou converter.",
      "erroComum": "Presumir que a associação usada pelo Windows verifica ou transforma automaticamente os dados internos.",
      "comoBancaPensa": "A alternativa correta exige distinguir o nome visível, a associação de abertura e a estrutura do arquivo."
    }
  },
  {
    "id": "PCPE-61601",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows 11",
    "subassunto": "Limites e recursos de NTFS, FAT32 e exFAT",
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
    "enunciado": "Sobre os sistemas de arquivos utilizados pelo Microsoft Windows, analise as afirmativas a seguir.\n\nI. O NTFS admite a definição de permissões de acesso por usuário e por grupo, mantém um diário de transações (journaling) e não impõe o limite de 4 GB por arquivo individual.\nII. O FAT32 não permite armazenar um arquivo individual com tamanho superior a 4 GB, ainda que a unidade disponha de espaço livre suficiente.\nIII. O exFAT, por ter sido projetado para mídias removíveis de grande capacidade, implementa controle de permissões por usuário e diário de transações equivalentes aos do NTFS.\n\nEstá correto o que se afirma em",
    "alternativas": [
      "I, apenas.",
      "III, apenas.",
      "I e II, apenas.",
      "II e III, apenas.",
      "I, II e III."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "sistemas de arquivos utilizados",
    "cognitivo": {
      "motivo": "O item parte da finalidade verdadeira do exFAT e acrescenta a ela recursos característicos de outro sistema de arquivos.",
      "palavraCritica": "sistemas de arquivos utilizados"
    },
    "comentario": {
      "resolucao": "C. Estão corretas I e II. O NTFS oferece permissões por conta ou grupo e registro de alterações de metadados. O FAT32 tem um teto por arquivo que independe do espaço total ainda disponível na unidade.\n\nAlternativa por alternativa:\nA) Errada: A afirmativa I está correta, mas II também descreve corretamente o limite individual do FAT32.\nB) Errada: A afirmativa III atribui ao exFAT listas de controle de acesso e diário equivalentes aos do NTFS, recursos ausentes no exFAT padrão.\nC) Certa: I descreve recursos do NTFS e II aponta a limitação por arquivo do FAT32. III confunde finalidade do exFAT com os recursos do NTFS.\nD) Errada: II está correta, mas III está errada e a alternativa deixa de fora a afirmativa I.\nE) Errada: A combinação inclui III, que atribui ao exFAT permissões por conta e journaling equivalentes aos do NTFS.",
      "fundamento": "O limite do FAT32 é de 4 GiB menos um byte por arquivo, expresso de forma aproximada como 4 GB na questão. Espaço livre adicional não resolve essa restrição. O NTFS oferece listas de controle de acesso e diário de metadados, além de suportar arquivos maiores. O exFAT também admite arquivos grandes em mídias removíveis, mas carece das listas de controle de acesso e do diário de metadados do NTFS.\n\nFAT32 limita cada arquivo a pouco menos de 4 GB e não tem listas de controle de acesso nem diário de metadados. O NTFS oferece esses recursos.",
      "macete": "Associe FAT32 ao limite individual e NTFS a permissões e diário. O exFAT atende ao requisito de arquivos grandes.",
      "erroComum": "Confundir o limite de tamanho por arquivo com o tamanho total do volume ou com o espaço livre.",
      "comoBancaPensa": "O item parte da finalidade verdadeira do exFAT e acrescenta a ela recursos característicos de outro sistema de arquivos."
    },
    "textoApoio": "Ao preparar uma unidade removível para o transporte de arquivos entre computadores da unidade policial, o servidor precisa escolher o sistema de arquivos mais adequado, entre as opções apresentadas pelo Windows durante a formatação."
  },
  {
    "id": "PCPE-54588",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows 11",
    "subassunto": "Operações e atalhos do Explorador",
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
    "enunciado": "No Microsoft Windows 11, o Explorador de Arquivos é a principal ferramenta para o gerenciamento de arquivos e pastas. A respeito de seus recursos e atalhos, assinale a alternativa correta.",
    "alternativas": [
      "O atalho de teclado Windows + E abre o Explorador de Arquivos.",
      "A exclusão de um arquivo com a tecla Delete o remove permanentemente, sem enviá-lo à Lixeira.",
      "A tecla F2 é utilizada para excluir definitivamente o item que estiver selecionado.",
      "O Explorador de Arquivos do Windows 11 não permite exibir as extensões dos arquivos.",
      "O comando Copiar (Ctrl + C) seguido de Colar (Ctrl + V) move o arquivo, removendo-o da pasta de origem."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "principal ferramenta",
    "cognitivo": {
      "motivo": "O item usa atalhos reais com efeitos trocados e confunde a configuração inicial com a capacidade do sistema.",
      "palavraCritica": "principal ferramenta"
    },
    "comentario": {
      "resolucao": "A. Windows + E abre uma janela do Explorador de Arquivos. A partir dela o usuário pode navegar por pastas, localizar arquivos e realizar operações de cópia ou movimentação.\n\nAlternativa por alternativa:\nA) Certa: A tecla Windows, combinada com E, abre diretamente o gerenciador de arquivos do Windows.\nB) Errada: Em uma unidade local que usa a Lixeira, Delete normalmente envia o item elegível para lá. Shift + Delete ignora a Lixeira.\nC) Errada: F2 permite renomear o item selecionado. O atalho não aciona exclusão.\nD) Errada: A exibição pode ser ativada em Exibir, Mostrar, Extensões de nomes de arquivos.\nE) Errada: Ctrl + C seguido de Ctrl + V cria outra cópia. Para transferir o item removendo-o da origem, use Recortar e Colar.",
      "fundamento": "A questão mistura ações de acesso, organização e configuração da exibição. Windows + E abre a ferramenta, F2 atua sobre o nome do item selecionado e Shift + Delete altera o encaminhamento padrão da exclusão. As extensões podem estar ocultas na visualização atual e ainda assim podem ser exibidas por configuração. Ao copiar e colar, o usuário escolhe a pasta de destino e preserva o arquivo original.\n\nA tabela da Microsoft informa a abertura do Explorador por Windows + E e a renomeação do item selecionado por F2.",
      "macete": "Lembre E para Explorador e teste se a alternativa descreve a abertura da janela ou uma ação dentro dela.",
      "erroComum": "Concluir que as extensões não podem ser exibidas porque a configuração atual as oculta.",
      "comoBancaPensa": "O item usa atalhos reais com efeitos trocados e confunde a configuração inicial com a capacidade do sistema."
    }
  },
  {
    "id": "PCPE-56485",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows 11",
    "subassunto": "Criação de pasta por atalho",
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
    "enunciado": "Um servidor precisa reunir, em um único local do computador, os relatórios produzidos durante a semana. Para isso, ele abre o Explorador de Arquivos do Windows 11, acessa o Disco Local (C:) e decide guardar os documentos em uma pasta criada especificamente para esse fim.\n\nO atalho de teclado que cria uma nova pasta na janela aberta do Explorador de Arquivos é",
    "alternativas": [
      "Ctrl + N",
      "Ctrl + Shift + N",
      "Ctrl + Alt + Del",
      "Alt + F4",
      "Ctrl + Z"
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "O atalho de teclado que cria",
    "cognitivo": {
      "motivo": "O item oferece ações reais da janela ativa e explora a proximidade entre as duas combinações com N.",
      "palavraCritica": "O atalho de teclado que cria"
    },
    "comentario": {
      "resolucao": "B. Ctrl + Shift + N cria uma pasta no local aberto na janela do Explorador de Arquivos. Nas condições do item, ela nasce na raiz do Disco Local se o usuário estiver nesse local e tiver permissão de criação.\n\nAlternativa por alternativa:\nA) Errada: Ctrl + N abre uma nova janela no Explorador. A pasta atual permanece sem um novo diretório.\nB) Certa: Ctrl + Shift + N aciona Nova pasta no local exibido e permite atribuir o nome à pasta criada.\nC) Errada: Ctrl + Alt + Del abre a tela de segurança do Windows e não cria um diretório.\nD) Errada: Alt + F4 fecha a janela ativa quando o Explorador está em foco.\nE) Errada: Ctrl + Z desfaz uma ação anterior aplicável, sem servir como comando direto para criar uma pasta.",
      "fundamento": "O atalho deve ser interpretado no contexto do Explorador de Arquivos, pois combinações podem produzir efeitos diferentes em outros aplicativos. Com a janela do Explorador ativa e uma localização gravável aberta, Ctrl + Shift + N cria a pasta naquele diretório. Ctrl + N abre outra janela do Explorador, o que altera a interface sem criar um novo contêiner para os arquivos.\n\nNa seção de atalhos do Explorador, a Microsoft distingue Ctrl + N para nova janela e Ctrl + Shift + N para nova pasta.",
      "macete": "Quando quiser lembrar da pasta nova, compare a combinação com a de nova janela. A tecla Shift é a diferença.",
      "erroComum": "Usar Ctrl + N por associar N a novo, sem identificar qual objeto nasce com o atalho.",
      "comoBancaPensa": "O item oferece ações reais da janela ativa e explora a proximidade entre as duas combinações com N."
    }
  },
  {
    "id": "PCPE-59028",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows 11",
    "subassunto": "Guias e painel de navegação",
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
    "enunciado": "Um servidor utiliza o Explorador de Arquivos do Microsoft Windows 11, em português, para organizar documentos de trabalho. A respeito desse recurso e das operações com arquivos e pastas, assinale a alternativa correta.",
    "alternativas": [
      "A combinação de teclas Shift + Delete envia o item selecionado para a Lixeira, de onde poderá ser restaurado enquanto houver espaço reservado na unidade.",
      "A combinação de teclas Windows + E abre o Explorador de Arquivos, que no Windows 11 organiza a navegação por guias e disponibiliza, à esquerda, o painel de navegação com acesso rápido a pastas fixadas e a locais de rede.",
      "A tecla F2, aplicada sobre um arquivo selecionado, abre a janela de propriedades do item, na qual são exibidos tamanho, atributos e permissões.",
      "Ao arrastar um arquivo de uma unidade para outra unidade distinta, com o botão esquerdo do mouse e sem o auxílio de teclas modificadoras, o sistema executa a operação de mover, removendo o arquivo da origem.",
      "O painel de navegação do Explorador de Arquivos exibe exclusivamente as unidades locais do equipamento, não sendo possível acessar por ele pastas compartilhadas em rede ou serviços de armazenamento em nuvem."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "desse recurso",
    "cognitivo": {
      "motivo": "O item combina o atalho de abertura com recursos atuais e contrapõe afirmações incorretas sobre exclusão, arraste e alcance do painel.",
      "palavraCritica": "desse recurso"
    },
    "comentario": {
      "resolucao": "B. Windows + E abre o Explorador de Arquivos. Nas versões atualizadas do Windows 11, uma janela pode reunir várias guias, e o painel de navegação dá acesso a locais como pastas fixadas e rede. As guias existem desde a versão 22H2 do Windows 11.\n\nAlternativa por alternativa:\nA) Errada: Shift + Delete exclui o item sem passar pela Lixeira. O espaço reservado à Lixeira não muda a finalidade do atalho.\nB) Certa: O atalho abre o Explorador, que oferece navegação por guias e painel para acessar pastas fixadas e locais de rede.\nC) Errada: F2 renomeia o item selecionado. Alt + Enter abre as propriedades, onde aparecem informações como tamanho e atributos.\nD) Errada: O arraste comum entre volumes distintos copia o arquivo. Sem modificadores, a origem é preservada.\nE) Errada: O painel pode mostrar locais de rede e serviços integrados, como o OneDrive quando configurado, além das unidades locais.",
      "fundamento": "Guias mantêm localizações abertas numa mesma janela. O painel lateral oferece pontos de acesso para mudar de local e pode exibir recursos de rede ou nuvem conforme a configuração disponível. As guias chegaram após a versão inicial do Windows 11 e integram a interface atual examinada pelo item. A referência a locais de rede descreve uma capacidade do Explorador, condicionada à disponibilidade do local.\n\nO Suporte da Microsoft documenta Windows + E, os comandos de guias e as opções de navegação do Explorador.",
      "macete": "Separe guia e painel lateral. A guia mantém uma localização aberta e o painel oferece caminhos para outras localizações.",
      "erroComum": "Escolher F2 para abrir propriedades porque ele atua no item selecionado. Seu efeito específico é renomear.",
      "comoBancaPensa": "O item combina o atalho de abertura com recursos atuais e contrapõe afirmações incorretas sobre exclusão, arraste e alcance do painel."
    }
  },
  {
    "id": "PCPE-62255",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows 11",
    "subassunto": "Tecla modificadora para mover um arquivo",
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
    "enunciado": "Um soldado utiliza o Windows 11 (em português) e precisa transferir o arquivo Relatorio_Ocorrencia.docx, localizado na pasta Documentos da unidade C:, para um pendrive identificado no Explorador de Arquivos como unidade E:. Ele deseja que o arquivo deixe de existir na origem após a operação. Utilizando o mouse para clicar e arrastar o arquivo até a unidade E:, qual tecla ele deve manter pressionada para obter o resultado desejado?",
    "alternativas": [
      "Ctrl.",
      "Shift.",
      "Alt.",
      "Tab.",
      "Windows."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "deixe de existir na origem",
    "cognitivo": {
      "motivo": "O item fixa origem e destino e pede a tecla que muda a cópia padrão para movimentação.",
      "palavraCritica": "deixe de existir na origem"
    },
    "comentario": {
      "resolucao": "B. Mantenha Shift pressionada ao arrastar o arquivo e solte o botão do mouse com a tecla ainda pressionada. Assim, o Explorador solicita a movimentação para E, retirando o arquivo de C depois da conclusão.\n\nAlternativa por alternativa:\nA) Errada: Ctrl solicita a cópia, mantendo o arquivo onde estava originalmente.\nB) Certa: Shift solicita a movimentação, que deixa o arquivo apenas no destino após a operação bem-sucedida.\nC) Errada: Alt durante o arraste comum cria um atalho para o arquivo, deixando o original na sua pasta.\nD) Errada: Tab não é um modificador do tipo de transferência ao soltar o arquivo.\nE) Errada: A tecla Windows executa combinações do sistema, mas não seleciona a movimentação no arraste do Explorador.",
      "fundamento": "Sem tecla, o arraste de C para E copia, comportamento que preservaria o original. Para cumprir o objetivo indicado, o usuário precisa alterar o efeito padrão entre volumes. Shift seleciona Mover, e a indicação próxima ao ponteiro permite verificar a operação antes de soltar. A conclusão depende de conseguir gravar no destino e retirar o item da origem.\n\nRegra do Explorador de Arquivos para o arraste: Shift move, Ctrl copia e Alt cria atalho, qualquer que seja a unidade de destino.",
      "macete": "O critério é o que acontece na origem. Para retirar o arquivo durante o arraste entre unidades, mantenha Shift até soltar.",
      "erroComum": "Confiar no arraste sem modificador quando o destino tem outra letra de unidade.",
      "comoBancaPensa": "O item fixa origem e destino e pede a tecla que muda a cópia padrão para movimentação."
    }
  },
  {
    "id": "PCPE-62886",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows 11",
    "subassunto": "Cópia, movimentação e exclusão em mídia removível",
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
    "enunciado": "Considerando essa situação hipotética, assinale a opção correta.",
    "alternativas": [
      "O arquivo será movido para o pen drive e deixará de existir na pasta Documentos, pois o arraste com o botão esquerdo do mouse sempre resulta na movimentação do item.",
      "Se o arquivo fosse arrastado para outra pasta da mesma unidade C:, ele seria copiado, e, para movê-lo, seria necessário manter a tecla CTRL pressionada durante o arraste.",
      "Caso o escrivão, em seguida, selecione o arquivo no pen drive e pressione a tecla DELETE, o arquivo será enviado para a Lixeira do Windows, de onde poderá ser restaurado posteriormente.",
      "O arquivo será copiado para o pen drive e permanecerá também na pasta Documentos; caso a tecla SHIFT fosse mantida pressionada no momento em que o botão do mouse foi solto, o arquivo seria movido.",
      "Se a tecla ALT fosse mantida pressionada durante o arraste, o Windows criaria, no pen drive, uma cópia compactada do arquivo no formato ZIP."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "Considerando essa situação hipotética",
    "cognitivo": {
      "motivo": "O item cobra a aplicação do padrão de arraste e a previsão do resultado ao manter uma tecla modificadora.",
      "palavraCritica": "Considerando essa situação hipotética"
    },
    "comentario": {
      "resolucao": "D. O arraste comum de C para E copia o laudo e preserva a versão em Documentos. Mantendo Shift até soltar o botão do mouse, o escrivão selecionaria Mover, retirando o original da pasta após concluir a transferência.\n\nAlternativa por alternativa:\nA) Errada: O resultado depende de origem, destino e modificadores. Entre as unidades do caso, o arraste comum copia.\nB) Errada: Na mesma unidade, o padrão é mover. Ctrl modifica a ação para copiar.\nC) Errada: Em um pen drive USB reconhecido como removível, Delete normalmente exclui sem encaminhar o arquivo à Lixeira local.\nD) Certa: Entre C e E, o padrão é copiar. A tecla Shift pressionada ao soltar solicita a movimentação.\nE) Errada: Alt modifica o arraste para criar um atalho no destino. Compactar em ZIP é uma operação diferente.",
      "fundamento": "A alternativa D resolve dois cenários com o mesmo arquivo. No primeiro, o destino pertence a outro volume e o arraste não tem modificador. No segundo, Shift altera o efeito selecionado na soltura. A exclusão posterior na mídia removível constitui outra ação, com as regras de Lixeira do volume onde a cópia estiver. O tipo PDF do laudo não interfere nessa sequência.\n\nRegra do Explorador de Arquivos: entre unidades diferentes, arrastar copia. Com Shift pressionado, arrastar move.",
      "macete": "Avalie o caso em duas passadas. Determine primeiro a ação padrão e, depois, substitua-a pelo efeito selecionado por Shift.",
      "erroComum": "Levar a regra da Lixeira de um disco local para um pen drive tratado como removível.",
      "comoBancaPensa": "O item cobra a aplicação do padrão de arraste e a previsão do resultado ao manter uma tecla modificadora."
    },
    "textoApoio": "Um escrivão de polícia, utilizando o Explorador de Arquivos do Windows 11 em sua configuração padrão, selecionou o arquivo laudo_pericial.pdf, armazenado na pasta Documentos da unidade C:, e o arrastou, com o botão esquerdo do mouse, até uma pasta de um pen drive conectado ao computador e identificado como unidade E:."
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE254);
