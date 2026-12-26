/* =====================================================================
   QUESTLAB — Camada de Dados
   Banco inicial de questões INÉDITAS geradas em estilo CEBRASPE
   (Módulo 11), com metadados completos (Módulo 1), engenharia
   cognitiva (Módulo 3) e comentários fundamentados (Módulo 6).
   As estatísticas de frequência e probabilidade são ESTIMATIVAS
   baseadas no padrão histórico da banca — não garantias de prova.
   ===================================================================== */

const CONCURSOS = [
  { id: "PCAL",  nome: "Polícia Civil de Alagoas", prioridade: 1 },
  { id: "PF",    nome: "Polícia Federal", prioridade: 2 },
  { id: "PRF",   nome: "Polícia Rodoviária Federal", prioridade: 3 },
  { id: "PCDF",  nome: "Polícia Civil do Distrito Federal", prioridade: 4 },
  { id: "PCE",   nome: "Polícias Civis Estaduais (demais)", prioridade: 5 },
  { id: "SESAU", nome: "SESAU/AL — Especialista em Saúde", prioridade: 6 },
];

const CARGOS = ["Escrivão", "Agente", "Delegado", "Perito Criminal", "Papiloscopista"];

/* ---------------- DNA DA BANCA (Módulo 4) ----------------

   A LINHAGEM DESTE CAMPO, porque ela explica o formato atual.

   1ª forma — `incidencia`: um número de 0 a 100 que a tela desenhava como
   barra com "%" ao lado. Nunca foi medido; era ordenação editorial
   vestida de estatística. Para "termos absolutos" exibia 82% enquanto a
   medição em 292 itens reais de prova policial dava 11,0% de OCORRÊNCIA.

   2ª forma — `atencao` escrito à mão: faixa qualitativa (alta/media/
   baixa). Honesta quanto a não ser porcentagem, mas ainda assim opinião.
   E opinião que, confrontada com prova real, estava ERRADA na ordem:
   punha `termo-absoluto` e `exigencia-inexistente` em "alta" e
   `literalidade` em "media", quando nos itens reais literalidade é o
   mecanismo mais frequente por larga margem e termo absoluto é minoria.

   3ª forma — a atual: `atencao` continua no arquivo, mas DERIVADA da
   frequência de cada mecanismo nos itens de PROVA REAL do acervo, por
   limiares declarados:

       alta   ≥ 15% dos itens reais
       media    5% a 15%
       baixa  <  5%

   O validador refaz essa conta a cada build e quebra se o arquivo
   divergir da medição — do mesmo jeito que já faz com os pesos por
   disciplina. Mudar uma faixa à mão deixou de ser possível.

   O QUE É "ITEM REAL" AQUI. São os itens cujo `origem` aponta caderno
   aplicado da CEBRASPE (PC-AL 2021, PC-DF 2021, PF 2025, PC-PE 2024) —
   enunciado e gabarito da banca, não nossos. Ver `incidenciaRealPadroes()`
   em js/engine.js.

   RESSALVA QUE PRECISA ACOMPANHAR O NÚMERO. O enunciado é da banca; a
   classificação do mecanismo é NOSSA leitura de cada item. E a amostra é
   a que conseguimos obter, não uma amostra aleatória de provas. O que o
   número sustenta é a ORDEM entre mecanismos, não a precisão decimal.

   TRÊS GRANDEZAS QUE NÃO SE CONFUNDEM, e que a tela mostra separadas:
     • esta — frequência do mecanismo em itens REAIS de prova;
     • a composição deste banco — `composicaoPadroes()`, que mede o que
       NÓS escrevemos e existe para denunciar o próprio viés de autoria;
     • o desempenho do candidato por padrão — `statsPorPegadinha()`.

   Até a 7.162 o painel do DNA desenhava a barra com a segunda grandeza,
   apresentando a estatística das nossas questões como se fosse retrato da
   banca. A barra agora é a primeira; a composição do banco desceu para a
   linha de baixo, que é o lugar dela. */
const DNA_BANCA = [
  /* O nome era "Literalidade legal" e a descrição só falava em texto de
     lei — mas 276 dos 894 itens deste padrão estão em disciplinas sem lei
     nenhuma (99 em TI, 69 em Estatística, 47 em Português). Um leitor
     sinalizou justamente isso numa questão de pontuação: a estratégia
     mostrada não encaixava, porque mandava conferir o artigo.

     O mecanismo é o mesmo em todas elas — reproduzir a fonte e trocar uma
     palavra. O que muda é QUAL é a fonte: o artigo, a regra gramatical, a
     definição técnica, a fórmula. Já havia esse raciocínio registrado
     para a trilha de Fisioterapia; faltava trazê-lo para o catálogo. */
  { slug: "literalidade", nome: "Literalidade da fonte", atencao: "alta",
    desc: "Reprodução quase literal da fonte com UMA palavra trocada (ou nenhuma — e aí é C). É o mecanismo mais frequente nos itens reais medidos, com folga sobre o segundo colocado. A fonte muda com a disciplina: o artigo de lei em Direito (clássico na CF, arts. 5º e 144), a regra gramatical em Português, a definição ou o protocolo em TI, Estatística e saúde.",
    gatilho: "Compare palavra por palavra com a fonte nos pontos críticos — prazos, números, sujeitos, verbos, nomes de propriedades. Se você não sabe qual é a fonte exata, o item já venceu." },
  { slug: "troca-conceito", nome: "Troca/inversão de conceitos", atencao: "alta",
    desc: "Define corretamente um instituto, mas com o NOME de outro (concussão × corrupção passiva; excesso × desvio de poder; anulação × revogação).",
    gatilho: "Confira se o rótulo bate com a definição, não apenas se a definição 'soa certa'." },
  { slug: "troca-numerica", nome: "Troca numérica", atencao: "media",
    desc: "Altera prazos, quantidades e frações ('3 ou mais pessoas' em vez de 4, no conceito de organização criminosa).",
    gatilho: "Números em assertivas C/E são sempre ponto de verificação obrigatório." },
  { slug: "termo-absoluto", nome: "Termos absolutos", atencao: "media",
    desc: "Uso de 'sempre', 'nunca', 'somente', 'qualquer', 'todos'. Aparece menos do que os cursinhos sugerem, e NÃO indica gabarito: em 292 itens policiais reais a diferença de ERRADO foi de +6,3pp com IC95 de −12,0 a +24,5 — cruzando o zero. Normas literais podem ser absolutas (vedação à tortura).",
    gatilho: "Ao ver termo absoluto, procure a exceção. Achou exceção, é E; não achou, o termo não decide nada." },
  { slug: "restricao-indevida", nome: "Restrição indevida", atencao: "media",
    desc: "A banca pega uma regra ampla e a restringe ('somente durante o dia', 'apenas mediante mandado'). O conteúdo parece correto, mas o recorte torna a frase falsa.",
    gatilho: "Pergunte: a lei realmente limita a isso, ou há outras hipóteses?" },
  { slug: "verdade-mais-falso", nome: "Verdade + falso emendado", atencao: "baixa",
    desc: "Inicia com afirmação verdadeira e emenda uma conclusão falsa. O candidato valida o início e 'carrega' a confiança para o fim.",
    gatilho: "Julgue cada oração separadamente. Uma parte falsa torna TUDO errado." },
  { slug: "exigencia-inexistente", nome: "Exigência inexistente", atencao: "media",
    desc: "Acrescenta requisito que a norma não prevê ('desde que haja coabitação', 'exige-se o efetivo recebimento').",
    gatilho: "Desconfie de 'desde que', 'condicionado a', 'exige-se'." },
  { slug: "generalizacao", nome: "Generalização indevida", atencao: "baixa",
    desc: "Estende regra de um caso para todos ('todos os atos de polícia são discricionários').",
    gatilho: "Regra + 'todos/qualquer' = procure o contraexemplo." },
  { slug: "negacao-dupla", nome: "Negação dupla / embaralhamento", atencao: "baixa",
    desc: "Construções como 'não é incorreto afirmar que…', 'é inegável que não se pode negar…' que invertem o sentido e confundem a leitura. Duas negativas se anulam e viram uma afirmação.",
    gatilho: "Reescreva a frase na forma afirmativa antes de julgar. Cada 'não' inverte o sentido — conte-os." },
  { slug: "juris-mais-lei", nome: "Jurisprudência misturada à lei", atencao: "media",
    desc: "Combina texto legal com entendimento do STF/STJ (súmulas, teses de repercussão geral). A assertiva só fecha para quem conhece os dois.",
    gatilho: "Temas clássicos: busca domiciliar, insignificância, Maria da Penha, armas (perigo abstrato)." },
  { slug: "troca-sujeito", nome: "Troca de sujeitos/atribuições", atencao: "baixa",
    desc: "Atribui competência de um órgão/agente a outro (delegado arquiva IP; PF × PRF; MP × juiz).",
    gatilho: "Pergunte: QUEM pode praticar esse ato segundo a norma?" },
  /* Único padrão com ZERO ocorrências nos itens reais medidos. Foi
     catalogado a partir de material de cursinho, não de caderno aplicado,
     e o banco chegou a ter 9 itens nossos treinando-o. Fica no catálogo
     como alerta de leitura — inventar número de súmula é conduta possível
     em qualquer prova —, mas a tela precisa dizer que não o observamos,
     em vez de exibi-lo ao lado dos mecanismos que a banca de fato usa. */
  { slug: "juris-inventada", nome: "Jurisprudência/súmula inventada", atencao: "baixa", naoObservado: true,
    desc: "Cita súmula, tese ou informativo com NÚMERO fictício ou enunciado inexistente ('Súmula 999 do STF'). NÃO foi observado nenhuma vez nos itens de prova real que medimos — trate-o como cuidado de leitura, não como padrão da banca.",
    gatilho: "Número de súmula que 'não lembra' é sinal de alerta. Desconfie do conteúdo, não da aparência de autoridade." },
];

/* Limiares que convertem a frequência medida em faixa de atenção.
   Declarados aqui, e não escondidos no validador, para que discordar da
   calibragem seja mudar um número e recalcular. */
const LIMIARES_ATENCAO = { alta: 15, media: 5 };

/* ---------------- PALAVRAS PERIGOSAS (Módulo 5) ----------------
   vies: "E" = quando presente, a assertiva tende a ser Errada;
   "C" = tende a ser Certa; "N" = neutra, exige atenção. */
/* ---------------- Radar lexical, agora calibrado ----------------
   Estes marcadores eram classificados só por viés (E / C / neutro), com
   todos aparentando a mesma autoridade. A medição no próprio banco (1.863
   itens C/E) mostrou que essa igualdade é falsa e, em alguns casos, o viés
   declarado estava errado:

     exclusivamente ....... 80% ERRADO  (n=49)   forte
     automaticamente ...... 74% ERRADO  (n=23)   forte
     necessariamente ...... 71% ERRADO  (n=24)   forte
     desde que ............ 70% ERRADO  (n=33)   forte   <- era "neutro"
     em regra ............. 70% CERTO   (n=23)   moderado
     qualquer ............. 66% ERRADO  (n=129)  moderado
     independentemente .... 64% ERRADO  (n=50)   moderado
     somente .............. 57% ERRADO  (n=54)   FRACO   <- era "forte E"
     sempre ............... 57% ERRADO  (n=37)   FRACO   <- era "forte E"
     poderá ............... 55% CERTO   (n=58)   fraco
     apenas ............... 50% ERRADO  (n=50)   NULO    <- era "forte E"
     todos ................ 49% ERRADO  (n=41)   NULO    <- era "forte E"

   O campo `forca` registra isso. A consequência prática inverte o uso do
   radar: "apenas" e "todos", os marcadores que todo cursinho manda temer,
   valem uma moeda jogada para o alto — enquanto "desde que", que ninguém
   ensina a vigiar, é dos mais informativos.

   RESSALVA HONESTA, que precisa acompanhar o número: a medição é do NOSSO
   banco, não de provas oficiais da CEBRASPE. Ela descreve com precisão o
   que ESTE acervo faz, e por isso serve para calibrar o estudo aqui; para
   virar afirmação sobre a banca real, dependeria de tabular provas
   aplicadas — trabalho ainda não feito e registrado como pendência.

   Por isso a regra de ouro do radar, que vale independentemente do número:
   MARCADOR NÃO É GABARITO, É PONTO DE PARADA. Ele diz onde olhar, nunca o
   que responder. Quem responde pelo marcador acerta 50% e sente que está
   raciocinando. */
const PALAVRAS_PERIGOSAS = [
  { termo: "exclusivamente", vies: "E", forca: "forte",
    explica: "O marcador mais confiável do radar: 80% dos itens que o contêm são ERRADO. Restrição máxima — quase sempre há concorrência de hipóteses ou de competências. Ainda assim, confirme a exceção antes de marcar." },
  { termo: "desde que", vies: "E", forca: "forte",
    explica: "Subestimado: 70% de ERRADO. Introduz condicionante, e a condição costuma ser inventada. Vá ao texto legal e pergunte se ele realmente condiciona — se não condiciona, é exigência inexistente." },
  { termo: "automaticamente", vies: "E", forca: "forte",
    explica: "74% de ERRADO. O Direito raramente opera efeitos automáticos; costuma exigir ato, decisão ou requerimento de alguém." },
  { termo: "necessariamente", vies: "E", forca: "forte",
    explica: "71% de ERRADO. Transforma possibilidade em obrigatoriedade. Cheque se a consequência é mesmo automática ou se a norma apenas faculta." },
  { termo: "sempre", vies: "E", forca: "fraco",
    explica: "ATENÇÃO — este marcador é fraco: apenas 57% dos itens com 'sempre' são ERRADO, quase uma moeda. O reflexo de marcar E ao ver 'sempre' custa caro, porque normas literais podem ser absolutas (vedação à tortura, art. 5º, III, CF). Use como ponto de parada, jamais como resposta." },
  { termo: "nunca", vies: "E", forca: "fraco", explica: "Espelho de 'sempre', e igualmente fraco. Verifique se existe ao menos uma hipótese legal que contrarie a negativa total — e não decida pelo marcador." },
  { termo: "jamais", vies: "E", forca: "fraco", explica: "Negativa absoluta, mas pouco frequente e pouco confiável isolada. Tende a E, salvo em vedações constitucionais literais." },
  { termo: "somente", vies: "E", forca: "fraco", explica: "Medido em 57% de ERRADO — fraco. A pergunta correta continua sendo 'só isso mesmo, ou a lei admite outras hipóteses?', mas a resposta precisa vir do conteúdo, não do marcador." },
  { termo: "apenas", vies: "N", forca: "nulo", explica: "SEM PODER PREDITIVO: 50% de ERRADO, exatamente uma moeda. É o marcador mais ensinado nos cursinhos e o menos informativo na prática. Serve para localizar a restrição no enunciado, nada além disso." },
  { termo: "todos", vies: "N", forca: "nulo", explica: "SEM PODER PREDITIVO: 49% de ERRADO. Continua valendo a técnica — procure o contraexemplo, pois um único caso contrário derruba a assertiva —, mas o 'todos' em si não indica gabarito." },
  { termo: "qualquer", vies: "E", forca: "moderado", explica: "66% de ERRADO, o mais confiável entre os generalizantes. 'Em qualquer hipótese/caso' costuma ignorar exceções legais." },
  { termo: "obrigatoriamente", vies: "E", forca: "moderado", explica: "A lei pode facultar em vez de obrigar. Compare 'deverá' × 'poderá' na norma." },
  { termo: "imediatamente", vies: "N", forca: "nulo", explica: "Pode ser literal da lei (ex.: comunicação imediata da prisão ao juiz, art. 5º, LXII). Verifique a fonte." },
  { termo: "independentemente", vies: "E", forca: "moderado", explica: "Medido em 64% de ERRADO — mais informativo do que se supunha. Mas cuidado: às vezes é a própria regra (Súmula 600 STJ: independe de coabitação). Exige conhecimento específico." },
  { termo: "salvo", vies: "N", forca: "nulo", explica: "Introduz exceção. A banca adora trocar o conteúdo da ressalva." },
  { termo: "em regra", vies: "C", forca: "moderado", explica: "70% de CERTO — o marcador pró-CERTO mais confiável. Relativiza, e assertivas que admitem exceção têm mais espaço para ser verdadeiras." },
  { termo: "poderá", vies: "C", forca: "fraco", explica: "Só 55% de CERTO — fraco. Faculdade tende a C quando a norma é discricionária, mas vira E se a lei diz 'deverá'. Confirme na norma." },
  { termo: "deverá", vies: "N", forca: "fraco", explica: "Obrigação. Confira se a norma impõe ou apenas faculta." },
  { termo: "presume-se", vies: "N", forca: "nulo", explica: "Cheque se a presunção é absoluta (iuris et de iure) ou relativa (iuris tantum) — a banca troca as duas." },
  { termo: "prescinde", vies: "N", forca: "nulo", explica: "Pegadinha semântica: prescindir = DISPENSAR. Muitos leem como 'precisar'. Leia duas vezes." },
  { termo: "não", vies: "N", forca: "nulo", explica: "Negativas e duplas negativas invertem o julgamento. Reescreva mentalmente a frase na forma afirmativa." },
  { termo: "não é incorreto", vies: "N", forca: "nulo", explica: "Negação dupla: 'não é incorreto' = 'é correto'. Reescreva na forma afirmativa antes de julgar." },
  { termo: "não é errado", vies: "N", forca: "nulo", explica: "Negação dupla: 'não é errado' = 'é certo'. Cuidado com o embaralhamento proposital." },
  { termo: "inegável", vies: "N", forca: "nulo", explica: "Muitas vezes acompanha outra negativa ('é inegável que não…'), criando dupla negação. Conte os 'não'." },
  { termo: "não se pode negar", vies: "N", forca: "nulo", explica: "Negação dupla: equivale a uma afirmação. A banca usa para confundir a leitura rápida." },
];

