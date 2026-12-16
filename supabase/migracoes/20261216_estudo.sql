begin;
create table if not exists public.estudo_privado (
  aluno uuid not null references auth.users(id) on delete cascade,
  tipo text not null check (tipo in ('notas','diagnosticos')),
  qid text not null check (length(qid) between 1 and 120),
  registro jsonb not null check (jsonb_typeof(registro)='object'
    and registro ? 'data' and jsonb_typeof(registro->'data')='number'
    and length(registro::text)<=4096),
  primary key (aluno,tipo,qid)
);
alter table public.estudo_privado enable row level security;
revoke all on public.estudo_privado from public, anon, authenticated;
-- Só a função abaixo tem acesso. A identidade nunca vem do cliente.
create or replace function public.sincronizar_estudo(conta uuid, dados jsonb, completo boolean default false)
returns jsonb language plpgsql security definer set search_path = '' as $$
declare uid uuid := auth.uid();
begin
  if uid is null or uid is distinct from conta then raise exception 'Autenticação necessária'; end if;
  insert into public.estudo_privado as atual (aluno,tipo,qid,registro)
    select uid,t.key,i.key,i.value
    from jsonb_each(dados) t cross join lateral jsonb_each(t.value) i
    order by t.key,i.key
  on conflict (aluno,tipo,qid) do update set registro=excluded.registro
    where (excluded.registro->'data') > (atual.registro->'data');
  return coalesce((select jsonb_object_agg(tipo,itens) from (
    select tipo,jsonb_object_agg(qid,registro) itens
    from public.estudo_privado
    where aluno=uid and (completo or (dados->tipo) ? qid)
    group by tipo
  ) grupos),'{}'::jsonb);
end $$;
revoke all on function public.sincronizar_estudo(uuid,jsonb,boolean) from public,anon;
grant execute on function public.sincronizar_estudo(uuid,jsonb,boolean) to authenticated;
notify pgrst, 'reload schema';
commit;
