{
  const C = window.CONTENT;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  const T = (es, en) => (lang === 'es' ? es : en);

  let lang = store.get('lang') === 'en' ? 'en' : 'es';
  let month = 0;
  let timer = null;
  const answers = {};
  let want = 0, like = 0;
  const story = (id) => C.historias.find((x) => x.id === id);
  const allClips = {};
  C.historias.forEach((s) => (s.clips || []).forEach((c) => { allClips[c.audio.split('/').pop().replace('.m4a', '')] = c; }));
  allClips['madre-uchepos'] = { audio: 'assets/voces/madre-uchepos.m4a',
    es: 'Los ricos uchepos, que nosotros los conocemos por uchepos, y aquí en Estados Unidos se les dicen tamales de elote.',
    en: 'The delicious uchepos, which we know as uchepos, and here in the United States they call them corn tamales.' };
  /* key words: highlight them inside every quote */
  const KW = C.palabras.map((w) => ({ id: w.id, re: new RegExp(`(?<!\\p{L})(?:${w.marcar})(?!\\p{L})`, 'giu') }));
  function hl(text) {
    let out = esc(text);
    KW.forEach((k) => { out = out.replace(k.re, (m) => `<mark class="kw kw-${k.id}">${m}</mark>`); });
    return out;
  }
  let word = 'volver';
  const whoLabel = (s) => `${s.etiqueta[lang]} · ${s.gen[lang]}`;
  const ownerOf = (c) => C.historias.find((s) => (s.clips || []).some((x) => x.audio === c.audio));

  /* ---------- drawings ---------- */
  const flagsRow = (y, n, w) => {
    const cols = ['#ff4fa3', '#1fb5a8', '#ffd166', '#9b6bff', '#4cc38a', '#ff8a3d'];
    let s = `<path d="M0 ${y} Q400 ${y + 40} 800 ${y}" stroke="#eee" stroke-width="2" fill="none"/>`;
    for (let i = 0; i < n; i++) {
      const x = 20 + i * (760 / (n - 1)), t = x / 800, yy = y + 40 * 4 * t * (1 - t) * 0.5;
      s += `<path d="M${x - w / 2} ${yy} h${w} v${w * 1.1} l-${w / 8} ${w * .2} l-${w / 8} -${w * .2} l-${w / 8} ${w * .2} l-${w / 8} -${w * .2} l-${w / 8} ${w * .2} l-${w / 8} -${w * .2} l-${w / 8} ${w * .2} l-${w / 8} -${w * .2} z" fill="${cols[i % 6]}"/>`;
    }
    return s;
  };
  // mode: fiesta | luz | oscura | rentada
  function houseSVG(mode) {
    const night = mode !== 'luz' && mode !== 'rentada';
    const wall = { fiesta: '#ff8fc4', luz: '#f2a65a', oscura: '#2f2540', rentada: '#7fc8a9' }[mode];
    const win = mode === 'oscura' ? '#0d0b14' : '#ffd166';
    const dash = mode === 'oscura' ? 'stroke="#6d6478" stroke-width="4" stroke-dasharray="10 8"' : '';
    const label = { fiesta: T('Casa en diciembre', 'House in December'), luz: T('Casa con luz todo el año', 'House lit all year'), oscura: T('Casa oscura', 'Dark house'), rentada: T('Casa rentada', 'Rented house') }[mode];
    return `<svg viewBox="0 0 800 450" role="img" aria-label="${label}" preserveAspectRatio="xMidYMid slice">
      <rect width="800" height="450" fill="${night ? '#1d1830' : '#cfe6ef'}"/>
      ${night ? '<circle cx="690" cy="80" r="34" fill="#f3ead2"/>' : '<circle cx="690" cy="80" r="40" fill="#fff2b0"/>'}
      <rect y="360" width="800" height="90" fill="${night ? '#2f2540' : '#d8c7a8'}"/>
      <rect x="180" y="150" width="440" height="215" fill="${wall}"/>
      <rect x="170" y="135" width="460" height="22" fill="${mode === 'oscura' ? '#3a2e48' : '#1fb5a8'}"/>
      <rect x="230" y="200" width="90" height="80" fill="${win}" ${dash}/>
      <rect x="480" y="200" width="90" height="80" fill="${win}" ${dash}/>
      <rect x="360" y="250" width="80" height="115" fill="${mode === 'oscura' ? '#15121c' : mode === 'fiesta' ? '#ffe29a' : '#5a3a2a'}"/>
      ${mode === 'fiesta' ? flagsRow(70, 12, 34) + Array.from({ length: 16 }, (_, i) => `<circle cx="${190 + i * 28}" cy="150" r="5" fill="${['#ffd166', '#ff4fa3', '#1fb5a8'][i % 3]}"/>`).join('') +
        '<rect x="600" y="315" width="170" height="48" rx="10" fill="#c0392b"/><rect x="630" y="290" width="80" height="32" rx="6" fill="#a0302a"/><circle cx="630" cy="366" r="16" fill="#111"/><circle cx="740" cy="366" r="16" fill="#111"/>' : ''}
      ${mode === 'rentada' ? '<rect x="470" y="300" width="130" height="44" rx="6" fill="#fff" stroke="#15121c" stroke-width="3"/><text x="535" y="330" font-size="22" font-weight="700" text-anchor="middle" font-family="sans-serif" fill="#15121c">SE RENTA</text>' : ''}
    </svg>`;
  }

  /* ---------- language ---------- */
  function applyLang() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-es]').forEach((el) => { el.textContent = el.dataset[lang]; });
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    $('#bigtext').setAttribute('aria-label', T('Texto más grande', 'Bigger text'));
    renderAll();
  }
  document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => { lang = b.dataset.lang; store.set('lang', lang); applyLang(); }));
  $('#bigtext').addEventListener('click', (e) => {
    const on = document.documentElement.classList.toggle('big');
    e.currentTarget.setAttribute('aria-pressed', String(on)); store.set('big', on ? '1' : '');
  });
  if (store.get('big') === '1') { document.documentElement.classList.add('big'); $('#bigtext').setAttribute('aria-pressed', 'true'); }

  /* ---------- background houses (decoration only) ---------- */
  const rows = [{ n: 11, b: 52, s: .62 }, { n: 10, b: 32, s: .76 }];
  const tones = ['#4a3d5c', '#3d4a63', '#5b4152', '#3f5552', '#4d4560'];
  const never = new Set([4, 15]);
  const bg = [];
  {
    let i = 0, html = '';
    const order = [3, 11, 0, 17, 7, 14, 1, 19, 9, 5, 16, 12, 2, 18, 8, 13, 6, 10, 20];
    rows.forEach((r, ri) => {
      for (let k = 0; k < r.n; k++) {
        const left = (100 / r.n) * k + [2, 4][ri];
        bg.push({ never: never.has(i), rank: never.has(i) ? 99 : order.indexOf(i) });
        html += `<span class="house" aria-hidden="true" style="left:${left.toFixed(1)}%;bottom:${r.b}%;--s:${r.s}"><span class="roof"></span><span class="body" style="background:${tones[i % 5]}"><span class="win"></span><span class="door"></span></span></span>`;
        i++;
      }
    });
    $('#houses').innerHTML = html;
  }
  const bgEls = [...document.querySelectorAll('#houses .house')];

  /* ---------- the six front houses: the people ---------- */
  const FRONT = [
    { id: 'tia', x: 7, lit: () => true },
    { id: 'madre', x: 21, lit: (m) => m === 11 },
    { id: 'segunda', x: 35, lit: (m) => m === 11 || (m >= 5 && m <= 7) },
    { id: 'padre', x: 65, lit: (m) => m === 11 },
    { id: 'novuelve', x: 79, lit: () => false },
    { id: 'rentada', x: 93, lit: () => true }
  ];
  function renderFront() {
    const dec = month === 11;
    $('#front').innerHTML = FRONT.map((f) => {
      const s = story(f.id), on = f.lit(month);
      const state = f.id === 'novuelve' ? T('casa oscura', 'dark house') : f.id === 'rentada' ? T('rentada', 'rented') : on ? T('con luz', 'lit') : T('sin luz', 'dark');
      return `<button type="button" class="fhouse${on ? ' on' : ''}${f.id === 'rentada' ? ' rent' : ''}${f.id === 'novuelve' ? ' never' : ''}" data-id="${f.id}" style="left:${f.x}%" ${dec ? '' : 'disabled'}
        aria-label="${esc(s.etiqueta[lang])} (${esc(s.gen[lang])}), ${state}${dec ? '' : '. ' + T('Se abre en diciembre', 'Opens in December')}">
        <span class="roof"></span><span class="body"><span class="win"></span><span class="win w2"></span><span class="door"></span></span>
        <span class="chip">${esc(s.etiqueta[lang])}<small>${esc(s.gen[lang])}</small></span></button>`;
    }).join('');
    $('#dechint').textContent = dec ? T('Toca una casa', 'Tap a house') : T('En diciembre se abren las casas', 'In December the houses open');
  }
  $('#front').addEventListener('click', (e) => { const b = e.target.closest('.fhouse'); if (b && !b.disabled) openStory(b.dataset.id); });

  /* ---------- the year slider, in four chapters ---------- */
  $('#bars').innerHTML = C.casasConLuz.map((n) => `<i style="height:${Math.round(n / 27 * 72)}px"></i>`).join('');
  const chapterOf = (m) => C.capitulos.findIndex((c) => c.meses.includes(m));
  function renderMonth() {
    const lit = C.casasConLuz[month], name = C.meses[lang][month];
    const bgLit = Math.max(0, lit - FRONT.filter((f) => f.lit(month)).length);
    bg.forEach((h, i) => bgEls[i].classList.toggle('on', !h.never && h.rank < bgLit));
    renderFront();
    $('#scene').classList.toggle('dec', month === 11);
    $('#litcount').textContent = lit;
    $('#mesname').textContent = name;
    const ci = chapterOf(month), ch = C.capitulos[ci];
    $('#steps4').innerHTML = C.capitulos.map((c, k) => `<li class="${k === ci ? 'on' : k < ci ? 'done' : ''}">${k + 1}</li>`).join('');
    $('#chtitle').textContent = `${T('Capítulo', 'Chapter')} ${ci + 1} · ${ch[lang]}`;
    $('#caption').innerHTML = `<strong>${esc(name)}.</strong> ${esc(C.frases[lang][month])}`;
    const key = ch.clip + lang;
    if ($('#chclip').dataset.key !== key) {
      const clip = allClips[ch.clip], owner = ownerOf(clip);
      $('#chclip').innerHTML = `<ul class="clips one">${clipHTML(clip, owner ? whoLabel(owner) : '')}</ul>`;
      $('#chclip').dataset.key = key;
    }
    $('#mes').value = month;
    $('#mes').setAttribute('aria-valuetext', `${name}, ${lit} ${T('de 27 casas con luz', 'of 27 houses lit')}`);
    [...$('#bars').children].forEach((b, k) => b.classList.toggle('on', k === month));
    $('#ticks').innerHTML = C.meses[lang].map((m, k) => `<span class="${k === month ? 'on' : ''}">${esc(m.slice(0, 3))}</span>`).join('');
    $('#play').textContent = timer ? T('Pausa', 'Pause') : T('Ver el año', 'Play the year');
  }
  function goTo(m) {
    const was = month; month = m; renderMonth();
    if (m === 11 && was !== 11) confetti();
  }
  $('#mes').addEventListener('input', (e) => { const v = +e.target.value; clearInterval(timer); timer = null; goTo(v); });
  function stop() { clearInterval(timer); timer = null; renderMonth(); }
  $('#play').addEventListener('click', () => {
    if (timer) { stop(); return; }
    goTo(0);
    timer = setInterval(() => { if (month >= 11) { stop(); return; } goTo(month + 1); }, 1100);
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

  /* ---------- one shared audio player ---------- */
  const player = new Audio();
  let playingBtn = null;
  const ICON_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
  const ICON_PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>';
  function clipHTML(c, who) {
    return `<li class="clip">
      <button type="button" class="play" data-src="${esc(c.audio)}" aria-label="${T('Escuchar', 'Listen')}: ${esc(c[lang].slice(0, 40))}">${ICON_PLAY}</button>
      <div class="cliptext">${who ? `<span class="who">${esc(who)}</span>` : ''}<p>“${hl(c[lang])}”</p>${c.tr && lang === 'es' ? `<p class="tr">${hl(c.tr)}</p>` : ''}<span class="prog"><i></i></span></div></li>`;
  }
  const clipsHTML = (s) => (s.clips && s.clips.length ? `<ul class="clips">${s.clips.map((c) => clipHTML(c)).join('')}</ul>` : '');
  function resetBtn(b) { if (!b || !b.isConnected) return; b.innerHTML = ICON_PLAY; const li = b.closest('.clip'); li.classList.remove('playing'); li.querySelector('.prog i').style.width = '0'; }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.play'); if (!b) return;
    if (playingBtn === b && !player.paused) { player.pause(); resetBtn(b); playingBtn = null; return; }
    resetBtn(playingBtn); playingBtn = b;
    player.src = b.dataset.src;
    player.play().then(() => { b.innerHTML = ICON_PAUSE; b.closest('.clip').classList.add('playing'); }).catch(() => { resetBtn(b); playingBtn = null; });
  });
  player.addEventListener('timeupdate', () => {
    if (!playingBtn || !playingBtn.isConnected || !player.duration) return;
    playingBtn.closest('.clip').querySelector('.prog i').style.width = (player.currentTime / player.duration * 100) + '%';
  });
  player.addEventListener('ended', () => { resetBtn(playingBtn); playingBtn = null; });

  /* ---------- story cards (December) ---------- */
  const dlg = $('#story');
  const MODE = { tia: 'luz', madre: 'fiesta', padre: 'fiesta', segunda: 'fiesta', novuelve: 'oscura', rentada: 'rentada' };
  const STATE = {
    luz: ['Luz prendida todo el año', 'Lit all year'], fiesta: ['Luz prendida en diciembre', 'Lit in December'],
    oscura: ['La luz nunca se prende', 'The light never comes on'], rentada: ['Con luz, pero no por sus dueños', 'Lit, but not by its owners']
  };
  function openStory(id) {
    const s = story(id); if (!s) return;
    const mode = MODE[id];
    $('#storyimg').innerHTML = houseSVG(mode) + `<span class="state s-${mode}">${esc(STATE[mode][lang === 'es' ? 0 : 1])}</span>`;
    $('#storyrole').textContent = s.rol[lang];
    $('#storywho').textContent = s.id === 'rentada' ? s.quien[lang] : `${s.quien[lang]} (${s.gen[lang]})`;
    const hasClips = s.clips && s.clips.length;
    const q = $('#storyquote');
    q.hidden = !!hasClips; q.innerHTML = `“${hl(s.cita[lang])}”`; q.classList.remove('pend');
    const q2 = $('#storyquote2');
    q2.hidden = !!hasClips || !s.cita2; q2.textContent = s.cita2 ? `“${s.cita2[lang]}”` : '';
    const nota = s.nota && s.nota[lang];
    $('#storyaudio').innerHTML = clipsHTML(s) + (!hasClips ? `<p class="note">${T('Respuestas escritas, tal como las escribió.', 'Written answers, quoted as written.')}</p>` : '') + (nota ? `<p class="note">${esc(nota)}</p>` : '');
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => { if (playingBtn && dlg.contains(playingBtn)) { player.pause(); resetBtn(playingBtn); playingBtn = null; } });

  /* ---------- voices section ---------- */
  const TAGS = { vive: ['Vive en Huetamo', 'Lives in Huetamo'], regresa: ['Regresa cada diciembre', 'Returns every December'],
    segunda: ['Segunda generación', 'Second generation'], novuelve: ['No ha podido volver', 'Can’t go back'], rentada: ['Casa rentada', 'Rented house'] };
  const ORDER = ['madre', 'padre', 'segunda', 'novuelve', 'tia', 'rentada'];
  function renderPeople() {
    $('#people').innerHTML = ORDER.map((id) => {
      const s = story(id); if (!s) return '';
      const body = s.clips && s.clips.length ? clipsHTML(s)
        : `<p class="written">“${hl(s.cita[lang])}”</p>${s.cita2 ? `<p class="written">“${hl(s.cita2[lang])}”</p>` : ''}<p class="note light">${T('Respuestas escritas, tal como las escribió.', 'Written answers, quoted as written.')}</p>`;
      return `<article class="person t-${s.tipo}"><span class="ptag">${esc(TAGS[s.tipo][lang === 'es' ? 0 : 1])}</span>
        <h3>${esc(s.quien[lang])}${s.id === 'rentada' ? '' : ` <small class="gen">${esc(s.gen[lang])}</small>`}</h3><p class="prol">${esc(s.rol[lang])}</p>${body}${s.nota && s.nota[lang] ? `<p class="note light">${esc(s.nota[lang])}</p>` : ''}</article>`;
    }).join('');
    $('#vprev').setAttribute('aria-label', T('Anterior', 'Previous'));
    $('#vnext').setAttribute('aria-label', T('Siguiente', 'Next'));
  }
  const stepPeople = (d) => { const el = $('#people'), card = el.firstElementChild; if (card) el.scrollBy({ left: d * (card.offsetWidth + 14), behavior: reduce ? 'auto' : 'smooth' }); };
  $('#vprev').addEventListener('click', () => stepPeople(-1));
  $('#vnext').addEventListener('click', () => stepPeople(1));

  /* ---------- ser o visitar: the tourist chart ---------- */
  const MARK = { s: ['✓', 'Sí', 'Yes', 'yes'], n: ['✕', 'No', 'No', 'no'], m: ['~', 'Más o menos', 'Partly', 'part'], x: ['—', 'No puede viajar', 'Can’t travel', 'cant'] };
  function renderMatrix() {
    const M = C.matriz, crit = M.criterios[lang];
    const head = `<tr><th scope="col"><span class="sr">${T('Criterio', 'Criterion')}</span></th>${M.personas.map((p) => `<th scope="col"><span class="pname">${esc(p[lang][0])}</span><span class="prole">${esc(p[lang][1])}</span></th>`).join('')}</tr>`;
    const rowsH = crit.map((c, i) => `<tr><th scope="row">${esc(c)}</th>${M.personas.map((p) => {
      const mk = MARK[p.marcas[i]];
      return `<td data-l="${esc(p[lang][0])}"><span class="mk mk-${mk[3]}" aria-hidden="true">${mk[0]}</span><span class="mkt">${esc(lang === 'es' ? mk[1] : mk[2])}</span></td>`;
    }).join('')}</tr>`).join('');
    const V = { tia: T('No. Ella recibe.', 'No. She’s the host.'), madre: T('Sí, en su propia tierra.', 'Yes, in their own land.'), segunda: T('Sí, con raíces.', 'Yes, with roots.'), novuelve: T('No puede serlo.', 'Can’t be one.') };
    const verdict = `<tr class="verdict"><th scope="row">${T('¿Es turista?', 'A tourist?')}</th>${M.personas.map((p) => `<td data-l="${esc(p[lang][0])}"><strong>${esc(V[p.id])}</strong></td>`).join('')}</tr>`;
    $('#matrix').innerHTML = `<p class="mread">${esc(M.lectura[lang])}</p><div class="mscroll"><table class="mtable stack"><thead>${head}</thead><tbody>${rowsH}${verdict}</tbody></table></div>
      <p class="mnote">${T('El cuarto criterio también es de Urry y Larsen: el turismo separa lo cotidiano de lo extraordinario. Para Maricela y Margarito, Huetamo fue su vida diaria. Para María, siempre fue una visita.', 'The fourth criterion is also from Urry and Larsen: tourism separates the everyday from the extraordinary. For Maricela and Margarito, Huetamo was daily life. For María, it was always a visit.')}</p>`;
  }

  /* ---------- definitions + quiz ---------- */
  function renderDefs() {
    $('#defs').innerHTML = ['primera', 'segunda'].map((k) => {
      const d = C.definiciones[k][lang];
      return `<article class="def"><h3>${esc(d.t)}</h3><p>${esc(d.d)}</p>${d.voz ? `<p class="voz">“${esc(d.voz)}”${d.quien ? ` <span class="vq">— ${esc(d.quien)}</span>` : ''}</p>` : ''}</article>`;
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
    meanKey = !n ? meanKey : pct < 34 ? 'residente' : pct < 67 ? 'visitante' : 'turista'; renderMeaning();
    $('#progress').textContent = T(`${n} de ${C.quiz.length} preguntas contestadas`, `${n} of ${C.quiz.length} questions answered`);
  }
  let meanKey = 'residente';
  function renderMeaning() {
    const M = C.significado[lang];
    $('#mintro').textContent = M.intro;
    $('#mtabs').innerHTML = ['residente', 'visitante', 'turista'].map((k) => `<button type="button" role="tab" class="mtab mt-${k}" data-k="${k}" aria-selected="${k === meanKey}">${esc(M[k][0])}</button>`).join('');
    const r = M[meanKey];
    $('#mpanel').innerHTML = `<p>${esc(r[1])}</p><p><strong>${esc(M.implica)}</strong> ${esc(r[2])}</p>`;
  }
  $('#mtoggle').addEventListener('click', () => {
    const open = $('#mtoggle').getAttribute('aria-expanded') !== 'true';
    $('#mtoggle').setAttribute('aria-expanded', open); $('#mbox').hidden = !open;
    $('#mtoggle i').textContent = open ? '–' : '+';
  });
  $('#mtabs').addEventListener('click', (e) => { const b = e.target.closest('.mtab'); if (!b) return; meanKey = b.dataset.k; renderMeaning(); });
  $('#reset').addEventListener('click', () => { Object.keys(answers).forEach((k) => delete answers[k]); renderQuiz(); });

  /* ---------- #HuetAño ---------- */
  function renderPlanner() {
    const Q = C.quiero[lang], G = C.meGusta[lang];
    $('#quiero').innerHTML = Q.map((x, k) => `<button type="button" class="choice" data-k="${k}" aria-pressed="${k === want}">${esc(x[0])}</button>`).join('');
    $('#megusta').innerHTML = G.map((x, k) => `<button type="button" class="choice" data-k="${k}" aria-pressed="${k === like}">${esc(x[0])}</button>`).join('');
    $('#quiero').setAttribute('aria-label', T('Quiero', 'I want'));
    $('#megusta').setAttribute('aria-label', T('Me gusta', 'I like'));
    const place = C.directorio.find((d) => d.id === G[like][2]);
    const line = T(`Quiero acercarme a Huetamo para ${Q[want][1]}, y me gusta ${G[like][1]}.`, `I want to connect with Huetamo to ${Q[want][1]}, and I like ${G[like][1]}.`);
    $('#planline').textContent = line;
    $('#pickname').textContent = place[lang][1];
    $('#pickwhy').textContent = place[lang][2];
    const msg = `${line} ${T('Me proponen', 'Suggested')}: ${place[lang][1]}. #HuetAño ${location.href.split('#')[0]}`;
    $('#wa').href = 'https://wa.me/?text=' + encodeURIComponent(msg);
    $('#copy').onclick = () => {
      navigator.clipboard && navigator.clipboard.writeText(msg).then(() => {
        $('#copy').textContent = T('¡Copiado!', 'Copied!');
        setTimeout(() => { $('#copy').textContent = $('#copy').dataset[lang]; }, 1600);
      }).catch(() => {});
    };
    $('#dir').innerHTML = C.directorio.map((d) => `<article class="card${d[lang][1].startsWith('[') ? ' tbd' : ''}${d.id === place.id ? ' hl' : ''}">
      <div class="cat">${esc(d[lang][0])}</div><h4>${esc(d[lang][1])}</h4><p>${esc(d[lang][2])}</p></article>`).join('');
  }
  $('#quiero').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { want = +b.dataset.k; renderPlanner(); } });
  $('#megusta').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { like = +b.dataset.k; renderPlanner(); } });

  function renderEcon() { const e = C.citaEconomia; $('#econquote').textContent = `“${e[lang]}”`; $('#econwho').textContent = '— ' + e.quien[lang]; }
  /* ---------- site map ---------- */
  function renderSitemap() {
    $('#sitemap').innerHTML = C.mapa.map((m, i) => `<li><a href="${m.href}"><span class="smn" aria-hidden="true">${i + 1}</span><span><strong>${esc(m[lang][0])}</strong><span class="sml">${esc(m[lang][1])}</span></span></a></li>`).join('');
  }

  /* ---------- key words ---------- */
  function renderWords() {
    $('#words').innerHTML = C.palabras.map((w) => `<button type="button" role="tab" class="word kw-${w.id}" data-w="${w.id}" aria-selected="${w.id === word}">${esc(w[lang])}</button>`).join('');
    const w = C.palabras.find((x) => x.id === word);
    const lect = (w.lecturas || []).map((l) => `<article class="lect"><p class="lauth">${esc(l.autor)}</p>${l.cita ? `<blockquote class="lq">“${esc(l.cita)}”${lang === 'es' && l.tr ? `<span class="ltr">“${esc(l.tr)}”</span>` : ''}</blockquote>` : ''}<p class="lidea">${esc(l[lang])}</p></article>`).join('');
    $('#wordpanel').innerHTML = `<p class="wbig"><mark class="kw kw-${w.id}">${esc(w[lang])}</mark></p>
      <h3 class="ptitle">${T('Lo que dicen las lecturas de clase', 'What the class readings say')}</h3><div class="lects">${lect}</div>
      <h3 class="ptitle">${T('Lo que dicen las voces', 'What the voices say')}</h3><ul class="senses">${w.sentidos.map((x) => {
      const p = story(x.quien);
      let ev = '';
      if (x.clip) ev = `<ul class="clips one">${clipHTML(allClips[x.clip])}</ul>`;
      else if (x.cita === 'economia') ev = `<blockquote class="tq">“${hl(C.citaEconomia[lang])}”</blockquote>`;
      else if (x.cita) ev = `<blockquote class="tq">“${hl(story(x.cita).cita[lang])}”</blockquote>`;
      return `<li class="sense t-${p.tipo}"><div class="shead"><strong>${esc(p.etiqueta[lang])}</strong> <small>${esc(p.gen[lang])}</small></div><p class="smean">${esc(x[lang])}</p>${ev}</li>`;
    }).join('')}</ul><p class="note">${T('Las frases cortas son nuestra lectura. Las citas son palabras de los autores y de las personas entrevistadas; las traducciones del inglés son nuestras.', 'The short lines are our reading. The quotes are the authors’ and interviewees’ own words.')}</p>`;
  }
  $('#words').addEventListener('click', (e) => { const b = e.target.closest('.word'); if (!b) return; word = b.dataset.w; renderWords(); });
  $('#words').addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const ids = C.palabras.map((w) => w.id), i = ids.indexOf(word);
    word = ids[(i + (e.key === 'ArrowRight' ? 1 : ids.length - 1)) % ids.length]; renderWords();
    $(`#words [data-w="${word}"]`).focus();
  });

  function renderSources() { $('#fuenteslist').innerHTML = C.fuentes.map((f) => `<li>${esc(f)}</li>`).join(''); }

  function renderAll() {
    if (playingBtn) { player.pause(); playingBtn = null; }
    $('#chclip').dataset.key = '';
    renderMonth(); renderPeople(); renderMatrix(); renderDefs(); renderQuiz(); renderPlanner(); renderEcon(); renderSources(); renderSitemap(); renderWords();
  }
  applyLang();
}