/* ---------------- BANCO DE QUESTÕES (Módulos 1, 3, 5, 6, 11) ---------------- */
const QUESTOES = [
  /* ================= DIREITO PENAL ================= */
  {
    id: "DP-001", disciplina: "Direito Penal", assunto: "Crimes contra a Administração Pública", subassunto: "Peculato",
    concurso: "PCAL", cargo: ["Escrivão","Agente"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCAL)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 40, probReaparecer: 0.9,
    enunciado: "Servidor público que, valendo-se da facilidade proporcionada pela sua qualidade de funcionário, subtrai computador pertencente à repartição em que trabalha, embora não tenha a posse do bem, pratica o crime de peculato.",
    gabarito: "C", pegadinha: "troca-conceito", palavraChave: "embora não tenha a posse",
    cognitivo: {
      motivo: "Testar se o candidato conhece o peculato-furto (art. 312, § 1º, CP), que dispensa a posse prévia do bem.",
      palavraCritica: "posse",
    },
    comentario: {
      resolucao: "CERTO. O art. 312, § 1º, do CP tipifica o peculato-furto: aplica-se a mesma pena 'embora não tendo a posse do dinheiro, valor ou bem, o subtrai, ou concorre para que seja subtraído, em proveito próprio ou alheio, valendo-se de facilidade que lhe proporciona a qualidade de funcionário'.",
      fundamento: "CP, art. 312, caput e § 1º.",
      macete: "PECULATO-FURTO = 'furtou usando o crachá'. A facilidade do cargo substitui a posse.",
      erroComum: "Confundir com furto qualificado por abuso de confiança (art. 155, § 4º, II) — que é crime de particular.",
      comoBancaPensa: "A banca reproduz o § 1º quase literalmente e aposta que o candidato só estudou o caput."
    }
  },
  {
    id: "DP-002", disciplina: "Direito Penal", assunto: "Crimes contra a Administração Pública", subassunto: "Corrupção passiva",
    concurso: "PF", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PF)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 35, probReaparecer: 0.85,
    enunciado: "O crime de corrupção passiva somente se consuma com o efetivo recebimento, pelo funcionário público, da vantagem indevida solicitada.",
    gabarito: "E", pegadinha: "exigencia-inexistente", palavraChave: "somente",
    cognitivo: {
      motivo: "Aferir se o candidato sabe que a corrupção passiva é crime formal.",
      palavraCritica: "somente / efetivo recebimento",
    },
    comentario: {
      resolucao: "ERRADO. A corrupção passiva (art. 317, CP) é crime formal: consuma-se com a simples solicitação ou aceitação da promessa de vantagem indevida, independentemente do recebimento. O recebimento posterior é exaurimento.",
      fundamento: "CP, art. 317; doutrina majoritária (crime formal).",
      macete: "Verbos 'solicitar' e 'aceitar promessa' já consumam. O mesmo raciocínio vale para a concussão ('exigir').",
      erroComum: "Transferir a lógica dos crimes materiais (que exigem resultado) para crimes formais.",
      comoBancaPensa: "Padrão clássico: pega o momento consumativo e o empurra para frente com 'somente com o efetivo...'."
    }
  },
  {
    id: "DP-003", disciplina: "Direito Penal", assunto: "Princípios penais", subassunto: "Insignificância",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCAL)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 40, probReaparecer: 0.8,
    enunciado: "Segundo o STF, o princípio da insignificância aplica-se aos crimes praticados com violência ou grave ameaça à pessoa, desde que o valor do bem subtraído seja ínfimo.",
    gabarito: "E", pegadinha: "juris-mais-lei", palavraChave: "violência ou grave ameaça",
    cognitivo: {
      motivo: "Cobrar os vetores da insignificância fixados pelo STF (HC 84.412).",
      palavraCritica: "violência ou grave ameaça",
    },
    comentario: {
      resolucao: "ERRADO. O STF exige, cumulativamente: mínima ofensividade, ausência de periculosidade social, reduzida reprovabilidade e inexpressividade da lesão. Crimes com violência ou grave ameaça (ex.: roubo) não admitem o princípio, ainda que o bem seja de valor ínfimo.",
      fundamento: "STF, HC 84.412/SP; jurisprudência consolidada STF/STJ sobre roubo.",
      jurisprudencia: "STJ: 'É inaplicável o princípio da insignificância ao crime de roubo' (entendimento pacífico).",
      macete: "Os 4 vetores: MARI — Mínima ofensividade, Ausência de periculosidade, Reduzida reprovabilidade, Inexpressividade da lesão.",
      erroComum: "Aceitar a assertiva pela parte verdadeira (valor ínfimo importa) sem julgar a parte falsa.",
      comoBancaPensa: "Verdade + falso emendado: mistura requisito real (valor) com hipótese vedada (violência)."
    }
  },
  {
    id: "DP-004", disciplina: "Direito Penal", assunto: "Crimes contra a Administração Pública", subassunto: "Concussão",
    concurso: "PCDF", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCDF)",
    tipo: "CE", dificuldade: 1, tempoIdealSeg: 30, probReaparecer: 0.75,
    enunciado: "Policial civil que exige de investigado vantagem indevida para deixar de indiciá-lo pratica o crime de concussão, que se consuma no momento da exigência, ainda que a vantagem jamais venha a ser paga.",
    gabarito: "C", pegadinha: "termo-absoluto", palavraChave: "ainda que jamais",
    cognitivo: {
      motivo: "Confirmar o verbo nuclear da concussão (exigir) e sua natureza formal.",
      palavraCritica: "exige",
    },
    comentario: {
      resolucao: "CERTO. Concussão (art. 316, CP): 'exigir, para si ou para outrem, direta ou indiretamente, ainda que fora da função ou antes de assumi-la, mas em razão dela, vantagem indevida'. Crime formal: consuma-se com a exigência.",
      fundamento: "CP, art. 316.",
      macete: "Concussão vem de 'concutere' (sacudir): o agente 'sacode' a vítima com temor do cargo. Exigiu → consumou.",
      erroComum: "Confundir com corrupção passiva (solicitar) ou com extorsão (particular).",
      comoBancaPensa: "Usa termo absoluto VERDADEIRO para punir quem decora atalhos sem conteúdo — a banca conhece as heurísticas dos candidatos."
    }
  },
  {
    id: "DP-005", disciplina: "Direito Penal", assunto: "Teoria do crime", subassunto: "Erro de tipo",
    concurso: "PCAL", cargo: ["Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCAL)",
    tipo: "CE", dificuldade: 3, tempoIdealSeg: 50, probReaparecer: 0.7,
    enunciado: "O erro de tipo essencial inevitável exclui o dolo e a culpa, tornando o fato atípico; se evitável, exclui o dolo, mas permite a punição por crime culposo, se previsto em lei.",
    gabarito: "C", pegadinha: "literalidade", palavraChave: "se previsto em lei",
    cognitivo: {
      motivo: "Cobrar a estrutura do art. 20 do CP com precisão terminológica.",
      palavraCritica: "inevitável / evitável",
    },
    comentario: {
      resolucao: "CERTO. Art. 20, CP: o erro sobre elemento constitutivo do tipo exclui o dolo, mas permite a punição por crime culposo, se previsto em lei. Sendo inevitável (escusável), exclui dolo e culpa — fato atípico.",
      fundamento: "CP, art. 20, caput.",
      macete: "TIPO = dolo. PROIBIÇÃO = potencial consciência da ilicitude (art. 21).",
      erroComum: "Trocar as consequências do erro de tipo pelas do erro de proibição (isenção/redução de pena).",
      comoBancaPensa: "Cerca de metade dos itens C/E é CERTA. Treine para reconhecer a literalidade correta sem inventar pegadinha."
    }
  },
  {
    id: "DP-006", disciplina: "Direito Penal", assunto: "Teoria do crime", subassunto: "Tentativa",
    concurso: "PRF", cargo: ["Agente"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PRF)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 35, probReaparecer: 0.65,
    enunciado: "Admite-se, em regra, a tentativa nos crimes culposos, uma vez que neles o resultado naturalístico não é desejado pelo agente.",
    gabarito: "E", pegadinha: "generalizacao", palavraChave: "em regra",
    cognitivo: {
      motivo: "Testar a incompatibilidade lógica entre tentativa e culpa.",
      palavraCritica: "tentativa + culposos",
    },
    comentario: {
      resolucao: "ERRADO. Em regra, crimes culposos não admitem tentativa, justamente porque a tentativa pressupõe dolo (vontade dirigida ao resultado não alcançado por circunstâncias alheias — art. 14, II, CP). A doutrina só excepciona a culpa imprópria (art. 20, § 1º, 2ª parte).",
      fundamento: "CP, art. 14, II; doutrina (culpa imprópria como exceção).",
      macete: "Tentativa = dolo frustrado. Sem dolo, sem tentativa.",
      erroComum: "Ignorar que a exceção (culpa imprópria) não transforma a exceção em regra.",
      comoBancaPensa: "Usa fundamento verdadeiro para sustentar conclusão falsa — julgue a CONCLUSÃO, não a beleza do argumento."
    }
  },
  {
    id: "DP-007", disciplina: "Direito Penal", assunto: "Ilicitude", subassunto: "Legítima defesa",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCAL)",
    tipo: "CE", dificuldade: 1, tempoIdealSeg: 30, probReaparecer: 0.7,
    enunciado: "Age em legítima defesa quem, usando moderadamente dos meios necessários, repele injusta agressão futura, porém certa, a direito seu ou de outrem.",
    gabarito: "E", pegadinha: "literalidade", palavraChave: "futura",
    cognitivo: {
      motivo: "Literalidade do art. 25 do CP com uma palavra trocada.",
      palavraCritica: "futura",
    },
    comentario: {
      resolucao: "ERRADO. O art. 25 do CP exige agressão injusta ATUAL OU IMINENTE. Agressão futura, ainda que certa, não autoriza legítima defesa — o ordenamento espera que o agente busque a proteção estatal.",
      fundamento: "CP, art. 25.",
      macete: "Atual = está ocorrendo. Iminente = está prestes a ocorrer. Futura/passada = fora da legítima defesa.",
      erroComum: "Achar que a 'certeza' da agressão futura supre a atualidade.",
      comoBancaPensa: "Pega o dispositivo mais decorado do CP e troca exatamente a palavra que ninguém relê."
    }
  },
  {
    id: "DP-008", disciplina: "Direito Penal", assunto: "Crimes contra a Administração Pública", subassunto: "Peculato culposo",
    concurso: "PCAL", cargo: ["Escrivão","Agente"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCAL)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 40, probReaparecer: 0.75,
    enunciado: "No peculato culposo, a reparação do dano, se anterior à sentença irrecorrível, extingue a punibilidade; se posterior, reduz de metade a pena imposta.",
    gabarito: "C", pegadinha: "literalidade", palavraChave: "anterior à sentença irrecorrível",
    cognitivo: {
      motivo: "Cobrar o § 3º do art. 312, um dos dispositivos mais recorrentes da banca.",
      palavraCritica: "culposo",
    },
    comentario: {
      resolucao: "CERTO. Art. 312, § 3º, CP: 'No caso do parágrafo anterior [peculato culposo], a reparação do dano, se precede à sentença irrecorrível, extingue a punibilidade; se lhe é posterior, reduz de metade a pena imposta.'",
      fundamento: "CP, art. 312, § 3º.",
      macete: "Só o CULPOSO perdoa. No doloso, devolver o dinheiro não apaga o crime.",
      erroComum: "Estender o benefício ao peculato doloso — pegadinha favorita da banca nesse tema.",
      comoBancaPensa: "Quando não troca a palavra, cobra o item literal para premiar quem realmente leu a lei seca."
    }
  },

  /* ================= PROCESSO PENAL ================= */
  {
    id: "PP-001", disciplina: "Processo Penal", assunto: "Prisão e medidas cautelares", subassunto: "Prisão em flagrante",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCAL)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 40, probReaparecer: 0.85,
    enunciado: "A apresentação espontânea do autor do fato à autoridade policial impede a lavratura do auto de prisão em flagrante, mas não obsta a decretação da prisão preventiva, se presentes os seus pressupostos.",
    gabarito: "C", pegadinha: "juris-mais-lei", palavraChave: "apresentação espontânea",
    cognitivo: {
      motivo: "Cobrar entendimento consolidado sobre apresentação espontânea.",
      palavraCritica: "impede... mas não obsta",
    },
    comentario: {
      resolucao: "CERTO. Não há situação de flagrância (CPP, art. 302) quando o agente se apresenta espontaneamente. Contudo, nada impede a decretação de preventiva (CPP, arts. 312 e 313) ou outra cautelar, se presentes os requisitos.",
      fundamento: "CPP, arts. 302, 312 e 313; jurisprudência pacífica STF/STJ.",
      macete: "Se apresentou → sem flagrante. Requisitos presentes → preventiva pode.",
      erroComum: "Confundir impossibilidade de flagrante com imunidade a cautelares.",
      comoBancaPensa: "Item de dupla afirmação: a banca adora testar se você julga as DUAS partes."
    }
  },
  {
    id: "PP-002", disciplina: "Processo Penal", assunto: "Inquérito policial", subassunto: "Arquivamento",
    concurso: "PCAL", cargo: ["Escrivão","Agente"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCAL)",
    tipo: "CE", dificuldade: 1, tempoIdealSeg: 30, probReaparecer: 0.9,
    enunciado: "A autoridade policial poderá mandar arquivar autos de inquérito quando, ao final das investigações, concluir pela atipicidade da conduta investigada.",
    gabarito: "E", pegadinha: "troca-sujeito", palavraChave: "autoridade policial + arquivar",
    cognitivo: {
      motivo: "Cobrar o art. 17 do CPP, recorrentíssimo em provas de carreiras policiais.",
      palavraCritica: "autoridade policial",
    },
    comentario: {
      resolucao: "ERRADO. CPP, art. 17: 'A autoridade policial não poderá mandar arquivar autos de inquérito.' O juízo de atipicidade cabe ao titular da ação penal; ao delegado cabe relatar o apurado.",
      fundamento: "CPP, art. 17.",
      macete: "Delegado instaura, preside, indicia e relata — nunca arquiva.",
      erroComum: "Transferir ao delegado o raciocínio (correto) de que fato atípico não justifica persecução.",
      comoBancaPensa: "Troca de sujeito clássica: a conduta descrita é razoável, mas o AGENTE é o errado."
    }
  },
  {
    id: "PP-003", disciplina: "Processo Penal", assunto: "Inquérito policial", subassunto: "Natureza e vícios",
    concurso: "PF", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PF)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 35, probReaparecer: 0.8,
    enunciado: "Eventuais irregularidades ocorridas no curso do inquérito policial contaminam, necessariamente, a ação penal dele decorrente, por força da teoria dos frutos da árvore envenenada.",
    gabarito: "E", pegadinha: "termo-absoluto", palavraChave: "necessariamente",
    cognitivo: {
      motivo: "Diferenciar irregularidade procedimental de prova ilícita.",
      palavraCritica: "necessariamente",
    },
    comentario: {
      resolucao: "ERRADO. O inquérito é peça meramente informativa; suas irregularidades não contaminam automaticamente a ação penal. Situação diversa é a da prova ilícita, inadmissível no processo, que contamina as provas dela derivadas (CPP, art. 157, § 1º), salvo fonte independente.",
      fundamento: "CF, art. 5º, LVI; CPP, art. 157; jurisprudência pacífica.",
      macete: "Vício de FORMA no IP ≠ prova ILÍCITA. Só a segunda 'envenena'.",
      erroComum: "Generalizar a teoria dos frutos para qualquer irregularidade.",
      comoBancaPensa: "Termo absoluto ('necessariamente') + jargão jurídico = isca dupla."
    }
  },
  {
    id: "PP-004", disciplina: "Processo Penal", assunto: "Provas", subassunto: "Busca e apreensão domiciliar",
    concurso: "PF", cargo: ["Agente"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PF)",
    tipo: "CE", dificuldade: 3, tempoIdealSeg: 50, probReaparecer: 0.9,
    enunciado: "Conforme o STF, o ingresso forçado em domicílio sem mandado judicial é lícito, mesmo durante a noite, quando amparado em fundadas razões, devidamente justificadas a posteriori, que indiquem a ocorrência de situação de flagrante delito no interior da residência.",
    gabarito: "C", pegadinha: "juris-mais-lei", palavraChave: "fundadas razões",
    cognitivo: {
      motivo: "Cobrar a tese do RE 603.616 (repercussão geral), presença constante em provas policiais.",
      palavraCritica: "flagrante delito",
    },
    comentario: {
      resolucao: "CERTO. Tese do STF (RE 603.616): a entrada forçada em domicílio sem mandado só é lícita quando amparada em fundadas razões, devidamente justificadas a posteriori, que indiquem que dentro da casa ocorre situação de flagrante delito. Flagrante autoriza o ingresso a qualquer hora (CF, art. 5º, XI).",
      fundamento: "CF, art. 5º, XI; STF, RE 603.616 (repercussão geral).",
      jurisprudencia: "STJ (HC 598.051): a mera denúncia anônima, desacompanhada de outros elementos, não configura fundadas razões.",
      macete: "FUNDADAS RAZÕES = antes; JUSTIFICATIVA = depois (a posteriori).",
      erroComum: "Marcar E por causa do 'mesmo durante a noite'.",
      comoBancaPensa: "Cobra a tese literal e conta com o reflexo condicionado do 'durante o dia'."
    }
  },
  {
    id: "PP-005", disciplina: "Processo Penal", assunto: "Interrogatório", subassunto: "Direito ao silêncio",
    concurso: "PCDF", cargo: ["Escrivão","Agente"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCDF)",
    tipo: "CE", dificuldade: 1, tempoIdealSeg: 30, probReaparecer: 0.7,
    enunciado: "O silêncio do acusado durante o interrogatório poderá ser interpretado em prejuízo de sua defesa, desde que corroborado por outros elementos de prova.",
    gabarito: "E", pegadinha: "exigencia-inexistente", palavraChave: "desde que",
    cognitivo: {
      motivo: "Cobrar o art. 186, parágrafo único, do CPP.",
      palavraCritica: "em prejuízo",
    },
    comentario: {
      resolucao: "ERRADO. CPP, art. 186, parágrafo único: 'O silêncio, que não importará em confissão, não poderá ser interpretado em prejuízo da defesa.' Não há exceção condicionada.",
      fundamento: "CF, art. 5º, LXIII; CPP, art. 186, parágrafo único.",
      macete: "Silêncio é escudo, nunca espada contra o réu.",
      erroComum: "Aceitar condições inventadas ('desde que', 'salvo se') sobre garantias absolutas do processo.",
      comoBancaPensa: "Anexa condição plausível a uma vedação seca da lei — a condição é o veneno."
    }
  },
  {
    id: "PP-006", disciplina: "Processo Penal", assunto: "Provas", subassunto: "Cadeia de custódia",
    concurso: "PCAL", cargo: ["Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCAL)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 40, probReaparecer: 0.85,
    enunciado: "O reconhecimento, primeira etapa do rastreamento do vestígio na cadeia de custódia, é o ato de distinguir um elemento como de potencial interesse para a produção da prova pericial.",
    gabarito: "C", pegadinha: "literalidade", palavraChave: "reconhecimento",
    cognitivo: {
      motivo: "Cobrar o art. 158-A e as 10 etapas incluídas pelo Pacote Anticrime — tema quente para peritos e papiloscopistas.",
      palavraCritica: "primeira etapa do rastreamento",
    },
    comentario: {
      resolucao: "CERTO. É o art. 158-B, I, do CPP: reconhecimento é o 'ato de distinguir um elemento como de potencial interesse para a produção da prova pericial'. Não confunda com o INÍCIO da cadeia de custódia, que se dá com a preservação do local de crime ou com procedimentos policiais ou periciais nos quais seja detectada a existência de vestígio (art. 158-A, § 1º).",
      fundamento: "CPP, arts. 158-A e 158-B (Lei 13.964/2019).",
      macete: "1ª etapa = RECONHECER (enxergar que aquilo é vestígio). Só depois isola, fixa e coleta.",
      erroComum: "Confundir a primeira etapa (reconhecimento) com o início da cadeia de custódia (art. 158-A, § 1º).",
      comoBancaPensa: "Tema novo em lei = cobrança literal por vários anos seguidos."
    }
  },

  /* ================= DIREITO CONSTITUCIONAL ================= */
  {
    id: "DC-001", disciplina: "Direito Constitucional", assunto: "Direitos e garantias fundamentais", subassunto: "Inviolabilidade domiciliar",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCAL)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 40, probReaparecer: 0.9,
    enunciado: "A casa é asilo inviolável do indivíduo, nela não podendo ninguém penetrar sem consentimento do morador, salvo, durante o dia, em caso de flagrante delito ou desastre, ou para prestar socorro, ou, a qualquer hora, por determinação judicial.",
    gabarito: "E", pegadinha: "literalidade", palavraChave: "durante o dia × a qualquer hora",
    cognitivo: {
      motivo: "Literalidade do art. 5º, XI, com os períodos INVERTIDOS.",
      palavraCritica: "a qualquer hora, por determinação judicial",
    },
    comentario: {
      resolucao: "ERRADO. CF, art. 5º, XI: sem consentimento só se entra 'em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial'. A assertiva inverteu os horários. Obs.: a Lei 13.869/2019 (art. 22, § 1º, III) referencia o período noturno como o compreendido entre 21h e 5h.",
      fundamento: "CF, art. 5º, XI.",
      macete: "Juiz trabalha de dia. Emergência não tem hora.",
      erroComum: "Validar a lista de hipóteses e ignorar o pareamento com os horários.",
      comoBancaPensa: "Não inventa elemento novo — apenas embaralha os que existem. É a pegadinha de custo mínimo e letalidade máxima."
    }
  },
  {
    id: "DC-002", disciplina: "Direito Constitucional", assunto: "Direitos e garantias fundamentais", subassunto: "Conceito de casa",
    concurso: "PF", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PF)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 35, probReaparecer: 0.75,
    enunciado: "Para fins de proteção constitucional da inviolabilidade domiciliar, o conceito de casa abrange o quarto de hotel regularmente ocupado, bem como o escritório profissional no que se refere ao espaço não aberto ao público.",
    gabarito: "C", pegadinha: "juris-mais-lei", palavraChave: "quarto de hotel",
    cognitivo: {
      motivo: "Cobrar o conceito ampliado de 'casa' segundo o STF.",
      palavraCritica: "regularmente ocupado / não aberto ao público",
    },
    comentario: {
      resolucao: "CERTO. O STF confere interpretação ampla ao conceito de casa, abrangendo quarto de hotel ocupado (RHC 90.376) e escritórios profissionais em suas áreas privadas. O CP, art. 150, § 4º, já aponta essa extensão.",
      fundamento: "CF, art. 5º, XI; CP, art. 150, § 4º; STF, RHC 90.376.",
      macete: "Ocupou com ânimo de privacidade → é casa. Área aberta ao público → não é.",
      erroComum: "Marcar E por intuição leiga sobre o que é 'casa'.",
      comoBancaPensa: "Cobra o conceito jurisprudencial contra a intuição do candidato."
    }
  },
  {
    id: "DC-003", disciplina: "Direito Constitucional", assunto: "Direitos e garantias fundamentais", subassunto: "Características",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCAL)",
    tipo: "CE", dificuldade: 1, tempoIdealSeg: 25, probReaparecer: 0.8,
    enunciado: "Os direitos fundamentais possuem caráter absoluto, não admitindo restrição ou relativização, ainda que diante da colisão com outros direitos de mesma hierarquia constitucional.",
    gabarito: "E", pegadinha: "termo-absoluto", palavraChave: "absoluto",
    cognitivo: {
      motivo: "Cobrar a relatividade dos direitos fundamentais — item recorrente há mais de uma década.",
      palavraCritica: "caráter absoluto",
    },
    comentario: {
      resolucao: "ERRADO. É pacífico que os direitos fundamentais são relativos, sujeitando-se a restrições recíprocas resolvidas por ponderação/proporcionalidade. Exemplo clássico: a própria CF admite pena de morte em guerra declarada.",
      fundamento: "CF, art. 5º, XLVII, 'a'; jurisprudência do STF (relatividade).",
      macete: "'Não há direito absoluto' — mas cuidado: a VEDAÇÃO à tortura é norma sem exceção.",
      erroComum: "Nenhum relevante — item conceitual básico usado como 'ponto de partida' das provas.",
      comoBancaPensa: "Itens fáceis calibram a prova; errá-los custa duplamente (perde o ponto e anula um acerto, no sistema 1 líquido)."
    }
  },
  {
    id: "DC-004", disciplina: "Direito Constitucional", assunto: "Segurança pública", subassunto: "Art. 144 — Polícias civis",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCAL)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 40, probReaparecer: 0.95,
    enunciado: "Às polícias civis, dirigidas por delegados de polícia de carreira, incumbem, ressalvada a competência da União, as funções de polícia judiciária e a apuração de infrações penais, inclusive as militares.",
    gabarito: "E", pegadinha: "literalidade", palavraChave: "inclusive",
    cognitivo: {
      motivo: "Literalidade do art. 144, § 4º — o dispositivo mais provável de QUALQUER prova de polícia civil.",
      palavraCritica: "inclusive",
    },
    comentario: {
      resolucao: "ERRADO. CF, art. 144, § 4º: 'às polícias civis... incumbem, ressalvada a competência da União, as funções de polícia judiciária e a apuração de infrações penais, EXCETO as militares.' Crimes militares são apurados pela polícia judiciária militar.",
      fundamento: "CF, art. 144, § 4º.",
      macete: "PC: tudo, MENOS militar e MENOS o que é da União (PF).",
      erroComum: "Não notar a troca exceto→inclusive por excesso de familiaridade com o texto.",
      comoBancaPensa: "Quanto mais decorado o dispositivo, maior a chance de a banca trocar UMA palavra no final."
    }
  },
  {
    id: "DC-005", disciplina: "Direito Constitucional", assunto: "Direitos e garantias fundamentais", subassunto: "Extradição",
    concurso: "PF", cargo: ["Agente"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PF)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 35, probReaparecer: 0.65,
    enunciado: "O brasileiro naturalizado poderá ser extraditado por crime comum praticado antes da naturalização ou em caso de comprovado envolvimento com o tráfico ilícito de entorpecentes, na forma da lei, independentemente do momento do fato.",
    gabarito: "C", pegadinha: "literalidade", palavraChave: "antes da naturalização",
    cognitivo: {
      motivo: "Cobrar as duas hipóteses de extradição do naturalizado (art. 5º, LI).",
      palavraCritica: "independentemente do momento",
    },
    comentario: {
      resolucao: "CERTO. CF, art. 5º, LI: o naturalizado pode ser extraditado por crime comum praticado antes da naturalização OU por comprovado envolvimento em tráfico ilícito de entorpecentes e drogas afins, na forma da lei — nesta última hipótese, a qualquer tempo.",
      fundamento: "CF, art. 5º, LI.",
      macete: "Tráfico não tem 'antes ou depois' — sempre autoriza.",
      erroComum: "Marcar E achando que o tráfico também exigiria fato anterior à naturalização.",
      comoBancaPensa: "Explora a asimetria interna do inciso — quem decora 'metade' do dispositivo erra."
    }
  },
  {
    id: "DC-006", disciplina: "Direito Constitucional", assunto: "Remédios constitucionais", subassunto: "Gratuidade",
    concurso: "PCDF", cargo: ["Escrivão","Agente"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCDF)",
    tipo: "CE", dificuldade: 1, tempoIdealSeg: 25, probReaparecer: 0.6,
    enunciado: "São gratuitas, nos termos da Constituição Federal, as ações de habeas corpus e de mandado de segurança, bem como, na forma da lei, os atos necessários ao exercício da cidadania.",
    gabarito: "E", pegadinha: "troca-conceito", palavraChave: "mandado de segurança",
    cognitivo: {
      motivo: "Trocar habeas data por mandado de segurança na regra de gratuidade.",
      palavraCritica: "mandado de segurança",
    },
    comentario: {
      resolucao: "ERRADO. CF, art. 5º, LXXVII: 'são gratuitas as ações de habeas corpus e habeas data, e, na forma da lei, os atos necessários ao exercício da cidadania.' O mandado de segurança não é gratuito.",
      fundamento: "CF, art. 5º, LXXVII.",
      macete: "HC + HD = de graça (os dois 'H'). MS paga custas.",
      erroComum: "Substituição automática por associação de familiaridade.",
      comoBancaPensa: "Troca um item de um PAR consagrado por outro elemento famoso da mesma família."
    }
  },

  /* ================= DIREITO ADMINISTRATIVO ================= */
  {
    id: "DA-001", disciplina: "Direito Administrativo", assunto: "Poderes administrativos", subassunto: "Poder de polícia",
    concurso: "PCAL", cargo: ["Escrivão","Agente"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCAL)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 35, probReaparecer: 0.8,
    enunciado: "Por ser manifestação da supremacia do interesse público, todos os atos decorrentes do poder de polícia administrativa são dotados de discricionariedade.",
    gabarito: "E", pegadinha: "generalizacao", palavraChave: "todos",
    cognitivo: {
      motivo: "Testar se o candidato sabe que o poder de polícia também se expressa por atos vinculados.",
      palavraCritica: "todos",
    },
    comentario: {
      resolucao: "ERRADO. Embora a discricionariedade seja atributo comum do poder de polícia, há atos vinculados, como a licença (ex.: licença para construir e habilitação para dirigir, preenchidos os requisitos legais). A generalização torna a assertiva falsa.",
      fundamento: "Doutrina administrativista consolidada (Di Pietro, Carvalho Filho).",
      macete: "Autorização = discricionária. Licença = vinculada.",
      erroComum: "Repetir a lista de atributos como se fossem absolutos.",
      comoBancaPensa: "Converte 'característica frequente' em 'característica universal' — a marca registrada do padrão de generalização."
    }
  },
  {
    id: "DA-002", disciplina: "Direito Administrativo", assunto: "Atos administrativos", subassunto: "Anulação × revogação",
    concurso: "PCAL", cargo: ["Escrivão","Agente"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCAL)",
    tipo: "CE", dificuldade: 1, tempoIdealSeg: 30, probReaparecer: 0.85,
    enunciado: "A revogação do ato administrativo, fundada em razões de conveniência e oportunidade, opera efeitos retroativos, desfazendo as consequências já produzidas pelo ato revogado.",
    gabarito: "E", pegadinha: "troca-conceito", palavraChave: "efeitos retroativos",
    cognitivo: {
      motivo: "Cobrar o par anulação (ex tunc) × revogação (ex nunc).",
      palavraCritica: "retroativos",
    },
    comentario: {
      resolucao: "ERRADO. A revogação atinge ato VÁLIDO por conveniência e oportunidade e produz efeitos EX NUNC (prospectivos), respeitados os direitos adquiridos (Súmula 473/STF). Quem retroage é a anulação (ato ilegal), com efeitos ex tunc.",
      fundamento: "Súmula 473/STF; Lei 9.784/1999, art. 53.",
      macete: "ex TUNc = Tira TUdo (anulação). ex NUNc = NUNca retroage (revogação).",
      erroComum: "Cruzar os efeitos dos dois institutos.",
      comoBancaPensa: "Par conceitual espelhado = terreno favorito para inversão."
    }
  },
  {
    id: "DA-003", disciplina: "Direito Administrativo", assunto: "Responsabilidade civil do Estado", subassunto: "Teorias",
    concurso: "PRF", cargo: ["Agente"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PRF)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 40, probReaparecer: 0.75,
    enunciado: "A responsabilidade civil objetiva do Estado por atos comissivos de seus agentes fundamenta-se, como regra, na teoria do risco integral, que não admite excludentes do nexo de causalidade.",
    gabarito: "E", pegadinha: "troca-conceito", palavraChave: "risco integral",
    cognitivo: {
      motivo: "Diferenciar risco administrativo (regra) de risco integral (exceção).",
      palavraCritica: "como regra",
    },
    comentario: {
      resolucao: "ERRADO. A regra do art. 37, § 6º, da CF é a teoria do RISCO ADMINISTRATIVO, que admite excludentes de causalidade. O risco integral é excepcional (ex.: dano nuclear — CF, art. 21, XXIII, 'd').",
      fundamento: "CF, art. 37, § 6º; art. 21, XXIII, 'd'.",
      macete: "Administrativo = Admite defesa. Integral = Impossível defesa.",
      erroComum: "Achar que 'objetiva' e 'integral' são sinônimos.",
      comoBancaPensa: "Assertiva 90% verdadeira com o rótulo trocado — julgue o rótulo."
    }
  },
  {
    id: "DA-004", disciplina: "Direito Administrativo", assunto: "Improbidade administrativa", subassunto: "Elemento subjetivo",
    concurso: "PCAL", cargo: ["Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCAL)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 40, probReaparecer: 0.9,
    enunciado: "Após a Lei nº 14.230/2021, a configuração de ato de improbidade administrativa exige a presença de dolo específico, não bastando a voluntariedade do agente, tendo sido abolida a modalidade culposa.",
    gabarito: "C", pegadinha: "literalidade", palavraChave: "dolo específico",
    cognitivo: {
      motivo: "Cobrar a principal mudança da reforma da LIA — tema com altíssima probabilidade por ser alteração legislativa recente.",
      palavraCritica: "abolida a modalidade culposa",
    },
    comentario: {
      resolucao: "CERTO. A Lei 14.230/2021 alterou a Lei 8.429/1992: o art. 1º, §§ 1º a 3º, passou a exigir dolo (vontade livre e consciente de alcançar o resultado ilícito), e o art. 17-C, entre outros, reforça que não há mais improbidade culposa.",
      fundamento: "Lei 8.429/1992, art. 1º, §§ 1º-3º (redação da Lei 14.230/2021).",
      jurisprudencia: "STF, ARE 843.989 (Tema 1.199): a norma que exige dolo é aplicável, mas a revogação da modalidade culposa não retroage automaticamente para atos com trânsito em julgado.",
      macete: "Improbidade agora rima com 'dolosidade'.",
      erroComum: "Responder com a redação original da LIA.",
      comoBancaPensa: "Lei alterada há pouco tempo = literalidade da novidade, quase sempre como item CERTO."
    }
  },
  {
    id: "DA-005", disciplina: "Direito Administrativo", assunto: "Poderes administrativos", subassunto: "Abuso de poder",
    concurso: "PCDF", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCDF)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 35, probReaparecer: 0.7,
    enunciado: "O desvio de poder configura-se quando o agente público atua fora dos limites de sua competência, ao passo que o excesso de poder ocorre quando o agente, embora competente, busca finalidade diversa do interesse público.",
    gabarito: "E", pegadinha: "troca-conceito", palavraChave: "desvio × excesso",
    cognitivo: {
      motivo: "Inversão dos dois vícios que compõem o abuso de poder.",
      palavraCritica: "fora dos limites / finalidade diversa",
    },
    comentario: {
      resolucao: "ERRADO. É o contrário: EXCESSO de poder = agente atua além de sua competência; DESVIO de poder (détournement de pouvoir) = agente competente persegue finalidade diversa da prevista (vício de finalidade).",
      fundamento: "Doutrina consolidada; Lei 4.717/1965, art. 2º, 'e' (desvio de finalidade).",
      macete: "EXcedeu = EXcesso. DESviou o objetivo = DESvio.",
      erroComum: "Aceitar o item porque 'as duas definições existem'.",
      comoBancaPensa: "Inversão simétrica de par conceitual — padrão de incidência altíssima em Administrativo."
    }
  },

  /* ================= LEGISLAÇÃO ESPECIAL ================= */
  {
    id: "LE-001", disciplina: "Legislação Especial", assunto: "Lei Maria da Penha", subassunto: "Âmbito de aplicação",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCAL)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 35, probReaparecer: 0.95,
    enunciado: "A configuração da violência doméstica e familiar contra a mulher, para os fins da Lei nº 11.340/2006, exige a coabitação entre autor e vítima quando a agressão ocorrer no âmbito da unidade doméstica.",
    gabarito: "E", pegadinha: "exigencia-inexistente", palavraChave: "exige a coabitação",
    cognitivo: {
      motivo: "Cobrar a Súmula 600 do STJ — presença quase obrigatória em provas policiais.",
      palavraCritica: "exige",
    },
    comentario: {
      resolucao: "ERRADO. Súmula 600/STJ: 'Para a configuração da violência doméstica e familiar prevista no artigo 5º da Lei 11.340/2006 não se exige a coabitação entre autor e vítima.' O próprio art. 5º, III, fala em relação íntima de afeto 'independentemente de coabitação'.",
      fundamento: "Lei 11.340/2006, art. 5º; Súmula 600/STJ.",
      macete: "Ex-namorado que nunca morou junto → pode sim incidir a lei.",
      erroComum: "Associar 'doméstica' a 'mesmo teto' obrigatoriamente.",
      comoBancaPensa: "Tema com súmula = a banca cobra a súmula contra o senso comum da palavra 'doméstica'."
    }
  },
  {
    id: "LE-002", disciplina: "Legislação Especial", assunto: "Lei Maria da Penha", subassunto: "Sujeitos",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCAL)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 35, probReaparecer: 0.85,
    enunciado: "A Lei Maria da Penha pode ser aplicada quando a agressão é praticada por outra mulher, como na hipótese de violência cometida no âmbito de relação homoafetiva feminina, pois a proteção legal se define pelo gênero da vítima, e não do agressor.",
    gabarito: "C", pegadinha: "juris-mais-lei", palavraChave: "gênero da vítima",
    cognitivo: {
      motivo: "Testar quem define a incidência: a condição da vítima, não a do agressor.",
      palavraCritica: "vítima mulher",
    },
    comentario: {
      resolucao: "CERTO. O art. 5º, parágrafo único, da Lei 11.340/2006 dispõe que as relações pessoais ali previstas independem de orientação sexual. Sujeito ativo pode ser homem ou mulher; o que a lei exige é vítima mulher em contexto de violência doméstica/familiar/afetiva, com motivação de gênero.",
      fundamento: "Lei 11.340/2006, art. 5º, parágrafo único; jurisprudência do STJ.",
      macete: "A lei protege A MULHER — não pune 'O HOMEM' especificamente.",
      erroComum: "Restringir o polo ativo ao homem.",
      comoBancaPensa: "Explora a diferença entre o espírito popularizado da lei e seu texto."
    }
  },
  {
    id: "LE-003", disciplina: "Legislação Especial", assunto: "Lei Maria da Penha", subassunto: "Medidas protetivas",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCAL)",
    tipo: "CE", dificuldade: 3, tempoIdealSeg: 45, probReaparecer: 0.9,
    enunciado: "Nos termos da Lei nº 11.340/2006, com as alterações promovidas pela Lei nº 14.550/2023, as medidas protetivas de urgência serão concedidas independentemente da tipificação penal da violência, do ajuizamento de ação penal ou cível, da existência de inquérito policial ou do registro de boletim de ocorrência.",
    gabarito: "C", pegadinha: "literalidade", palavraChave: "independentemente",
    cognitivo: {
      motivo: "Cobrar a novidade legislativa de 2023 (art. 19, § 5º) — probabilidade altíssima por recência.",
      palavraCritica: "independentemente da tipificação penal",
    },
    comentario: {
      resolucao: "CERTO. Lei 11.340/2006, art. 19, § 5º (incluído pela Lei 14.550/2023): as medidas protetivas serão concedidas 'independentemente da tipificação penal da violência, do ajuizamento de ação penal ou cível, da existência de inquérito policial ou do registro de boletim de ocorrência'.",
      fundamento: "Lei 11.340/2006, art. 19, §§ 4º a 6º (Lei 14.550/2023).",
      macete: "Protetiva virou 'tutela de urgência autônoma' — basta o risco.",
      erroComum: "Aplicar o entendimento antigo que condicionava a protetiva à persecução penal.",
      comoBancaPensa: "Alteração legislativa recente cobrada de forma literal — o padrão mais previsível da banca."
    }
  },
  {
    id: "LE-004", disciplina: "Legislação Especial", assunto: "Lei de Drogas", subassunto: "Porte para consumo",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCAL)",
    tipo: "CE", dificuldade: 1, tempoIdealSeg: 30, probReaparecer: 0.8,
    enunciado: "Ao agente que adquire ou porta droga para consumo pessoal poderão ser aplicadas as penas de advertência, prestação de serviços à comunidade e medida educativa, sendo vedada a imposição de pena privativa de liberdade para essa conduta.",
    gabarito: "C", pegadinha: "literalidade", palavraChave: "vedada a pena privativa",
    cognitivo: {
      motivo: "Cobrar o rol de penas do art. 28 da Lei 11.343/2006.",
      palavraCritica: "consumo pessoal",
    },
    comentario: {
      resolucao: "CERTO. Lei 11.343/2006, art. 28: as penas são advertência, prestação de serviços à comunidade e medida educativa de comparecimento a programa ou curso. Não há pena privativa de liberdade. O STF (RE 430.105) reconheceu que houve despenalização, permanecendo a natureza de crime.",
      fundamento: "Lei 11.343/2006, art. 28; STF, RE 430.105.",
      jurisprudencia: "STF, RE 635.659 (Tema 506): porte de maconha para consumo — descriminalização administrativa da conduta com fixação de parâmetro de 40g/6 plantas fêmeas; para as demais drogas, mantém-se o art. 28.",
      macete: "APM: Advertência, Prestação, Medida educativa.",
      erroComum: "Achar que 'crime sem prisão' é contradição e marcar E.",
      comoBancaPensa: "Cobra a lista fechada de penas — e, em provas recentes, o Tema 506 do STF."
    }
  },
  {
    id: "LE-005", disciplina: "Legislação Especial", assunto: "Abuso de Autoridade", subassunto: "Elemento subjetivo",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCAL)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 35, probReaparecer: 0.9,
    enunciado: "Os crimes previstos na Lei nº 13.869/2019 admitem tanto a forma dolosa quanto a culposa, bastando, nesta última, a inobservância do dever objetivo de cuidado pelo agente público.",
    gabarito: "E", pegadinha: "exigencia-inexistente", palavraChave: "forma culposa",
    cognitivo: {
      motivo: "Cobrar a exigência de dolo + finalidade específica na nova Lei de Abuso de Autoridade.",
      palavraCritica: "culposa",
    },
    comentario: {
      resolucao: "ERRADO. A Lei 13.869/2019 exige dolo acrescido de finalidade específica: art. 1º, § 1º — as condutas devem ser praticadas 'com a finalidade específica de prejudicar outrem ou beneficiar a si mesmo ou a terceiro, ou, ainda, por mero capricho ou satisfação pessoal'. Não existe abuso de autoridade culposo.",
      fundamento: "Lei 13.869/2019, art. 1º, §§ 1º e 2º.",
      macete: "Abuso exige 'maldade qualificada': prejudicar, beneficiar ou capricho.",
      erroComum: "Achar que negligência grave do agente público configuraria a forma culposa.",
      comoBancaPensa: "Cria modalidade inexistente com roupagem técnica impecável."
    }
  },
  {
    id: "LE-006", disciplina: "Legislação Especial", assunto: "Estatuto do Desarmamento", subassunto: "Posse irregular",
    concurso: "PRF", cargo: ["Agente"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PRF)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 35, probReaparecer: 0.75,
    enunciado: "Segundo o STJ, o crime de posse irregular de arma de fogo de uso permitido é de perigo abstrato, prescindindo da demonstração de lesão ou de perigo concreto ao bem jurídico tutelado.",
    gabarito: "C", pegadinha: "termo-absoluto", palavraChave: "prescindindo",
    cognitivo: {
      motivo: "Cobrar a natureza de perigo abstrato + o verbo 'prescindir' (pegadinha semântica clássica).",
      palavraCritica: "prescindindo (= dispensando)",
    },
    comentario: {
      resolucao: "CERTO. STJ: os crimes de posse e porte de arma são de perigo abstrato/mera conduta — a incolumidade pública é tutelada independentemente de lesão concreta. 'Prescindir' = dispensar: a assertiva diz, corretamente, que se dispensa a prova do perigo concreto.",
      fundamento: "Lei 10.826/2003, arts. 12 e 14; jurisprudência consolidada do STJ.",
      macete: "PRESCINDE = Pode Retirar, Está Sem Necessidade — dispensa.",
      erroComum: "Ler 'prescinde' como 'exige'.",
      comoBancaPensa: "Usa o verbo que estatisticamente mais derruba candidatos por semântica, não por conteúdo."
    }
  },
  {
    id: "LE-007", disciplina: "Legislação Especial", assunto: "Organização Criminosa", subassunto: "Conceito legal",
    concurso: "PF", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PF)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 40, probReaparecer: 0.85,
    enunciado: "Considera-se organização criminosa, nos termos da Lei nº 12.850/2013, a associação de três ou mais pessoas estruturalmente ordenada e caracterizada pela divisão de tarefas, com objetivo de obter vantagem de qualquer natureza mediante a prática de infrações penais cujas penas máximas sejam superiores a quatro anos, ou que sejam de caráter transnacional.",
    gabarito: "E", pegadinha: "troca-numerica", palavraChave: "três ou mais",
    cognitivo: {
      motivo: "Troca numérica no conceito legal mais cobrado da Lei 12.850.",
      palavraCritica: "três",
    },
    comentario: {
      resolucao: "ERRADO. Lei 12.850/2013, art. 1º, § 1º: exige-se associação de 4 (QUATRO) ou mais pessoas. Três ou mais é o número da associação criminosa do art. 288 do CP. A banca também costuma trocar 'superiores a 4 anos' por 'iguais ou superiores' — aqui esse trecho estava certo.",
      fundamento: "Lei 12.850/2013, art. 1º, § 1º; CP, art. 288.",
      macete: "288 = 3 (associação). ORCRIM = 4 + estrutura + divisão de tarefas + vantagem.",
      erroComum: "Misturar os números do art. 288 do CP com os da Lei 12.850.",
      comoBancaPensa: "Um conceito, dois diplomas, números diferentes: cruzamento perfeito para pegadinha numérica."
    }
  },

  /* ================= PORTUGUÊS ================= */
  {
    id: "PT-001", disciplina: "Língua Portuguesa", assunto: "Compreensão e reescritura", subassunto: "Reescritura de trechos",
    concurso: "PCAL", cargo: ["Escrivão","Agente","Especialista em Saúde — Fisioterapia"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCAL)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 60, probReaparecer: 0.9,
    textoApoio: "A segurança pública, dever do Estado, direito e responsabilidade de todos, é exercida para a preservação da ordem pública e da incolumidade das pessoas e do patrimônio. No entanto, a mera presença ostensiva do aparato policial não é suficiente para garantir a redução dos índices de criminalidade, os quais dependem, também, de políticas sociais estruturantes.",
    enunciado: "No segundo período do texto, a substituição de 'os quais' por 'cujos' manteria a correção gramatical e os sentidos originais do texto.",
    gabarito: "E", pegadinha: "troca-conceito", palavraChave: "cujos",
    cognitivo: {
      motivo: "Cobrar o uso do relativo 'cujo', que exige relação de posse entre antecedente e consequente.",
      palavraCritica: "cujos",
    },
    comentario: {
      resolucao: "ERRADO. 'Os quais' retoma 'os índices de criminalidade' como sujeito de 'dependem'. 'Cujo' expressa posse e deve anteceder substantivo ('cujos índices'), o que tornaria o período agramatical: 'a redução dos índices..., cujos dependem...' não tem estrutura possível.",
      fundamento: "Gramática normativa — emprego dos pronomes relativos.",
      macete: "CUJO = 'de quem/de que' + coisa possuída, sem artigo depois.",
      erroComum: "Aceitar 'cujo' como sinônimo culto de 'o qual'.",
      comoBancaPensa: "Reescritura é o formato nº 1 de Português no CEBRASPE: julgue sempre SINTAXE + SENTIDO."
    }
  },
  {
    id: "PT-002", disciplina: "Língua Portuguesa", assunto: "Compreensão e reescritura", subassunto: "Coesão referencial",
    concurso: "PCAL", cargo: ["Escrivão","Agente","Especialista em Saúde — Fisioterapia"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCAL)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 55, probReaparecer: 0.85,
    textoApoio: "A segurança pública, dever do Estado, direito e responsabilidade de todos, é exercida para a preservação da ordem pública e da incolumidade das pessoas e do patrimônio. No entanto, a mera presença ostensiva do aparato policial não é suficiente para garantir a redução dos índices de criminalidade, os quais dependem, também, de políticas sociais estruturantes.",
    enunciado: "A locução 'No entanto', que introduz o segundo período, poderia ser substituída por 'Conquanto', sem prejuízo da correção gramatical e da coerência textual.",
    gabarito: "E", pegadinha: "troca-conceito", palavraChave: "conquanto",
    cognitivo: {
      motivo: "Diferença entre conectivo adversativo coordenativo e conjunção concessiva subordinativa.",
      palavraCritica: "Conquanto (= embora)",
    },
    comentario: {
      resolucao: "ERRADO. 'No entanto' é conectivo adversativo que liga períodos independentes. 'Conquanto' é conjunção subordinativa concessiva (equivale a 'embora') e exigiria reestruturação do período (verbo no subjuntivo e oração principal), o que não ocorre na simples substituição.",
      fundamento: "Gramática normativa — coordenação e subordinação.",
      macete: "Troca segura: no entanto ↔ porém ↔ contudo ↔ entretanto ↔ todavia.",
      erroComum: "Aceitar troca entre conectivo de grupo diferente por proximidade de sentido.",
      comoBancaPensa: "É a segunda cobrança favorita em Português: substituição de conectivo com mudança de classe gramatical."
    }
  },
  {
    id: "PT-003", disciplina: "Língua Portuguesa", assunto: "Pontuação", subassunto: "Pontuação — vírgulas",
    concurso: "PCAL", cargo: ["Escrivão","Agente","Especialista em Saúde — Fisioterapia"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCAL)",
    tipo: "CE", dificuldade: 3, tempoIdealSeg: 60, probReaparecer: 0.8,
    textoApoio: "A segurança pública, dever do Estado, direito e responsabilidade de todos, é exercida para a preservação da ordem pública e da incolumidade das pessoas e do patrimônio.",
    enunciado: "As vírgulas que isolam o trecho 'dever do Estado, direito e responsabilidade de todos' foram empregadas para separar aposto explicativo, razão por que sua supressão manteria a correção gramatical do período.",
    gabarito: "E", pegadinha: "verdade-mais-falso", palavraChave: "sua supressão manteria",
    cognitivo: {
      motivo: "Combinar classificação correta (aposto) com consequência falsa (supressão possível).",
      palavraCritica: "manteria a correção",
    },
    comentario: {
      resolucao: "ERRADO. O trecho é, de fato, aposto explicativo referido a 'A segurança pública' — mas exatamente por isso as vírgulas duplas são obrigatórias na intercalação. A supressão fundiria aposto e sujeito sem sinalização, comprometendo a correção gramatical.",
      fundamento: "Gramática normativa — pontuação do aposto (estrutura análoga à do art. 144, caput, da CF).",
      macete: "Explicação intercalada = 'entre parênteses' = vírgulas obrigatórias dos dois lados.",
      erroComum: "Validar o item pela metade verdadeira.",
      comoBancaPensa: "Verdade + falso emendado: o acerto parcial compra a confiança do candidato."
    }
  },
  {
    id: "PT-004", disciplina: "Língua Portuguesa", assunto: "Crase", subassunto: "Crase",
    concurso: "PCDF", cargo: ["Escrivão","Agente","Especialista em Saúde — Fisioterapia"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCDF)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 45, probReaparecer: 0.75,
    textoApoio: "O acesso à informação e a transparência dos órgãos policiais são essenciais à consolidação da confiança social nas instituições de segurança.",
    enunciado: "No trecho, o emprego do acento indicativo de crase em 'à informação' e em 'à consolidação' justifica-se pela mesma razão sintática: em ambos os casos, há fusão da preposição 'a', exigida pelo termo regente, com o artigo definido feminino que antecede o termo regido.",
    gabarito: "C", pegadinha: "literalidade", palavraChave: "mesma razão sintática",
    cognitivo: {
      motivo: "Cobrar a justificativa da crase (regência + artigo), formato típico da banca.",
      palavraCritica: "termo regente",
    },
    comentario: {
      resolucao: "CERTO. 'Acesso' rege a preposição 'a' e 'informação' admite o artigo 'a' → crase. 'Essencial' rege 'a' e 'consolidação' admite 'a' → crase. A justificativa sintática (preposição + artigo) é a mesma nos dois casos.",
      fundamento: "Gramática normativa — regência e crase.",
      macete: "Troque pelo masculino: apareceu 'AO', crase confirmada.",
      erroComum: "Buscar diferenças de regência inexistentes por desconfiança excessiva.",
      comoBancaPensa: "Também cobra itens CERTOS de crase — julgue pela regra, não pelo medo."
    }
  },

  /* ================= INFORMÁTICA ================= */
  {
    id: "IN-001", disciplina: "Informática", assunto: "Segurança da informação", subassunto: "Malwares e golpes",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCAL)",
    tipo: "CE", dificuldade: 1, tempoIdealSeg: 30, probReaparecer: 0.85,
    enunciado: "Denomina-se ransomware a técnica de engenharia social por meio da qual o golpista envia mensagens fraudulentas que simulam comunicações de instituições legítimas, com o objetivo de induzir a vítima a fornecer dados pessoais e credenciais de acesso.",
    gabarito: "E", pegadinha: "troca-conceito", palavraChave: "ransomware",
    cognitivo: {
      motivo: "Troca de rótulos entre phishing e ransomware — o padrão nº 1 de Informática na banca.",
      palavraCritica: "ransomware × phishing",
    },
    comentario: {
      resolucao: "ERRADO. A definição apresentada é de PHISHING. Ransomware é o malware que cifra/bloqueia dados do sistema e exige pagamento de resgate (ransom) para a liberação.",
      fundamento: "Cartilha de Segurança CERT.br — conceitos de códigos maliciosos e golpes.",
      macete: "Ransom = resgate em inglês. Phishing = fishing (pescar a vítima).",
      erroComum: "Julgar a qualidade da definição e não o pareamento nome↔definição.",
      comoBancaPensa: "Definição impecável + rótulo errado: o mesmo DNA da troca de conceitos jurídica."
    }
  },
  {
    id: "IN-002", disciplina: "Informática", assunto: "Segurança da informação", subassunto: "Becape",
    concurso: "PF", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PF)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 35, probReaparecer: 0.7,
    enunciado: "No becape incremental, são copiados somente os arquivos criados ou alterados desde o último becape, seja ele completo ou incremental, o que reduz o tempo e o espaço de armazenamento necessários em comparação ao becape completo.",
    gabarito: "C", pegadinha: "termo-absoluto", palavraChave: "somente",
    cognitivo: {
      motivo: "Cobrar a distinção incremental × diferencial.",
      palavraCritica: "desde o último becape (qualquer tipo)",
    },
    comentario: {
      resolucao: "CERTO. O becape incremental copia apenas o que mudou desde o último becape (completo ou incremental), sendo o mais econômico em espaço/tempo de cópia — ao custo de restauração mais complexa (exige o completo + toda a cadeia de incrementais).",
      fundamento: "Fundamentos de infraestrutura e segurança de TI.",
      macete: "Incremental olha para ONTEM. Diferencial olha para o ÚLTIMO COMPLETO.",
      erroComum: "Trocar as referências dos dois tipos.",
      comoBancaPensa: "Usa 'somente' verdadeiro para punir o candidato que decora heurística sem conteúdo."
    }
  },
  {
    id: "IN-003", disciplina: "Informática", assunto: "Sistemas operacionais", subassunto: "Windows — exclusão de arquivos",
    concurso: "PCDF", cargo: ["Escrivão","Agente"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCDF)",
    tipo: "CE", dificuldade: 1, tempoIdealSeg: 25, probReaparecer: 0.6,
    enunciado: "No Windows, ao se excluir um arquivo do disco rígido local por meio da combinação de teclas Shift + Delete, o arquivo será enviado à Lixeira, de onde poderá ser posteriormente restaurado ao local de origem.",
    gabarito: "E", pegadinha: "troca-conceito", palavraChave: "Shift + Delete",
    cognitivo: {
      motivo: "Cobrar o comportamento de exclusão definitiva.",
      palavraCritica: "Shift",
    },
    comentario: {
      resolucao: "ERRADO. Shift + Delete exclui o arquivo diretamente, sem passar pela Lixeira — não há restauração pelo caminho comum. (Detalhe de prova policial: dados assim excluídos ainda podem ser recuperados por técnicas periciais até serem sobrescritos.)",
      fundamento: "Documentação do Microsoft Windows.",
      macete: "Delete = Lixeira. Shift+Delete = sem escala.",
      erroComum: "Assumir que toda exclusão passa pela Lixeira.",
      comoBancaPensa: "Atribui a um comando o efeito de outro — 'troca de conceitos' aplicada à informática básica."
    }
  },

  /* ================= LEGISLAÇÃO PCAL / ESTADUAL ================= */
  {
    id: "LP-001", disciplina: "Legislação Especial", assunto: "Pacote Anticrime", subassunto: "Juiz das garantias / ANPP",
    concurso: "PCAL", cargo: ["Escrivão","Agente"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCAL)",
    tipo: "CE", dificuldade: 3, tempoIdealSeg: 50, probReaparecer: 0.8,
    enunciado: "O acordo de não persecução penal poderá ser celebrado pelo Ministério Público com o investigado que tenha confessado formal e circunstancialmente a prática de infração penal sem violência ou grave ameaça, com pena mínima inferior a quatro anos, desde que necessário e suficiente para a reprovação e prevenção do crime.",
    gabarito: "C", pegadinha: "troca-numerica", palavraChave: "pena mínima inferior a 4 anos",
    cognitivo: {
      motivo: "Cobrar os requisitos do ANPP (art. 28-A do CPP), inovação do Pacote Anticrime.",
      palavraCritica: "mínima inferior",
    },
    comentario: {
      resolucao: "CERTO. CPP, art. 28-A (Lei 13.964/2019): cabe ANPP quando o investigado confessa formal e circunstancialmente infração sem violência ou grave ameaça com pena mínima inferior a 4 anos, sendo o acordo necessário e suficiente para reprovação e prevenção do crime.",
      fundamento: "CPP, art. 28-A.",
      jurisprudencia: "STF, HC 185.913: o ANPP aplica-se a processos em curso sem trânsito em julgado quando a lei entrou em vigor (retroatividade da norma mais benéfica).",
      macete: "Trio do ANPP: Confessou + Sem violência + Mínima < 4.",
      erroComum: "Trocar pena mínima por máxima (a máxima < 4 é referência de outros institutos).",
      comoBancaPensa: "Instituto novo com números = cobrança literal recorrente por anos."
    }
  },
  {
    id: "LP-002", disciplina: "Legislação Especial", assunto: "Feminicídio", subassunto: "Lei 14.994/2024",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026, origem: "Inédita — estilo CEBRASPE (padrão PCAL)",
    tipo: "CE", dificuldade: 3, tempoIdealSeg: 45, probReaparecer: 0.9,
    enunciado: "Com o advento da Lei nº 14.994/2024, o feminicídio deixou de ser qualificadora do homicídio e passou a constituir tipo penal autônomo, consistente em matar mulher por razões da condição do sexo feminino, com pena de reclusão de vinte a quarenta anos.",
    gabarito: "C", pegadinha: "literalidade", palavraChave: "tipo penal autônomo",
    cognitivo: {
      motivo: "Cobrar a alteração legislativa mais relevante de 2024 em crimes contra a vida.",
      palavraCritica: "121-A / 20 a 40 anos",
    },
    comentario: {
      resolucao: "CERTO. A Lei 14.994/2024 criou o art. 121-A do CP: 'Matar mulher por razões da condição do sexo feminino. Pena — reclusão, de 20 (vinte) a 40 (quarenta) anos.' Deixou de ser qualificadora do art. 121 e é crime hediondo (Lei 8.072/1990, art. 1º, I).",
      fundamento: "CP, art. 121-A (Lei 14.994/2024); Lei 8.072/1990, art. 1º.",
      macete: "Feminicídio 'ganhou CPF próprio': 121-A, 20–40 anos.",
      erroComum: "Responder com o regime anterior (qualificadora do § 2º, VI).",
      comoBancaPensa: "Alteração legislativa recente e de grande repercussão = aposta segura de cobrança literal."
    }
  },
];

