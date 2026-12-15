# Dossiê do Professor de Banca — QuestLab

Base de conhecimento do agente `professor-banca` (`QuestLab/.claude/agents/professor-banca.md`).
Ele lê este arquivo ANTES de avaliar qualquer etapa e, ao terminar, propõe acréscimos na
seção "Lições acumuladas". O agente principal confere e grava. Nada aqui é palpite: cada
número tem fonte; o que é estimativa está marcado como **ESTIMATIVA**.

Criado em 03/12/2026 (v7.304).

---

## 1. Onde está cada conhecimento (ler sob demanda, não tudo)

| Assunto | Arquivo |
|---|---|
| Estado do app, pendências, decisões do usuário | `app/.claude/RESUMO-SESSAO.md` (topo) |
| Prova CEBRASPE real × heurísticas (372 → 2.474 itens, 36 cadernos) | `app/AUDITORIA-PROVA-REAL-2021.md` |
| Incidência de temas (de onde vêm os pesos) | `app/AUDITORIA-INCIDENCIA-TEMAS.md`, `app/REVISAO-PESOS-2026.md` |
| FGV 2026 com assinatura de IA (3 modos, 9 operadores) | `app/AUDITORIA-IA-FGV-PCPR-2026.md`, `app/perfis-banca/fgv-2026.json` |
| Parâmetros do site × achados FGV | `app/AUDITORIA-PARAMETROS-SITE-vs-FGV-IA.md` |
| Catálogo de pegadinhas (DNA medido) | `app/js/data.js` → `DNA_BANCA` (linha ~69) |
| Editais e frequência de temas por trilha | `app/js/data.js` → `EDITAIS`, `INTELIGENCIA` (PCAL, PMBA…) |
| Regras automáticas de qualidade (erros e avisos) | `app/scripts/validar.js` (rodar `node scripts/validar.js`) |
| Acervo PM-BA (1.384 FCC/IBFC, gabarito completo) | `material/RadarDSO-PMBA/radardso-pmba-com-gabarito.json` |
| Specs dos lotes PM-BA (comentário autoral) | `material/RadarDSO-PMBA/spec/pmbaNNN.py` (+ `_b.py`) |
| Lote gerado (o que o aluno vê) | `app/js/data-pmba-loteNNN-*.js` |

## 2. O que foi MEDIDO sobre as bancas

### CEBRASPE (C/E) — alvo da trilha PC-AL
- Viés de gabarito: leve inclinação para ERRADO, 53,2% no total e 54,1% nas policiais. Nada além disso.
- **Refutado em prova real:** "item longo tende a CERTO", "termo absoluto tende a ERRADO" e marcadores lexicais com confiabilidade própria. O radar lexical serve para LOCALIZAR o ponto de leitura, não para prever o gabarito.
- **Mecanismos medidos em 131 itens de caderno aplicado:** literalidade 40,5%, troca-conceito 19,1%, troca-numérica 9,2%, termo absoluto 6,9%, restrição indevida 6,1%, exigência inexistente 4,6%, juris + lei 1,5%. **Jurisprudência inventada: 0%, nunca observada.**
- A única técnica de forma com validade demonstrada é a aritmética do branco: com erro anulando acerto, só vale arriscar acima de 50% de chance real.
- **Incidência:** os pesos da PC-AL vêm de UMA prova (PC-AL 2021, 120 itens). Tratá-los como distribuição da banca é erro.
- **Vazamento:** o banco autoral já ensinou atalho falso (8,4 pp). O validador mede isso. Questão autoral não pode ter forma que entregue o gabarito.

### FGV 2026 — vale só para a FGV
- A prova é híbrida, em 3 modos: A (sintetizador, alternativas isométricas, um operador por distrator), B (conversão de fonte técnica) e C (molde jurídico, "Nesse cenário…").
- O termo absoluto aparece mais na alternativa errada (1,86) na FGV 2026 e se inverte na FGV 2022 (0,72).
- **Nunca** aplicar esses padrões à CEBRASPE nem à FCC/IBFC.

