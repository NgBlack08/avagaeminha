-- =====================================================================
-- Telemetria do plano de motivação (05/12/2026, decisão 12 aprovada)
--
-- registrar_evento só aceitava tipos de falha. Passa a aceitar três tipos
-- de engajamento, para medir se os alertas funcionam:
--   alerta_exibido  detalhe = letra do alerta (A–F)
--   alerta_acao     detalhe = "A|replanejar", "D|meta", ...
--   prova_desfecho  detalhe = "PCAL|fez" / "PCAL|nao-fez" / "PCAL|prefiro-nao-dizer"
--   questao_dia_feita  detalhe vazio (só a adesão à questão do dia)
-- Nunca nota, taxa, disciplina nem texto do aluno (o cliente não manda;
-- ver registrarAlerta em js/alertas-engine.js). Mesmo freio (20 por 10 min)
-- e mesma retenção (90 dias) da telemetria de falhas.
-- =====================================================================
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
     ('escrita_descartada','estado_incompleto','excecao','storage_cheio',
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