/* ---------------- FREQUÊNCIA DE TEMAS (Módulo 2) ----------------

   `itens` = quantos itens o tema teve NA PROVA. Contagem, não estimativa.

   Esta tabela era, até a 7.162, um conjunto de pesos 0–100 escritos à
   mão: "Inquérito policial: 97", "Compreensão e reescritura: 97". Nenhum
   deles saiu de caderno nenhum, e a proximidade entre eles (quase tudo
   entre 70 e 98) denunciava a origem — quando tudo é altíssimo, nada
   ordena coisa alguma.

   O que entra no lugar é a contagem item a item da PC/AL 2021, cargo de
   Agente, registrada em `INCIDENCIA_PCAL2021` (js/data-incidencia-real.js)
   com o número do item de origem de cada tema. O validador confere as
   duas tabelas uma contra a outra: divergir de um item quebra o build.

   `onde` guarda a localização no caderno. É o que torna a afirmação
   auditável — quem duvidar abre a prova de 2021 no item indicado.

   AS DISCIPLINAS QUE ESTREIAM EM 2026 continuam na tabela, mas com
   `estreia: true` e SEM número. Elas não caíram em 2021 porque não
   existiam no edital de então; atribuir-lhes frequência histórica seria
   voltar exatamente ao defeito que esta mudança corrige. A tela mostra o
   conteúdo programático e diz que não há histórico. */
