-- =====================================================================
-- Duelo com placar calculado no servidor (Atlas de prova, 27/11/2026)
--
-- Antes: criar_desafio/responder_desafio gravavam as contagens que o
-- navegador mandava; o desafiante jogava antes de o desafio existir (podia
-- refazer e mandar só a melhor marca); a política desafios_select mostrava
-- ao desafiado a líquida do desafiante durante o duelo; o tempo vinha do
-- navegador; desempate = líquida → tempo.
--
-- Agora (duelos "versao 2"):
--   - gabaritos no servidor (tabela sem acesso direto);
--   - iniciar_duelo cria o desafio ANTES de jogar, com horário do servidor;
--     um duelo "jogando" que ficar para trás é encerrado com os itens em
--     branco quando o mesmo aluno inicia outro (sair no meio = branco);
--   - iniciar_resposta_duelo marca o início do desafiado; chamar de novo
--     (recarregar, abrir em outra aba) encerra a tentativa com o que não foi
--     respondido em branco — uma tentativa por duelo;
--   - enviar_respostas_duelo recebe as respostas, confere o tamanho, calcula
--     acertos/erros/brancos e o tempo no servidor;
--   - desempate: líquida → menos erros → menor tempo → empate (divide);
--   - meus_desafios devolve os duelos do aluno sem o placar do outro até os
--     dois terminarem; a política de leitura direta deixa de mostrar duelos
--     v2 pendentes ao desafiado.
--
-- ADITIVA: criar_desafio/responder_desafio continuam existindo porque o
-- site publicado (v7.281) ainda os usa; responder_desafio passa a recusar
-- duelos v2. Depois que a v7.286+ estiver no ar, rodar a fase 2 (no fim
-- deste arquivo, comentada) para removê-los.
--
-- Gabaritos: semeados por scripts/gerar-gabaritos-sql.js; rodar de novo a
-- cada lote de questões novas (upsert).
-- =====================================================================

create table if not exists public.gabaritos (
  qid text primary key,
  gabarito text not null,
  formato text not null check (formato in ('CE', 'ME'))
);
alter table public.gabaritos enable row level security;
revoke all on public.gabaritos from anon, authenticated;

alter table public.desafios
  add column if not exists versao int not null default 1,
  add column if not exists desafiante_iniciado_at timestamptz,
  add column if not exists desafiado_iniciado_at timestamptz,
  add column if not exists desafiante_respostas text[],
  add column if not exists desafiado_respostas text[];

-- novo estado: o desafiante está jogando (o desafio já existe no servidor)
alter table public.desafios drop constraint if exists desafios_status_check;
alter table public.desafios add constraint desafios_status_check
  check (status in ('jogando', 'pendente', 'concluido', 'recusado'));

-- leitura direta: o desafiado não vê duelos v2 antes de concluídos
drop policy if exists desafios_select on public.desafios;
create policy desafios_select on public.desafios for select using (
  (select auth.uid()) = desafiante_id
  or ((select auth.uid()) = desafiado_id and (versao = 1 or status = 'concluido'))
);

-- contagem de um conjunto de respostas contra os gabaritos
create or replace function public._duelo_contar(p_qids text[], p_resp text[],
  out acertos int, out erros int, out brancos int)
language plpgsql stable security definer set search_path to 'public' as $$
declare i int; g text;
begin
  acertos := 0; erros := 0; brancos := 0;
  for i in 1 .. coalesce(array_length(p_qids, 1), 0) loop
    if p_resp is null or i > coalesce(array_length(p_resp, 1), 0) or p_resp[i] is null or p_resp[i] = 'B' then
      brancos := brancos + 1;
    else
      select gabarito into g from public.gabaritos where qid = p_qids[i];
      if g is not null and p_resp[i] = g then acertos := acertos + 1; else erros := erros + 1; end if;
    end if;
  end loop;
end $$;
revoke all on function public._duelo_contar(text[], text[]) from public, anon, authenticated;

