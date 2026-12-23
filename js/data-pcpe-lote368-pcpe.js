/* QuestLab v2 · PC-PE · Lote 368 · Informática
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE368 = [
  {
    "id": "PCPE-54157",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Backup",
    "subassunto": "Backup diferencial",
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
    "enunciado": "Um técnico responsável pela infraestrutura de TI de um órgão público precisa definir uma política de backup que minimize o tempo de restauração em caso de perda de dados, equilibrando esse objetivo com o consumo de espaço de armazenamento.\n\nAssinale a opção que apresenta corretamente uma característica do backup do tipo diferencial.",
    "alternativas": [
      "Copia apenas os arquivos alterados desde o último backup, seja ele completo ou diferencial, exigindo múltiplos arquivos para a restauração completa.",
      "Copia todos os arquivos alterados desde o último backup completo, exigindo apenas o último backup completo e o último diferencial para a restauração total.",
      "Copia integralmente todos os arquivos do sistema, independentemente de terem sido alterados, a cada execução.",
      "Não permite a restauração parcial de arquivos específicos, apenas a restauração de todo o volume de dados.",
      "É executado exclusivamente em mídias óticas, não sendo compatível com armazenamento em nuvem."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "uma característica do backup do tipo diferencial",
    "cognitivo": {
      "motivo": "O enunciado cita restauração rápida, o ponto forte do diferencial frente ao incremental.",
      "palavraCritica": "uma característica do backup do tipo diferencial"
    },
    "comentario": {
      "resolucao": "B. O diferencial copia o que mudou desde o último completo; a restauração usa o completo mais o diferencial mais recente.\n\nAlternativa por alternativa:\nA) Errada: Errada: descreve o incremental, que parte do último backup de qualquer tipo.\nB) Certa: Correta: base no completo e restauração com apenas dois conjuntos.\nC) Errada: Errada: copiar tudo a cada execução é o backup completo.\nD) Errada: Errada: é possível recuperar arquivos isolados de um backup diferencial.\nE) Errada: Errada: o tipo de backup não depende da mídia, inclusive nuvem serve.",
      "fundamento": "Base de referência do diferencial\n\nNos tipos tradicionais, o que muda é a referência usada para escolher os arquivos. O diferencial sempre se compara com o último completo e não marca os arquivos como salvos; por isso cresce dia após dia. Para restaurar, bastam o completo e o último diferencial. O incremental ocupa menos espaço, mas a restauração depende de toda a cadeia. Assim, o diferencial equilibra tempo de restauração e espaço.",
      "macete": "Diferencial: completo mais o último.",
      "erroComum": "Trocar a definição de diferencial pela de incremental.",
      "comoBancaPensa": "O enunciado cita restauração rápida, o ponto forte do diferencial frente ao incremental."
    }
  },
  {
    "id": "PCPE-56453",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Backup",
    "subassunto": "Backup completo",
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
    "enunciado": "Assinale a opção que apresenta o tipo de becape que copia todos os arquivos selecionados pelo usuário, independentemente de terem sido alterados desde a última cópia realizada.",
    "alternativas": [
      "Completo.",
      "Incremental.",
      "Diferencial.",
      "Espelhado.",
      "Parcial."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "independentemente de terem sido alterados",
    "cognitivo": {
      "motivo": "A expressão independentemente de alteração é a definição direta do completo.",
      "palavraCritica": "independentemente de terem sido alterados"
    },
    "comentario": {
      "resolucao": "A. Copiar todos os arquivos selecionados, sem olhar se mudaram, é o backup completo, também chamado normal.\n\nAlternativa por alternativa:\nA) Certa: Correta: o completo copia todo o conjunto escolhido a cada execução.\nB) Errada: Errada: o incremental só pega o que mudou desde a última cópia.\nC) Errada: Errada: o diferencial só pega o que mudou desde o último completo.\nD) Errada: Errada: espelhamento replica o estado atual, inclusive exclusões.\nE) Errada: Errada: parcial não é o nome do tipo que copia tudo que foi selecionado.",
      "fundamento": "Backup normal ou completo\n\nO backup completo é a base das outras estratégias. Gasta mais tempo e espaço, porém a restauração é a mais simples, pois um único conjunto contém tudo. Depois de copiar, ele marca os arquivos como salvos, limpando o atributo de arquivo no Windows. O espelhamento não guarda versões, de modo que não substitui o histórico. Por isso é comum fazer um completo semanal e cópias parciais nos demais dias.",
      "macete": "Tudo, mudou ou não: completo.",
      "erroComum": "Confundir completo com espelhamento por ambos abrangerem tudo.",
      "comoBancaPensa": "A expressão independentemente de alteração é a definição direta do completo."
    }
  },
  {
    "id": "PCPE-58996",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Backup",
    "subassunto": "Backup incremental",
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
    "enunciado": "A política de cópias de segurança de um órgão público prevê a execução de um backup completo aos domingos e cópias diárias nos demais dias da semana. Sobre tipos de backup e estratégias de proteção de dados, assinale a alternativa correta.",
    "alternativas": [
      "O backup diferencial copia somente os arquivos criados ou alterados desde o último backup diferencial realizado, o que torna cada cópia progressivamente menor ao longo da semana.",
      "A estratégia conhecida como regra 3-2-1 recomenda manter três cópias dos dados na mesma mídia e no mesmo local físico, de modo a facilitar a restauração imediata em caso de incidente.",
      "O espelhamento de discos em RAID 1 substitui integralmente a política de backup, uma vez que protege os dados contra exclusão acidental, corrupção lógica e ação de ransomware.",
      "O backup incremental copia apenas os arquivos criados ou alterados desde o último backup de qualquer tipo, o que reduz o tempo de cópia, mas exige, na restauração, o último backup completo somado a todos os incrementais posteriores, na ordem em que foram gerados.",
      "O backup completo, por copiar todos os arquivos selecionados, é o mais rápido de executar e o mais lento de restaurar entre as três modalidades tradicionais."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "um backup completo aos domingos",
    "cognitivo": {
      "motivo": "A questão testa cada tipo e acrescenta a regra 3-2-1 e o RAID como armadilhas.",
      "palavraCritica": "um backup completo aos domingos"
    },
    "comentario": {
      "resolucao": "D. O incremental copia o que mudou desde a última cópia de qualquer tipo, e a restauração precisa do completo e de todos os incrementais, em ordem.\n\nAlternativa por alternativa:\nA) Errada: Errada: o diferencial parte do último completo e tende a crescer na semana.\nB) Errada: Errada: a regra 3-2-1 pede duas mídias diferentes e uma cópia externa.\nC) Errada: Errada: RAID 1 replica exclusões e ransomware, não é backup.\nD) Certa: Correta: descreve o ganho na cópia e o custo na restauração.\nE) Errada: Errada: o completo é o mais lento para gravar e o mais simples de restaurar.",
      "fundamento": "Cadeia incremental\n\nCada incremental registra só as mudanças ocorridas após o backup anterior. Isso torna a execução rápida e pequena, mas a recuperação precisa aplicar o completo e depois cada incremental na sequência, e a perda de um deles compromete o que vem a seguir. RAID trata da disponibilidade diante de falha de disco, enquanto backup preserva versões anteriores para recuperar dados apagados ou criptografados.",
      "macete": "Incremental grava rápido e restaura devagar.",
      "erroComum": "Achar que espelho em disco dispensa backup.",
      "comoBancaPensa": "A questão testa cada tipo e acrescenta a regra 3-2-1 e o RAID como armadilhas."
    }
  },
  {
    "id": "PCPE-59830",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Backup",
    "subassunto": "Incremental e diferencial",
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
    "enunciado": "Acerca dos procedimentos de backup adotados para assegurar a disponibilidade e a recuperação de dados, assinale a alternativa correta.",
    "alternativas": [
      "O backup incremental copia, a cada execução, todos os arquivos selecionados, independentemente de terem sido alterados, o que o torna o tipo mais rápido de ser executado.",
      "O backup diferencial copia apenas os arquivos alterados desde o último backup incremental, motivo pelo qual seu tamanho diminui a cada nova execução.",
      "O backup incremental copia os arquivos criados ou alterados desde o último backup de qualquer tipo, ao passo que o diferencial copia tudo o que foi alterado desde o último backup completo.",
      "A regra 3-2-1 recomenda a manutenção de três cópias dos dados, armazenadas na mesma mídia e no mesmo local físico, a fim de facilitar a restauração.",
      "O armazenamento das cópias em serviço de nuvem dispensa a realização de testes de restauração, uma vez que a integridade dos arquivos é assegurada contratualmente pelo provedor."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "assegurar a disponibilidade e a recuperação de dados",
    "cognitivo": {
      "motivo": "Distratores prometem segurança sem teste ou na mesma mídia.",
      "palavraCritica": "assegurar a disponibilidade e a recuperação de dados"
    },
    "comentario": {
      "resolucao": "C. Incremental olha a última cópia de qualquer tipo; diferencial olha o último completo.\n\nAlternativa por alternativa:\nA) Errada: Errada: copiar tudo sempre é o completo, e não o incremental.\nB) Errada: Errada: o diferencial usa o completo como referência e cresce com o tempo.\nC) Certa: Correta: compara corretamente os pontos de referência dos dois tipos.\nD) Errada: Errada: a regra 3-2-1 exige mídias distintas e cópia fora do local.\nE) Errada: Errada: sem teste de restauração não há garantia de que a cópia sirva.",
      "fundamento": "Referência de cada tipo\n\nA diferença está no marco: o incremental parte da última cópia, seja completa ou incremental, e zera o marcador; o diferencial parte do último completo e não zera. A regra 3-2-1 pede três cópias, em dois tipos de mídia, uma delas fora do local. Armazenar na nuvem não elimina a verificação periódica, pois o arquivo pode estar incompleto, corrompido ou inacessível quando for preciso.",
      "macete": "Incremental: último qualquer; diferencial: último cheio.",
      "erroComum": "Inverter os marcos de incremental e diferencial.",
      "comoBancaPensa": "Distratores prometem segurança sem teste ou na mesma mídia."
    }
  },
  {
    "id": "PCPE-61594",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Backup",
    "subassunto": "Tipos de backup e regra 3-2-1",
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
    "enunciado": "Uma delegacia especializada precisa implantar uma rotina de cópias de segurança para os arquivos produzidos diariamente pela equipe, buscando equilíbrio entre o tempo de execução das cópias e a rapidez do processo de restauração.\n\nSobre os tipos e as boas práticas de backup, avalie as afirmativas a seguir e assinale (V) para a verdadeira e (F) para a falsa.\n( ) O backup completo copia todos os dados selecionados a cada execução, independentemente de terem sido modificados desde a cópia anterior.\n( ) O backup incremental copia os arquivos alterados desde o último backup, seja ele completo ou incremental, de modo que a restauração exige o último backup completo e todos os incrementais posteriores a ele.\n( ) O backup diferencial copia os arquivos alterados desde o último backup incremental, razão pela qual seu tamanho diminui a cada nova execução.\n( ) A regra 3-2-1 recomenda manter três cópias dos dados, gravadas em dois tipos distintos de mídia, sendo ao menos uma delas armazenada fora do local de origem.\n\nAs afirmativas são, respectivamente,",
    "alternativas": [
      "V – V – F – V.",
      "V – F – V – F.",
      "F – V – V – V.",
      "V – V – V – F.",
      "F – F – V – V."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "avalie as afirmativas a seguir",
    "cognitivo": {
      "motivo": "Sequência V/F com um só item falso, construído com inversão dupla.",
      "palavraCritica": "avalie as afirmativas a seguir"
    },
    "comentario": {
      "resolucao": "A. A sequência é V, V, F, V: o terceiro item atribui ao diferencial a referência errada e o comportamento oposto.\n\nAlternativa por alternativa:\nA) Certa: Correta: os itens 1, 2 e 4 são verdadeiros, e o 3 é falso.\nB) Errada: Errada: o segundo item é verdadeiro, e o terceiro é falso.\nC) Errada: Errada: o primeiro item é verdadeiro e o terceiro é falso.\nD) Errada: Errada: a regra 3-2-1 do último item está correta.\nE) Errada: Errada: os dois primeiros itens são verdadeiros.",
      "fundamento": "Julgamento de afirmativas\n\nO completo copia todo o conjunto; o incremental, o que mudou desde o último completo ou incremental; o diferencial, o que mudou desde o último completo, ficando maior a cada execução até o próximo completo. A regra 3-2-1 protege contra falha de mídia e desastre local: três cópias, dois meios, uma externa. Julgue item a item antes de olhar as sequências.",
      "macete": "Diferencial acumula, não diminui.",
      "erroComum": "Aceitar o terceiro item por parecer definição de diferencial.",
      "comoBancaPensa": "Sequência V/F com um só item falso, construído com inversão dupla."
    }
  },
  {
    "id": "PCPE-62254",
    "disciplina": "TI e Segurança Cibernética",
    "assunto": "Backup",
    "subassunto": "Marcação de arquivos no backup",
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
    "enunciado": "Um setor administrativo precisa definir a rotina de cópias de segurança dos arquivos armazenados em seus computadores. Em relação aos tipos de backup, assinale a alternativa correta.",
    "alternativas": [
      "O backup diferencial copia apenas os arquivos alterados desde o último backup incremental, e a restauração exige todos os incrementais anteriores.",
      "O backup incremental copia os arquivos criados ou alterados desde o último backup normal ou incremental e marca esses arquivos como copiados.",
      "O backup normal copia apenas os arquivos modificados no dia, sendo o tipo que ocupa menos espaço e exige menos tempo para ser executado.",
      "Na restauração com backup diferencial, é necessário utilizar o último backup normal e todos os backups diferenciais realizados desde então.",
      "O backup de cópia copia todos os arquivos selecionados e marca cada um deles como copiado, interferindo na rotina dos backups incrementais."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "rotina de cópias de segurança dos arquivos armazenados",
    "cognitivo": {
      "motivo": "A questão cobra a marcação, detalhe que separa os tipos no Windows.",
      "palavraCritica": "rotina de cópias de segurança dos arquivos armazenados"
    },
    "comentario": {
      "resolucao": "B. O incremental copia o que mudou desde o último normal ou incremental e marca os arquivos como copiados.\n\nAlternativa por alternativa:\nA) Errada: Errada: o diferencial parte do último backup normal, não do incremental.\nB) Certa: Correta: descreve a referência e a marcação do backup incremental.\nC) Errada: Errada: o normal copia todos os arquivos, sendo o maior e mais demorado.\nD) Errada: Errada: com diferencial basta o último normal e o último diferencial.\nE) Errada: Errada: o backup de cópia não marca os arquivos como copiados.",
      "fundamento": "Atributo de arquivo\n\nNa classificação do utilitário de backup do Windows, normal e incremental desmarcam o atributo de arquivo, isto é, registram o que já foi salvo. Diferencial e de cópia não mexem nele. O backup diário, por sua vez, seleciona pela data de modificação do dia. O de cópia serve para gerar um conjunto avulso sem atrapalhar a sequência dos incrementais.",
      "macete": "Normal e incremental marcam; diferencial e cópia não.",
      "erroComum": "Pensar que todo backup marca os arquivos como salvos.",
      "comoBancaPensa": "A questão cobra a marcação, detalhe que separa os tipos no Windows."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE368);