const FREQUENCIA_TEMAS = [
  { disciplina: "Língua Portuguesa", itens2021: 20, temas: [
    { tema: "Compreensão, inferência e argumentação", itens: 7, onde: "2, 3, 7, 8, 9, 14, 15" },
    { tema: "Reescritura com manutenção de sentido e correção", itens: 5, onde: "4, 5, 11, 13, 17" },
    { tema: "Pontuação e seus efeitos de sentido", itens: 3, onde: "1, 12, 18" },
    { tema: "Coesão e referenciação", itens: 2, onde: "10, 19" },
    { tema: "Sintaxe: funções e termos da oração", itens: 2, onde: "16, 20" },
    { tema: "Emprego de formas verbais", itens: 1, onde: "6" },
  ]},
  { disciplina: "Direito Penal", itens2021: 15, temas: [
    { tema: "Crimes contra a pessoa", itens: 7, onde: "77 a 83" },
    { tema: "Crimes contra a administração pública", itens: 4, onde: "84 a 87" },
    { tema: "Crimes contra o patrimônio", itens: 4, onde: "88 a 91" },
  ]},
  { disciplina: "Processo Penal", itens2021: 15, temas: [
    { tema: "Inquérito policial", itens: 6, onde: "92, 102 a 106" },
    { tema: "Princípios constitucionais do processo penal", itens: 5, onde: "97 a 101" },
    { tema: "Juizados especiais criminais (Lei 9.099/1995)", itens: 2, onde: "93, 94" },
    { tema: "Prisão em flagrante e fiança", itens: 1, onde: "95" },
    { tema: "Violência doméstica na atuação policial (Lei 11.340/2006)", itens: 1, onde: "96" },
  ]},
  { disciplina: "Direito Administrativo", itens2021: 14, temas: [
    { tema: "Poderes administrativos e abuso de poder", itens: 5, onde: "53 a 57" },
    { tema: "Licitações e contratos administrativos", itens: 4, onde: "58 a 61" },
    { tema: "Agentes públicos", itens: 2, onde: "51, 52" },
    { tema: "Organização administrativa (desconcentração, entidades)", itens: 2, onde: "62, 63" },
    { tema: "Responsabilidade civil do Estado", itens: 1, onde: "64" },
  ]},
  { disciplina: "Legislação Institucional (AL)", itens2021: 14, temas: [
    { tema: "Regime Jurídico Único estadual (Lei 5.247/1991)", itens: 5, onde: "107 a 111" },
    { tema: "Constituição do Estado de Alagoas", itens: 5, onde: "112 a 116" },
    { tema: "Estatuto da Polícia Civil de AL (Lei 3.437/1975)", itens: 4, onde: "117 a 120" },
  ]},
  { disciplina: "Direito Constitucional", itens2021: 12, temas: [
    { tema: "Direitos e garantias fundamentais (art. 5º)", itens: 8, onde: "65 a 72" },
    { tema: "Segurança pública e atribuições das polícias (art. 144)", itens: 4, onde: "73 a 76" },
  ]},
  { disciplina: "Direitos Humanos", itens2021: 12, temas: [
    { tema: "Teoria geral: características, DUDH e programa nacional", itens: 7, onde: "36 a 42" },
    { tema: "Convenção Americana de Direitos Humanos (Pacto de San José)", itens: 5, onde: "31 a 35" },
  ]},
  { disciplina: "Ética no Serviço Público", itens2021: 10, temas: [
    { tema: "Ética, moral e cidadania — conceitos", itens: 5, onde: "21 a 25" },
    { tema: "Código de Ética Funcional do Servidor Público Civil de AL", itens: 5, onde: "26 a 30" },
  ]},
  { disciplina: "TI e Segurança Cibernética", itens2021: 8, temas: [
    { tema: "Redes de computadores e computação em nuvem", itens: 3, onde: "43, 44, 46" },
    { tema: "Segurança: malware e ferramentas antimalware", itens: 2, onde: "49, 50" },
    { tema: "Sistema operacional e organização de arquivos", itens: 2, onde: "47, 48" },
    { tema: "Ferramentas de busca na Internet", itens: 1, onde: "45" },
  ]},
];

/* ---------------- PREDIÇÃO DE COBRANÇA (Módulo 9) ----------------

   O que este ranking passou a ser: os temas ordenados por QUANTOS ITENS
   tiveram na última prova da PC/AL, mais os temas que estreiam em 2026 e
   por isso não têm histórico nenhum.

   O que ele era: uma lista de `score` de 85 a 97 — "Medidas protetivas
   autônomas: 96", "Busca domiciliar: 93". Aqueles números não vinham de
   contagem, de modelo ou de série histórica. Vinham de julgamento sobre
   quais temas pareciam quentes, e o formato "96%" os fazia passar por
   probabilidade calculada. Nenhum deles, aliás, correspondia a um tema
   efetivamente cobrado em 2021: medida protetiva autônoma teve 1 item,
   busca domiciliar teve 1, e cadeia de custódia teve ZERO.

   `itens2021` é contagem no caderno oficial. `estreia` marca o que não
   tem passado — e a razão fica em `base`, sem número fabricado no lugar.

   O QUE ISTO NÃO PROMETE. Prova de 2021 não determina prova de 2026, e o
   próprio edital de 2026 muda o desenho ao acrescentar seis disciplinas.
   O ranking diz onde a banca gastou itens da última vez, que é a melhor
   informação verificável disponível — não onde ela gastará da próxima. */
const PREDICOES = [
  { tema: "Direitos e garantias fundamentais (CF, art. 5º)", disciplina: "Direito Constitucional", itens2021: 8,
    base: "Itens 65 a 72 do caderno de 2021.",
    motivos: ["Maior concentração de itens num único tema em toda a prova de 2021",
              "Domicílio, autoincriminação, prova ilícita e direitos do preso — todos com aplicação policial direta",
              "Faixa S++ de prioridade no Relatório Consolidado"] },
  { tema: "Compreensão, inferência e argumentação de texto", disciplina: "Língua Portuguesa", itens2021: 7,
    base: "Itens 2, 3, 7, 8, 9, 14 e 15 do caderno de 2021.",
    motivos: ["Maior tema dos conhecimentos básicos em 2021",
              "Todos os 20 itens de Português vieram presos a texto-base, nenhum isolado",
              "Não depende de atualização legislativa — o rendimento do estudo se mantém"] },
  { tema: "Crimes contra a pessoa", disciplina: "Direito Penal", itens2021: 7,
    base: "Itens 77 a 83 do caderno de 2021.",
    motivos: ["Metade de todo o Direito Penal cobrado em 2021 (7 de 15 itens)",
              "Homicídio qualificado, infanticídio, ameaça, induzimento a suicídio e lesão corporal",
              "A Lei 14.994/2024 reescreveu o feminicídio como tipo autônomo depois dessa prova"] },
  { tema: "Teoria geral dos direitos humanos e DUDH", disciplina: "Direitos Humanos", itens2021: 7,
    base: "Itens 36 a 42 do caderno de 2021.",
    motivos: ["Disciplina inteira somou 12 itens em 2021 — mais que Direito Constitucional em vários blocos",
              "Cobrança conceitual (características, universalidade, papel da DUDH), pouco decorativa"] },
  { tema: "Inquérito policial", disciplina: "Processo Penal", itens2021: 6,
    base: "Itens 92 e 102 a 106 do caderno de 2021.",
    motivos: ["Bloco próprio de 5 itens mais 1 dentro da situação hipotética",
              "Tema operacional do cargo: instauração, arquivamento, prova, representação",
              "Faixa S++ de prioridade no Relatório Consolidado"] },
  { tema: "Poderes administrativos e abuso de poder", disciplina: "Direito Administrativo", itens2021: 5,
    base: "Itens 53 a 57 do caderno de 2021.",
    motivos: ["Maior tema de Direito Administrativo em 2021",
              "Excesso × desvio de poder é o par que a banca mais troca de nome",
              "Enunciado ancorado no uso de força em abordagem policial"] },
  { tema: "Princípios constitucionais do processo penal", disciplina: "Processo Penal", itens2021: 5,
    base: "Itens 97 a 101 do caderno de 2021.",
    motivos: ["Não culpabilidade, autodefesa, ampla defesa e contraditório em cinco itens seguidos",
              "Cruza Constituição com processo — formato recorrente da banca"] },
  { tema: "Regime Jurídico Único estadual (Lei 5.247/1991)", disciplina: "Legislação Institucional (AL)", itens2021: 5,
    base: "Itens 107 a 111 do caderno de 2021.",
    motivos: ["Lei estadual pouco coberta por material de cursinho — vantagem para quem lê a fonte",
              "Cobrança literal de requisitos, adicionais, licenças, investidura e remoção"] },
  { tema: "Constituição do Estado de Alagoas", disciplina: "Legislação Institucional (AL)", itens2021: 5,
    base: "Itens 112 a 116 do caderno de 2021.",
    motivos: ["Bloco de 5 itens, do mesmo tamanho do RJU estadual",
              "Conteúdo de circulação restrita: quase não existe questão comercial sobre ele"] },
  { tema: "Ética, moral e cidadania — conceitos", disciplina: "Ética no Serviço Público", itens2021: 5,
    base: "Itens 21 a 25 do caderno de 2021.",
    motivos: ["Metade da disciplina em 2021, cobrada no plano conceitual e não no do código",
              "Custo de estudo baixo para 5 itens"] },
  { tema: "Código de Ética Funcional do Servidor Público Civil de AL", disciplina: "Ética no Serviço Público", itens2021: 5,
    base: "Itens 26 a 30 do caderno de 2021.",
    motivos: ["A outra metade da disciplina, essa sim de texto normativo estadual",
              "Cobrança literal de vedações e deveres"] },
  { tema: "Convenção Americana de Direitos Humanos (Pacto de San José)", disciplina: "Direitos Humanos", itens2021: 5,
    base: "Itens 31 a 35 do caderno de 2021.",
    motivos: ["Bloco próprio com comando expresso ao tratado",
              "Texto curto e fechado — cobrança literal de artigos"] },
  { tema: "Segurança pública e atribuições das polícias (CF, art. 144)", disciplina: "Direito Constitucional", itens2021: 4,
    base: "Itens 73 a 76 do caderno de 2021.",
    motivos: ["Dispositivo-símbolo de prova de polícia civil",
              "Troca de atribuições entre polícias é o mecanismo típico do bloco"] },
  { tema: "Crimes contra a administração pública", disciplina: "Direito Penal", itens2021: 4,
    base: "Itens 84 a 87 do caderno de 2021.",
    motivos: ["Peculato, facilitação de descaminho e corrupção passiva em quatro itens",
              "Sujeito ativo funcionário público — tema central do cargo"] },
  { tema: "Crimes contra o patrimônio", disciplina: "Direito Penal", itens2021: 4,
    base: "Itens 88 a 91 do caderno de 2021.",
    motivos: ["Furto mediante fraude, furto de energia, roubo e latrocínio",
              "Fronteiras entre tipos vizinhos, que é onde a banca rompe"] },
  { tema: "Licitações e contratos administrativos", disciplina: "Direito Administrativo", itens2021: 4,
    base: "Itens 58 a 61 do caderno de 2021.",
    motivos: ["Bloco com situação hipotética de contratação",
              "Atenção à vigência: em 2021 valia a Lei 8.666/1993; hoje a referência é a Lei 14.133/2021"] },
  { tema: "Estatuto da Polícia Civil de AL (Lei 3.437/1975)", disciplina: "Legislação Institucional (AL)", itens2021: 4,
    base: "Itens 117 a 120 do caderno de 2021.",
    motivos: ["Lei institucional própria, citada nominalmente no edital de 2026",
              "Magistério, hierarquia, gratificações e Conselho Superior de Polícia"] },
  { tema: "Redes de computadores e computação em nuvem", disciplina: "TI e Segurança Cibernética", itens2021: 3,
    base: "Itens 43, 44 e 46 do caderno de 2021.",
    motivos: ["Maior tema da disciplina em 2021, quando ela ainda se chamava Informática",
              "Conceitos fechados (MAN/WAN, cabo coaxial, nuvem) — cobrança de atributo técnico"] },
];

