/* Banda astronautas: easter egg while scrolling + thank-you at the end. */
(function () {
  const svg = (k) => BANDA.svg(k);

  // thank-you band at the end
  const g = document.getElementById('gracias-band');
  if (g) g.innerHTML = Array.from({ length: BANDA.n }, (_, i) => `<div class="gm" style="--i:${i}">${svg(i)}</div>`).join('');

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
    d.innerHTML = svg((Math.random() * BANDA.n) | 0);
    document.body.appendChild(d);
    setTimeout(() => { d.remove(); busy = false; }, 4600);
  }
  addEventListener('scroll', () => {
    travelled += Math.abs(scrollY - lastY); lastY = scrollY;
    if (busy || document.documentElement.classList.contains('intro-on')) return;
    if (Date.now() - last > MIN_GAP && travelled > innerHeight * 2.5 && Math.random() < .4) visit();
  }, { passive: true });
})();
