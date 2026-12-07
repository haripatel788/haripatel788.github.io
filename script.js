(() => {
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const EMAIL = 'haririteshpatel@gmail.com';
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const phoneQuery = matchMedia('(max-width: 760px)');

  /* ---------- App icons ---------- */

  const lg = (id, stops, x2 = 0, y2 = 1) =>
    `<linearGradient id="${id}__" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;
  const bg = id => `<rect width="100" height="100" fill="url(#${id}__)"/>`;

  const calIcon = () => {
    const d = new Date();
    const mon = d.toLocaleDateString([], { month: 'short' }).toUpperCase();
    return `<defs>${lg('cb', [[0, '#ffffff'], [1, '#eeeef2']])}</defs>${bg('cb')}
      <rect width="100" height="27" fill="#ff3b30"/>
      <text x="50" y="20" text-anchor="middle" font-family="-apple-system,BlinkMacSystemFont,Helvetica,sans-serif" font-size="15" font-weight="700" fill="#fff" letter-spacing="1.5">${mon}</text>
      <text x="50" y="80" text-anchor="middle" font-family="-apple-system,BlinkMacSystemFont,Helvetica,sans-serif" font-size="50" font-weight="300" fill="#1f1a24">${d.getDate()}</text>`;
  };

  const ICONS = {
    about: () => `<defs>${lg('ab', [[0, '#fffdfa'], [1, '#e4d9f2']])}${lg('abr', [[0, '#c9b6ec'], [1, '#8f78c9']], 1, 1)}</defs>${bg('ab')}
      <circle cx="50" cy="50" r="36" fill="url(#abr__)" opacity="0.35"/>
      <circle cx="50" cy="50" r="31" fill="#fffdfa"/>
      <image href="logo.png" x="20" y="20" width="60" height="60"/>`,
    folder: () => `<defs>${lg('fb', [[0, '#6fbaff'], [1, '#3d8ff0']])}${lg('ff', [[0, '#a9d8ff'], [1, '#6cb6fb']])}</defs>
      <path d="M8 26a6 6 0 016-6h22l7 7h43a6 6 0 016 6v45a6 6 0 01-6 6H14a6 6 0 01-6-6z" fill="url(#fb__)"/>
      <path d="M8 38a6 6 0 016-6h72a6 6 0 016 6v40a6 6 0 01-6 6H14a6 6 0 01-6-6z" fill="url(#ff__)"/>
      <path d="M8 38a6 6 0 016-6h72a6 6 0 016 6v2H8z" fill="#fff" opacity="0.35"/>`,
    mp: () => `<defs>${lg('mb', [[0, '#2c2245'], [1, '#100c1a']])}${lg('ma', [[0, '#b49cf0', 0.6], [1, '#b49cf0', 0]])}${lg('ml', [[0, '#8f78ff'], [1, '#e2d6ff']], 1, 0)}</defs>${bg('mb')}
      <g stroke="#fff" stroke-opacity="0.07" stroke-width="1"><path d="M0 30h100M0 50h100M0 70h100"/></g>
      <path d="M12 72L28 60l13 5 16-21 13 6 18-22v56H12z" fill="url(#ma__)"/>
      <path d="M12 72L28 60l13 5 16-21 13 6 18-22" fill="none" stroke="url(#ml__)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="88" cy="28" r="9" fill="#e2d6ff" opacity="0.25"/><circle cx="88" cy="28" r="4.5" fill="#fff"/>`,
    sixth: () => `<defs>${lg('sb', [[0, '#f3f6ee'], [1, '#e2e9da']])}${lg('sp', [[0, '#25c79a'], [1, '#0e8a68']])}</defs>${bg('sb')}
      <path d="M0 0h34Q22 18 0 26z" fill="#a9d4f2"/>
      <rect x="62" y="60" width="32" height="28" rx="5" fill="#bfe2a6"/>
      <path d="M-5 66L105 36" stroke="#fff" stroke-width="10"/><path d="M-5 66L105 36" stroke="#f7d27c" stroke-width="3"/>
      <path d="M36 -5L58 105" stroke="#fff" stroke-width="8"/>
      <path d="M-5 92L105 80" stroke="#fff" stroke-width="5"/>
      <ellipse cx="50" cy="74" rx="11" ry="3.5" fill="#000" opacity="0.18"/>
      <path d="M50 16c-11.6 0-20 8.6-20 19.6C30 50 50 72 50 72s20-22 20-36.4C70 24.6 61.6 16 50 16z" fill="url(#sp__)"/>
      <circle cx="50" cy="35.5" r="7.5" fill="#fff"/>`,
    prep: () => `<defs>${lg('pb', [[0, '#ffb35e'], [1, '#ee4f3a']])}</defs>${bg('pb')}
      <g transform="rotate(-7 50 50)">
        <rect x="24" y="14" width="52" height="72" rx="6" fill="#000" opacity="0.15" transform="translate(2 3)"/>
        <rect x="24" y="14" width="52" height="72" rx="6" fill="#fffdfa"/>
        <rect x="32" y="22" width="24" height="4" rx="2" fill="#f0a073"/>
        ${[0, 1, 2, 3].map(r => [0, 1, 2, 3].map(c => {
          const filled = [1, 3, 0, 2][r] === c;
          return `<circle cx="${36 + c * 9.5}" cy="${38 + r * 12}" r="3.6" ${filled ? 'fill="#2b2633"' : 'fill="none" stroke="#c9c2cf" stroke-width="1.5"'}/>`;
        }).join('')).join('')}
      </g>`,
    novus: () => `<rect width="100" height="100" fill="#141c30"/>
      <image href="novus-logo.png" x="-4" y="-4" width="108" height="108" preserveAspectRatio="xMidYMid slice"/>`,
    cal: calIcon,
    code: () => `<defs>${lg('cdb', [[0, '#2f80ed'], [1, '#1546a8']])}</defs>${bg('cdb')}
      <path d="M100 0v100H62z" fill="#fff" opacity="0.06"/>
      <path d="M36 32L18 50l18 18M64 32l18 18-18 18" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M56 24L44 76" stroke="#9fd0ff" stroke-width="7" stroke-linecap="round"/>`,
    act: () => `<defs>${lg('acb', [[0, '#2c2c30'], [1, '#0c0c0e']])}${lg('acg', [[0, '#3ddc84', 0.45], [1, '#3ddc84', 0]])}</defs>${bg('acb')}
      <rect x="12" y="16" width="76" height="68" rx="6" fill="#050806" stroke="#1f2a22"/>
      <g stroke="#3ddc84" stroke-opacity="0.12"><path d="M12 33h76M12 50h76M12 67h76M31 16v68M50 16v68M69 16v68"/></g>
      <path d="M12 62l10-4 8 6 10-20 10 14 8-26 10 22 8-8 12 4v34H12z" fill="url(#acg__)"/>
      <path d="M12 62l10-4 8 6 10-20 10 14 8-26 10 22 8-8 12 4" fill="none" stroke="#3ddc84" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`,
    term: () => `<defs>${lg('tb', [[0, '#e9e9ee'], [1, '#a9a9b2']])}${lg('ts', [[0, '#26262b'], [1, '#0b0b0d']])}</defs>${bg('tb')}
      <rect x="9" y="12" width="82" height="76" rx="8" fill="url(#ts__)"/>
      <rect x="9" y="12" width="82" height="12" rx="8" fill="#3a3a40"/><rect x="9" y="18" width="82" height="6" fill="#3a3a40"/>
      <path d="M22 40l13 10-13 10" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M41 62h22" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
    preview: () => `<defs>${lg('pvb', [[0, '#eaf3ff'], [1, '#b6d3f6']])}${lg('pvs', [[0, '#7cc4ff'], [1, '#d7ecff']])}</defs>${bg('pvb')}
      <g transform="rotate(8 50 50)"><rect x="22" y="18" width="54" height="44" rx="3" fill="#fff"/><rect x="26" y="22" width="46" height="36" fill="#f7c873"/></g>
      <g transform="rotate(-6 50 50)"><rect x="16" y="28" width="56" height="46" rx="3" fill="#000" opacity="0.15" transform="translate(1.5 2.5)"/><rect x="16" y="28" width="56" height="46" rx="3" fill="#fff"/>
        <rect x="20" y="32" width="48" height="38" fill="url(#pvs__)"/><path d="M20 70l14-17 9 10 8-7 17 14z" fill="#3ea85a"/><circle cx="58" cy="42" r="4.5" fill="#fff6c9"/></g>
      <circle cx="66" cy="64" r="13" fill="#fff" fill-opacity="0.35" stroke="#2c2c34" stroke-width="5"/>
      <path d="M75.5 73.5L86 84" stroke="#2c2c34" stroke-width="7" stroke-linecap="round"/>`,
    msg: () => `<defs>${lg('msb', [[0, '#68f283'], [1, '#14bf3c']])}</defs>${bg('msb')}
      <path d="M50 20c-19.3 0-35 12.6-35 28.2 0 9 5.3 17 13.4 22.2-.7 4.6-3 8.8-6.4 12 6.3-.3 12-2.6 16.4-6.3 3.7 1 7.6 1.5 11.6 1.5 19.3 0 35-12.6 35-28.2S69.3 20 50 20z" fill="#fff"/>`,
    trash: () => `<defs>${lg('trb', [[0, '#ffffff', 0.92], [1, '#cfd3db', 0.92]], 1, 0)}</defs>
      <path d="M22 26h56l-6 62a5 5 0 01-5 4.5H33a5 5 0 01-5-4.5z" fill="url(#trb__)" stroke="#9aa0ab" stroke-width="1.5"/>
      <g stroke="#a7adb8" stroke-width="2" stroke-linecap="round"><path d="M36 34l2.5 52M50 34v52M64 34l-2.5 52M43 34l1.2 52M57 34l-1.2 52"/></g>
      <rect x="17" y="18" width="66" height="9" rx="4.5" fill="#e3e6eb" stroke="#9aa0ab" stroke-width="1.5"/>`,
    web: () => `<defs>${lg('wb', [[0, '#ffffff'], [1, '#e3e6ec']])}${lg('wc', [[0, '#5ac8fa'], [1, '#1a73e8']])}</defs>${bg('wb')}
      <circle cx="50" cy="50" r="36" fill="url(#wc__)"/>
      <g stroke="#fff" stroke-opacity="0.7" stroke-width="1.2">${Array.from({ length: 24 }, (_, k) => { const a = k * Math.PI / 12; return `<path d="M${50 + 30 * Math.cos(a)} ${50 + 30 * Math.sin(a)}L${50 + 34 * Math.cos(a)} ${50 + 34 * Math.sin(a)}"/>`; }).join('')}</g>
      <path d="M50 50L68 32 56 56z" fill="#ff3b30"/><path d="M50 50L32 68 44 44z" fill="#fff"/>`,
    plain: () => `<defs>${lg('plb', [[0, '#ffffff'], [1, '#e6e1ec']])}</defs>${bg('plb')}
      <text x="50" y="64" text-anchor="middle" font-family="Georgia,serif" font-size="40" fill="#1f1a24">Aa</text>`,
    li: () => `<defs>${lg('lib', [[0, '#1b7fd6'], [1, '#0a59ab']])}</defs>${bg('lib')}
      <rect x="24" y="40" width="11" height="36" rx="2" fill="#fff"/><circle cx="29.5" cy="28" r="6.5" fill="#fff"/>
      <path d="M43 40h10.5v5c2-3.5 6-5.8 11-5.8 8.5 0 12 5 12 14V76H65.5V55c0-4.3-1.6-6.8-5.3-6.8-4 0-6.2 2.8-6.2 6.8v21H43z" fill="#fff"/>`,
    gh: () => `<defs>${lg('ghb', [[0, '#3a3540'], [1, '#141217']])}</defs>${bg('ghb')}
      <path transform="translate(18 18) scale(2.67)" fill="#fff" d="M12 2a10 10 0 00-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.2-3.4-1.2-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 015 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0012 2z"/>`,
  };
  const BARE = new Set(['folder', 'trash']);
  let iconSeq = 0;
  function renderIcon(el) {
    const name = el.dataset.icon;
    if (!ICONS[name]) return;
    const id = 'i' + iconSeq++;
    el.classList.toggle('bare', BARE.has(name));
    el.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true">${ICONS[name]().replace(/__/g, id)}</svg>`;
  }
  const iconHTML = name => { const s = document.createElement('span'); s.className = 'ic'; s.dataset.icon = name; renderIcon(s); return s.outerHTML; };
  document.querySelectorAll('[data-icon]').forEach(renderIcon);

  /* ---------- Desktop folders ---------- */

  const FOLDERS = {
    'folder-side': {
      name: 'Side Projects',
      items: [
        { label: 'Session', icon: 'web', href: 'https://sessionapp.vercel.app/', note: 'Next.js · Prisma' },
        { label: 'CallReminderBot', icon: 'web', href: 'https://github.com/haripatel788/weekly-call-reminder', note: 'Python · GitHub Actions' },
        { label: 'Smaranam', icon: 'web', href: 'https://smaranam.vercel.app/', note: 'Firebase · JavaScript' },
        { label: 'Java RPG', icon: 'web', href: 'https://codehs.com/sandbox/id/rpg-Cq6Ldt/run', note: 'Java · OOP' },
      ],
    },
    'folder-hack': {
      name: 'Hackathons',
      items: [
        { label: 'Sixth & Market', icon: 'sixth', open: 'sixth', note: '9th of 52 · Philly Codefest 2026' },
        { label: 'codefest2026', icon: 'gh', href: 'https://github.com/haripatel788/codefest2026', note: 'Repo' },
      ],
    },
    'folder-drexel': {
      name: 'Drexel',
      items: [
        { label: 'Research', icon: 'cal', open: 'experience', note: 'Vision-language models, Dr. Ebrahimkhanlou' },
        { label: 'Novus beta @ LeBow', icon: 'novus', open: 'novus', note: 'Founder' },
        { label: 'Resume.pdf', icon: 'preview', open: 'resume', note: 'CS · AI & ML minor · 3.88 GPA' },
      ],
    },
    'folder-links': {
      name: 'Links',
      items: [
        { label: 'LinkedIn', icon: 'li', href: 'https://www.linkedin.com/in/haripatel788/' },
        { label: 'GitHub', icon: 'gh', href: 'https://github.com/haripatel788' },
        { label: 'Email me', icon: 'msg', open: 'contact' },
        { label: 'Novus survey', icon: 'novus', href: 'https://forms.cloud.microsoft/r/g56rkn1s84' },
      ],
    },
  };

  const lights = '<span class="lights"><button class="l-close" aria-label="Close"></button><button class="l-min" aria-label="Minimize"></button><button class="l-max" aria-label="Zoom"></button></span>';
  Object.entries(FOLDERS).forEach(([app, f]) => {
    const sec = document.createElement('section');
    sec.className = 'win win-folder';
    sec.id = 'win-' + app;
    sec.dataset.app = app;
    sec.dataset.name = 'Finder';
    sec.setAttribute('aria-label', f.name);
    sec.innerHTML = `<div class="win-bar">${lights}<h2 class="win-title">${f.name}</h2></div>
      <div class="win-body finder">
        <aside class="finder-side" aria-hidden="true"><span class="fs-head">Favorites</span>${Object.values(FOLDERS).map(o => `<span class="${o === f ? 'on' : ''}">${o.name}</span>`).join('')}</aside>
        <div class="finder-main"><ul class="folder-grid">${f.items.map(it => {
          const inner = `<span class="ic" data-icon="${it.icon}" aria-hidden="true"></span><span class="fg-label">${it.label}</span>${it.note ? `<small>${it.note}</small>` : ''}`;
          return `<li>${it.href
            ? `<a class="fg-item" href="${it.href}" target="_blank" rel="noopener noreferrer">${inner}</a>`
            : `<button type="button" class="fg-item" data-open="${it.open}">${inner}</button>`}</li>`;
        }).join('')}</ul><p class="folder-count">${f.items.length} items</p></div>
      </div>`;
    document.querySelector('#main').appendChild(sec);
    sec.querySelectorAll('[data-icon]').forEach(renderIcon);
  });

  const NOW = [
    { title: 'Novus', sub: 'Finance recruiting prep, beta at Drexel LeBow', app: 'novus' },
    { title: 'Hugging Face', sub: 'Open source: agent memory, token tracking, timeouts', app: 'experience' },
    { title: 'Drexel research', sub: 'Vision-language models for structural damage', app: 'experience' },
  ];

  const label = w => (w.querySelector('.t-plain') || w.querySelector('.win-title')).textContent;
  const wins = Object.fromEntries($$('.win').map(w => [w.dataset.app, w]));
  const view = () => root.dataset.view;
  const isOS = () => view() === 'desktop' || view() === 'phone';

  /* ---------- View switching ---------- */

  function setView(mode) {
    if (mode === 'plain') {
      localStorage.setItem('view', 'plain');
      root.dataset.view = 'plain';
      $$('.win').forEach(w => w.classList.remove('open', 'focused', 'zoomed'));
      $('#login').hidden = true;
      scrollTo(0, 0);
    } else {
      localStorage.removeItem('view');
      root.dataset.view = phoneQuery.matches ? 'phone' : 'desktop';
      if (location.search.includes('plain')) history.replaceState(null, '', location.pathname + location.hash);
      boot(true);
    }
  }

  phoneQuery.addEventListener('change', () => {
    if (view() === 'plain') return;
    $$('.win').forEach(w => w.classList.remove('open', 'focused'));
    root.dataset.view = phoneQuery.matches ? 'phone' : 'desktop';
    if (view() === 'desktop') openDefaults();
  });

  /* ---------- Theme ---------- */

  function applyTheme(pref) {
    localStorage.setItem('theme', pref);
    const dark = pref === 'dark' || (pref === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
    root.dataset.theme = dark ? 'dark' : 'light';
  }

  /* ---------- Sound ---------- */

  let soundOn = localStorage.getItem('sound') === 'on';
  const syncSoundLabel = () => $$('[data-sound-label]').forEach(el => { el.textContent = soundOn ? 'Turn sound off' : 'Turn sound on'; });
  syncSoundLabel();

  function chime() {
    if (!soundOn) return;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const t = ctx.currentTime;
      [261.6, 329.6, 392, 523.3].forEach((f, i) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = 'sine';
        o.frequency.value = f;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.12 / (i + 1), t + 0.04);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 2.2);
        o.connect(g).connect(ctx.destination);
        o.start(t);
        o.stop(t + 2.3);
      });
    } catch (_) {}
  }

  /* ---------- Clocks ---------- */

  function tick() {
    const d = new Date();
    const time = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    const day = d.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
    $('#mbClock').textContent = `${day}  ${time}`;
    $('#notchClock').textContent = time;
    $('#wDow').textContent = d.toLocaleDateString([], { weekday: 'long' });
    $('#wDay').textContent = d.getDate();
    $('#notchDate').textContent = d.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });
    $('#phoneClock').textContent = time.replace(/\s?[AP]M/i, '');
    if (tick.day !== d.getDate()) { tick.day = d.getDate(); $$('[data-icon="cal"]').forEach(renderIcon); }
  }
  tick();
  setInterval(tick, 10000);

  const hour = new Date().getHours();
  if (hour >= 22 || hour < 5) root.classList.add('night');

  /* ---------- Window manager ---------- */

  let z = 10;
  let cascade = 0;
  const announce = msg => { $('#announce').textContent = msg; };

  function place(win) {
    if (win.dataset.placed) return;
    win.dataset.placed = '1';
    const vw = innerWidth, vh = innerHeight;
    const w = Math.min(win.offsetWidth, vw - 24);
    const h = Math.min(win.offsetHeight, vh - 128);
    const presets = {
      about: [0.4, 0.4],
      marketpulse: [0.62, 0.6],
    };
    let [fx, fy] = presets[win.dataset.app] || [0.5, 0.45];
    let x = vw * fx - w / 2;
    let y = (vh - 100) * fy - h / 2 + 28;
    if (!presets[win.dataset.app]) { x += (cascade % 5) * 28 - 56; y += (cascade % 5) * 22 - 44; cascade++; }
    win.style.left = Math.max(12, Math.min(x, vw - w - 12)) + 'px';
    win.style.top = Math.max(40, Math.min(y, vh - h - 90)) + 'px';
  }

  function focusWin(win) {
    $$('.win.focused').forEach(w => w.classList.remove('focused'));
    win.classList.add('focused');
    win.style.zIndex = ++z;
    $('#activeApp').textContent = win.dataset.name || 'Finder';
  }

  function syncDock() {
    $$('.dock-app').forEach(b => b.classList.toggle('running', !!wins[b.dataset.open]?.classList.contains('open')));
  }

  function openApp(app, { quiet = false } = {}) {
    const win = wins[app];
    if (!win) return;
    if (view() === 'plain') {
      win.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      return;
    }
    const wasOpen = win.classList.contains('open');
    win.classList.remove('closing', 'minimizing');
    win.classList.add('open');
    if (view() === 'desktop') {
      place(win);
      focusWin(win);
      if (win.dataset.minimized) {
        delete win.dataset.minimized;
        if (!reduceMotion) { win.style.animation = 'none'; flyToDock(win, true); requestAnimationFrame(() => { win.style.animation = ''; }); }
      }
      if (!wasOpen && !quiet) {
        const dockBtn = $(`.dock-app[data-open="${app}"]`);
        if (dockBtn && !reduceMotion) { dockBtn.classList.remove('bounce'); void dockBtn.offsetWidth; dockBtn.classList.add('bounce'); }
      }
    } else if (!wasOpen) {
      history.pushState({ app }, '', '#' + app);
    }
    if (app === 'resume') { const f = $('.preview-frame'); if (!f.src) f.src = f.dataset.src; }
    if (app === 'terminal' && view() === 'desktop' && !quiet) setTimeout(() => $('#termIn').focus(), 50);
    if (!quiet) {
      dismissSticky();
      win.setAttribute('tabindex', '-1');
      if (app !== 'terminal') setTimeout(() => win.focus({ preventScroll: true }), 30);
      announce(`${label(win)} opened`);
    }
    syncDock();
  }

  function closeApp(win, how = 'closing') {
    if (!win || !win.classList.contains('open')) return;
    const done = () => {
      win.classList.remove('open', 'focused', 'closing', 'minimizing', 'zoomed');
      syncDock();
      const next = $$('.win.open').sort((a, b) => (+b.style.zIndex || 0) - (+a.style.zIndex || 0))[0];
      if (next && view() === 'desktop') focusWin(next); else $('#activeApp').textContent = 'Finder';
    };
    if (view() === 'phone') {
      win.classList.remove('open');
      if (location.hash === '#' + win.dataset.app) history.back();
      syncDock();
      return;
    }
    if (reduceMotion) return done();
    if (how === 'minimizing') {
      const anim = flyToDock(win, false);
      if (anim) { anim.onfinish = done; return; }
    }
    win.classList.add(how);
    setTimeout(done, how === 'minimizing' ? 380 : 190);
  }

  function flyToDock(win, opening) {
    const icon = $(`.dock-app[data-open="${win.dataset.app}"]`);
    if (!icon || view() !== 'desktop') return null;
    const w = win.getBoundingClientRect();
    const i = icon.getBoundingClientRect();
    const dx = i.left + i.width / 2 - (w.left + w.width / 2);
    const dy = i.top + i.height / 2 - (w.top + w.height / 2);
    const tiny = `translate(${dx}px, ${dy}px) scale(${Math.max(0.04, i.width / w.width)}, ${Math.max(0.04, i.height / w.height)})`;
    const frames = [
      { transform: 'none', opacity: 1, clipPath: 'inset(0 round 12px)' },
      { transform: `translate(${dx * 0.35}px, ${dy * 0.6}px) scale(0.6, 0.45)`, opacity: 0.9, clipPath: 'inset(0 18% round 18px)', offset: 0.5 },
      { transform: tiny, opacity: 0, clipPath: 'inset(0 30% round 30px)' },
    ];
    return win.animate(opening ? frames.reverse() : frames, { duration: 420, easing: 'cubic-bezier(0.5, 0, 0.3, 1)' });
  }

  function openDefaults() {
    ['marketpulse', 'about'].forEach(a => openApp(a, { quiet: true }));
    focusWin(wins.about);
  }

  addEventListener('popstate', () => {
    if (view() !== 'phone') return;
    $$('.win.open').forEach(w => { if (location.hash !== '#' + w.dataset.app) w.classList.remove('open'); });
  });

  // Window chrome: traffic lights, focus, drag, phone back
  $$('.win').forEach(win => {
    const bar = $('.win-bar', win);
    $('.l-close', win).addEventListener('click', e => { e.stopPropagation(); closeApp(win); });
    $('.l-min', win).addEventListener('click', e => { e.stopPropagation(); win.dataset.minimized = '1'; closeApp(win, 'minimizing'); });

    ['r', 'b', 'br'].forEach(dir => {
      const h = document.createElement('span');
      h.className = `resize resize-${dir}`;
      h.setAttribute('aria-hidden', 'true');
      win.appendChild(h);
      h.addEventListener('pointerdown', e => {
        if (view() !== 'desktop' || win.classList.contains('zoomed')) return;
        e.preventDefault();
        e.stopPropagation();
        focusWin(win);
        const sx = e.clientX, sy = e.clientY;
        const sw = win.offsetWidth, sh = win.offsetHeight;
        win.classList.add('resizing');
        win.style.maxHeight = 'none';
        h.setPointerCapture(e.pointerId);
        const move = ev => {
          if (dir !== 'b') win.style.width = Math.max(340, Math.min(innerWidth - win.offsetLeft - 8, sw + ev.clientX - sx)) + 'px';
          if (dir !== 'r') win.style.height = Math.max(220, Math.min(innerHeight - win.offsetTop - 8, sh + ev.clientY - sy)) + 'px';
        };
        const up = () => { win.classList.remove('resizing'); h.removeEventListener('pointermove', move); h.removeEventListener('pointerup', up); };
        h.addEventListener('pointermove', move);
        h.addEventListener('pointerup', up);
      });
    });
    $('.l-max', win).addEventListener('click', e => { e.stopPropagation(); win.classList.toggle('zoomed'); });
    win.addEventListener('pointerdown', () => { if (view() === 'desktop') focusWin(win); });
    bar.addEventListener('dblclick', e => { if (view() === 'desktop' && !e.target.closest('button, a')) win.classList.toggle('zoomed'); });
    bar.addEventListener('click', e => {
      if (view() === 'phone' && e.clientX < 110 && !e.target.closest('a')) closeApp(win);
    });

    bar.addEventListener('pointerdown', e => {
      if (view() !== 'desktop' || e.button !== 0 || e.target.closest('button, a') || win.classList.contains('zoomed')) return;
      const sx = e.clientX, sy = e.clientY;
      const ox = win.offsetLeft, oy = win.offsetTop;
      bar.setPointerCapture(e.pointerId);
      const move = ev => {
        const x = Math.max(-win.offsetWidth + 80, Math.min(innerWidth - 80, ox + ev.clientX - sx));
        const y = Math.max(28, Math.min(innerHeight - 60, oy + ev.clientY - sy));
        win.style.left = x + 'px';
        win.style.top = y + 'px';
      };
      const up = () => { bar.removeEventListener('pointermove', move); bar.removeEventListener('pointerup', up); };
      bar.addEventListener('pointermove', move);
      bar.addEventListener('pointerup', up);
    });
  });

  $$('.tabs').forEach(tabs => {
    const win = tabs.closest('.win');
    const show = name => {
      $$('[role="tab"]', tabs).forEach(t => t.setAttribute('aria-selected', String(t.dataset.tab === name)));
      $$('[data-panel]', win).forEach(p => { p.hidden = p.dataset.panel !== name; });
    };
    tabs.addEventListener('click', e => { const t = e.target.closest('[data-tab]'); if (t) show(t.dataset.tab); });
    show('overview');
  });

  /* ---------- Boot / login ---------- */

  const sticky = $('#sticky');
  function showSticky() {
    if (localStorage.getItem('hinted') || view() !== 'desktop') return;
    sticky.hidden = false;
  }
  function dismissSticky() {
    if (sticky.hidden || sticky.classList.contains('gone')) return;
    localStorage.setItem('hinted', '1');
    sticky.classList.add('gone');
    setTimeout(() => { sticky.hidden = true; }, 300);
  }
  $('.sticky-x').addEventListener('click', dismissSticky);

  function boot(fromSwitch) {
    if (view() === 'phone') { deepLink(); return; }
    if (view() !== 'desktop') return;
    $('#login').hidden = true;
    openDefaults();
    deepLink();
    showSticky();
    scheduleBanners();
  }

  function login() {
    chime();
    const l = $('#login');
    l.classList.add('out');
    setTimeout(() => { l.hidden = true; l.classList.remove('out'); }, reduceMotion ? 0 : 600);
    openDefaults();
    deepLink();
    showSticky();
    scheduleBanners();
  }

  $('#loginForm').addEventListener('submit', e => { e.preventDefault(); login(); });
  $('#login').addEventListener('click', e => { if (!e.target.closest('button, input, a')) login(); });

  function deepLink() {
    const app = location.hash.slice(1);
    if (wins[app]) openApp(app);
  }

  /* ---------- Notch ---------- */

  const notch = $('#notch');
  let nowIdx = 0;
  let nowTimer;
  function showNow(i) {
    const item = NOW[i];
    $('#notchTitle').textContent = item.title;
    $('#notchSub').textContent = item.sub;
    const bar = $('#notchBar');
    bar.style.transition = 'none';
    bar.style.width = '0';
    void bar.offsetWidth;
    bar.style.transition = 'width 6s linear';
    bar.style.width = '100%';
  }
  function startNow() {
    clearInterval(nowTimer);
    showNow(nowIdx);
    nowTimer = setInterval(() => { nowIdx = (nowIdx + 1) % NOW.length; showNow(nowIdx); }, 6000);
  }
  notch.addEventListener('mouseenter', startNow);
  notch.addEventListener('focusin', startNow);
  notch.addEventListener('mouseleave', () => clearInterval(nowTimer));
  $('.notch-now', notch).addEventListener('click', () => openApp(NOW[nowIdx].app));
  $('.notch-now', notch).style.cursor = 'pointer';

  const ago = date => {
    const s = (Date.now() - new Date(date)) / 1000;
    if (s < 3600) return `${Math.max(1, Math.round(s / 60))}m ago`;
    if (s < 86400) return `${Math.round(s / 3600)}h ago`;
    return `${Math.round(s / 86400)}d ago`;
  };

  let ghData;
  async function loadGitHub() {
    const KEY = 'gh-cache';
    let data;
    try {
      const cached = JSON.parse(sessionStorage.getItem(KEY) || 'null');
      if (cached && Date.now() - cached.t < 15 * 60 * 1000) data = cached;
      else {
        const [events, user] = await Promise.all([
          fetch('https://api.github.com/users/haripatel788/events/public?per_page=30').then(r => (r.ok ? r.json() : [])),
          fetch('https://api.github.com/users/haripatel788').then(r => (r.ok ? r.json() : {})),
        ]);
        const push = events.find(e => e.type === 'PushEvent') || events[0];
        data = { t: Date.now(), repos: user.public_repos, at: push?.created_at, repo: push?.repo?.name?.split('/')[1], type: push?.type };
        sessionStorage.setItem(KEY, JSON.stringify(data));
      }
    } catch (_) { return; }
    if (!data || !data.at) return;
    ghData = data;
    const verb = data.type === 'PushEvent' ? 'Last commit' : 'Last activity';
    $('#notchGhText').innerHTML = `<b>${verb} ${ago(data.at)}</b> in ${data.repo}${data.repos ? ` · ${data.repos} public repos` : ''}`;
    $('#notchGh').href = `https://github.com/haripatel788/${data.repo}`;
    $('#notchGh').hidden = false;
    notch.classList.add('has-gh');
    if (data.repos) $('#wGhRepos').textContent = data.repos;
    $('#wGhLast').textContent = `${verb} ${ago(data.at)} in ${data.repo}`;
  }
  loadGitHub();

  const ncList = $('#ncList');
  const bannerStack = $('#bannerStack');
  const deferredBanners = [];
  const BANNER_SESSION_KEY = 'hari-banners';

  function logNotification({ title, body, icon, app }) {
    $('.nc-empty', ncList)?.remove();
    const item = document.createElement('li');
    const btn = document.createElement(app ? 'button' : 'div');
    btn.className = 'nc-item';
    if (app) { btn.type = 'button'; btn.dataset.open = app; }
    btn.innerHTML = `${icon || iconHTML('about')}<div><b></b><span></span></div><time>now</time>`;
    $('b', btn).textContent = title;
    $('span', btn).textContent = body;
    const t = $('time', btn);
    const at = Date.now();
    t.dataset.at = at;
    item.appendChild(btn);
    ncList.prepend(item);
  }
  setInterval(() => $$('.nc-item time, .banner time').forEach(t => { const m = Math.round((Date.now() - t.dataset.at) / 60000); t.textContent = m < 1 ? 'now' : `${m}m ago`; }), 30000);
  $('#ncClear').addEventListener('click', () => { ncList.innerHTML = '<li class="nc-empty">No new notifications</li>'; });

  async function copyEmail() {
    try { await navigator.clipboard.writeText(EMAIL); quickBanner({ title: 'Copied to clipboard', body: EMAIL }); announce('Email copied'); }
    catch (_) { location.href = `mailto:${EMAIL}`; }
  }

  /* ---------- Notification Center ---------- */

  const nc = $('#nc');
  const clockBtn = $('#mbClock');
  const ncOpen = () => nc.classList.contains('open');

  function flushDeferredBanners() {
    if (!deferredBanners.length) return;
    const pending = deferredBanners.splice(0);
    pending.forEach(entry => showBanner(entry.payload, { ...entry.opts, skipDefer: true }));
  }

  let closeMenus = () => {};
  function setNC(open) {
    if (open) {
      closeMenus();
      nc.hidden = false;
      requestAnimationFrame(() => nc.classList.add('open'));
    } else {
      nc.classList.remove('open');
      setTimeout(() => {
        if (!nc.classList.contains('open')) nc.hidden = true;
        flushDeferredBanners();
      }, reduceMotion ? 0 : 450);
    }
    clockBtn.setAttribute('aria-expanded', String(open));
  }
  clockBtn.addEventListener('click', e => { e.stopPropagation(); setNC(!ncOpen()); });
  document.addEventListener('pointerdown', e => {
    if (ncOpen() && !e.target.closest('#nc, #mbClock')) setNC(false);
  });
  nc.addEventListener('click', e => { if (e.target.closest('[data-open], a')) setNC(false); });

  function removeBanner(el) {
    if (!el?.isConnected) return;
    el.classList.remove('show');
    el.classList.add('out');
    const done = () => { el.remove(); };
    if (reduceMotion) done();
    else el.addEventListener('transitionend', done, { once: true });
    setTimeout(done, 500);
  }

  function showBanner(payload, { skipDefer = false, log = true, dismissMs = 6000 } = {}) {
    const { title, body, icon, app } = payload;
    if (view() !== 'desktop') {
      if (log) logNotification({ title, body, icon, app });
      return;
    }
    if (!skipDefer && ncOpen()) {
      deferredBanners.push({ payload, opts: { log, dismissMs } });
      return;
    }
    if (log) logNotification({ title, body, icon, app });

    const el = document.createElement('div');
    el.className = 'banner' + (app ? ' banner-action' : '');
    const at = Date.now();
    el.innerHTML = `${icon || iconHTML('about')}<div><b></b><p class="banner-body"></p></div><time>now</time>`;
    $('b', el).textContent = title;
    $('.banner-body', el).textContent = body;
    $('time', el).dataset.at = at;
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'banner-x';
    closeBtn.setAttribute('aria-label', 'Dismiss notification');
    closeBtn.textContent = '×';
    el.appendChild(closeBtn);
    bannerStack.prepend(el);
    requestAnimationFrame(() => el.classList.add('show'));

    let dismissTimer;
    const armDismiss = () => {
      clearTimeout(dismissTimer);
      dismissTimer = setTimeout(() => removeBanner(el), dismissMs);
    };
    const pauseDismiss = () => clearTimeout(dismissTimer);
    el.addEventListener('mouseenter', pauseDismiss);
    el.addEventListener('mouseleave', armDismiss);
    armDismiss();

    closeBtn.addEventListener('click', e => {
      e.stopPropagation();
      removeBanner(el);
    });
    const activate = () => {
      if (app) openApp(app);
      removeBanner(el);
    };
    if (app) el.addEventListener('click', e => { if (!e.target.closest('.banner-x')) activate(); });
    else el.addEventListener('click', e => { if (!e.target.closest('.banner-x')) removeBanner(el); });
  }

  function quickBanner({ title, body, icon = iconHTML('about'), app } = {}) {
    if (view() !== 'desktop') { announce(`${title}. ${body}`); return; }
    showBanner({ title, body, icon, app }, { log: false, dismissMs: 2500 });
  }

  function scheduleBanners() {
    if (view() !== 'desktop') return;
    if (sessionStorage.getItem(BANNER_SESSION_KEY)) return;
    sessionStorage.setItem(BANNER_SESSION_KEY, '1');

    const queue = [
      { at: 8000, title: 'MarketPulse', body: '112,700 forecasts backtested · see the results', icon: iconHTML('mp'), app: 'marketpulse' },
      { at: 25000, title: 'Novus', body: 'Founder · beta at Drexel LeBow', icon: iconHTML('novus'), app: 'novus' },
      {
        at: 45000,
        run: () => {
          const data = ghData || JSON.parse(sessionStorage.getItem('gh-cache') || 'null');
          if (!data?.at || !data?.repo) return;
          const verb = data.type === 'PushEvent' ? 'Last commit' : 'Last activity';
          showBanner({ title: 'GitHub', body: `${verb} ${ago(data.at)} in ${data.repo}`, icon: iconHTML('gh'), app: 'projects' });
        },
      },
      { at: 70000, title: 'Messages', body: 'Hiring for a Spring/Summer co-op? Say hi.', icon: iconHTML('msg'), app: 'contact' },
    ];

    queue.forEach(item => {
      setTimeout(() => {
        if (view() !== 'desktop') return;
        if (item.run) item.run();
        else showBanner(item);
      }, item.at);
    });
  }

  /* ---------- Menus ---------- */

  const menus = $$('.mb-menu');
  closeMenus = () => menus.forEach(m => { m.classList.remove('open'); $('.mb-item', m).setAttribute('aria-expanded', 'false'); });
  menus.forEach(m => {
    const btn = $('.mb-item', m);
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const was = m.classList.contains('open');
      closeMenus();
      if (!was) { m.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
    });
    btn.addEventListener('mouseenter', () => {
      if (menus.some(o => o.classList.contains('open')) && !m.classList.contains('open')) btn.click();
    });
  });
  document.addEventListener('click', e => { if (!e.target.closest('.mb-menu')) closeMenus(); });

  /* ---------- Global click actions ---------- */

  const actions = {
    plain: () => setView('plain'),
    os: () => setView('os'),
    spotlight: () => openSpotlight(),
    sound: () => { soundOn = !soundOn; localStorage.setItem('sound', soundOn ? 'on' : 'off'); syncSoundLabel(); if (soundOn) chime(); },
    restart: () => {
      $$('.win').forEach(w => w.classList.remove('open', 'focused', 'zoomed'));
      syncDock();
      $('#login').hidden = false;
      setTimeout(() => $('.login-go').focus(), 100);
    },
    tidy: () => $$('.win.open').forEach(w => closeApp(w)),
    cleanup: () => { Object.keys(saved).forEach(k => delete saved[k]); localStorage.removeItem('icon-pos'); layoutIcons(); },
    theme: el => applyTheme(el.dataset.value),
    'theme-toggle': () => applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'),
    'copy-email': () => copyEmail(),
    'empty-trash': el => {
      const body = el.closest('.trash');
      body.classList.add('emptied');
      el.textContent = 'Emptying…';
      setTimeout(() => {
        body.classList.remove('emptied');
        el.textContent = 'Empty Trash';
        quickBanner({ title: 'Trash', body: "Couldn't empty. I learn from every one of these.", icon: iconHTML('trash') });
      }, 1200);
    },
  };

  document.addEventListener('click', e => {
    const opener = e.target.closest('[data-open]');
    const action = e.target.closest('[data-action]');
    if (opener && !opener.classList.contains('desk-icon')) { closeMenus(); openApp(opener.dataset.open); }
    if (action && actions[action.dataset.action]) { closeMenus(); actions[action.dataset.action](action); }
  });

  // Desktop icons: drag to move, click selects, double-click (or Enter) opens
  const deskList = $('#deskIcons');
  const GRID_X = 100, GRID_Y = 100;
  const saved = JSON.parse(localStorage.getItem('icon-pos') || '{}');

  function layoutIcons() {
    const items = $$('li', deskList);
    const rows = Math.max(1, Math.floor((innerHeight - 160) / GRID_Y));
    let slot = 0;
    items.forEach(li => {
      const id = li.dataset.id;
      let pos = saved[id];
      if (!pos) {
        if (id === 'trash') pos = { x: innerWidth - GRID_X - 6, y: innerHeight - 100 - GRID_Y };
        else { pos = { x: innerWidth - GRID_X * (1 + Math.floor(slot / rows)) - 6, y: 38 + (slot % rows) * GRID_Y }; slot++; }
      }
      li.style.left = Math.max(0, Math.min(pos.x, innerWidth - GRID_X)) + 'px';
      li.style.top = Math.max(32, Math.min(pos.y, innerHeight - 100 - GRID_Y / 2)) + 'px';
    });
  }
  layoutIcons();
  addEventListener('resize', () => { if (view() === 'desktop') layoutIcons(); });

  $$('.desk-icon').forEach(icon => {
    const li = icon.parentElement;
    let dragged = false;
    icon.addEventListener('pointerdown', e => {
      if (e.button !== 0 || view() !== 'desktop') return;
      const sx = e.clientX, sy = e.clientY;
      const ox = li.offsetLeft, oy = li.offsetTop;
      dragged = false;
      const move = ev => {
        const dx = ev.clientX - sx, dy = ev.clientY - sy;
        if (!dragged && Math.hypot(dx, dy) < 4) return;
        if (!dragged) {
          dragged = true;
          try { icon.setPointerCapture(e.pointerId); } catch (_) {}
          li.classList.add('dragging');
        }
        li.style.left = ox + dx + 'px';
        li.style.top = oy + dy + 'px';
      };
      const up = () => {
        icon.removeEventListener('pointermove', move);
        icon.removeEventListener('pointerup', up);
        if (!dragged) return;
        li.classList.remove('dragging');
        const x = Math.round((parseFloat(li.style.left) - 6) / 10) * 10 + 6;
        const y = Math.round(parseFloat(li.style.top) / 10) * 10;
        const cx = Math.max(0, Math.min(x, innerWidth - GRID_X));
        const cy = Math.max(32, Math.min(y, innerHeight - 100 - GRID_Y / 2));
        li.style.left = cx + 'px';
        li.style.top = cy + 'px';
        saved[li.dataset.id] = { x: cx, y: cy };
        localStorage.setItem('icon-pos', JSON.stringify(saved));
      };
      icon.addEventListener('pointermove', move);
      icon.addEventListener('pointerup', up);
    });
    icon.addEventListener('click', e => {
      if (dragged) { dragged = false; return; }
      $$('.desk-icon.selected').forEach(i => i.classList.remove('selected'));
      icon.classList.add('selected');
      if (e.detail === 0) openApp(icon.dataset.open);
    });
    icon.addEventListener('dblclick', () => openApp(icon.dataset.open));
  });
  $('.wallpaper').addEventListener('click', () => $$('.desk-icon.selected').forEach(i => i.classList.remove('selected')));

  /* ---------- Dock magnification ---------- */

  const dock = $('#dock');
  const dockApps = $$('.dock-app', dock);
  if (!reduceMotion && matchMedia('(hover: hover)').matches) {
    dock.addEventListener('mousemove', e => {
      dockApps.forEach(a => {
        const r = a.getBoundingClientRect();
        const d = Math.abs(e.clientX - (r.left + r.width / 2));
        const s = 1 + 0.55 * Math.max(0, 1 - d / 140);
        a.style.width = 52 * s + 'px';
      });
    });
    dock.addEventListener('mouseleave', () => dockApps.forEach(a => { a.style.width = ''; }));
  }

  /* ---------- Spotlight ---------- */

  const spot = $('#spotlight');
  const spotIn = $('#spotIn');
  const spotList = $('#spotList');
  const APP_ICON = { about: 'about', code: 'code', projects: 'folder', marketpulse: 'mp', sixth: 'sixth', prepgo: 'prep', novus: 'novus', experience: 'cal', stack: 'act', resume: 'preview', contact: 'msg', terminal: 'term', trash: 'trash' };
  const iconFor = app => iconHTML(APP_ICON[app] || 'about');
  const ENTRIES = [
    ...Object.values(wins).map(w => ({ label: label(w), kind: w.dataset.name, run: () => openApp(w.dataset.app), icon: iconFor(w.dataset.app), terms: w.textContent })),
    { label: 'Download resume', kind: 'Action', run: () => { const a = document.createElement('a'); a.href = 'hari_resume.pdf?v=3'; a.download = 'Hari_Patel_Resume.pdf'; a.click(); }, icon: iconFor('resume') },
    { label: 'Copy email address', kind: 'Action', run: copyEmail, icon: iconFor('contact') },
    { label: 'LinkedIn', kind: 'Link', run: () => open('https://www.linkedin.com/in/haripatel788/', '_blank', 'noopener'), icon: iconHTML('li') },
    { label: 'GitHub', kind: 'Link', run: () => open('https://github.com/haripatel788', '_blank', 'noopener'), icon: iconHTML('gh') },
    { label: 'Toggle dark mode', kind: 'Action', run: actions['theme-toggle'], icon: iconHTML('plain') },
    { label: 'Switch to simple version', kind: 'Action', run: actions.plain, icon: iconHTML('plain') },
  ];
  let spotResults = [];
  let spotActive = 0;

  function renderSpot() {
    const q = spotIn.value.trim().toLowerCase();
    spotResults = q
      ? ENTRIES.map(e => {
          const l = e.label.toLowerCase();
          const score = l.startsWith(q) ? 3 : l.includes(q) ? 2 : (e.terms || '').toLowerCase().includes(q) ? 1 : 0;
          return { e, score };
        }).filter(r => r.score).sort((a, b) => b.score - a.score).map(r => r.e).slice(0, 8)
      : ENTRIES.slice(0, 6);
    spotActive = 0;
    spotList.innerHTML = spotResults.map((r, i) => `<li role="option" id="so${i}" data-i="${i}" class="${i === 0 ? 'active' : ''}">${r.icon}<span>${r.label}</span><small>${r.kind}</small></li>`).join('');
    spotIn.setAttribute('aria-activedescendant', spotResults.length ? 'so0' : '');
  }
  function setSpotActive(i) {
    spotActive = (i + spotResults.length) % spotResults.length;
    $$('li', spotList).forEach((li, j) => li.classList.toggle('active', j === spotActive));
    spotIn.setAttribute('aria-activedescendant', 'so' + spotActive);
  }
  function openSpotlight() {
    if (!isOS()) return;
    spot.hidden = false;
    spotIn.value = '';
    renderSpot();
    spotIn.focus();
  }
  const closeSpotlight = () => { spot.hidden = true; };
  function runSpot(i) { const r = spotResults[i]; if (!r) return; closeSpotlight(); r.run(); }

  spotIn.addEventListener('input', renderSpot);
  spotIn.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSpotActive(spotActive + 1); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSpotActive(spotActive - 1); }
    if (e.key === 'Enter') { e.preventDefault(); runSpot(spotActive); }
  });
  spotList.addEventListener('click', e => { const li = e.target.closest('li'); if (li) runSpot(+li.dataset.i); });
  spot.addEventListener('click', e => { if (e.target === spot) closeSpotlight(); });

  /* ---------- Keyboard ---------- */

  document.addEventListener('keydown', e => {
    const typing = e.target.matches('input, textarea');
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); spot.hidden ? openSpotlight() : closeSpotlight(); return; }
    if (e.key === '/' && !typing && isOS()) { e.preventDefault(); openSpotlight(); return; }
    if (e.key === 'Escape') {
      if (!spot.hidden) return closeSpotlight();
      if (ncOpen()) return setNC(false);
      if (menus.some(m => m.classList.contains('open'))) return closeMenus();
      if (isOS()) closeApp($('.win.focused') || $$('.win.open').pop());
    }
    if (e.key === 'Enter' && !$('#login').hidden && view() === 'desktop' && !typing) { e.preventDefault(); login(); }
  });

  /* ---------- Terminal ---------- */

  const termOut = $('#termOut');
  const termIn = $('#termIn');
  const termHist = [];
  let histIdx = 0;
  function termPrint(html) {
    const p = document.createElement('p');
    p.innerHTML = html;
    termOut.appendChild(p);
    $('#term').scrollTop = $('#term').scrollHeight;
  }
  const COMMANDS = {
    help: () => `Commands:
  <span class="t-acc">whoami</span>        who is this
  <span class="t-acc">ls</span>            list projects
  <span class="t-acc">cat now.txt</span>   what I'm up to
  <span class="t-acc">history</span>       work experience
  <span class="t-acc">stack</span>         tools I use
  <span class="t-acc">open</span> &lt;app&gt;    open an app (projects, novus, resume, contact…)
  <span class="t-acc">contact</span>       how to reach me
  <span class="t-acc">clear</span>         clear the screen`,
    whoami: () => 'Hari Patel. CS @ Drexel (Pennoni Honors), minor in AI & ML, 3.88 GPA.\nI build full-stack apps and ML tools that people actually use.',
    ls: () => '<span class="t-acc">marketpulse/</span>   <span class="t-acc">sixth-and-market/</span>   <span class="t-acc">prepgo/</span>   <span class="t-acc">novus/</span>\nsession/       call-reminder-bot/   smaranam/  java-rpg/',
    'cat now.txt': () => 'building novus, beta at drexel lebow\nopen source @ hugging face\nundergrad research, drexel',
    history: () => `  1  <span class="t-dim">Dec 2026</span>  open source contributor @ hugging face
  2  <span class="t-dim">Oct 2026</span>  undergraduate researcher @ drexel
  3  <span class="t-dim">Apr 2026</span>  founder @ novus
  4  <span class="t-dim">Sep 2025</span>  youth coordinator @ baps philadelphia`,
    stack: () => 'python  typescript  javascript  java  sql\nreact  next.js  fastapi  express  tailwind  pandas  numpy  scikit-learn\npostgres  supabase  firebase  aws  vercel  pytest\nclaude api  groq api  llama 3.3 70b',
    contact: () => `email     ${EMAIL}\nlinkedin  linkedin.com/in/haripatel788\ngithub    github.com/haripatel788`,
    'sudo hire hari': () => '<span class="t-ok">Permission granted.</span> Opening Messages…' + (setTimeout(() => openApp('contact'), 700), ''),
    pwd: () => '/Users/hari',
    date: () => new Date().toString(),
    exit: () => (setTimeout(() => closeApp(wins.terminal), 300), 'logout'),
  };
  COMMANDS.ls_projects = COMMANDS.ls;

  $('#termForm').addEventListener('submit', e => {
    e.preventDefault();
    const raw = termIn.value.trim();
    termIn.value = '';
    termPrint(`<span class="t-acc">hari@hariOS ~ %</span> ${raw.replace(/</g, '&lt;')}`);
    if (!raw) return;
    termHist.push(raw);
    histIdx = termHist.length;
    const cmd = raw.toLowerCase().replace(/\s+/g, ' ');
    if (cmd === 'clear') { termOut.innerHTML = ''; return; }
    if (cmd.startsWith('open ')) {
      const target = cmd.slice(5).replace(/\.app$/, '');
      const alias = { experience: 'experience', calendar: 'experience', work: 'projects', finder: 'projects', mp: 'marketpulse', sixth: 'sixth', 'sixth-and-market': 'sixth', now: 'code', 'now.md': 'code', messages: 'contact', preview: 'resume' };
      const app = wins[target] ? target : alias[target];
      if (app) { openApp(app); termPrint(`<span class="t-dim">opening ${app}…</span>`); }
      else termPrint(`open: ${target}: no such app. Try <span class="t-acc">open projects</span>`);
      return;
    }
    if (cmd.startsWith('sudo') && cmd !== 'sudo hire hari') { termPrint('Nice try. (Hint: <span class="t-acc">sudo hire hari</span>)'); return; }
    if (cmd === 'rm -rf /' || cmd.startsWith('rm ')) { termPrint("Let's not."); return; }
    const fn = COMMANDS[cmd];
    termPrint(fn ? fn() : `zsh: command not found: ${raw.split(' ')[0].replace(/</g, '&lt;')}. Type <span class="t-acc">help</span>.`);
  });
  termIn.addEventListener('keydown', e => {
    if (e.key === 'ArrowUp' && histIdx > 0) { e.preventDefault(); termIn.value = termHist[--histIdx]; }
    if (e.key === 'ArrowDown') { e.preventDefault(); histIdx = Math.min(termHist.length, histIdx + 1); termIn.value = termHist[histIdx] || ''; }
  });
  $('#term').addEventListener('click', () => { if (!getSelection().toString()) termIn.focus(); });

  /* ---------- Messages ---------- */

  $('#composer').addEventListener('submit', e => {
    e.preventDefault();
    const input = $('#msgInput');
    const text = input.value.trim();
    if (!text) return;
    const thread = $('.thread');
    const me = document.createElement('p');
    me.className = 'msg me';
    me.textContent = text;
    thread.appendChild(me);
    input.value = '';
    setTimeout(() => {
      const reply = document.createElement('p');
      reply.className = 'msg them';
      reply.textContent = 'Opening your email app so this actually reaches me…';
      thread.appendChild(reply);
      setTimeout(() => {
        location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Hi Hari')}&body=${encodeURIComponent(text)}`;
      }, 700);
    }, 500);
  });

  /* ---------- Start ---------- */

  boot(false);
})();
