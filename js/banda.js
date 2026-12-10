/* Banda astronautas: easter egg while scrolling + thank-you at the end. */
(function () {
  const INST = {
    acordeon: '<rect x="15" y="44" width="30" height="20" rx="3" fill="#d23c3c"/>' + [21, 25, 29, 33, 37, 41].map((x) => `<line x1="${x}" y1="45" x2="${x}" y2="63" stroke="#7a1f1f" stroke-width="1.3"/>`).join(''),
    bajo: '<line x1="38" y1="50" x2="56" y2="32" stroke="#5a3a1f" stroke-width="3"/><ellipse cx="27" cy="58" rx="12" ry="9" fill="#b5793a"/><ellipse cx="36" cy="51" rx="8" ry="6" fill="#b5793a"/><circle cx="29" cy="56" r="2.8" fill="#3a2410"/>',
    tololoche: '<line x1="44" y1="20" x2="41" y2="56" stroke="#5a3a1f" stroke-width="3"/><path d="M34 54 Q26 60 30 72 Q26 82 38 88 Q50 90 56 81 Q60 71 52 65 Q57 57 47 52 Z" fill="#8b5a2b"/><line x1="42" y1="60" x2="44" y2="84" stroke="#3a2410" stroke-width="1.2"/>',
    tarola: '<ellipse cx="30" cy="66" rx="13" ry="4" fill="#e9e2d6"/><rect x="17" y="66" width="26" height="11" fill="#c0392b"/><ellipse cx="30" cy="77" rx="13" ry="4" fill="#9e2e22"/><line x1="43" y1="52" x2="31" y2="63" stroke="#e9e2d6" stroke-width="2"/>'
  };
  const BAND = [['#b0005f', '#c68b59', '#e8dcc4', 'acordeon', 1], ['#1fb5a8', '#a8703f', '#15121c', 'bajo', 1], ['#ffd166', '#d09a6a', '#e8dcc4', 'tololoche', 0], ['#9b6bff', '#b67d4b', '#15121c', 'tarola', 1]];
  function svg([shirt, skin, hat, inst, stache]) {
    return `<svg viewBox="-6 -4 74 96" aria-hidden="true">
      <rect x="22" y="62" width="7" height="20" rx="2" fill="#1d1828"/><rect x="33" y="62" width="7" height="20" rx="2" fill="#1d1828"/>
      <g class="wave"><path d="M19 45 Q8 36 6 24" fill="none" stroke="${shirt}" stroke-width="6" stroke-linecap="round"/><circle cx="6" cy="21" r="4" fill="${skin}"/></g>
      <rect x="17" y="40" width="28" height="28" rx="8" fill="${shirt}"/><rect x="21" y="38" width="20" height="5" rx="2.5" fill="#d9d6ea"/>
      <circle cx="31" cy="23" r="9.5" fill="${skin}"/>
      <ellipse cx="31" cy="15.5" rx="14" ry="3.2" fill="${hat}"/><path d="M23 15.5 Q23 5 28 7 Q31 10 34 7 Q39 5 39 15.5Z" fill="${hat}"/>
      <circle cx="27.6" cy="22.5" r="1.5" fill="#2a1a10"/><circle cx="34.4" cy="22.5" r="1.5" fill="#2a1a10"/>
      <circle cx="25.5" cy="26" r="1.8" fill="#ff8fa8" opacity=".7"/><circle cx="36.5" cy="26" r="1.8" fill="#ff8fa8" opacity=".7"/>
      ${stache ? '<path d="M27 26.5 Q31 24.5 35 26.5 Q31 28 27 26.5Z" fill="#2a1a10"/>' : ''}
      <path d="M27.5 28 Q31 32 34.5 28" fill="#7a2a2a" stroke="#2a1a10" stroke-width="1" stroke-linecap="round"/>
      ${INST[inst]}
      <circle cx="31" cy="21" r="18" fill="rgba(200,225,255,.16)" stroke="rgba(255,255,255,.85)" stroke-width="1.6"/>
      <path d="M19 15 Q22 7 30 5" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>
    </svg>`;
  }

  // thank-you band at the end
  const g = document.getElementById('gracias-band');
  if (g) g.innerHTML = BAND.map((b, i) => `<div class="gm" style="--i:${i}">${svg(b)}</div>`).join('');

  // easter egg: now and then, one musician floats or pops in and waves
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let last = Date.now(), lastY = scrollY, travelled = 0, busy = false;
  const MIN_GAP = 35000; // at most one visit every 35 s
  function visit() {
    busy = true; last = Date.now(); travelled = 0;
    const d = document.createElement('div'), edge = ['left', 'right', 'top', 'bottom'][(Math.random() * 4) | 0];
    const along = (15 + Math.random() * 65).toFixed(0) + '%', off = 120 + 'vmax';
    const top = innerWidth <= 700 ? 70 : 80, bottom = innerWidth <= 700 ? 78 : 14;
    const pos = { left: `left:10px;top:${along}`, right: `right:10px;top:${along}`, top: `top:${top}px;left:${along}`, bottom: `bottom:${bottom}px;left:${along}` }[edge];
    const from = { left: '-160%,0', right: '160%,0', top: '0,-200%', bottom: '0,200%' }[edge];
    d.className = 'peek ' + (Math.random() < .5 ? 'float' : 'pop');
    d.style.cssText = `${pos};--from:translate(${from});--tilt:${(Math.random() * 60 - 30).toFixed(0)}deg`;
    d.innerHTML = svg(BAND[(Math.random() * 4) | 0]);
    document.body.appendChild(d);
    setTimeout(() => { d.remove(); busy = false; }, 4600);
  }
  addEventListener('scroll', () => {
    travelled += Math.abs(scrollY - lastY); lastY = scrollY;
    if (busy || document.documentElement.classList.contains('intro-on')) return;
    if (Date.now() - last > MIN_GAP && travelled > innerHeight * 2.5 && Math.random() < .4) visit();
  }, { passive: true });
})();