/* ---------------- INTELIGÊNCIA POR TRILHA ----------------
   Raio-X e Predição são as telas mais específicas de carreira do app: um
   candidato de Fisioterapia não tem o que fazer com a frequência histórica
   de Direito Penal nem com a predição de "medidas protetivas autônomas".
   Enquanto FREQUENCIA_TEMAS/PREDICOES eram globais, essas duas telas
   mentiam para quem não fosse candidato de polícia.

   Cada trilha traz o que tem de verdade. Onde não há dado, o campo vem
   `null` e a tela mostra o motivo em vez de inventar número — é o caso da
   série histórica de SESAU/AL, que é primeira edição do concurso.

   ─── SOBRE OS PADRÕES DA BANCA EM CARREIRAS NÃO POLICIAIS ───

   A pergunta era se o DNA_BANCA, levantado em provas de carreira policial,
   vale para saúde. Analisei uma prova CERTO/ERRADO de Fisioterapia do
   próprio Cebraspe (HUB/UnB — Residência Multiprofissional, 2018,
   caderno 370_RMULT_005) item a item. Conclusão:

   TRANSFEREM-SE (mesma mecânica, conteúdo clínico no lugar do jurídico):
     troca-conceito     — item 4 lista "monocromatismo, INCOERÊNCIA e
                          colimação" como características do laser; o laser
                          é coerente. Uma palavra trocada num rol de três.
     verdade-mais-falso — item 2 abre com premissa verdadeira (maior
                          comprimento de onda penetra mais) e conclui o
                          inverso (que o vermelho penetra mais que o
                          infravermelho). Metade verdadeira sustentando a
                          falsa, exatamente como em Direito.
     troca-sujeito      — item 16 atribui o ombro caído à fraqueza do
                          manguito rotador; a lesão do nervo acessório
                          afeta o trapézio.
     inversão/negação   — item 13 nega que o trismo comprometa higiene
                          oral, fala e alimentação.
     troca de rótulo    — item 17 chama Katz e Barthel de escalas de AVD
                          INSTRUMENTAIS; ambas medem AVD básicas.

   NÃO SE APLICAM ao bloco específico de saúde:
     juris-inventada e juris-mais-lei — não há jurisprudência em conteúdo
     clínico. Seguem valendo nas disciplinas de legislação da MESMA trilha
     (SUS, estadual, ética), e é por isso que o escopo correto é por
     DISCIPLINA e não por trilha — já resolvido em DISCIPLINAS_JURIDICAS.

   MUDA DE SIGNIFICADO:
     literalidade — em Direito é conferir o artigo; em saúde é conferir a
     escala, o protocolo ou a diretriz. Mesma habilidade, outra fonte.

   GANHA PESO:
     o caso clínico. Naquele caderno, a maioria dos comandos pendura vários
     itens numa vinheta ("Considerando esse caso clínico, julgue..."), e o
     próprio edital do SESAU/AL prevê a estrutura "Situação hipotética: ...
     Assertiva: ...". O banco já tem esse formato (textoApoio), mas na
     trilha de Fisioterapia ele deixa de ser exceção e vira o padrão. */
const INTELIGENCIA = {
  PCAL: {
    frequenciaTemas: FREQUENCIA_TEMAS,
    /* `timeline` guardava uma série de 2018 a 2025 com o número de itens
       de cada disciplina por ano. Aquela curva não saiu de caderno
       nenhum: era invenção, e a tela ainda extraía dela a "leitura" de
       que Legislação Especial estaria em expansão. Saiu inteira. O que
       ficou no lugar é a comparação 2021 → 2026, cujos dois lados são
       verificáveis — contagem no caderno de 2021 de um lado, peso
       derivado das faixas do relatório do outro. */
    timeline: null,
    comparacao: true,
    predicoes: PREDICOES,
  },

  SESAUAL_FISIO: {
    /* Frequências derivadas do peso programático do edital (5 blocos no
       específico, 4 disciplinas nos básicos) cruzado com a ênfase observada
       no caderno de Fisioterapia analisado. São estimativas declaradas como
       tal na interface — não há série histórica deste concurso. */
    frequenciaTemas: [
      { disciplina: "Fisioterapia", temas: [
        { tema: "Assoalho pélvico e disfunções uroginecológicas", freq: 92, tendencia: "alta", prob: 0.94 },
        { tema: "Pré e pós-operatório de mastectomia e linfedema", freq: 88, tendencia: "alta", prob: 0.9 },
        { tema: "Obstetrícia: gestação, parto e puerpério", freq: 85, tendencia: "estavel", prob: 0.88 },
        { tema: "Recursos terapêuticos (eletro, foto, termo, cinesio)", freq: 82, tendencia: "estavel", prob: 0.86 },
        { tema: "Avaliação funcional, postura e marcha", freq: 78, tendencia: "estavel", prob: 0.82 },
        { tema: "Oncologia e cuidados no tratamento antineoplásico", freq: 74, tendencia: "alta", prob: 0.8 },
        { tema: "Climatério e ciclo menstrual", freq: 68, tendencia: "estavel", prob: 0.72 },
        { tema: "Disfunções anorretais e coloproctologia", freq: 62, tendencia: "alta", prob: 0.68 },
        { tema: "Ética e legislação profissional (COFFITO)", freq: 58, tendencia: "estavel", prob: 0.65 },
      ]},
      { disciplina: "Legislação Aplicada ao SUS", temas: [
        { tema: "Lei 8.080/1990 — princípios e organização", freq: 90, tendencia: "estavel", prob: 0.92 },
        { tema: "Lei 8.142/1990 — Conselhos e Conferências", freq: 86, tendencia: "estavel", prob: 0.9 },
        { tema: "Decreto 7.508/2011 — Região de Saúde e portas de entrada", freq: 78, tendencia: "alta", prob: 0.84 },
        { tema: "CF/88, arts. 194 a 200", freq: 76, tendencia: "estavel", prob: 0.82 },
        { tema: "Resolução CNS 453/2012", freq: 64, tendencia: "estavel", prob: 0.7 },
        { tema: "Determinantes sociais e sistemas de informação", freq: 55, tendencia: "alta", prob: 0.62 },
      ]},
      { disciplina: "Legislação Estadual (AL)", temas: [
        { tema: "Lei 5.247/1991 — licenças e afastamentos", freq: 84, tendencia: "estavel", prob: 0.88 },
        { tema: "Lei 5.247/1991 — regime disciplinar e prescrição", freq: 80, tendencia: "estavel", prob: 0.85 },
        { tema: "Provimento, posse, exercício e estágio probatório", freq: 76, tendencia: "estavel", prob: 0.82 },
        { tema: "Jornada, férias e vantagens", freq: 66, tendencia: "estavel", prob: 0.7 },
        { tema: "Constituição do Estado de Alagoas — servidores", freq: 58, tendencia: "estavel", prob: 0.64 },
      ]},
      { disciplina: "Ética no Serviço Público", temas: [
        { tema: "Lei 6.754/2006 — Comissões de Ética", freq: 82, tendencia: "alta", prob: 0.88 },
        { tema: "Lei 6.754/2006 — deveres e vedações", freq: 78, tendencia: "alta", prob: 0.85 },
        { tema: "Ética, moral e função pública", freq: 62, tendencia: "estavel", prob: 0.68 },
      ]},
      { disciplina: "Língua Portuguesa", temas: [
        { tema: "Compreensão e reescritura de textos", freq: 88, tendencia: "estavel", prob: 0.9 },
        { tema: "Morfossintaxe do período", freq: 82, tendencia: "estavel", prob: 0.86 },
        { tema: "Coesão, pontuação e concordância", freq: 76, tendencia: "estavel", prob: 0.8 },
      ]},
    ],

    /* Sem série histórica: o SESAU/AL 2026 é Edital nº 1, primeira edição.
       Inventar uma curva de 2018 a 2025 seria fabricar dado. */
    timeline: null,

    predicoes: [
      { tema: "Disfunções do assoalho pélvico — avaliação e cinesioterapia", disciplina: "Fisioterapia", score: 95,
        motivos: ["Núcleo do bloco 1 do edital (uroginecologia)", "Descrição do cargo cita avaliação cinésio-funcional uroginecológica", "Tema com escalas e graduações — terreno de troca numérica"] },
      { tema: "Linfedema pós-mastectomia e drenagem linfática manual", disciplina: "Fisioterapia", score: 93,
        motivos: ["Edital cita expressamente pré e pós-operatório de câncer de mama", "Contraindicações são armadilha clássica em item C/E", "Apareceu em prova CEBRASPE de fisioterapia analisada"] },
      { tema: "Lei 8.080/1990 — princípios e diretrizes do SUS", disciplina: "Legislação Aplicada ao SUS", score: 91,
        motivos: ["Dispositivo mais transcrito da legislação do SUS", "Art. 7º tem 14 incisos — rol longo favorece supressão e acréscimo"] },
      { tema: "Conselho de Saúde: natureza deliberativa e paridade", disciplina: "Legislação Aplicada ao SUS", score: 89,
        motivos: ["Lei 8.142 + Resolução CNS 453/2012 se completam", "Confusão consultivo x deliberativo é erro recorrente"] },
      { tema: "Lei 6.754/2006 — advertência x censura ética", disciplina: "Ética no Serviço Público", score: 87,
        motivos: ["Subitem nomeado no edital (5.1)", "Dois incisos consecutivos que só diferem pelo destinatário"] },
      { tema: "Estabilidade: 3 anos da CF x 24 meses da lei estadual", disciplina: "Legislação Estadual (AL)", score: 86,
        motivos: ["Lei estadual de 1991 não recepcionada quanto ao prazo pela EC 19/98", "Conflito entre norma estadual antiga e emenda posterior é alvo típico"] },
      { tema: "Fisioterapia no pré e pós-parto e no puerpério", disciplina: "Fisioterapia", score: 84,
        motivos: ["Bloco 4 do edital trata expressamente de gestação, parto e puerpério", "Conteúdo com muitas condutas contraindicadas por fase"] },
      { tema: "Decreto 7.508/2011 — Portas de Entrada e RENASES/RENAME", disciplina: "Legislação Aplicada ao SUS", score: 82,
        motivos: ["Duas siglas quase idênticas do mesmo decreto", "Atenção especializada NÃO é porta de entrada — inversão frequente"] },
      { tema: "Eletrotermofototerapia: indicações e contraindicações", disciplina: "Fisioterapia", score: 80,
        motivos: ["Bloco 3 do edital lista onze recursos terapêuticos", "Prova CEBRASPE analisada trouxe cinco itens só sobre laser"] },
      { tema: "Licenças da Lei 5.247/1991 — prazos e remuneração", disciplina: "Legislação Estadual (AL)", score: 78,
        motivos: ["Sete licenças com prazos distintos e regras de remuneração", "Terreno natural de troca numérica"] },
    ],
  },

  PMBA: {
    /* O que dá para medir hoje: quantas questões FCC/IBFC o acervo
       seleciona para a carreira PM-BA, por tema (1.384 questões coletadas
       em 29/11/2026). É contagem real, mas do acervo selecionado — não da
       prova. Por isso `notaFreq` substitui a legenda padrão do Raio-X. */
    notaFreq: "questões FCC/IBFC selecionadas para a carreira PM-BA (1.384 coletadas em 29/11/2026) — contagem do acervo, não incidência medida em prova",
    frequenciaTemas: [
      { disciplina: "Língua Portuguesa", temas: [
        { tema: "Morfologia (classes de palavras)", freq: 190 },
        { tema: "Sintaxe da oração e do período", freq: 207 },
        { tema: "Interpretação textual", freq: 100 },
        { tema: "Semântica e estilística", freq: 22 },
        { tema: "Fonologia e acentuação", freq: 13 },
        { tema: "Ortografia", freq: 8 },
      ]},
      { disciplina: "Matemática", temas: [
        { tema: "Aritmética e matemática básica", freq: 64 },
        { tema: "Álgebra", freq: 33 },
        { tema: "Geometria", freq: 7 },
        { tema: "Trigonometria", freq: 1 },
      ]},
      { disciplina: "História do Brasil", temas: [
        { tema: "História do Brasil (geral)", freq: 44 },
      ]},
      { disciplina: "Geografia do Brasil", temas: [
        { tema: "Geografia regional (estados)", freq: 14 },
        { tema: "Geografia do Brasil", freq: 5 },
      ]},
      { disciplina: "Atualidades", temas: [
        { tema: "Atualidades internacionais", freq: 5 },
      ]},
      { disciplina: "Informática", temas: [
        { tema: "Planilhas eletrônicas", freq: 10 },
        { tema: "Sistemas operacionais", freq: 7 },
        { tema: "Internet e navegadores", freq: 7 },
        { tema: "Editores de texto", freq: 5 },
        { tema: "Redes, correio e apresentações", freq: 5 },
      ]},
      { disciplina: "Direito Constitucional", temas: [
        { tema: "Direitos e garantias fundamentais", freq: 106 },
        { tema: "Organização do Estado", freq: 42 },
        { tema: "Princípios fundamentais", freq: 30 },
        { tema: "Defesa do Estado e segurança pública", freq: 24 },
      ]},
      { disciplina: "Direito Administrativo", temas: [
        { tema: "Poderes da Administração", freq: 33 },
        { tema: "Organização da Administração Pública", freq: 32 },
        { tema: "Agentes públicos", freq: 23 },
        { tema: "Princípios da Administração Pública", freq: 13 },
      ]},
      { disciplina: "Igualdade Racial e de Gênero", temas: [
        { tema: "Lei Maria da Penha (Lei 11.340/2006)", freq: 20 },
        { tema: "Crimes de preconceito de raça ou cor (Lei 7.716/1989)", freq: 13 },
        { tema: "Crimes de tortura (Lei 9.455/1997)", freq: 13 },
        { tema: "Estatuto da Igualdade Racial (Lei 12.288/2010)", freq: 5 },
      ]},
      { disciplina: "Direito Penal Militar", temas: [
        { tema: "Crimes militares em tempo de paz", freq: 14 },
      ]},
      { disciplina: "Direito Penal", temas: [
        { tema: "Teoria geral do crime", freq: 133 },
        { tema: "Crimes contra o patrimônio", freq: 37 },
        { tema: "Crimes contra a pessoa", freq: 13 },
        { tema: "Crimes contra a dignidade sexual", freq: 8 },
        { tema: "Crimes contra a Administração Pública", freq: 7 },
      ]},
      { disciplina: "Direitos Humanos", temas: [
        { tema: "Sistema global (DUDH e convenções)", freq: 42 },
        { tema: "Grupos vulneráveis — proteção à mulher", freq: 17 },
        { tema: "Sistema interamericano (Pacto de São José)", freq: 12 },
      ]},
    ],
    /* Sem série histórica medida ainda: os cadernos de 2020 (IBFC) e 2023
       (FCC) não foram contados item a item. */
    timeline: null,
    semComparacao: "Os cadernos da IBFC (2020) e da FCC (2023) ainda não foram contados item a item, então não há comparação medida entre os dois concursos. Desenhar uma tendência sem essa contagem seria inventar dado.",
    /* Nenhuma predição: o app não publica predição sem contagem em prova
       real ou declaração de estreia, e a PM-BA ainda não tem nenhuma das
       duas. */
    predicoes: [],
  },
};

/* ---------------- ESTRATÉGIAS (Módulo 10) ----------------
   Cada estratégia é uma técnica de resolução derivada de padrões
   recorrentes e verificáveis nas provas CEBRASPE em domínio público
   (cadernos e gabaritos oficiais publicados pela banca).

   Campos:
   - padrao       : o comportamento da banca que a técnica explora
   - passos       : procedimento executável, na ordem de aplicação
   - ganho        : o que a técnica entrega em prova
   - armadilha    : como a própria técnica falha se aplicada no automático
   - contraDNA    : slugs de DNA_BANCA que a técnica neutraliza
   - exemplo      : id da questão-exemplo no banco
   - trecho       : recorte EXATO do enunciado que materializa a estratégia
                    (validado como substring do enunciado — ver validação)
   - porqueTrecho : por que aquele recorte é o gatilho da técnica          */

const ESTRATEGIA_CATEGORIAS = [
  { id: "leitura",   nome: "Leitura e decomposição", ico: "◧",
    desc: "Como quebrar o item antes de julgá-lo. Ataca a arquitetura da assertiva, não o conteúdo." },
  { id: "lexical",   nome: "Radar lexical",          ico: "⚠",
    desc: "Palavras e conectivos que carregam viés estatístico de gabarito. Sinalizam onde olhar — não decidem sozinhas." },
  { id: "conteudo",  nome: "Conteúdo e conceitos",   ico: "▤",
    desc: "Checagens de conteúdo nos pontos em que a banca historicamente troca peças: rótulos, números, sujeitos e fontes." },
  { id: "prova",     nome: "Gestão de prova",        ico: "◈",
    desc: "Decisões de prova sob a regra 1 líquida (errado anula certo): responder, pular ou deixar em branco." },
];

