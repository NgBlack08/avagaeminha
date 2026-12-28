# QuestLab — Estado atual (15/12/2026)

> **Arquivo de continuidade.** Num chat novo, leia SÓ este arquivo primeiro e
> informe o estado antes de agir. Não releia `js/app.js` (190 KB) nem
> `js/gerado/dados-base.js` (8 MB) inteiros: use Grep/trechos.

Site: `NgBlack08/avagaeminha` (GitHub Pages) + Supabase (`zxhzkucjiipsaumneccg`).
Vanilla JS, sem build. Prova PC-AL Agente/Escrivão em **2026-12-06** (D-10 em 26/11).
A prova SESAU-AL (Fisioterapia) já passou (01/11).

**28/12/2026 — v7.355: lotes 493 e 494 da PC-PE, 35 inéditas A–E.**
- Base v7.354, incluindo as medidas de resultado. Banco de 13.788 para 13.823 questões. IDs PCPE-71751 a PCPE-71785, próximo 71786.
- Lote 493: Lei Henry Borel, ECA, crimes de trânsito e teoria do crime. Lote 494: LC 137/2008, prisão preventiva, Lei Henry Borel e teoria do crime.
- Revisão de cada gabarito, alternativas e comentários. As letras foram redistribuídas para evitar a repetição de sequências. Nenhum par detectado pelo motor. Validação sem erros, 25 avisos gerais e 40 arquivos de testes aprovados.
- Fontes dos lotes em `../material/RadarDSO-PCPE/lote493/spec.py` e `../material/RadarDSO-PCPE/lote494/spec.py`. Os gabaritos de duelo são conferidos em `public.gabaritos` com `node scripts/gerar-gabaritos-sql.js --checar`.

**28/12/2026 — v7.354: medida de resultado na tela Desempenho ("O método está funcionando?").**
- `js/medidas.js`, só leitura do histórico: retenção, erros que se repetem e acertos com dúvida. Sem estado próprio e sem mudança no Supabase.
- Retenção = inédita de assunto sem questão NOVA há 21+ dias, com ou sem revisão no meio. Não trocar por "sem ver o assunto": com o teto de revisão perto da prova, a medida ficaria vazia para quem revisa em dia.
- Meta de 80% só no formato da prova, com 20+ respostas ("por enquanto" até 50). A tela não diz "melhorou/piorou" de propósito. Teste: `medidas`.

**27/12/2026 — v7.353: lembrar antes de ver as alternativas (método de estudo).**
- `js/estudo.js` (`pedeLembranca`, `lembrarHtml`, `mostrarOpcoes`, `compararLembrancaHtml`): questão já respondida abre só com o enunciado na guiada, na revisão espaçada, nas erradas e nas filas prontas (SIM sem `modo`). A explicação antiga só aparece DEPOIS do gabarito.
- Fora: adaptativo, intercalado, pré-teste, Português com texto-base, C/E com texto-base e ME de comando genérico (`RE_COMANDO_GENERICO`).
- O tempo de escrita é descontado de `tempoMs`. `.table-wrap`/`.tbl`: tabela do "Seu alvo" não estoura mais no celular. Teste: `lembrar`. Supabase sem mudança.

**27/12/2026 — v7.352: lote 492, 40 inéditas A–E de Processo Penal para a PC-PE (publicação lote a lote autorizada pelo usuário).**
- Ids PCPE-71711 a 71750; próximo id 71751. Custódia com a Lei 15.358/2026 (vídeo é regra), fiança (furto simples agora só com o juiz), Lei 12.830/2013 e aplicação da lei processual. Oito gabaritos por letra; pegadinha `troca-conceito` em só 4 de 40.
- Se o STF decidir as ADIs 7.952, 7.956, 7.957 e 7.958, rever PCPE-71711 a 71716.
- Spec em `../material/RadarDSO-PCPE/lote492/spec.py`. Auditadas pelo professor-banca: 40 gabaritos confirmados; 18 ajustes aplicados; a PCPE-71742 foi reescrita depois da auditoria por semelhança com duas antigas. Banco: 13.748 → 13.788.
- Súmulas 442 e 511 do STJ (lote 489) conferidas no acervo do STJ: redação idêntica, nada a corrigir.

**27/12/2026 — v7.351: lote 491, 40 inéditas A–E de Informática para a PC-PE (publicação lote a lote autorizada pelo usuário).**
- Ids PCPE-71671 a 71710; próximo id 71711. PowerPoint 9, correio 8, redes 6, firewall e antivírus 4, golpes 4, backup 3, segurança 2, malware 2, nuvem 2. Oito gabaritos por letra; certa mais longa em 4 de 40.
- Spec em `../material/RadarDSO-PCPE/lote491/spec.py`, gerada por `gerar_ineditas.py`. Fontes: RFC, NIST, CERT.br, CISA e Microsoft, em paráfrase.
- Auditadas pelo professor-banca: 40 gabaritos confirmados; 13 ajustes aplicados. Banco: 13.708 → 13.748.
- Próximo: Processo Penal (audiência de custódia, fiança, Lei 12.830/2013, aplicação da lei processual) ou rodada do Radar em FCC/IBFC, com nova confirmação da regra 3/7.

**27/12/2026 — v7.350: lote 490, 40 inéditas A–E de Processo Penal para a PC-PE (publicação lote a lote autorizada pelo usuário).**
- Ids PCPE-71631 a 71670; próximo id 71671. Perícias e cadeia de custódia 10, provas 8, ofendido e testemunhas 5, interrogatório 4, flagrante 4, preventiva 4, cautelares 3, inquérito 1, temporária 1. Oito gabaritos por letra; certa mais longa em 5 de 40.
- Gerador novo, para qualquer lote de inéditas: `../material/RadarDSO-PCPE/gerar_ineditas.py` (lê `lote490/spec.py`; leis literais por `{CPP 158}`).
- Auditadas pelo professor-banca: 40 gabaritos confirmados; 10 ajustes aplicados. Banco: 13.668 → 13.708.
- Lacunas para outro lote: audiência de custódia (art. 310 mudou com as Leis 15.272/2025 e 15.358/2026), fiança, Lei 12.830/2013 e aplicação da lei processual.

**27/12/2026 — v7.349: lote 489, 35 questões reais da CEBRASPE para a PC-PE (publicação lote a lote autorizada pelo usuário).**
- PC-MA 2026, Delegado, **gabarito definitivo**; ids `PCPE-MD26-NNN` (NNN = número no caderno). Penal 18, Processo Penal 7, Constitucional 6, Administrativo 4. Só o que cabe nos itens 22.2.3 e 22.2.5 do edital.
- Fora por mudança de lei: 86 e 87 (dependem da Lei 15.358/2026). As demais excluídas são anuladas ou de tema fora do edital; lista em `../material/RadarDSO-PCPE/PROGRESSO.md`.
- Gerador em `../material/RadarDSO-PCPE/lote489` (`spec.py` e `gerar.py`): corrigir na spec e regerar.
- Auditadas pelo professor-banca: 35 gabaritos confirmados; 7 ajustes aplicados. Banco: 13.633 → 13.668.
- Próximo: lote 490 (Processo Penal, inéditas A–E, ids PCPE-71631 a 71670) e lote 491 (Informática).

**27/12/2026 — v7.348: métodos de estudo (sessão guiada, teto de revisão e fila de revisão).**
- `js/sessao-guiada.js`: 50 min em 4 etapas; andamento só no aparelho (`questlab.guiada.v1.<conta>`), não vai ao Supabase.
- Teto (`tetoRevisao`): revisão em até 20% do tempo que falta para a prova, piso de 7 dias. Ler a agenda sempre por `proximaRevisao()`, nunca por `srs.proxima`.
- Fila (`filaRevisao`, `montarFilaDoDia`): vagas 2-1-1 (erro/branco, chute/dúvida, certeza), mais antigas primeiro; cota da meta 30%, 50% no último mês e 100% na última semana. Frações são escolha de projeto.
- Testes: `sessao-guiada`, `teto-prova` e `fila-revisao`. Supabase sem mudança.

**27/12/2026 — v7.347: 92 questões reais da CEBRASPE para a PC-PE (publicação lote a lote autorizada pelo usuário).**
- Lote 487: 60 da PC-MA 2026, Oficial Investigador (ids `PCPE-MA26-NNN`, NNN = número no caderno). **Gabarito preliminar**: quando sair o definitivo, reconferir, corrigir o campo `origem` e reavaliar as que ficaram fora (32, 77, 80, 83, 85).
- Lote 488: 32 da CEBRASPE (2003 a 2026), Constitucional, Penal, Português e Arquivologia. Ids 71xxx viraram `PCPE-R71xxx` para não colidir com as inéditas.
- Geradores em `../material/RadarDSO-PCPE/lote487` e `lote488` (`spec*.py` e `gerar.py`): corrigir na spec e regerar. Provas e gabaritos de 2026 em `../material/provas-2026`.
- Auditadas pelo professor-banca: 92 gabaritos confirmados; ajustes aplicados. Banco: 13.541 → 13.633.
- Próximo: lote 489, PC-MA Delegado 2026 (gabarito definitivo), só o que couber no edital; depois Processo Penal e Informática A–E.

**27/12/2026 — v7.346: 48 questões A–E para a PC-PE (commit e push pedidos pelo usuário).** Lote 486, 36 de Contabilidade (PCPE-71595 a 71630, Agente), e as 12 PCPE-AP de `js/data-pcpe-agente-apoio.js`. Auditadas pelo professor-banca: 48 gabaritos confirmados. Próximo lote de Contabilidade: mais conceitual, itens I–III, menos cálculo.

**26/12/2026 — v7.345: rótulo, comando e título do texto-base não contam mais como parágrafo (commit e push pedidos pelo usuário).** `partesTextoBase` em `js/app.js` separa cabeçalho, parágrafos e fonte; autoria sem "Internet:" e "[...]" isolado também saem da contagem; trechos avulsos ficam sem ¶. Teste em `scripts/testes/texto-base.test.js`. Mantidos como estão por decisão do usuário: subtítulos no meio do texto e o poema "Socorro" (cada verso numerado).