### FCC e IBFC — trilha PM-BA (observado nos lotes 190–194, 2026-11/12)
Fonte: leitura item a item de 502 questões (Igualdade 51, Constitucional 202, Penal 198). Os padrões são **observação qualitativa**, não percentual medido.
- **FCC:**
  - Múltipla escolha A–E.
  - Casos com nomes próprios ("Jasão", "Brutus") que pedem enquadramento típico.
  - Itens I–V com "está correto SOMENTE/APENAS".
  - Cobra súmula e tese do STJ/STF dentro do caso: Súmulas 582 e 610, Tema 1087, Súmula 593, entre outras.
  - Cobra nomenclatura doutrinária: tipo anormal, tentativa branca/vermelha, norma de extensão.
  - Distratores típicos: o nome do instituto vizinho (art. 14 × 15 × 16 × 17) ou uma fração trocada (1/3–2/3 × 1/3–1/2).
- **IBFC:**
  - Frequentemente 4 alternativas (A–D).
  - Pede muito "assinale a INCORRETA".
  - Literalidade quase pura de artigo e enunciados longos copiados da lei.
  - Às vezes mal redigido (ex.: "conduta que não é incriminada" querendo dizer "afirmação incorreta"), e o comentário precisa avisar.
- **Questões antigas no acervo (2006–2015):** podem estar DESATUALIZADAS. Conferir sempre as leis que mudaram:
  - Lei 13.964/2019 (Pacote Anticrime: arma branca no roubo, estelionato condicionado, art. 157 §2º-B).
  - Lei 13.718/2018 (ação penal incondicionada nos crimes sexuais, importunação sexual).
  - Lei 13.654/2018 (explosivo; retirou a arma branca, que voltou em 2019).
  - Lei 14.155/2021 (fraude eletrônica).
  - Leis 14.188/2021 e 14.994/2024 (violência contra a mulher, art. 129 §13, feminicídio autônomo — art. 121-A).
  - ECs 114/2021, 131/2023 e 133/2024.
- **Gabarito da plataforma RadarDSO:**
  - Penal: 4 de 198 errados ou desatualizados (≈2%).
  - Ficaram de fora DSO63076, DSO59621, DSO59619 e DSO66211.
  - Regra do usuário: se o gabarito está claramente errado, EXCLUIR; se é discutível, seguir a banca e avisar no comentário.
- **Edital PM-BA:** 50 + 30 itens (SAEB/02/2022). A divisão por disciplina é **ESTIMATIVA** do gabarito extraoficial. Data da prova: desconhecida.

## 3. Régua de avaliação de uma questão comentada

Campos da spec: `assunto, sub, dif, peg, chave, motivo, critica, res, fund, mac, erro, banca`.

