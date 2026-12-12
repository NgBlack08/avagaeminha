-- =====================================================================
-- CHECK de eventos_cliente alinhado a registrar_evento (12/12/2026)
--
-- 20261205_eventos_motivacao.sql ampliou a lista da FUNÇÃO, mas não a do
-- CHECK eventos_cliente_tipo_check. Os quatro tipos de motivação passavam
-- pela função e morriam no insert: /rpc/registrar_evento respondia 400 e,
-- como o cliente engole o erro, nenhum evento foi gravado desde então.
--
-- Entra também leitura_no_teto (buscarTudo, js/engine.js): leitura da nuvem
-- cortada em 200 mil linhas, ou seja, aluno com estado incompleto. A função
-- o descartava calada.
--
-- TIPO NOVO? Mude os DOIS lugares: o CHECK e a lista da função.
-- =====================================================================
ALTER TABLE public.eventos_cliente
  DROP CONSTRAINT eventos_cliente_tipo_check,
  ADD CONSTRAINT eventos_cliente_tipo_check CHECK (tipo IN
    ('escrita_descartada','estado_incompleto','excecao','storage_cheio','leitura_no_teto',
     'alerta_exibido','alerta_acao','prova_desfecho','questao_dia_feita'));

CREATE OR REPLACE FUNCTION public.registrar_evento(p_tipo text, p_detalhe text DEFAULT NULL::text, p_versao text DEFAULT NULL::text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_uid  uuid := auth.uid();
  v_teto constant int := 20;   -- por usuário, por janela
  v_recentes int;
begin
  if v_uid is null then return; end if;
  if p_tipo is null or p_tipo not in
     ('escrita_descartada','estado_incompleto','excecao','storage_cheio','leitura_no_teto',
      'alerta_exibido','alerta_acao','prova_desfecho','questao_dia_feita') then
    return;
  end if;

  /* Freio: um cliente em laço de erro poderia despejar milhares de linhas.
     Vinte por dez minutos é muito acima do normal e ainda assim inofensivo. */
  select count(*) into v_recentes
    from eventos_cliente
   where user_id = v_uid and created_at > now() - interval '10 minutes';
  if v_recentes >= v_teto then return; end if;

  insert into eventos_cliente (user_id, tipo, detalhe, versao)
  values (
    v_uid,
    p_tipo,
    /* Defesa em profundidade: o cliente já corta, mas uma mensagem de erro
       pode carregar URL com token. Remove o que se parecer com JWT e limita
       o tamanho. */
    left(regexp_replace(coalesce(p_detalhe,''), 'eyJ[A-Za-z0-9._-]{10,}', '[token]', 'g'), 300),
    left(coalesce(p_versao,''), 20)
  );

  /* Retenção: telemetria velha não responde nada e só ocupa espaço. */
  delete from eventos_cliente
   where user_id = v_uid and created_at < now() - interval '90 days';
end;
$function$;
