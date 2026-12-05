# Plano "concurso-alvo" — APROVADO pelo usuário em 05/12/2026

Síntese do estrategista + crítico (05/12/2026). **Nenhuma linha implementada ainda.**
O usuário aprovou as 9 decisões abaixo; o que não estiver completo deve ser confirmado com ele antes.

## Decisões aprovadas (05/12/2026)
1. Cargo obrigatório no alvo (Agente x Escrivão mudam pesos).
2. Meta padrão PC-PE 44/60, rótulo ESTIMATIVA, editável; piso 30 sempre visível.
3. C/E num alvo ME: conta no treino e numa faixa rotulada HIPÓTESE; projeção oficial só com ME.
4. Alvo em `profiles.alvo` (jsonb) + checks do plano no servidor.
5. Plano gerado até D-14; roteiro escrito à mão nas 2 últimas semanas.
6. Discursiva no MVP = cronograma + checklist; correção só na Fase 3.
7. Estatísticas globais incluem Fisio e PM-BA, com filtro por formato e banca.
8. Migração: nada apagado; sem alvo = modo atual; prova passada = convite para novo alvo.
9. Ordem: PM-BA publicada (feito em 05/12, v7.310) → MVP PC-PE (inscrições até 16/12).

## Pendente (não fazer sem confirmar com o usuário)
- Redesenho da logo/marca: estudo em `QuestLab/redesign/redesign-marca.html` (tirado do app em 05/12; as fontes relativas `fonts/` não carregam mais dali). Continua pendente.

## Modelo
- Estatísticas: GLOBAIS (todas as respostas). Plano: por ALVO = {editalId, cargo, dataProva, horasDia, base, metaAcertos, arquetipo, editalVersao}.
- Dividir `escopoAtual` (engine.js) em escopo de estatística (global) e escopo do plano (alvo). Maior risco de regressão (~14 chamadores).
- EDITAIS ganha: formato, descontoPorErro, alternativas, cargosDetalhe{itensPorDisciplina}, minimos, discursiva, metaCompetitiva (ESTIMATIVA), mapaDisciplinas, versao.
- Disciplinas do edital iteradas a partir do edital (não das questões): sem questões no banco = "estude por material", nunca some.

## Nível de aprovação
- ME sem desconto: a = k + 0,2(1−k). PC-PE Agente: piso 30/60 (k=37,5%); meta competitiva ESTIMATIVA 44/60 = 73% (mediana dos aprovados com discursiva corrigida em 2023; 2026 tem 1.200 vagas x 250).
- C/E com desconto: líquido L=(A−E)/N; bruto a=(1+L)/2.
- Conversão C/E→ME (HIPÓTESE): a_me ≈ 1,6·a_ce − 0,6 → 75% C/E ≈ 60% ME. Só faixa rotulada; projeção oficial do alvo ME só com ME.
- Branco em alvo ME conta como erro (hoje é descartado: engine.js `if (primeira.branco ...) continue`).
- Prioridade por déficit em questões de prova: D_d = n_d × (r* − p_d).

## Reforço
- Nível = 1ª tentativa em questões inéditas, janela recente (últimas 40 / 45 dias); fora: duelo, respostas < 3 s, repetição/SRS.
- Estimador Beta-binomial com prior neutro; mínimo 20 respostas em ≥3 assuntos; abaixo = "aferindo" (manda questões novas).
- Gatilho: P(p < r*) ≥ 0,8 (ou taxa < r* − 5pp) e D_d ≥ 0,5. Cota proporcional a D_d, teto 35%/disciplina e 60% total.
- Composição: 50% erros+SRS vencidos, 50% inéditas dos piores assuntos (ME quando alvo ME).
- Saída: ≥ r* + 2pp em 2 janelas seguidas de 20 inéditas. Reta final (≤7 dias): só erros.

## Dados
- Global no servidor: respostas, srs (já estão). Por alvo no servidor: alvo + checks do plano (hoje checks só em localStorage).
- Riscos: upsert de SRS sem comparar updated_at; perfil com update cego; data_prova única no perfil (trocar alvo herdaria 06/12 → plano "encerrado").
- Antes de criar tabelas: exportar schema/policies de respostas/srs/profiles para o repo.

## Migração
- Nada apagado. Sem alvo = modo atual. PC-AL/SESAU com prova passada = convite para escolher novo alvo. Checks locais sobem uma vez sem apagar local. metaTaxa atual preservada no alvo antigo.

## Fases
- MVP (07/12 → ~10/01): EDITAIS.PCPE (Agente/Escrivão), split de escopo, meta/D_d no plano dirigido, projeção ME, alvo no perfil + assistente de 4 telas, cadernos PC-PE 2023 como simulado diagnóstico, lote Leg. PE do RadarDSO, discursiva = cronograma+checklist, testes.
- Fase 2 (fev): calibração C/E→ME por aluno, simulado ME em blocos, jornada com regra ME, reta final escrita PC-PE (D-14), sync com updated_at.
- Fase 3 (pós-março): alvos genéricos, correção de discursiva, telemetria do reforço, perfis de banca plugáveis.
