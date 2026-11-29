/* Para cada habilidade, a condição guiada segue treino → correção → aplicação
   → correção. O controle encerra a sessão após a correção habitual do treino.
   A prova fica reservada ao reteste de sete dias nas duas condições. */
const ENVELOPE_CASOS = {
  alcance: {
    nome: "Alcance dos quantificadores",
    guia: "A que grupo se refere a palavra que indica quantidade? Confira o que ela garante sobre cada integrante.",
    treino: {
      frases: [
        "A escola organizou uma feira de ciências no ginásio.",
        "De cada turma, pelo menos um aluno apresentou um projeto.",
        "As famílias puderam visitar a feira durante a tarde.",
      ],
      item: "O relato permite concluir que todos os alunos de cada turma apresentaram um projeto.",
      gabarito: "E",
      evidencia: 1,
      explicacao: "Cada turma teve ao menos um apresentador. Uma turma com cinco alunos e um único apresentador já satisfaz o relato e torna o item falso.",
    },
    aplicacao: {
      frases: [
        "O inventário do museu registra uma peça de cerâmica em cada vitrine da sala azul.",
        "As etiquetas das peças informam a época de fabricação.",
        "A sala azul ocupa o primeiro andar do edifício.",
      ],
      item: "Segundo o inventário, nenhuma vitrine da sala azul estava sem peça de cerâmica.",
      gabarito: "C",
      evidencia: 0,
      explicacao: "Uma vitrine sem cerâmica contrariaria o registro de uma peça de cerâmica em cada vitrine.",
    },
    prova: {
      frases: [
        "O festival ocupou o auditório municipal no fim de semana.",
        "A comissão selecionou os curtas por votação.",
        "Em cada sessão, o público assistiu a um dos três curtas selecionados.",
      ],
      item: "O relato permite concluir que os três curtas selecionados foram exibidos no festival.",
      gabarito: "E",
      evidencia: 2,
      explicacao: "Todas as sessões poderiam ter exibido o mesmo curta. A frase garante a exibição de um curta por sessão e deixa em aberto quais dos três chegaram à tela.",
    },
    acao: "Circule a expressão de quantidade e sublinhe o grupo a que ela se refere. Descreva uma situação que satisfaça a frase e confira se o item também vale nela.",
  },
  ordem: {
    nome: "Ordem temporal dos acontecimentos",
    guia: "Quais são os dois acontecimentos comparados? Coloque-os em ordem, mesmo que o texto mencione primeiro o mais recente.",
    treino: {
      frases: [
        "A biblioteca recebeu uma coleção de mapas.",
        "Os mapas traziam anotações nas margens.",
        "Quando a bibliotecária criou as fichas da coleção, os mapas já tinham sido fotografados.",
      ],
      item: "A fotografia dos mapas antecedeu a criação das fichas da coleção.",
      gabarito: "C",
      evidencia: 2,
      explicacao: "No momento da criação das fichas, as fotografias já estavam prontas. Fotografar foi o primeiro dos dois acontecimentos.",
    },
    aplicacao: {
      frases: [
        "A corrida de rua teve largada na praça central.",
        "Os fiscais liberaram o cruzamento para o trânsito assim que o último corredor passou por ele.",
        "O percurso terminava junto ao mercado municipal.",
      ],
      item: "A liberação do cruzamento pelos fiscais antecedeu a passagem do último corredor.",
      gabarito: "E",
      evidencia: 1,
      explicacao: "A passagem do último corredor marcou o momento a partir do qual os fiscais liberaram o trânsito. O item inverte essa ordem.",
    },
    prova: {
      frases: [
        "O técnico anotou a temperatura da amostra já pesada e, em seguida, lacrou o frasco.",
        "A balança tinha capacidade para dois quilos.",
        "O frasco trazia o código do lote na etiqueta.",
      ],
      item: "Ao lacrar o frasco, o técnico já havia anotado a temperatura da amostra.",
      gabarito: "C",
      evidencia: 0,
      explicacao: "A anotação ocupa a posição intermediária da sequência. Ela ocorreu depois da pesagem e antes do lacre.",
    },
    acao: "Escreva os dois acontecimentos em uma linha, do mais antigo ao mais recente. Marque no texto a expressão que justifica a ordem e compare sua linha com o item.",
  },
};