const ESTRATEGIAS = [
  /* ============ LEITURA E DECOMPOSIÇÃO ============ */
  {
    /* `escopo: "juridica"` porque a técnica descrita aqui é a de conferir o
       fecho contra a LETRA DA NORMA: o `padrao`, o `aplicar` e o exemplo
       (art. 144, § 4º, da CF) só fazem sentido diante de um dispositivo.
       Sem essa marcação, o casamento por `contraDNA: ["literalidade"]`
       recomendava "leia a última oração e confira se está na norma" a 301
       questões de Português, RLM, TI, Estatística, Atualidades e
       Fisioterapia — onde `literalidade` quer dizer conferir a regra
       gramatical ou a fórmula, não o texto legal. Foi o que motivou o
       feedback "a estratégia mostrada não se aplica" em PT-030 (vírgula em
       aposto explicativo). Nenhuma questão fica órfã: `item-longo` cobre o
       mesmo padrão sem pressupor norma escrita. */
    id: "leitura-reversa", categoria: "leitura", escopo: "juridica", nome: "Leitura reversa",
    desc: "Leia primeiro a última oração do item — é a posição preferida da banca para inserir a troca. Depois volte ao início já sabendo o que procurar.",
    aplicar: "Itens longos (3+ linhas) e reprodução literal de dispositivo constitucional.",
    padrao: "Em itens de literalidade, a banca costuma reproduzir o dispositivo de forma fiel e concentrar a alteração no fecho da assertiva. O começo correto cria adesão: o candidato reconhece o texto legal, baixa a guarda e valida o restante por inércia.",
    passos: [
      "Leia a última oração antes de qualquer outra coisa.",
      "Pergunte: essa parte final está mesmo na norma, ou foi acrescentada?",
      "Volte ao início e leia o item inteiro, agora só confirmando.",
    ],
    ganho: "Evita o efeito de adesão: você julga o fecho com a atenção que normalmente já gastou nas primeiras linhas.",
    armadilha: "Nem toda troca está no fim. Se o fecho estiver correto, leia o item inteiro — não conclua CERTO só porque o final passou no teste.",
    contraDNA: ["literalidade", "verdade-mais-falso"],
    exemplo: "DC-004", trecho: "inclusive as militares",
    porqueTrecho: "As três primeiras linhas reproduzem o art. 144, § 4º, da CF quase palavra por palavra. Toda a alteração está nas três últimas palavras: a apuração de infrações penais militares é justamente a exceção ressalvada pelo dispositivo.",
  },
  {
    id: "julgamento-blocos", categoria: "leitura", nome: "Julgamento por blocos",
    desc: "Divida a assertiva em orações e julgue cada uma como um item independente. Uma única oração falsa torna todo o item ERRADO.",
    aplicar: "Itens com duas afirmações encadeadas, especialmente ligadas por 'razão por que', 'de modo que', 'portanto'.",
    padrao: "O item de duas orações é o formato natural do C/E: a banca afirma algo verdadeiro e emenda uma consequência falsa. O conectivo causal ('razão por que', 'logo', 'assim') é o ponto de solda — a primeira oração compra a confiança que a segunda gasta.",
    passos: [
      "Marque os conectivos e quebre o item em orações numeradas.",
      "Julgue cada oração isoladamente: V ou F, sem olhar as vizinhas.",
      "Confira a relação entre elas: a segunda realmente decorre da primeira?",
      "Uma F em qualquer bloco (ou um nexo falso) ⇒ item ERRADO.",
    ],
    ganho: "Transforma um item complexo em dois ou três julgamentos simples, e impede que a parte verdadeira contamine a avaliação da parte falsa.",
    armadilha: "Duas orações verdadeiras não garantem item certo: o nexo entre elas também é objeto de julgamento. Verifique se a causa alegada é mesmo a causa.",
    contraDNA: ["verdade-mais-falso", "negacao-dupla"],
    exemplo: "PT-003", trecho: "razão por que sua supressão manteria a correção gramatical do período",
    porqueTrecho: "A primeira oração está correta (as vírgulas isolam um aposto explicativo). A falsidade mora inteira na consequência emendada pelo 'razão por que' — suprimir as vírgulas de um aposto quebra a correção do período.",
  },
  {
    id: "item-longo", categoria: "leitura", nome: "Imunidade ao item longo",
    desc: "Item extenso não é sinônimo de item errado. O comprimento é instrumento de cansaço, não indício de gabarito.",
    aplicar: "Constitucional, Direitos Humanos e itens com texto de apoio.",
    padrao: "Existe entre candidatos a crença de que 'item grande tende a ser errado'. Os gabaritos públicos não sustentam isso: itens longos aparecem como CERTO com frequência comparável à dos curtos. O que o comprimento faz é aumentar o custo de leitura no fim da prova, quando a atenção já caiu.",
    passos: [
      "Não use o comprimento como evidência de nada.",
      "Aplique o julgamento por blocos: o item longo vira 3 ou 4 itens curtos.",
      "Se todos os blocos resistirem, marque CERTO sem desconforto.",
    ],
    ganho: "Elimina um viés que só produz erro: descartar item correto por parecer 'grande demais para estar certo'.",
    armadilha: "O inverso também é viés. Item curto e elegante não é mais confiável — a troca de uma única palavra cabe em uma linha.",
    contraDNA: ["literalidade", "verdade-mais-falso"],
    exemplo: "DP-005", trecho: "se evitável, exclui o dolo, mas permite a punição por crime culposo, se previsto em lei",
    porqueTrecho: "Item longo, denso e integralmente CERTO. As duas metades reproduzem com precisão o regime do erro de tipo (art. 20 do CP) — inclusive a ressalva final 'se previsto em lei', que o candidato apressado lê como exigência inventada.",
  },

  /* ============ RADAR LEXICAL ============ */
  {
    id: "termos-absolutos", categoria: "lexical", nome: "Radar de termos absolutos",
    desc: "'Sempre, nunca, somente, todos, qualquer' sinalizam risco alto — mas confirme no conteúdo: a banca planta absolutos verdadeiros justamente para punir o atalho cego.",
    aplicar: "Em todo item — com a ressalva das normas que são literalmente absolutas.",
    padrao: "É o padrão de maior incidência do banco (≈82%). O termo absoluto costuma acompanhar item errado porque quase toda regra jurídica comporta exceção. Mas a banca conhece o atalho e o explora: em vedações constitucionais (tortura, racismo) e em regras de consumação, o absoluto é verdadeiro — e o candidato que marca ERRADO só pelo advérbio perde a questão.",
    passos: [
      "Localize o termo absoluto e sublinhe.",
      "Tente produzir UMA exceção concreta prevista em norma.",
      "Achou exceção ⇒ ERRADO. Não achou ⇒ o absoluto pode ser legítimo: julgue pelo conteúdo.",
    ],
    ganho: "Converte um chute 50/50 em decisão fundamentada, e evita o erro simétrico de marcar ERRADO só pela presença do advérbio.",
    armadilha: "Usar o radar como regra automática. O termo absoluto indica onde investigar — quem decide é a norma, não o advérbio.",
    contraDNA: ["termo-absoluto", "generalizacao"],
    exemplo: "DP-004", trecho: "ainda que a vantagem jamais venha a ser paga",
    porqueTrecho: "Contém 'jamais' e mesmo assim o gabarito é CERTO. A concussão é crime formal: consuma-se na exigência, e o recebimento é mero exaurimento. É o absoluto verdadeiro que a banca usa para punir quem decide pelo advérbio.",
  },
  {
    id: "prescindir", categoria: "lexical", nome: "Tradutor de 'prescindir'",
    desc: "Traduza antes de julgar: prescinde = DISPENSA; imprescindível = INDISPENSÁVEL; não prescinde = EXIGE.",
    aplicar: "Qualquer disciplina — é a pegadinha semântica mais rentável da banca.",
    padrao: "'Prescindir' é usado com frequência muito acima do que o português corrente justificaria, e quase sempre em itens cujo gabarito depende exatamente de entendê-lo. O erro aqui não é de conteúdo: o candidato sabe a matéria e inverte o sentido do verbo. A mesma armadilha vale para 'obstar', 'elidir', 'ilidir' e 'exsurgir'.",
    passos: [
      "Ao ver 'prescinde', reescreva a frase trocando por 'dispensa'.",
      "Ao ver 'não prescinde' ou 'imprescindível', troque por 'exige'.",
      "Releia a frase já traduzida e só então julgue o conteúdo.",
    ],
    ganho: "Separa dois erros que se confundem: não saber a matéria e não ter lido a frase. Só o segundo é evitável de graça.",
    armadilha: "Traduzir no automático sem reler a frase inteira — a negação pode estar em outro ponto da oração e inverter tudo de novo.",
    contraDNA: ["troca-conceito", "negacao-dupla"],
    exemplo: "LE-006", trecho: "prescindindo da demonstração de lesão ou de perigo concreto",
    porqueTrecho: "Traduzido, o trecho afirma que o crime DISPENSA a demonstração de perigo concreto — exatamente a definição de crime de perigo abstrato, o que torna o item CERTO. Quem lê 'prescindindo' como 'exigindo' inverte o gabarito com a matéria dominada.",
  },
  {
    id: "condicao-inventada", categoria: "lexical", nome: "Caça à condição inventada",
    desc: "'Desde que', 'condicionado a', 'exige-se', 'somente se' — verifique se a condição existe na norma. Condição inexistente = item errado.",
    aplicar: "Garantias fundamentais, leis especiais e procedimentos do CPP.",
    padrao: "A banca acopla ao final do item um requisito que soa técnico e razoável, mas que a norma não prevê. É eficiente porque o candidato valida o corpo do item (correto) e aceita a condição por parecer plausível — ninguém desconfia de uma exigência que 'faz sentido'.",
    passos: [
      "Isole a condição introduzida por 'desde que', 'salvo se', 'exige-se'.",
      "Pergunte: consigo apontar o dispositivo que cria essa condição?",
      "Não consigo ⇒ suspeite fortemente. Condição inexistente derruba o item inteiro.",
    ],
    ganho: "Troca uma avaliação difusa ('parece razoável?') por uma pergunta única e verificável ('esta condição está no texto?').",
    armadilha: "Nem toda condição é inventada — o Direito é cheio de requisitos legítimos. A pergunta certa não é 'parece razoável?', e sim 'está na norma?'.",
    contraDNA: ["exigencia-inexistente", "restricao-indevida"],
    exemplo: "PP-005", trecho: "desde que corroborado por outros elementos de prova",
    porqueTrecho: "A condição é plausível e por isso funciona. Mas não existe: o silêncio do acusado não pode ser interpretado em prejuízo da defesa em hipótese alguma (art. 5º, LXIII, da CF; art. 186, parágrafo único, do CPP). A condição inventada tenta legitimar uma premissa já inconstitucional.",
  },
  {
    id: "negacao-dupla", categoria: "lexical", nome: "Desembaralhar a negação dupla",
    desc: "'Não é incorreto afirmar', 'é inegável que não se pode negar' — reescreva na forma afirmativa antes de julgar.",
    aplicar: "Itens que começam com construções negativas empilhadas.",
    padrao: "A banca embaralha o sentido sem alterar o conteúdo: duas negativas se anulam e produzem uma afirmação. O candidato gasta a atenção decodificando a sintaxe e chega ao conteúdo já sem margem — e então erra um item cuja matéria domina.",
    passos: [
      "Conte as negações da assertiva (não, in-, sem, nega, inegável).",
      "Número par ⇒ afirmação. Número ímpar ⇒ negação.",
      "Reescreva o item na forma afirmativa, em voz alta se possível.",
      "Julgue a frase reescrita, ignorando a redação original.",
    ],
    ganho: "Neutraliza um custo puramente sintático: depois de reescrito, o item vira uma questão comum de conteúdo.",
    armadilha: "Cuidado com negações lexicais disfarçadas — 'inviolável', 'impossibilidade', 'vedado' contam como negação e podem quebrar a paridade.",
    contraDNA: ["negacao-dupla"],
    exemplo: "DC-030", trecho: "É inegável que a casa não constitui asilo inviolável do indivíduo",
    porqueTrecho: "Três marcas de negação empilhadas ('inegável', 'não', 'inviolável'). Reescrito: 'a casa não é asilo inviolável' — o oposto do art. 5º, XI, da CF. Sem reescrever, o candidato julga a sintaxe em vez da norma.",
  },

  /* ============ CONTEÚDO E CONCEITOS ============ */
  {
    id: "pares-espelhados", categoria: "conteudo", nome: "Checagem de pares espelhados",
    desc: "Conceitos que andam em dupla (anulação×revogação, excesso×desvio, ransomware×phishing) são o alvo favorito de inversão. Monte o par correto ANTES de ler a definição da banca.",
    aplicar: "Direito Administrativo, Penal e Informática.",
    padrao: "Sempre que dois institutos se opõem de forma simétrica, a banca escreve as duas definições corretamente e troca os rótulos entre si. Reler o item não resolve: as definições estão certas, e a leitura confirma o que já se leu. Só a comparação com o par montado de memória expõe a inversão.",
    passos: [
      "Reconheça o par citado e escreva a definição correta de cada lado, de memória.",
      "Só então leia o item e sobreponha ao seu par.",
      "Se as definições estiverem corretas mas cruzadas ⇒ ERRADO.",
    ],
    ganho: "Cria um gabarito próprio antes da leitura, tornando a inversão visível em vez de plausível.",
    armadilha: "Montar o par errado de memória confirma a inversão da banca. Se não tiver segurança no par, essa técnica não se aplica — recorra ao conteúdo.",
    contraDNA: ["troca-conceito"],
    exemplo: "DA-005", trecho: "O desvio de poder configura-se quando o agente público atua fora dos limites de sua competência",
    porqueTrecho: "A definição transcrita é impecável — só que é a de EXCESSO de poder. O desvio ocorre quando o agente é competente mas persegue finalidade diversa do interesse público. Duas definições certas, rótulos trocados.",
  },
  {
    id: "checagem-numerica", categoria: "conteudo", nome: "Ponto de checagem numérico",
    desc: "Todo número (prazo, quantidade, fração, idade, pena) é ponto de verificação obrigatório. Pare, recupere o número da norma, compare.",
    aplicar: "Leis penais especiais, CPP e prazos processuais.",
    padrao: "A alteração numérica é a troca mais barata de produzir e uma das mais difíceis de perceber: o item permanece inteiramente correto salvo por um dígito. A banca prefere desvios pequenos e plausíveis (3 em vez de 4; 24 em vez de 48 horas), porque números próximos do verdadeiro não disparam estranhamento.",
    passos: [
      "Circule todo número do item, por escrito.",
      "Para cada um, recupere o valor da norma antes de seguir lendo.",
      "Divergiu ⇒ ERRADO, sem necessidade de avaliar o resto.",
    ],
    ganho: "Um único ponto de checagem objetivo resolve o item inteiro, sem depender de interpretação.",
    armadilha: "Só funciona com o número memorizado corretamente. Sem isso, a checagem vira confirmação do palpite — prefira deixar em branco a validar de memória insegura.",
    contraDNA: ["troca-numerica"],
    exemplo: "LE-007", trecho: "três ou mais pessoas",
    porqueTrecho: "Todo o resto do conceito legal de organização criminosa está reproduzido com fidelidade. A Lei 12.850/2013 exige 4 ou mais pessoas — o item troca um único algarismo e o gabarito inteiro vira ERRADO.",
  },
  {
    id: "quem-pratica", categoria: "conteudo", nome: "Quem pratica o ato?",
    desc: "Antes de julgar a conduta descrita, confirme o SUJEITO: delegado, juiz, MP, PF, PRF? A ação pode ser legítima com o agente errado.",
    aplicar: "Inquérito policial, competências do art. 144 da CF e atos processuais.",
    padrao: "A banca descreve um ato que de fato existe no ordenamento e o atribui a quem não tem atribuição para praticá-lo. É especialmente rentável em provas de carreira policial, onde o candidato reconhece o instituto e não questiona o titular. O verbo está certo; o sujeito, não.",
    passos: [
      "Sublinhe o sujeito da oração principal antes de ler o predicado.",
      "Pergunte: a norma atribui esse ato a esse agente?",
      "Se o ato existe mas pertence a outro agente ⇒ ERRADO.",
    ],
    ganho: "Um único teste resolve toda uma família de itens de competência e atribuição.",
    armadilha: "Atenção a atos de titularidade compartilhada — investigar, requisitar perícia e representar por cautelares admitem mais de um legitimado.",
    contraDNA: ["troca-sujeito"],
    exemplo: "PP-002", trecho: "A autoridade policial poderá mandar arquivar",
    porqueTrecho: "O arquivamento existe e a atipicidade é fundamento válido — mas o art. 17 do CPP é expresso: a autoridade policial NÃO pode arquivar inquérito. O ato é real, o titular é outro.",
  },
  {
    id: "regra-rotulo", categoria: "conteudo", nome: "Regra do rótulo",
    desc: "Quando a definição estiver perfeita, desconfie do NOME definido. A banca raramente erra a definição — ela troca o termo.",
    aplicar: "Informática, Segurança da Informação e institutos jurídicos nominados.",
    padrao: "É a variante 'de um lado só' dos pares espelhados: em vez de cruzar duas definições, o item apresenta uma definição correta sob o rótulo errado. A leitura confirmatória falha porque o candidato avalia a definição — que está certa — e não o nome.",
    passos: [
      "Leia a definição ignorando deliberadamente o nome dado.",
      "Nomeie o conceito você mesmo, antes de olhar o rótulo do item.",
      "Compare o seu nome com o do item. Divergiu ⇒ ERRADO.",
    ],
    ganho: "Inverte a ordem natural de leitura e faz o rótulo — e não a definição — ser o objeto do julgamento.",
    armadilha: "Alguns institutos admitem mais de uma denominação aceita. Antes de marcar ERRADO, verifique se não se trata de sinonímia consagrada.",
    contraDNA: ["troca-conceito"],
    exemplo: "IN-001", trecho: "Denomina-se ransomware",
    porqueTrecho: "A definição descreve phishing com precisão técnica — engenharia social, mensagem fraudulenta, captura de credenciais. Nada nela está errado, exceto o rótulo colado na primeira palavra. Ransomware sequestra dados por criptografia e exige resgate.",
  },
  {
    id: "sumula-existe", categoria: "conteudo", escopo: "juridica", nome: "A súmula diz isso mesmo?",
    desc: "Citar súmula dá aparência de autoridade ao item. Confira se o conteúdo é o da súmula, e não a versão invertida dela.",
    aplicar: "Itens abertos por 'Conforme a Súmula nº X', 'Segundo entendimento sumulado', 'Nos termos da SV nº X'.",
    padrao: "A citação numerada transfere autoridade e desliga a checagem: o candidato passa a julgar se o conteúdo é razoável, não se é aquilo que a súmula diz. O que muda nos itens é o conteúdo: a súmula é real e o enunciado aparece invertido ou ampliado.",
    passos: [
      "Ao ver a citação, lembre o que a súmula diz antes de ler o resto do item.",
      "Julgue o CONTEÚDO por conta própria, ignorando a autoridade citada.",
      "Se o conteúdo contraria o que você sabe da matéria, não recue por causa do número.",
    ],
    ganho: "Impede que a aparência de fonte oficial sobreponha o conhecimento que você já tem do tema.",
    armadilha: "Não desconfie de toda citação: súmulas verdadeiras são cobradas o tempo todo, e desconhecê-las não as torna falsas. O teste é o conteúdo, não a sua memória do número.",
    contraDNA: ["juris-inventada"],
    exemplo: "DC-031", trecho: "Segundo súmula do STF",
    porqueTrecho: "A súmula existe (266), mas diz o oposto: NÃO cabe mandado de segurança contra lei em tese. A citação dá autoridade ao item; quem confere o conteúdo percebe a inversão.",
  },
  {
    id: "juris-mais-lei", categoria: "conteudo", escopo: "juridica", nome: "Jurisprudência + lei: confira as duas pontas",
    desc: "Itens que misturam texto legal e entendimento dos tribunais só fecham para quem conhece os dois lados. Valide separadamente.",
    aplicar: "Busca domiciliar, insignificância, Maria da Penha, porte de arma.",
    padrao: "A banca combina um dispositivo legal com uma tese do STF/STJ, e altera apenas uma das pontas. Quem domina só a lei valida a parte legal e aceita a jurisprudencial; quem domina só a jurisprudência faz o inverso. O item é construído para separar quem estudou os dois.",
    passos: [
      "Separe o que é texto de lei do que é entendimento de tribunal.",
      "Valide a ponta legal isoladamente.",
      "Valide a tese jurisprudencial isoladamente.",
      "Só marque CERTO se as duas resistirem.",
    ],
    ganho: "Evita o erro assimétrico de validar o item inteiro com base na metade que você domina.",
    armadilha: "Teses mudam. Entendimento superado citado como vigente torna o item errado mesmo com a lei corretamente transcrita.",
    contraDNA: ["juris-mais-lei"],
    exemplo: "PP-004", trecho: "mesmo durante a noite, quando amparado em fundadas razões",
    porqueTrecho: "Item CERTO que exige as duas pontas: a inviolabilidade domiciliar e sua exceção de flagrante (art. 5º, XI, da CF) mais a tese do RE 603.616 — fundadas razões, justificadas a posteriori. Quem só tem a letra da CF estranha o 'durante a noite' e marca errado.",
  },
  {
    id: "contraexemplo", categoria: "conteudo", nome: "Procure o contraexemplo",
    desc: "Diante de uma regra estendida a 'todos' ou 'em regra', tente produzir um único caso contrário. Um basta para derrubar o item.",
    aplicar: "Itens que generalizam classificações ou atributos de um instituto.",
    padrao: "A generalização indevida parte de um núcleo verdadeiro e o estende além do alcance da norma. É diferente do termo absoluto puro: aqui o problema não é o advérbio, é o salto lógico — a banca usa uma característica frequente como se fosse necessária.",
    passos: [
      "Identifique a classe generalizada ('todos os atos de X são Y').",
      "Busque ativamente UM membro da classe que não tenha o atributo.",
      "Encontrou ⇒ ERRADO. A regra não precisa cair inteira: basta uma exceção.",
    ],
    ganho: "Substitui a pergunta difícil ('a regra é sempre verdadeira?') por uma fácil ('consigo lembrar de um caso contrário?').",
    armadilha: "'Em regra' e 'via de regra' admitem exceção por definição — nesses casos, o contraexemplo isolado não derruba o item. Verifique se a exceção é a hipótese comum ou a rara.",
    contraDNA: ["generalizacao", "termo-absoluto"],
    exemplo: "DA-001", trecho: "todos os atos decorrentes do poder de polícia administrativa são dotados de discricionariedade",
    porqueTrecho: "Basta um contraexemplo: a licença é ato vinculado de polícia administrativa — preenchidos os requisitos legais, a Administração deve concedê-la. Um único caso derruba o 'todos'.",
  },
  {
    id: "atualizacao-legislativa", categoria: "conteudo", escopo: "juridica", nome: "Radar de atualização legislativa",
    desc: "Lei ou decisão dos últimos 2 anos costuma ser cobrada em redação próxima à literal. Saber que o tema é novo diz ONDE a banca vai olhar — não diz qual será o gabarito.",
    aplicar: "Revisão pré-prova: liste as novidades do edital e leia a letra da lei nova.",
    padrao: "Novidade legislativa é material de prova de baixo custo para a banca: o texto é curto, ainda não tem jurisprudência consolidada e discrimina bem quem manteve a revisão em dia. Na estreia de um dispositivo, a cobrança tende a ser mais literal do que interpretativa. Isso diz respeito à FORMA do item, não ao gabarito: a mesma literalidade que produz item correto produz item errado por uma palavra trocada.",
    passos: [
      "Antes da prova, liste toda lei/tese com menos de 2 anos dentro do edital.",
      "Leia a letra do dispositivo novo, não apenas o resumo do professor.",
      "Fixe números da lei nova: penas, prazos e quóruns são o recorte preferido.",
    ],
    ganho: "Concentra a revisão no que mudou recentemente, que é onde a banca busca item novo — e onde o candidato que estudou por material antigo erra sem perceber.",
    armadilha: "Tratar 'tema novo' como pista de gabarito. Os 90,9% de CERTO que a literalidade tem NESTE banco são defeito de autoria nosso, apontado pelo validador — não comportamento da banca. O radar indica o tema, nunca a resposta.",
    contraDNA: ["literalidade", "troca-numerica"],
    exemplo: "LP-002", trecho: "deixou de ser qualificadora do homicídio e passou a constituir tipo penal autônomo",
    porqueTrecho: "Reprodução fiel da mudança trazida pela Lei 14.994/2024, que criou o art. 121-A do CP. É o formato típico da novidade recém-editada: redação colada à letra da lei — e com a pena (20 a 40 anos) exposta no fecho, pronta para ser trocada em outra prova.",
  },

  /* ============ GESTÃO DE PROVA ============ */
  {
    id: "gestao-branco", categoria: "prova", nome: "Gestão do branco (1 líquida)",
    desc: "No CEBRASPE, errado anula certo. Convicção ou fundamento parcial → responda; chute puro 50/50 sem nenhum indício → em regra, deixe em branco.",
    aplicar: "Estratégia de prova — treine no simulador com correção 1 líquida.",
    padrao: "A regra 1 líquida torna o chute aleatório neutro no valor esperado (50% × +1 mais 50% × −1 = 0), mas com variância alta e custo real de tempo. O ganho não vem de chutar mais: vem de usar as heurísticas de padrão para sair do 50/50 antes de decidir.",
    passos: [
      "Classifique o item: domino / tenho indício / não faço ideia.",
      "'Domino' e 'tenho indício' ⇒ responda.",
      "'Não faço ideia' ⇒ aplique um radar (absoluto, condição, número, sujeito).",
      "Se nenhum radar acender, deixe em branco e siga — o tempo vale mais.",
    ],
    ganho: "Protege a pontuação líquida e devolve tempo para os itens em que seu conhecimento decide.",
    armadilha: "Branco em excesso também reprova. Fundamento parcial não é chute: se um radar acendeu, você já não está em 50/50 e deve responder.",
    contraDNA: [],
    exemplo: null, trecho: null, porqueTrecho: null,
  },
];

/* Correção estilo CEBRASPE: 1 errada anula 1 certa */
const REGRA_CORRECAO = { acerto: 1, erro: -1, branco: 0 };