1. **Gabarito vs. lei vigente:** confere com o texto ATUAL? Houve mudança legal depois do ano da prova? Súmula superada? Duas alternativas defensáveis?
2. **`res`:**
   - Começa pela letra.
   - Explica POR QUE a certa é certa e onde cada distrator erra.
   - Não repete o enunciado (o validador acusa repetição ≥ ~80%).
   - Não copia comentário de professor (marca d'água CPF).
3. **`fund`:** artigo, súmula ou tema exatos. Nada de "jurisprudência pacífica" genérica.
4. **`peg`:** o slug bate com a DEFINIÇÃO do `DNA_BANCA`?
   - Literalidade = texto da fonte com UMA palavra trocada.
   - Troca-conceito = definição certa com o nome errado.
   - Troca-numérica = número.
   - Restrição-indevida = recorta uma regra ampla.
   - Exigência-inexistente = cria um requisito.
   - Troca-sujeito = troca quem faz o quê.
   - Juris-mais-lei = só fecha com lei + jurisprudência.
   - Nunca usar juris-inventada sem prova real.
5. **`dif` (1–3):**
   - 1 = artigo literal muito cobrado.
   - 2 = distinguir institutos vizinhos ou aplicar a um caso.
   - 3 = jurisprudência, doutrina minoritária, várias leis ou detalhe de parágrafo.
6. **`critica`:** o trecho do enunciado onde o aluno precisa olhar.
7. **`mac`:** regra memorizável que serve para OUTRAS questões, não só esta.
8. **`erro`:** o raciocínio errado mais provável, não a alternativa errada em si.
9. **`banca`:** o padrão de elaboração da banca (o "como ela tenta te pegar"), sem estatística inventada.
10. **pt-BR,** sem jargão desnecessário, frases curtas.

## 4. Lições acumuladas (o professor propõe, o agente principal grava)

- 03/12/2026 — Penal: questão antiga de crimes sexuais (pré-2018) inverte o gabarito hoje. Checar o ano da prova contra a data da lei.
- 03/12/2026 — Penal: quando duas alternativas têm o mesmo teor legal (ex.: penas idênticas de roubo e extorsão), o item tem duas certas. Excluir.
- 03/12/2026 — Penal: em tema com divergência STF × STJ (latrocínio com várias vítimas, art. 29 §2º no roubo armado), seguir a banca e nomear a divergência no `res`.
- 03/12/2026 — Penal: o `res` precisa dizer POR QUE o distrator erra, pela letra exata da lei. Na DSO6337 ele apontou "poderá", mas o erro era "influência" no lugar de "domínio" (art. 129, §4º × art. 65, III, c).
- 03/12/2026 — Penal FCC: a mesma banca deu respostas opostas para o terceiro atingido na legítima defesa (DSO59641 de 2009 × DSO44338 de 2025). Questões do mesmo tema no mesmo lote precisam de comentários cruzados que não se contradigam.
- 03/12/2026 — Crimes tributários e previdenciários: a letra do CP (arts. 168-A e 337-A) convive com a extinção da punibilidade pelo pagamento integral a qualquer tempo (Lei 10.684/2003, art. 9º, §2º). Avisar sempre.
- 03/12/2026 — Rótulo: "assinale a incorreta" com uma palavra da lei trocada (vedado/pode, tirar o "não", capaz/incapaz) é `literalidade`. `negacao-dupla` só vale para frase com duas negativas.
- 03/12/2026 — Macete em constante compartilhada espalha um erro por várias questões: revisar cada constante uma vez antes de usá-la em lote (ex.: "contravenções não admitem tentativa" → a tentativa existe, só é impunível, LCP art. 4º).
- 03/12/2026 — **Erro do próprio professor:** citou a pena antiga do art. 129, §9º (detenção de 3 meses a 3 anos). Desde a Lei 14.994/2024 ela é reclusão de 2 a 5 anos. Ao propor texto com pena, prazo ou fração, confirmar a redação ATUAL e dizer "na época da prova era X, hoje é Y" quando mudou.
- 03/12/2026 — **Lacuna do professor, achada pelo crítico:** o lote saiu com 68% num só `assunto` e o filtro do app não isolava tentativa nem culpabilidade. Conferir também a granularidade do `assunto` (padrão: 3º nível da árvore da fonte, como nos lotes 191–192), os itens em título errado (art. 337-A é Administração Pública) e as quase-duplicatas (mesmas alternativas e mesmo gabarito, com enunciado diferente em uma oração).
- 03/12/2026 — Cobertura PM-BA Penal: o acervo não tem aplicação da lei penal, concurso de pessoas/crimes, penas, extinção da punibilidade, estelionato próprio nem fé pública. São candidatos a questão autoral SE estiverem no edital (conferir o edital SAEB/02/2022).
- 03/12/2026 — Português, RadarDSO: o sublinhado se perde na extração. Reconstruir só quando o trecho deixa um único candidato e o gabarito não muda, sempre com "Nota do QuestLab" (`nota`) ou com a palavra entre colchetes na alternativa (`alts`). Varrer "destacad/sublinhad/grifad" sem nota antes de fechar o lote: o crítico e o professor ainda acharam 8 ambíguas depois da 1ª passada.
- 03/12/2026 — O acervo tem a mesma questão com dois IDs (DSO3787 = DSO6058; DSO3768 = DSO6052) e questões com duas alternativas idênticas (DSO3779, DSO66408). Deduplicar por enunciado + alternativas; só pelas alternativas ("I apenas…") dá falso positivo.
- 03/12/2026 — 'se': a IBFC 2024 se contradiz ("lê-se que" = passiva na DSO58040; "sabe-se que" = indeterminado na DSO66412; "se visite o aplicativo" = expletivo na DSO3765; VTI + se = passiva na DSO17331). O macete ensina a regra tradicional; desvio da banca vai só no aviso do item, nunca como "padrão da IBFC". **Critério único: se pela gramática tradicional nenhuma alternativa sobra, excluir** (as quatro saíram).
- 03/12/2026 — Conferir a alternativa-gabarito INTEIRA, não só o ponto cobrado: na DSO65823 (FCC), "Vossa Senhoria está… equivocada" dirigido a Rousseau anula o gabarito (adjetivo concorda com o sexo da pessoa) → excluída.
- 03/12/2026 — Manias observadas, sem percentual. IBFC: metalinguagem pura, distratores com nomenclatura absurda ("conjunção condicional mesoclítica"), I/II/III e V/F, Acordo Ortográfico cobrado direto em 2023–2025, leitura minoritária de "ser + particípio" como predicativo, enunciado com desvio da norma (marcar [sic]). FCC: "plenamente correta" com uma frase certa entre cinco com erros; concordância em ordem inversa com passiva sintética e sujeito oracional; correlação de tempos; relativo com preposição.
- 03/12/2026 — O DNA_BANCA não tem mecanismos de Português: 96,5% saíram `troca-conceito`. Definir rótulos próprios antes do próximo lote de línguas. "Absolutos nas erradas" não vale como padrão de FCC/IBFC sem medição (só como observação do item); nem "molde repetido".
- 03/12/2026 — Testar cada constante compartilhada contra TODAS as questões que a usam: a HIF ensinava "prerrequisito" contra o gabarito "pré-requisito"; a INV dizia que todo pronome/numeral varia (algo, nada, cada, três não variam).
- 03/12/2026 — Matemática PM-BA: os 98 gabaritos do RadarDSO conferiram; o risco está no comentário, não no gabarito. O `erro` só pode citar valor que existe nas alternativas (10 itens citavam distratores ausentes). A extração perde expoentes (x2, cm3, (a/b)-1): varrer `[a-z)]2|cm3|-1` e repor com `subs`.
- 03/12/2026 — Os rótulos do DNA_BANCA foram feitos para C/E jurídico. Em Matemática, "restrição indevida" e "exigência inexistente" saíram invertidos (a condição era do enunciado e verdadeira). Slugs de exatas propostos (ainda não criados): `resposta-intermediaria`, `modelo-trocado`, `condicao-ignorada`, `unidade-escala`.
- 03/12/2026 — Régua de `dif` para exatas: 1 = uma operação ou fórmula direta; 2 = escolher o modelo ou fazer duas etapas; 3 = combinar condições ou montar equação não óbvia.
- 03/12/2026 — Constante de macete em Matemática precisa cobrir as duas faces do conceito (o MDC é o conteúdo de cada parte OU o número de grupos). Testar contra cada item que a usa.
- 03/12/2026 — Alternativas por banca em Matemática (contagem no acervo RadarDSO PM-BA): IBFC 28 com 5 e 25 com 4; FCC 51 com 5 e 1 com 4.
- 03/12/2026 — Administrativo FCC: no molde "qual poder é este", cada alternativa é rótulo + justificativa e o erro pode estar em qualquer metade (DSO42060, DSO42059). O `res` diz qual metade erra.
- 03/12/2026 — Administrativo IBFC copia parágrafos de Di Pietro/Hely e troca UMA palavra (coercibilidade→exigibilidade, exclusivamente→preferencialmente) ou inverte um par (preventivo↔repressivo): rótulo `literalidade`. Se `troca-conceito` passar de ~60% do lote, revisar os rótulos.
- 03/12/2026 — IBFC usa a redação REVOGADA como distrator numérico (quarentena de 4 meses da Lei 9.986 original x 6 atuais; estabilidade de 2 anos x 3 da EC 19). Na `troca-numerica`, dizer de onde vem o número errado.
- 03/12/2026 — Regra geral x exceção legal no mesmo lote (indireta = tutela, mas reguladora tem "ausência de tutela" pela Lei 13.848, art. 3º): explicar a exceção no `res` para o aluno não ver contradição.
- 03/12/2026 — Critério do "menos errado": EXCLUIR quando o gabarito contraria a norma (DSO59975 "só"; DSO59950 "continuados ou não") ou quando duas alternativas diferem só por gênero x espécie (abuso x desvio, DSO60812). MANTER com explicação quando o gabarito é só amplo ou impreciso (DSO65156, DSO41993). Checar também gabarito desatualizado por lei nova (DSO61670, LIA pós-14.230).
- 03/12/2026 — Informática: "termo absoluto" não vale como `mac` nem `banca` sem medição (DSO52692: a certa e duas erradas usavam "principalmente"). Ensinar o conceito, não a forma.
- 03/12/2026 — Informática muda depois da prova (cadeado do Chrome 117, CONCATENAR→CONCAT, recursos da janela anônima). Manter o gabarito da época e escrever "na prova era X; hoje é Y".
- 03/12/2026 — Excel em português: vírgula é separador decimal, não de argumentos. Não explicar fórmula com a lógica do Excel em inglês.
- 03/12/2026 — Penal Militar: a IBFC monta distratores híbridos (verbo de um tipo + elemento de outro, DSO1031); o `res` não pode batizá-los com o nome de um só crime. Macete "só X admite culpa" exige varrer o capítulo inteiro (CPM arts. 196, § 3º, e 199, parágrafo único).
- 03/12/2026 — CPM: conferir sempre no Planalto o texto pós-Lei 14.688/2023 (tirou "assemelhado", mudou art. 177, 198, 303). Questões anteriores seguem válidas se só a expressão mudou: avisar no `res`.
- 03/12/2026 — História/Geografia (IBFC): o gabarito "todas verdadeiras" é comum (DSO15963, DSO15769, DSO13525). Nunca ensinar "sequência toda V é armadilha"; V/F discutível sem alternativa que traga a outra leitura = gabarito forçado, basta aviso (DSO15963, DSO47973, DSO39200).
- 03/12/2026 — História: os distratores reais são período trocado (Malês no "Primeiro Reinado"), lugar trocado (Canudos em "Pernambuco"), nacionalidade trocada (Companhia das Índias "portuguesa") e tese do autor invertida. Enquanto não houver slugs próprios no DNA_BANCA, não concentrar tudo em `troca-conceito` sem pensar: alternativa copiada de manual com uma palavra trocada é `literalidade` e o `fund` cita a obra (DSO13523, Caio Prado).
- 03/12/2026 — Não atribuir texto, número ou classificação a um autor sem conferir ("base do texto", "vem da obra citada"): escrever "ver também" ou "dado pela banca". Vale para Del Priore (DSO15963) e para os exemplos da classificação de Boris Fausto (DSO15773).
- 03/12/2026 — Geografia da Bahia usa dados datados (Censo 2010, IDH 2010, Ford em Camaçari): manter o gabarito da época, dar o dado atual com fonte e evitar absolutos de clima/bioma sem checar exceções (clima de altitude na Chapada Diamantina).
- 03/12/2026 — Constituição × lei eleitoral: em 1891 o voto aberto vinha da lei eleitoral, e o art. 70 não exclui mulheres (exclusão de fato). Conferir a fonte normativa exata antes de dizer "a Constituição dizia".
- 03/12/2026 — DH: a DUDH e os tratados circulam em duas traduções, a brasileira (UNIC-Rio) e a de Portugal ("Toda a pessoa", "fora da qual", "individual ou colectivamente"), e FCC e IBFC copiam a portuguesa. Antes de escrever "a banca parafraseou", conferir a outra tradução (DSO62206, DSO53086).
- 03/12/2026 — DH: quando o distrator inventa exceção ou reserva, o `res` cita a cláusula que fecha a porta (CADH art. 27.2; "único objetivo" da CERD art. 1.4; Protocolo da CEDAW arts. 10 e 17). FCC 2026 já cobra direito dos tratados (reservas, denúncia, objeto e finalidade): conferir Convenção de Viena e protocolos, não só o tratado principal.
- 03/12/2026 — Rótulo em tratados: trocar ou inverter uma palavra do artigo é `literalidade`, não `troca-conceito` (o lote 207 saiu com 71% de `troca-conceito` antes da revisão). Trecho verdadeiro de OUTRO tratado (muito usado pela FCC) ainda não tem slug (`fonte-trocada` proposto); não usar `troca-sujeito` no lugar.
- 03/12/2026 — CF: o art. 4º está no Título I; chamar seus incisos de "princípio fundamental" não é erro. O erro típico é trocar fundamento (art. 1º) por objetivo (art. 3º).
- 03/12/2026 — Recorte do edital: questão que cobra artigo fora do recorte declarado (CADH arts. 1–32, PIDESC 1–15) sai do lote e fica listada no cabeçalho do spec para reinclusão se o edital mudar. `aviso` aparece no enunciado: nota de atualização (ex.: EC 117/2022) vai no `res`, não no `aviso`.
- 05/12/2026 — Edital CEBRASPE de PC: o piso (PC-PE 8.11.4, 30/60) não é a barreira real. O 8.11.7 só corrige a discursiva dos mais bem classificados (PC-PE 2026: Agente 7.200, Escrivão 420, somadas todas as listas). Toda trilha mostra os dois cortes. Em 2023 o último Agente AC corrigido tinha 42 e o último Escrivão AC, 37 (MEDICAO.md).
- 05/12/2026 — Contagem por disciplina medida em prova anterior é ESTIMATIVA para o edital novo. Antes de escrever "mesmo conteúdo", comparar o item 22 com o edital anterior e com as retificações (PC-PE: o Estatuto da Juventude entrou em Penal pelo Edital 2).
- 05/12/2026 — Discursiva CEBRASPE: NPD = NC − 6×NE/TL (PC-PE 9.8.5 d), aprovação com NPD ≥ 15 (9.8.5.1). Texto curto amplia o desconto por erro; o plano treina texto perto do limite de linhas.
- 05/12/2026 — Mapeamento banco → edital: conferir disciplinas do banco que cobrem tópicos do edital com outro nome (Legislação Especial → Penal; Matemática → Raciocínio Lógico). Senão o plano esconde questões úteis e mostra a disciplina como coberta. Pendente na PC-PE (o motor só aceita um nome por disciplina).
- 05/12/2026 — Meta de estudo por cargo: a mediana de 2023 é 44 para Agente e 39 para Escrivão. Nunca reaproveitar a meta de um cargo no outro.
- 05/12/2026 — "Preferir múltipla escolha" ≠ "preferir a banca": no banco, a ME de RL e Penal é FCC/IBFC/FUNDATEC ou material do usuário. Todo filtro de formato para a trilha CEBRASPE precisa filtrar `origem` junto, senão transfere padrão de outra banca (hoje o caderno oficial A–E da PC-PE mistura bancas e avisa isso na tela).
- 05/12/2026 — Toda seleção automática de questão (questão do dia, reteste, simulado) deve aplicar os mesmos filtros: `foraEdital`, `vigencia`, origem da banca e assunto dentro do edital. Hoje só `sugerirReteste` aplica dois deles.
- 05/12/2026 — Texto motivacional não cita só o piso (30) em edital CEBRASPE com corte por classificação (8.11.7): o texto principal mostra o piso, a meta pessoal e que a redação depende da classificação; o corte histórico (42/37 em 2023) fica no "Ver detalhe", com fonte e o aviso de que muda com as vagas. Sem cargo confirmado, nenhum número de cargo.
- 05/12/2026 — Corte histórico só com recontagem do edital de resultado: juntar números quebrados pela conversão do PDF, tirar a paginação e checar P1 + P2 = total; citar número e data do edital (PC-PE 2023: Edital nº 5, de 1º/4/2024, não "Edital 5/2023"). Editais posteriores com sub judice individuais não redefinem o corte.
- 05/12/2026 — Todo alerta que só se cumpre com sessão no formato da prova precisa de um botão que abra exatamente esse formato. Se o padrão da tela for outro, o alerta vira um ciclo que o aluno não consegue fechar (alerta E da PC-PE abria caderno C/E na v7.312; corrigido na v7.313).
- 05/12/2026 — Formato da prova e formato do treino são campos diferentes (`formatoProva` × `formato`). Em edital novo, declarar os dois; simulado e Modo Prova seguem o da prova, o Banco segue o do treino.
- 05/12/2026 — "Prova completa" sai de `itensPorDisciplina` da trilha, nunca de número fixo (120 é a PC-AL; a PC-PE tem 60).
- 07/12/2026 — A justificativa oficial do Cebraspe também erra e se contradiz (PC-PE 2023: na Q8 o texto explicativo está sob a letra errada; na Q49 a preliminar somou 2 devedoras + 2 credoras e concluiu "três e uma"; Q49 trata juros a transcorrer como passivo e Q50 chama encargos a transcorrer de ativo). Ao comentar a partir dela, seguir o gabarito definitivo, reconciliar itens do mesmo tema pela doutrina e avisar a divergência.
- 07/12/2026 — Gabarito literal intacto não garante comentário atual: a guarda municipal (CE-PE 105-B) ganhou policiamento ostensivo comunitário no STF (RE 608.588, Tema 656, 2025). Checar decisões do STF e do STJ posteriores à prova, não só a lei.
- 07/12/2026 — No caderno real da PC-PE 2023, absoluto e "apenas" aparecem em itens CERTOS (Q6 III "sob qualquer forma"; Q31 I "apenas na primeira página"). `termo-absoluto` e `verdade-mais-falso` não servem para inversão pode/vedado nem para questão com todos os itens certos: usar `literalidade` ou `troca-conceito`.
- 07/12/2026 — Caderno guardado para diagnóstico só é diagnóstico se a mesma prova não estiver no Banco por outro lote. Antes de reservar um caderno, cruzar n-gramas de 8 palavras e a origem com o banco inteiro e reservar junto as duplicatas e conversões C/E (21 itens na PC-PE 2023).
- 15/12/2026 — Comentário v2 (lotes PC-PE 208–211): toda alternativa analisada e trecho LITERAL da norma no fundamento. Só se copia texto normativo (lei, súmula, tese); nunca comentário de curso ou da plataforma de origem.
- 15/12/2026 — Questão antiga cujas opções a fonte adaptou a lei ou tese posterior ao `ano` (§ 2º-A e § 4º-B do 155/157, Lei 15.159/2025, Lei 15.397/2026, Tema 1.143) leva entrada em `ATUAL` e origem "opções adaptadas pela plataforma de origem à X (o item original de AAAA era diferente)". Varrer cada lote por instituto posterior ao ano da prova.
- 15/12/2026 — Gabarito com justificativa imprecisa (item mal construído, duas opções defensáveis): dizer isso no comentário e indicar qual a banca quis; não inventar o motivo da banca ("a banca considerou...").
- 15/12/2026 — Alternativa que reproduz ementa do STJ não recebe no comentário a restrição da doutrina: nomear as duas posições e dizer qual a banca seguiu (DSO66904 E).
- 15/12/2026 — Artigos espelhados (168-A × 337-A): conferir os VETOS antes de transpor regra de um para o outro (337-A, § 2º, I, vetado). Art. 168-A hoje é visto como omissivo MATERIAL (lógica da SV 24): questões antigas que dizem "consuma-se ao deixar de recolher" ganham aviso.
- 15/12/2026 — `juris-inventada` só com prova de número ou enunciado fictício; distratora que inverte tese real é `juris-mais-lei` ou `troca-conceito`. O gerar_lote.py agora barra o slug. Tema repetitivo: citar a data do JULGAMENTO (Tema 1.143: 2023), não a da afetação. Jurisprudência sem número no fundamento só quando não houver dúvida; nunca inventar número.
