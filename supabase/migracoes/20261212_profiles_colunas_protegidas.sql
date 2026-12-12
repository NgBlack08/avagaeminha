-- =====================================================================
-- profiles: o navegador só grava as colunas dele (12/12/2026)
--
-- Falha: a policy `profiles_update_own` libera a própria LINHA, e o papel
-- `authenticated` tinha INSERT/UPDATE em TODAS as colunas. Qualquer aluno
-- logado podia, pela API REST, gravar is_admin = true (e ler e-mails pelo
-- painel) ou plano = 'completo' no próprio perfil.
--
-- Correção: RLS decide a linha, o GRANT por coluna decide o campo.
--   authenticated  SELECT na tabela + UPDATE só nas colunas listadas
--   anon           nada (o app só lê profiles depois do login)
--   service_role   inalterado
--
-- Não muda quem grava plano/is_admin legitimamente: `handle_new_user`
-- (cadastro) e `resgatar_convite` são SECURITY DEFINER do dono `postgres`.
-- As Edge Functions de assinatura só escrevem em `assinaturas`.
-- INSERT sai inteiro: quem cria o perfil é o gatilho de auth.users.
--
-- Ordem com 20261212_conquistas_permanentes: aplicar esta DEPOIS. Se for
-- antes, reaplicar esta em seguida (pode rodar mais de uma vez).
--
-- COLUNA NOVA em profiles que o navegador grave (ex.: `alvo`) precisa de
--   grant update (coluna) on public.profiles to authenticated;
-- na própria migração. Sem isso a escrita falha com 42501 e segura a fila
-- de envio do aluno.
-- =====================================================================
set local lock_timeout = '5s';

revoke all on table public.profiles from public, anon, authenticated;

grant select on table public.profiles to authenticated;

grant update (
  tema, concurso_foco, cargo_foco, meta_taxa, meta_diaria, data_prova,
  onboarding_visitas, nickname, updated_at
) on public.profiles to authenticated;

do $$
declare
  v_indevidas text;
begin
  if exists (select 1 from pg_attribute
              where attrelid = 'public.profiles'::regclass
                and attname = 'conquistas' and not attisdropped) then
    grant update (conquistas) on public.profiles to authenticated;
  end if;

  /* Confere o resultado; qualquer sobra desfaz a migração inteira. */
  select string_agg(r.papel || '.' || a.attname, ', ') into v_indevidas
    from pg_attribute a
   cross join (values ('anon'), ('authenticated')) r(papel)
   where a.attrelid = 'public.profiles'::regclass
     and a.attnum > 0 and not a.attisdropped
     and (has_column_privilege(r.papel, a.attrelid, a.attnum, 'INSERT')
          or (has_column_privilege(r.papel, a.attrelid, a.attnum, 'UPDATE')
              and (r.papel = 'anon' or a.attname not in (
                'tema','concurso_foco','cargo_foco','meta_taxa','meta_diaria',
                'data_prova','onboarding_visitas','nickname','updated_at',
                'conquistas'))));
  if v_indevidas is not null then
    raise exception 'profiles ainda gravável em: %', v_indevidas;
  end if;
end $$;


-- Desfazer (reabre a falha; só em emergência):
--   grant all on table public.profiles to anon, authenticated;
