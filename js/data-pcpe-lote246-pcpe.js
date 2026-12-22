/* QuestLab v2 · PC-PE · Lote 246 · Raciocínio Lógico
   Banca e ano por questão. Comentários QuestLab. */

const QUESTOES_PCPE_LOTE246 = [
  {
    "id": "PCPE-60162",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Leis de De Morgan",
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
    "enunciado": "Considere a seguinte afirmação:\n\nO policial realiza patrulhamento ostensivo e segue os protocolos de segurança, ou eles não devem prosseguir com a operação.\n\nA alternativa que apresenta a negação lógica dessa afirmação é:",
    "alternativas": [
      "O policial realiza patrulhamento ostensivo e segue os protocolos de segurança, e eles devem prosseguir com a operação.",
      "O policial não realiza patrulhamento ostensivo ou não segue os protocolos de segurança, e eles devem prosseguir com a operação.",
      "Se o policial realiza patrulhamento ostensivo, então segue os protocolos de segurança e eles não devem prosseguir com a operação.",
      "O policial realiza patrulhamento ostensivo ou segue os protocolos de segurança, e eles devem prosseguir com a operação.",
      "Se eles devem prosseguir com a operação e o policial não realiza patrulhamento ostensivo, então segue os protocolos de segurança."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "negação lógica dessa afirmação",
    "cognitivo": {
      "motivo": "A questão encadeia duas regras diferentes. A troca do ou externo por e vem antes da troca do e interno por ou.",
      "palavraCritica": "negação lógica dessa afirmação"
    },
    "comentario": {
      "resolucao": "B. No modelo proposicional do exercício, P indica patrulhar, S indica seguir os protocolos e R significa que devem prosseguir. A frase é (P ∧ S) ∨ ¬R. Para torná-la falsa, as duas partes do ou devem ser falsas. Isso exige que pelo menos uma condição do primeiro bloco falhe e que R seja verdadeira.\n\nAlternativa por alternativa:\nA) Errada: A opção exige que P e S sejam verdadeiras. Assim, o primeiro bloco da frase inicial fica verdadeiro, o que impede que ela seja falsa.\nB) Certa: A disjunção entre as falhas é ¬(P ∧ S), e a afirmação de que devem prosseguir nega a segunda parte da disjunção original.\nC) Errada: A redação propõe outra condicional. Se P for falsa, essa condicional vale mesmo quando não devem prosseguir e a frase original está verdadeira.\nD) Errada: A disjunção P ∨ S pode ser verdadeira quando os dois fatos ocorrem, caso em que a frase inicial também é verdadeira.\nE) Errada: A condicional pode ser verdadeira por ter antecedente falso, inclusive se não devem prosseguir. Nesse caso, a frase inicial é verdadeira e sua negação é falsa.",
      "fundamento": "Duas aplicações sucessivas das leis de De Morgan\n\nA negação externa dá ¬[(P ∧ S) ∨ ¬R] = ¬(P ∧ S) ∧ R. A negação interna dá (¬P ∨ ¬S) ∧ R. Por exemplo, se há patrulhamento sem observância dos protocolos e devem prosseguir, a frase inicial é falsa e a negação é verdadeira.",
      "macete": "Marque os parênteses antes de trocar conectivos. O primeiro ou da resposta fica dentro do bloco que reúne as falhas de patrulhamento ou de protocolo.",
      "erroComum": "Negar apenas a primeira parte deixa a proposição original verdadeira sempre que não devem prosseguir.",
      "comoBancaPensa": "A questão encadeia duas regras diferentes. A troca do ou externo por e vem antes da troca do e interno por ou."
    }
  },
  {
    "id": "PCPE-65752",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Negação de quantificadores e conectivos",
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
    "enunciado": "Durante uma operação policial, o comandante estabeleceu a seguinte condição para o encerramento das atividades:\n\n“Todos os relatórios foram entregues e (pelo menos uma das equipes concluiu a vistoria ou o sistema de comunicação permaneceu funcionando durante toda a operação).”\n\nConsidere que a expressão “ou” tenha sentido inclusivo. A negação lógica da proposição apresentada é:",
    "alternativas": [
      "Nenhum relatório foi entregue e nenhuma equipe concluiu a vistoria e o sistema de comunicação não permaneceu funcionando durante toda a operação.",
      "Pelo menos um relatório não foi entregue ou (nenhuma equipe concluiu a vistoria e o sistema de comunicação não permaneceu funcionando durante toda a operação).",
      "Pelo menos um relatório não foi entregue e (nenhuma equipe concluiu a vistoria ou o sistema de comunicação não permaneceu funcionando durante toda a operação).",
      "Todos os relatórios não foram entregues ou pelo menos uma equipe não concluiu a vistoria ou o sistema de comunicação não permaneceu funcionando durante toda a operação.",
      "Pelo menos um relatório não foi entregue e (nenhuma equipe concluiu a vistoria e o sistema de comunicação não permaneceu funcionando durante toda a operação)."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "tenha sentido inclusivo",
    "cognitivo": {
      "motivo": "O item combina a negação de quantificadores com uma expressão entre parênteses. Começar pelo conectivo principal preserva o alcance de cada negação.",
      "palavraCritica": "tenha sentido inclusivo"
    },
    "comentario": {
      "resolucao": "B. Chame de R a entrega de todos os relatórios, de V a conclusão da vistoria por ao menos uma equipe e de C a comunicação durante toda a operação. A condição é R ∧ (V ∨ C). Ela falha se faltar algum relatório ou se falharem juntos a existência de vistoria concluída e o funcionamento contínuo.\n\nAlternativa por alternativa:\nA) Errada: Exigir falta de todos os relatórios e falha simultânea nos demais itens restringe demais a negação. Um único relatório faltante já derruba a condição.\nB) Certa: Mantém o ou externo entre relatório faltante e falha das duas alternativas do parêntese. Também troca pelo menos uma equipe pela negação correspondente, nenhuma equipe.\nC) Errada: O e externo torna obrigatória a falha dos relatórios. Já uma única falha no bloco das equipes e da comunicação pode deixar a disjunção original verdadeira.\nD) Errada: Nem todos entregues equivale a algum faltante. Além disso, uma equipe sem vistoria não nega a existência de outra equipe que a concluiu.\nE) Errada: A expressão contém falhas suficientes para negar a condição, mas as exige em excesso. Quando apenas R falha, a negação já vale.",
      "fundamento": "De Morgan e negação de universal e existencial\n\n¬[R ∧ (V ∨ C)] = ¬R ∨ (¬V ∧ ¬C). Negar uma universal afirmativa produz uma existencial negativa. Negar pelo menos uma vistoria concluída significa que não existe nenhuma equipe que concluiu a vistoria. Negar funcionamento durante toda a operação admite uma interrupção, sem exigir sistema inoperante o tempo todo.",
      "macete": "Teste os blocos separadamente. Um relatório faltante já basta. Se todos foram entregues, então verifique se vistoria e comunicação falharam juntas.",
      "erroComum": "Trocar “pelo menos uma concluiu” por “pelo menos uma não concluiu” permite que as duas frases sejam verdadeiras simultaneamente.",
      "comoBancaPensa": "O item combina a negação de quantificadores com uma expressão entre parênteses. Começar pelo conectivo principal preserva o alcance de cada negação."
    }
  },
  {
    "id": "PCPE-58081",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Negação de condicional com consequente disjuntivo",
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
    "enunciado": "Considere a seguinte proposição:\n\n“Se a equipe de patrulhamento foi acionada e a viatura está disponível, então houve registro de ocorrência no setor norte ou no setor sul.”\n\nA negação lógica dessa proposição é:",
    "alternativas": [
      "A equipe de patrulhamento foi acionada e a viatura está disponível, e não houve registro de ocorrência no setor norte nem no setor sul.",
      "A equipe de patrulhamento não foi acionada ou a viatura não está disponível, e houve registro de ocorrência no setor norte ou no setor sul.",
      "A equipe de patrulhamento foi acionada ou a viatura está disponível, e não houve registro de ocorrência no setor norte nem no setor sul.",
      "A equipe de patrulhamento foi acionada e a viatura está disponível, e houve registro de ocorrência no setor norte e no setor sul.",
      "A equipe de patrulhamento não foi acionada e a viatura não está disponível, e não houve registro de ocorrência no setor norte nem no setor sul."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "então houve registro de ocorrência",
    "cognitivo": {
      "motivo": "O conectivo no consequente serve para testar se o candidato sabe que negar uma disjunção exige negar os dois ramos.",
      "palavraCritica": "então houve registro de ocorrência"
    },
    "comentario": {
      "resolucao": "A. A condicional promete que, com equipe acionada e viatura disponível, haverá registro no norte ou no sul. Para contradizê-la, o cenário que ativa a promessa deve ocorrer inteiro e o resultado deve faltar inteiro. Portanto, ambas as condições iniciais valem e nenhum dos dois setores tem registro.\n\nAlternativa por alternativa:\nA) Certa: A alternativa mantém verdadeiros os dois fatos do antecedente e nega o registro nos dois setores. É o cenário que falsifica a condicional.\nB) Errada: A falha de uma condição antecedente torna a condicional verdadeira no modelo clássico. Além disso, a opção conserva o resultado que deveria ser negado.\nC) Errada: A troca de e por ou admite que apenas a equipe ou apenas a viatura satisfaça a condição, o que não ativa a promessa original.\nD) Errada: Se houver registro em ambos os setores, a disjunção do consequente estará verdadeira, com ou inclusivo. A condicional será satisfeita.\nE) Errada: Com as duas condições antecedentes falsas, a promessa condicional foi formulada para outro cenário. O resultado ausente não a contradiz.",
      "fundamento": "Negação da implicação material e da disjunção\n\nCom P para acionamento, V para disponibilidade, N para registro no norte e S para registro no sul, a expressão é (P ∧ V) → (N ∨ S). Sua negação é (P ∧ V) ∧ ¬(N ∨ S) = P ∧ V ∧ ¬N ∧ ¬S.",
      "macete": "Leia nem norte nem sul como dois fatos negativos ligados por e. Um registro em qualquer um já manteria o consequente verdadeiro.",
      "erroComum": "Negar cada parte da frase sem distinguir antecedente e consequente faz perder a única linha falsa da condicional.",
      "comoBancaPensa": "O conectivo no consequente serve para testar se o candidato sabe que negar uma disjunção exige negar os dois ramos."
    }
  },
  {
    "id": "PCPE-62898",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Falsificação de implicação composta",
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
    "enunciado": "Durante uma investigação policial, um delegado estabeleceu a seguinte proposição:\n\n“Se o suspeito estava no local do crime e a testemunha reconheceu seu rosto, então as câmeras registraram sua presença ou suas impressões digitais foram encontradas.”\n\nAssinale a alternativa que corresponde à negação lógica da proposição apresentada.",
    "alternativas": [
      "O suspeito não estava no local do crime ou a testemunha não reconheceu seu rosto, e as câmeras registraram sua presença ou suas impressões digitais foram encontradas.",
      "Se as câmeras não registraram a presença do suspeito e suas impressões digitais não foram encontradas, então o suspeito não estava no local do crime e a testemunha não reconheceu seu rosto.",
      "O suspeito estava no local do crime e a testemunha reconheceu seu rosto, e as câmeras não registraram sua presença e suas impressões digitais não foram encontradas.",
      "O suspeito estava no local do crime ou a testemunha reconheceu seu rosto, e as câmeras não registraram sua presença ou suas impressões digitais não foram encontradas.",
      "Se o suspeito estava no local do crime ou a testemunha reconheceu seu rosto, então as câmeras não registraram sua presença e suas impressões digitais não foram encontradas."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "corresponde à negação lógica",
    "cognitivo": {
      "motivo": "O item aproxima as alternativas alterando só e, ou ou se. Delimite a ordem das operações pelo então antes de ler as opções.",
      "palavraCritica": "corresponde à negação lógica"
    },
    "comentario": {
      "resolucao": "C. A afirmação é falsa quando há presença do suspeito e reconhecimento pela testemunha, porém nenhuma das evidências disjuntivas aparece. O caso satisfaz as duas condições antes de então e falha em obter qualquer um dos resultados depois de então.\n\nAlternativa por alternativa:\nA) Errada: A opção exige a falha de ao menos uma condição antecedente e conserva o resultado. Isso é compatível com a verdade da condicional original.\nB) Errada: A alternativa continua sendo uma condicional. Além disso, negar a presença e o reconhecimento juntos não equivale a negar a conjunção original.\nC) Certa: Preserva presença e reconhecimento e nega as duas evidências alternativas. O resultado é o único tipo de linha que torna a implicação falsa.\nD) Errada: A troca de e por ou no antecedente deixa faltar uma das condições. A disjunção final também permite que uma evidência seja confirmada.\nE) Errada: A frase formula outra promessa, com antecedente mais amplo e consequente negativo. A negação pedida descreve um cenário de falha diretamente.",
      "fundamento": "Implicação material · Antecedente verdadeiro e consequente falso\n\nSe P é presença, R é reconhecimento, C é registro por câmera e D é encontro de digitais, então ¬[(P ∧ R) → (C ∨ D)] = P ∧ R ∧ ¬C ∧ ¬D. Teste P = R = verdadeiro e C = D = falso. A frase inicial é falsa e a expressão encontrada é verdadeira.",
      "macete": "Faça quatro caixas na ordem do texto. Marque verdadeiro nas duas primeiras e falso nas duas que formam o resultado.",
      "erroComum": "Escolher uma condicional com os termos trocados pode produzir uma tentativa de contraposição, enquanto a pergunta pede a negação.",
      "comoBancaPensa": "O item aproxima as alternativas alterando só e, ou ou se. Delimite a ordem das operações pelo então antes de ler as opções."
    }
  },
  {
    "id": "PCPE-60161",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Lógica proposicional",
    "subassunto": "Contraposição de condicional",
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
    "enunciado": "Considere a seguinte afirmação:\n\nSe faço patrulhamento preventivo e não uso força excessiva, então a população confia na polícia.\n\nA equivalente lógica dessa afirmação é:",
    "alternativas": [
      "Se não faço patrulhamento preventivo e uso força excessiva, então a população não confia na polícia.",
      "Não faço patrulhamento preventivo e uso força excessiva ou a população confia na polícia.",
      "Se a população confia na polícia, então faço patrulhamento preventivo e não uso força excessiva.",
      "Faço patrulhamento preventivo ou não uso força excessiva e a população confia na polícia.",
      "Se a população não confia na polícia, então não faço patrulhamento preventivo ou uso força excessiva."
    ],
    "gabarito": "E",
    "pegadinha": "troca-conceito",
    "palavraChave": "equivalente lógica",
    "cognitivo": {
      "motivo": "A expressão equivalente pede conservar a tabela-verdade. A contrapositiva faz isso mesmo com uma negação já presente na frase de partida.",
      "palavraCritica": "equivalente lógica"
    },
    "comentario": {
      "resolucao": "E. A afirmação é (P ∧ ¬F) → C, em que F significa usar força excessiva e C significa confiança. Sua contrapositiva é ¬C → ¬(P ∧ ¬F). Aplicar De Morgan ao segundo bloco dá ¬C → (¬P ∨ F). Portanto, a falta de confiança implica a falha de ao menos uma das condições originais.\n\nAlternativa por alternativa:\nA) Errada: A opção conserva a direção e nega os blocos indevidamente. Sem patrulhamento e com força excessiva, a frase original permite que a confiança exista.\nB) Errada: A forma disjuntiva equivalente seria ¬P ∨ F ∨ C. A alternativa reúne ¬P e F com e e exige os dois para permitir o caso sem confiança.\nC) Errada: Essa é a recíproca. A confiança pode ser verdadeira mesmo quando as condições do antecedente original não ocorrem.\nD) Errada: Se P for falsa, F verdadeira e C falsa, a frase original é verdadeira por ter antecedente falso. A combinação proposta é falsa nesse mesmo cenário.\nE) Certa: Inverte os blocos e os nega. O e do antecedente original vira ou na negação, e não usar força excessiva passa a usar.",
      "fundamento": "Contraposição e leis de De Morgan\n\nA → B equivale a ¬B → ¬A e também a ¬A ∨ B. Aqui A = P ∧ ¬F, de modo que ¬A = ¬P ∨ F. Por exemplo, se não há patrulhamento e também não há força excessiva nem confiança, a condicional e a contrapositiva permanecem verdadeiras.",
      "macete": "Troque os blocos de posição antes de desenvolver as negações. Isso ajuda a distinguir contrapositiva, recíproca e negação da frase.",
      "erroComum": "Negar o e mantendo e cria uma condição mais forte. Basta uma das falhas do bloco antecedente para torná-lo falso.",
      "comoBancaPensa": "A expressão equivalente pede conservar a tabela-verdade. A contrapositiva faz isso mesmo com uma negação já presente na frase de partida."
    }
  },
  {
    "id": "PCPE-53325",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Quantificadores",
    "subassunto": "Negação de universal afirmativa",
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
    "enunciado": "Qual é a negativa da proposição a seguir?\n\n“Todos os estudantes de engenharia gostam de matemática.”.",
    "alternativas": [
      "Algum estudante de engenharia gosta de matemática.",
      "Nenhum estudante de engenharia gosta de matemática.",
      "Todos os estudantes de engenharia não gostam de matemática.",
      "Algum estudante de engenharia não gosta de matemática.",
      "Nenhum estudante de engenharia não gosta de matemática."
    ],
    "gabarito": "D",
    "pegadinha": "troca-conceito",
    "palavraChave": "Todos os estudantes de engenharia",
    "cognitivo": {
      "motivo": "As alternativas variam só o quantificador ou a presença de não. Procure a combinação que descreva um contraexemplo individual.",
      "palavraCritica": "Todos os estudantes de engenharia"
    },
    "comentario": {
      "resolucao": "D. A frase é universal no conjunto dos estudantes de engenharia. Um único estudante desse conjunto que não goste de matemática já é contraexemplo suficiente. A negação troca todos por algum e afirma a falta da propriedade para esse mesmo estudante.\n\nAlternativa por alternativa:\nA) Errada: É possível que algum estudante goste e todos os demais também gostem. Nessa situação, a opção e a frase original seriam verdadeiras.\nB) Errada: Nenhum gosta exige ausência completa da propriedade. Basta um estudante que não goste para falsificar todos gostam, independentemente dos outros.\nC) Errada: A leitura distributiva obriga que todos desgostem. Mesmo se a maioria gostar e apenas uma pessoa não gostar, a negação já é verdadeira.\nD) Certa: A existência de pelo menos um estudante de engenharia sem a propriedade é exatamente a falha da afirmação para todos.\nE) Errada: Nenhum estudante que não gosta significa ausência de contraexemplo, o que equivale à própria universal afirmativa.",
      "fundamento": "Dualidade entre quantificador universal e existencial\n\nNo domínio dos estudantes de engenharia, ¬∀x G(x) equivale a ∃x ¬G(x). Em um grupo com Ana e Rui, se Ana gosta de matemática e Rui não gosta, todos gostam é falsa, embora nenhum gosta também seja falsa.",
      "macete": "Imagine uma sala de cem pessoas. Noventa e nove podem satisfazer a afirmação. Uma exceção basta para derrubar a universal.",
      "erroComum": "Trocar todo por nenhum cria dois extremos que podem ser falsos ao mesmo tempo. Proposição e negação precisam sempre ter valores opostos.",
      "comoBancaPensa": "As alternativas variam só o quantificador ou a presença de não. Procure a combinação que descreva um contraexemplo individual."
    }
  },
  {
    "id": "PCPE-54441",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Quantificadores",
    "subassunto": "Contraexemplo a uma regra universal condicionada",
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
    "enunciado": "Considere verdadeira a afirmação:\n\n\"Todo policial que participou do Curso de Inteligência ou do Curso de Armamento e recebeu certificado foi aprovado na avaliação final.\"\n\nA negação lógica dessa afirmação é",
    "alternativas": [
      "Existe pelo menos um policial que participou do Curso de Inteligência ou do Curso de Armamento, recebeu certificado e não foi aprovado na avaliação final.",
      "Nenhum policial foi aprovado na avaliação final.",
      "Todo policial que recebeu certificado foi aprovado na avaliação final.",
      "Existe pelo menos um policial que participou do Curso de Inteligência e não recebeu certificado.",
      "Existe pelo menos um policial que foi aprovado na avaliação final e não participou de qualquer curso."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "recebeu certificado foi aprovado",
    "cognitivo": {
      "motivo": "A expressão “considere verdadeira” não muda a construção formal. O item pede a proposição que teria sempre valor lógico oposto.",
      "palavraCritica": "recebeu certificado foi aprovado"
    },
    "comentario": {
      "resolucao": "A. A leitura do gabarito aplica a regra ao policial que cursou pelo menos um dos dois cursos e recebeu certificado. Para contrariá-la, é preciso uma pessoa que satisfaça esses requisitos e ainda assim não tenha sido aprovada. Participação e certificado formam o antecedente e devem ficar preservados.\n\nAlternativa por alternativa:\nA) Certa: A alternativa apresenta pelo menos um policial elegível, com participação em curso e certificado, que falhou na avaliação. Esse é o contraexemplo à regra universal.\nB) Errada: É possível que todos os policiais elegíveis tenham sido aprovados, ou que ninguém seja elegível. A proposição sobre nenhum aprovado não descreve necessariamente uma violação.\nC) Errada: A frase amplia a regra para todos os certificados, mesmo sem a participação indicada. Ela continua universal e afirma aprovação, em vez de apresentar contraexemplo.\nD) Errada: O policial sem certificado está fora do antecedente. A ausência desse requisito torna seu resultado na avaliação irrelevante para negar a afirmação.\nE) Errada: Um aprovado sem curso pode coexistir com a regra. O enunciado não exige que aprovação seja exclusiva de quem cursou e recebeu certificado.\n\nAtenção: a frase admite duas leituras conforme os parênteses. O gabarito adota “(um curso ou outro) e certificado”.",
      "fundamento": "Negação de universal com implicação interna\n\nPara cada policial x, escreva [(I(x) ∨ A(x)) ∧ C(x)] → P(x). Negar o universal produz a existência de um x para o qual (I(x) ∨ A(x)) ∧ C(x) ∧ ¬P(x). A alternativa A é lida com o certificado exigido após o bloco dos dois cursos.",
      "macete": "Pergunte quem está sujeito à regra e o que foi prometido a esse grupo. O contraexemplo pertence ao grupo e fica sem o resultado.",
      "erroComum": "Negar também o certificado cria um caso fora da hipótese original. Ele não serve para contrariar o compromisso assumido para quem o recebeu.",
      "comoBancaPensa": "A expressão “considere verdadeira” não muda a construção formal. O item pede a proposição que teria sempre valor lógico oposto."
    }
  },
  {
    "id": "PCPE-54442",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Quantificadores",
    "subassunto": "Negação de universal com condições compostas",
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
    "enunciado": "Considere verdadeira a afirmação:\n\n\"Todo policial que participou do Curso de Inteligência e do Curso de Armamento ou que participou do Curso de Operações Especiais foi aprovado na avaliação psicológica e recebeu certificado.\"\n\nA negação lógica dessa afirmação é",
    "alternativas": [
      "Existe policial que participou do Curso de Inteligência e do Curso de Armamento ou do Curso de Operações Especiais e não foi aprovado na avaliação psicológica ou não recebeu certificado.",
      "Nenhum policial foi aprovado na avaliação psicológica nem recebeu certificado.",
      "Existe policial que participou apenas do Curso de Inteligência e não recebeu certificado.",
      "Todo policial que participou de algum dos cursos não foi aprovado na avaliação psicológica.",
      "Existe policial que recebeu certificado, mas não participou de qualquer curso."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "foi aprovado na avaliação psicológica e recebeu certificado",
    "cognitivo": {
      "motivo": "Esta é uma questão de escopo. A resposta esperada conserva o bloco de cursos inteiro e troca apenas a conjunção dos resultados por disjunção negativa.",
      "palavraCritica": "foi aprovado na avaliação psicológica e recebeu certificado"
    },
    "comentario": {
      "resolucao": "A. A regra vale para quem fez Inteligência e Armamento juntos ou fez Operações Especiais. Ela atribui a esse policial aprovação psicológica e certificado. Para contradizê-la, basta um policial de um desses caminhos que falhe em pelo menos um dos resultados. A alternativa A precisa ser lida com esses dois blocos.\n\nAlternativa por alternativa:\nA) Certa: Leia A como a existência de policial que fez (Inteligência e Armamento) ou Operações Especiais e que, adicionalmente, (não foi aprovado ou não recebeu certificado).\nB) Errada: Exigir ausência de aprovação e de certificado para todos é muito mais forte que encontrar um contraexemplo elegível com ao menos uma falha.\nC) Errada: Quem fez somente Inteligência não preenche nenhum caminho do antecedente e pode estar sem certificado sem violar a regra.\nD) Errada: O enunciado não inclui quem fez qualquer curso isolado e sua negação não exige reprovação de todos. Uma pessoa elegível sem certificado já bastaria.\nE) Errada: A regra não afirma que apenas os participantes dos cursos possam receber certificado. Uma pessoa certificada fora do grupo não constitui contraexemplo.",
      "fundamento": "Negação de universal, implicação e conjunção\n\nCom I, A e O para os cursos, P para aprovação e C para certificado, a negação é ∃x {[(I ∧ A) ∨ O] ∧ (¬P ∨ ¬C)}. Os parênteses explicitam o alcance dos conectivos que a alternativa deixa implícito. Uma pessoa de Operações Especiais que foi aprovada mas não obteve certificado é um exemplo suficiente.",
      "macete": "Faça dois blocos escritos. Primeiro, quais combinações de cursos qualificam a pessoa. Segundo, quais exigências do resultado podem falhar.",
      "erroComum": "Ler o último ou como permissão para escolher qualquer policial sem certificado apaga a condição de que a pessoa pertença a um dos grupos de cursos.",
      "comoBancaPensa": "Esta é uma questão de escopo. A resposta esperada conserva o bloco de cursos inteiro e troca apenas a conjunção dos resultados por disjunção negativa."
    }
  },
  {
    "id": "PCPE-56518",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Validade de argumentos",
    "subassunto": "Conclusão existencial e inclusão de conjuntos",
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
    "enunciado": "Considere o argumento:\n\nTodos os policiais do Batalhão de Choque concluíram o curso de Controle de Distúrbios.\nAlguns policiais do Batalhão de Choque participaram da Operação Sentinela.\n\nConclui-se necessariamente que:",
    "alternativas": [
      "todos os participantes da Operação Sentinela concluíram o curso.",
      "alguns policiais que participaram da Operação Sentinela concluíram o curso.",
      "nenhum policial da Operação Sentinela pertence ao Batalhão de Choque.",
      "todos os policiais que concluíram o curso participaram da Operação Sentinela.",
      "nenhum policial do Batalhão de Choque participou da Operação Sentinela."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "Conclui-se necessariamente",
    "cognitivo": {
      "motivo": "A conclusão existencial usa uma pessoa cuja existência já foi dada. O item testa se o candidato mantém essa testemunha sem generalizar.",
      "palavraCritica": "Conclui-se necessariamente"
    },
    "comentario": {
      "resolucao": "B. Todo integrante do Batalhão pertence ao conjunto dos concluintes do curso. Além disso, existe pelo menos um integrante do Batalhão na Operação Sentinela. A mesma pessoa pertence aos três conjuntos. Isso garante que alguns participantes da operação concluíram o curso, sem informar o que ocorreu com os participantes de fora do Batalhão.\n\nAlternativa por alternativa:\nA) Errada: A premissa universal tem como domínio os policiais do Batalhão. Ela não abrange todos os participantes da operação.\nB) Certa: A testemunha existencial da segunda premissa é policial do Batalhão, logo concluiu o curso e também participou da Operação Sentinela.\nC) Errada: A segunda premissa já estabelece a existência de policiais que pertencem à operação e ao Batalhão ao mesmo tempo.\nD) Errada: A premissa não determina que toda pessoa que concluiu o curso participou da operação. Pode haver concluintes que não foram mobilizados.\nE) Errada: A proposição contraria diretamente a afirmação de que houve ao menos um policial do Batalhão na operação.",
      "fundamento": "Instanciação existencial e aplicação de regra universal\n\nSe B é o conjunto do Batalhão, C o dos concluintes e S o dos participantes, temos B ⊆ C e B ∩ S ≠ ∅. Escolha uma pessoa em B ∩ S. Pela primeira premissa, ela também pertence a C, de modo que C ∩ S ≠ ∅.",
      "macete": "Marque uma pessoa na interseção de Batalhão e operação. A regra sobre todos os integrantes do Batalhão leva essa mesma marca ao conjunto de concluintes.",
      "erroComum": "Tratar alguns como todos extrapola a interseção demonstrada e faz desaparecer participantes que podem estar fora do Batalhão.",
      "comoBancaPensa": "A conclusão existencial usa uma pessoa cuja existência já foi dada. O item testa se o candidato mantém essa testemunha sem generalizar."
    }
  },
  {
    "id": "PCPE-53321",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Quantificadores",
    "subassunto": "Quantificadores em domínio finito",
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
    "enunciado": "Considerando como um conjunto universal de dados U = {-1, 0, 1}, analise as assertivas abaixo:\n\n∀x ∈ U, 2x + 1 < -2\n∀x ∈ U, 3x - 1 < 4\n∃x ∈ U, 2x - 2 ≥ 4\n\nQuais estão corretas?",
    "alternativas": [
      "Apenas II.",
      "Apenas I e II.",
      "Apenas I e III.",
      "Apenas II e III.",
      "I, II e III."
    ],
    "gabarito": "A",
    "pegadinha": "troca-conceito",
    "palavraChave": "Considerando como um conjunto universal",
    "cognitivo": {
      "motivo": "As desigualdades lineares são curtas e os símbolos são o foco. A resposta depende de reconhecer quando basta um valor e quando precisam valer todos.",
      "palavraCritica": "Considerando como um conjunto universal"
    },
    "comentario": {
      "resolucao": "A. Para x igual a −1, 0 e 1, a expressão de I vale −1, 1 e 3. Nenhum valor é menor que −2. Em II, os resultados são −4, −1 e 2, todos menores que 4. Em III, aparecem −4, −2 e 0, e nenhum é maior ou igual a 4. Assim, apenas II é verdadeira.\n\nAlternativa por alternativa:\nA) Certa: A segunda desigualdade vale nos três elementos e é a única verdadeira. I falha como universal e III carece de testemunha.\nB) Errada: II é verdadeira, mas I já é contrariada por x = −1, pois 2(−1) + 1 = −1 e −1 não é menor que −2.\nC) Errada: I é falsa. Em III, mesmo x = 1, que maximiza 2x − 2 em U, produz 0 e fica abaixo de 4.\nD) Errada: II vale para todo U. III é falsa porque não existe, entre os três valores permitidos, um que atinja 4.\nE) Errada: I e III não resistem à substituição direta. A faixa de I começa em −1 e a de III termina em 0.",
      "fundamento": "Teste de universais e existenciais em conjuntos finitos\n\nUm universal exige confirmar todos os valores e cai com um contraexemplo. Um existencial exige uma testemunha e é falso quando todos falham. Como as três funções são crescentes em U, o máximo é dado por x = 1. Em II ele vale 2, e em III vale 0.",
      "macete": "Escreva os três valores em ordem para cada expressão. Depois aplique o quantificador ao conjunto de resultados.",
      "erroComum": "Testar x = 3 para fazer III verdadeira usa um valor que não pertence a U. O domínio limita as testemunhas permitidas.",
      "comoBancaPensa": "As desigualdades lineares são curtas e os símbolos são o foco. A resposta depende de reconhecer quando basta um valor e quando precisam valer todos."
    }
  },
  {
    "id": "PCPE-54358",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Validade de argumentos",
    "subassunto": "Modus tollens em cadeia",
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
    "enunciado": "Durante uma operação, o comandante afirmou:\n\"Se a viatura Alfa concluir o patrulhamento, então a viatura Bravo fará o bloqueio.\"\nTambém é verdadeiro que:\n\"Se a viatura Bravo fizer o bloqueio, então a equipe de perícia será acionada.\"\nAo final da ocorrência, verificou-se que a equipe de perícia não foi acionada.\n\nÉ correto concluir que",
    "alternativas": [
      "a viatura Alfa concluiu o patrulhamento.",
      "a viatura Bravo realizou o bloqueio.",
      "a viatura Alfa não concluiu o patrulhamento.",
      "a viatura Alfa concluiu o patrulhamento e a Bravo não realizou o bloqueio.",
      "não é possível concluir qualquer informação."
    ],
    "gabarito": "C",
    "pegadinha": "troca-conceito",
    "palavraChave": "a equipe de perícia não foi acionada",
    "cognitivo": {
      "motivo": "O item informa o último termo como falso para permitir inferência de trás para frente, mantendo a direção original das condicionais.",
      "palavraCritica": "a equipe de perícia não foi acionada"
    },
    "comentario": {
      "resolucao": "C. Se A é a conclusão do patrulhamento, B é a realização do bloqueio e C é o acionamento da perícia, as premissas são A → B, B → C e ¬C. De B → C e ¬C, obtemos ¬B. De A → B e ¬B, obtemos ¬A. Logo, Alfa não concluiu o patrulhamento.\n\nAlternativa por alternativa:\nA) Errada: Se Alfa tivesse concluído, Bravo teria feito o bloqueio e então a perícia seria acionada. A hipótese contradiz o fato final.\nB) Errada: O bloqueio implicaria o acionamento da perícia pela segunda premissa. A falta de acionamento permite concluir que o bloqueio não ocorreu.\nC) Certa: A conclusão decorre de duas aplicações sucessivas de modus tollens, começando pela perícia não acionada.\nD) Errada: A parte sobre Bravo não ter bloqueado é correta. Porém, concluir o patrulhamento implicaria justamente o bloqueio que a opção nega.\nE) Errada: A ausência do último resultado permite retroceder pelas duas condicionais. É possível determinar a falsidade dos dois antecedentes.",
      "fundamento": "Modus tollens e transitividade da implicação\n\nA regra modus tollens usa P → Q junto de ¬Q para concluir ¬P. Também se pode encadear as duas implicações em A → C e usar ¬C para chegar a ¬A. Os dois caminhos se baseiam na mesma impossibilidade de antecedente verdadeiro com consequente falso.",
      "macete": "Desenhe setas de Alfa a Bravo e de Bravo à perícia. A negação do destino permite voltar pela seta e negar sua origem.",
      "erroComum": "Afirmar o antecedente com base no consequente não seria válido. Aqui existe um dado diferente, a negação do consequente.",
      "comoBancaPensa": "O item informa o último termo como falso para permitir inferência de trás para frente, mantendo a direção original das condicionais."
    }
  },
  {
    "id": "PCPE-54360",
    "disciplina": "Raciocínio Lógico-Matemático",
    "assunto": "Validade de argumentos",
    "subassunto": "Condição necessária e inferência válida",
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
    "enunciado": "Em determinado batalhão, são verdadeiras as afirmações:\n\nI. Todo policial que participa do Curso de Inteligência recebe certificado.\nII. Nenhum policial sem certificado pode integrar o Grupo Especial.\n\nSabe-se que o soldado Marcelo integra o Grupo Especial.\n\nÉ necessariamente verdadeiro que:",
    "alternativas": [
      "Marcelo participou do Curso de Inteligência.",
      "Marcelo possui certificado.",
      "Marcelo participou do Curso de Inteligência e possui certificado.",
      "Marcelo não participou do Curso de Inteligência.",
      "Marcelo poderá receber certificado futuramente."
    ],
    "gabarito": "B",
    "pegadinha": "troca-conceito",
    "palavraChave": "Marcelo integra o Grupo Especial",
    "cognitivo": {
      "motivo": "O exercício traz uma regra suficiente para receber certificado e outra que o torna necessário para integrar o grupo. A conclusão usa apenas a segunda.",
      "palavraCritica": "Marcelo integra o Grupo Especial"
    },
    "comentario": {
      "resolucao": "B. Quem integra o Grupo Especial precisa ter certificado, pois nenhum policial sem certificado pode integrá-lo. Marcelo integra o grupo e, portanto, possui certificado. A primeira premissa garante certificado a quem cursa Inteligência, mas permite que outras pessoas também sejam certificadas.\n\nAlternativa por alternativa:\nA) Errada: A participação no curso implica certificado. O sentido contrário não foi dado, então o certificado de Marcelo não prova participação.\nB) Certa: Como Marcelo está no grupo, ele não pode pertencer à classe dos policiais sem certificado. Logo, necessariamente possui certificado.\nC) Errada: A conclusão reúne um fato garantido e outro não demonstrado. A parte sobre participar do curso não segue das premissas.\nD) Errada: Marcelo pode ter feito ou não o curso. Ter certificado e integrar o grupo são compatíveis com ambas as situações.\nE) Errada: A informação assegura posse atual do certificado. Uma possibilidade futura de recebê-lo não corresponde à conclusão necessária pedida.",
      "fundamento": "Implicação, contraposição e condição necessária\n\nSe C é possuir certificado e G é integrar o grupo, a frase sem certificado implica não integrar se escreve ¬C → ¬G. Sua contrapositiva é G → C. Com G verdadeiro para Marcelo, aplica-se modus ponens. A relação “participar de Inteligência → possuir certificado” admite outros caminhos até C.",
      "macete": "Traduza a proibição para o integrante. Se ele já está no grupo, qual requisito precisa cumprir agora?",
      "erroComum": "Ler todo participante é certificado como todo certificado participou inverte uma implicação. Compare as duas frases antes de usar o curso como premissa.",
      "comoBancaPensa": "O exercício traz uma regra suficiente para receber certificado e outra que o torna necessário para integrar o grupo. A conclusão usa apenas a segunda."
    }
  }
];

QUESTOES.push(...QUESTOES_PCPE_LOTE246);