/* ---------------- TRILHAS (editais) ----------------
   Cada trilha é um edital: o conjunto de disciplinas que caem naquela
   prova e quantos itens cada uma vale.

   Esta tabela é a ÚNICA fonte de peso do app. O Plano de Estudo prioriza
   por ela (js/engine.js, planoEstudoDirigido) e o validador mede cobertura
   pela mesma tabela — antes o plano derivava o peso da média dos scores de
   PREDICOES, que só cobre disciplinas específicas, e as básicas caíam num
   padrão genérico de 65, sistematicamente despriorizadas.

   Uma questão pertence a uma trilha pela DISCIPLINA, não por `q.concurso`.
   Isso é o que permite as 34 questões de Língua Portuguesa servirem PC-AL e
   SESAU/AL sem duplicar nada: 93% do banco é lei federal ou matéria comum,
   e duplicar por carreira quebraria a revisão espaçada (mesmo conteúdo em
   dois IDs) e dobraria a manutenção de cada atualização legislativa.
   `q.concurso` continua existindo, mas como procedência — o estilo de prova
   que a questão imita —, não como escopo.

   Os editais do Cebraspe dão o total por prova, não a divisão interna por
   disciplina; a repartição igual dentro de cada prova é a hipótese neutra,
   e ainda assim muito mais ancorada que um número arbitrário. */
const EDITAIS = {
  PCAL: {
    id: "PCAL",
    nome: "Polícia Civil de Alagoas",
    curto: "PC-AL",
    fonte: "Edital nº 1 - PC/AL, de 2 de julho de 2026 (Cebraspe)",
    /* O edital nº 1/2026 provê vagas SOMENTE para Agente e Escrivão — o
       título e o item 20.2.4 ("conhecimentos específicos para os cargos de
       Agente de Polícia e Escrivão de Polícia") não deixam margem. Delegado,
       Perito Criminal e Papiloscopista constavam aqui por herança de editais
       anteriores da PC/AL e foram removidos: ofereciam filtro para cargo que
       não existe neste concurso. */
    cargos: ["Escrivão", "Agente"],
    dataProva: "2026-12-06",
    /* Item 7.2: as objetivas e a discursiva têm, juntas, 4 h 30 min. O tempo
       que sobra para os 120 itens depende de quanto a discursiva consumir —
       por isso a análise de ritmo trabalha com uma reserva declarada, e não
       com os 270 minutos cheios. */
    duracaoMin: 270,
    /* Corte oficial, item 8.11.4/8.11.5: N1 = (50 − np1) × 0,2, N2 =
       (70 − np2) × 0,3 e N3 = (120 − nT) × 0,3, desprezada a parte não
       inteira. Sem itens anulados dá 10, 21 e 36 pontos. Como cada acerto
       vale +1 e cada erro −1, quem responde tudo precisa de 2A − N ≥ corte,
       ou seja 30/50, 46/70 e 78/120 acertos. É o piso de eliminação, não a
       nota de aprovação — que depende do limite de classificados. */
    corte: {
      p1: { itens: 50, pontos: 10, acertos: 30 },
      p2: { itens: 70, pontos: 21, acertos: 46 },
      total: { itens: 120, pontos: 36, acertos: 78 },
    },
    /* Faixa de prioridade de cada disciplina, conforme o Relatório
       Consolidado CEBRASPE — PC/AL 2026 (seção 7). É a leitura editorial
       do estudo sobre o peso de cada bloco na prova-alvo, combinando
       histórico específico da PC/AL, recorrência em outras policiais da
       banca e aderência ao edital de 2026. */
    prioridade: {
      /* REVISADO EM AGOSTO/2026 contra o edital e o histórico medido.
         A faixa é o que reparte os itens — ver itensPorDisciplina. */
      "Direito Penal": "S++",
      "Processo Penal": "S++",
      "Direito Administrativo": "S++",
      "Legislação Institucional (AL)": "S++",
      /* Era S++. O edital de 2026 reduziu Constitucional a UM tópico —
         "CF/88", só com Direitos e Garantias Fundamentais e Segurança
         Pública. O histórico puxaria para cima (12 itens em 2021, 11,1
         em cinco cadernos), mas escopo escrito vence inferência. */
      "Direito Constitucional": "S+",
      /* Era S+. Português é o sinal mais consistente da medição: 20
         itens em 2021 e 19,3 em quatro dos cinco cadernos. */
      "Língua Portuguesa": "S++",
      /* Era S. O edital trocou informática básica por 23 tópicos —
         Linux, nuvem, SQL, LGPD, IA, linguagens de programação, MITRE,
         NIST, OAuth2. Sobe apesar de 2021 ter tido só 8 itens. */
      "TI e Segurança Cibernética": "S+",
      /* Era S+. Sem histórico separado: na medição, legislação especial
         aparece dentro de Direito Penal. */
      "Legislação Especial": "S",
      /* Era A+/S. Medido 12 em 2021 e 8,3 em cinco cadernos. */
      "Direitos Humanos": "S",
      /* Era A+. Mede 14,9 onde aparece, mas em cadernos de perfil
         contábil (PC-DF Agente, PC-SE), não replicáveis na PC-AL. Sobe
         com cautela. */
      "Contabilidade e Análise Financeira": "S",
      "Estatística": "A+",
      /* Era A+. Sem histórico, seis tópicos, e parte do conteúdo se
         sobrepõe a TI — contava duas vezes. */
      "Crimes Cibernéticos e Segurança Digital": "A/B",
      /* Era A. Conteúdo ESTADUAL (Lei 6.754/2006): só a PC-AL vale como
         evidência, e ela deu 10 itens em 2021. */
      "Ética no Serviço Público": "A+",
      "Raciocínio Lógico-Matemático": "A",
      "Atualidades": "A/B",
    },
    /* Peso relativo de cada faixa. A escala é declarada aqui em vez de
       ficar implícita nos números de baixo: quem discordar da calibragem
       muda um valor e recalcula, em vez de reescrever quinze pesos à mão. */
    pesoPorPrioridade: { "S++": 4.0, "S+": 3.0, "S": 2.5, "A+/S": 2.25, "A+": 2.0, "A": 1.5, "A/B": 1.0 },

    /* DE ONDE VEIO O PESO DE CADA DISCIPLINA.

       Sem este campo, o Radar exibia 3,6 com a mesma cara de 14,3, e o
       aluno não tinha como saber que um número foi contado item a item
       num caderno e o outro foi inferido do tamanho do conteúdo. Três
       dos quinze pesos são estimativa, e agora dizem isso na tela.

         medido    contagem manual da PC-AL 2021, item a item, 120 de 120
         edital    o escopo do edital 2026 decidiu, CONTRA o histórico
         analogia  medido em cadernos de outras PCs, nunca na PC-AL
         estimado  sem medição em lugar nenhum; peso vem do volume de
                   conteúdo listado no edital, que é sinal fraco

       A distinção entre `medido` e `edital` importa: nas duas linhas
       marcadas `edital` a evidência histórica aponta para o OUTRO lado, e
       a decisão foi de que escopo escrito vence inferência. São as
       primeiras a rever se a prova de 2026 contrariar.

       RLM e Estatística estiveram marcadas `estimado` por engano — as
       duas foram contadas em três cadernos cada (18 e 20 itens) em
       js/data-incidencia-pc-manual.js, que é exatamente a situação de
       Contabilidade. O selo dizia "sem medição" ao aluno sobre número
       que tinha medição. O bloco de conferência em scripts/validar.js
       agora confronta cada linha daqui contra aquele arquivo, para o
       engano não voltar em silêncio. */
    procedenciaPeso: {
      "Língua Portuguesa": "medido",
      "TI e Segurança Cibernética": "edital",
      "Direitos Humanos": "medido",
      "Ética no Serviço Público": "medido",
      "Raciocínio Lógico-Matemático": "analogia",
      "Atualidades": "estimado",
      "Processo Penal": "medido",
      "Direito Penal": "medido",
      "Direito Administrativo": "medido",
      "Legislação Institucional (AL)": "medido",
      "Direito Constitucional": "edital",
      "Legislação Especial": "estimado",
      "Contabilidade e Análise Financeira": "analogia",
      "Estatística": "analogia",
      "Crimes Cibernéticos e Segurança Digital": "estimado",
    },

    /* Peso de cada disciplina na composição de simulados, na projeção de
       corte e na ordem do plano de estudos.

       COMO ESTES NÚMEROS SAÍRAM. Repartição do total de cada bloco (50 e
       70, que vêm da estrutura de corte do edital) proporcionalmente ao
       peso da faixa de prioridade acima.

       POR QUE MUDARAM. O bloco P2 estava UNIFORME em 7,8 para as nove
       disciplinas — um preenchimento neutro que dava a Contabilidade o
       mesmo peso de Direito Penal na hora de montar o simulado e de
       ordenar o plano. Não era estimativa, era ausência de estimativa.

       CONFERÊNCIA CONTRA A HISTÓRIA. A estrutura verificável da PC/AL
       2021 (registrada em `estruturaHistorica2021`) reparte 50 itens
       entre os básicos e 70 entre os específicos — os mesmos totais de
       2026. Lá, as cinco áreas específicas tinham 15/15/14/12/14, média
       14. O edital de 2026 acrescenta QUATRO áreas ao bloco específico,
       o que necessariamente comprime as cinco históricas; a faixa S++
       produz 9,6 para cada uma, que é onde a conta da compressão cai.
       Duas derivações independentes chegando ao mesmo lugar.

       O QUE ESTES NÚMEROS NÃO SÃO. Não são previsão de quantos itens de
       cada disciplina a prova terá — o edital de 2026 define objetos de
       avaliação, não quota por disciplina, e o próprio relatório adverte
       contra converter a distribuição de 2021 em previsão. São peso de
       ESTUDO: quanto cada disciplina deve ocupar do treino. */
    /* PESOS DERIVADOS DO HISTÓRICO MEDIDO — revisão de agosto/2026.

       Antes, todas as quinze disciplinas recebiam uma fatia arbitrada
       pelas faixas de prioridade do Relatório Consolidado. Era juízo
       editorial apresentado como número, e o validador o consumia como
       se fosse alvo estatístico.

       Agora as nove disciplinas que EXISTIRAM na PC-AL 2021 têm peso
       derivado da contagem manual daquele caderno, conferida item a
       item (120 de 120, ver FREQUENCIA_TEMAS e
       js/data-incidencia-pc-manual.js). As outras seis não têm
       histórico algum — são disciplinas que o edital de 2026 criou — e
       por isso MANTIVERAM o valor editorial anterior, em vez de receber
       um número inventado com cara de medição.

       O reescalonamento existe porque o edital não cresceu: a prova
       continua com 50 + 70 itens, e passou de nove para quinze
       disciplinas. As antigas cedem espaço proporcionalmente (fator
       0,786 no P1 e 0,691 no P2). Não é opinião sobre importância, é
       aritmética do edital.

       QUANDO O EDITAL CONTRARIA O HISTÓRICO, O EDITAL GANHA. Escopo é
       fato escrito; histórico é inferência sobre o futuro. Duas linhas
       são decididas assim, contra o que 2021 sugeriria:

         TI E SEGURANÇA CIBERNÉTICA sobe. O histórico manda 6,3 (eram 8
         itens em 2021), mas o edital de 2026 trocou informática básica
         por 23 tópicos — Linux, nuvem, SQL, LGPD, IA, linguagens de
         programação, MITRE, NIST, OAuth2. Fica 11.

         DIREITO CONSTITUCIONAL desce. O histórico (12 em 2021) e a
         medição em cinco cadernos (11,1) puxariam para cima, mas o
         edital reduziu a disciplina a UM tópico: "Constituição Federal
         de 1988", com apenas Direitos e Garantias Fundamentais e
         Segurança Pública. Fica 8.

       O reescalonamento geral existe porque o edital não cresceu: a
       prova continua com 50 + 70 itens e passou de nove disciplinas
       para quinze. As antigas cedem espaço — aritmética, não juízo.

       AS QUATRO LINHAS FRACAS, declaradas: Atualidades, Raciocínio
       Lógico, Legislação Especial e Crimes Cibernéticos não têm
       histórico na PC-AL. O que as sustenta é volume de conteúdo do
       edital, que é sinal fraco — muito conteúdo listado não implica
       muitos itens. Estatística é o caso extremo: das maiores seções do
       edital, sem nenhuma tradição de cobrança na PC-AL.

       O sinal que sustenta cada linha está em REVISAO-PESOS-2026.md.

       ONDE MEXER. Estes números são DERIVADOS de `prioridade` — quem
       reparte é a faixa, e o validador refaz a conta e compara. Para
       mudar um peso, mude a faixa da disciplina, não o número aqui. */
    itensPorDisciplina: {
      /* P1 — conhecimentos básicos: 50 itens */
      "Língua Portuguesa": 14.3,           /* S++ · medido 20 em 2021; 19,3 em 4 de 5 cadernos */
      "TI e Segurança Cibernética": 10.7,  /* S+  · EDITAL: 23 tópicos, escopo expandido */
      "Direitos Humanos": 8.9,             /* S   · medido 12 em 2021; 8,3 em 5 de 5 */
      "Ética no Serviço Público": 7.1,     /* A+  · medido 10 em 2021 (conteúdo estadual) */
      "Raciocínio Lógico-Matemático": 5.4, /* A   · sem histórico — estimado pelo edital */
      "Atualidades": 3.6,                  /* A/B · sem histórico — 1 tópico no edital */
      /* P2 — conhecimentos específicos: 70 itens */
      "Processo Penal": 10.4,              /* S++ · medido 15 em 2021; 12,0 em 5 de 5 */
      "Direito Penal": 10.4,               /* S++ · medido 15 em 2021; 9,8 em 5 de 5 */
      "Direito Administrativo": 10.4,      /* S++ · medido 14 em 2021; 12,6 em 4 de 5 */
      "Legislação Institucional (AL)": 10.4, /* S++ · medido 14 em 2021 (conteúdo estadual) */
      "Direito Constitucional": 7.8,       /* S+  · EDITAL: 1 tópico, escopo reduzido */
      "Legislação Especial": 6.5,          /* S   · sem histórico separado */
      "Contabilidade e Análise Financeira": 6.5, /* S · 14,9 onde aparece, outro perfil de prova */
      "Estatística": 5.2,                  /* A+  · sem histórico na PC-AL */
      "Crimes Cibernéticos e Segurança Digital": 2.6, /* A/B · sem histórico, sobrepõe TI */
    },
    /* Estrutura da PC/AL 2021, item a item — a âncora histórica do
       relatório. Fica registrada como HISTÓRIA, não como previsão: serve
       para conferir a calibragem acima e para mostrar ao candidato o que
       mudou de um edital para o outro. */
    estruturaHistorica2021: {
      basicos: { "Língua Portuguesa": 20, "Ética no Serviço Público": 10, "Direitos Humanos": 12, "Informática": 8 },
      especificos: { "Direito Administrativo": 14, "Direito Constitucional": 12, "Direito Penal": 15,
                     "Processo Penal e legislação correlata": 15, "Legislação Institucional (AL)": 14 },
    },
    /* A que bloco de corte cada disciplina pertence. Isso existia só como
       comentário acima, e comentário não dá para projetar P1 e P2
       separadamente — a projeção precisava saber quanto de cada bloco o
       aluno domina, não uma média geral.

       A repetição dos nomes é conferida pelo validador (soma dos itens de
       cada bloco tem de bater com `corte`, e toda disciplina precisa estar
       em exatamente um), então não há como as duas listas divergirem em
       silêncio. */
    blocos: {
      p1: ["Língua Portuguesa", "TI e Segurança Cibernética", "Raciocínio Lógico-Matemático",
           "Direitos Humanos", "Atualidades", "Ética no Serviço Público"],
      p2: ["Direito Penal", "Processo Penal", "Direito Constitucional", "Direito Administrativo",
           "Legislação Institucional (AL)", "Legislação Especial",
           "Contabilidade e Análise Financeira", "Estatística",
           "Crimes Cibernéticos e Segurança Digital"],
    },
  },

  SESAUAL_FISIO: {
    id: "SESAUAL_FISIO",
    nome: "Fisioterapia — SESAU/AL",
    curto: "SESAU-AL",
    fonte: "Edital nº 1 - SESAU/AL, de 18 de junho de 2026, com conteúdo de Fisioterapia republicado pelo Edital nº 2, de 16 de julho de 2026 (Cebraspe)",
    cargos: ["Especialista em Saúde — Fisioterapia"],
    dataProva: "2026-11-01",
    duracaoMin: 270,
    /* Mesma sistemática de correção da PC/AL — prova de 120 itens, 50 + 70,
       no método Cebraspe com erro anulando acerto. */
    corte: {
      p1: { itens: 50, pontos: 10, acertos: 30 },
      p2: { itens: 70, pontos: 21, acertos: 46 },
      total: { itens: 120, pontos: 36, acertos: 78 },
    },
    /* 120 itens: 50 na P1 e 70 na P2. Prova em 1º/11/2026.

       Duas particularidades deste edital que mudam o que estudar:

       1. NÃO há Raciocínio Lógico-Matemático nem Informática nos básicos —
          disciplinas que existem no banco por causa de PC-AL e que aqui não
          valem item nenhum. Por isso ficam de fora desta tabela.

       2. Atualidades cai SOMENTE na prova discursiva ("ATUALIDADES (SOMENTE
          PARA A PROVA DISCURSIVA)", item 16.2.3). Como esta tabela pesa a
          prova objetiva, Atualidades não entra — as questões C/E do banco
          servem como repertório para a redação, não como treino de item.

       3. EDITAL RETIFICADO (Edital nº 2, 16/07/2026). Este comentário chegou
          a listar, para o CARGO 5, a fisioterapia GERAL do Edital nº 1 (dez
          tópicos: provas de função muscular, órteses e próteses, neuro,
          ortopedia, cardio, pneumo, geriatria...). Essa lista foi SUBSTITUÍDA:
          impugnações pediram conteúdo compatível com as atribuições do cargo,
          a banca deferiu e o Edital nº 2 republicou o específico em 5 itens:

            1 anatomia, fisiologia, fisiopatologia, cinesiologia e biomecânica
              aplicadas à fisioterapia em saúde da mulher, incluindo
              uroginecologia, coloproctologia, obstetrícia, mastologia e
              oncologia;
            2 métodos e técnicas de avaliação: avaliação funcional global,
              análise da postura e da marcha, avaliação das funções muscular e
              pulmonar, tegumentar, da dor, uroginecológica, anorretal, mamária
              e do assoalho pélvico;
            3 recursos terapêuticos: cinesioterapia, exercícios terapêuticos,
              terapia manual, biofeedback, hidroterapia, massoterapia,
              mecanoterapia, recursos miofasciais, crioterapia, bandagem
              funcional, drenagem linfática manual, pressoterapia,
              eletroterapia, fototerapia, termoterapia e tecnologias aplicadas
              à reabilitação;
            4 atuação na prevenção, promoção, proteção, educação em saúde,
              intervenção, recuperação, habilitação e reabilitação nas
              alterações do ciclo menstrual, gestação, parto, puerpério,
              climatério, disfunções uroginecológicas, anorretais e mamárias,
              decorrentes do tratamento oncológico e no pré e pós-operatório
              de cirurgias ginecológicas, mamárias e oncológicas;
            5 ética e legislação profissional.

          Fonte: Aula 00 do curso pós-edital do Estratégia (texto da
          retificação) e notícias da retificação; conferir no edital
          consolidado do Cebraspe. Questões do banco sobre órteses e próteses,
          neurofuncional, ortopedia, clínica cardiorrespiratória e geriatria
          continuam no banco, marcadas `foraEdital` (lote 145). A disciplina
          segue "Fisioterapia": avaliação, marcha e recursos são gerais, não
          só de saúde da mulher. */
    itensPorDisciplina: {
      /* P1 — conhecimentos básicos: 50 itens, 4 disciplinas na objetiva */
      "Língua Portuguesa": 12.5,
      "Ética no Serviço Público": 12.5,
      "Legislação Estadual (AL)": 12.5,
      "Legislação Aplicada ao SUS": 12.5,
      /* P2 — conhecimentos específicos: 70 itens num bloco único */
      "Fisioterapia": 70,
    },
    /* Ver o comentário homônimo em PCAL: a projeção de corte precisa saber
       a que bloco cada disciplina pertence, e isso era só comentário. */
    blocos: {
      p1: ["Língua Portuguesa", "Ética no Serviço Público",
           "Legislação Estadual (AL)", "Legislação Aplicada ao SUS"],
      p2: ["Fisioterapia"],
    },
  },

  PMBA: {
    id: "PMBA",
    nome: "Soldado — PM-BA",
    curto: "PM-BA",
    fonte: "Edital SAEB/02/2022 (Soldado PM-BA e CBM-BA, Fundação Carlos Chagas), prova de 22/01/2023. O edital do próximo concurso ainda não saiu: esta trilha usa a estrutura do último e deve ser revista quando ele for publicado.",
    cargos: ["Soldado PM-BA"],
    /* Sem data: o edital novo não saiu. O aluno pode marcar uma no Plano. */
    dataProva: null,
    duracaoMin: 270,
    /* Banca FCC/IBFC: múltipla escolha de 5 alternativas, sem desconto por
       erro. `formato` faz o Banco, o Simulado e o Modo Prova abrirem em A–E,
       e `concursos` isola a trilha (ver questaoNaTrilha em js/engine.js):
       ela só vê as questões `concurso: "PMBA"`, e essas não aparecem na
       PC-AL nem na SESAU. */
    formato: "ME",
    concursos: ["PMBA"],
    /* Edital 2022, item 9.3: cada questão vale 1,25 ponto e não há desconto
       por erro. Sem isso, as telas repetiriam a regra da CEBRASPE (o erro
       anula um acerto) e ensinariam a deixar em branco. */
    descontoPorErro: false,
    /* Edital 2022, itens 9.3 e 9.4: 50 questões de Conhecimentos Gerais e
       30 de Específicos, 1,25 ponto cada, habilitado quem somar 60 pontos
       (48 acertos). Não há mínimo por bloco. `corte` existe para o caderno
       do Modo Prova e para o validador; a projeção de aprovação fica
       desligada nesta trilha (o modelo do app é o da CEBRASPE, com erro
       anulando acerto). */
    corte: {
      p1: { itens: 50 },
      p2: { itens: 30 },
      total: { itens: 80, pontos: 60, acertos: 48 },
    },
    /* ESTIMATIVA. O edital diz só 50 + 30 e lista as disciplinas de cada
       bloco, sem quantidade por disciplina. A divisão abaixo vem da ordem
       das questões no gabarito extraoficial da prova de 22/01/2023
       (Estratégia), lida por assunto — não é contagem oficial. História e
       Geografia vieram juntas (16 questões) e foram divididas meio a meio.
       Conferir no caderno aplicado ou no edital novo. */
    itensPorDisciplina: {
      /* Conhecimentos Gerais — 50 */
      "Língua Portuguesa": 10,
      "Matemática": 8,
      "História do Brasil": 8,
      "Geografia do Brasil": 8,
      "Atualidades": 8,
      "Informática": 8,
      /* Conhecimentos Específicos — 30 */
      "Direito Constitucional": 6,
      "Direito Administrativo": 6,
      "Igualdade Racial e de Gênero": 6,
      "Direito Penal Militar": 5,
      "Direito Penal": 4,
      "Direitos Humanos": 3,
    },
    blocos: {
      p1: ["Língua Portuguesa", "Matemática", "História do Brasil",
           "Geografia do Brasil", "Atualidades", "Informática"],
      p2: ["Direito Constitucional", "Direito Administrativo",
           "Igualdade Racial e de Gênero", "Direito Penal Militar",
           "Direito Penal", "Direitos Humanos"],
    },
  },
  PCPE: {
    id: "PCPE",
    nome: "Agente e Escrivão — PC-PE",
    curto: "PC-PE",
    banca: "CEBRASPE",
    fonte: "Edital nº 1 – PCPE, de 2/10/2026 (Cebraspe), consolidado até o Edital 3 (9/11/2026): itens 7.2, 7.5, 8.1, 8.2, 8.11.2–8.11.4, 8.11.7, 9.1, 9.8.5, 9.8.5.1 e 17.1. Quantidade por disciplina: ESTIMATIVA pela prova PC-PE 2023 (material/PC-PE-2023-prova/MEDICAO.md).",
    /* Data do texto do edital usado aqui. Se sair retificação que mude
       pesos ou notas mínimas, troque este valor: o plano do aluno guarda a
       versão com que foi montado e pode avisar que o edital mudou. */
    versaoEdital: "2026-11-09",
    cargos: ["Agente", "Escrivão"],
    dataProva: "2027-03-07",
    inscricoesAte: "2026-12-16",
    /* Anexo I (cronograma previsto). Alimentam o alerta F (js/alertas-engine.js),
       que avisa de 3 dias antes até o dia. Se sair novo cronograma, atualize. */
    prazos: [
      { id: "inscricao", rotulo: "Fim das inscrições", data: "2026-12-16", hora: "18h", fonte: "edital, Anexo I" },
      { id: "pagamento", rotulo: "Último dia para pagar a taxa", data: "2026-12-18", fonte: "edital, Anexo I" },
      { id: "foto", rotulo: "Prazo para conferir e reenviar a foto da inscrição", data: "2026-12-18", hora: "18h", fonte: "edital, Anexo I (17 e 18/12)" },
      { id: "locais", rotulo: "Edital com a consulta aos locais de prova", data: "2027-02-22", fonte: "edital, Anexo I" },
    ],
    /* Itens 2.1 e 2.3 (Agente e Escrivão, LC estadual 551/2024) e 4.1.
       Únicos números que as frases de "vida e estabilidade" podem citar:
       sempre com o item, nunca como promessa (decisão de 05/12/2026). */
    remuneracao: { valor: "R$ 5.667,92", fonte: "edital, itens 2.1 e 2.3" },
    vagas: { "Agente": { total: 1200, ac: 780 }, "Escrivão": { total: 70, ac: 45 }, fonte: "edital, item 4.1" },
    /* Último candidato de ampla concorrência com redação corrigida em 2023
       (material/PC-PE-2023-prova/MEDICAO.md). Conferido em 05/12/2026: a
       recontagem com registros quebrados reparados leu 1.437 Agente e 1.017
       Escrivão, mínimos 42 e 37; os editais posteriores (6 a 67) só incluem
       candidatos sub judice, um a um. Referência, não previsão:
       em 2026 há 1.200 vagas de Agente, contra 250 em 2023. */
    corteRedacao2023: { "Agente": 42, "Escrivão": 37, fonte: "Edital nº 5 da PC-PE 2023, de 1º/4/2024" },
    /* SIMULADO DIAGNÓSTICO: o caderno real do Agente 2023, na ordem da
       prova, sem as 7 anuladas (js/data-pcpe2023-caderno-agente.js). Na
       prova, anulada valeu ponto para todos; somar `anuladas` aos acertos
       põe a nota do aluno na mesma escala das notas de 2023 (MEDICAO.md,
       Agente, ampla concorrência, n = 1.348). Comparação com UMA prova e
       com o corte de outro ano: referência de estudo, nunca previsão. O
       caderno do Escrivão 2023 fica para fevereiro (plano, Fase 2). */
    cadernoDiagnostico: {
      id: "PCPE2023-AGENTE",
      titulo: "Caderno PC-PE 2023 — Agente",
      cargoDaProva: "Agente",
      itensProva: 60,
      p1Ate: 20,                       /* questões 1 a 20 = P1, 21 a 60 = P2 */
      anuladas: { p1: 2, p2: 5 },      /* 4, 14 | 25, 35, 40, 47, 54 */
      duracaoMin: 180,                 /* 240 do turno − 60 reservados à discursiva, como na prova oficial */
      /* Questões do banco que SÃO deste caderno (mesmo enunciado, texto 1A1-I
         ou conversão C/E de uma alternativa dele), vindas de outros lotes.
         Ficam reservadas junto com o caderno, senão o diagnóstico vazava
         pelo Banco (crítico, 07/12/2026; achadas por n-gramas de 8 palavras
         + origem PC-PE 2024). TI-243 é da questão 35, anulada: fica no banco. */
      reservaTambem: ["DA-083", "DA-084", "DA-085", "DC-122", "ES-138", "CT-084", "CT-085",
        "PT-475", "PT-791", "PT-918", "PT-919", "PT-1056", "PT-1148", "PT-1155", "PT-1156",
        "PT-1157", "PT-1158", "PT-1159", "PT-1160", "PT-1161", "PT-1167",
        "PCPE-3574"], /* questão 23; auditoria de 25/12/2026 */
      referencia: {
        corteRedacao: 42, mediana: 44, p90: 47, medianaP1: 17, medianaP2: 28,
        fonte: "PC-PE 2023, Agente, ampla concorrência com discursiva corrigida (Edital nº 5, de 1º/4/2024; material/PC-PE-2023-prova/MEDICAO.md)",
      },
    },
    /* Questões da prova do Escrivão 2023 que entraram no banco por outros
       lotes (25 A–E e 13 conversões). Ficam fora do Banco, da revisão e
       dos simulados até o caderno do Escrivão, previsto para fevereiro de
       2027 (auditoria de 25/12/2026). Lista separada de reservaTambem,
       que alimenta o aviso "já vistas" do caderno do Agente. */
    reservaOutrasProvas: ["PCPE-44760", "PCPE-31423", "PCPE-5079", "PCPE-30958", "PCPE-31607", "PCPE-1959",
      "PCPE-30788", "PCPE-5468", "PCPE-30565", "PCPE-3571", "PCPE-3570", "PCPE-3568",
      "PCPE-3567", "PCPE-3566", "PCPE-3565", "PCPE-67059", "PCPE-2824", "PCPE-10289",
      "PCPE-2822", "PCPE-10300", "PCPE-10301", "PCPE-10280", "PCPE-37134", "PCPE-37375",
      "PCPE-30655", "DP-227", "PT-743", "PT-758", "PT-899", "PT-907",
      "PT-908", "PT-909", "PT-1166", "PT-1169", "PT-1170", "PT-1182",
      "PT-1183", "PT-1184"],
    /* CONTEÚDO PROGRAMÁTICO (decisão do usuário, 25/12/2026): a trilha só
       tem questão com item no edital (22.2.3 Agente, 22.2.5 Escrivão; o
       texto das disciplinas em comum é o mesmo nos dois). O que está aqui
       sai da trilha inteira — Banco, fila, simulados, campanha, plano e
       questão do dia — por questaoNaTrilha() em js/engine.js; só aparece em
       "Ver banco completo". O histórico do aluno não é apagado.
       - assuntosForaDoEdital: o assunto inteiro não consta;
       - questoesForaDoEdital: assunto misto, decidido questão a questão;
       - questoesNoEdital: exceção, cai apesar do assunto.
       Ao criar lote novo, confira o tema contra o edital antes de incluir.
       Se sair retificação, reveja as três listas. */
    assuntosForaDoEdital: {
      "Direito Constitucional": [
        "Direito processual civil", "Interpretação constitucional", "Ordem econômica"],
      "Direito Administrativo": [
        "Finanças públicas"],
      "Direito Penal": [
        "Ação penal", "Aplicação da pena", "Concurso de crimes", "Concurso de pessoas",
        "Crimes contra a fé pública", "Teoria da pena"],
      "Processo Penal": [
        "Ação penal", "ANPP", "Competência", "Nulidades"],
      "Língua Portuguesa": [
        "Fonética e fonologia"],
      "TI e Segurança Cibernética": [
        "Aritmética computacional", "Arquitetura de sistemas", "Banco de dados",
        "Ciência de dados e aprendizado de máquina", "Criminologia digital",
        "Frameworks de segurança", "Gestão de riscos e conformidade",
        "Gestão de riscos em segurança da informação",
        "Governo digital e serviços públicos digitais", "Inteligência artificial", "LGPD",
        "Linguagem de programação Apex", "Linguagem de programação C#",
        "Linguagem de programação Java", "Linguagem de programação Python", "Linguagem SQL",
        "Programação", "Segurança de aplicações web", "Sistema operacional",
        "Soluções de segurança da informação"],
      "Contabilidade e Análise Financeira": [
        "Análise de demonstrações contábeis", "Análise de fraudes financeiras",
        "Análise financeira", "Análise financeira investigativa", "Conciliações contábeis",
        "Contabilidade e crimes tributários", "Despesa pública", "Gestão de riscos financeiros",
        "Índices financeiros", "Lavagem de dinheiro", "Lei 4.320/1964", "Orçamento empresarial",
        "Receita pública", "Tipologias de lavagem"],
      "Estatística": [
        "Análise de dados", "Correlação", "Correlação e regressão", "Distribuição binomial",
        "Distribuição binomial negativa", "Distribuição de Bernoulli", "Distribuição de Poisson",
        "Distribuição exponencial", "Distribuição geométrica", "Distribuição hipergeométrica",
        "Distribuição multinomial", "Distribuição normal", "Distribuição uniforme",
        "Distribuições de probabilidade", "Estimação", "Estimação intervalar", "Inferência",
        "Inteligência Artificial", "Machine Learning", "Mineração de dados", "Teste de hipóteses",
        "Teste qui-quadrado", "Testes de hipóteses", "Variáveis aleatórias contínuas"],
    },
    questoesForaDoEdital: [
      "CT-056", "CT-057", "CT-074", "ES-111", "ES-127", "ES-285", "ES-460", "ES-461", "ES-462",
      "ES-463", "ES-465", "ES-466", "ES-467", "ES-469", "ES-472", "ES-473", "ES-623", "ES-635",
      "ES-727", "ES-729", "ES-730", "ES-733", "ES-734", "ES-736", "ES-739", "ES-740", "ES-743",
      "ES-744", "ES-745", "ES-746", "ES-747", "ES-748", "PCPE-58441", "PCPE-58984", "PCPE-61586",
      "PCPE-63801", "PCPE-70771", "PCPE-70773", "PCPE-70774", "PCPE-70785", "PP-034", "TI-002",
      "TI-007", "TI-011", "TI-018", "TI-021", "TI-024", "TI-025", "TI-032", "TI-098", "TI-099",
      "TI-107", "TI-108", "TI-109", "TI-110", "TI-111", "TI-112", "TI-113", "TI-114", "TI-115",
      "TI-116", "TI-117", "TI-118", "TI-119", "TI-120", "TI-121", "TI-122", "TI-123", "TI-124",
      "TI-125", "TI-126", "TI-127", "TI-128", "TI-129", "TI-130", "TI-131", "TI-132", "TI-133",
      "TI-134", "TI-135", "TI-136", "TI-137", "TI-138", "TI-139", "TI-140", "TI-141", "TI-142",
      "TI-257", "TI-259", "TI-280", "TI-282", "TI-284", "TI-285", "TI-426", "TI-427", "TI-428",
      "TI-429", "TI-447", "TI-448", "TI-449", "TI-451", "TI-452", "TI-454", "TI-456", "TI-457",
      "TI-458", "TI-459", "TI-460", "TI-461", "TI-462", "TI-501", "TI-506", "TI-507", "TI-508",
      "TI-509", "TI-510", "TI-511", "TI-512", "TI-513", "TI-514", "TI-515", "TI-516", "TI-517",
      "TI-525", "TI-527", "TI-567", "TI-568"],
    questoesNoEdital: ["DP-050", "TI-413", "TI-418", "TI-490", "CT-361"],
    /* Itens 7.2 (Agente, tarde) e 7.5 (Escrivão, manhã): objetiva e
       discursiva em 4 horas, num turno só. */
    duracaoMin: 240,
    fonteFormato: "edital, itens 7.1.1 e 7.2", /* citado no alerta E (Agente; Escrivão abaixo) */
    /* FORMATO DA PROVA x FORMATO DO TREINO.

       A prova é de múltipla escolha A–E, uma correta, sem desconto
       (8.2 e 8.11.2: erro e branco valem 0). Mas o banco do app tem pouca
       múltipla escolha da CEBRASPE, então `formato` fica de fora de
       propósito: o Banco continua abrindo no C/E, onde está o volume de
       treino. Simulado e Modo Prova (livre e oficial) abrem em A–E, pelo
       `formatoProva` (decisão do usuário, 05/12/2026). A fila do dia traz
       A–E primeiro e completa com C/E (decisão de 25/12/2026,
       montarFilaDoDia em js/engine.js). Quem também lê `formatoProva` é a lógica do alvo
       (js/alvo-engine.js): meta por disciplina, branco contando como erro
       e projeção de nota no modelo de 5 alternativas. A projeção C/E de
       projecaoCorte() fica desligada para esta trilha.

       `descontoPorErro: false` faz as telas de resposta dizerem que chutar
       nunca é pior que deixar em branco. */
    formatoProva: "ME",
    alternativas: 5,
    descontoPorErro: false,
    /* 8.1 e 8.11.4: 60 pontos, 1 por questão, eliminado com menos de 30.
       Não há mínimo por bloco. 8.11.7: além do piso, só seguem os mais bem
       classificados (`aprovadosObjetiva`, somadas todas as listas); fora
       disso a discursiva não é corrigida e o candidato é eliminado (9.8.2).
       Em 2023 o último Agente de ampla concorrência com discursiva corrigida
       tinha 42 acertos (MEDICAO.md). */
    corte: {
      p1: { itens: 20 },
      p2: { itens: 40 },
      total: { itens: 60, pontos: 30, acertos: 30 },
    },
    /* 9.1, 9.8.5 e 9.8.5.1: redação de até 30 linhas sobre segurança
       pública, 30 pontos, aprovação com NPD ≥ 15 (abaixo disso, eliminado).
       NPD = NC − 6 × NE ÷ TL: cada erro gramatical pesa mais em texto curto,
       e linha além da 30ª não conta. 17.1: soma com a objetiva na nota final
       (60 + 30). O app não corrige texto: a discursiva entra no plano como
       tarefa. */
    aprovadosObjetiva: 7200,   /* Agente: 4.680 AC + 360 PCD + 1.800 PP + 216 PI + 144 PQ */
    discursiva: { pontos: 30, minimo: 15, linhas: 30 },
    /* ESTIMATIVA. Mediana dos candidatos a Agente de ampla concorrência com
       discursiva corrigida na lista do Edital nº 5, de 1º/4/2024: 44 acertos (1.348
       registros lidos; conta em material/PC-PE-2023-prova/MEDICAO.md).
       Em 2026 há 1.200 vagas de Agente, contra 250 em 2023, então o corte
       real deve ser outro. É um alvo de estudo, não uma previsão de corte:
       o aluno pode trocar, e o piso legal de 30 aparece sempre ao lado. */
    metaCompetitiva: { acertos: 44, rotulo: "ESTIMATIVA",
      fonte: "Mediana dos candidatos a Agente de ampla concorrência com discursiva corrigida, PC-PE 2023 (Edital nº 5, de 1º/4/2024)." },
    /* Lacunas que o banco não cobre e o plano precisa dizer. */
    lacunas: [
      "Redação oficial (Manual de Redação da Presidência, 3ª ed.): em 2023, 4 das 12 questões de Português no Agente e 1 das 12 no Escrivão. O app tem 56 questões para treino, todas inéditas, além das 4 do caderno de 2023: leia também o Manual, sobretudo a finalidade de cada expediente, as partes do padrão ofício e o e-mail.",
      "Legislação Estadual de PE: o app tem questões das 5 normas, mas leia também a lei seca (item 22.2.3.1) — Constituição de PE (arts. 101 a 105-B), Lei 6.425/1972, Lei 6.123/1968, LC 137/2008 e LC 317/2015. Em 2023 caiu uma questão por norma, nenhuma da LC 317.",
      "Estatística: 7 das 60 questões em 2023. O app tem 108 questões A–E para treino, a maior parte inédita ou de outras provas da CEBRASPE; o resto do treino, cerca de 380 questões, é Certo/Errado.",
    ],
    /* Nomes do banco → nome no edital, só para exibição. O conteúdo de
       Informática da PC-PE é mais básico que o de "TI e Segurança
       Cibernética" da PC-AL, mas é o único C/E da CEBRASPE que o banco tem. */
    rotulos: {
      "TI e Segurança Cibernética": "Informática",
      "Raciocínio Lógico-Matemático": "Raciocínio Lógico",
      "Contabilidade e Análise Financeira": "Contabilidade",
    },
    /* ESTIMATIVA: contagem medida na prova PC-PE 2023 (uma prova só). O
       edital de 2026 fixa só P1 = 20 e P2 = 40 (7.1). Conteúdo de 2026 ≈
       2023, com o Estatuto da Juventude acrescentado em Penal (Edital 2) e
       Informática reorganizada sob Microsoft 365. `itensPorDisciplina` é o
       do Agente; cargosDetalhe troca a tabela quando o cargo do aluno é
       Escrivão (ver editalDoCargo em js/engine.js). As disciplinas sem
       questão no banco (como Legislação Estadual de PE) aparecem
       no plano como "estudar por material", nunca são escondidas.
       Legislação de PE: 5 normas no 22.2.3.1; em 2023, 4 questões e
       nenhuma da LC 317/2015. */
    itensPorDisciplina: {
      /* P1 — Noções de Direito: 20 */
      "Legislação Estadual (PE)": 4,
      "Direito Constitucional": 3,
      "Direito Administrativo": 3,
      "Direito Penal": 5,
      "Processo Penal": 5,
      /* P2 — Conhecimentos Específicos: 40 */
      "Língua Portuguesa": 12,
      "TI e Segurança Cibernética": 6,
      "Raciocínio Lógico-Matemático": 7,
      "Contabilidade e Análise Financeira": 8,
      "Estatística": 7,
    },
    blocos: {
      p1: ["Legislação Estadual (PE)", "Direito Constitucional",
           "Direito Administrativo", "Direito Penal", "Processo Penal"],
      p2: ["Língua Portuguesa", "TI e Segurança Cibernética",
           "Raciocínio Lógico-Matemático", "Contabilidade e Análise Financeira",
           "Estatística"],
    },
    cargosDetalhe: {
      "Escrivão": {
        itensPorDisciplina: {
          "Legislação Estadual (PE)": 4,
          "Direito Constitucional": 3,
          "Direito Administrativo": 3,
          "Direito Penal": 5,
          "Processo Penal": 5,
          "Língua Portuguesa": 12,
          "TI e Segurança Cibernética": 6,
          "Raciocínio Lógico-Matemático": 5,
          "Estatística": 7,
          "Arquivologia": 10,
        },
        blocos: {
          p1: ["Legislação Estadual (PE)", "Direito Constitucional",
               "Direito Administrativo", "Direito Penal", "Processo Penal"],
          p2: ["Língua Portuguesa", "TI e Segurança Cibernética",
               "Raciocínio Lógico-Matemático", "Estatística", "Arquivologia"],
        },
        fonteFormato: "edital, itens 7.1.3 e 7.5",
        aprovadosObjetiva: 420,  /* 270 AC + 24 PCD + 108 PP + 12 PI + 6 PQ (8.11.7) */
        metaCompetitiva: { acertos: 39, rotulo: "ESTIMATIVA",
          fonte: "Mediana dos candidatos a Escrivão de ampla concorrência com discursiva corrigida, PC-PE 2023 (Edital nº 5, de 1º/4/2024); o último corrigido tinha 37." },
        avisos: ["Há prova prática de digitação, eliminatória, só para Escrivão (quadro de provas do item 7.1)."],
      },
    },
  },
};

