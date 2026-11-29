/* Carta de percurso com duas estações. O desenho só recebe o estado da
   sessão. Os documentos e gabaritos reservados vivem no caderno de itens. */
function mapaMissoesHtml(e, agora = Date.now()) {
  const cais = e?.missao === "cais";
  const concluido = e?.fase === "concluido";
  const selado = Number.isFinite(e?.abre);
  const liberado = selado && agora >= e.abre;
  const etapa1 = selado ? "Concluído" : e ? "Em estudo" : "Disponível";
  const etapa2 = concluido ? "Concluído" : liberado ? "Disponível" : selado ? "Agendado" : "Após o treino";
  const costa = "M-10 140 Q18 126 29 134 T62 124 L85 122 105 108 133 110 154 96 170 101 192 87 211 91 227 76 251 81 272 63 292 68 316 52 332 54 353 40 377 46 394 32 430 37";
  return `<details class="mis-mapa"${!concluido && window.matchMedia("(min-width: 801px)").matches ? " open" : ""}>
    <summary>Mapa da missão <span>${Number(selado) + Number(concluido)} de 2 etapas concluídas</span></summary>
    <figure class="mis-folha">
      <figcaption>${cais ? "Porto do Cais Norte" : "Rota de interpretação"}</figcaption>
      <svg viewBox="0 0 410 166" aria-hidden="true" focusable="false">
        <defs><pattern id="mis-malha" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M0 24V0H24" fill="none" stroke="#886e40" stroke-width=".7" opacity=".45"/></pattern>
        <pattern id="mis-ondas" width="18" height="9" patternUnits="userSpaceOnUse"><path d="M1 6q3 -3 6 0t6 0" fill="none" stroke="#45716b" stroke-width=".8" opacity=".56"/></pattern></defs>
        <rect width="410" height="166" fill="url(#mis-malha)"/>
        <path d="${costa} V170 H-10Z" fill="#b7c5a6"/><path d="${costa} V170 H-10Z" fill="url(#mis-ondas)"/>
        <g stroke="#706446" fill="none" stroke-linejoin="round"><path d="${costa}" stroke-width="1.8"/>
        <path d="${costa}" transform="translate(0 -5)" opacity=".6"/><path d="${costa}" transform="translate(0 -10)" opacity=".3"/></g>
        <path d="M78 92C108 45 143 100 179 73S240 36 279 49" fill="none" stroke="#794425" stroke-width="2.4" stroke-dasharray="6 4"/>
        <g fill="#153f3d" stroke="#fff0c8" stroke-width="2"><circle cx="78" cy="92" r="15"/>${liberado ? '<circle cx="279" cy="49" r="15"/>' : '<path d="m279 28 21 21-21 21-21-21Z" fill="#665a40"/>'}</g>
        <g text-anchor="middle" font-family="Georgia,serif" font-weight="bold" font-size="20" fill="#fff4d6"><text x="78" y="99">I</text><text x="279" y="56">II</text></g>
        <g transform="translate(357 108)" stroke="#624f36" fill="none"><circle r="15"/><circle r="12"/><path d="M0 -24V22M-21 0H21"/><path d="M0 -22 4 0 0 19 -4 0Z" fill="#ede1bd"/><path d="M0 -22 4 0H0Z" fill="#315954"/></g>
      </svg>
      <ol><li${!selado ? ' aria-current="step"' : ""}><b>${cais ? "Manifesto" : "Treino de hoje"}</b><span>${etapa1}</span></li>
      <li${liberado && !concluido ? ' aria-current="step"' : ""}><b>${cais ? "Relatório reservado" : "Caso reservado"}</b><span>${etapa2}</span></li></ol>
    </figure></details>`;
}
