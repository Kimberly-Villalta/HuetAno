{
  const C = window.CONTENT;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  let lang = store.get('lang') === 'en' ? 'en' : 'es';
  let month = 11;
  let timer = null;
  const answers = {};
  let want = 0, like = 0;

  /* ---------- simple drawings used until real photos arrive ---------- */
  const flagsRow = (y, n, w) => {
    const cols = ['#ff4fa3', '#1fb5a8', '#ffd166', '#9b6bff', '#4cc38a', '#ff8a3d'];
    let s = `<path d="M0 ${y} Q400 ${y + 40} 800 ${y}" stroke="#eee" stroke-width="2" fill="none"/>`;
    for (let i = 0; i < n; i++) {
      const x = 20 + i * (760 / (n - 1)), t = x / 800, yy = y + 40 * 4 * t * (1 - t) * 0.5;
      s += `<path d="M${x - w / 2} ${yy} h${w} v${w * 1.1} l-${w / 8} ${w * .2} l-${w / 8} -${w * .2} l-${w / 8} ${w * .2} l-${w / 8} -${w * .2} l-${w / 8} ${w * .2} l-${w / 8} -${w * .2} l-${w / 8} ${w * .2} l-${w / 8} -${w * .2} z" fill="${cols[i % 6]}"/>`;
    }
    return s;
  };
  function houseSVG(dec) {
    const wall = dec ? '#ff8fc4' : '#b9b1a6', trim = dec ? '#1fb5a8' : '#8a8279';
    return `<svg viewBox="0 0 800 450" role="img" aria-label="${dec ? 'Casa en diciembre' : 'Casa en noviembre'}" preserveAspectRatio="xMidYMid slice">
      <rect width="800" height="450" fill="${dec ? '#1d1830' : '#cfe6ef'}"/>
      ${dec ? '' : '<circle cx="680" cy="80" r="40" fill="#fff2b0"/>'}
      <rect y="360" width="800" height="90" fill="${dec ? '#3a2e48' : '#d8c7a8'}"/>
      <rect x="180" y="150" width="440" height="215" fill="${wall}"/>
      <rect x="170" y="135" width="460" height="22" fill="${trim}"/>
      <rect x="230" y="200" width="90" height="80" fill="${dec ? '#ffd166' : '#6f675e'}"/>
      <rect x="480" y="200" width="90" height="80" fill="${dec ? '#ffd166' : '#6f675e'}"/>
      ${dec ? '' : '<line x1="230" y1="240" x2="320" y2="240" stroke="#55504a" stroke-width="6"/><line x1="480" y1="240" x2="570" y2="240" stroke="#55504a" stroke-width="6"/>'}
      <rect x="360" y="250" width="80" height="115" fill="${dec ? '#ffe29a' : '#5a534b'}"/>
      ${dec ? flagsRow(70, 12, 34) + Array.from({ length: 16 }, (_, i) => `<circle cx="${190 + i * 28}" cy="150" r="5" fill="${['#ffd166', '#ff4fa3', '#1fb5a8'][i % 3]}"/>`).join('') +
        '<rect x="600" y="315" width="170" height="48" rx="10" fill="#c0392b"/><rect x="630" y="290" width="80" height="32" rx="6" fill="#a0302a"/><circle cx="630" cy="366" r="16" fill="#111"/><circle cx="740" cy="366" r="16" fill="#111"/><rect x="742" y="330" width="22" height="12" fill="#fff"/><text x="753" y="340" font-size="9" text-anchor="middle" fill="#111" font-family="sans-serif">TX</text>'
        : '<path d="M120 365 q10 -40 20 0 q5 -30 14 0" stroke="#8b7d5a" stroke-width="4" fill="none"/><rect x="260" y="330" width="60" height="6" fill="#9c917f"/>'}
    </svg>`;
  }
  function streetSVG(mode) {
    const visit = mode === 'visitar';
    const walls = visit ? ['#7b5a8c', '#3f6f78', '#8c5a6e', '#5d6b8c'] : ['#f2a65a', '#7fc8a9', '#f4d35e', '#ee8f9b'];
    let houses = '';
    walls.forEach((c, i) => {
      const x = 20 + i * 195;
      houses += `<rect x="${x}" y="170" width="180" height="200" fill="${c}"/><rect x="${x + 25}" y="210" width="50" height="50" fill="${visit ? '#ffd166' : '#3d3a45'}"/><rect x="${x + 110}" y="270" width="45" height="100" fill="${visit ? '#2a2236' : '#5a3a2a'}"/>`;
    });
    const ser = `<circle cx="690" cy="70" r="38" fill="#fff2b0"/><rect x="40" y="130" width="150" height="34" fill="#fff"/><text x="115" y="154" font-size="20" font-weight="700" text-anchor="middle" font-family="sans-serif" fill="#15121c">ABIERTO</text>
      <g><circle cx="300" cy="300" r="13" fill="#7a4a2a"/><rect x="288" y="314" width="24" height="44" rx="6" fill="#1fb5a8"/><line x1="312" y1="330" x2="345" y2="372" stroke="#7a5a2a" stroke-width="5"/><path d="M335 372 l20 0 l-6 -12z" fill="#c9a24a"/></g>
      <g><circle cx="180" cy="300" r="13" fill="#a8703f"/><rect x="168" y="314" width="24" height="44" rx="6" fill="#ff4fa3"/></g>`;
    const vis = flagsRow(40, 14, 30) + `<rect x="430" y="318" width="190" height="52" rx="10" fill="#e9e2d6"/><rect x="460" y="290" width="90" height="34" rx="6" fill="#cfc6b8"/><circle cx="465" cy="372" r="17" fill="#111"/><circle cx="590" cy="372" r="17" fill="#111"/><rect x="594" y="334" width="22" height="12" fill="#fff"/><text x="605" y="344" font-size="9" text-anchor="middle" fill="#111" font-family="sans-serif">TX</text>
      <g><circle cx="700" cy="292" r="13" fill="#c68b59"/><rect x="688" y="306" width="24" height="46" rx="6" fill="#9b6bff"/><rect x="710" y="270" width="16" height="26" rx="3" fill="#15121c"/><circle cx="718" cy="268" r="14" fill="#fff" opacity=".7"/></g>`;
    return `<svg viewBox="0 0 800 450" role="img" aria-label="${visit ? 'La calle en diciembre, vista por quien visita' : 'La calle de todos los días, vista por quien vive ahí'}" preserveAspectRatio="xMidYMid slice">
      <rect width="800" height="450" fill="${visit ? '#1d1830' : '#bfe3f0'}"/><rect y="370" width="800" height="80" fill="${visit ? '#2f2540' : '#d8c7a8'}"/>${houses}${visit ? vis : ser}</svg>`;
  }
  function photoOr(src, fallback) {
    return src ? `<img class="photo" src="${esc(src)}" alt=""><span class="tint"></span>` : fallback;
  }

  /* ---------- language ---------- */
  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-es]').forEach((el) => { el.textContent = el.dataset[lang]; });
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    $('#bigtext').setAttribute('aria-label', lang === 'es' ? 'Texto más grande' : 'Bigger text');
    renderAll();
  }
  document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => { lang = b.dataset.lang; store.set('lang', lang); applyLang(); }));
  $('#bigtext').addEventListener('click', (e) => {
    const on = document.documentElement.classList.toggle('big');
    e.currentTarget.setAttribute('aria-pressed', String(on)); store.set('big', on ? '1' : '');
  });
  if (store.get('big') === '1') { document.documentElement.classList.add('big'); $('#bigtext').setAttribute('aria-pressed', 'true'); }

  /* ---------- houses ---------- */
  const rows = [{ n: 11, b: 50, s: .72 }, { n: 10, b: 28, s: .86 }, { n: 9, b: 4, s: 1 }];
  const never = new Set([4, 17, 25]);
  const storyAt = { 9: 'tia', 6: 'rentada', 2: 'madre', 21: 'padre', 27: 'segunda', 17: 'novuelve' };
  const fixedRank = { 9: 0, 6: 1, 2: 20, 21: 22, 27: 15 };
  const free = [2,3,4,5,6,7,8,9,10,11,12,13,14,16,17,18,19,21,23,24,25,26].sort((a, b) => (a * 7 % 11) - (b * 7 % 11));
  const tones = ['#4a3d5c', '#3d4a63', '#5b4152', '#3f5552', '#4d4560'];
  const houses = [];
  {
    let i = 0, f = 0, html = '';
    rows.forEach((r, ri) => {
      for (let k = 0; k < r.n; k++) {
        const left = (100 / r.n) * k + [2, 4, 1][ri];
        const rank = never.has(i) ? 99 : (i in fixedRank ? fixedRank[i] : free[f++]);
        const sid = storyAt[i];
        houses.push({ rank, never: never.has(i), sid });
        const tag = sid ? 'button type="button"' : 'span aria-hidden="true"';
        html += `<${tag} class="house${sid ? ' story' : ''}${sid === 'rentada' ? ' rent' : ''}${never.has(i) ? ' never' : ''}" data-i="${i}" style="left:${left.toFixed(1)}%;bottom:${r.b}%;--s:${r.s}">` +
          `<span class="roof"></span><span class="body" style="background:${tones[i % 5]}"><span class="win"></span><span class="door"></span></span>${sid ? '<span class="mark"></span>' : ''}</${sid ? 'button' : 'span'}>`;
        i++;
      }
    });
    $('#houses').innerHTML = html;
  }
  const houseEls = [...document.querySelectorAll('.house')];
  houseEls.forEach((el) => { if (el.tagName === 'BUTTON') el.addEventListener('click', () => openStory(houses[+el.dataset.i].sid)); });

  /* ---------- the year slider ---------- */
  $('#bars').innerHTML = C.casasConLuz.map((n) => `<i style="height:${Math.round(n / 30 * 72)}px"></i>`).join('');
  function renderMonth() {
    const lit = C.casasConLuz[month], name = C.meses[lang][month];
    houses.forEach((h, i) => {
      const on = !h.never && h.rank < lit, el = houseEls[i];
      el.classList.toggle('on', on);
      if (h.sid) {
        const s = C.historias.find((x) => x.id === h.sid);
        el.setAttribute('aria-label', s.quien[lang] + (on || h.never ? '' : (lang === 'es' ? ' (casa sin luz)' : ' (dark house)')));
      }
    });
    $('#scene').classList.toggle('dec', month === 11);
    $('#litcount').textContent = lit;
    $('#mesname').textContent = name;
    $('#caption').innerHTML = `<strong>${esc(name)}.</strong> ${esc(C.frases[lang][month])}`;
    $('#mes').value = month;
    $('#mes').setAttribute('aria-valuetext', `${name}, ${lit} ${lang === 'es' ? 'de 30 casas con luz' : 'of 30 houses lit'}`);
    [...$('#bars').children].forEach((b, k) => b.classList.toggle('on', k === month));
    $('#ticks').innerHTML = C.meses[lang].map((m, k) => `<span class="${k === month ? 'on' : ''}">${esc(m.slice(0, 3))}</span>`).join('');
    $('#play').textContent = timer ? (lang === 'es' ? 'Pausa' : 'Pause') : (lang === 'es' ? 'Ver el año' : 'Play the year');
  }
  function goTo(m) {
    const was = month; month = m; renderMonth();
    if (m === 11 && was !== 11) confetti();
  }
  $('#mes').addEventListener('input', (e) => { stop(); goTo(+e.target.value); });
  function stop() { clearInterval(timer); timer = null; renderMonth(); }
  $('#play').addEventListener('click', () => {
    if (timer) { stop(); return; }
    goTo(0);
    timer = setInterval(() => { if (month >= 11) { stop(); return; } goTo(month + 1); }, 900);
    renderMonth();
  });

  function confetti() {
    if (reduce) return;
    const box = $('#confetti'), cols = ['#ff4fa3', '#1fb5a8', '#ffd166', '#9b6bff', '#4cc38a', '#ff8a3d', '#f6f1ea'];
    let html = '';
    for (let k = 0; k < 90; k++) {
      const r1 = Math.random(), r2 = Math.random(), r3 = Math.random(), flag = k % 3 !== 2;
      const w = flag ? 24 + Math.round(r2 * 16) : 8, h = flag ? Math.round(w * 1.3) : 16;
      html += `<div class="fall" style="left:${(r1 * 100).toFixed(1)}%;width:${w}px;height:${h}px;background:${cols[k % 7]};--d:${(2.6 + r2 * 2).toFixed(2)}s;--w:${(r3 * 1.2).toFixed(2)}s;--dx:${Math.round((r2 - .5) * 260)}px;--r:${Math.round((r3 - .5) * 1080)}deg;${flag ? 'clip-path:polygon(0 0,100% 0,100% 82%,87.5% 100%,75% 82%,62.5% 100%,50% 82%,37.5% 100%,25% 82%,12.5% 100%,0 82%)' : 'border-radius:2px'}"></div>`;
    }
    box.innerHTML = html;
    clearTimeout(confetti.t);
    confetti.t = setTimeout(() => { box.innerHTML = ''; }, 6000);
  }

  /* ---------- story cards ---------- */
  const dlg = $('#story');
  function openStory(id) {
    const s = C.historias.find((x) => x.id === id);
    if (!s) return;
    const hidePhoto = s.tipo === 'novuelve';
    $('#storyimg').innerHTML = hidePhoto
      ? `<svg viewBox="0 0 800 600" role="img" aria-label="${lang === 'es' ? 'Una casa oscura' : 'A dark house'}"><rect width="800" height="600" fill="#15121c"/><rect x="250" y="230" width="300" height="220" fill="#241d33"/><polygon points="230,230 400,120 570,230" fill="#2f2540"/><rect x="300" y="290" width="70" height="60" fill="#0d0b14" stroke="#6d6478" stroke-dasharray="6 6" stroke-width="3"/></svg>`
      : photoOr(s.foto, houseSVG(s.tipo !== 'rentada'));
    $('#storyrole').textContent = s.rol[lang];
    $('#storywho').textContent = s.quien[lang];
    const q = $('#storyquote');
    q.textContent = s.pendiente ? s.cita[lang] : `“${s.cita[lang]}”`;
    q.classList.toggle('pend', !!s.pendiente);
    const q2 = $('#storyquote2');
    q2.hidden = !s.cita2; q2.textContent = s.cita2 ? `“${s.cita2[lang]}”` : '';
    const nota = s.nota && s.nota[lang];
    $('#storyaudio').innerHTML = clipsHTML(s) + (nota ? `<p class="note">${esc(nota)}</p>` : '');
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });

  /* ---------- voices: one shared player ---------- */
  const player = new Audio();
  let playingBtn = null;
  const ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
  const ICON_PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>';
  function clipsHTML(s) {
    if (!s.clips || !s.clips.length) return '';
    return `<ul class="clips">${s.clips.map((c) => `<li class="clip">
      <button type="button" class="play" data-src="${esc(c.audio)}" aria-label="${lang === 'es' ? 'Escuchar' : 'Listen'}: ${esc(c[lang].slice(0, 40))}">${ICON_PLAY}</button>
      <div class="cliptext"><p>“${esc(c[lang])}”</p>${c.tr && lang === 'es' ? `<p class="tr">${esc(c.tr)}</p>` : ''}<span class="prog"><i></i></span></div></li>`).join('')}</ul>`;
  }
  function resetBtn(b) { if (!b) return; b.innerHTML = ICON_PLAY; b.closest('.clip').classList.remove('playing'); b.closest('.clip').querySelector('.prog i').style.width = '0'; }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.play'); if (!b) return;
    if (playingBtn === b && !player.paused) { player.pause(); resetBtn(b); playingBtn = null; return; }
    resetBtn(playingBtn); playingBtn = b;
    player.src = b.dataset.src;
    player.play().then(() => { b.innerHTML = ICON_PAUSE; b.closest('.clip').classList.add('playing'); }).catch(() => { resetBtn(b); playingBtn = null; });
  });
  player.addEventListener('timeupdate', () => {
    if (!playingBtn || !player.duration) return;
    playingBtn.closest('.clip').querySelector('.prog i').style.width = (player.currentTime / player.duration * 100) + '%';
  });
  player.addEventListener('ended', () => { resetBtn(playingBtn); playingBtn = null; });
  dlg.addEventListener('close', () => { if (playingBtn && dlg.contains(playingBtn)) { player.pause(); resetBtn(playingBtn); playingBtn = null; } });

  const TAGS = { vive: ['Vive en Huetamo', 'Lives in Huetamo'], regresa: ['Regresa cada diciembre', 'Returns every December'],
    segunda: ['Segunda generación', 'Second generation'], novuelve: ['No ha podido volver', 'Can’t go back'], rentada: ['Casa rentada', 'Rented house'] };
  const ORDER = ['madre', 'padre', 'segunda', 'novuelve', 'tia', 'rentada'];
  function renderPeople() {
    $('#people').innerHTML = ORDER.map((id) => {
      const s = C.historias.find((x) => x.id === id); if (!s) return '';
      const body = s.clips && s.clips.length ? clipsHTML(s)
        : `<p class="written">“${esc(s.cita[lang])}”</p>${s.cita2 ? `<p class="written">“${esc(s.cita2[lang])}”</p>` : ''}<p class="note light">${lang === 'es' ? 'Respuestas escritas, tal como las escribió.' : 'Written answers, quoted as written.'}</p>`;
      return `<article class="person t-${s.tipo}"><span class="ptag">${esc(TAGS[s.tipo][lang === 'es' ? 0 : 1])}</span>
        <h3>${esc(s.quien[lang])}</h3><p class="prol">${esc(s.rol[lang])}</p>${body}${s.nota && s.nota[lang] ? `<p class="note light">${esc(s.nota[lang])}</p>` : ''}</article>`;
    }).join('');
    $('#vprev').setAttribute('aria-label', lang === 'es' ? 'Anterior' : 'Previous');
    $('#vnext').setAttribute('aria-label', lang === 'es' ? 'Siguiente' : 'Next');
  }
  const stepPeople = (d) => { const el = $('#people'), card = el.firstElementChild; if (card) el.scrollBy({ left: d * (card.offsetWidth + 14), behavior: reduce ? 'auto' : 'smooth' }); };
  $('#vprev').addEventListener('click', () => stepPeople(-1));
  $('#vnext').addEventListener('click', () => stepPeople(1));

  /* ---------- before / after ---------- */
  function compare(el, a, b) {
    const L = (k) => el.dataset[k + (lang === 'es' ? 'Es' : 'En')];
    el.innerHTML = `<div class="side a">${a}</div><div class="side b">${b}</div><span class="lab a">${esc(L('a'))}</span><span class="lab b">${esc(L('b'))}</span><span class="handle"></span>
      <input type="range" min="0" max="100" value="${el.dataset.v || 50}" aria-label="${esc(L('a'))} / ${esc(L('b'))}">`;
    const inp = el.querySelector('input');
    const set = () => { el.style.setProperty('--cut', inp.value + '%'); el.dataset.v = inp.value; };
    inp.addEventListener('input', set); set();
  }
  function renderCompares() {
    compare($('#mismaCompare'), photoOr(C.mismaCasa.antes, houseSVG(false)), photoOr(C.mismaCasa.despues, houseSVG(true)));
    compare($('#serCompare'), streetSVG('ser'), streetSVG('visitar'));
  }

  /* ---------- definitions + quiz ---------- */
  function renderDefs() {
    $('#defs').innerHTML = ['primera', 'segunda'].map((k) => {
      const d = C.definiciones[k][lang];
      return `<article class="def"><h3>${esc(d.t)}</h3><p>${esc(d.d)}</p>${d.voz ? `<p class="voz">“${esc(d.voz)}”</p>` : ''}</article>`;
    }).join('');
  }
  function renderQuiz() {
    $('#quiz').innerHTML = C.quiz.map((q, i) => {
      const [text, opts] = q[lang];
      return `<fieldset><legend>${i + 1}. ${esc(text)}</legend>${opts.map((o, j) =>
        `<label class="opt"><input type="radio" name="q${i}" value="${j}"${answers[i] === j ? ' checked' : ''}> ${esc(o)}</label>`).join('')}</fieldset>`;
    }).join('');
    scoreQuiz();
  }
  $('#quiz').addEventListener('change', (e) => {
    if (e.target.name) { answers[+e.target.name.slice(1)] = +e.target.value; scoreQuiz(); }
  });
  function scoreQuiz() {
    const keys = Object.keys(answers), n = keys.length;
    const score = keys.reduce((s, k) => s + answers[k], 0);
    const pct = n ? score / (n * 2) * 100 : 50;
    const R = C.resultados[lang];
    const r = !n ? R.vacio : pct < 34 ? R.residente : pct < 67 ? R.visitante : R.turista;
    const m = $('#marker'); m.hidden = !n; m.style.left = pct + '%';
    $('#rtitle').textContent = r[0]; $('#rtext').textContent = r[1];
    $('#progress').textContent = lang === 'es' ? `${n} de ${C.quiz.length} preguntas contestadas` : `${n} of ${C.quiz.length} questions answered`;
  }
  $('#reset').addEventListener('click', () => { Object.keys(answers).forEach((k) => delete answers[k]); renderQuiz(); });

  /* ---------- #HuetAño ---------- */
  function renderPlanner() {
    const Q = C.quiero[lang], G = C.meGusta[lang];
    $('#quiero').innerHTML = Q.map((x, k) => `<button type="button" class="choice" data-k="${k}" aria-pressed="${k === want}">${esc(x[0])}</button>`).join('');
    $('#megusta').innerHTML = G.map((x, k) => `<button type="button" class="choice" data-k="${k}" aria-pressed="${k === like}">${esc(x[0])}</button>`).join('');
    $('#quiero').setAttribute('aria-label', lang === 'es' ? 'Quiero' : 'I want');
    $('#megusta').setAttribute('aria-label', lang === 'es' ? 'Me gusta' : 'I like');
    const place = C.directorio.find((d) => d.id === G[like][2]);
    const line = lang === 'es'
      ? `Quiero gastar en Huetamo para ${Q[want][1]}, y me gusta ${G[like][1]}.`
      : `I want to spend in Huetamo to ${Q[want][1]}, and I like ${G[like][1]}.`;
    $('#planline').textContent = line;
    $('#pickname').textContent = place[lang][1];
    $('#pickwhy').textContent = place[lang][2];
    const msg = `${line} ${lang === 'es' ? 'Me proponen' : 'Suggested'}: ${place[lang][1]}. #HuetAño ${location.href.split('#')[0]}`;
    $('#wa').href = 'https://wa.me/?text=' + encodeURIComponent(msg);
    $('#copy').onclick = () => {
      navigator.clipboard && navigator.clipboard.writeText(msg).then(() => {
        $('#copy').textContent = lang === 'es' ? '¡Copiado!' : 'Copied!';
        setTimeout(() => { $('#copy').textContent = $('#copy').dataset[lang]; }, 1600);
      }).catch(() => {});
    };
    $('#dir').innerHTML = C.directorio.map((d) => `<article class="card${d[lang][1].startsWith('[') ? ' tbd' : ''}${d.id === place.id ? ' hl' : ''}">
      <div class="cat">${esc(d[lang][0])}</div><h4>${esc(d[lang][1])}</h4><p>${esc(d[lang][2])}</p></article>`).join('');
  }
  $('#quiero').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { want = +b.dataset.k; renderPlanner(); } });
  $('#megusta').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { like = +b.dataset.k; renderPlanner(); } });

  function renderEcon() { const e = C.citaEconomia; $('#econquote').textContent = `“${e[lang]}”`; $('#econwho').textContent = '— ' + e.quien[lang]; }
  function renderSources() { $('#fuenteslist').innerHTML = C.fuentes.map((f) => `<li>${esc(f)}</li>`).join(''); }

  function renderAll() { renderMonth(); renderCompares(); renderDefs(); renderQuiz(); renderPlanner(); renderEcon(); renderSources(); renderPeople(); }
  applyLang();
}
