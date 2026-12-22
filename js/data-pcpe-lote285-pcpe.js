/* QuestLab v2 · PC-PE · Lote 285 · Informática
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE285 = [
  {
    "id": "PCPE-61604",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Word",
    "subassunto": "Inspeção de documentos",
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
    "enunciado": "Antes de encaminhar a versão final de um relatório para divulgação externa, um servidor foi orientado a remover do arquivo, editado no Microsoft Word do Microsoft 365, em português, os dados que identificam autores, revisores e comentários internos.",
    "alternativas": [
      "Verificar Acessibilidade, que localiza e remove automaticamente as propriedades do documento incompatíveis com leitores de tela.",
      "Inspecionar Documento, que examina o arquivo em busca de propriedades, comentários, anotações e dados pessoais e permite a remoção dos itens localizados.",
      "Restringir Edição, que apaga o histórico de autoria do arquivo ao aplicar uma senha de proteção contra alterações.",
      "Contar Palavras, que gera um relatório estatístico do documento e elimina os campos de propriedade preenchidos automaticamente.",
      "Salvar como PDF, procedimento que, por converter o arquivo para formato de leitura, elimina por completo qualquer metadado nele existente."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "“remover [...] autores, revisores e comentários”",
    "cognitivo": {
      "motivo": "Distingue saneamento de dados, proteção contra edição e mudança de formato.",
      "palavraCritica": "“remover [...] autores, revisores e comentários”"
    },
    "comentario": {
      "resolucao": "B. O Inspetor de Documentos identifica categorias de dados que podem sobreviver à edição normal, como propriedades e comentários. Na versão de área de trabalho do Word, o caminho fica em Arquivo, Informações, no botão de verificação de problemas do documento.\n\nAlternativa por alternativa:\nA) Errada: Verificar Acessibilidade identifica barreiras de leitura ou navegação, por exemplo, ausência de texto alternativo. Essa verificação tem outra finalidade que a inspeção de dados pessoais.\nB) Certa: Inspecionar Documento examina propriedades, informações pessoais, comentários e outras categorias disponíveis. O resultado permite remover os itens detectados conforme a categoria.\nC) Errada: Restringir Edição pode impedir alterações, mas a proteção do documento não apaga os dados de autoria.\nD) Errada: Contar Palavras mede elementos como palavras e caracteres. O relatório não edita as propriedades do documento.\nE) Errada: A exportação em PDF pode incluir propriedades do documento e até marcações, conforme as opções escolhidas. Converter o arquivo não assegura a remoção de metadados.",
      "fundamento": "Microsoft Support · Inspetor de Documentos e opções de publicação em PDF\n\nNa rotina descrita, a autoria pode estar nas propriedades do arquivo e o nome do revisor pode acompanhar um comentário ou uma revisão. A inspeção apresenta esses grupos separadamente. Para remover a informação, selecione a ação de remoção nas categorias pertinentes e verifique novamente o resultado antes de distribuir a cópia.",
      "macete": "Procure a ferramenta que examina e remove dados do arquivo, em vez de restringir sua edição.",
      "erroComum": "Presumir que o PDF perde todas as propriedades na conversão.",
      "comoBancaPensa": "Distingue saneamento de dados, proteção contra edição e mudança de formato."
    },
    "textoApoio": "Assinale a opção que indica o recurso adequado a essa finalidade."
  },
  {
    "id": "PCPE-56454",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Word",
    "subassunto": "Localizar e substituir texto",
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
    "enunciado": "Assinale a opção que apresenta o recurso do Word adequado a essa finalidade.",
    "alternativas": [
      "Pincel de Formatação.",
      "Localizar e Substituir.",
      "Contar Palavras.",
      "Controlar Alterações.",
      "Quebra de Seção."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "recurso do Word adequado a essa finalidade",
    "cognitivo": {
      "motivo": "Pede a ferramenta de edição em lote e usa recursos frequentes de revisão como distratores.",
      "palavraCritica": "recurso do Word adequado a essa finalidade"
    },
    "comentario": {
      "resolucao": "B. A ferramenta Localizar e Substituir recebe a grafia incorreta e a grafia correta em campos distintos. O botão Substituir Tudo aplica a mudança às correspondências encontradas.\n\nAlternativa por alternativa:\nA) Errada: O Pincel leva a formatação para outra seleção. As letras do nome permanecem como estavam.\nB) Certa: Localizar e Substituir identifica a grafia desejada e troca todas as ocorrências correspondentes com Substituir Tudo.\nC) Errada: Contar Palavras informa medidas do texto. Mesmo que a ferramenta conte as palavras do relatório, ela não altera nenhuma delas.\nD) Errada: Controlar Alterações registra as correções feitas durante a edição. A busca e a substituição são operações separadas.\nE) Errada: A Quebra de Seção divide o documento em áreas que admitem formatação independente. Não faz uma troca de caracteres.",
      "fundamento": "Microsoft Support · Localizar e substituir texto no Word\n\nEm Localizar, informe a grafia antiga, e em Substituir por, a nova. Substituir Tudo executa o par de instruções em todo o escopo da busca. Quando a grafia incorreta também pode ocorrer dentro de uma palavra maior, uma busca por palavras inteiras reduz o risco de alterar trechos diferentes. Se houver grafias potencialmente ambíguas, a interface também permite avançar ocorrência por ocorrência.",
      "macete": "Separe a ação de achar trechos da ação de trocar o texto encontrado.",
      "erroComum": "Escolher Controlar Alterações porque a situação fala em revisar o relatório.",
      "comoBancaPensa": "Pede a ferramenta de edição em lote e usa recursos frequentes de revisão como distratores."
    },
    "textoApoio": "Um servidor redigiu um relatório no Microsoft Word e, ao revisá-lo, percebeu que um nome próprio foi grafado de forma incorreta em várias passagens do texto. Ele deseja corrigir todas as ocorrências de uma só vez, sem percorrer o documento manualmente."
  },
  {
    "id": "PCPE-56514",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Word",
    "subassunto": "Cópia de formatação",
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
    "enunciado": "Ao redigir um relatório no Microsoft Word, um usuário formatou o primeiro título com determinado tipo de fonte, tamanho e cor. Em seguida, ele quis aplicar exatamente a mesma formatação aos demais títulos do documento, sem precisar repetir manualmente cada um dos ajustes.\n\nO recurso da guia Página Inicial que copia a formatação de um trecho de texto e a aplica a outro trecho é o",
    "alternativas": [
      "Pincel de Formatação",
      "Localizar e Substituir",
      "Controlar Alterações",
      "Quebra de Página",
      "Contar Palavras"
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "“copia a formatação de um trecho”",
    "cognitivo": {
      "motivo": "Identifica o recurso de reaproveitar atributos a partir de um título já formatado.",
      "palavraCritica": "“copia a formatação de um trecho”"
    },
    "comentario": {
      "resolucao": "A. Selecione o título que já tem o formato desejado, acione o Pincel de Formatação e aplique-o ao título de destino. O conteúdo do título de destino é preservado, enquanto a formatação da seleção original é transferida.\n\nAlternativa por alternativa:\nA) Certa: O Pincel copia a formatação da seleção de origem. Um duplo clique permite aplicá-la a trechos sucessivos até sair do modo de aplicação.\nB) Errada: Localizar e Substituir pode buscar texto ou formatação pelos critérios escolhidos. A ferramenta não copia diretamente os atributos do título selecionado como faz o Pincel.\nC) Errada: Controlar Alterações registra modificações e permite aceitá-las ou rejeitá-las. Isso não transfere a aparência de um título para outro.\nD) Errada: Uma Quebra de Página desloca conteúdo para a página seguinte. Os atributos de fonte do título não são copiados.\nE) Errada: Contar Palavras mede o tamanho do texto. A operação não modifica a aparência dos trechos.",
      "fundamento": "Microsoft Support · Usar o Pincel de Formatação\n\nPara copiar formatação de caracteres, selecione o trecho de origem. Se a intenção também for transferir atributos do parágrafo, inclua a marca de parágrafo na seleção. A tarefa apresentada cita tipo, tamanho e cor da fonte. Esses atributos podem ser replicados mantendo a redação própria de cada título.",
      "macete": "Pense em origem e destino com textos diferentes, mas a mesma aparência final.",
      "erroComum": "Repetir copiar e colar e acabar substituindo o texto de destino pelo texto de origem.",
      "comoBancaPensa": "Identifica o recurso de reaproveitar atributos a partir de um título já formatado."
    }
  },
  {
    "id": "PCPE-59820",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Word",
    "subassunto": "Sumário automático e revisão",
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
    "enunciado": "Um agente administrativo precisa padronizar um relatório extenso no Microsoft Word, em português, com sumário atualizável, numeração automática de páginas e registro das alterações feitas pelos revisores. A respeito dos recursos do Microsoft Word, assinale a alternativa correta.",
    "alternativas": [
      "O sumário automático é construído a partir da formatação manual de fonte e de tamanho aplicada aos títulos, sendo dispensável o uso de estilos de título.",
      "Os estilos de título alimentam o sumário automático disponível na guia Referências, o que permite atualizar o sumário sem redigitar os tópicos e as páginas.",
      "A numeração de páginas somente pode ser obtida com a digitação manual do número em cada página, pois o Word não dispõe de campo automático para essa finalidade.",
      "O recurso Controlar Alterações, da guia Revisão, elimina em definitivo o texto excluído pelo revisor, o que impede a recuperação da redação anterior.",
      "Os comentários inseridos no documento são convertidos automaticamente em notas de rodapé no momento em que o arquivo é salvo no formato .docx."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "“sumário atualizável”",
    "cognitivo": {
      "motivo": "Mistura recursos válidos do mesmo fluxo documental e troca seus mecanismos.",
      "palavraCritica": "“sumário atualizável”"
    },
    "comentario": {
      "resolucao": "B. O Word usa títulos identificados estruturalmente para construir o sumário automático. Os estilos de título da guia Página Inicial indicam quais parágrafos representam capítulos ou subtópicos, e a guia Referências oferece a inserção e atualização do sumário.\n\nAlternativa por alternativa:\nA) Errada: O tamanho e a cor escolhidos manualmente podem criar a aparência de um título sem atribuir nível ao parágrafo. Essa formatação visual não alimenta automaticamente o sumário padrão.\nB) Certa: Estilos como Título 1 e Título 2 fornecem níveis ao sumário. Atualizar o campo recalcula os itens ou as páginas, conforme a opção escolhida.\nC) Errada: O comando Número de Página insere numeração por campo. Ela pode acompanhar a paginação sem digitação página a página.\nD) Errada: Uma exclusão rastreada continua registrada como revisão até ser aceita ou rejeitada. Rejeitá-la pode restabelecer o trecho.\nE) Errada: Comentários continuam sendo anotações de revisão em .docx. Notas de rodapé têm inserção e finalidade próprias.",
      "fundamento": "Microsoft Support · Inserir um sumário e aceitar ou rejeitar alterações\n\nO sumário automático pode refletir o nível de cada título e a página em que ele aparece. Quando uma seção muda de nome ou de posição, atualizar o sumário inteiro incorpora a mudança. Atualizar só os números de página serve quando os títulos continuam iguais. Os comentários e o controle de alterações ajudam a equipe a revisar, mas não são fontes das entradas do sumário.",
      "macete": "Separe o fluxo em marcar títulos, inserir o sumário e atualizar o campo após a edição.",
      "erroComum": "Usar negrito e tamanho grande como se fossem um nível de título reconhecido automaticamente.",
      "comoBancaPensa": "Mistura recursos válidos do mesmo fluxo documental e troca seus mecanismos."
    }
  },
  {
    "id": "PCPE-56529",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Word",
    "subassunto": "Numeração de páginas",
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
    "enunciado": "Ao concluir a redação de um relatório no Microsoft Word (em português), um escrivão precisa acrescentar a numeração automática das páginas no rodapé do documento. Para isso, ele utilizará o comando Número de Página, que integra o grupo Cabeçalho e Rodapé da faixa de opções.\n\nAssinale a alternativa que apresenta a guia em que esse comando está localizado.",
    "alternativas": [
      "Página Inicial.",
      "Inserir.",
      "Layout.",
      "Referências.",
      "Revisão."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "“Número de Página [...] Cabeçalho e Rodapé”",
    "cognitivo": {
      "motivo": "Testa a localização do comando inicial, mesmo quando há controles contextuais de edição.",
      "palavraCritica": "“Número de Página [...] Cabeçalho e Rodapé”"
    },
    "comentario": {
      "resolucao": "B. Na faixa principal do Word, o comando Número de Página é acessado pela guia Inserir. A galeria permite escolher a posição, como o final da página para incluir o campo no rodapé.\n\nAlternativa por alternativa:\nA) Errada: Página Inicial inclui os controles usuais de fonte, parágrafo e estilos. Eles podem alterar a aparência de uma numeração que já foi inserida.\nB) Certa: Inserir reúne os comandos Cabeçalho, Rodapé e Número de Página. A escolha da galeria do final da página inclui o número no rodapé.\nC) Errada: Layout organiza atributos como margens, orientação e quebras. Configurar o espaço da página não insere o campo do número.\nD) Errada: Referências oferece sumário, citações e outros recursos documentais. O número de página no sumário é obtido da paginação, não inserido no rodapé por essa guia.\nE) Errada: Revisão reúne recursos de colaboração, correção e controle de alterações, que não criam o campo de número de página.",
      "fundamento": "Microsoft Support · Adicionar números a um cabeçalho ou rodapé\n\nO Word também mostra comandos contextuais quando o cabeçalho ou rodapé está aberto para edição. A questão pede a guia principal e identifica o grupo Cabeçalho e Rodapé, o que aponta para Inserir. A inserção do campo permite que o número varie automaticamente de uma página para outra. Ajustes como o formato romano ou o início da contagem são feitos nas opções de formatação da numeração.",
      "macete": "Use a ação de inserir um elemento como pista e confirme o nome do grupo.",
      "erroComum": "Ir a Layout porque o comando afeta a apresentação de cada página.",
      "comoBancaPensa": "Testa a localização do comando inicial, mesmo quando há controles contextuais de edição."
    }
  },
  {
    "id": "PCPE-62164",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Word",
    "subassunto": "Configuração da página e do parágrafo",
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
    "enunciado": "Acerca dos recursos de formatação e de configuração de página do Microsoft Word 365, em português, assinale a alternativa correta.",
    "alternativas": [
      "O comando Colunas aplica-se obrigatoriamente ao documento inteiro, não sendo possível dividir em colunas apenas uma parte do texto.",
      "A opção Primeira Página Diferente, disponível durante a edição do cabeçalho ou do rodapé, permite que a página inicial do documento exiba cabeçalho e rodapé distintos dos das demais páginas.",
      "Os Estilos, disponíveis na guia Página Inicial, alteram somente a fonte e a cor do texto selecionado, sem influenciar o espaçamento do parágrafo ou a numeração automática de tópicos.",
      "As margens do documento são definidas exclusivamente na guia Inserir, no grupo Cabeçalho e Rodapé.",
      "O recuo de primeira linha de um parágrafo somente pode ser aplicado por meio da tecla TAB, não existindo controle equivalente na régua ou na caixa de diálogo Parágrafo."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "“Primeira Página Diferente”",
    "cognitivo": {
      "motivo": "Reúne comandos verdadeiros e altera seu escopo, sua guia ou suas limitações.",
      "palavraCritica": "“Primeira Página Diferente”"
    },
    "comentario": {
      "resolucao": "B. Na edição de cabeçalho ou rodapé, a opção Primeira Página Diferente disponibiliza uma área própria para a primeira página da seção. É possível deixar a abertura sem cabeçalho e preencher o cabeçalho das páginas seguintes.\n\nAlternativa por alternativa:\nA) Errada: É possível selecionar apenas os parágrafos desejados antes de aplicar Colunas. A regra varia conforme o escopo escolhido.\nB) Certa: A primeira página pode ter cabeçalho e rodapé distintos dentro da seção. Basta preencher separadamente a área da primeira página e a padrão.\nC) Errada: Um estilo pode definir fonte e cor, mas também espaçamento, recuos e, combinado a uma lista de vários níveis, numeração de títulos.\nD) Errada: O comando Margens fica na guia Layout, em Configurar Página. O grupo Cabeçalho e Rodapé não concentra esse ajuste.\nE) Errada: O recuo especial de primeira linha pode ser definido na caixa de diálogo Parágrafo ou ajustado pelo marcador da régua.",
      "fundamento": "Microsoft Support · Primeira página diferente e formatação por seção\n\nEm um documento com uma seção, Primeira Página Diferente distingue a abertura das páginas seguintes. Com várias seções, a opção se refere à primeira página da seção configurada. Seu efeito recai sobre as áreas de cabeçalho e rodapé, enquanto margens e colunas são configurações de Layout e o recuo pertence à formatação do parágrafo.",
      "macete": "Separe os ajustes do corpo do texto dos ajustes das áreas de cabeçalho e rodapé.",
      "erroComum": "Tomar Tab como único meio de recuar um parágrafo ou confundir colunas com ajuste obrigatório do documento inteiro.",
      "comoBancaPensa": "Reúne comandos verdadeiros e altera seu escopo, sua guia ou suas limitações."
    }
  },
  {
    "id": "PCPE-62248",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Word",
    "subassunto": "Cabeçalhos e rodapés por seção",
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
    "enunciado": "Acerca de cabeçalhos e rodapés no Word do Microsoft 365, assinale a opção correta.",
    "alternativas": [
      "O cabeçalho e o rodapé são inseridos pela guia Layout, no grupo Configurar Página, e seu conteúdo é obrigatoriamente idêntico em todas as páginas do documento.",
      "A numeração de páginas só pode ser inserida no rodapé, pois o Word não permite posicionar o número da página no cabeçalho nem nas margens laterais da página.",
      "Para que um documento tenha cabeçalhos diferentes em capítulos distintos, basta inserir uma quebra de página comum entre eles, sem necessidade de quebras de seção.",
      "A opção Vincular ao Anterior, quando ativada, faz com que o cabeçalho da seção atual seja independente do cabeçalho definido para a seção anterior do documento.",
      "Ao marcar a opção Primeira Página Diferente, nas ferramentas de cabeçalho e rodapé, é possível, por exemplo, omitir o cabeçalho na capa e mantê-lo nas demais páginas da seção."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "“omitir o cabeçalho na capa”",
    "cognitivo": {
      "motivo": "Distingue a exceção da primeira página da independência de configuração entre capítulos.",
      "palavraCritica": "“omitir o cabeçalho na capa”"
    },
    "comentario": {
      "resolucao": "E. Primeira Página Diferente permite editar a capa em uma área de cabeçalho própria. Essa área pode ficar vazia enquanto o cabeçalho padrão permanece preenchido nas páginas seguintes da seção.\n\nAlternativa por alternativa:\nA) Errada: A inserção é feita pela guia Inserir. Os cabeçalhos e rodapés podem variar entre seções, na primeira página e entre páginas pares e ímpares, conforme a configuração.\nB) Errada: A galeria Número de Página permite, entre outras posições, início da página, final da página e margens.\nC) Errada: Uma quebra de página comum muda onde o texto continua. Para cabeçalhos independentes entre capítulos, crie uma seção e examine o vínculo entre elas.\nD) Errada: Vincular ao Anterior ativo conecta o cabeçalho ao correspondente da seção precedente. A independência requer desativar o vínculo nesse cabeçalho.\nE) Certa: A opção permite manter vazia a área da primeira página e preencher o cabeçalho padrão da seção.",
      "fundamento": "Microsoft Support · Cabeçalhos, rodapés e vínculo com a seção anterior\n\nUma seção pode ter cabeçalho padrão, de primeira página e, se configurado, de páginas pares ou ímpares. O vínculo atua entre áreas do mesmo tipo em seções consecutivas. Para uma capa sem cabeçalho em um relatório de seção única, basta que a área da primeira página fique vazia e a padrão contenha o texto desejado.",
      "macete": "Associe o verbo “vincular” a compartilhar a configuração com a seção anterior.",
      "erroComum": "Inverter o efeito de Vincular ao Anterior ou tratar quebra de página como quebra de seção.",
      "comoBancaPensa": "Distingue a exceção da primeira página da independência de configuração entre capítulos."
    }
  },
  {
    "id": "PCPE-62887",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Word",
    "subassunto": "Orientação e cabeçalho isolados por seção",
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
    "enunciado": "Um servidor elabora, no Microsoft Word do Microsoft 365, um relatório com 20 páginas, todas em orientação retrato. Ele precisa que somente a página 12, que contém uma tabela extensa, seja exibida em orientação paisagem e que o cabeçalho dessa página tenha conteúdo diferente do cabeçalho das demais páginas, que deve permanecer inalterado.\n\nCom relação aos recursos do Word adequados para atender a essa necessidade, assinale a opção correta.",
    "alternativas": [
      "Basta posicionar o cursor na página 12 e, na guia Layout, alterar a Orientação para Paisagem, pois o Word aplica essa configuração apenas à página em que se encontra o cursor.",
      "Devem ser inseridas quebras de página antes e depois do conteúdo da página 12, já que esse tipo de quebra cria seções independentes, cada uma com orientação e cabeçalho próprios.",
      "Devem ser inseridas quebras de seção do tipo Próxima Página antes e depois do conteúdo da página 12; em seguida, a orientação dessa nova seção deve ser alterada para Paisagem, e a opção Vincular ao Anterior deve ser desativada nos cabeçalhos dessa seção e da seção seguinte, antes da edição do cabeçalho da página 12.",
      "A quebra de seção do tipo Contínua é a mais adequada nesse caso, pois inicia uma nova seção na mesma página, o que permite que parte da página 12 permaneça em retrato e a outra parte seja exibida em paisagem.",
      "A opção Primeira Página Diferente, do grupo Opções da guia Cabeçalho e Rodapé, permite atribuir um cabeçalho exclusivo a qualquer página escolhida pelo usuário, como a página 12, dispensando a criação de seções."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "“somente a página 12”",
    "cognitivo": {
      "motivo": "Exige resolver dois escopos independentes, configuração de página e conteúdo do cabeçalho.",
      "palavraCritica": "“somente a página 12”"
    },
    "comentario": {
      "resolucao": "C. Isole o conteúdo da página 12 em uma seção própria, por meio de duas quebras Próxima Página. Mude a orientação dessa seção para Paisagem. Antes de editar o cabeçalho, desligue o vínculo na seção da tabela e na seguinte para preservar as demais páginas.\n\nAlternativa por alternativa:\nA) Errada: A posição do cursor em uma página não cria fronteiras de seção. Alterar Orientação diretamente afeta o escopo definido na configuração, que pode incluir outras páginas.\nB) Errada: Quebras de página controlam onde o conteúdo continua, mas não criam seções com orientação e cabeçalho próprios.\nC) Certa: As duas quebras delimitam a seção da tabela. Desativar ambos os vínculos impede que a edição atinja a seção anterior ou que a seguinte herde o cabeçalho da tabela.\nD) Errada: A quebra Contínua permite outras transições, como mudar colunas dentro da página. Uma página física tem uma única orientação.\nE) Errada: Primeira Página Diferente distingue a abertura de uma seção. Uma página interna arbitrária não adquire área independente só pela ativação da opção.",
      "fundamento": "Microsoft Support · Quebras de seção, orientação e Vincular ao Anterior\n\nO documento fica com três seções. A primeira conserva retrato e o cabeçalho original, a segunda contém a tabela em paisagem, e a terceira retoma retrato. O vínculo é verificado separadamente para o cabeçalho usado na página. Rompê-lo também na seção seguinte antes da edição protege o conteúdo já existente nessa seção. A orientação da seção intermediária deve ser aplicada somente a ela.",
      "macete": "Desenhe três seções e identifique o vínculo que aponta de cada uma para a anterior.",
      "erroComum": "Separar a tabela com quebras de página ou desligar apenas o vínculo da seção intermediária.",
      "comoBancaPensa": "Exige resolver dois escopos independentes, configuração de página e conteúdo do cabeçalho."
    }
  },
  {
    "id": "PCPE-68153",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Word",
    "subassunto": "Comandos das guias Layout e Design",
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
    "enunciado": "Assinale a alternativa que apresenta um comando que NÃO pertence a essa guia:",
    "alternativas": [
      "Margens.",
      "Orientação.",
      "Colunas.",
      "Hifenização.",
      "Marca d'Água."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "NÃO pertence a essa guia",
    "cognitivo": {
      "motivo": "Pede reconhecimento de guia com um comando que também produz efeito visual na página.",
      "palavraCritica": "NÃO pertence a essa guia"
    },
    "comentario": {
      "resolucao": "E. A questão pede o comando fora de Layout. Marca d'Água pertence à guia Design, no grupo Plano de Fundo da Página. Os quatro outros comandos aparecem em Layout.\n\nAlternativa por alternativa:\nA) Afirmação correta: Margens fica em Layout e define a distância entre o conteúdo e as bordas da página.\nB) Afirmação correta: Orientação fica em Layout e permite alternar entre retrato e paisagem.\nC) Afirmação correta: Colunas fica em Layout e distribui o texto em colunas, conforme o escopo selecionado.\nD) Afirmação correta: Hifenização fica em Layout e controla a divisão de palavras no final de linha.\nE) Gabarito (afirmação errada): Marca d'Água fica em Design, no grupo Plano de Fundo da Página. Por isso, é a opção selecionada no comando negativo.",
      "fundamento": "Microsoft Support · Configuração da página e marca d'água\n\nMargens, Orientação e Colunas alteram a configuração espacial ou a disposição do texto. Hifenização influencia a quebra de palavras no fim de linhas. Na faixa de opções do Word para Microsoft 365, a galeria de marcas d'água pertence aos recursos de fundo da página na guia Design. Ela oferece modelos e opções para criar marcas de texto ou imagem.",
      "macete": "Marque o “NÃO” e compare a guia de cada comando antes de responder.",
      "erroComum": "Escolher Margens ou Orientação porque são os primeiros exemplos lembrados ao ler Layout.",
      "comoBancaPensa": "Pede reconhecimento de guia com um comando que também produz efeito visual na página."
    },
    "textoApoio": "No Microsoft Word 365, em português, a guia Layout reúne recursos relacionados à configuração da página e à disposição do texto."
  },
  {
    "id": "PCPE-69228",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Microsoft Word",
    "subassunto": "Numeração em seções independentes",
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
    "enunciado": "No Microsoft Word, versão para Microsoft 365, em português, um policial elabora um relatório em que as páginas iniciais, de sumário e apresentação, devem ser numeradas em algarismos romanos, e as páginas seguintes, a partir do primeiro capítulo, em algarismos arábicos iniciando em 1. Para que o documento admita esses dois formatos de numeração, deve ser inserida, no ponto em que começa o primeiro capítulo,",
    "alternativas": [
      "uma quebra de página, por meio das teclas Ctrl + Enter, que divide o documento em partes com cabeçalhos e rodapés de formatação independente.",
      "uma quebra de coluna, disponível em Layout > Quebras, que permite reiniciar a numeração de páginas na coluna seguinte.",
      "uma quebra de linha, por meio das teclas Shift + Enter, que inicia uma nova página com numeração própria.",
      "uma quebra de seção do tipo Próxima Página, disponível em Layout > Quebras, que cria uma nova seção cujos cabeçalho, rodapé e formato de numeração podem ser configurados de modo independente.",
      "uma quebra de disposição do texto, disponível na guia Inserir, que separa o texto ao redor dos objetos e reinicia a numeração de páginas."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "“algarismos arábicos iniciando em 1”",
    "cognitivo": {
      "motivo": "Pede a estrutura que habilita duas mudanças simultâneas, formato e reinício da contagem.",
      "palavraCritica": "“algarismos arábicos iniciando em 1”"
    },
    "comentario": {
      "resolucao": "D. Crie uma quebra de seção Próxima Página onde começa o primeiro capítulo. Com a seção inicial separada da seção principal, o Word pode usar algarismos romanos na primeira e arábicos a partir de 1 na segunda.\n\nAlternativa por alternativa:\nA) Errada: Ctrl + Enter insere quebra de página comum. A próxima página continua vinculada à configuração de numeração da mesma seção.\nB) Errada: A quebra de coluna desloca texto à coluna seguinte. Ela não cria um novo conjunto de opções para o número da página.\nC) Errada: Shift + Enter insere uma quebra de linha manual dentro do parágrafo. Usá-la não cria uma página numerável independente.\nD) Certa: A quebra de seção Próxima Página cria a unidade que aceita outro formato de número e início de contagem próprios.\nE) Errada: A quebra de disposição do texto trata do fluxo em relação a objetos. A formatação da numeração depende da seção.",
      "fundamento": "Microsoft Support · Personalizar números de página em diferentes seções\n\nNa seção preliminar, selecione em Formatar Números de Página a notação romana. Na seção que começa o corpo, use o formato arábico e selecione Iniciar em 1, em vez de continuar a contagem da seção anterior. Se for necessário editar o conteúdo ou o posicionamento do número em um cabeçalho ou rodapé sem alterar a seção anterior, verifique também o vínculo da área correspondente.",
      "macete": "Distinga começar em outra página de começar uma seção com regras próprias.",
      "erroComum": "Usar Ctrl + Enter e esperar que a aparência e a contagem passem a ser independentes.",
      "comoBancaPensa": "Pede a estrutura que habilita duas mudanças simultâneas, formato e reinício da contagem."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE285);