-- encerra a vez de quem saiu no meio: tudo que não foi enviado vira branco
create or replace function public._duelo_encerrar_lado(p_id uuid, p_lado text)
returns void language plpgsql security definer set search_path to 'public' as $$
declare v public.desafios; v_tempo int; v_venc uuid; v_liq int; o_liq int;
begin
  select * into v from public.desafios where id = p_id for update;
  if p_lado = 'desafiante' then
    v_tempo := greatest(0, extract(epoch from now() - coalesce(v.desafiante_iniciado_at, now()))::int);
    update public.desafios set desafiante_acertos = 0, desafiante_erros = 0, desafiante_brancos = v.n,
      desafiante_liquida = 0, desafiante_tempo = v_tempo, status = 'pendente' where id = p_id;
  else
    v_tempo := greatest(0, extract(epoch from now() - coalesce(v.desafiado_iniciado_at, now()))::int);
    o_liq := v.desafiante_liquida; v_liq := 0;
    if v_liq > o_liq then v_venc := v.desafiado_id;
    elsif v_liq < o_liq then v_venc := v.desafiante_id;
    elsif 0 < v.desafiante_erros then v_venc := v.desafiado_id;
    elsif v_tempo < v.desafiante_tempo then v_venc := v.desafiado_id;
    elsif v_tempo > v.desafiante_tempo then v_venc := v.desafiante_id;
    else v_venc := null; end if;
    update public.desafios set desafiado_acertos = 0, desafiado_erros = 0, desafiado_brancos = v.n,
      desafiado_liquida = 0, desafiado_tempo = v_tempo, vencedor_id = v_venc,
      status = 'concluido', concluido_at = now() where id = p_id;
  end if;
end $$;
revoke all on function public._duelo_encerrar_lado(uuid, text) from public, anon, authenticated;

create or replace function public.iniciar_duelo(p_desafiado_nickname text, p_qids text[], p_disciplina text)
returns uuid language plpgsql security definer set search_path to 'public' as $$
declare v_uid uuid := auth.uid(); v_nick text; v_did uuid; v_dnick text; v_n int; v_ok int; v_id uuid; r record;
begin
  if v_uid is null then raise exception 'nao autenticado'; end if;
  select nickname into v_nick from public.profiles where id = v_uid;
  if v_nick is null then raise exception 'defina um nickname antes de desafiar'; end if;
  select id, nickname into v_did, v_dnick from public.profiles where nickname = p_desafiado_nickname;
  if v_did is null then raise exception 'adversario nao encontrado'; end if;
  if v_did = v_uid then raise exception 'voce nao pode desafiar a si mesmo'; end if;
  v_n := coalesce(array_length(p_qids, 1), 0);
  if v_n < 1 or v_n > 40 then raise exception 'numero de questoes invalido'; end if;
  if (select count(distinct x) from unnest(p_qids) x) <> v_n then raise exception 'questoes repetidas no duelo'; end if;
  select count(*) into v_ok from public.gabaritos where qid = any(p_qids) and formato = 'CE';
  if v_ok <> v_n then raise exception 'questoes fora do servidor'; end if;
  -- duelo anterior abandonado no meio: itens não enviados contam como branco
  for r in select id from public.desafios where desafiante_id = v_uid and status = 'jogando' loop
    perform public._duelo_encerrar_lado(r.id, 'desafiante');
  end loop;
  insert into public.desafios(desafiante_id, desafiado_id, nickname_desafiante, nickname_desafiado, n, qids,
    disciplina, status, versao, desafiante_iniciado_at)
  values (v_uid, v_did, v_nick, v_dnick, v_n, p_qids, p_disciplina, 'jogando', 2, now())
  returning id into v_id;
  return v_id;
end $$;

-- início da vez do desafiado. Segunda chamada = tentativa encerrada.
create or replace function public.iniciar_resposta_duelo(p_id uuid)
returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare v_uid uuid := auth.uid(); v public.desafios;
begin
  if v_uid is null then raise exception 'nao autenticado'; end if;
  select * into v from public.desafios where id = p_id for update;
  if v.id is null then raise exception 'desafio nao encontrado'; end if;
  if v.desafiado_id <> v_uid then raise exception 'voce nao e o desafiado'; end if;
  if v.status <> 'pendente' then raise exception 'desafio ja finalizado'; end if;
  if v.desafiado_iniciado_at is not null then
    perform public._duelo_encerrar_lado(p_id, 'desafiado');
    return jsonb_build_object('encerrado', true);
  end if;
  update public.desafios set desafiado_iniciado_at = now() where id = p_id;
  return jsonb_build_object('encerrado', false, 'id', v.id, 'qids', to_jsonb(v.qids), 'n', v.n,
    'disciplina', v.disciplina, 'nickname_desafiante', v.nickname_desafiante);
end $$;