**26/12/2026 — v7.344, publicada com OK do usuário (worktree `../app-lote-estatistica`, sobre a v7.343 `0dce4d7`): lote 485, Redação oficial A–E (pedido do usuário).**
- 28 inéditas da PC-PE (PCPE-71567 a 71594; próximo id 71595), fonte: Manual de Redação da Presidência, 3ª ed., caps. I e II. Gabaritos A6 B6 C6 D5 E5. Banco: 13.465 → 13.493; o assunto tem 56 livres. Lacuna em `js/data.js` atualizada.
- Gerador em `../material/RadarDSO-PCPE/lote485/gerar.js` (2º argumento: texto do Manual, confere as citações): corrigir no gerador e regerar.
- Revisão com os três agentes: nenhum gabarito errado; ajustes aplicados.
- Supabase: 28 chaves inseridas (13.465 → 13.493).
- Próximo lote sugerido pelo estrategista: Contabilidade A–E (~40; duplicatas, folha/provisões, estoques, balancete, DRE). Se o cargo for Escrivão, Arquivologia.

**26/12/2026 — v7.343, publicada com OK do usuário (worktree `../app-lote-estatistica`, sobre a v7.342 `d99d296`): lote 484, Estatística A–E.**
- 40 inéditas da PC-PE (PCPE-71527 a 71566; próximo id 71567): probabilidade 15, tamanho de amostra 8, gráficos e tabelas 7, assimetria e curtose 5, tipos de variáveis 5. Gabaritos 8 por letra; a certa é a mais longa em 1 de 40. Banco: 13.425 → 13.465.
- Gerador e conferência das contas em `../material/RadarDSO-PCPE/lote484` (`gerar.js`, `conferir.py`): corrigir no gerador e regerar.
- Revisão com os três agentes: nenhum gabarito errado; correções de texto aplicadas (principais: 71541, 71545, 71546, 71554). Lacuna de Estatística em `js/data.js` atualizada: 108 A–E livres para treino (fora as reservadas dos cadernos de 2023).
- Supabase: 40 chaves inseridas (13.425 → 13.465).
- Próximo lote sugerido pelo estrategista: Redação oficial A–E (~28): 26 livres para 4 questões do Agente em 2023.

**26/12/2026 — v7.342, publicada com OK do usuário (worktree `../app-correcoes-auditoria`, sobre a v7.341 `f787783`): assuntos unificados e lote 483 (pedido do usuário).**
- `scripts/assuntos.json`: tabela nome antigo → nome único (`assuntos`) e exceções por id (`questoes`), aplicada na montagem (`unificarAssuntos` em `fontes.js`); os lotes-fonte não mudam. Lote novo deve usar os nomes únicos. 4.502 questões mudaram de assunto; trilha do Agente: 495 → 178 assuntos, 148 → 108 fases.
- Questão renomeada leva `av` (posição do nome antigo em `ASSUNTOS_UNIFICADOS`); `assuntoAntigo(q)` devolve o nome. Campanha: `migrarAssuntosUnificados` (uma vez, `assuntosV`), vence se ≥ 50% das questões em ALGUMA trilha já estavam vencidas; antigos em `vencidosAntigos`. Medalha de retenção: contagem antiga vale até `UNIFICACAO_ASSUNTOS_EM` (29/12/2026 UTC); se publicar depois, adiar a data.
- Lote 483: 67 inéditas A–E da PC-PE (PCPE-71460 a 71526; próximo id 71527). Supabase: 67 chaves inseridas (13.358 → 13.425).
- Revisão com os três agentes. Próximo lote sugerido: Estatística A–E (~40).

**26/12/2026 — v7.341, publicada com OK do usuário (worktree `../app-correcoes-auditoria`, sobre a v7.340 `7497672`): frases de bastidor fora dos textos (pedido do usuário).**
- 49 questões, 57 trechos: 15 questões falavam do banco/lote ("ausente do banco", "outra questão do lote") e as outras 34 remetiam a um "item anterior" ou par que o aluno não vê. Só mudaram comentário e `cognitivo.motivo`; Supabase não muda.
- Teste em `anexo-auditoria.test.js`. Specs dos lotes 31, 35, 39, 52, 55, 63, 65, 66, 67, 69, 74, 75, 78, 79, 87, 91, 92, 93, 95, 99, 102, 113, 130, 191, 194, 195, 200, 207 não corrigidos: regerar desfaz.

**26/12/2026 — v7.340, publicada com OK do usuário (worktree `../app-correcoes-auditoria`, sobre a v7.339 `2814769`): códigos internos fora dos textos (pedido do usuário).**
- Eram 14 na anotação; a busca achou 40 questões (25 em comentário, 16 em `cognitivo.motivo`, ES-145 nos dois). O código saiu ou deu lugar ao conteúdo da questão citada. `origem` ainda tem códigos, mas não aparece no app. Nenhum gabarito, enunciado ou alternativa mudou; Supabase não muda.
- Teste em `anexo-auditoria.test.js`. Specs dos lotes 107, 108, 14, 15, 55, 58, 61, 62, 86, 87, 88, 89, 94 não corrigidos: regerar desfaz.

**26/12/2026 — v7.339, publicada com OK do usuário (worktree `../app-correcoes-auditoria`, sobre a v7.338 `20ff634`): regra dos pares também na campanha (pedido do usuário).**
- `montarTesteJornada` usa `semPares`; se faltar item para o teste mínimo (6), completa com o par para não travar a fase. As fichas do briefing também não espelham item do teste (`temParEm`). Rodada já em andamento não muda. Supabase não muda.

**26/12/2026 — v7.338, publicada com OK do usuário (worktree `../app-correcoes-auditoria`, sobre a v7.337 `2fa5f3d`): pares repetidos ou espelhados não caem juntos no mesmo simulado (pedido do usuário).**
- `formamPar`/`semPares` em `js/engine.js`: compara em tempo de sorteio, na mesma disciplina, as palavras do enunciado + alternativa certa, depois de tirar as frases iguais nos dois (texto-base) e o jargão de comando; limiar 0,45. `PARES_MANUAIS` = 4 pares do professor que a comparação não alcança. Vale para lotes novos sem cadastro.
- Medido: 1.108 pares no banco, 504 na trilha PC-PE. Prova oficial sorteada com par: 8 de 200 antes, 0 de 100 depois.
- Aplicado em: Modo Prova (oficial e livre), duelo, simulados (todos os modos), fila do dia, bloco de disciplina, pré-teste e erros rápidos. Se só sobrar o par, a sessão sai menor. Fora: Banco, "Erros com certeza", caderno real de 2023 e campanha (jornada).
- Testes em `scripts/testes/pares.test.js`. Nenhuma questão mudou; Supabase não muda.

**26/12/2026 — v7.337, publicada com OK do usuário (worktree `../app-correcoes-auditoria`, sobre a v7.336): alternativa certa encurtada em 198 inéditas das outras disciplinas (pedido do usuário).**
- Medido por disciplina: nas inéditas A–E a certa era a mais longa em 38% (420 de 1.113); agora 20% (222). Nas de prova real já era 21% e não foram tocadas. Mexidas: TI 53, Penal 40, Português 40, Constitucional 26, Processo Penal 24, Administrativo 15. Nenhum gabarito, distrator ou enunciado mudou; Supabase não muda. 41 comentários ajustados.
- Teste em `anexo-auditoria.test.js`: teto de 25% por disciplina com 50+ inéditas. Specs dos lotes NÃO corrigidos: regerar os lotes 224, 233, 238, 241, 247, 254, 265, 273, 275, 283, 285, 293, 294, 302, 303, 311, 312, 321, 330, 331, 338, 339, 345, 346, 352, 353, 358, 359, 363, 364, 368, 369, 373, 391, 394, 397, 400, 403, 406, 407, 410, 412, 413, 415, 416, 418, 419, 421, 423, 433, 435, 437, 439, 441, 443, 445, 456, 457, 458, 459, 460, 461, 482 desfaz o encurtamento.

**26/12/2026 — v7.336, publicada com OK do usuário (worktree `../app-correcoes-auditoria`, sobre a v7.335): alternativa certa encurtada em 60 inéditas de Legislação de PE (pedido do usuário).**
- A certa era a mais longa em 90 das 143 A–E de PE; agora em 30 (21%; acaso = 20%). Nenhum gabarito, distrator ou enunciado mudou; Supabase não muda. Comentário da certa ajustado onde citava trecho cortado. Teste de proporção em `anexo-auditoria.test.js`.
- Specs dos lotes NÃO corrigidos: regerar 243, 256, 267, 277, 287, 296, 305, 314, 323, 332, 340 ou 347 desfaz o encurtamento.

**25/12/2026 — v7.335, publicada com OK do usuário (worktree `../app-correcoes-auditoria`, sobre a v7.334): demais achados do anexo da auditoria (pedido do usuário).**
- Retiradas (20): PP-054, 079, 097; DA-154; CT-075, 228; ES-660; RL-155, 276; TI-531; PCPE-59745; PT-1462; e PT-553, 556, 626, 1047, 1187, 1282, 1320, 1385 (repetem uma PCPE). Nenhum gabarito trocado. Banco: 13.378 → 13.358. Ao publicar: apagar as 20 de `public.gabaritos`.
- Reescritas/ajustadas: 65 enunciados e 144 comentários; subassunto sem código interno (183); "trecho do trecho" (37); estratégia `sumula-existe` sem a premissa de súmula inventada; `lacunas` de redação oficial; `fundamentoUtil()` em `js/app.js` esconde fundamento que só cita edital/aula. Testes em `anexo-auditoria.test.js`.
- Specs dos lotes PC-PE NÃO corrigidos: regerar 213, 218, 233, 240, 243, 257, 259, 308, 317, 323, 325, 340, 342, 348, 349, 352, 383, 389, 410, 435 ou 437 desfaz as correções.
- Fora: pares repetidos de PE e pares-espelho no mesmo simulado, fusão de assuntos, lotes novos; códigos internos em 14 comentários antigos (RL-004, DH-005, ES-006 etc.). Decreto 9.758/2019: sem notícia de revogação, não confirmado. ADI 7.236 continua à espera do acórdão.

**25/12/2026 — v7.334, publicada com OK do usuário (worktree `../app-correcoes-auditoria`): fila do dia da PC-PE com A–E primeiro (decisão do usuário).**
- `montarFilaDoDia()` em `js/engine.js`: com `formatoProva: "ME"`, cada disciplina saca múltipla escolha antes e o C/E só completa a cota; vale para inéditas e para erros. Cota por disciplina e demais trilhas não mudam. 4 testes em `metas.test.js`.
- Fora da mudança: o Banco (e o botão "Estudar agora" do plano) continua abrindo em C/E; o bloco de 20 do alerta C continua sem preferência de formato.

