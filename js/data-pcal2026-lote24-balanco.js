/* =====================================================================
   QUESTLAB — Lote 24: BALANÇO C/E POR PADRÃO DA BANCA
   Corrige o desequilíbrio mais grave encontrado ao auditar a distribuição
   Certo/Errado de cada padrão (DNA_BANCA):
   - "Exigência inexistente" estava em 0C/56E (nunca Certo) — sem
     contraexemplo, o aluno aprende a rejeitar QUALQUER condicionante,
     mesmo as reais. Itens de controle abaixo mostram exigências
     LEGÍTIMAS, corretamente descritas.
   - "Literalidade legal" estava em 228C/4E (quase nunca Errado) — o
     aluno aprende que 'parece cópia da lei' = sempre Certo, quando o
     padrão real da banca é reproduzir o texto com UMA palavra trocada.
   20 itens INÉDITOS. Não fecha o desequilíbrio por completo (a escala
   do padrão "literalidade" é grande), mas move a agulha de forma real.
   ===================================================================== */

const QUESTOES_PCAL_LOTE24 = [

  /* ================= EXIGÊNCIA INEXISTENTE — CONTROLE (Certo) ================= */
  {
    id: "DP-079", disciplina: "Direito Penal", assunto: "Crimes contra o Patrimônio", subassunto: "Apropriação indébita (exigência real)",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026,
    origem: "Inédita — estilo CEBRASPE (CP, art. 168) — item de controle",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 50, probReaparecer: 0.75,
    enunciado: "A apropriação indébita exige que o agente tenha a posse ou a detenção lícita e prévia da coisa alheia móvel, apropriando-se dela posteriormente — o que a distingue do furto.",
    gabarito: "C", pegadinha: "exigencia-inexistente", palavraChave: "posse ou detenção lícita e prévia",
    cognitivo: {
      motivo: "Item de CONTROLE: mostra uma exigência REAL, para não treinar rejeição automática de todo 'exige-se'.",
      palavraCritica: "posse ou detenção lícita e prévia",
    },
    comentario: {
      resolucao: "CERTO. O crime de apropriação indébita (art. 168 do CP) pressupõe que o agente já detenha a posse ou detenção lícita da coisa, apropriando-se dela em momento posterior — é justamente esse requisito que o distingue do furto, no qual o agente subtrai o bem sem jamais ter tido sua posse legítima.",
      fundamento: "CP, arts. 155 e 168.",
      macete: "Apropriação indébita: já tinha a posse lícita antes. Furto: nunca teve.",
      erroComum: "Rejeitar a exigência por desconfiança automática.",
      comoBancaPensa: "Insere uma exigência verdadeira para testar se o candidato verifica, em vez de só desconfiar."
    }
  },
  {
    id: "DP-080", disciplina: "Direito Penal", assunto: "Excludentes de ilicitude", subassunto: "Legítima defesa (exigência real)",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026,
    origem: "Inédita — estilo CEBRASPE (CP, art. 25) — item de controle",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 50, probReaparecer: 0.78,
    enunciado: "A legítima defesa exige o uso moderado dos meios necessários para repelir injusta agressão, atual ou iminente, a direito próprio ou alheio.",
    gabarito: "C", pegadinha: "exigencia-inexistente", palavraChave: "uso moderado dos meios necessários",
    cognitivo: {
      motivo: "Item de CONTROLE: exigência real do art. 25 do CP.",
      palavraCritica: "uso moderado dos meios necessários",
    },
    comentario: {
      resolucao: "CERTO. O art. 25 do CP exige, para a caracterização da legítima defesa, o uso moderado dos meios necessários para repelir injusta agressão, atual ou iminente, a direito próprio ou de outrem. Todos os requisitos citados são reais e cumulativos.",
      fundamento: "CP, art. 25.",
      macete: "Legítima defesa: meios necessários + moderação + agressão injusta atual/iminente.",
      erroComum: "Desconfiar da exigência de moderação por reflexo.",
      comoBancaPensa: "Reproduz fielmente um requisito legal para testar a verificação, não a desconfiança automática."
    }
  },
  {
    id: "PP-056", disciplina: "Processo Penal", assunto: "Prisão preventiva", subassunto: "Periculum libertatis (exigência real)",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026,
    origem: "Inédita — estilo CEBRASPE (CPP, art. 312) — item de controle",
    tipo: "CE", dificuldade: 3, tempoIdealSeg: 55, probReaparecer: 0.8,
    enunciado: "A decretação da prisão preventiva exige a demonstração de risco concreto à ordem pública, à ordem econômica, à instrução criminal ou à aplicação da lei penal, não bastando a mera gravidade abstrata do crime.",
    gabarito: "C", pegadinha: "exigencia-inexistente", palavraChave: "risco concreto ... não bastando a gravidade abstrata",
    cognitivo: {
      motivo: "Item de CONTROLE: exigência real do periculum libertatis (art. 312 CPP).",
      palavraCritica: "risco concreto ... não bastando a gravidade abstrata",
    },
    comentario: {
      resolucao: "CERTO. O art. 312 do CPP exige a demonstração de risco concreto à ordem pública, à ordem econômica, à instrução criminal ou à aplicação da lei penal (periculum libertatis). É pacífico na jurisprudência que a gravidade abstrata do crime, por si só, não fundamenta a prisão preventiva.",
      fundamento: "CPP, art. 312, caput e § 4º (Lei 15.272/2025); STJ e STF (vedação à fundamentação genérica).",
      jurisprudencia: "STJ/STF — vedação à motivação abstrata da preventiva.",
      macete: "Preventiva: risco concreto e fundamentado, nunca gravidade em abstrato.",
      erroComum: "Rejeitar a exigência real por parecer 'condição demais'.",
      comoBancaPensa: "Descreve fielmente um requisito consolidado para testar a verificação."
    }
  },
  {
    id: "DC-032", disciplina: "Direito Constitucional", assunto: "Estado de sítio", subassunto: "Oitiva dos Conselhos (exigência real)",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026,
    origem: "Inédita — estilo CEBRASPE (CF, arts. 89, 91 e 137) — item de controle",
    tipo: "CE", dificuldade: 3, tempoIdealSeg: 55, probReaparecer: 0.72,
    enunciado: "A decretação do estado de sítio exige a prévia oitiva do Conselho da República e do Conselho de Defesa Nacional, ainda que os pareceres desses órgãos não vinculem a decisão do Presidente da República.",
    gabarito: "C", pegadinha: "exigencia-inexistente", palavraChave: "oitiva ... não vinculem",
    cognitivo: {
      motivo: "Item de CONTROLE: exigência procedimental real (arts. 89, 91, 137 CF).",
      palavraCritica: "prévia oitiva ... não vinculem",
    },
    comentario: {
      resolucao: "CERTO. Antes de decretar o estado de sítio, o Presidente da República deve ouvir o Conselho da República e o Conselho de Defesa Nacional (CF, arts. 89, 91 e 137), órgãos consultivos cujos pareceres têm caráter opinativo, não vinculante.",
      fundamento: "CF, arts. 89, 91 e 137.",
      macete: "Sítio: ouve os Conselhos (real exigência), decide o Presidente.",
      erroComum: "Rejeitar a exigência de oitiva por desconfiança.",
      comoBancaPensa: "Descreve corretamente um procedimento real, testando verificação em vez de reflexo."
    }
  },
  {
    id: "DA-047", disciplina: "Direito Administrativo", assunto: "Improbidade administrativa", subassunto: "Legitimidade ativa (entendimento do STF)",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026,
    origem: "Inédita — estilo CEBRASPE (Lei 8.429/1992, art. 17; STF, ADIs 7.042 e 7.043)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 50, probReaparecer: 0.75,
    enunciado: "Segundo o entendimento do STF, a ação por ato de improbidade administrativa pode ser proposta tanto pelo Ministério Público quanto pela pessoa jurídica interessada.",
    gabarito: "C", pegadinha: "literalidade", palavraChave: "tanto pelo Ministério Público quanto pela pessoa jurídica interessada",
    cognitivo: {
      motivo: "Separar o texto da lei, que cita só o Ministério Público, do entendimento do STF.",
      palavraCritica: "pela pessoa jurídica interessada",
    },
    comentario: {
      resolucao: "CERTO. O art. 17 da Lei 8.429/1992, na redação da Lei 14.230/2021, cita apenas o Ministério Público. O STF, porém, nas ADIs 7.042 e 7.043, restabeleceu a legitimidade concorrente das pessoas jurídicas interessadas, isto é, dos entes que sofreram o prejuízo. Atenção ao comando: se o item pedir a literalidade do art. 17, a resposta muda.",
      fundamento: "Lei 8.429/1992, art. 17 (Lei 14.230/2021); STF, ADIs 7.042 e 7.043.",
      macete: "Texto da lei: só o MP. STF: MP e ente lesado.",
      erroComum: "Ficar só com o texto do art. 17 e negar a legitimidade do ente lesado.",
      comoBancaPensa: "Explora a diferença entre o texto da lei e a decisão do STF."
    }
  },
  {
    id: "LE-118", disciplina: "Legislação Especial", assunto: "Lei de Drogas", subassunto: "Tráfico × uso pessoal (exigência real)",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026,
    origem: "Inédita — estilo CEBRASPE (Lei 11.343/2006, art. 33) — item de controle",
    tipo: "CE", dificuldade: 3, tempoIdealSeg: 55, probReaparecer: 0.78,
    enunciado: "A configuração do tráfico de drogas exige que a substância se destine à mercancia ou à entrega a terceiro, o que o distingue do porte para consumo pessoal.",
    gabarito: "C", pegadinha: "exigencia-inexistente", palavraChave: "destinação à mercancia ou entrega a terceiro",
    cognitivo: {
      motivo: "Item de CONTROLE: exigência real que distingue tráfico de uso pessoal.",
      palavraCritica: "destinação à mercancia ou entrega a terceiro",
    },
    comentario: {
      resolucao: "CERTO. A configuração do tráfico (art. 33 da Lei 11.343/2006) exige que se comprove a destinação da droga à mercancia ou à entrega a terceiro, elemento que o distingue do porte para consumo pessoal (art. 28). A quantidade apreendida é apenas um dos critérios de aferição, não o único.",
      fundamento: "Lei 11.343/2006, arts. 28 e 33.",
      macete: "Tráfico: precisa da destinação a terceiro, não só a quantidade.",
      erroComum: "Achar que basta a quantidade para configurar o tráfico.",
      comoBancaPensa: "Descreve corretamente a distinção real entre os dois tipos penais."
    }
  },
  {
    id: "DH-046", disciplina: "Direitos Humanos", assunto: "Refúgio", subassunto: "Fundado temor de perseguição (exigência real)",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026,
    origem: "Inédita — estilo CEBRASPE (Lei 9.474/1997, art. 1º) — item de controle",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 50, probReaparecer: 0.72,
    enunciado: "O reconhecimento da condição de refugiado exige fundado temor de perseguição por motivos de raça, religião, nacionalidade, grupo social ou opinião política.",
    gabarito: "C", pegadinha: "exigencia-inexistente", palavraChave: "fundado temor de perseguição",
    cognitivo: {
      motivo: "Item de CONTROLE: exigência real do Estatuto dos Refugiados.",
      palavraCritica: "fundado temor de perseguição",
    },
    comentario: {
      resolucao: "CERTO. O art. 1º da Lei 9.474/1997 exige, para o reconhecimento da condição de refugiado, fundado temor de perseguição por motivos de raça, religião, nacionalidade, grupo social ou opinião política — reproduzindo a Convenção de 1951 sobre o Estatuto dos Refugiados.",
      fundamento: "Lei 9.474/1997, art. 1º; Convenção de 1951 (Estatuto dos Refugiados).",
      macete: "Refúgio: 5 motivos taxativos (raça, religião, nacionalidade, grupo social, opinião política).",
      erroComum: "Admitir motivo puramente econômico como suficiente.",
      comoBancaPensa: "Reproduz fielmente a exigência real, testando conhecimento, não desconfiança."
    }
  },
  {
    id: "DA-048", disciplina: "Direito Administrativo", assunto: "Lei de Licitações (14.133/2021)", subassunto: "Dispensa emergencial (falha de planejamento)",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026,
    origem: "Inédita — estilo CEBRASPE (Lei 14.133/2021, art. 75)",
    tipo: "CE", dificuldade: 3, tempoIdealSeg: 55, probReaparecer: 0.75,
    enunciado: "A dispensa de licitação por emergência exige que a situação urgente não tenha sido gerada por falta de planejamento, desídia ou má gestão do próprio agente público.",
    gabarito: "E", pegadinha: "exigencia-inexistente", palavraChave: "não tenha sido gerada por falta de planejamento",
    cognitivo: {
      motivo: "Cobrar o art. 75, § 6º: a falha do agente gera responsabilização, mas não impede a contratação.",
      palavraCritica: "não tenha sido gerada por falta de planejamento, desídia ou má gestão",
    },
    comentario: {
      resolucao: "ERRADO. A Lei 14.133/2021 não traz essa exigência. O art. 75, § 6º, considera emergencial a contratação que mantém a continuidade do serviço público e manda adotar as providências para concluir a licitação, \"sem prejuízo de apuração de responsabilidade dos agentes públicos que deram causa à situação emergencial\". A própria lei admite, portanto, que um agente tenha causado a emergência: contrata-se para não interromper o serviço e apura-se a responsabilidade de quem falhou.",
      fundamento: "Lei 14.133/2021, art. 75, VIII e § 6º.",
      macete: "Emergência causada por falha: contrata e apura.",
      erroComum: "Achar que a falta de planejamento proíbe a dispensa.",
      comoBancaPensa: "Cria um requisito que a lei não prevê e o apresenta como regra moralizadora."
    }
  },

  /* ================= LITERALIDADE — CONTRAEXEMPLO (Errado) ================= */
  {
    id: "DC-033", disciplina: "Direito Constitucional", assunto: "Direitos fundamentais", subassunto: "Legalidade (art. 5º, II — literalidade)",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026,
    origem: "Inédita — estilo CEBRASPE (CF, art. 5º, II)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 50, probReaparecer: 0.85,
    enunciado: "Ninguém será obrigado a fazer ou deixar de fazer alguma coisa senão em virtude de decisão judicial.",
    gabarito: "E", pegadinha: "literalidade", palavraChave: "decisão judicial",
    cognitivo: {
      motivo: "Reproduz quase literalmente o princípio da legalidade, trocando 'lei' por 'decisão judicial'.",
      palavraCritica: "decisão judicial",
    },
    comentario: {
      resolucao: "ERRADO. O art. 5º, II, da CF estabelece que ninguém será obrigado a fazer ou deixar de fazer alguma coisa senão em virtude de LEI — princípio da legalidade. A troca por 'decisão judicial' desfigura o dispositivo.",
      fundamento: "CF, art. 5º, II.",
      macete: "Legalidade: só a lei obriga, nunca decisão judicial isolada.",
      erroComum: "Reconhecer o 'clichê' do artigo e não conferir a palavra-chave final.",
      comoBancaPensa: "Clássica troca de uma palavra em texto quase decorado."
    }
  },
  {
    id: "DA-049", disciplina: "Direito Administrativo", assunto: "Princípios da Administração Pública", subassunto: "Art. 37, caput (literalidade)",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026,
    origem: "Inédita — estilo CEBRASPE (CF, art. 37, caput)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 50, probReaparecer: 0.85,
    enunciado: "São princípios expressos no caput do art. 37 da Constituição Federal: legalidade, impessoalidade, moralidade, publicidade e razoabilidade.",
    gabarito: "E", pegadinha: "literalidade", palavraChave: "razoabilidade",
    cognitivo: {
      motivo: "Reproduz o famoso 'LIMPE' do art. 37, trocando o quinto princípio.",
      palavraCritica: "razoabilidade",
    },
    comentario: {
      resolucao: "ERRADO. O art. 37, caput, da CF elenca os princípios da legalidade, impessoalidade, moralidade, publicidade e EFICIÊNCIA (o famoso 'LIMPE'). Razoabilidade é princípio da Administração, mas não integra o rol expresso do caput do art. 37.",
      fundamento: "CF, art. 37, caput.",
      macete: "LIMPE: Legalidade, Impessoalidade, Moralidade, Publicidade, Eficiência.",
      erroComum: "Trocar 'eficiência' por outro princípio administrativo plausível.",
      comoBancaPensa: "Substitui o último item de uma lista decorada por um sinônimo funcional."
    }
  },
  {
    id: "DC-034", disciplina: "Direito Constitucional", assunto: "Direitos fundamentais", subassunto: "Inviolabilidade do domicílio (literalidade)",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026,
    origem: "Inédita — estilo CEBRASPE (CF, art. 5º, XI)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 50, probReaparecer: 0.85,
    enunciado: "A casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, salvo em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação administrativa.",
    gabarito: "E", pegadinha: "literalidade", palavraChave: "determinação administrativa",
    cognitivo: {
      motivo: "Reproduz o art. 5º, XI, trocando 'judicial' por 'administrativa'.",
      palavraCritica: "determinação administrativa",
    },
    comentario: {
      resolucao: "ERRADO. O art. 5º, XI, da CF exige determinação JUDICIAL — não administrativa — para o ingresso no domicílio durante o dia sem consentimento do morador (fora das hipóteses de flagrante, desastre ou socorro). A troca da palavra final inverte uma garantia essencial.",
      fundamento: "CF, art. 5º, XI.",
      macete: "Domicílio de dia: só juiz autoriza a entrada sem consentimento.",
      erroComum: "Aceitar 'determinação administrativa' por não conferir a palavra final.",
      comoBancaPensa: "Reproduz o texto quase por inteiro, trocando só a palavra decisiva."
    }
  },
  {
    id: "DC-035", disciplina: "Direito Constitucional", assunto: "Direitos fundamentais", subassunto: "Erro judiciário (literalidade)",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026,
    origem: "Inédita — estilo CEBRASPE (CF, art. 5º, LXXV)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 50, probReaparecer: 0.8,
    enunciado: "O Município indenizará o condenado por erro judiciário, assim como o que ficar preso além do tempo fixado na sentença.",
    gabarito: "E", pegadinha: "literalidade", palavraChave: "O Município",
    cognitivo: {
      motivo: "Reproduz o art. 5º, LXXV, trocando o sujeito responsável.",
      palavraCritica: "O Município",
    },
    comentario: {
      resolucao: "ERRADO. O art. 5º, LXXV, da CF atribui ao ESTADO (em sentido amplo, o ente federativo responsável pela organização do Poder Judiciário) o dever de indenizar o condenado por erro judiciário. O Município não organiza Justiça e não figura nesse dispositivo.",
      fundamento: "CF, art. 5º, LXXV.",
      macete: "Erro judiciário: responsabilidade do Estado, nunca do Município.",
      erroComum: "Não perceber a troca do sujeito logo no início da frase.",
      comoBancaPensa: "Troca o sujeito de uma garantia decorada, apostando na leitura automática."
    }
  },
  {
    id: "PP-057", disciplina: "Processo Penal", assunto: "Prisão em flagrante", subassunto: "Flagrante impróprio (literalidade)",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026,
    origem: "Inédita — estilo CEBRASPE (CPP, art. 302, IV)",
    tipo: "CE", dificuldade: 3, tempoIdealSeg: 55, probReaparecer: 0.82,
    enunciado: "Considera-se em flagrante delito quem é encontrado, a qualquer tempo, com instrumentos, armas, objetos ou papéis que façam presumir ser ele autor da infração.",
    gabarito: "E", pegadinha: "literalidade", palavraChave: "a qualquer tempo",
    cognitivo: {
      motivo: "Reproduz o art. 302, IV, removendo a exigência temporal ('logo depois').",
      palavraCritica: "a qualquer tempo",
    },
    comentario: {
      resolucao: "ERRADO. O art. 302, IV, do CPP exige que o agente seja encontrado LOGO DEPOIS (imediatidade) com instrumentos que façam presumir ser ele autor da infração. Substituir por 'a qualquer tempo' elimina o requisito temporal essencial ao flagrante presumido.",
      fundamento: "CPP, art. 302, IV.",
      macete: "Flagrante presumido: exige proximidade temporal ('logo depois').",
      erroComum: "Aceitar a ausência de limite temporal para o flagrante.",
      comoBancaPensa: "Remove um qualificador temporal crítico do texto legal."
    }
  },
  {
    id: "DP-081", disciplina: "Direito Penal", assunto: "Crimes contra o Patrimônio", subassunto: "Furto (literalidade)",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026,
    origem: "Inédita — estilo CEBRASPE (CP, art. 155, caput)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 45, probReaparecer: 0.8,
    enunciado: "Nos termos do Código Penal, o crime de furto — subtrair, para si ou para outrem, coisa alheia móvel — é punido com pena de detenção, de um a quatro anos, e multa.",
    gabarito: "E", pegadinha: "literalidade", palavraChave: "detenção",
    cognitivo: {
      motivo: "Reproduz o art. 155, caput, trocando 'reclusão' por 'detenção'.",
      palavraCritica: "detenção",
    },
    comentario: {
      resolucao: "ERRADO. O art. 155, caput, do CP comina ao furto simples pena de RECLUSÃO — não detenção. ATENÇÃO À QUANTIDADE, que mudou: a Lei nº 15.397/2026 elevou o furto simples para reclusão, de 1 (um) a 6 (seis) anos, e multa; a faixa de 1 a 4 anos vigorou até 4 de maio de 2026. O item erra duas vezes, na espécie da pena e no limite máximo.",
      fundamento: "CP, art. 155, caput, com a redação da Lei nº 15.397/2026.",
      macete: "Furto: RECLUSÃO, 1 a 6 anos + multa. Era 1 a 4 até maio de 2026 — se o material disser 4, é material velho.",
      erroComum: "Confundir reclusão com detenção mantendo o prazo correto — ou repetir o teto de 4 anos, revogado.",
      comoBancaPensa: "Mantém números corretos e troca só o regime de pena — teste de atenção ao detalhe."
    }
  },
  {
    id: "DP-082", disciplina: "Direito Penal", assunto: "Aplicação da pena", subassunto: "Regimes de cumprimento (literalidade)",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026,
    origem: "Inédita — estilo CEBRASPE (CP, art. 33, caput)",
    tipo: "CE", dificuldade: 3, tempoIdealSeg: 50, probReaparecer: 0.78,
    enunciado: "A pena de reclusão deve ser cumprida em regime fechado, semiaberto ou aberto; a de detenção, em regime fechado ou aberto, salvo necessidade de transferência a regime fechado.",
    gabarito: "E", pegadinha: "literalidade", palavraChave: "detenção, em regime fechado ou aberto",
    cognitivo: {
      motivo: "Reproduz o art. 33, caput, invertendo os regimes admitidos para a detenção.",
      palavraCritica: "detenção, em regime fechado ou aberto",
    },
    comentario: {
      resolucao: "ERRADO. Conforme o art. 33, caput, do CP, a pena de detenção deve ser cumprida em regime SEMIABERTO ou aberto (não fechado), salvo necessidade de transferência para regime fechado no curso da execução. A assertiva erra ao listar 'fechado' como regime inicial da detenção. COMPLEMENTO — o caput diz quais regimes cada pena ADMITE; qual deles será o inicial é o § 2º que define, pela quantidade da pena e pela reincidência: acima de 8 anos, início obrigatório em fechado; não reincidente, entre 4 e 8 anos, pode iniciar no semiaberto; não reincidente, até 4 anos, pode iniciar no aberto. E o § 3º manda observar as circunstâncias judiciais do art. 59, que permitem fixar regime mais severo do que o do § 2º — daí a Súmula 719 do STF exigir motivação idônea para isso, e a Súmula 718 do STF recusar a gravidade abstrata do crime como fundamento.",
      fundamento: "CP, art. 33, caput e §§ 2º e 3º; art. 59; Súmulas 718 e 719 do STF.",
      macete: "Caput diz o que a pena admite; § 2º diz por onde ela começa (quantum + reincidência); § 3º deixa endurecer, mas exige fundamentação concreta.",
      erroComum: "Confundir os regimes iniciais admitidos para cada tipo de pena, e parar no caput sem checar o § 2º, que é onde a banca costuma trocar as faixas de anos.",
      comoBancaPensa: "Acerta a primeira metade da frase (reclusão) para 'validar' a segunda, errada (detenção)."
    }
  },
  {
    id: "LI-044", disciplina: "Legislação Institucional (AL)", assunto: "LONPC (Lei 14.735/2023)", subassunto: "Exclusividade da polícia judiciária (literalidade)",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026,
    origem: "Inédita — estilo CEBRASPE (Lei 14.735/2023, art. 6º, § 1º)",
    tipo: "CE", dificuldade: 3, tempoIdealSeg: 55, probReaparecer: 0.8,
    enunciado: "As funções de polícia judiciária são exercidas com preferência pelos integrantes das carreiras policiais civis, nos termos da Lei Orgânica Nacional das Polícias Civis.",
    gabarito: "E", pegadinha: "literalidade", palavraChave: "com preferência",
    cognitivo: {
      motivo: "Reproduz o art. 6º, § 1º, da LONPC, trocando 'exclusividade' por 'preferência'.",
      palavraCritica: "com preferência",
    },
    comentario: {
      resolucao: "ERRADO. O art. 6º, § 1º, da Lei Orgânica Nacional das Polícias Civis (Lei 14.735/2023) estabelece que as funções de polícia judiciária são exercidas com EXCLUSIVIDADE pelos integrantes das carreiras policiais civis — 'preferência' admitiria concorrência com outras carreiras, o que a lei não permite.",
      fundamento: "Lei 14.735/2023, art. 6º, § 1º.",
      macete: "Polícia judiciária: exclusividade, não preferência.",
      erroComum: "Aceitar 'preferência' como sinônimo válido de 'exclusividade'.",
      comoBancaPensa: "Enfraquece a palavra-chave para testar precisão terminológica."
    }
  },
  {
    id: "DH-047", disciplina: "Direitos Humanos", assunto: "Pacto de San José da Costa Rica", subassunto: "Garantias judiciais (literalidade)",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026,
    origem: "Inédita — estilo CEBRASPE (CADH, art. 8.1)",
    tipo: "CE", dificuldade: 3, tempoIdealSeg: 55, probReaparecer: 0.78,
    enunciado: "Toda pessoa tem direito a ser ouvida, com as devidas garantias e dentro de um prazo razoável, por um juiz ou tribunal competente, vinculado ao Poder Executivo e imparcial.",
    gabarito: "E", pegadinha: "literalidade", palavraChave: "vinculado ao Poder Executivo",
    cognitivo: {
      motivo: "Reproduz o art. 8.1 da CADH, trocando 'independente' por 'vinculado ao Poder Executivo'.",
      palavraCritica: "vinculado ao Poder Executivo",
    },
    comentario: {
      resolucao: "ERRADO. O art. 8.1 da Convenção Americana de Direitos Humanos assegura o julgamento por juiz ou tribunal competente, INDEPENDENTE e imparcial — a substituição por 'vinculado ao Poder Executivo' contradiz frontalmente a garantia de independência judicial.",
      fundamento: "CADH, art. 8.1.",
      macete: "CADH: juiz competente, independente e imparcial — sempre os três atributos.",
      erroComum: "Não perceber a contradição lógica entre 'vinculado ao Executivo' e independência.",
      comoBancaPensa: "Substitui um atributo essencial por seu oposto conceitual."
    }
  },
  {
    id: "PP-058", disciplina: "Processo Penal", assunto: "Ação penal", subassunto: "Ação pública condicionada (literalidade)",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026,
    origem: "Inédita — estilo CEBRASPE (CPP, art. 24)",
    tipo: "CE", dificuldade: 3, tempoIdealSeg: 55, probReaparecer: 0.75,
    enunciado: "Nos crimes de ação pública, esta será promovida por denúncia do Ministério Público, mas dependerá, quando a lei o exigir, de requisição do Presidente da República, ou de representação do ofendido ou de quem tiver qualidade para representá-lo.",
    gabarito: "E", pegadinha: "literalidade", palavraChave: "Presidente da República",
    cognitivo: {
      motivo: "Reproduz o art. 24 do CPP, trocando 'Ministro da Justiça' por 'Presidente da República'.",
      palavraCritica: "Presidente da República",
    },
    comentario: {
      resolucao: "ERRADO. O art. 24 do CPP prevê que, nos crimes de ação pública, a denúncia do Ministério Público pode depender de requisição do MINISTRO DA JUSTIÇA (quando a lei exigir) ou de representação do ofendido — não de requisição do Presidente da República.",
      fundamento: "CPP, art. 24.",
      macete: "Requisição da ação penal: Ministro da Justiça, não o Presidente.",
      erroComum: "Trocar a autoridade competente por outra de cargo superior, mas incorreta.",
      comoBancaPensa: "Substitui a autoridade certa por outra hierarquicamente parecida, mas errada."
    }
  },
  {
    id: "DC-036", disciplina: "Direito Constitucional", assunto: "Direitos fundamentais", subassunto: "Devido processo legal (literalidade)",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026,
    origem: "Inédita — estilo CEBRASPE (CF, art. 5º, LIV)",
    tipo: "CE", dificuldade: 2, tempoIdealSeg: 45, probReaparecer: 0.8,
    enunciado: "Nos termos literais do art. 5º, LIV, da Constituição Federal, ninguém será privado da liberdade ou de seus direitos políticos sem o devido processo legal.",
    gabarito: "E", pegadinha: "literalidade", palavraChave: "direitos políticos",
    cognitivo: {
      motivo: "Reproduz o art. 5º, LIV, trocando 'bens' por 'direitos políticos'.",
      palavraCritica: "direitos políticos",
    },
    comentario: {
      resolucao: "ERRADO. O art. 5º, LIV, da CF assegura que ninguém será privado da liberdade ou de seus BENS sem o devido processo legal. A substituição por 'direitos políticos' altera o objeto protegido pelo dispositivo.",
      fundamento: "CF, art. 5º, LIV.",
      macete: "Devido processo legal: protege liberdade e bens.",
      erroComum: "Reconhecer a expressão 'devido processo legal' e não conferir o restante.",
      comoBancaPensa: "Mantém a expressão-âncora famosa e troca o complemento da frase."
    }
  },
  {
    id: "DA-050", disciplina: "Direito Administrativo", assunto: "Processo Administrativo (Lei 9.784/1999)", subassunto: "Princípios expressos (literalidade)",
    concurso: "PCAL", cargo: ["Agente","Escrivão"], ano: 2026,
    origem: "Inédita — estilo CEBRASPE (Lei 9.784/1999, art. 2º)",
    tipo: "CE", dificuldade: 3, tempoIdealSeg: 55, probReaparecer: 0.72,
    enunciado: "A Administração Pública obedecerá, dentre outros, aos princípios da legalidade, finalidade, motivação, razoabilidade, proporcionalidade, moralidade, ampla defesa, contraditório, segurança jurídica, interesse público e subsidiariedade.",
    gabarito: "E", pegadinha: "literalidade", palavraChave: "subsidiariedade",
    cognitivo: {
      motivo: "Reproduz o art. 2º da Lei 9.784/1999, trocando o último princípio da lista.",
      palavraCritica: "subsidiariedade",
    },
    comentario: {
      resolucao: "ERRADO. O art. 2º da Lei 9.784/1999 encerra o rol com EFICIÊNCIA, e não 'subsidiariedade' — princípio que não integra esse dispositivo. O rol completo, na ordem da lei, tem ONZE princípios: legalidade, finalidade, motivação, razoabilidade, proporcionalidade, moralidade, ampla defesa, contraditório, segurança jurídica, interesse público e eficiência. Decorá-lo na ordem é o que permite ver a troca: o item reproduz os dez primeiros com exatidão e só altera o último. Não confunda com o rol do art. 37, caput, da CF (LIMPE: legalidade, impessoalidade, moralidade, publicidade e eficiência) — são listas diferentes, e eficiência é o elo entre as duas.",
      fundamento: "Lei 9.784/1999, art. 2º.",
      macete: "Lista de princípios do art. 2º da 9.784: termina em eficiência.",
      erroComum: "Não conferir o último item de uma enumeração extensa.",
      comoBancaPensa: "Aposta no cansaço da leitura de uma lista longa para esconder a troca no final."
    }
  },

];

QUESTOES.push(...QUESTOES_PCAL_LOTE24);