create or replace function public.enviar_respostas_duelo(p_id uuid, p_respostas text[])
returns jsonb language plpgsql security definer set search_path to 'public' as $$
declare v_uid uuid := auth.uid(); v public.desafios; c record; v_tempo int; v_liq int; v_venc uuid; x text;
begin
  if v_uid is null then raise exception 'nao autenticado'; end if;
  select * into v from public.desafios where id = p_id for update;
  if v.id is null then raise exception 'desafio nao encontrado'; end if;
  if coalesce(array_length(p_respostas, 1), 0) <> v.n then raise exception 'numero de respostas invalido'; end if;
  foreach x in array p_respostas loop
    if x is null or x not in ('C', 'E', 'B') then raise exception 'resposta invalida'; end if;
  end loop;
  select * into c from public._duelo_contar(v.qids, p_respostas);

  if v.desafiante_id = v_uid and v.status = 'jogando' then
    v_tempo := greatest(0, extract(epoch from now() - v.desafiante_iniciado_at)::int);
    update public.desafios set desafiante_acertos = c.acertos, desafiante_erros = c.erros,
      desafiante_brancos = c.brancos, desafiante_liquida = c.acertos - c.erros, desafiante_tempo = v_tempo,
      desafiante_respostas = p_respostas, status = 'pendente' where id = p_id;
    return jsonb_build_object('papel', 'desafiante', 'acertos', c.acertos, 'erros', c.erros,
      'brancos', c.brancos, 'liquida', c.acertos - c.erros, 'tempo', v_tempo);
  end if;

  if v.desafiado_id = v_uid and v.status = 'pendente' then
    if v.desafiado_iniciado_at is null then raise exception 'tentativa nao iniciada'; end if;
    v_tempo := greatest(0, extract(epoch from now() - v.desafiado_iniciado_at)::int);
    v_liq := c.acertos - c.erros;
    -- desempate: líquida → menos erros → menor tempo → empate
    if v_liq > v.desafiante_liquida then v_venc := v_uid;
    elsif v_liq < v.desafiante_liquida then v_venc := v.desafiante_id;
    elsif c.erros < v.desafiante_erros then v_venc := v_uid;
    elsif c.erros > v.desafiante_erros then v_venc := v.desafiante_id;
    elsif v_tempo < v.desafiante_tempo then v_venc := v_uid;
    elsif v_tempo > v.desafiante_tempo then v_venc := v.desafiante_id;
    else v_venc := null; end if;
    update public.desafios set desafiado_acertos = c.acertos, desafiado_erros = c.erros,
      desafiado_brancos = c.brancos, desafiado_liquida = v_liq, desafiado_tempo = v_tempo,
      desafiado_respostas = p_respostas, vencedor_id = v_venc, status = 'concluido', concluido_at = now()
    where id = p_id returning * into v;
    return jsonb_build_object('papel', 'desafiado', 'vencedor_id', v.vencedor_id,
      'desafiado_acertos', v.desafiado_acertos, 'desafiado_erros', v.desafiado_erros, 'desafiado_brancos', v.desafiado_brancos,
      'desafiado_liquida', v.desafiado_liquida, 'desafiado_tempo', v.desafiado_tempo,
      'desafiante_acertos', v.desafiante_acertos, 'desafiante_erros', v.desafiante_erros, 'desafiante_brancos', v.desafiante_brancos,
      'desafiante_liquida', v.desafiante_liquida, 'desafiante_tempo', v.desafiante_tempo,
      'qids', to_jsonb(v.qids), 'desafiante_respostas', to_jsonb(v.desafiante_respostas));
  end if;
  raise exception 'desafio ja finalizado';
end $$;

-- duelos do aluno; o placar do outro só aparece com o duelo concluído
create or replace function public.meus_desafios()
returns table(id uuid, papel text, status text, versao int, n int, disciplina text,
  nickname_desafiante text, nickname_desafiado text, created_at timestamptz, concluido_at timestamptz,
  vencedor_id uuid, desafiante_id uuid, desafiado_id uuid, tentativa_iniciada boolean,
  meu_acertos int, meu_erros int, meu_brancos int, meu_liquida int, meu_tempo int,
  dele_acertos int, dele_erros int, dele_brancos int, dele_liquida int, dele_tempo int)
