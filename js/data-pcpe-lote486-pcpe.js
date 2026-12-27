/* QuestLab v2 · PC-PE · Lote 486 · Contabilidade: operações diversas e normas (inéditas A–E)
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE486 = [
  {
    "id": "PCPE-71595",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Juros e descontos",
    "subassunto": "Apropriação de juros por competência",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "Em 1º de outubro, uma empresa tomou empréstimo de R$ 60.000,00, com juros simples de 2% ao mês. Principal e juros serão pagos em 31 de março do ano seguinte. No resultado do ano da contratação, a despesa de juros é de",
    "alternativas": [
      "R$ 0,00.",
      "R$ 1.200,00.",
      "R$ 3.600,00.",
      "R$ 6.000,00.",
      "R$ 7.200,00."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "no resultado do ano da contratação",
    "cognitivo": {
      "motivo": "Põe o vencimento no ano seguinte para induzir ao regime de caixa ou ao valor total.",
      "palavraCritica": "no resultado do ano da contratação"
    },
    "comentario": {
      "resolucao": "C. Os juros são de R$ 1.200,00 por mês e correram três meses até 31 de dezembro: R$ 3.600,00.\n\nAlternativa por alternativa:\nA) Errada: Segue o regime de caixa, pois os juros só serão pagos em março.\nB) Errada: Apropria só um mês de juros.\nC) Certa: 60.000 × 2% × 3 meses (outubro, novembro e dezembro).\nD) Errada: Conta de novembro a março: exclui o mês da contratação e inclui três meses do ano seguinte.\nE) Errada: Lança de uma vez os juros dos seis meses do contrato.",
      "fundamento": "Lei nº 6.404/1976, art. 177: a escrituração deve \"registrar as mutações patrimoniais segundo o regime de competência\".",
      "macete": "Juro corre com o tempo: conte os meses até o balanço, não até o pagamento.",
      "erroComum": "Esperar o pagamento para reconhecer a despesa.",
      "comoBancaPensa": "Põe o vencimento no ano seguinte para induzir ao regime de caixa ou ao valor total."
    }
  },
  {
    "id": "PCPE-71596",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Juros e descontos",
    "subassunto": "Desconto comercial e desconto financeiro",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Uma empresa vendeu mercadorias a prazo por R$ 50.000,00, com desconto de 10% destacado na nota fiscal. Semanas depois, por acordo não previsto na venda, concedeu ao cliente mais 2% sobre o valor da dívida para receber antes do vencimento. Na vendedora, o segundo desconto é registrado como",
    "alternativas": [
      "receita financeira de R$ 900,00.",
      "dedução da receita bruta de R$ 5.000,00.",
      "despesa financeira de R$ 1.000,00.",
      "despesa financeira de R$ 900,00.",
      "custo das mercadorias vendidas de R$ 1.000,00."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "segundo desconto",
    "cognitivo": {
      "motivo": "Junta dois descontos de naturezas diferentes na mesma venda.",
      "palavraCritica": "segundo desconto"
    },
    "comentario": {
      "resolucao": "D. A dívida é de R$ 45.000,00. O desconto de 2% pela antecipação custa R$ 900,00 à vendedora e é despesa financeira.\n\nAlternativa por alternativa:\nA) Errada: O valor está certo, mas quem concede o desconto tem despesa. A receita é de quem paga menos.\nB) Errada: Esse é o primeiro desconto, o comercial, que reduz a receita da venda.\nC) Errada: Aplica 2% sobre R$ 50.000,00, sem retirar o desconto da nota.\nD) Certa: 45.000 × 2%, concedidos pela antecipação do pagamento.\nE) Errada: O desconto não altera o custo da mercadoria entregue.",
      "fundamento": "Lei nº 6.404/1976, art. 187, I e III: a demonstração separa \"as deduções das vendas, os abatimentos e os impostos\" de \"as despesas financeiras, deduzidas das receitas\".",
      "macete": "Na nota, reduz a venda. No pagamento, é financeiro.",
      "erroComum": "Calcular o segundo desconto sobre o preço original.",
      "comoBancaPensa": "Junta dois descontos de naturezas diferentes na mesma venda."
    }
  },
  {
    "id": "PCPE-71597",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Juros e descontos",
    "subassunto": "Recebimento de duplicata com juros de mora",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "Uma empresa recebeu em dinheiro, com atraso, uma duplicata de R$ 8.000,00, acrescida de 3% de juros de mora, ainda não reconhecidos. O registro do recebimento inclui",
    "alternativas": [
      "crédito de R$ 8.000,00 em duplicatas a receber.",
      "crédito de R$ 8.240,00 em duplicatas a receber.",
      "débito de R$ 240,00 em despesa de juros.",
      "débito de R$ 8.000,00 em caixa.",
      "crédito de R$ 8.240,00 em receita de juros."
    ],
    "gabarito": "A",
    "pegadinha": "troca-numerica",
    "palavraChave": "ainda não reconhecidos",
    "cognitivo": {
      "motivo": "Mistura o total recebido com o valor do título.",
      "palavraCritica": "ainda não reconhecidos"
    },
    "comentario": {
      "resolucao": "A. Entram R$ 8.240,00 no caixa. Saem R$ 8.000,00 de duplicatas a receber, e R$ 240,00 são receita de juros.\n\nAlternativa por alternativa:\nA) Certa: A duplicata é baixada pelo valor registrado.\nB) Errada: A duplicata estava registrada por R$ 8.000,00. Os juros não faziam parte dela.\nC) Errada: Para quem recebe, os juros são receita, lançada a crédito.\nD) Errada: O caixa recebe também os juros: R$ 8.240,00.\nE) Errada: A receita é só dos juros, R$ 240,00. O restante é troca de um ativo por outro.",
      "fundamento": "Lei nº 6.404/1976, art. 187, § 1º, \"a\": computam-se \"as receitas e os rendimentos ganhos no período, independentemente da sua realização em moeda\".",
      "macete": "Baixe o título pelo valor registrado. A diferença é juro.",
      "erroComum": "Baixar a duplicata pelo total recebido.",
      "comoBancaPensa": "Mistura o total recebido com o valor do título."
    }
  },
  {
    "id": "PCPE-71598",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Juros e descontos",
    "subassunto": "Juros a transcorrer no empréstimo prefixado",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "Uma empresa recebeu R$ 36.000,00 de um empréstimo prefixado e pagará R$ 40.000,00, em parcela única, ao fim de dez meses. A diferença foi registrada em juros a transcorrer, conta redutora do passivo, apropriada de forma linear. Passados quatro meses, o valor líquido do empréstimo no passivo é de",
    "alternativas": [
      "R$ 36.000,00.",
      "R$ 37.600,00.",
      "R$ 38.400,00.",
      "R$ 40.000,00.",
      "R$ 41.600,00."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "passados quatro meses",
    "cognitivo": {
      "motivo": "Oferece como distratores o valor bruto e o valor inicial.",
      "palavraCritica": "passados quatro meses"
    },
    "comentario": {
      "resolucao": "B. Os juros são de R$ 4.000,00, ou R$ 400,00 por mês. Em quatro meses, R$ 1.600,00 viraram despesa, e o passivo líquido foi a R$ 37.600,00.\n\nAlternativa por alternativa:\nA) Errada: É o valor líquido na data da contratação.\nB) Certa: 40.000 − 2.400 de juros ainda a transcorrer.\nC) Errada: Soma os juros dos seis meses que faltam, e não os dos quatro passados.\nD) Errada: É o valor bruto, sem a conta redutora.\nE) Errada: Soma os juros apropriados ao valor bruto, que já os contém.",
      "fundamento": "Lei nº 6.404/1976, art. 184, I: as obrigações \"serão computados pelo valor atualizado até a data do balanço\".",
      "macete": "Passivo líquido = o que entrou + os juros já corridos.",
      "erroComum": "Usar os meses que faltam no lugar dos meses passados.",
      "comoBancaPensa": "Oferece como distratores o valor bruto e o valor inicial."
    }
  },
  {
    "id": "PCPE-71599",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Juros e descontos",
    "subassunto": "Pagamento de juros já apropriados",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Em janeiro, uma empresa pagou R$ 1.500,00 de juros relativos a dezembro, já reconhecidos como despesa e obrigação naquele mês. O pagamento, em janeiro,",
    "alternativas": [
      "aumenta a despesa financeira de janeiro.",
      "reduz o ativo e o patrimônio líquido.",
      "reduz o passivo e aumenta a receita.",
      "aumenta o ativo e reduz o passivo.",
      "reduz o ativo e o passivo."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "já reconhecidos",
    "cognitivo": {
      "motivo": "Separa em meses diferentes a despesa e o pagamento.",
      "palavraCritica": "já reconhecidos"
    },
    "comentario": {
      "resolucao": "E. A despesa já foi reconhecida em dezembro. O pagamento apenas reduz o caixa e extingue a obrigação.\n\nAlternativa por alternativa:\nA) Errada: A despesa é de dezembro, mês em que os juros correram.\nB) Errada: O patrimônio líquido já havia diminuído em dezembro.\nC) Errada: Quitar pelo valor registrado não gera receita.\nD) Errada: O caixa diminui.\nE) Certa: Sai dinheiro e desaparece a dívida, pelo mesmo valor.",
      "fundamento": "Lei nº 6.404/1976, art. 177: a escrituração deve \"registrar as mutações patrimoniais segundo o regime de competência\".",
      "macete": "Despesa já lançada não volta ao resultado quando é paga.",
      "erroComum": "Lançar a despesa de novo no pagamento.",
      "comoBancaPensa": "Separa em meses diferentes a despesa e o pagamento."
    }
  },
  {
    "id": "PCPE-71600",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Duplicatas descontadas",
    "subassunto": "Valor recebido e obrigação",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "Uma empresa descontou em um banco duplicatas de R$ 20.000,00, com direito de regresso do banco. Foram retidos R$ 800,00 de juros e R$ 100,00 de tarifa. O valor creditado na conta da empresa e o valor lançado em duplicatas descontadas são, respectivamente,",
    "alternativas": [
      "R$ 19.100,00 e R$ 19.100,00.",
      "R$ 19.100,00 e R$ 20.000,00.",
      "R$ 19.200,00 e R$ 20.000,00.",
      "R$ 20.000,00 e R$ 19.100,00.",
      "R$ 20.000,00 e R$ 20.000,00."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "respectivamente",
    "cognitivo": {
      "motivo": "Retém juros e tarifa e cobra dois valores na mesma resposta.",
      "palavraCritica": "respectivamente"
    },
    "comentario": {
      "resolucao": "B. A conta bancária recebe 20.000 − 800 − 100 = R$ 19.100,00. A conta duplicatas descontadas é creditada pelo valor dos títulos, R$ 20.000,00. Os juros de R$ 800,00 ficam em encargos a transcorrer, conta redutora, e a tarifa vai para despesa.\n\nAlternativa por alternativa:\nA) Errada: A obrigação é lançada pelo valor dos títulos. Os juros ficam em conta própria, a transcorrer.\nB) Certa: Entra o líquido, e a conta de duplicatas descontadas recebe o valor dos títulos.\nC) Errada: Esquece a tarifa.\nD) Errada: Inverte os dois valores.\nE) Errada: Ignora as retenções do banco.",
      "fundamento": "Lançamento adotado pelo Cebraspe na prova da PC-PE de 2023: débito em bancos, encargos a transcorrer e despesas bancárias; crédito em títulos descontados. No balanço, o passivo aparece líquido dos encargos a transcorrer: 20.000 − 800 = R$ 19.200,00. NBC TG 48 (CPC 48), item 3.2.15: retidos os riscos e benefícios, a entidade \"deve continuar a reconhecer o ativo transferido em sua totalidade\".",
      "macete": "Banco recebe o líquido; duplicatas descontadas, o valor cheio.",
      "erroComum": "Registrar a obrigação pelo valor creditado.",
      "comoBancaPensa": "Retém juros e tarifa e cobra dois valores na mesma resposta."
    }
  },
  {
    "id": "PCPE-71601",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Duplicatas descontadas",
    "subassunto": "Pagamento da duplicata pelo cliente",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Uma empresa descontou uma duplicata em um banco, com direito de regresso, e registrou a operação como empréstimo. No vencimento, o cliente pagou a duplicata diretamente ao banco. Nessa data, a empresa deve registrar",
    "alternativas": [
      "débito em bancos e crédito em duplicatas a receber.",
      "débito em bancos e crédito em receita de vendas.",
      "débito em duplicatas a receber e crédito em bancos.",
      "débito em duplicatas descontadas e crédito em duplicatas a receber.",
      "débito em duplicatas descontadas e crédito em bancos."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "diretamente ao banco",
    "cognitivo": {
      "motivo": "Opõe o pagamento pelo cliente à cobrança da empresa pelo banco.",
      "palavraCritica": "diretamente ao banco"
    },
    "comentario": {
      "resolucao": "D. O pagamento do cliente extingue a dívida da empresa com o banco e o direito contra o cliente. As duas contas são baixadas, sem passar pelo caixa da empresa.\n\nAlternativa por alternativa:\nA) Errada: O dinheiro foi para o banco credor. A empresa já o havia recebido no desconto.\nB) Errada: A receita foi reconhecida na venda.\nC) Errada: O direito contra o cliente acabou e deve ser creditado, não debitado.\nD) Certa: Baixa a obrigação (débito) e o direito (crédito).\nE) Errada: Esse é o registro quando o cliente não paga e o banco cobra da empresa.",
      "fundamento": "NBC TG 48 (CPC 48), item 3.2.15: retidos os riscos e benefícios, a entidade \"deve continuar a reconhecer o ativo transferido em sua totalidade e deve reconhecer o passivo financeiro pela contraprestação recebida\".",
      "macete": "Cliente pagou: caem juntas as duplicatas descontadas e a receber.",
      "erroComum": "Registrar nova entrada de dinheiro na empresa.",
      "comoBancaPensa": "Opõe o pagamento pelo cliente à cobrança da empresa pelo banco."
    }
  },
  {
    "id": "PCPE-71602",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Duplicatas descontadas",
    "subassunto": "Inadimplência do cliente e regresso",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "No vencimento de uma duplicata descontada com direito de regresso, o cliente não pagou, e o banco debitou o valor na conta da empresa. A operação estava registrada como empréstimo. Nessa data, a empresa",
    "alternativas": [
      "baixa a duplicata a receber contra a conta bancária.",
      "baixa a duplicata a receber contra as duplicatas descontadas.",
      "extingue a obrigação e mantém a duplicata a receber.",
      "mantém a obrigação e baixa a duplicata a receber.",
      "mantém a obrigação com o banco e a duplicata a receber."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "o cliente não pagou",
    "cognitivo": {
      "motivo": "Troca o efeito do pagamento pelo efeito do regresso.",
      "palavraCritica": "o cliente não pagou"
    },
    "comentario": {
      "resolucao": "C. O débito em conta quita a dívida com o banco: débito em duplicatas descontadas e crédito em bancos. O cliente continua devendo à empresa.\n\nAlternativa por alternativa:\nA) Errada: A dívida do cliente não foi paga e continua no ativo.\nB) Errada: Esse é o registro quando o cliente paga ao banco.\nC) Certa: A empresa pagou ao banco, mas ainda pode cobrar do cliente.\nD) Errada: Troca os efeitos: quem foi pago foi o banco.\nE) Errada: A dívida foi quitada pelo débito em conta.",
      "fundamento": "NBC TG 48 (CPC 48), item 3.2.15: retidos os riscos e benefícios, a entidade \"deve continuar a reconhecer o ativo transferido em sua totalidade e deve reconhecer o passivo financeiro pela contraprestação recebida\".",
      "macete": "Cliente não pagou: some a dívida com o banco, fica a do cliente.",
      "erroComum": "Baixar o direito contra o cliente porque o banco cobrou da empresa.",
      "comoBancaPensa": "Troca o efeito do pagamento pelo efeito do regresso."
    }
  },
  {
    "id": "PCPE-71603",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Duplicatas descontadas",
    "subassunto": "Classificação no balanço",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Uma empresa descontou duplicatas em um banco e continuou responsável pelo pagamento caso os clientes não paguem. De acordo com as Normas Brasileiras de Contabilidade, na data da operação, a empresa deve",
    "alternativas": [
      "manter as duplicatas no ativo e reconhecer um passivo.",
      "baixar as duplicatas do ativo e reconhecer uma receita.",
      "baixar as duplicatas do ativo e reconhecer um passivo.",
      "manter as duplicatas no ativo e reconhecer uma receita.",
      "manter as duplicatas no ativo, sem outro registro além do caixa."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "continuou responsável",
    "cognitivo": {
      "motivo": "Descreve o direito de regresso sem usar o nome.",
      "palavraCritica": "continuou responsável"
    },
    "comentario": {
      "resolucao": "A. A empresa ficou com o risco de os clientes não pagarem. Por isso, as duplicatas continuam no ativo, e o valor recebido é dívida.\n\nAlternativa por alternativa:\nA) Certa: Quem retém os riscos mantém o ativo e registra a dívida.\nB) Errada: Sem transferência dos riscos, não há baixa. O dinheiro recebido também não é receita.\nC) Errada: O passivo existe, mas o ativo não é baixado.\nD) Errada: O valor recebido do banco é empréstimo, não receita.\nE) Errada: Falta a obrigação que corresponde ao dinheiro recebido.",
      "fundamento": "NBC TG 48 (CPC 48), item 3.2.15: retidos os riscos e benefícios, a entidade \"deve continuar a reconhecer o ativo transferido em sua totalidade e deve reconhecer o passivo financeiro pela contraprestação recebida\".",
      "macete": "Risco ficou, duplicata ficou.",
      "erroComum": "Tratar o desconto como venda definitiva das duplicatas.",
      "comoBancaPensa": "Descreve o direito de regresso sem usar o nome."
    }
  },
  {
    "id": "PCPE-71604",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Perdas estimadas com créditos (PECLD)",
    "subassunto": "Constituição da perda estimada",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "Ao fim do primeiro ano de atividade, uma empresa tinha R$ 200.000,00 em duplicatas a receber e estimou perdas de 3% com clientes. Após o registro, o valor líquido das duplicatas e o efeito no resultado são, respectivamente,",
    "alternativas": [
      "R$ 200.000,00 e nenhum efeito.",
      "R$ 200.000,00 e despesa de R$ 6.000,00.",
      "R$ 194.000,00 e nenhum efeito.",
      "R$ 194.000,00 e receita de R$ 6.000,00.",
      "R$ 194.000,00 e despesa de R$ 6.000,00."
    ],
    "gabarito": "E",
    "pegadinha": "troca-numerica",
    "palavraChave": "estimou",
    "cognitivo": {
      "motivo": "Separa o efeito no ativo do efeito no resultado.",
      "palavraCritica": "estimou"
    },
    "comentario": {
      "resolucao": "E. A perda estimada é de R$ 6.000,00. Ela entra como despesa e reduz o valor líquido das duplicatas para R$ 194.000,00.\n\nAlternativa por alternativa:\nA) Errada: A estimativa deve ser registrada antes de a perda se confirmar.\nB) Errada: Reconhece a despesa, mas esquece a conta redutora.\nC) Errada: A redução do ativo tem contrapartida em despesa.\nD) Errada: Reduzir o ativo por perda gera despesa, não receita.\nE) Certa: 200.000 × 3% = 6.000, a débito de despesa e a crédito da conta redutora.",
      "fundamento": "Lei nº 6.404/1976, art. 183, I, \"b\": os títulos de crédito são avaliados pelo custo, \"ajustado ao valor provável de realização, quando este for inferior\".",
      "macete": "Estimou a perda: despesa de um lado, redutora do outro.",
      "erroComum": "Esperar o calote para reconhecer a perda.",
      "comoBancaPensa": "Separa o efeito no ativo do efeito no resultado."
    }
  },
  {
    "id": "PCPE-71605",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Perdas estimadas com créditos (PECLD)",
    "subassunto": "Baixa de cliente coberta pela estimativa",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "Uma empresa tem R$ 80.000,00 em duplicatas a receber e R$ 5.000,00 em perdas estimadas. Um cliente que devia R$ 2.000,00 faliu, e a dívida foi baixada contra as perdas estimadas. Após a baixa, o valor líquido das duplicatas é de",
    "alternativas": [
      "R$ 71.000,00.",
      "R$ 73.000,00.",
      "R$ 75.000,00.",
      "R$ 77.000,00.",
      "R$ 78.000,00."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "contra as perdas estimadas",
    "cognitivo": {
      "motivo": "Oferece os resultados de quem ajusta só uma das duas contas.",
      "palavraCritica": "contra as perdas estimadas"
    },
    "comentario": {
      "resolucao": "C. As duplicatas caem para R$ 78.000,00 e as perdas estimadas para R$ 3.000,00. O valor líquido continua em R$ 75.000,00.\n\nAlternativa por alternativa:\nA) Errada: Desconta a baixa das duplicatas e ainda a soma às perdas estimadas.\nB) Errada: Baixa a duplicata, mas não reduz as perdas estimadas.\nC) Certa: 78.000 − 3.000, o mesmo valor líquido de antes.\nD) Errada: Reduz as perdas estimadas, mas não a duplicata.\nE) Errada: É o valor bruto depois da baixa, sem a conta redutora.",
      "fundamento": "Lei nº 6.404/1976, art. 183, I, \"b\": os títulos de crédito são avaliados pelo custo, \"ajustado ao valor provável de realização, quando este for inferior\".",
      "macete": "Perda já estimada não pesa duas vezes: o líquido não muda.",
      "erroComum": "Reduzir o valor líquido outra vez na baixa.",
      "comoBancaPensa": "Oferece os resultados de quem ajusta só uma das duas contas."
    }
  },
  {
    "id": "PCPE-71606",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Perdas estimadas com créditos (PECLD)",
    "subassunto": "Perda maior que a estimativa",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "Uma empresa tinha R$ 5.000,00 em perdas estimadas com clientes quando confirmou que não receberia R$ 7.000,00 em duplicatas. Na baixa dessas duplicatas, a despesa adicional a reconhecer é de",
    "alternativas": [
      "R$ 0,00.",
      "R$ 2.000,00.",
      "R$ 5.000,00.",
      "R$ 7.000,00.",
      "R$ 12.000,00."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "adicional",
    "cognitivo": {
      "motivo": "A palavra \"adicional\" mostra que parte da perda já foi reconhecida.",
      "palavraCritica": "adicional"
    },
    "comentario": {
      "resolucao": "B. A estimativa cobre R$ 5.000,00, valor que já passou pelo resultado. Só o excesso de R$ 2.000,00 é nova despesa.\n\nAlternativa por alternativa:\nA) Errada: Só seria assim se a estimativa cobrisse toda a perda.\nB) Certa: 7.000 − 5.000.\nC) Errada: É a parte já reconhecida como despesa quando foi estimada.\nD) Errada: Lança a perda inteira e repete os R$ 5.000,00 já reconhecidos.\nE) Errada: Soma a estimativa e a perda, em vez de subtrair.",
      "fundamento": "Lei nº 6.404/1976, art. 187, § 1º, \"b\": computam-se \"os custos, despesas, encargos e perdas, pagos ou incorridos, correspondentes a essas receitas e rendimentos\".",
      "macete": "Usa-se primeiro a estimativa. O que passar dela é despesa.",
      "erroComum": "Lançar a perda inteira como despesa.",
      "comoBancaPensa": "A palavra \"adicional\" mostra que parte da perda já foi reconhecida."
    }
  },
  {
    "id": "PCPE-71607",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Perdas estimadas com créditos (PECLD)",
    "subassunto": "Recebimento de crédito já baixado",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Uma empresa recebeu R$ 1.500,00 de um cliente cuja dívida havia sido baixada como perda no ano anterior. O valor recebido deve ser registrado como",
    "alternativas": [
      "receita do ano do recebimento.",
      "receita do ano da baixa.",
      "redução de duplicatas a receber.",
      "adiantamento de clientes.",
      "aumento do capital social."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "havia sido baixada",
    "cognitivo": {
      "motivo": "Usa a baixa do ano anterior para confundir a conta e o período.",
      "palavraCritica": "havia sido baixada"
    },
    "comentario": {
      "resolucao": "A. A dívida já não estava no ativo. O valor recebido aumenta o caixa e é receita do ano em que foi recuperado.\n\nAlternativa por alternativa:\nA) Certa: A recuperação é um ganho do período em que ocorre.\nB) Errada: O ano anterior já foi encerrado, e a baixa estava correta quando foi feita.\nC) Errada: A duplicata já havia sido baixada, e não há saldo a reduzir.\nD) Errada: Não há mercadoria ou serviço a entregar ao cliente.\nE) Errada: Capital vem de aporte dos sócios.",
      "fundamento": "Lei nº 6.404/1976, art. 187, § 1º, \"a\": computam-se \"as receitas e os rendimentos ganhos no período, independentemente da sua realização em moeda\".",
      "macete": "Baixou e depois recebeu: é receita da recuperação.",
      "erroComum": "Creditar duplicatas a receber, conta que já não registra a dívida.",
      "comoBancaPensa": "Usa a baixa do ano anterior para confundir a conta e o período."
    }
  },
  {
    "id": "PCPE-71608",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Perdas estimadas com créditos (PECLD)",
    "subassunto": "Ajuste do saldo no fim do período",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "No fim do ano, a conta de perdas estimadas com clientes tinha saldo de R$ 4.000,00. A nova estimativa de perdas é de R$ 2.500,00. Para ajustar o saldo, a empresa deve registrar",
    "alternativas": [
      "complemento de R$ 1.500,00, com redução do resultado.",
      "complemento de R$ 2.500,00, com redução do resultado.",
      "reversão de R$ 2.500,00, com aumento do resultado.",
      "reversão de R$ 1.500,00, com aumento do resultado.",
      "reversão de R$ 1.500,00, sem efeito no resultado."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "nova estimativa",
    "cognitivo": {
      "motivo": "Dá um saldo maior que a estimativa para inverter o ajuste habitual.",
      "palavraCritica": "nova estimativa"
    },
    "comentario": {
      "resolucao": "D. O saldo deve cair de R$ 4.000,00 para R$ 2.500,00. A reversão de R$ 1.500,00 aumenta o resultado.\n\nAlternativa por alternativa:\nA) Errada: O saldo está maior que o necessário, e não menor.\nB) Errada: Soma a nova estimativa ao saldo existente.\nC) Errada: Reverte o valor que deveria permanecer na conta.\nD) Certa: 4.000 − 2.500, a débito da conta redutora.\nE) Errada: A estimativa reduziu o resultado quando foi feita. A reversão tem o efeito contrário.",
      "fundamento": "Lei nº 6.404/1976, art. 183, I, \"b\": os títulos de crédito são avaliados pelo custo, \"ajustado ao valor provável de realização, quando este for inferior\".",
      "macete": "Compare o saldo que há com o que precisa haver e ajuste só a diferença.",
      "erroComum": "Registrar a nova estimativa inteira, sem olhar o saldo.",
      "comoBancaPensa": "Dá um saldo maior que a estimativa para inverter o ajuste habitual."
    }
  },
  {
    "id": "PCPE-71609",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Adiantamentos",
    "subassunto": "Recebimento de mercadoria com adiantamento",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "Em março, uma empresa adiantou R$ 12.000,00 a um fornecedor. Em abril, recebeu as mercadorias, no valor de R$ 20.000,00, e ficou de pagar o restante em maio. Sem considerar tributos, o registro de abril, feito em um único lançamento, inclui",
    "alternativas": [
      "débito de R$ 8.000,00 em estoques.",
      "débito de R$ 12.000,00 em adiantamentos a fornecedores.",
      "crédito de R$ 20.000,00 em fornecedores.",
      "crédito de R$ 8.000,00 em caixa.",
      "crédito de R$ 12.000,00 em adiantamentos a fornecedores."
    ],
    "gabarito": "E",
    "pegadinha": "troca-numerica",
    "palavraChave": "em um único lançamento",
    "cognitivo": {
      "motivo": "Divide a compra em três meses para confundir a data de cada registro.",
      "palavraCritica": "em um único lançamento"
    },
    "comentario": {
      "resolucao": "E. O estoque entra por R$ 20.000,00. O adiantamento de R$ 12.000,00 é baixado, e os R$ 8.000,00 restantes são dívida com o fornecedor.\n\nAlternativa por alternativa:\nA) Errada: A mercadoria entra pelo valor total, R$ 20.000,00.\nB) Errada: O débito foi em março, no adiantamento. Em abril, a conta é creditada.\nC) Errada: Em um único lançamento, fornecedores recebe só o que falta pagar, R$ 8.000,00.\nD) Errada: O restante será pago em maio. Em abril, nada sai do caixa.\nE) Certa: A entrega extingue o direito registrado em março.",
      "fundamento": "NBC TG 16 (CPC 16), item 10: o custo do estoque \"deve incluir todos os custos de aquisição\". O adiantamento é apenas parte do pagamento.",
      "macete": "Mercadoria chegou, adiantamento sai.",
      "erroComum": "Registrar o estoque só pela parte que falta pagar.",
      "comoBancaPensa": "Divide a compra em três meses para confundir a data de cada registro."
    }
  },
  {
    "id": "PCPE-71610",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Adiantamentos",
    "subassunto": "Adiantamento de clientes e receita",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "Em novembro, uma empresa recebeu R$ 30.000,00 por mercadorias que ainda entregaria ao cliente. Até 31 de dezembro, entregou 40% delas. Nessa data, a receita reconhecida e o saldo de adiantamento de clientes são, respectivamente,",
    "alternativas": [
      "R$ 0,00 e R$ 30.000,00.",
      "R$ 12.000,00 e R$ 30.000,00.",
      "R$ 12.000,00 e R$ 18.000,00.",
      "R$ 18.000,00 e R$ 12.000,00.",
      "R$ 30.000,00 e R$ 0,00."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "entregou 40%",
    "cognitivo": {
      "motivo": "Dá o recebimento total antes da entrega parcial.",
      "palavraCritica": "entregou 40%"
    },
    "comentario": {
      "resolucao": "C. A receita acompanha a entrega: 40% de R$ 30.000,00 são R$ 12.000,00. Os R$ 18.000,00 restantes ainda são obrigação.\n\nAlternativa por alternativa:\nA) Errada: Seria assim se nada tivesse sido entregue.\nB) Errada: A entrega de 40% também reduz a obrigação.\nC) Certa: 30.000 × 40% de receita e 60% ainda a entregar.\nD) Errada: Inverte a parte entregue e a parte a entregar.\nE) Errada: Segue o regime de caixa e reconhece tudo no recebimento.",
      "fundamento": "Lei nº 6.404/1976, art. 187, § 1º, \"a\": computam-se \"as receitas e os rendimentos ganhos no período, independentemente da sua realização em moeda\".",
      "macete": "Entregou, é receita. Falta entregar, é passivo.",
      "erroComum": "Reconhecer a receita quando o dinheiro entra.",
      "comoBancaPensa": "Dá o recebimento total antes da entrega parcial."
    }
  },
  {
    "id": "PCPE-71611",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Adiantamentos",
    "subassunto": "Adiantamento de salário",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "No dia 15, uma empresa adiantou R$ 3.000,00 de salários aos empregados. No fim do mês, a folha somou R$ 10.000,00 de salários brutos, com R$ 900,00 de contribuição previdenciária retida. O valor a pagar aos empregados no fim do mês é de",
    "alternativas": [
      "R$ 5.200,00.",
      "R$ 6.100,00.",
      "R$ 7.000,00.",
      "R$ 9.100,00.",
      "R$ 10.000,00."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "a pagar",
    "cognitivo": {
      "motivo": "Combina retenção e adiantamento, cada um com um distrator próprio.",
      "palavraCritica": "a pagar"
    },
    "comentario": {
      "resolucao": "B. Dos R$ 10.000,00, descontam-se a retenção de R$ 900,00 e o adiantamento de R$ 3.000,00. Restam R$ 6.100,00.\n\nAlternativa por alternativa:\nA) Errada: Desconta duas vezes a contribuição retida.\nB) Certa: 10.000 − 900 − 3.000.\nC) Errada: Desconta só o adiantamento.\nD) Errada: Desconta só a contribuição.\nE) Errada: É o salário bruto, sem desconto algum.",
      "fundamento": "O adiantamento é um direito da empresa, no ativo, compensado no pagamento. A despesa de salários continua em R$ 10.000,00. Lei nº 6.404/1976, art. 177: a escrituração deve \"registrar as mutações patrimoniais segundo o regime de competência\".",
      "macete": "A pagar = bruto − retenções − o que já foi adiantado.",
      "erroComum": "Esquecer um dos dois descontos.",
      "comoBancaPensa": "Combina retenção e adiantamento, cada um com um distrator próprio."
    }
  },
  {
    "id": "PCPE-71612",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Adiantamentos",
    "subassunto": "Adiantamento para viagem",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "Uma empresa entregou R$ 2.000,00 a um empregado para despesas de viagem e registrou o valor como adiantamento. Na volta, ele comprovou gastos de R$ 1.700,00 e devolveu R$ 300,00 em dinheiro. Na prestação de contas, a empresa registra",
    "alternativas": [
      "despesa de R$ 2.000,00 e receita de R$ 300,00.",
      "despesa de R$ 1.700,00 e receita de R$ 300,00.",
      "despesa de R$ 2.000,00 e baixa do adiantamento de R$ 2.000,00.",
      "despesa de R$ 1.700,00 e baixa do adiantamento de R$ 2.000,00.",
      "despesa de R$ 1.700,00 e baixa do adiantamento de R$ 1.700,00."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "prestação de contas",
    "cognitivo": {
      "motivo": "Troca a despesa pelo total entregue e cria uma receita na devolução.",
      "palavraCritica": "prestação de contas"
    },
    "comentario": {
      "resolucao": "D. A despesa é o gasto comprovado, R$ 1.700,00. Com a devolução de R$ 300,00, o adiantamento é todo baixado.\n\nAlternativa por alternativa:\nA) Errada: Só o valor gasto é despesa, e a sobra devolvida não é receita.\nB) Errada: A devolução é retorno de dinheiro da própria empresa, não receita.\nC) Errada: A despesa é só do que foi gasto.\nD) Certa: Débitos de 1.700 em despesa e 300 em caixa; crédito de 2.000 no adiantamento.\nE) Errada: Deixaria R$ 300,00 a receber de quem já devolveu o dinheiro.",
      "fundamento": "Lei nº 6.404/1976, art. 187, § 1º, \"b\": computam-se \"os custos, despesas, encargos e perdas, pagos ou incorridos, correspondentes a essas receitas e rendimentos\".",
      "macete": "Despesa é o que gastou. Adiantamento sai inteiro.",
      "erroComum": "Tratar a sobra devolvida como receita.",
      "comoBancaPensa": "Troca a despesa pelo total entregue e cria uma receita na devolução."
    }
  },
  {
    "id": "PCPE-71613",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Adiantamentos",
    "subassunto": "Classificação dos adiantamentos",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "No balanço patrimonial de uma empresa, os adiantamentos a fornecedores, os adiantamentos de clientes e os adiantamentos a empregados são classificados, respectivamente, como",
    "alternativas": [
      "ativo, passivo e ativo.",
      "ativo, ativo e passivo.",
      "ativo, passivo e passivo.",
      "passivo, ativo e ativo.",
      "passivo, ativo e passivo."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "de clientes",
    "cognitivo": {
      "motivo": "A troca das preposições \"a\" e \"de\" decide a resposta.",
      "palavraCritica": "de clientes"
    },
    "comentario": {
      "resolucao": "A. Quem adianta tem um direito. Quem recebe adiantado tem uma obrigação. Só o adiantamento de clientes foi recebido pela empresa.\n\nAlternativa por alternativa:\nA) Certa: Pagou ao fornecedor e ao empregado (direitos) e recebeu do cliente (obrigação).\nB) Errada: Troca o adiantamento de clientes pelo adiantamento a empregados.\nC) Errada: O valor adiantado a empregados é direito da empresa.\nD) Errada: Inverte os dois primeiros.\nE) Errada: Inverte os três.",
      "fundamento": "NBC TG Estrutura Conceitual (CPC 00), item 4.3: \"Ativo é um recurso econômico presente controlado pela entidade como resultado de eventos passados\". Passivo é a obrigação presente de transferir um recurso econômico.",
      "macete": "Adiantamento A alguém: ativo. DE alguém: passivo.",
      "erroComum": "Olhar só a palavra \"adiantamento\", sem ver quem pagou.",
      "comoBancaPensa": "A troca das preposições \"a\" e \"de\" decide a resposta."
    }
  },
  {
    "id": "PCPE-71614",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Folha de pagamento",
    "subassunto": "Contribuições previdenciárias a recolher",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "Sobre salários brutos de R$ 30.000,00, uma empresa reteve R$ 2.700,00 de contribuição previdenciária dos empregados, apurou R$ 6.000,00 de contribuição previdenciária patronal e R$ 2.400,00 de FGTS. O total de contribuições previdenciárias a recolher é de",
    "alternativas": [
      "R$ 2.700,00.",
      "R$ 6.000,00.",
      "R$ 8.700,00.",
      "R$ 11.100,00.",
      "R$ 38.400,00."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "contribuições previdenciárias",
    "cognitivo": {
      "motivo": "Mistura na mesma folha o que é retido, o que é encargo e o que é depósito.",
      "palavraCritica": "contribuições previdenciárias"
    },
    "comentario": {
      "resolucao": "C. A empresa recolhe a parte retida dos empregados e a sua própria: 2.700 + 6.000 = R$ 8.700,00.\n\nAlternativa por alternativa:\nA) Errada: É só a parte dos empregados.\nB) Errada: É só a parte da empresa.\nC) Certa: Parte retida mais parte patronal.\nD) Errada: Inclui o FGTS, que não é contribuição previdenciária.\nE) Errada: É a despesa total com a folha: salários, contribuição patronal e FGTS.",
      "fundamento": "A parte retida sai do salário bruto e não gera nova despesa. A parte patronal é despesa da empresa. Até o recolhimento, as duas são obrigações, no passivo. Lei nº 6.404/1976, art. 177: a escrituração deve \"registrar as mutações patrimoniais segundo o regime de competência\".",
      "macete": "Duas origens, um só recolhimento: a parte do empregado e a da empresa.",
      "erroComum": "Recolher só a parte patronal ou incluir o FGTS.",
      "comoBancaPensa": "Mistura na mesma folha o que é retido, o que é encargo e o que é depósito."
    }
  },
  {
    "id": "PCPE-71615",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Folha de pagamento",
    "subassunto": "Natureza das retenções",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Ao registrar a folha de pagamento, uma empresa reteve dos salários a contribuição previdenciária devida pelos empregados, a ser recolhida no mês seguinte. O valor retido representa, para a empresa,",
    "alternativas": [
      "uma despesa adicional à dos salários brutos.",
      "um direito a receber dos empregados.",
      "uma redução da despesa de salários.",
      "uma obrigação a recolher.",
      "uma receita do mês da retenção."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "retido",
    "cognitivo": {
      "motivo": "Explora a confusão entre retenção do empregado e encargo da empresa.",
      "palavraCritica": "retido"
    },
    "comentario": {
      "resolucao": "D. A empresa reteve um valor que deve repassar ao governo. Até o recolhimento, ele é obrigação, no passivo.\n\nAlternativa por alternativa:\nA) Errada: O valor já está dentro do salário bruto, que é a despesa.\nB) Errada: O valor já foi descontado, e o empregado nada deve à empresa.\nC) Errada: A despesa continua sendo o salário bruto.\nD) Certa: Débito em salários a pagar e crédito em contribuição a recolher.\nE) Errada: O valor não pertence à empresa.",
      "fundamento": "Lei nº 6.404/1976, art. 180: as obrigações são classificadas no passivo circulante \"quando se vencerem no exercício seguinte\".",
      "macete": "Reteve, deve repassar.",
      "erroComum": "Somar a retenção à despesa de salários.",
      "comoBancaPensa": "Explora a confusão entre retenção do empregado e encargo da empresa."
    }
  },
  {
    "id": "PCPE-71616",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Folha de pagamento",
    "subassunto": "Apropriação mensal do décimo terceiro",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "A folha mensal de uma empresa é de R$ 24.000,00. Desde janeiro, com os mesmos empregados e salários, a empresa apropria todo mês 1/12 do décimo terceiro. Sem considerar encargos e sem nenhum pagamento, o décimo terceiro registrado no passivo em 30 de setembro é de",
    "alternativas": [
      "R$ 2.000,00.",
      "R$ 6.000,00.",
      "R$ 18.000,00.",
      "R$ 24.000,00.",
      "R$ 216.000,00."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "em 30 de setembro",
    "cognitivo": {
      "motivo": "Usa um mês no meio do ano para separar o já apropriado do que falta.",
      "palavraCritica": "em 30 de setembro"
    },
    "comentario": {
      "resolucao": "C. Cada mês acrescenta 24.000 ÷ 12 = R$ 2.000,00. Em nove meses, são R$ 18.000,00.\n\nAlternativa por alternativa:\nA) Errada: É a parcela de um só mês.\nB) Errada: É o que falta apropriar de outubro a dezembro.\nC) Certa: 2.000 × 9 meses.\nD) Errada: É o total do ano, só atingido em dezembro.\nE) Errada: Soma nove folhas inteiras, sem dividir por 12.",
      "fundamento": "Lei nº 6.404/1976, art. 177: a escrituração deve \"registrar as mutações patrimoniais segundo o regime de competência\".",
      "macete": "Um doze avos por mês trabalhado.",
      "erroComum": "Registrar o décimo terceiro só quando ele é pago.",
      "comoBancaPensa": "Usa um mês no meio do ano para separar o já apropriado do que falta."
    }
  },
  {
    "id": "PCPE-71617",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Folha de pagamento",
    "subassunto": "Salário pago no mês seguinte",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Uma empresa paga os salários no quinto dia útil do mês seguinte ao trabalhado. Os salários de dezembro serão pagos em janeiro. No balanço de 31 de dezembro, esses salários aparecem como",
    "alternativas": [
      "despesa antecipada, no ativo.",
      "obrigação, no passivo.",
      "reserva de lucros, no patrimônio líquido.",
      "adiantamento a empregados, no ativo.",
      "despesa a reconhecer em janeiro, sem registro."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "pagos em janeiro",
    "cognitivo": {
      "motivo": "Opõe a data do trabalho à data do pagamento.",
      "palavraCritica": "pagos em janeiro"
    },
    "comentario": {
      "resolucao": "B. O trabalho foi prestado em dezembro. A despesa é desse mês, e o valor ainda não pago é obrigação.\n\nAlternativa por alternativa:\nA) Errada: Seria despesa antecipada se a empresa tivesse pago antes do trabalho.\nB) Certa: A empresa já deve os salários em 31 de dezembro.\nC) Errada: É dívida com empregados, não lucro guardado na empresa.\nD) Errada: Nada foi adiantado aos empregados.\nE) Errada: Adota o regime de caixa.",
      "fundamento": "Lei nº 6.404/1976, art. 177: a escrituração deve \"registrar as mutações patrimoniais segundo o regime de competência\". Pelo art. 180, as obrigações vão para o passivo circulante \"quando se vencerem no exercício seguinte\".",
      "macete": "Trabalhou e não recebeu: salários a pagar.",
      "erroComum": "Adiar a despesa para o mês do pagamento.",
      "comoBancaPensa": "Opõe a data do trabalho à data do pagamento."
    }
  },
  {
    "id": "PCPE-71618",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Despesas e receitas antecipadas",
    "subassunto": "Classificação de despesa antecipada plurianual",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "Em 1º de julho, uma empresa pagou R$ 36.000,00 por um seguro com vigência de 24 meses a partir dessa data. O exercício social coincide com o ano civil. No balanço de 31 de dezembro do mesmo ano, os valores do seguro no ativo circulante e no ativo não circulante são, respectivamente,",
    "alternativas": [
      "R$ 18.000,00 e R$ 9.000,00.",
      "R$ 27.000,00 e R$ 0,00.",
      "R$ 9.000,00 e R$ 18.000,00.",
      "R$ 18.000,00 e R$ 18.000,00.",
      "R$ 36.000,00 e R$ 0,00."
    ],
    "gabarito": "A",
    "pegadinha": "troca-numerica",
    "palavraChave": "24 meses",
    "cognitivo": {
      "motivo": "Exige dois passos: baixar o tempo consumido e dividir o saldo.",
      "palavraCritica": "24 meses"
    },
    "comentario": {
      "resolucao": "A. O seguro custa R$ 1.500,00 por mês. Passados seis meses, restam 18: doze no exercício seguinte (R$ 18.000,00) e seis depois dele (R$ 9.000,00).\n\nAlternativa por alternativa:\nA) Certa: 12 meses no circulante e 6 no não circulante.\nB) Errada: O saldo está certo, mas a parte que passa do exercício seguinte não é circulante.\nC) Errada: Inverte os dois grupos.\nD) Errada: Divide o valor pago ao meio e esquece os seis meses já consumidos.\nE) Errada: Ignora a despesa do ano e o prazo.",
      "fundamento": "Lei nº 6.404/1976, art. 179: no circulante, \"as aplicações de recursos em despesas do exercício seguinte\" (inciso I); no realizável a longo prazo, \"os direitos realizáveis após o término do exercício seguinte\" (inciso II).",
      "macete": "Primeiro tire o que já passou. Depois separe doze meses.",
      "erroComum": "Deixar todo o saldo no circulante.",
      "comoBancaPensa": "Exige dois passos: baixar o tempo consumido e dividir o saldo."
    }
  },
  {
    "id": "PCPE-71619",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Despesas e receitas antecipadas",
    "subassunto": "Aluguel pago antecipadamente",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Em dezembro, uma empresa pagou, em dinheiro, o aluguel de janeiro do imóvel que ocupa. Em dezembro, esse pagamento",
    "alternativas": [
      "reduz o ativo e o passivo.",
      "reduz o ativo e o patrimônio líquido.",
      "aumenta o ativo e o passivo.",
      "aumenta o passivo e reduz o ativo.",
      "mantém o ativo e o patrimônio líquido."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "o aluguel de janeiro",
    "cognitivo": {
      "motivo": "Pede o efeito no patrimônio, e não o nome da conta.",
      "palavraCritica": "o aluguel de janeiro"
    },
    "comentario": {
      "resolucao": "E. O dinheiro sai do caixa e vira despesa antecipada, também no ativo. A despesa só afeta o resultado em janeiro.\n\nAlternativa por alternativa:\nA) Errada: Não havia aluguel de janeiro registrado como dívida.\nB) Errada: A despesa é de janeiro, mês em que o imóvel será usado.\nC) Errada: O pagamento à vista não cria obrigação.\nD) Errada: Nada passou a ser devido.\nE) Certa: Troca caixa por aluguel antecipado, dentro do ativo.",
      "fundamento": "Lei nº 6.404/1976, art. 179, I: classificam-se no ativo circulante \"as aplicações de recursos em despesas do exercício seguinte\".",
      "macete": "Pagou antes de usar: troca de ativo por ativo.",
      "erroComum": "Lançar a despesa no mês do pagamento.",
      "comoBancaPensa": "Pede o efeito no patrimônio, e não o nome da conta."
    }
  },
  {
    "id": "PCPE-71620",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Despesas e receitas antecipadas",
    "subassunto": "Assinatura recebida antecipadamente",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "Em 1º de novembro, uma editora recebeu R$ 2.400,00 por uma assinatura de doze meses, com uma edição entregue por mês desde novembro. No resultado do ano do recebimento, a receita dessa assinatura é de",
    "alternativas": [
      "R$ 200,00.",
      "R$ 400,00.",
      "R$ 1.200,00.",
      "R$ 2.000,00.",
      "R$ 2.400,00."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "entregue por mês",
    "cognitivo": {
      "motivo": "Oferece o saldo do passivo como se fosse a receita.",
      "palavraCritica": "entregue por mês"
    },
    "comentario": {
      "resolucao": "B. Cada edição vale R$ 200,00. Em novembro e dezembro, foram entregues duas: R$ 400,00 de receita.\n\nAlternativa por alternativa:\nA) Errada: Conta só uma edição entregue.\nB) Certa: 2.400 ÷ 12 × 2 edições.\nC) Errada: Divide o valor ao meio, sem relação com as entregas.\nD) Errada: É o saldo do passivo, relativo às dez edições a entregar.\nE) Errada: Reconhece tudo no recebimento.",
      "fundamento": "Lei nº 6.404/1976, art. 187, § 1º, \"a\": computam-se \"as receitas e os rendimentos ganhos no período, independentemente da sua realização em moeda\".",
      "macete": "Receita acompanha a entrega, não o recebimento.",
      "erroComum": "Reconhecer como receita todo o valor recebido.",
      "comoBancaPensa": "Oferece o saldo do passivo como se fosse a receita."
    }
  },
  {
    "id": "PCPE-71621",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Estoques",
    "subassunto": "Custo das vendas pelo PEPS",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "Uma empresa tinha em estoque 100 unidades de um produto, ao custo de R$ 10,00 cada. Comprou mais 200 unidades a R$ 13,00 cada e, depois, vendeu 150 unidades. Pelo critério PEPS, o custo das mercadorias vendidas é de",
    "alternativas": [
      "R$ 1.500,00.",
      "R$ 1.650,00.",
      "R$ 1.800,00.",
      "R$ 1.950,00.",
      "R$ 3.600,00."
    ],
    "gabarito": "B",
    "pegadinha": "troca-numerica",
    "palavraChave": "PEPS",
    "cognitivo": {
      "motivo": "Cada distrator é o resultado de outro critério.",
      "palavraCritica": "PEPS"
    },
    "comentario": {
      "resolucao": "B. Saem primeiro as 100 unidades de R$ 10,00 e, depois, 50 de R$ 13,00: 1.000 + 650 = R$ 1.650,00.\n\nAlternativa por alternativa:\nA) Errada: Aplica R$ 10,00 às 150 unidades, mas só havia 100 a esse custo.\nB) Certa: 100 × 10 + 50 × 13.\nC) Errada: É o resultado pelo custo médio, de R$ 12,00.\nD) Errada: Aplica R$ 13,00 às 150 unidades, como se saíssem primeiro as últimas compradas.\nE) Errada: É o custo de todo o estoque disponível.",
      "fundamento": "NBC TG 16 (CPC 16), item 25: o custo deve ser atribuído \"pelo uso do critério Primeiro a Entrar, Primeiro a Sair (PEPS) ou pelo critério do custo médio ponderado\".",
      "macete": "PEPS: esgote o lote antigo antes de tocar no novo.",
      "erroComum": "Usar um único custo para todas as unidades vendidas.",
      "comoBancaPensa": "Cada distrator é o resultado de outro critério."
    }
  },
  {
    "id": "PCPE-71622",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Estoques",
    "subassunto": "PEPS e custo médio com preços em alta",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Os preços de compra de uma mercadoria subiram durante todo o período. Em comparação com o custo médio ponderado, o uso do PEPS resulta em",
    "alternativas": [
      "maior custo das vendas e maior lucro bruto.",
      "maior custo das vendas e menor lucro bruto.",
      "menor custo das vendas e menor estoque final.",
      "menor custo das vendas e maior lucro bruto.",
      "menor lucro bruto e maior estoque final."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "subiram",
    "cognitivo": {
      "motivo": "Cobra a consequência do critério, sem números.",
      "palavraCritica": "subiram"
    },
    "comentario": {
      "resolucao": "D. No PEPS, saem primeiro as unidades antigas, mais baratas. O custo das vendas é menor, e o lucro bruto é maior.\n\nAlternativa por alternativa:\nA) Errada: Com a mesma receita, custo maior reduz o lucro.\nB) Errada: Seria o efeito com preços em queda.\nC) Errada: As unidades mais caras ficam no estoque final, que é maior.\nD) Certa: Saem os custos antigos, mais baixos.\nE) Errada: O estoque final é maior, mas o lucro também.",
      "fundamento": "NBC TG 16 (CPC 16), item 25, admite o PEPS e o custo médio ponderado: \"A entidade deve usar o mesmo critério de custeio para todos os estoques que tenham natureza e uso semelhantes\".",
      "macete": "Preço subindo, PEPS: vende o barato, guarda o caro, lucra mais.",
      "erroComum": "Associar preço em alta a custo das vendas maior.",
      "comoBancaPensa": "Cobra a consequência do critério, sem números."
    }
  },
  {
    "id": "PCPE-71623",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Operações diversas",
    "subassunto": "Variação cambial até o recebimento",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "Uma empresa vendeu a prazo a um cliente no exterior por US$ 8.000,00, com o dólar a R$ 5,10. No fechamento do balanço, o dólar valia R$ 5,00, e o ajuste foi feito. No ano seguinte, o cliente pagou com o dólar a R$ 5,15. A variação cambial do ano do recebimento é",
    "alternativas": [
      "despesa de R$ 1.200,00.",
      "receita de R$ 400,00.",
      "despesa de R$ 800,00.",
      "receita de R$ 1.200,00.",
      "receita de R$ 41.200,00."
    ],
    "gabarito": "D",
    "pegadinha": "troca-numerica",
    "palavraChave": "do ano do recebimento",
    "cognitivo": {
      "motivo": "Dá três cotações, e só duas entram na conta.",
      "palavraCritica": "do ano do recebimento"
    },
    "comentario": {
      "resolucao": "D. O direito estava no balanço por R$ 40.000,00 e rendeu R$ 41.200,00. A diferença de R$ 1.200,00 é receita do ano do recebimento.\n\nAlternativa por alternativa:\nA) Errada: O valor está certo, mas o dólar subiu desde o balanço, e quem tem a receber ganha.\nB) Errada: Compara o recebimento com a data da venda e ignora o ajuste do balanço.\nC) Errada: É a variação do ano da venda, já reconhecida no balanço.\nD) Certa: 8.000 × (5,15 − 5,00).\nE) Errada: É todo o valor recebido, e não a variação.",
      "fundamento": "NBC TG 02 (CPC 02), item 28: as variações cambiais da liquidação de itens monetários por taxas diferentes das usadas \"em demonstrações contábeis anteriores, devem ser reconhecidas na demonstração do resultado no período em que surgirem\". A variação de cada ano parte do último valor registrado.",
      "macete": "Compare sempre com o último câmbio registrado.",
      "erroComum": "Voltar ao câmbio da venda depois de o balanço ter ajustado o saldo.",
      "comoBancaPensa": "Dá três cotações, e só duas entram na conta."
    }
  },
  {
    "id": "PCPE-71624",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Operações diversas",
    "subassunto": "Baixa de bem sem venda",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "Uma empresa retirou de uso e descartou, sem receber nada, uma máquina que custou R$ 40.000,00 e tinha depreciação acumulada de R$ 34.000,00. Na baixa, a empresa reconhece",
    "alternativas": [
      "ganho de R$ 6.000,00.",
      "ganho de R$ 34.000,00.",
      "perda de R$ 6.000,00.",
      "perda de R$ 34.000,00.",
      "perda de R$ 40.000,00."
    ],
    "gabarito": "C",
    "pegadinha": "troca-numerica",
    "palavraChave": "sem receber nada",
    "cognitivo": {
      "motivo": "Retira o preço de venda da conta habitual.",
      "palavraCritica": "sem receber nada"
    },
    "comentario": {
      "resolucao": "C. O valor contábil era 40.000 − 34.000 = R$ 6.000,00. Sem valor recebido, tudo isso é perda.\n\nAlternativa por alternativa:\nA) Errada: Não houve recebimento que gerasse ganho.\nB) Errada: A depreciação acumulada já foi despesa. Sua baixa não é ganho.\nC) Certa: Valor contábil de R$ 6.000,00 menos zero recebido.\nD) Errada: Esse valor já passou pelo resultado como depreciação.\nE) Errada: Ignora a depreciação já reconhecida.",
      "fundamento": "Lei nº 6.404/1976, art. 183, V: o imobilizado é avaliado \"pelo custo de aquisição, deduzido do saldo da respectiva conta de depreciação, amortização ou exaustão\".",
      "macete": "Resultado da baixa = valor recebido − valor contábil.",
      "erroComum": "Lançar como perda o custo original inteiro.",
      "comoBancaPensa": "Retira o preço de venda da conta habitual."
    }
  },
  {
    "id": "PCPE-71625",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Livros contábeis e balancete",
    "subassunto": "Saldo de conta no balancete",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 1,
    "tempoIdealSeg": 120,
    "probReaparecer": 0.65,
    "enunciado": "No início do mês, a conta fornecedores tinha saldo credor de R$ 9.000,00. No mês, recebeu débitos de R$ 6.000,00 e créditos de R$ 4.000,00. No balancete de verificação do fim do mês, a conta aparece com saldo",
    "alternativas": [
      "devedor de R$ 2.000,00.",
      "credor de R$ 2.000,00.",
      "devedor de R$ 7.000,00.",
      "credor de R$ 11.000,00.",
      "credor de R$ 7.000,00."
    ],
    "gabarito": "E",
    "pegadinha": "troca-numerica",
    "palavraChave": "saldo credor",
    "cognitivo": {
      "motivo": "Varia separadamente o valor e a natureza do saldo.",
      "palavraCritica": "saldo credor"
    },
    "comentario": {
      "resolucao": "E. Em conta credora, os créditos somam e os débitos subtraem: 9.000 + 4.000 − 6.000 = R$ 7.000,00.\n\nAlternativa por alternativa:\nA) Errada: É só a diferença entre os débitos e os créditos do mês, sem o saldo inicial.\nB) Errada: É a diferença do mês, com a natureza trocada e sem o saldo inicial.\nC) Errada: O valor está certo, mas os créditos superam os débitos.\nD) Errada: Soma os débitos e subtrai os créditos.\nE) Certa: Os créditos, com o saldo inicial, somam 13.000 e superam os 6.000 de débitos.",
      "fundamento": "O balancete relaciona as contas com os seus saldos, devedores ou credores. Fornecedores é conta de passivo: aumenta por crédito e diminui por débito.",
      "macete": "Passivo: crédito soma, débito subtrai.",
      "erroComum": "Esquecer o saldo inicial.",
      "comoBancaPensa": "Varia separadamente o valor e a natureza do saldo."
    }
  },
  {
    "id": "PCPE-71626",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Conceitos contábeis",
    "subassunto": "Representação fidedigna",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "De acordo com a NBC TG Estrutura Conceitual, para ser representação perfeitamente fidedigna, a informação contábil deve ser",
    "alternativas": [
      "completa, conservadora e verificável.",
      "tempestiva, neutra e comparável.",
      "exata, imutável e isenta de erros.",
      "relevante, comparável e compreensível.",
      "completa, neutra e isenta de erros."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "fidedigna",
    "cognitivo": {
      "motivo": "Mistura os três atributos com as características de melhoria.",
      "palavraCritica": "fidedigna"
    },
    "comentario": {
      "resolucao": "E. A representação fidedigna tem três atributos: ser completa, neutra e isenta de erros.\n\nAlternativa por alternativa:\nA) Errada: Ser conservadora fere a neutralidade, e a verificação é característica de melhoria.\nB) Errada: Só a neutralidade é atributo da representação fidedigna.\nC) Errada: Isenta de erros não quer dizer exata em tudo: estimativas são admitidas.\nD) Errada: A relevância é outra característica fundamental, e as demais são de melhoria.\nE) Certa: São os três atributos previstos na norma.",
      "fundamento": "NBC TG Estrutura Conceitual (CPC 00), item 2.13: \"Para ser representação perfeitamente fidedigna, a representação tem três características. Ela é completa, neutra e isenta de erros.\"",
      "macete": "Fiel é CNI: Completa, Neutra, Isenta de erros.",
      "erroComum": "Trocar neutralidade por conservadorismo.",
      "comoBancaPensa": "Mistura os três atributos com as características de melhoria."
    }
  },
  {
    "id": "PCPE-71627",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Conceitos contábeis",
    "subassunto": "Reconhecimento de passivo",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Em dezembro, a diretoria de uma empresa decidiu comprar uma máquina em março do ano seguinte. Nenhum contrato foi assinado, e nada foi pago. De acordo com a NBC TG Estrutura Conceitual, no balanço de 31 de dezembro, a empresa",
    "alternativas": [
      "não reconhece ativo nem passivo.",
      "reconhece um ativo e um passivo.",
      "reconhece só um passivo.",
      "reconhece só um ativo.",
      "reconhece uma despesa e um passivo."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "decidiu comprar",
    "cognitivo": {
      "motivo": "Apresenta uma decisão formal da diretoria como se fosse obrigação.",
      "palavraCritica": "decidiu comprar"
    },
    "comentario": {
      "resolucao": "A. A intenção de comprar não cria obrigação presente nem dá à empresa o controle da máquina.\n\nAlternativa por alternativa:\nA) Certa: Falta a obrigação presente e falta o recurso controlado.\nB) Errada: A decisão interna não obriga a empresa perante ninguém.\nC) Errada: Sem contrato, a empresa ainda pode desistir. Não há obrigação.\nD) Errada: A empresa não controla a máquina.\nE) Errada: Não houve consumo de recurso nem dívida.",
      "fundamento": "NBC TG Estrutura Conceitual (CPC 00), item 4.26: \"Passivo é uma obrigação presente da entidade de transferir um recurso econômico como resultado de eventos passados\".",
      "macete": "Plano não é passivo.",
      "erroComum": "Registrar como dívida uma compra apenas planejada.",
      "comoBancaPensa": "Apresenta uma decisão formal da diretoria como se fosse obrigação."
    }
  },
  {
    "id": "PCPE-71628",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Conceitos contábeis",
    "subassunto": "Compensação de ativos e passivos",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Uma empresa tem R$ 30.000,00 a receber de um cliente e R$ 12.000,00 a pagar a um fornecedor, sem relação entre as duas operações. De acordo com as Normas Brasileiras de Contabilidade, o balanço patrimonial deve apresentar",
    "alternativas": [
      "ativo de R$ 18.000,00, pelo valor líquido.",
      "ativo de R$ 42.000,00, pela soma dos valores.",
      "passivo de R$ 12.000,00, com o direito só em nota explicativa.",
      "ativo de R$ 30.000,00, com a dívida só em nota explicativa.",
      "ativo de R$ 30.000,00 e passivo de R$ 12.000,00."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "sem relação entre as duas operações",
    "cognitivo": {
      "motivo": "O valor líquido parece mais simples e atrai quem não conhece a regra.",
      "palavraCritica": "sem relação entre as duas operações"
    },
    "comentario": {
      "resolucao": "E. Direito e obrigação são apresentados separadamente. Compensar um com o outro esconderia a dívida.\n\nAlternativa por alternativa:\nA) Errada: A compensação só cabe quando uma norma a exige ou permite.\nB) Errada: A dívida não é ativo.\nC) Errada: O direito também deve estar no balanço.\nD) Errada: A obrigação deve estar no passivo.\nE) Certa: Cada valor aparece no seu grupo.",
      "fundamento": "NBC TG 26 (CPC 26), item 32: \"A entidade não deve compensar ativos e passivos ou receitas e despesas, a menos que a compensação seja exigida ou permitida\".",
      "macete": "Direito de um lado, dívida do outro.",
      "erroComum": "Apresentar só a diferença entre os dois valores.",
      "comoBancaPensa": "O valor líquido parece mais simples e atrai quem não conhece a regra."
    }
  },
  {
    "id": "PCPE-71629",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Estoques",
    "subassunto": "Gastos fora do custo do estoque",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 3,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "Uma loja comprou mercadorias prontas para revenda. De acordo com a NBC TG 16, deve ser reconhecido como despesa do período, e não como custo do estoque, o gasto com",
    "alternativas": [
      "armazenagem das mercadorias à espera de venda.",
      "frete para levar as mercadorias até a loja.",
      "seguro do transporte na compra.",
      "imposto de importação das mercadorias.",
      "manuseio na chegada das mercadorias."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "despesa do período",
    "cognitivo": {
      "motivo": "Reúne quatro gastos da compra e um posterior a ela.",
      "palavraCritica": "despesa do período"
    },
    "comentario": {
      "resolucao": "A. A armazenagem de mercadoria pronta não contribui para colocá-la no local e na condição de venda. É despesa do período.\n\nAlternativa por alternativa:\nA) Certa: Só entraria no custo se fosse necessária entre fases de produção.\nB) Errada: O transporte da compra integra o custo de aquisição.\nC) Errada: O seguro do transporte integra o custo de aquisição.\nD) Errada: O imposto de importação integra o custo de aquisição.\nE) Errada: O manuseio ligado à aquisição integra o custo.",
      "fundamento": "NBC TG 16 (CPC 16), item 16, \"b\": são despesa do período os \"gastos com armazenamento, a menos que sejam necessários ao processo produtivo entre uma e outra fase de produção\". O item 11 inclui no custo transporte, seguro, manuseio e impostos de importação.",
      "macete": "Trazer até a loja é custo. Guardar é despesa.",
      "erroComum": "Incluir no custo todo gasto ligado à mercadoria.",
      "comoBancaPensa": "Reúne quatro gastos da compra e um posterior a ela."
    }
  },
  {
    "id": "PCPE-71630",
    "disciplina": "Contabilidade e Análise Financeira",
    "assunto": "Conceitos contábeis",
    "subassunto": "Regime de competência nas demonstrações",
    "concurso": "PCPE",
    "cargo": [
      "Agente"
    ],
    "ano": 2026,
    "origem": "Item inédito 2026; gabarito conferido; comentário QuestLab",
    "tipo": "ME",
    "dificuldade": 2,
    "tempoIdealSeg": 90,
    "probReaparecer": 0.65,
    "enunciado": "De acordo com as Normas Brasileiras de Contabilidade, a demonstração contábil que não é elaborada pelo regime de competência é",
    "alternativas": [
      "o balanço patrimonial.",
      "a demonstração do resultado.",
      "a demonstração do resultado abrangente.",
      "a demonstração das mutações do patrimônio líquido.",
      "a demonstração dos fluxos de caixa."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "não é elaborada",
    "cognitivo": {
      "motivo": "Pede a exceção em uma lista de demonstrações conhecidas.",
      "palavraCritica": "não é elaborada"
    },
    "comentario": {
      "resolucao": "E. A demonstração dos fluxos de caixa mostra entradas e saídas de dinheiro. As demais seguem a competência.\n\nAlternativa por alternativa:\nA) Errada: Registra direitos e obrigações ainda não recebidos ou pagos.\nB) Errada: Reconhece receitas e despesas quando ocorrem.\nC) Errada: Também segue a competência.\nD) Errada: Parte do resultado, apurado por competência.\nE) Certa: É a exceção expressa na norma.",
      "fundamento": "NBC TG 26 (CPC 26), item 27: as demonstrações são elaboradas, \"exceto para a demonstração dos fluxos de caixa, utilizando-se do regime de competência\".",
      "macete": "Fluxo de caixa segue o caixa.",
      "erroComum": "Estender a competência a todas as demonstrações.",
      "comoBancaPensa": "Pede a exceção em uma lista de demonstrações conhecidas."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE486);