**25/12/2026 — v7.333, publicada com OK do usuário (worktree `../app-correcoes-auditoria`, sobre a v7.332): trilha PC-PE só com conteúdo programático (decisão do usuário).**
- `EDITAIS.PCPE` em `js/data.js`: `assuntosForaDoEdital` (assunto inteiro), `questoesForaDoEdital` (assunto misto, por id) e `questoesNoEdital` (exceções). `foraDoConteudo()`/`questaoNaTrilha()` em `js/engine.js` aplicam em toda a trilha; "Ver banco completo" ainda mostra, com selo "fora do edital PC-PE". Nenhuma questão alterada; Supabase não muda.
- `q.foraEdital` é marca da PC-AL/SESAU: na PC-PE usa-se `foraDoEditalAtivo()` (improbidade, item 9.4, voltou à questão do dia e à campanha).
- Lote novo: conferir o tema contra os itens 22.2.3 e 22.2.5 antes de incluir. O validador acusa nome de assunto ou id inexistente nas listas.
- Casos-limite mantidos: teoria do crime (item 2 de Penal), ADI (Poder Judiciário), consórcios e estatais (adm. indireta), erro padrão (tamanho amostral), determinantes.

**25/12/2026 — v7.332: correções da auditoria, publicada com OK do usuário (worktree `../app-correcoes-auditoria`, a partir da v7.331).** Correções da auditoria (`../analises/auditoria-2026-12-25/RELATORIO.md`):
- Retiradas (12): RL-237, 247, 279, 577; ES-160, 236, 299, 354, 391; PT-1281; PCPE-62947 (anulada); PCPE-65173 (duas respostas após o STF; rever quando o acórdão sair).
- Gabarito trocado: DP-125 E→C, DA-009 E→C, DA-048 C→E. Reescritas sem trocar gabarito: ES-026, DA-047, PCPE-10472 (anulada, com aviso). Comentários de improbidade: DA-044, PCPE-60060, 53248, 2512, 53253, 54735, 57569, 54736, 54733.
- Reserva: PCPE-3574 em `reservaTambem`; 38 da prova do Escrivão 2023 em `EDITAIS.PCPE.reservaOutrasProvas`.
- Supabase: `public.gabaritos` com as 3 trocas e sem as 12 retiradas (atualizar logo após o push).
- Os specs em `../material/RadarDSO-PCPE/comentarios-piloto/lotes` NÃO foram corrigidos: regerar os lotes 315, 448, 449, 459, 460 e 471 desfaz estas correções.

**23/12/2026 — v7.330: lotes PC-PE 296 a 482 (commit e push pedidos pelo usuário).** Lotes 462–468 e 481 sem arquivo de dados. Feito por worktree a partir de origin/main (v7.329); a pasta local segue atrás do origin. Sem auditoria do professor-banca nos lotes 296–482; bloqueadas e itens a conferir nas notas LOTES-passagem.md e em lotes/parecer-N.json. Gabaritos dos 1.985 itens novos gravados no Supabase em 23/12 (conferidos por md5). Os 53 PCPE23A- (prova oficial 2023) também incluídos a pedido do usuário; tabela = 13.388, igual ao site.

**21/12/2026 — v7.328 (`bc4f568`): trechos literais da lei nos comentários da PC-PE (398 alterados, lotes 212 a 295).** Leis oficiais e ferramentas em `material/leis-oficiais`. Gabaritos PCPE-/PMBA- gravados no Supabase. Pendente: 33 questões de Direito/Legislação sem trecho literal, julgados não conferidos na fonte, lote 296 sem auditoria (só na pasta local), PCPE-45561 bloqueada, modo offline a testar no Chrome.

**21/12/2026 — v7.327: lotes PC-PE 212 a 295 e fim das siglas DSO/QAP no site (commit e push pedidos pelo usuário).**
- 1.307 questões PC-PE (lotes 208–295); lote 296 ficou de fora, sem auditoria. Ids `PMBA-DSOn`/`PCPE-DSOn` viraram `PMBA-n`/`PCPE-n`; `migrarQidsAntigos` em `js/engine.js` converte o histórico local e o da nuvem.
- Correções do professor-banca aplicadas nos specs por `../material/RadarDSO-PCPE/comentarios-piloto/revisao_professor_banca.py`; 8 questões bloqueadas.
- Pendentes: trecho literal da lei no Fundamento dos lotes 212–295; reaplicar `scripts/gerar-gabaritos-sql.js` no Supabase (duelo); conferências na fonte listadas em `../analises/CODEX-correcoes-*.md`.

**20/12/2026 — v7.323 a v7.325 PUBLICADAS com OK do usuário (Pages success e versão no ar verificados em cada uma).**
- v7.323 (`353edb0`): quadrantes de tempo com ação no Meu Perfil.
- v7.324 (`2ea30ae` + `3e7d6a3`): tema escuro Atlas Noturno, visual dos cartões Brier/quadrantes. Corrigido `f.nivel` → `f.confianca` no alerta de excesso de confiança.
- v7.325 (`b39cac5` + `2e2b35f`): login pedido pelo usuário — entrada SEMPRE marfim (mesmo com tema escuro salvo); cena não acompanha o mouse (parallax removido de `auth.js`; "Pausar cenário" mantido); só a chama anima (recorte x 1152–1192, y 68–140 da imagem 1344×756, origem na base); `arquivo-pergaminho.webp` 16:9 com cor quente (+R, −B, saturação 1,45); som `audio/pergaminho-abrir.wav` = recorte do áudio de referência do usuário (2,72–3,28 s + 3,98–4,78 s, 1,31 s, mono 32 kHz). Sons sintetizados por mim foram reprovados — usar áudio real.
- **`versionar.js` NÃO atualiza o `?v=` de assets referenciados dentro de JS/CSS** (som em `auth.js`, imagem em `atlas.css`): ao trocar esses arquivos, atualizar à mão com os 8 primeiros hex do SHA-1 do arquivo e rodar o versionar de novo.
- Publicação sempre por worktree isolado (`git -c core.autocrlf=false worktree add --detach`), porque os lotes 212–215 da outra sessão seguem não commitados na pasta.

**20/12/2026 — Motor adaptativo (SPEC-ADAPTATIVO Fases 1–4) — v7.322 PUBLICADA com OK do usuário (`5495687` código + `4a6684c` versão; Pages success, site = 7.322 e elo-engine.js no ar verificados).**
- Fase 1: export do Caderno de Erros para Gemini Notebook (.md). Fase 2: Brier com declarado × real por faixa no Meu Perfil (sem selo), quadrante de tempo no dossiê, cronômetro pausa com aba oculta (não no Modo Prova). Fase 3: `js/elo-engine.js` (Elo por tema subassunto→assunto→disciplina, piso = acaso do formato, só 1ª tentativa, bônus 85% com piso 0,2 só no termo de dificuldade de pesoAdaptativo). Fase 4: andaime no comentário (estratégias abertas só para iniciante que errou/branco/chutou; compacto para avançado com certeza) e `evitarNovatos` no intercalado.
- Desvios da SPEC aprovados pelo usuário após crítico + estrategista (professor dispensado: nada de conteúdo). Detalhes na memória `motor-adaptativo-spec`. 332/332 testes.
- Versionado num worktree a partir do commit do motor (com `core.autocrlf=false`: com CRLF, `jornada-ficha.test.js` falha por procurar "\n}\n"), porque outra sessão estava editando os lotes 212–215 (lógica, matemática, estatística, português) — esses lotes, `lotes.json` e `js/gerado/` seguem NÃO commitados na pasta.
- Depois (commit local): quadrantes de tempo com ação no Meu Perfil (`quadrantesPorDisciplina`, `acaoQuadrante`: refazer erros rápidos, Caderno filtrado para erros lentos, bloco cronometrado para acertos lentos); agentes dispensados pela regra proporcional.
- Pendentes: botão "revisar erros com certeza"; calibrar dificuldade por acerto agregado; teste do visibilitychange.

**15/12/2026 — Penal PC-PE comentado no padrão v2 — v7.319 PUBLICADA com OK do usuário (`d6a6748`; site = 7.319 e questões novas no dados-base verificados por curl).**
- Pedido: rotina de extração com cópia do trecho essencial da lei no comentário e resoluções o mais completas possível. Padrão v2: resolução = gabarito + núcleo + "Alternativa por alternativa" (todas); fundamento = citação + trecho literal (só texto normativo).
- Lotes `js/data-pcpe-lote208..211-penal-1..4.js` = 162 questões CEBRASPE de Direito Penal do RadarDSO (todo o Penal CEBRASPE do acervo sem duplicata). Pipeline em `../material/RadarDSO-PCPE/comentarios-piloto/` (selecionar.py, spec_dp*.py, gerar_piloto.py, gerar_lote.py com ATUAL/SUB/ASSUNTO_ID/FIX_ALT/TRANSCR, emitir_js.py). Lei conferida até a Lei 15.397/2026 (Planalto; notas em lei-15397-2026.md).
- Exibição: `white-space: pre-line` no comentário (atlas.css), `<span class="pre">` na revisão do simulado, `.jn-ficha-b` e `.jn-erro-enun` com pre-line; Jornada `pontoChave` usa só o núcleo (ou nada, se remete a itens/opções) e esconde armadilha "Marcar X..." (teste `jornada-ficha.test.js`). Modo Prova: "erro vale 0, não desconta" quando a trilha não desconta.
- Três agentes aplicados (duas rodadas). 289/289 testes, validar sem erro, navegador conferido (10.258 questões).
- Pendentes: decidir DSO-Inédita (Legislação PE); comentários longos no celular (recolher "Alternativa por alternativa" em `<details>`?); itens de 4 alternativas rotulados CEBRASPE 2023 com estilo de outra banca; `probReaparecer` sem fonte. Próximas disciplinas sugeridas: Legislação PE, Português, Processo Penal.

**12/12/2026 — patente, conquistas e "apagar simulados" — v7.316, publicada com OK do usuário.**
- O botão "Zerar meu histórico" apagou tudo do administrador. Recuperado da cópia local do Chrome: 1.542 respostas, 1.038 SRS, 19 simulados. Perdido só o simulado de 10 questões feito entre 19h09 e 19h25 de 12/12. Cópia em `../backup-progresso/` (fora do git). Supabase no plano gratuito = SEM backup.
- Decisões do usuário: o botão apaga SÓ simulados; respostas, perfil, patente e conquistas ficam; patente decai sem atividade; conquista é permanente.
- Código: `apagarSimulados`, `patenteAtual` (−1 posto a cada 7 dias completos sem responder, +1 por dia com resposta, vale desde 13/12/2026, XP intacto), `registrarConquistas` (grava em `profiles.conquistas`), conquistas com contagem global. Fila: item mesclado ganha id novo; item retirado não é enviado.
- Migrações aplicadas em 12/12, nesta ordem: `20261212_conquistas_permanentes`, `20261212_profiles_colunas_protegidas` (fecha a falha em que aluno gravava `is_admin`/`plano`; testada como aluno comum), `20261212_eventos_tipo_check`.
- **Coluna nova em `profiles` que o navegador grave precisa de `grant update (coluna) ... to authenticated`** na própria migração; sem isso a fila do aluno trava.
- v7.317: painel admin separa eventos de motivação (card próprio) das falhas; `leitura_no_teto` com rótulo. Tipo novo de evento = CHECK + função + rótulo em admin.js (`admin-eventos.test.js` confere os três).
- Três agentes aplicados. Fora do escopo: `gestao-branco` e XP do branco premiam o branco também em prova A–E sem desconto (professor).

