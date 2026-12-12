-- =====================================================================
-- Conquistas permanentes (12/12/2026, pedido do usuário)
--
-- profiles.conquistas = { id: data ISO da primeira vez }. O gatilho só
-- soma: uma escrita atrasada de outro aparelho não apaga conquista já
-- gravada, e a data que já estava no servidor prevalece.
-- Aplicar ANTES de publicar a versão que grava a coluna: sem a coluna, o
-- item "perfil" da fila falharia e seguraria os envios atrás dele.
-- =====================================================================
alter table public.profiles
  add column if not exists conquistas jsonb not null default '{}'::jsonb;

alter table public.profiles drop constraint if exists profiles_conquistas_check;
alter table public.profiles add constraint profiles_conquistas_check
  check (jsonb_typeof(conquistas) = 'object' and length(conquistas::text) <= 4000);

create or replace function public._conquistas_so_somam() returns trigger
language plpgsql set search_path = '' as $$
begin
  if jsonb_typeof(new.conquistas) = 'object' then
    new.conquistas := new.conquistas || old.conquistas;
  end if;
  return new;
end $$;
revoke all on function public._conquistas_so_somam() from public, anon, authenticated;

drop trigger if exists profiles_conquistas_so_somam on public.profiles;
create trigger profiles_conquistas_so_somam
  before update of conquistas on public.profiles
  for each row execute function public._conquistas_so_somam();
