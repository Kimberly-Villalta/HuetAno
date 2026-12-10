/* Los Inquietos del Espacio: shared drawings for the intro, the waving visits and the thank-you.
   Modern norteño look: dark suits, beards, short hair or shaved heads, no sombreros. Not portraits of real people. */
window.BANDA = (function () {
  const INST = {
    acordeon: '<rect x="14" y="44" width="32" height="21" rx="3" fill="#c81e2c"/><rect x="14" y="44" width="5" height="21" fill="#1b1b1b"/><rect x="41" y="44" width="5" height="21" fill="#1b1b1b"/>' +
      [22, 26, 30, 34, 38].map((x) => `<line x1="${x}" y1="45" x2="${x}" y2="64" stroke="#7a1018" stroke-width="1.3"/>`).join('') +
      '<circle cx="16.5" cy="49" r="1" fill="#eee"/><circle cx="16.5" cy="54" r="1" fill="#eee"/><circle cx="16.5" cy="59" r="1" fill="#eee"/>',
    bajosexto: '<line x1="38" y1="52" x2="58" y2="30" stroke="#3a2410" stroke-width="3.2"/><rect x="55" y="27" width="6" height="5" rx="1" transform="rotate(-45 58 30)" fill="#3a2410"/><ellipse cx="26" cy="60" rx="13" ry="9.5" fill="#b5793a"/><ellipse cx="36" cy="52" rx="8.5" ry="6.5" fill="#b5793a"/><circle cx="28" cy="58" r="3" fill="#2a1a0a"/>',
    bajo: '<line x1="36" y1="50" x2="60" y2="24" stroke="#d9d3c4" stroke-width="2.6"/><path d="M17 56 Q16 48 24 48 Q28 44 33 48 Q40 47 39 54 Q42 62 34 66 Q26 70 20 65 Q14 62 17 56Z" fill="#c81e2c"/><path d="M24 52 Q30 50 34 55 Q31 60 25 59Z" fill="#f4f0e8"/><line x1="27" y1="55" x2="33" y2="55" stroke="#333" stroke-width="1.4"/>',
    violin: '<path d="M40 26 Q46 24 48 30 Q52 32 50 38 Q52 44 46 46 Q40 46 39 40 Q36 36 38 32 Q36 28 40 26Z" fill="#9a4f1f" transform="translate(-2 12) rotate(-30 44 36)"/><line x1="28" y1="42" x2="58" y2="60" stroke="#e9e2d6" stroke-width="1.4"/>',
    bateria: '<ellipse cx="31" cy="66" rx="14" ry="4" fill="#e9e2d6"/><rect x="17" y="66" width="28" height="11" fill="#2a2a2a"/><rect x="17" y="69" width="28" height="2" fill="#c0c0c0"/><ellipse cx="31" cy="77" rx="14" ry="4" fill="#1a1a1a"/><line x1="44" y1="52" x2="33" y2="64" stroke="#e9c48a" stroke-width="2"/>'
  };
  // [suit, shirt, skin, hair ('bald'|'short'), beard ('full'|'goatee'), instrument, jacket pattern]
  const MEMBERS = [
    ['#1e1b24', '#c81e2c', '#c68b59', 'bald', 'full', 'acordeon', 0],
    ['#24212c', '#1e1b24', '#a8703f', 'short', 'full', 'bajosexto', 0],
    ['#2b2f2a', '#e9e2d6', '#b67d4b', 'short', 'full', 'bajo', 1],
    ['#1a1820', '#3a3346', '#d09a6a', 'bald', 'goatee', 'violin', 0],
    ['#202028', '#e9e2d6', '#a8703f', 'short', 'full', 'bateria', 0]
  ];
  function svg(i) {
    const [suit, shirt, skin, hair, beard, inst, pattern] = MEMBERS[i % MEMBERS.length];
    const dots = pattern ? [[21, 46], [27, 52], [37, 46], [41, 56], [23, 60], [35, 62]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#8a7a3a" opacity=".8"/>`).join('') : '';
    const hairSvg = hair === 'short' ? '<path d="M21.8 21 Q21 12 31 12 Q41 12 40.2 21 Q38 16 31 16 Q24 16 21.8 21Z" fill="#17120e"/>' : '<path d="M25 15 Q28 13 31 13.5" fill="none" stroke="#fff" stroke-width="1.4" opacity=".55" stroke-linecap="round"/>';
    const beardSvg = beard === 'full'
      ? '<path d="M21.8 24 Q22 34 31 35 Q40 34 40.2 24 Q38 28 35 28.5 Q31 27 27 28.5 Q24 28 21.8 24Z" fill="#17120e"/>'
      : '<path d="M27 28 Q31 26.5 35 28 Q34 33 31 33.5 Q28 33 27 28Z" fill="#17120e"/>';
    return `<svg viewBox="-6 -4 74 96" aria-hidden="true">
      <rect x="22" y="62" width="7" height="20" rx="2" fill="#141218" stroke="rgba(255,255,255,.22)" stroke-width=".8"/><rect x="33" y="62" width="7" height="20" rx="2" fill="#141218" stroke="rgba(255,255,255,.22)" stroke-width=".8"/>
      <rect x="20.5" y="80" width="10" height="4" rx="2" fill="#0b0a0d"/><rect x="31.5" y="80" width="10" height="4" rx="2" fill="#0b0a0d"/>
      <g class="wave"><path d="M19 45 Q8 36 6 24" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="7.6" stroke-linecap="round"/><path d="M19 45 Q8 36 6 24" fill="none" stroke="${suit}" stroke-width="6" stroke-linecap="round"/><circle cx="6" cy="21" r="4" fill="${skin}"/></g>
      <rect x="17" y="40" width="28" height="28" rx="8" fill="${suit}" stroke="rgba(255,255,255,.28)" stroke-width="1"/>${dots}
      <path d="M26 40 L31 52 L36 40Z" fill="${shirt}"/><path d="M24 40 L31 54 L27 41Z M38 40 L31 54 L35 41Z" fill="#0f0e12" opacity=".55"/>
      <rect x="21" y="37.5" width="20" height="5" rx="2.5" fill="#d9d6ea"/>
      <circle cx="31" cy="22" r="9.5" fill="${skin}"/>${hairSvg}${beardSvg}
      <path d="M27.5 19.5 h2.6 M32 19.5 h2.6" stroke="#17120e" stroke-width="1.2" stroke-linecap="round"/>
      <circle cx="28.8" cy="22" r="1.3" fill="#17120e"/><circle cx="33.2" cy="22" r="1.3" fill="#17120e"/>
      <path d="M28.5 29 Q31 31.5 33.5 29" fill="#fff" stroke="#17120e" stroke-width=".9"/>
      ${INST[inst]}
      <circle cx="31" cy="21" r="18" fill="rgba(200,225,255,.16)" stroke="rgba(255,255,255,.85)" stroke-width="1.6"/>
      <path d="M19 15 Q22 7 30 5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>
    </svg>`;
  }
  return { svg, n: MEMBERS.length };
})();