**No ar: v7.314 (`7ab211e`, publicada em 07/12/2026 com OK do usuário; sem migração; site = 7.314 e caderno no dados-base verificados por curl; API de Actions sem cota na hora) — caderno diagnóstico PC-PE 2023 (Agente).**
- `js/data-pcpe2023-caderno-agente.js`: 53 questões A–E reais (60 − anuladas 4, 14, 25, 35, 40, 47, 54), gabarito DEFINITIVO (48 A→C, 49 B→C), `caderno: "PCPE2023-AGENTE"`, `ordemCaderno`. Gerado por `../material/PC-PE-2023-prova/caderno/` (extrair.py → agente.json; spec.py com comentários + bloco de ajustes do professor; gerar.py). Imagens/fórmulas (37, 55, 56, 57, 59) transcritas do PDF.
- Reserva (`questaoReservada`, js/engine.js): caderno + 21 itens do banco que são a mesma prova (`EDITAIS.PCPE.cadernoDiagnostico.reservaTambem`, achados por n-gramas) ficam fora de escopo, filtrarQuestoes (inclusive todo o banco), listas de filtro, revisão e contagens do login/Banco. TI-243 (Q35, anulada) fica.
- Modo Prova ganhou o modelo "Caderno PC-PE 2023" (só trilha PC-PE): 159 min (180 × 53/60). Resultado: nota com anuladas, projeção nas 60, faixa pelo MENOR dos dois (piso 30 / 42 corte 2023 / 44 mediana, rótulo de referência e margem ±3 ESTIMATIVA), P1/P2 com medianas, "onde você perdeu pontos" por disciplina; Escrivão não é comparado com notas de Agente; refação mostra a nota da 1ª vez; aviso se já respondeu no Banco itens desta prova.
- Três agentes aplicados (crítico: vazamento pelo Banco, refação, Escrivão, quebras I–V, contagens; estrategista: projeção/faixa; professor: Q1 Tema 656, Q11, Q13, Q37, Q44, Q48–50, Q53, rótulos de pegadinha). 4 lições no dossiê. 266/266 testes, validar sem erro. Navegador NÃO verificado (preview recusado na execução agendada).
- **Decidido pelo usuário em 07/12/2026:** o caderno fica LIBERADO também no plano gratuito, com comentários (cadernoDoFoco/questoesDoCaderno não passam por questaoLiberada de propósito). Não restringir sem nova decisão.
- **Não feito (próximas etapas):** as respostas do caderno ainda NÃO entram em `diagnosticoDoAlvo`/D_d nem nas estatísticas (estrategista: próxima etapa = meta/D_d no plano dirigido com o caderno dentro); `assunto` das 53 é um por questão (professor sugere o tópico do edital da justificativa oficial); `probReaparecer` 0,7 sem fonte; caderno do Escrivão em fevereiro.

**Antes:** v7.313 (`abde75d`, publicada em 05/12/2026 com OK do usuário; migrações `20261205_eventos_motivacao` e `20261205_sessoes_formato` aplicadas antes do push; Pages success, site = 7.313 verificado): fase 1 do plano de motivação (v7.312, alertas A–F, questão do dia, frases) + revisão com o usuário (textos A–F revisados; corte 2023 42/37 recontado só no "Ver detalhe" do D; limites ESTIMATIVA mantidos; sessão grava `formato`, alerta E só conta simulado no formato da prova com n−brancos ≥ 80%; Simulado e Modo Prova abrem em A–E na PC-PE, Banco segue C/E; questão do dia destaca Dashboard). 260/260. Registro completo: side-session-notes/local_afb2cf32-.../revisao-v7312-parecer.md.
**Pendências da revisão (fora da v7.313):** gravar a trilha na sessão (50 A–E de outra banca no modo livre ainda desligam o E); caderno fixo PC-PE 2023 Agente como simulado diagnóstico; Replanejar só navega; botão da véspera só fecha; página de privacidade; B por dias de estudo; devolutiva do C por assunto; 7 lições do professor-banca registradas no dossiê (commit local, sem push).
O usuário desistiu da PC-AL (06/12); próximo alvo PC-PE (prova 07/03/2027, inscrições até 16/12).
**Próximo:** pendências da seção "Pendente" do PLANO-CONCURSO-ALVO.md (migração `profiles.alvo`, mapeamento de disciplinas, simulado PC-PE 2023, checklist da discursiva).
**Pendente (confirmar com o usuário):** redesenho da logo/marca (`../redesign/redesign-marca.html`).
**Antes:** v7.308 (`ee7104a`, publicado em 03/12/2026 a pedido do usuário: trilha PM-BA completa até o lote 203, 1.200 questões; site = 7.308 verificado). Antes: v7.297 (`3aad53f`, plano de reta final PC-AL; publicado e verificado em 28/11: Pages success, site = 7.297). Antes: v7.296 (`c88d7ae`, corrige o arraste por toque da lupa no pergaminho do login no celular). Verificado em 28/11: Pages `success`, site = 7.296, `main` = `origin/main`.
Antes: v7.295 (`5a19b7a`, pergaminho interativo no login + correções de foco, leitura e layout do login Atlas; imagens `imagens/pergaminho-*.webp`, mudanças em `js/auth.js` e `css/atlas.css`).
Antes: v7.288 (`a5ba3e9`, correções da revisão crítica, seção abaixo).
Antes: v7.287 (`7223a14`, dashboard Atlas + ícones). Banco com 8.718 questões (7.290 C/E + 1.428 ME).
Fase 2 do duelo APLICADA no Supabase em 28/11 (migração `duelo_fase2_remove_contagens_do_navegador`: sem `criar_desafio`/`responder_desafio`; `desafios_select` = desafiante só fora de pendente, desafiado só concluído; tabela estava vazia).
**Publicado (28/11): v7.297 — plano de reta final PC-AL** (`js/data-pcal-plano-reta-final.js`, 36 blocos de 28/11 a 05/12, 8 h/dia; perfil: Escrivão, 8 h/dia só de estudo, prova 06/12 às 08h — o usuário disse 08–13h, o edital no repo diz 4 h 30 (`EDITAIS.PCAL.duracaoMin` 270), o plano usa 4 h 30 e manda conferir o cartão de confirmação; discursiva de tema livre do conteúdo programático; nunca tinha feito simulado completo). Revisado por crítico + estrategista e ajustado (Português em 3 dias, revisão de erros por disciplina via `discs`, exatas reduzidas, improbidade fora). `cardRetaFinal` agora genérico (`planoRetaFinalAtivo`), checks em localStorage `questlab-v1:retaFinal:<userId>` (antes sumiam no F5), ações `prova`/`erros`, Banco aberto pelo cartão fixa `formato: CE`. Teste `scripts/testes/reta-final.test.js` (177 testes). Congelar até a prova: sem lotes novos/migrações; nada de deploy em 05–06/12.
Achados do crítico no duelo, **não corrigidos** (deixar para depois da prova): o desafiante escolhe os qids antes do relógio (servidor deveria sortear); gabaritos no bundle; `recusar_desafio` aceita recusa depois de iniciado; farm com n=1; sem expiração; grants amplos em `desafios`. Detalhes em `side-session-notes/.../critico-duelo-fase2.md`.
Pendente: teste do duelo com duas contas reais.

## Regra permanente (03/12/2026, proporcional desde 20/12/2026): agentes ao fim de etapa
**Os três** em questões/comentários/gabaritos, plano de estudo, sorteio, pontuação, FSRS, motor adaptativo ou Supabase; **só o crítico** em mudança média de interface/lógica; **nenhum** em mudança pequena e aditiva com testes e navegador (avisar o usuário que foi dispensada).
Crítico, estrategista e **professor-banca** (avaliador de banca de concurso). As definições estão em
`QuestLab/.claude/agents/*.md`; se o tipo não estiver carregado, usar general-purpose mandando
ler o arquivo. A memória do professor é `app/.claude/DOSSIE-PROFESSOR.md` (mapa das fontes,
o que foi medido por banca, régua da questão comentada, lições). As lições aprovadas de cada
etapa entram na seção 4 do dossiê: é assim que ele é refinado.

## 03/12/2026 — PM-BA: Direitos Humanos + convenções de Igualdade (v7.310, commit local, NÃO publicada)
- Lote 206 = Direitos Humanos, 48 (spec `pmba206.py`): DUDH 29, Pacto de San José 9, PIDESC 2, Pequim 8.
  Fora por recorte do edital (CADH arts. 1-32; PIDESC 1-15): DSO59734, DSO37438, DSO37431, DSO58926, DSO58922
  (reincluir se o novo edital abrir esses artigos). Duplicata: DSO58946.
- Lote 207 = Igualdade Racial e de Gênero, 17 (spec `pmba207.py`): CERD 7, CEDAW 8, CF 1, Estatuto 1 — o acervo
  as classifica em DH, mas o edital põe os Decretos 65.810/1969 e 4.377/2002 em Igualdade. Igualdade = 68.
- Trilha PM-BA = 1.325. Só Atualidades sem questão (5 no acervo).
- Crítico + professor-banca aplicados: art. 4º CF está no Título I (DSO59740); duas traduções da DUDH
  (DSO62206, DSO53086); CADH art. 27.2 (DSO10283); Protocolo da CEDAW arts. 10, 17, 19 (DSO58945); 13 rótulos
  `troca-conceito` → `literalidade`; nota da EC 117/2022 saiu do enunciado e foi para o comentário.
- Lacunas (acervo não tem): PIDCP, Genocídio, Liga das Nações/OIT (DH); Constituição da Bahia cap. "Do Negro",
  Lei Caó, Leis 10.549/2006-BA e 10.678/2003 (Igualdade); CADH arts. 4.2-4.6, 13, 27; PIDESC arts. 2, 6, 8, 9, 11, 12.