/* Mantido por compatibilidade: `EDITAL_PCAL2026` era a constante única
   antes das trilhas e ainda pode ser referenciada em lotes antigos. */
const EDITAL_PCAL2026 = EDITAIS.PCAL;

/* Disciplinas cujo conteúdo é norma jurídica. Serve para escopar as
   estratégias que só fazem sentido diante de lei — "Radar de atualização
   legislativa", "A súmula existe mesmo?" e "Jurisprudência + lei".

   Sem esse recorte, o casamento por `pegadinha` sozinho produzia absurdos:
   189 questões de Português, Estatística, RLM e TI recebiam a orientação de
   "ler a letra da lei nova", porque compartilham com o Direito o padrão
   `literalidade` — que ali significa conferir a fórmula, não o artigo.

   Crimes Cibernéticos e Contabilidade entram na lista por terem base legal
   real no edital (Marco Civil, LGPD, art. 154-A; Lei 4.320). */
const DISCIPLINAS_JURIDICAS = [
  "Direito Penal",
  "Processo Penal",
  "Direito Constitucional",
  "Direito Administrativo",
  "Legislação Institucional (AL)",
  "Legislação Especial",
  "Direitos Humanos",
  "Ética no Serviço Público",
  "Crimes Cibernéticos e Segurança Digital",
  "Contabilidade e Análise Financeira",
  /* Trilha SESAU/AL: ambas são norma (CF arts. 194-200, Leis 8.080 e
     8.142, Decreto 7.508, Constituição estadual, Lei 5.247/1991), então
     recebem as estratégias de radar legislativo e checagem de literalidade.
     "Fisioterapia" fica de fora de propósito: ali `literalidade` significa
     conferir o protocolo clínico, não o artigo. */
  "Legislação Aplicada ao SUS",
  "Legislação Estadual (AL)",
  /* Trilha PC-PE: Constituição de PE arts. 101-105-B, Leis 6.425 e 6.123,
     LC 137. */
  "Legislação Estadual (PE)",
  /* Trilha PM-BA: Penal Militar (CPM) e Igualdade Racial e de Gênero
     (Leis 7.716, 9.455, 11.340 e 12.288) são norma. */
  "Direito Penal Militar",
  "Igualdade Racial e de Gênero",
];
