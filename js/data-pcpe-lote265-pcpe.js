/* QuestLab v2 · PC-PE · Lote 265 · Informática
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE265 = [
  {
    "id": "PCPE-63910",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows 11",
    "subassunto": "Exclusão direta e desfazer no Explorador",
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
    "enunciado": "Um servidor utiliza o Explorador de Arquivos do Windows 11, em configuração padrão, para organizar documentos armazenados no disco local C: e em um pendrive. Sobre as operações de exclusão, cópia e movimentação de arquivos, assinale a afirmativa correta.",
    "alternativas": [
      "Arquivos excluídos de um pendrive com a tecla Delete são enviados para a Lixeira e podem ser restaurados a qualquer momento.",
      "Ao selecionar um arquivo do disco C: e pressionar Shift+Delete, o arquivo é excluído sem passar pela Lixeira, após confirmação do usuário.",
      "A Lixeira não possui limite de armazenamento, de modo que qualquer arquivo excluído do disco local com a tecla Delete pode ser restaurado, independentemente do seu tamanho.",
      "Arrastar um arquivo com o mouse de uma pasta para outra pasta da mesma unidade, sem pressionar nenhuma tecla, realiza uma cópia do arquivo.",
      "Após enviar um arquivo para a Lixeira, não é possível desfazer a exclusão por meio do atalho Ctrl+Z."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "operações de exclusão, cópia e movimentação",
    "cognitivo": {
      "motivo": "Confundir exclusão sem Lixeira com a ausência de um diálogo de confirmação.",
      "palavraCritica": "operações de exclusão, cópia e movimentação"
    },
    "comentario": {
      "resolucao": "B. No Explorador de Arquivos, Shift + Delete pede a exclusão direta. Confirmada a ação quando o aviso é exibido, o arquivo do disco local é excluído sem passar pela Lixeira.\n\nAlternativa por alternativa:\nA) Errada: Um pendrive reconhecido como mídia removível geralmente não usa a Lixeira local. Delete pode excluir diretamente nesse contexto.\nB) Certa: Shift + Delete ignora a Lixeira. A finalidade da confirmação é evitar que o usuário acione inadvertidamente a exclusão direta.\nC) Errada: A Lixeira tem limite configurável. Um item que exceda a capacidade aplicável pode ser excluído sem ficar disponível para restauração.\nD) Errada: O arraste comum entre pastas da mesma unidade move o arquivo. Manter Ctrl pressionada pode selecionar a cópia.\nE) Errada: Ctrl + Z aciona Desfazer e pode reverter uma exclusão recente enviada à Lixeira, se a ação ainda puder ser desfeita.",
      "fundamento": "O efeito da exclusão depende do dispositivo e do comando. Delete em arquivo local elegível costuma enviar o item à Lixeira. O modificador Shift muda esse percurso para exclusão direta. Em mídia removível, o comportamento normal já pode dispensar a Lixeira. O comando Desfazer é útil logo após uma ação reversível, mas não substitui a existência de uma cópia recuperável.\n\nAtalhos do Explorador de Arquivos",
      "macete": "Delete usa a Lixeira no disco local. Shift+Delete não passa por ela. Ctrl+Z desfaz a última ação.",
      "erroComum": "Achar que Delete se comporta igual no disco local e no pendrive, ou ignorar o efeito do Shift.",
      "comoBancaPensa": "Confundir exclusão sem Lixeira com a ausência de um diálogo de confirmação."
    }
  },
  {
    "id": "PCPE-56450",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows 11",
    "subassunto": "Lixeira como destino da exclusão recuperável",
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
    "enunciado": "No Windows, ao se excluir um arquivo armazenado em uma unidade interna do computador, pressionando-se apenas a tecla Delete, o item é enviado para um local de armazenamento temporário, do qual ainda pode ser restaurado. Assinale a opção que apresenta o nome desse local.",
    "alternativas": [
      "Área de Transferência.",
      "Acesso Rápido.",
      "Lixeira.",
      "Área de Trabalho.",
      "Pasta Downloads."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "local de armazenamento temporário",
    "cognitivo": {
      "motivo": "Confundir dois recursos temporários que guardam conteúdos para operações diferentes.",
      "palavraCritica": "local de armazenamento temporário"
    },
    "comentario": {
      "resolucao": "C. A Lixeira guarda arquivos excluídos que ainda podem ser restaurados. O cenário descreve uma exclusão em unidade interna com Delete e com o envio à Lixeira disponível.\n\nAlternativa por alternativa:\nA) Errada: A Área de Transferência retém conteúdo copiado ou recortado para colagem. Ela não recebe arquivos excluídos pelo Explorer.\nB) Errada: O Acesso Rápido reúne atalhos e locais recentes ou fixados. Ele não armazena arquivos descartados.\nC) Certa: A Lixeira conserva temporariamente o item e permite devolvê-lo ao local de origem enquanto ele continua armazenado nela.\nD) Errada: A Área de Trabalho é um local de trabalho e pode conter arquivos, mas não recebe automaticamente os itens excluídos.\nE) Errada: Downloads é uma pasta normalmente usada para arquivos baixados. Não é destino padrão da exclusão.",
      "fundamento": "O comando Delete envia um arquivo elegível da unidade local à Lixeira. A partir dela o usuário pode restaurar o item. O comportamento pressupõe que a Lixeira esteja habilitada para aquela unidade e possa armazená-lo. Shift + Delete segue outro caminho e ignora a Lixeira. O enunciado já especifica que o arquivo foi para um local temporário e ainda pode ser restaurado, o que identifica o recurso.\n\nExclusão e restauração no Windows",
      "macete": "A Lixeira retém itens excluídos enquanto eles permanecerem disponíveis. A Área de Transferência é um recurso de cópia, recorte e colagem.",
      "erroComum": "Confundir a Área de Transferência com a Lixeira porque as duas guardam algo temporariamente.",
      "comoBancaPensa": "Confundir dois recursos temporários que guardam conteúdos para operações diferentes."
    }
  },
  {
    "id": "PCPE-61158",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows 11",
    "subassunto": "Propriedades e limite da Lixeira por unidade",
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
    "enunciado": "Um usuário do Windows 11, em sua configuração padrão, precisa excluir diversos arquivos armazenados no disco local e em um pendrive. Sobre a exclusão de arquivos e o funcionamento da Lixeira, assinale a alternativa correta.",
    "alternativas": [
      "Arquivos excluídos de um pendrive com a tecla Delete são enviados para a Lixeira do computador e podem ser restaurados a partir dela.",
      "O atalho Shift + Delete envia o arquivo selecionado para a Lixeira sem exibir nenhuma mensagem de confirmação.",
      "Nas Propriedades da Lixeira, é possível definir o tamanho máximo que ela ocupa em cada unidade e optar por não mover os arquivos para a Lixeira, removendo-os imediatamente.",
      "Ao esvaziar a Lixeira, os arquivos nela contidos retornam automaticamente às suas pastas de origem.",
      "A opção Restaurar da Lixeira sempre move o arquivo para a Área de Trabalho, independentemente da pasta em que ele estava."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "funcionamento da Lixeira",
    "cognitivo": {
      "motivo": "Presumir que todo Delete seja reversível, inclusive quando a unidade está configurada para exclusão imediata.",
      "palavraCritica": "funcionamento da Lixeira"
    },
    "comentario": {
      "resolucao": "C. As Propriedades da Lixeira permitem configurar, por unidade compatível, o tamanho máximo destinado à retenção ou optar pela exclusão direta dos arquivos.\n\nAlternativa por alternativa:\nA) Errada: Pendrives classificados como mídias removíveis normalmente não encaminham os arquivos apagados para a Lixeira do computador.\nB) Errada: Shift + Delete ignora a Lixeira. Logo, a afirmação erra ao atribuir a esse atalho o envio do item ao armazenamento temporário.\nC) Certa: O usuário pode escolher a unidade nas propriedades e definir o tamanho personalizado ou o descarte imediato sem usar a Lixeira.\nD) Errada: Esvaziar remove os itens da Lixeira. A operação de retorno à pasta original chama-se Restaurar.\nE) Errada: Restaurar devolve o item ao local de onde foi excluído, mesmo quando esse local não é a Área de Trabalho.",
      "fundamento": "A interface reúne em uma única Lixeira os itens disponíveis de unidades compatíveis, mas a configuração de capacidade é feita por unidade. Se a opção de remoção imediata estiver ativa, uma exclusão comum pode não produzir item recuperável na Lixeira. O usuário deve distinguir essa configuração persistente de Shift + Delete, que determina a exclusão direta para a ação selecionada.\n\nPropriedades da Lixeira e atalhos de exclusão",
      "macete": "A configuração de tamanho controla a retenção. Shift + Delete ignora a Lixeira e Esvaziar retira os itens já armazenados nela.",
      "erroComum": "Supor que todo Delete vai para a Lixeira, mesmo com a remoção imediata configurada.",
      "comoBancaPensa": "Presumir que todo Delete seja reversível, inclusive quando a unidade está configurada para exclusão imediata."
    }
  },
  {
    "id": "PCPE-62173",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows 11",
    "subassunto": "Atalho para nova pasta e operações de arquivo",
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
    "enunciado": "Considere um usuário do sistema operacional Windows 11, em português, que utiliza o Explorador de Arquivos para organizar seus documentos. Acerca das operações com arquivos e pastas, assinale a alternativa correta.",
    "alternativas": [
      "Ao se arrastar um arquivo de uma pasta para outra situada na mesma unidade de disco, o item é copiado, permanecendo também no local de origem.",
      "O atalho Ctrl + X, seguido de Ctrl + V, copia o arquivo selecionado, mantendo o original na pasta de origem.",
      "Os arquivos excluídos de um pen drive são enviados para a Lixeira do Windows, de onde podem ser restaurados para a mídia removível.",
      "A criação de uma nova pasta somente é possível pelo menu de contexto do Explorador de Arquivos, não havendo atalho de teclado correspondente.",
      "O atalho Ctrl + Shift + N cria uma nova pasta no local exibido pelo Explorador de Arquivos."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "operações com arquivos e pastas",
    "cognitivo": {
      "motivo": "Chamar o resultado de Recortar e Colar de cópia apenas porque as duas operações usam Ctrl + V.",
      "palavraCritica": "operações com arquivos e pastas"
    },
    "comentario": {
      "resolucao": "E. Ctrl + Shift + N cria uma pasta na localização exibida pelo Explorador de Arquivos. O comando atua no diretório aberto e depende de permissão de gravação nesse local.\n\nAlternativa por alternativa:\nA) Errada: Entre pastas do mesmo volume, o arraste comum move o arquivo. A cópia pode ser escolhida com Ctrl durante o arraste.\nB) Errada: Ctrl + X aciona Recortar. A colagem correspondente completa o movimento do arquivo para outra pasta.\nC) Errada: A exclusão de arquivos de um pen drive normalmente ignora a Lixeira local quando a unidade é tratada como removível.\nD) Errada: A criação de pastas pode ser acionada pela interface ou por Ctrl + Shift + N, de modo que o menu de contexto não é exclusivo.\nE) Certa: O atalho cria uma pasta no diretório apresentado no Explorador, conforme o comando pedido.",
      "fundamento": "O Explorer oferece ações de criação, cópia e movimentação. Ctrl + N abre uma nova janela, ao passo que Ctrl + Shift + N cria uma pasta. Ctrl + C seguido de Ctrl + V conserva o original ao copiar. Ctrl + X seguido de Ctrl + V realiza o movimento. O efeito do arraste comum depende ainda de a origem e o destino estarem no mesmo volume.\n\nAtalhos do Explorador de Arquivos",
      "macete": "Ctrl+N abre janela. Ctrl+Shift+N cria pasta.",
      "erroComum": "Confundir Ctrl+N (nova janela) com Ctrl+Shift+N (nova pasta).",
      "comoBancaPensa": "Chamar o resultado de Recortar e Colar de cópia apenas porque as duas operações usam Ctrl + V."
    }
  },
  {
    "id": "PCPE-68155",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows 11",
    "subassunto": "Restauração de itens na Lixeira",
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
    "enunciado": "Acerca da Lixeira do Windows 11, em sua configuração padrão, assinale a alternativa correta:",
    "alternativas": [
      "Arquivos excluídos de um pen drive são enviados para a Lixeira e podem ser restaurados normalmente.",
      "O atalho Shift + Delete envia o arquivo selecionado para a Lixeira, sem solicitar confirmação.",
      "A Lixeira possui capacidade ilimitada, armazenando todos os arquivos excluídos até que o usuário a esvazie.",
      "Ao selecionar um item na Lixeira e acionar a opção Restaurar, o item retorna ao local de onde foi excluído.",
      "O comando Esvaziar Lixeira move os arquivos excluídos para a pasta Documentos do usuário."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "Lixeira do Windows 11",
    "cognitivo": {
      "motivo": "Escolher uma pasta fixa como destino, ignorando que cada item guarda sua localização original.",
      "palavraCritica": "Lixeira do Windows 11"
    },
    "comentario": {
      "resolucao": "D. O comando Restaurar devolve o item ao local de onde ele foi excluído. Para isso, o arquivo precisa continuar disponível na Lixeira.\n\nAlternativa por alternativa:\nA) Errada: Mídias reconhecidas como removíveis, como pen drives comuns, normalmente não encaminham itens excluídos à Lixeira local.\nB) Errada: Shift + Delete seleciona a exclusão sem passar pela Lixeira. O erro está no destino atribuído ao comando.\nC) Errada: O espaço reservado à Lixeira pode ser configurado e tem limite. A retenção não é ilimitada.\nD) Certa: Restaurar usa o local original do item como destino. O usuário pode consultar a origem na interface da Lixeira.\nE) Errada: Esvaziar remove os itens retidos. Esse comando não transfere os arquivos para a pasta Documentos.",
      "fundamento": "Ao abrir a Lixeira, o usuário pode encontrar o nome do item e sua localização original. Restaurar usa essa informação para devolver o arquivo à pasta anterior. Esvaziar cumpre função diferente e elimina os itens que ainda estavam retidos. A possibilidade de recuperação pelo recurso depende de a exclusão ter passado pela Lixeira e de o item não ter sido removido dela.\n\nOperações da Lixeira no Windows",
      "macete": "Restaurar recupera um item retido para sua origem. Shift + Delete e Esvaziar seguem caminhos que não oferecem essa restauração pela Lixeira.",
      "erroComum": "Achar que Restaurar leva o item a uma pasta fixa, e não ao local de origem.",
      "comoBancaPensa": "Escolher uma pasta fixa como destino, ignorando que cada item guarda sua localização original."
    }
  },
  {
    "id": "PCPE-56419",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows 11",
    "subassunto": "Alinhamento da barra de tarefas",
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
    "enunciado": "Assinale a alternativa que apresenta o caminho correto para realizar esse ajuste.",
    "alternativas": [
      "Gerenciador de Tarefas, guia Desempenho.",
      "Explorador de Arquivos, guia Exibir.",
      "Painel de Controle, opção Sistema e Segurança.",
      "Configurações, seção Personalização, item Barra de tarefas."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "Assinale a alternativa que apresenta o caminho correto",
    "cognitivo": {
      "motivo": "Confundir alinhamento dos ícones com deslocamento da barra inteira para outra borda.",
      "palavraCritica": "Assinale a alternativa que apresenta o caminho correto"
    },
    "comentario": {
      "resolucao": "D. No Windows 11, abra Configurações, Personalização e Barra de tarefas. Em Comportamentos da barra de tarefas, altere Alinhamento da barra de tarefas para Esquerda.\n\nAlternativa por alternativa:\nA) Errada: A guia Desempenho do Gerenciador de Tarefas acompanha recursos do computador. Ela não configura o alinhamento dos ícones.\nB) Errada: As opções de exibição do Explorador alteram a visualização de arquivos e pastas, sem controlar a barra de tarefas.\nC) Errada: Sistema e Segurança é uma categoria do Painel de Controle. Ela não é o caminho para escolher esse alinhamento.\nD) Certa: A seção Barra de tarefas dentro de Personalização contém a opção de alinhamento em seus comportamentos.",
      "fundamento": "O ajuste faz parte da personalização da interface do Windows. Ele desloca horizontalmente o botão Iniciar e os ícones para a esquerda da barra. A barra continua na parte inferior no comportamento padrão descrito. Também é possível chegar às mesmas configurações pelo menu de contexto da própria barra. Para localizar o controle, é preciso expandir Comportamentos da barra de tarefas.\n\nSuporte da Microsoft, personalização da barra de tarefas",
      "macete": "Configurações, Personalização, Barra de tarefas, Comportamentos, Alinhamento.",
      "erroComum": "Procurar o ajuste de aparência no Painel de Controle ou no Explorador de Arquivos.",
      "comoBancaPensa": "Confundir alinhamento dos ícones com deslocamento da barra inteira para outra borda."
    },
    "textoApoio": "No Windows 11, em português, o menu Iniciar e os ícones da barra de tarefas aparecem, por padrão, centralizados na parte inferior da tela. Um usuário deseja alterar esse alinhamento para a esquerda, como nas versões anteriores do sistema."
  },
  {
    "id": "PCPE-61239",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows 11",
    "subassunto": "Impressora padrão e gerenciamento da fila",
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
    "enunciado": "Acerca da configuração de impressoras no Windows, assinale a opção correta.",
    "alternativas": [
      "A impressora padrão é a que recebe os trabalhos quando o usuário não escolhe outra, e sua definição é feita nas configurações do sistema.",
      "A impressão em fila exige que o usuário aguarde a conclusão de cada documento antes de enviar o seguinte ao equipamento de impressão.",
      "A instalação de impressora de rede depende da conexão física do equipamento ao computador do usuário, por meio de cabo USB ou paralelo.",
      "A impressão em ambos os lados do papel, quando não disponível no equipamento, não pode ser suprida por procedimento manual do usuário.",
      "O cancelamento de um documento na fila de impressão exige a reinstalação do driver, pois a fila não admite a remoção de trabalhos já enviados."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "configuração de impressoras",
    "cognitivo": {
      "motivo": "Achar que só existe uma impressora disponível depois que uma delas é marcada como padrão.",
      "palavraCritica": "configuração de impressoras"
    },
    "comentario": {
      "resolucao": "A. A impressora padrão recebe os trabalhos quando se mantém a seleção padrão do sistema. Ela pode ser definida em Configurações, na seção de impressoras e scanners.\n\nAlternativa por alternativa:\nA) Certa: O Windows oferece seleção de impressora padrão e permite escolher outro equipamento para um trabalho específico.\nB) Errada: A fila permite enviar vários trabalhos mesmo se o primeiro ainda estiver em impressão. Eles aguardam processamento na ordem aplicável.\nC) Errada: Impressoras de rede podem ser acessadas pela rede local sem ligação USB ou paralela direta ao computador do usuário.\nD) Errada: A impressão frente e verso pode ser feita manualmente, com nova passagem do papel quando a impressão automática bilateral não estiver disponível.\nE) Errada: A fila permite cancelar um trabalho. A reinstalação do driver é uma medida distinta, usada em certos problemas de funcionamento.",
      "fundamento": "O Windows pode gerenciar automaticamente a escolha da impressora padrão. Para fixar uma específica manualmente, é possível desativar esse gerenciamento e selecionar o equipamento desejado. A fila controla trabalhos enviados e pendentes, podendo permitir cancelamento antes da conclusão. A forma de conexão do equipamento e a escolha de impressora padrão resolvem problemas diferentes.\n\nSuporte da Microsoft, configuração de impressoras",
      "macete": "Na seção Impressoras e scanners é possível definir a impressora padrão e abrir a fila para consultar trabalhos.",
      "erroComum": "Achar que a impressora padrão impede escolher outra em um trabalho específico.",
      "comoBancaPensa": "Achar que só existe uma impressora disponível depois que uma delas é marcada como padrão."
    }
  },
  {
    "id": "PCPE-61598",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows 11",
    "subassunto": "Configurações e Windows Update",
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
    "enunciado": "Um servidor recebeu um computador novo, com o sistema operacional Microsoft Windows 11, em português, e precisa realizar os ajustes iniciais do equipamento antes de disponibilizá-lo para uso na unidade.",
    "alternativas": [
      "A instalação de atualizações de segurança no Windows 11 exige a formatação prévia da partição do sistema, procedimento necessário para preservar a integridade dos arquivos do usuário.",
      "O Painel de Controle foi definitivamente removido do Windows 11, de modo que todos os ajustes passaram a ser realizados exclusivamente pelo aplicativo Configurações.",
      "O recurso Histórico da Área de Transferência, acionado pela combinação Windows + V, permite restaurar arquivos que já tenham sido excluídos definitivamente do computador.",
      "O Gerenciador de Tarefas do Windows 11 limita-se a exibir a lista de processos em execução, não sendo possível, por meio dele, encerrar um aplicativo que deixou de responder.",
      "O aplicativo Configurações concentra os ajustes de sistema, contas, rede e privacidade, sendo por meio de sua seção Windows Update que se verifica a disponibilidade de atualizações do sistema operacional."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "configuração e de manutenção do Windows 11",
    "cognitivo": {
      "motivo": "Supor que a migração de alguns ajustes torne o Painel de Controle indisponível para todos os demais.",
      "palavraCritica": "configuração e de manutenção do Windows 11"
    },
    "comentario": {
      "resolucao": "E. O aplicativo Configurações reúne áreas como Sistema, Contas, Rede e Internet e Privacidade e segurança. Sua página Windows Update permite verificar a disponibilidade de atualizações do Windows.\n\nAlternativa por alternativa:\nA) Errada: Atualizações de segurança são instaladas pelo mecanismo de atualização. Formatar a partição não é condição para aplicá-las.\nB) Errada: O Painel de Controle ainda existe no Windows 11, embora muitas tarefas tenham migrado para Configurações.\nC) Errada: Windows + V abre o histórico de itens copiados ou recortados quando habilitado. Não restaura arquivos excluídos definitivamente.\nD) Errada: O Gerenciador de Tarefas permite selecionar um aplicativo ou processo e usar Finalizar tarefa nas situações cabíveis.\nE) Certa: Windows Update é uma seção de Configurações e permite consultar e instalar atualizações do sistema.",
      "fundamento": "O usuário pode abrir Configurações e acessar Windows Update para buscar atualizações ou verificar o estado das instalações. Esse fluxo difere de reinstalar o sistema ou formatar a unidade. Algumas configurações tradicionais ainda podem estar no Painel de Controle. O histórico da Área de Transferência gerencia itens preparados para colagem, enquanto o Gerenciador de Tarefas atua sobre aplicativos, processos e desempenho.\n\nConfigurações do Windows 11 e atalhos",
      "macete": "Windows + I abre Configurações. Windows + V abre o histórico da Área de Transferência.",
      "erroComum": "Supor que o Painel de Controle sumiu porque vários ajustes migraram para Configurações.",
      "comoBancaPensa": "Supor que a migração de alguns ajustes torne o Painel de Controle indisponível para todos os demais."
    },
    "textoApoio": "A respeito dos recursos de configuração e de manutenção do Windows 11, assinale a afirmativa correta."
  },
  {
    "id": "PCPE-62247",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows 11",
    "subassunto": "Resolução, escala e imagem da área de trabalho",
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
    "enunciado": "Acerca das configurações básicas do Windows 11, assinale a opção correta.",
    "alternativas": [
      "A resolução da tela é alterada exclusivamente pelo Painel de Controle, na opção Programas e Recursos, uma vez que o aplicativo Configurações não oferece ajustes de vídeo.",
      "O protetor de tela foi removido do Windows 11, de modo que não é mais possível configurar uma animação a ser exibida após um período de inatividade do computador.",
      "A instalação de uma impressora no Windows 11 é feita exclusivamente pela opção Rede e Internet > Ethernet, pois toda impressora deve estar conectada a um cabo de rede.",
      "No aplicativo Configurações, a opção Sistema > Tela permite ajustar a resolução e a escala do monitor, e a opção Personalização > Tela de fundo define a imagem da área de trabalho.",
      "A opção Personalização > Cores serve para alterar a resolução da tela, sendo essa a única forma de aumentar o tamanho dos ícones e dos textos exibidos pelo sistema."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "configurações básicas do Windows 11",
    "cognitivo": {
      "motivo": "Tentar aumentar os elementos apenas alterando a resolução, sem considerar o ajuste de escala.",
      "palavraCritica": "configurações básicas do Windows 11"
    },
    "comentario": {
      "resolucao": "D. Em Configurações, Sistema e Tela permitem ajustar resolução e escala. Em Personalização, Tela de fundo permite escolher a imagem apresentada na área de trabalho.\n\nAlternativa por alternativa:\nA) Errada: Programas e Recursos trata de software instalado. O aplicativo Configurações oferece ajustes de monitor em Sistema e Tela.\nB) Errada: O protetor de tela segue disponível como configuração, inclusive para escolher o tempo de inatividade antes da ativação.\nC) Errada: Uma impressora pode usar conexões diferentes, inclusive USB ou rede sem fio. A instalação não é exclusiva da página Ethernet.\nD) Certa: A opção distingue corretamente os ajustes técnicos do monitor da escolha da imagem de fundo.\nE) Errada: A seção Cores controla elementos visuais e acentos. Ela não altera a resolução nem é o único ajuste de tamanho de texto.",
      "fundamento": "Resolução indica a quantidade de pixels usada na exibição. Escala altera o tamanho aparente de textos e elementos de interface e pode ser ajustada com a resolução mantida. A imagem da área de trabalho fica em Personalização porque se refere à aparência. O protetor de tela é outro recurso, ligado à inatividade, e não se confunde com o plano de fundo.\n\nSuporte da Microsoft, tela e personalização",
      "macete": "Resolução são pixels. Escala é o tamanho de textos e ícones. Imagem de fundo fica em Personalização.",
      "erroComum": "Tratar resolução, escala e tela de fundo como um mesmo ajuste.",
      "comoBancaPensa": "Tentar aumentar os elementos apenas alterando a resolução, sem considerar o ajuste de escala."
    }
  },
  {
    "id": "PCPE-54600",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows 11",
    "subassunto": "Limpeza de Disco e otimização de unidades",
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
    "enunciado": "O Windows 11 disponibiliza ferramentas para a manutenção e a otimização das unidades de armazenamento. A respeito dessas ferramentas, assinale a alternativa correta.",
    "alternativas": [
      "A ferramenta Limpeza de Disco remove arquivos temporários e desnecessários, liberando espaço na unidade.",
      "A desfragmentação é o procedimento recomendado para unidades SSD, pois prolonga a sua vida útil.",
      "Formatar uma unidade produz exatamente o mesmo efeito que desfragmentá-la.",
      "A ferramenta Limpeza de Disco apaga permanentemente todos os arquivos pessoais do usuário.",
      "O sistema de arquivos NTFS não é compatível com o Windows 11."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "manutenção e a otimização",
    "cognitivo": {
      "motivo": "Confundir manutenção de SSD com a desfragmentação tradicional aplicada a discos rígidos.",
      "palavraCritica": "manutenção e a otimização"
    },
    "comentario": {
      "resolucao": "A. A Limpeza de Disco permite selecionar categorias de arquivos dispensáveis, como arquivos temporários, e removê-las para recuperar espaço na unidade.\n\nAlternativa por alternativa:\nA) Certa: A ferramenta identifica categorias elegíveis para limpeza e permite remover o conteúdo selecionado para liberar espaço.\nB) Errada: O Windows pode otimizar SSDs, normalmente com operações como TRIM. A desfragmentação tradicional não é a recomendação geral para prolongar sua vida útil.\nC) Errada: Formatar prepara uma unidade com um sistema de arquivos. Desfragmentar reorganiza os fragmentos de arquivos em uma unidade.\nD) Errada: A Limpeza de Disco atua nas categorias selecionadas. Ela não apaga indiscriminadamente os arquivos pessoais.\nE) Errada: NTFS é compatível com o Windows 11 e é usual nas instalações do sistema.",
      "fundamento": "O efeito esperado depende da ferramenta. Limpeza libera espaço pela remoção de conteúdos elegíveis. A otimização adapta a operação ao tipo de unidade, tratando discos rígidos e SSDs de acordo com suas necessidades. Formatação muda a estrutura de armazenamento da unidade e pode apagar os dados nela existentes. Nenhuma dessas ações deve ser identificada apenas pelo fato de envolver o disco.\n\nSuporte da Microsoft, espaço livre e otimização",
      "macete": "Limpar libera espaço. Otimizar reorganiza o HD ou faz TRIM no SSD. Formatar recria o sistema de arquivos.",
      "erroComum": "Aplicar ao SSD a lógica de desfragmentação do HD, ou confundir limpar com formatar.",
      "comoBancaPensa": "Confundir manutenção de SSD com a desfragmentação tradicional aplicada a discos rígidos."
    }
  },
  {
    "id": "PCPE-54162",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows 11",
    "subassunto": "Identificação da ferramenta Limpeza de Disco",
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
    "enunciado": "Assinale a opção que indica corretamente a ferramenta do Windows 11 responsável por identificar e remover arquivos temporários e desnecessários, liberando espaço em disco.",
    "alternativas": [
      "Gerenciador de Tarefas.",
      "Desfragmentador e Otimizador de Unidades.",
      "Limpeza de Disco.",
      "Firewall do Windows Defender.",
      "Editor de Registro."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "arquivos temporários e desnecessários",
    "cognitivo": {
      "motivo": "Marcar o Otimizador de Unidades só porque ambas as ferramentas atuam sobre o armazenamento.",
      "palavraCritica": "arquivos temporários e desnecessários"
    },
    "comentario": {
      "resolucao": "C. A ferramenta pedida é a Limpeza de Disco. Ela procura categorias de arquivos elegíveis para remoção e permite recuperar espaço depois que o usuário escolhe o que deseja excluir.\n\nAlternativa por alternativa:\nA) Errada: O Gerenciador de Tarefas permite monitorar processos e recursos. Mesmo quando mostra uso de disco, ele não coleta temporários para limpeza.\nB) Errada: O Desfragmentador e Otimizador atua na organização ou manutenção da unidade. Essa função difere da remoção de conteúdo dispensável.\nC) Certa: A Limpeza de Disco é o utilitário descrito. Sua execução permite escolher quais categorias serão removidas.\nD) Errada: O Firewall do Windows Defender controla conexões e tráfego segundo regras. Sua tarefa é de segurança de rede.\nE) Errada: O Editor de Registro permite editar a configuração armazenada no Registro. Ele não é o utilitário indicado para limpar arquivos temporários.",
      "fundamento": "A frase “liberando espaço” indica que o objetivo é reduzir o conteúdo ocupado, enquanto “arquivos temporários” identifica o tipo de item visado. Esses sinais apontam para Limpeza de Disco entre as alternativas. O Windows também oferece formas de administrar armazenamento no aplicativo Configurações, mas a presença desses recursos não altera o papel da ferramenta nomeada no item.\n\nSuporte da Microsoft, liberação de espaço em disco",
      "macete": "Arquivos temporários e espaço livre: Limpeza de Disco.",
      "erroComum": "Marcar o Otimizador de Unidades porque também atua no armazenamento.",
      "comoBancaPensa": "Marcar o Otimizador de Unidades só porque ambas as ferramentas atuam sobre o armazenamento."
    },
    "textoApoio": "O Microsoft Windows 11, em sua configuração padrão e em português, apresenta um conjunto de ferramentas nativas para o gerenciamento e a manutenção do sistema operacional."
  },
  {
    "id": "PCPE-56433",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Windows 11",
    "subassunto": "BitLocker e proteção de dados na unidade",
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
    "enunciado": "A respeito desses recursos, assinale a opção correta.",
    "alternativas": [
      "O BitLocker criptografa a unidade de armazenamento, de modo que os dados permaneçam ilegíveis caso o disco seja retirado do equipamento e conectado a outro computador.",
      "O Windows Hello substitui a conta de usuário do sistema, o que dispensa a criação de credenciais e o vínculo do acesso a um perfil específico.",
      "O Ponto de Restauração, quando aplicado, devolve os arquivos pessoais do usuário exatamente ao estado em que se encontravam na data de criação do ponto.",
      "As áreas de trabalho virtuais criam partições independentes no disco, cada uma com sua própria cópia do sistema operacional e dos programas instalados.",
      "O Controle de Conta de Usuário impede a instalação de qualquer programa no equipamento, ainda que a operação seja autorizada por um administrador."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "A respeito desses recursos",
    "cognitivo": {
      "motivo": "Tratar o PIN de entrada ou o UAC como substituto da criptografia de unidade.",
      "palavraCritica": "A respeito desses recursos"
    },
    "comentario": {
      "resolucao": "A. O BitLocker criptografa volumes para proteger os dados armazenados. Se a unidade for retirada e ligada a outro computador, seu conteúdo fica ilegível enquanto permanecer bloqueada e não houver um meio autorizado de desbloqueá-la.\n\nAlternativa por alternativa:\nA) Certa: A criptografia de unidade protege contra leitura de dados em outro equipamento quando não se dispõe do mecanismo de desbloqueio.\nB) Errada: O Windows Hello fornece meios de autenticação, como PIN e biometria, vinculados à conta usada. A conta continua existindo.\nC) Errada: A Restauração do Sistema reverte arquivos e configurações do sistema. Ela não fornece uma cópia histórica de todos os documentos pessoais.\nD) Errada: As áreas de trabalho virtuais organizam janelas na mesma sessão. Elas não particionam a unidade nem duplicam o sistema.\nE) Errada: O Controle de Conta de Usuário solicita consentimento ou credenciais para elevação. Uma autorização válida pode permitir a operação.",
      "fundamento": "O BitLocker protege dados em repouso. A simples conexão física da unidade a outro computador não disponibiliza o conteúdo quando o volume continua bloqueado. A chave ou outro protetor autorizado pode permitir o acesso. Windows Hello, Restauração do Sistema e UAC atuam, respectivamente, na autenticação, na recuperação de configurações e na elevação de privilégios. É a criptografia da unidade que responde à situação descrita.\n\nSuporte da Microsoft, BitLocker e recuperação",
      "macete": "O BitLocker criptografa uma unidade. Um ponto de restauração serve para desfazer alterações do sistema sem restaurar os arquivos pessoais a um estado anterior.",
      "erroComum": "Achar que a senha de entrada ou o UAC protegem o disco retirado do computador.",
      "comoBancaPensa": "Tratar o PIN de entrada ou o UAC como substituto da criptografia de unidade."
    },
    "textoApoio": "Um servidor recebeu um computador com Windows 11, versão em português, e precisa conhecer os recursos de proteção e de recuperação do ambiente antes de colocá-lo em uso na repartição, que trata de dados sensíveis."
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE265);