- Estrategista: NÃO publicar 7.309/7.310 antes da prova PC-AL; publicar em 07/12. Depois: Atualidades (autoral,
  ~8 itens ESTIMATIVA) > Constituição da Bahia + Lei Caó > PIDCP/Genocídio. DH tem muita questão para ~3 itens.

## 03/12/2026 — PM-BA: História do Brasil + Geografia do Brasil (v7.309, commit local, NÃO publicada)
- Lote 204 = História do Brasil, 42 questões (spec `pmba204.py`; assuntos: Colônia, Joanino/Independência/
  Império, Bahia — revoltas, Primeira República, 1930/Vargas, Ditadura/redemocratização). Fora: duplicatas
  DSO49364 (= DSO15068) e DSO48539 (= DSO15994).
- Lote 205 = Geografia do Brasil, 18 questões (spec `pmba205.py`; Bahia 11, urbanização/população, energia e
  ambiente, espaço econômico). Fora: DSO16292 (depende de mapa). DSO16294 com aviso (charge desnecessária).
- `gerar_lote.py`: cabeçalho próprio para História e Geografia; `ta: None` no spec agora apaga o texto de apoio.
- Crítico + professor-banca aplicados: Farroupilha 1835-1845; voto aberto vinha da lei eleitoral (CF/1891
  art. 70 não fala de mulheres); poema de Castro Alves (DSO48492) e tabela do milagre (DSO48538) remontados;
  Antonil (DSO13523) para o texto de apoio, rótulo `literalidade` (cópia de Caio Prado com 1 palavra trocada);
  avisos de gabarito discutível em DSO39200, DSO15954, DSO48507, DSO14153, DSO13923, DSO15963.
- Trilha PM-BA = 1.260 questões. Sem questão: Direitos Humanos (71 no acervo) e Atualidades (5).
- Lacunas (acervo não tem; candidatas a autoral depois de 06/12): Conjuração Baiana, 2 de Julho, Dia do Fico,
  Governo Provisório/Revolta da Armada, 1946-1964, Nova República; relevo e clima do Brasil (teoria), eólica/solar.
- Estrategista: próximo = Direitos Humanos (lote 206); depois um lote autoral (Atualidades + itens baianos),
  marcado como autoral, sem `banca` FCC/IBFC.

## 03/12/2026 — PM-BA: Informática + Direito Penal Militar (v7.308, publicada em 03/12)
- Lote 202 = Informática, 32 questões (spec `pmba202.py`; 6 assuntos: SO, texto, planilhas, apresentações,
  internet/nuvem, redes). Excluídas DSO5925 e DSO5912 (resposta depende de valores numa imagem). DSO20926 e
  DSO5965 com `aviso`. Cabeçalho: "conferido contra a documentação e o funcionamento atual dos programas".
- Lote 203 = Direito Penal Militar, 14 questões (spec `pmba203.py`), todas da parte especial (tempo de paz).
  CPM conferido no Planalto em 03/12/2026 com a Lei 14.688/2023 (tirou "ou assemelhado" dos arts. 149-151;
  art. 177 § 1º-A novo; art. 303 "servidor público"). Nenhuma excluída.
- Trilha PM-BA = 1.200 questões. Disciplinas ainda sem questão: História, Geografia, Atualidades, Direitos
  Humanos. ("Legislação Extravagante Federal" do acervo = lote 190 de Igualdade, já feito.)
- Crítico + professor-banca aplicados (Excel pt-BR: vírgula é separador decimal; DSO1031 E = usurpação +
  fim da prevaricação; art. 199 também tem forma culposa; tirada a heurística "absoluto = errado").
- Lacunas (acervo não tem): Informática sem segurança da informação, e-mail (SMTP/POP/IMAP) e redes além de
  HTTP/TCP-IP; Penal Militar sem parte geral e sem art. 9º (crime militar). Autorais só depois de conferir o
  edital SAEB/02/2022.
- Estrategista: cobertura ~53/80 itens (ESTIMATIVA), corte 48. Próximo = História (44) + Geografia (19) juntas
  (~16 itens, ESTIMATIVA); depois Direitos Humanos limitado a ~25-30; Atualidades por último (autoral perto da
  prova).

## 03/12/2026 — PM-BA: Direito Administrativo (v7.307, publicada em 03/12)
- Lote 201 = Direito Administrativo, 97 questões (spec `pmba201.py` + `_a/_b/_c`), 6 assuntos: princípios,
  organização direta/indireta, agências reguladoras e executivas, agentes públicos, poderes, poder de polícia.
  Trilha PM-BA = 1.154 questões. Cabeçalho do lote diz "conferido contra a lei, a jurisprudência do STF e a
  doutrina majoritária" (novo ramo em `gerar_lote.py`).
- Excluídas 4 (motivo no cabeçalho de `pmba201.py`): DSO61670 (LIA pós-Lei 14.230 torna D também certa),
  DSO59975 e DSO59950 (nenhuma alternativa correta; ADCT 19 exige 5 anos "continuados"), DSO60812 (abuso x
  desvio de poder: B tão defensável quanto o gabarito C).
- Gabaritos discutíveis mantidos com explicação no `res`: DSO65156, DSO61678, DSO61675, DSO60704, DSO58743,
  DSO59966, DSO41993, DSO41825, DSO67064, DSO61671.
- Crítico + professor-banca aplicados (Tema 532 com ordem de polícia indelegável, "ausência de tutela" das
  reguladoras como exceção legal, rótulos literalidade, campos `banca` genéricos reescritos).
- Lacuna de conteúdo (acervo não tem): atos administrativos, responsabilidade civil do Estado, controle,
  improbidade, processo administrativo. Conferir no edital SAEB/02/2022 antes de considerar a disciplina coberta.
- Estrategista: cobertura ~40/80 itens (ESTIMATIVA) contra corte de 48. Próximo = Informática (34) + Direito
  Penal Militar (14) em dois lotes curtos (+13 itens, ESTIMATIVA), depois História (44); Direitos Humanos (71,
  ~3 itens) por último e limitado. Antes, ver se "Legislação Extravagante Federal" (51) cai em Igualdade ou
  Penal Militar. O "15%" que o validador dá para Administrativo não bate com 6/80 = 7,5%: conferir a conta em
  `scripts/validar.js`.

## 03/12/2026 — PM-BA: Matemática (v7.306, publicada em 03/12)
- Lote 200 = Matemática, 98 questões (spec `pmba200.py` + `_a/_b/_c`), 7 assuntos: naturais/divisibilidade/
  MMC-MDC 25, equações e sistemas do 1º grau 21, combinatória 16, frações/regra de três 14, 2º grau 9,
  geometria e trigonometria 8, probabilidade 5. Trilha PM-BA: 1.057 questões (cobertura ~34/80 itens, ESTIMATIVA).
- Cada gabarito foi conferido resolvendo a questão (crítico e professor refizeram as 98: todos certos).
  Excluídas: 6 com imagem e DSO57410 (alternativas eram imagens).
- `gerar_lote.py` ganhou `subs(dso, (de, para), ...)`: troca em enunciado e alternativas, usada para
  repor expoentes perdidos na extração (x2 → x², cm3 → cm³, (1/3)-1 → (1/3)⁻¹). O cabeçalho de
  Matemática diz "conferido contra a resolução completa de cada questão".
- Revisão dos 3 agentes aplicada: constante MDCQ com as duas faces do MDC; 9 rótulos invertidos
  (restricao-indevida/exigencia-inexistente) → troca-conceito; ~14 `erro`/`banca` que citavam valores
  ausentes das alternativas reescritos; aviso de redação na DSO12711 e de empate na DSO16419.
- **Pendências (app, depois de 06/12):**
  - (a) Em questão ME, o painel "Padrão da banca" mostra "% caem em CERTO" contando a LETRA do gabarito
    (C = certo, E = errado): `composicaoPadroes` em `engine.js:1747`, `padraoDetectadoHtml` em
    `app.js:653-670`; e `estrategiasDaQuestao` (`engine.js:2428`) oferece técnicas de C/E ("prescindir",
    "Divergiu ⇒ ERRADO"). Correção ~3–5 linhas: filtrar `tipo !== "ME"` / sair cedo em ME. Afeta também
    o DNA do Dashboard na trilha PM-BA (`app.js:1083`, `2809`).
  - (b) `probReaparecer` ("Reaparecimento estimado ≈ 60%") continua sem base (já anotado).
  - (c) Rótulos de pegadinha próprios de exatas no DNA_BANCA (`resposta-intermediaria`, `modelo-trocado`,
    `condicao-ignorada`, `unidade-escala`) e de Português; hoje Matemática usa troca-numerica/troca-conceito.
  - (d) Questões FCC 2008–2012 de outros cargos levam `cargo: ["Soldado PM-BA"]`; conferir se a tela mostra `origem`.
- Estrategista: Matemática basta por ora (acervo esgotado). Próximo = Direito Administrativo (101, ~6 itens),
  depois Direitos Humanos + Penal Militar (85). Baixar o edital SAEB/02/2022 (o conteúdo de Matemática
  não está no repositório) para checar lacunas: porcentagem como tema, juros, razão/proporção, regra de
  três composta, medidas, estatística. Conhecimentos Gerais (~32 itens ESTIMADOS) segue sem fonte.

## 03/12/2026 — PM-BA: Língua Portuguesa (v7.305, commit local, NÃO publicada)
- Lotes 195–199 = Português, 513 questões em 17 assuntos: 195 semântica/tipologia/interpretação (119),
  196 sintaxe (88), 197 concordância/colocação/crase/pontuação (111), 198 classes de palavras e verbo
  (113), 199 conectivos/advérbio/QUE-SE/ortografia (82). Trilha PM-BA: 959 questões.
- Specs divididas em partes `spec/pmbaNNN_[a-z].py`, carregadas em ordem pela principal
  (`_z.py` por último, com as notas). Exec manual exige `g={'__file__': 'spec/pmbaNNN.py'}`.
