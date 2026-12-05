-- =====================================================================
-- Formato da sessão de simulado/prova (05/12/2026)
--
-- O alerta E ("você ainda não fez um simulado completo") só conta a sessão
-- no formato da prova do alvo: na PC-PE, múltipla escolha (A–E). Treino
-- Certo/Errado não simula essa prova. O cliente passa a mandar:
--   formato  'ME' | 'CE' | 'misto'  (nulo nas sessões antigas)
--
-- APLICAR ANTES DO PUSH: o cliente novo envia a coluna no upsert de
-- `sessoes`, e o PostgREST recusa coluna inexistente.
-- =====================================================================
alter table public.sessoes
  add column if not exists formato text
  check (formato is null or formato in ('ME','CE','misto'));