language sql stable security definer set search_path to 'public' as $$
  select d.id, case when d.desafiante_id = auth.uid() then 'desafiante' else 'desafiado' end,
    d.status, d.versao, d.n, d.disciplina, d.nickname_desafiante, d.nickname_desafiado, d.created_at, d.concluido_at,
    d.vencedor_id, d.desafiante_id, d.desafiado_id, d.desafiado_iniciado_at is not null,
    case when d.desafiante_id = auth.uid() then d.desafiante_acertos else d.desafiado_acertos end,
    case when d.desafiante_id = auth.uid() then d.desafiante_erros else d.desafiado_erros end,
    case when d.desafiante_id = auth.uid() then d.desafiante_brancos else d.desafiado_brancos end,
    case when d.desafiante_id = auth.uid() then d.desafiante_liquida else d.desafiado_liquida end,
    case when d.desafiante_id = auth.uid() then d.desafiante_tempo else d.desafiado_tempo end,
    case when d.status = 'concluido' then case when d.desafiante_id = auth.uid() then d.desafiado_acertos else d.desafiante_acertos end end,
    case when d.status = 'concluido' then case when d.desafiante_id = auth.uid() then d.desafiado_erros else d.desafiante_erros end end,
    case when d.status = 'concluido' then case when d.desafiante_id = auth.uid() then d.desafiado_brancos else d.desafiante_brancos end end,
    case when d.status = 'concluido' then case when d.desafiante_id = auth.uid() then d.desafiado_liquida else d.desafiante_liquida end end,
    case when d.status = 'concluido' then case when d.desafiante_id = auth.uid() then d.desafiado_tempo else d.desafiante_tempo end end
  from public.desafios d
  where auth.uid() is not null and (d.desafiante_id = auth.uid() or d.desafiado_id = auth.uid())
    and d.status in ('pendente', 'concluido')
  order by coalesce(d.concluido_at, d.created_at) desc
  limit 60;
$$;

-- o cliente antigo não pode responder um duelo v2 com contagens próprias
create or replace function public.responder_desafio(p_id uuid, p_acertos integer, p_erros integer, p_brancos integer, p_tempo integer)
returns desafios language plpgsql security definer set search_path to 'public' as $function$
declare v_uid uuid := auth.uid(); v_row public.desafios; v_liq int; v_venc uuid;
begin
  if v_uid is null then raise exception 'nao autenticado'; end if;
  select * into v_row from public.desafios where id = p_id for update;
  if v_row.id is null then raise exception 'desafio nao encontrado'; end if;
  if v_row.versao >= 2 then raise exception 'atualize o app para responder este desafio'; end if;
  if v_row.desafiado_id <> v_uid then raise exception 'voce nao e o desafiado'; end if;
  if v_row.status <> 'pendente' then raise exception 'desafio ja finalizado'; end if;
  v_liq := p_acertos - p_erros;
  if v_liq > v_row.desafiante_liquida then v_venc := v_uid;
  elsif v_liq < v_row.desafiante_liquida then v_venc := v_row.desafiante_id;
  else
    if p_tempo < v_row.desafiante_tempo then v_venc := v_uid;
    elsif p_tempo > v_row.desafiante_tempo then v_venc := v_row.desafiante_id;
    else v_venc := null; end if;
  end if;
  update public.desafios set desafiado_acertos = p_acertos, desafiado_erros = p_erros, desafiado_brancos = p_brancos,
    desafiado_liquida = v_liq, desafiado_tempo = p_tempo, vencedor_id = v_venc, status = 'concluido', concluido_at = now()
  where id = p_id returning * into v_row;
  return v_row;
end $function$;

revoke all on function public.iniciar_duelo(text, text[], text) from public, anon;
revoke all on function public.iniciar_resposta_duelo(uuid) from public, anon;
revoke all on function public.enviar_respostas_duelo(uuid, text[]) from public, anon;
revoke all on function public.meus_desafios() from public, anon;
grant execute on function public.iniciar_duelo(text, text[], text) to authenticated;
grant execute on function public.iniciar_resposta_duelo(uuid) to authenticated;
grant execute on function public.enviar_respostas_duelo(uuid, text[]) to authenticated;
grant execute on function public.meus_desafios() to authenticated;

-- ---------------------------------------------------------------------
-- FASE 2 — só depois que a v7.286+ estiver publicada (o cliente antigo
-- deixa de existir). Fecha de vez as contagens enviadas pelo navegador
-- e a leitura direta da tabela.
--
-- drop function if exists public.criar_desafio(text, integer, text[], text, integer, integer, integer, integer);
-- drop function if exists public.responder_desafio(uuid, integer, integer, integer, integer);
-- drop policy if exists desafios_select on public.desafios;
-- create policy desafios_select on public.desafios for select using (
--   (select auth.uid()) = desafiante_id and status <> 'pendente'
--   or (select auth.uid()) = desafiado_id and status = 'concluido');
-- ---------------------------------------------------------------------