- O sublinhado do original se perdeu na extração (~145 questões falam em "sublinhado/destacado/
  grifado"; ~110 levaram nota ou colchetes, o resto tem destaque inferível pelo trecho citado). Recursos novos do `gerar_lote.py`, todos por questão no spec:
  `nota(dso, texto)` → "[Nota do QuestLab: o destaque do original se perdeu… texto]" no enunciado;
  `SPEC[dso]["alts"] = {"A": ...}` troca o texto da alternativa (ex.: palavra destacada entre
  colchetes, quando duas alternativas ficariam idênticas); `["ta"]`/`["enun"]` movem um texto que
  veio dentro do enunciado para o textoApoio; `["aviso"]` = nota livre (ex.: alternativa ajustada
  porque o original tinha duas idênticas — DSO3779, DSO66408).
- Excluídas: DSO20848 (afirmativas I–V faltando), DSO3787 = DSO6058 e DSO3768 = DSO6052
  (duplicatas exatas), DSO17331 (gabarito trata VTI + se como passiva; é sujeito indeterminado)
  e ~20 que dependem de imagem (baixar exige permissão do usuário).
- Gabarito discutível seguido com aviso no comentário: DSO3760, DSO58019, DSO3778, DSO17381,
  DSO17503, DSO17687, DSO58037, DSO65847, DSO59130.
- **Revisão de fim de etapa (3 agentes), aplicada:** excluídas DSO3765 e DSO66412 (mesmo critério da
  DSO17331: pela gramática tradicional nenhuma alternativa sobra) e DSO65823 (gabarito "V.Sa. está
  equivocada" para Rousseau); notas em DSO17384, DSO20862, DSO14219, DSO17463, DSO17375, DSO14217,
  DSO3761, DSO61579; lixo da fonte tirado da alternativa D da DSO16911; constantes HIF, INV e CRASE
  corrigidas; "molde repetido" e "absolutos nas erradas" deixaram de ser apresentados como padrão
  de banca; 4 rótulos de pegadinha reclassificados; cabeçalho dos lotes de Português fala em
  norma-padrão (não "letra da lei"); `validar.js` passou a medir o texto-base de Português só da PC-AL
  (a PM-BA mascarava o aviso: 38% → 20,6% real).
- **Pendências apontadas e NÃO feitas:** `fundamento` genérico em ~329 questões ("Crase.") e
  `comoBancaPensa` vazio em ~138 ("Molde da FCC."); `peg` = troca-conceito em ~96% (precisa de rótulos
  de Português no DNA_BANCA); [sic] nos enunciados com desvio (DSO58019, DSO17687); correções menores
  de `res` em DSO47549, DSO65824, DSO50833, DSO44911, DSO3759; lacunas: funções da linguagem (0),
  discurso direto/indireto (3). dados-base.js cresceu 18% (8,7 → 10,3 MB): publicar só depois de 06/12.
- Estrategista: próximo = Matemática (105 no acervo, ~8 itens ESTIMATIVA), depois Administrativo (101)
  e Direitos Humanos + Penal Militar (85). História/Geografia/Informática/Atualidades (102 questões
  para ~32 itens ESTIMADOS) e Igualdade (acervo esgotado) precisam de outra fonte. Depois de 06/12:
  marcar o simulado PM-BA como "cobertura parcial: 26/80 itens".

## 03/12/2026 — PM-BA: Direito Penal (v7.304, commit local, NÃO publicada)
- Lotes 193 e 194 = Direito Penal (98 + 96 questões; specs `spec/pmba193.py` + `pmba193_b.py`
  e `pmba194.py` + `pmba194_b.py`). Spec longa demais para o shell do Windows: a 2ª metade vai
  num `_b.py`, carregado no fim da principal com `exec(open(...))` (mesmo namespace do `q`).
- 4 questões ficaram de fora por gabarito errado ou desatualizado: DSO63076 (C contraria o
  art. 23), DSO59621 (repouso noturno dado como "metade"; o art. 155, §1º diz 1/3), DSO59619
  (B e E corretas: roubo e extorsão simples têm a mesma pena) e DSO66211 (ação penal dos
  crimes sexuais mudou com a Lei 13.718/2018). Seguem a banca, com aviso no comentário:
  DSO66058, DSO66062, DSO46364, DSO63286 e DSO63392 (mais as já anotadas do lote 193).
- Trilha PM-BA: 446 questões (Constitucional 202 + Penal 193 + Igualdade 51). Falta:
  Português 540, Matemática 105, Administrativo 101, Direitos Humanos 71, História 44,
  Informática 34, Geografia 19, Penal Militar 14, Atualidades 5.
- `versionar.js X.Y` fixa a versão (útil para reversionar sem pular número).
- **Revisão de fim de etapa (1ª rodada dos 3 agentes), aplicada em `spec/pmba_penal_ajustes.py`**
  (exec no fim de pmba193.py e pmba194.py):
  - `assunto` pelo 3º nível do RadarDSO: Fato típico 30, Ilicitude 29, Culpabilidade 24, Erro de tipo e
    descriminantes 15, Consumação e tentativa 33, mais Patrimônio 32, Pessoa 14, Administração 9, Sexual 7.
  - DSO51190 saiu por quase-duplicata da DSO41998. Penal fica com 193 e a trilha PM-BA com 446.
  - Corrigidos os comentários de DSO6337, DSO71276, DSO66106, DSO44338 × DSO59641 (cruzados),
    DSO4710/64607/59620 (Lei 10.684/2003), DSO66209 e mais 7 menores; 4 rótulos `negacao-dupla`/
    `troca-numerica` → `literalidade`; macetes de tentativa e de corrupção.
- **Pendências apontadas e NÃO feitas:**
  - (a) `probReaparecer` vem de uma tabela fixa por dificuldade (`gerar_lote.py:54`) e o app mostra
    "Reaparecimento estimado ≈ 60%" (`js/app.js:1934`). É número sem medição, em todas as trilhas;
    mexer no app.js só depois de 06/12.
  - (b) `detalhes-direito-penal.js` cresceu 47% com a PM-BA, e quem estuda para a PC-AL baixa esse
    peso a mais. Por isso publicar 7.302–7.304 só depois de 06/12.
  - (c) Os nomes de `assunto` da PM-BA levam prefixo ("Código Penal — ") e os da PC-AL não.
  - (d) Estrategista: Português a seguir, em 5 lotes por assunto, mantendo os textos de apoio
    inteiros (470 de 540 têm `texto_apoio`). Depois Administrativo e, em seguida, Penal Militar com
    Direitos Humanos. História, Geografia, Atualidades e Informática têm acervo fraco (102 questões
    para ~32 itens ESTIMADOS) e precisam de outra fonte.

## 03/12/2026 — PM-BA: Direito Constitucional (v7.303, commit local, NÃO publicada)
- Lotes 191 e 192 = Direito Constitucional (101 + 101 questões; specs `spec/pmba191.py` e
  `pmba192.py`, que usam um helper `q(...)` em vez de dict literal). Gabaritos conferidos
  contra a CF/88, já com EC 131/2023 (perda de nacionalidade), EC 133/2024 (30% pretos e
  pardos) e EC 114/2021 (renda básica). DSO67037 (lei estadual que pune policial civil por
  se manifestar) segue o gabarito da banca e o comentário avisa que a questão é discutível.
- `validar.js`: a regra de enunciado duplicado agora compara enunciado + alternativas quando
  a questão tem `alternativas` (comandos genéricos de ME repetiam; caso PMBA-DSO42099 x DSO61055).
- Trilha PM-BA: 253 questões (Constitucional 202 + Igualdade 51). Falta: Português 540,
  Penal 198, Matemática 105, Administrativo 101, Direitos Humanos 71, História 44,
  Informática 34, Geografia 19, Penal Militar 14, Atualidades 5.

## 29/11/2026 — Trilha PM-BA, fase 1 (v7.302, commit local, NÃO publicada)
Decidido com o usuário: entrar com as 1.384 questões FCC/IBFC do RadarDSO
(`material/RadarDSO-PMBA/radardso-pmba-com-gabarito.json`, gabarito completo)
em lotes JÁ comentados, por disciplina; e isolar a PM-BA da PC-AL.
- `EDITAIS.PMBA` (`formato: "ME"`, `concursos: ["PMBA"]`, `descontoPorErro: false`,
  `dataProva: null`, 50 + 30 itens do edital SAEB/02/2022; divisão por disciplina é
  ESTIMATIVA tirada do gabarito extraoficial, conferir no edital novo).
  `INTELIGENCIA.PMBA`: contagem do acervo RadarDSO por tema (rotulada como tal), sem predições.
- Isolamento: `questaoNaTrilha()` em engine.js (trilha com `concursos` só vê essas
  origens; elas somem das outras). Validador e `escopo.test.js` usam a mesma regra.
- `formatoPadrao()` substitui `FORMATO_PADRAO` nas telas (PM-BA abre em A–E);
  projeção de corte desligada para trilha ME; feedback da resposta sem "−1 ponto".
- Lote 190 = Igualdade Racial e de Gênero (51 questões, Leis 7.716/9.455/11.340/12.288).
  Pipeline: `material/RadarDSO-PMBA/spec/pmbaNNN.py` → `python -I gerar_lote.py . NNN slug "título" "disciplina"`.
  IDs `PMBA-DSOnnnnn`. Mapeamento de disciplinas DSO → app: Português → Língua Portuguesa,
  História → História do Brasil, Geografia → Geografia do Brasil, Legislação Extravagante
  Federal → Igualdade Racial e de Gênero; as demais com o mesmo nome.
- **Falta antes de publicar** (e só depois da prova PC-AL de 06/12): os outros ~1.333
  itens (Português 540, Constitucional 202, Penal 198, Matemática 105, Administrativo 101,
  Direitos Humanos 71, História 44, Informática 34, Geografia 19, Penal Militar 14,
  Atualidades 5; 31 com imagem a conferir); correção de Simulado/Modo Prova ainda é
  "estilo CEBRASPE (1 líquida)" e textos do Raio-X/DNA falam de CEBRASPE; cabeçalho do
  Banco diz "estilo CEBRASPE". O bundle de boot cresce com cada lote (1,33 MB gz hoje).

## 27/11/2026 — Correções da revisão crítica (v7.288)
Achados conferidos por subagente crítico e testados no preview `questlab-app` (porta 8080), 360 px:
1. `[hidden]{display:none!important}` em styles.css: o `.btn` (inline-flex) anulava o `hidden` e o Confirmar aparecia antes da escolha; o rótulo volta a "Confirmar" ao desfazer (app.js e desafios.js).
2. Links de **período** no enunciado: "último período do texto", "N período do M parágrafo", "N período do texto" → `irAoParagrafo(qid,k,s)` realça só a frase (`.q-periodo`, id `qtp-<id>-<k>-s<n>`). `periodosDoParagrafo` devolve null em fronteira duvidosa (abreviação, inicial, reticências, número após ponto) e o link cai para o parágrafo. Medido no banco: 3 de 388 parágrafos duvidosos; ~50 citações ficam sem link porque o texto-base é um recorte e o item cita a numeração do original (correto: sem palpite). "Período do trecho" não vira link.
3. `responder()`: veredito entra, rola (item fixo) e recebe foco ANTES do `await carregarDetalhes`; a explicação preenche `#qcm-<id>`; botão do simulado entra antes da espera (insertAdjacentHTML). Se o arquivo carregar sem o comentário do item, mostra aviso em vez de TypeError.
4. Login celular: `margin:0` no `.auth-card` do Atlas e `padding-right:52px` na senha.
5. Botão Recolher reaberto via `recolherItem(qid,false)` ao responder; o duelo passa a ligar as referências ao texto.
Verificar deploy: `node scripts/deploy-status.js`. Testes: `npm test` (165 passando).

## Sessão de 26/11/2026 (tarde) — Redesenho visual "Atlas de prova" (protótipo, fora do app)

Pedido em 7 etapas. Etapas 1–6 feitas; **etapa 7 (integrar ao app) aguarda aprovação
explícita do protótipo**; push só com pedido explícito dessa etapa.
- Direção escolhida pelo usuário: **B · Atlas de prova** (papel marfim #F3ECDD, tinta
  petróleo #0E3B45, cobre #B0622F só em linhas/aros, cobre-texto #8A4519; títulos Archivo
  Narrow, texto-base Source Serif 4 18/28 celular e 20/31 desktop, controles Inter).
  A direção A · Observatório (criatura/íris) foi descartada.
- Tudo fora do repositório `app/`, sem commit: `QuestLab/redesign/entrega-1/` (achados da
  etapa 1 + direções A/B) e `QuestLab/redesign/prototipo/` (`index.html`, `proto.css`,
  `proto.js`; **`entrega.html` = resumo com antes/depois, crítica corrigida e decisões
  pendentes**; `versao-antes-critica/` = cópia anterior às correções).
- Preview: configuração `questlab-redesign` (porta 8090) em `QuestLab/.claude/launch.json`;
  abrir `/prototipo/index.html` (`?estatico` antes do `#` desliga a animação).
- **Decisões tomadas (26/11, recomendação do crítico aceita pelo usuário) e já aplicadas
  ao protótipo:** ação principal petróleo `#113E40` com texto `#F5EFDF` (cobre só na lente e
  nas medalhas); escolher → confirmar (no estudo libera o gabarito; no duelo avança ao
  próximo item); Source Serif 4 só no texto-base, Inter no enunciado/alternativas; medalha =
  8/10 inéditas do assunto + 4/5 inéditas adicionais entre 7 e 14 dias depois (15 distintas,
  sem dica); desempate líquida → menos erros → menor tempo, empate total divide a colocação;
  XP = 10 por acerto e 2 por erro na 1ª tentativa sem dica, +5 por revisão correta após 7+
  dias (1× por item), fora do placar competitivo; `¶ n` na margem só com 2+ parágrafos;
  abertura com lente parada sobre "turma" (decidido). Branco confirmado = 6 XP no treino C/E
  (média do chute, (10+2)/2), 1× por inédita sem dica; pular sem confirmar = 0. Exemplo do
  protótipo: 1.013 XP.
- **Pré-requisito da Arena na etapa 7** (confirmado pelo usuário no código do cliente): o
  cliente envia contagens de acertos/erros/brancos e mostra a nota do adversário no convite
  e durante a rodada. O servidor precisa validar os itens da rodada, calcular a pontuação a
  partir das respostas, registrar o tempo do desempate e liberar os dois placares só depois
  que ambos concluírem.
- **Crítica rodada 3 (26/11) aplicada ao protótipo** (tabela em `entrega.html`): escolha marcada
  ≠ Confirmar (contorno + ✓; só o Confirmar preenchido); menu "☰ Menu" do app no celular;
  ordem Certo/Errado → branco → confiança → Confirmar; cobre só em lente/medalhas/realce/links
  de trecho (`.rot` em cinza); campeonato 08/11–05/12 (antes da prova); medalha de Pontuação;
  veredito mostra o XP do treino; alvos ≥ 44 px. Pendente: a 200% o item recolhido esconde
  o link "último período".
- **Etapa 7 (aprovada em 27/11) — 4 commits, sem push:**
  `27655d7` v7.282 base visual + leitura (`css/atlas.css`, fontes em `fonts/`, tema claro =
  Atlas e padrão com migração única `config.visualAtlas`, texto-base em ¶ com links de
  parágrafo, item fixo + barra de resposta, escolher→confirmar, veredito e comentário novos);
  `bc1e711` v7.283 login (mesmos IDs/fluxos de `auth.js`, prancha com lente sobre "turma");
  `9e0eb0a` v7.284 Desempenho (view nova), XP novo (`detalharXP`, sem bônus de simulado —
  patente pode cair para quem repetia muito) e medalha de retenção (`medalhasRetencao`),
  testes em `scripts/testes/atlas.test.js`; `ca18a55` v7.285 Arena só visual.
- **Servidor do duelo — APLICADO no Supabase em 27/11 (aprovado pelo usuário), cliente v7.286:**
  migração `supabase/migracoes/20261127_duelo_placar_no_servidor.sql` (aditiva): tabela
  `gabaritos` (8.718 itens, md5 conferido = `node scripts/gerar-gabaritos-sql.js --checar`),
  status `jogando`, colunas `versao`/`*_iniciado_at`/`*_respostas`, RPCs `iniciar_duelo`,
  `iniciar_resposta_duelo` (2ª chamada encerra com brancos), `enviar_respostas_duelo`
  (placar e tempo no servidor; desempate líquida → erros → tempo → empate), `meus_desafios`
  (placar do outro só com concluído); política `desafios_select` esconde do desafiado duelos v2
  pendentes; `responder_desafio` recusa v2. Testado no servidor com ROLLBACK.
  **A cada lote novo de questões:** `node scripts/gerar-gabaritos-sql.js --compacto` e aplicar
  o SQL (senão o duelo recusa os itens novos com "questoes fora do servidor"); conferir o md5.
  **Fase 2 — aplicada em 28/11** (bloco comentado no fim da migração: remove
  `criar_desafio`/`responder_desafio` e a leitura direta de pendentes).
- Diagnóstico original (antes da migração):
  `criar_desafio`/`responder_desafio` gravam contagens do navegador (sem gabarito no servidor,
  sem conferir n); o desafiante joga antes de o desafio existir (pode refazer e mandar a
  melhor); a política `desafios_select` mostra ao desafiado a líquida do desafiante; tempo vem
  do navegador; desempate do servidor = líquida → tempo. Plano proposto (aguarda aprovação):
  tabela `gabaritos(qid, gabarito)` semeada do banco; RPC `iniciar_duelo` cria o desafio
  ANTES de jogar (qids sorteados, `iniciado_at` do servidor, 1 tentativa); RPC
  `enviar_respostas_duelo(id, respostas[])` calcula acertos/erros/brancos e tempo no servidor;
  leitura via RPC que só devolve o placar do outro quando os dois concluíram (revogar SELECT
  direto da tabela); desempate líquida → menos erros → menor tempo → divide. Depois disso,
  ligar no cliente o placar fechado e o desempate novo. Campeonato (temporadas) não existe
  no servidor; o troféu fica "nenhum ainda".

## Sessão de 26/11/2026 — Modo Campanha (gamificação em fases)

Pedido do usuário: estudo como game em fases progressivas; cada fase explica a
matéria, aplica teste, só avança quem prova que aprendeu; reprovou → reexplica e
desafia com questões novas. Depois: conquistas emocionantes, estilo ajustado ao
"modelo" (interpretado como CEBRASPE + tema policial PC-AL — **não confirmado
pelo usuário**). O usuário pede **"ative o agente crítico"** antes de implementar:
feito com um subagente general-purpose no papel de crítico (não há tipo de agente
"crítico" instalado). Repetir esse fluxo quando ele pedir.

Commits: `f2395da` (v7.280, campanha) e `af2f3f0` (v7.281, medalhas + correções).

**Arquivos:**
- `js/jornada-engine.js` — regras puras (testáveis). Comentário de topo lista as
  8 decisões de desenho e o motivo de cada uma. Ler esse cabeçalho antes de mudar.
- `js/jornada.js` — interface (mapa, dossiê, HUD, resultado, reforço, medalhas,
  `medalhasPerfilHtml()` usada no Perfil).
- `scripts/testes/jornada.test.js` (19 testes); `harness.js` carrega jornada-engine.
- CSS: bloco "MODO CAMPANHA" no fim de `css/styles.css`.
- `js/app.js`: VIEWS ganhou campo `secao` (sidebar agrupa por seção, não por
  índice); `questaoCardHtml` aceita `semHistorico`, `onRegistrado` (estado, antes
  do await da explicação) e `onRespondido` (UI, no fim de `responder()`).

**Regras do jogo (não desfazer sem rever o motivo no código):**
- Operação = disciplina da trilha, ordem por peso do edital, todas em paralelo;
  fases lineares dentro da operação; Alvo principal (chefão, 15 itens, sem dossiê).
- Fase = grupo de assuntos NORMALIZADOS (≥30 itens; menores viram missão mista).
  O banco não comporta "assunto × nível" (333 de 631 assuntos têm <10 itens).
- Teste: 10 itens ordenados ●→●●●, 3 vidas (erro custa; branco não), líquido ≥60%.
- Dossiê: fichas de itens FORA do teste, sem enunciado/gabarito, excluindo itens
  parecidos (Jaccard) — o banco tem pares V/F deliberados.
- Item visto nas últimas 48h (respondido ou lido em ficha) nunca entra no teste;
  sem 6 frescos, a fase pede intervalo.
- Progresso: localStorage `questlab-v1:jornada:<userId>` (fases, vencidos por
  assunto, vistos, stats, medalhas, run) + conclusão derivada do histórico
  sincronizado; conclusão nunca é revogada. Sem migração no Supabase.
- 9 medalhas com raridade; premiam competência CEBRASPE, não volume. **Cortadas
  pelo crítico, não reintroduzir:** medalha por padrão do DNA (explora viés do
  acervo), missões diárias, som, medalha de combo.
- Também mudou fora da campanha: conquista global `gestao-branco` agora premia
  USAR o branco sem errar (antes premiava nunca usar); XP do branco = 3 (= erro).

**Testar no navegador sem login** (não usar credenciais reais): preview
`cebraspe-lab-static` (porta 8080) e no console:
`APP_STATE.config.plano="completo"; APP_STATE.config.concursoFoco="PCAL"; iniciarApp(); navigate("jornada")`.
Ao terminar, `localStorage.removeItem(chaveJornada())`.

**Pendências da campanha:**
- Coluna XP do painel admin vem do servidor (RPC) — pode estar com a regra antiga do branco (+1).
- Confirmar com o usuário a interpretação de "estilo ajustado para o modelo".
- Interpretação de Texto rende fichas fracas (conteúdo ligado ao texto-base).
- 39% dos comentários têm `fundamento` = só citação da fonte; a ficha usa a resolução nesses casos.

## Sessão de 21/08/2026 (a mais longa até então: correção crítica → conversão ME → desempenho → auditoria de incidência → pesos)

1. **Corrigido "Envio travado"** — CHECK do Supabase só aceitava C/E/B; respostas ME
   ficavam presas na fila e travavam tudo atrás. Ver commits `b0e25fe`, `f59fdb4`.
2. **Lote 98** — início da conversão do banco para ME (5 itens, Princípios penais).
   **Regra fixada:** o banco C/E tem pares deliberados (verdadeiro/falso do mesmo
   ponto); juntar os dois num item ME vaza a resposta por contradição. Nenhum campo
   marca os pares — só dá para detectar lendo. Conversão é manual, não por script.
3. **Desempenho** (`caa6350`) — escopo e regex do detector memoizados, render 4x
   mais rápido (Raio-X: 192ms → 17ms).
4. **Auditoria de incidência de temas — o grosso da sessão.** Ver seção própria abaixo.
5. **Campo de procedência por disciplina** (`264d403`) — cada peso agora diz se foi
   `medido`, decidido `edital`, por `analogia` ou `estimado`. Selo visível no Raio-X
   só onde NÃO foi medido (7 de 15 disciplinas são medidas; 8 não).

## Auditoria de incidência — resumo da investigação (não repetir o processo)

**Pergunta original do usuário:** os pesos do app (`itensPorDisciplina`) seguem
estatística real da banca, ou são chute? Resposta: eram rateio editorial por
faixa de prioridade, nunca conferido contra prova.

**Tentativa 1 — classificador automático por regex** sobre comandos "julgue os
itens" extraídos de PDFs de 5 cadernos de PC (PC-DF, PC-SE, PC-PE). **Reprovado**
na calibração: rodado contra a PC-AL 2021 (única prova com contagem manual
preexistente, 120/120 conferida), errou Direitos Humanos por −12 e Ética por +11.
Causa: padrão de "ética" era largo demais e vinha cedo na lista, sequestrando
blocos inteiros. Corrigido (v2: ordem específico→geral, herança do comando
seguinte) e recalibrado a 0% de erro — **mas esse 0% não generaliza**: removendo
as frases copiadas da própria prova de calibração, o erro sobe para 20%. Testado
contra PC-SE Escrivão (fora da amostra): errou 62 de 90 itens (69%). Testado
contra PC-PE 2023 (que é ME, não C/E): 45% das questões sem classificar.
**Conclusão: script não é confiável para isto. Não retomar essa linha.**

**Tentativa 2 — leitura manual, bloco por bloco.** Funcionou. 5 cadernos lidos à
mão (PC-AL 2021 já existia; PC-DF Agente/Escrivão e PC-SE Agente/Escrivão feitos
nesta sessão), 476 itens no total, cada soma conferida contra o número de itens
capturados. Resultado em `js/data-incidencia-pc-manual.js`.

**Achados que já eram esperados:**
- Processo Penal, TI, Direito Constitucional, Direito Penal, Direitos Humanos
  aparecem nos 5 cadernos — confirma peso alto.

**Achados que corrigiram o app:**
- Ética e Legislação Institucional são conteúdo **estadual** — só a PC-AL 2021
  serve de evidência para elas (a média entre estados dilui, porque cada estado
  tem outra lei). As duas estavam subponderadas.
- TI e Segurança Cibernética: o histórico de 2021 (8 itens) está desatualizado —
  o edital 2026 expandiu a disciplina para 23 tópicos (IA, LGPD, Python, MITRE,
  NIST). Decisão: edital vence histórico aqui.
- Direito Constitucional: o edital 2026 reduziu a disciplina a **1 tópico**
  (CF/88 — Direitos e Garantias + Segurança Pública), contra 12 itens no
  histórico de 2021. Decisão: edital vence histórico aqui também — é a aposta
  mais discutível da revisão, reverter se sair evidência nova.
- **Duas disciplinas apareceram na medição e não existem no banco/edital
  carregado:** Medicina Legal (12 itens em 2 cadernos) e Arquivologia (10 em 1).
  Não resolvido — conferir se o edital PC-AL 2026 as prevê em algum tópico.

**Pesos aplicados** (`js/data.js`, `EDITAIS.PCAL.prioridade` +
`itensPorDisciplina`, deriva automaticamente — não escrever peso à mão, o
validador recalcula e barra o build se divergir):

| Disciplina | Procedência | Peso |
|---|---|---|
| Língua Portuguesa | medido | 14,3 |
| TI e Segurança Cibernética | edital | 10,7 |
| Direitos Humanos | medido | 8,9 |
| Ética no Serviço Público | medido | 7,1 |
| Raciocínio Lógico-Matemático | analogia | 5,4 |
| Atualidades | estimado | 3,6 |
| Processo Penal | medido | 10,4 |
| Direito Penal | medido | 10,4 |
| Direito Administrativo | medido | 10,4 |
| Legislação Institucional (AL) | medido | 10,4 |
| Direito Constitucional | edital | 7,8 |
| Legislação Especial | estimado | 6,5 |
| Contabilidade | analogia | 6,5 |
| Estatística | analogia | 5,2 |
| Crimes Cibernéticos | estimado | 2,6 |

Documentos de referência (não apagar): `AUDITORIA-INCIDENCIA-TEMAS.md` (diagnóstico
inicial), `REVISAO-PESOS-2026.md` (proposta + aplicação real), `js/data-incidencia-pc-manual.js`
(dado bruto dos 5 cadernos, comentado com o método).

**Conferência posterior da própria revisão** (o usuário pediu para verificar se
tendências e incidências tinham sido ajustadas corretamente — e não tinham, de
todo). Três defeitos achados e corrigidos:
1. RLM e Estatística estavam com selo `estimado` ("sem medição") tendo 18 e 20
   itens contados em 3 cadernos cada — mesma situação de Contabilidade, que
   estava como `analogia`. Viraram `analogia`. Os pesos NÃO mudaram: a faixa é
   grossa (unidade de 2,6 no bloco P2) e 5,2 já é o valor mais próximo do
   medido 5,4 que a grade consegue expressar; mexer na faixa deslocaria todo o
   bloco para perseguir 0,2.
2. `INCIDENCIA_PC_MANUAL` viajava no bundle sem consumidor e sem validador —
   não estava em `GLOBAIS_PUBLICAS`. Registrada, e agora `scripts/validar.js`
   confere a aritmética dos 5 cadernos e refaz o `agregado` a partir deles.
3. O parágrafo de leitura do Raio-X dizia "20 itens para peso 12,7" com a
   tabela logo acima dizendo 14,3 — número em prosa que a revisão de pesos
   deixou para trás. Passou a ser derivado da mesma fonte da tabela.

A invariante nova em `validar.js` confronta cada selo contra a medição
(`medido`/`edital` exigem presença no caderno da PC-AL; `analogia` exige
presença fora dela e ausência nela; `estimado` exige ausência em todos).
As quatro regras foram testadas por sabotagem.

**O que continua NÃO ajustado, e é intencional:** a incidência por TEMA
(`FREQUENCIA_TEMAS`, o que marca um tema como alta incidência na tela) segue
100% derivada dos 120 itens da PC-AL 2021. A medição dos 476 itens é em nível
de DISCIPLINA. Tema cobrado em Sergipe não transfere para Alagoas, então subir
os 5 cadernos ao nível de tema exigiria decidir equivalência de tema entre
editais estaduais — não foi feito.

## Convenções fixas (não perguntar de novo)
- **Todo texto para o usuário em pt-BR.**
- **Nunca dar `git push` sem pedido explícito.** Commitar é ok; sempre reportar se não deu push.
- Pipeline por lote: extrair PDF → escrever `js/data-*.js` → `node scripts/validar.js` → `node scripts/versionar.js` → verificar no browser preview → commit detalhado em pt-BR.
- Nunca inventar estatística; medir e citar. Se não dá pra medir, marcar como estimativa (ver campo `procedenciaPeso`).
- Regra de conflito normativo: a lei mais recente prevalece.
- **Fins de linha:** editar `js/engine.js` ou `js/data.js` pode deixar CRLF misto (autocrlf não normaliza arquivo misto). Sempre checar `git diff --stat` antes de commitar — se um arquivo mostrar milhares de linhas alteradas por uma edição pequena, rodar normalização LF manual antes do `git add`.
- **Extração de PDF:** usar `pdfjs-dist` via npm no scratchpad (não persiste entre sessões, recriar se precisar). Cadernos CEBRASPE vêm em 2 colunas e às vezes com páginas fora de ordem ou sem camada de texto (imagem) — sempre verificar taxa de captura antes de confiar num número.
- **Classificação automática de tema por regex sobre comando da banca: não confiável.** Ver "Auditoria de incidência" acima. Se precisar de mais cadernos, ler à mão.

## Pendências conhecidas (não bloqueantes)
- Medicina Legal, Arquivologia e Conhecimentos regionais apareceram na medição de incidência e não estão no edital carregado — conferir edital PC-AL 2026. O validador agora emite aviso com os três a cada rodada, para não sumirem de vista.
- Amostra do plano gratuito (`js/plano-gratis.js`) não tem nenhum item ME.
- Lote 98 (conversão ME) parado em 5 itens. Fila sugerida por potencial: Estatuto da PC-AL (13), Lógica proposicional (11), Estatuto do Desarmamento (8), Banco de dados (6), Constituição de Alagoas (6). PC-PE 2023 confirma que a CEBRASPE usa ME em prova de PC, no mesmo formato I/II/III adotado no lote 98.
- Direito Constitucional a 7,8 (peso baixo) é a decisão mais discutível da revisão de pesos — reverter se a prova de 2026 contrariar.
- Falta o mesmo tratamento de procedência para a trilha SESAUAL_FISIO (hoje sem `prioridade`/`procedenciaPeso`, `procedenciaDoPeso()` retorna `null` para ela sem quebrar).

## Plano em espera (não confirmado se ainda quer)
`C:\Users\Jonathas Asus Rog\.claude\plans\twinkling-enchanting-snail.md` — "Refinamento de UI/UX do Dashboard". Não relacionado ao trabalho desta sessão. Só retomar se o usuário pedir.
