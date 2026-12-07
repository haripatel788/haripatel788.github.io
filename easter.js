(() => {
  const EMAIL = 'haririteshpatel@gmail.com';
  const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  const WORD = 'hari';
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const STEPS = [
    'Backtesting 112,700 forecasts…',
    'Migrating 40 Postgres tables with row-level security…',
    'Running 126 unit tests…',
    'Merging Hugging Face fixes…',
    'Installing Spring/Summer co-op availability…',
  ];

  let keys = [];
  let typed = '';
  let open = false;

  console.log('%chariOS', 'font: 700 20px system-ui; color: #7c66b0');
  console.log('Psst. Try ↑ ↑ ↓ ↓ ← → ← → B A, or just type "hari".');

  document.addEventListener('keydown', e => {
    if (open || e.target.matches('input, textarea')) return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    keys = [...keys, k].slice(-KONAMI.length);
    typed = (typed + (e.key.length === 1 ? e.key.toLowerCase() : '')).slice(-WORD.length);
    if (keys.join() === KONAMI.join() || typed === WORD) { keys = []; typed = ''; show(); }
  });

  let versionClicks = 0;
  document.querySelector('.about-ver')?.addEventListener('click', () => {
    if (++versionClicks >= 5) { versionClicks = 0; show(); }
  });

  function show() {
    open = true;
    const el = document.createElement('div');
    el.className = 'egg';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', 'hariOS Software Update');
    el.innerHTML = `
      <div class="egg-box">
        <div class="egg-icon" aria-hidden="true">
          <svg viewBox="0 0 100 100"><defs><linearGradient id="eggG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b8a4ec"/><stop offset="1" stop-color="#5b45a0"/></linearGradient></defs>
            <rect width="100" height="100" rx="22" fill="url(#eggG)"/>
            <g transform="translate(50 50)" fill="#fff">${Array.from({ length: 8 }, (_, i) => `<rect x="-5" y="-34" width="10" height="14" rx="3" transform="rotate(${i * 45})"/>`).join('')}<circle r="22"/></g>
            <circle cx="50" cy="50" r="10" fill="#6c56aa"/></svg>
        </div>
        <div class="egg-main">
          <p class="egg-kicker">Software Update</p>
          <h2>hariOS 2030.1 is available</h2>
          <p class="egg-sub">Spring/Summer Co-op Edition · 3.88 GB</p>
          <ul class="egg-notes">
            <li>Adds MarketPulse: 80% and 95% price ranges, backtested on 112,700 forecasts</li>
            <li>Includes Novus, founder edition, now in beta at Drexel LeBow</li>
            <li>Improves reliability with open source fixes at Hugging Face</li>
            <li>Now available for a Spring/Summer co-op in software engineering or ML</li>
          </ul>
          <div class="egg-progress" hidden><div class="egg-bar"><i></i></div><p class="egg-step" aria-live="polite"></p></div>
          <div class="egg-actions">
            <button type="button" class="egg-btn" data-egg="later">Remind Me Tomorrow</button>
            <button type="button" class="egg-btn egg-primary" data-egg="go">Update Now</button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(el);
    requestAnimationFrame(() => el.classList.add('in'));
    el.querySelector('[data-egg="go"]').focus();

    const close = () => {
      el.classList.remove('in');
      setTimeout(() => { el.remove(); open = false; }, 300);
      document.removeEventListener('keydown', onKey, true);
    };
    const onKey = e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } };
    document.addEventListener('keydown', onKey, true);
    el.addEventListener('click', e => { if (e.target === el) close(); });
    el.querySelector('[data-egg="later"]').addEventListener('click', close);
    el.querySelector('[data-egg="go"]').addEventListener('click', () => install(el, close));
  }

  function install(el, close) {
    el.querySelector('.egg-notes').hidden = true;
    el.querySelector('.egg-actions').hidden = true;
    el.querySelector('h2').textContent = 'Installing hariOS 2030.1';
    const prog = el.querySelector('.egg-progress');
    const bar = el.querySelector('.egg-bar i');
    const step = el.querySelector('.egg-step');
    prog.hidden = false;
    const per = reduceMotion ? 250 : 750;
    STEPS.forEach((s, i) => setTimeout(() => {
      step.textContent = s;
      bar.style.width = `${((i + 1) / STEPS.length) * 100}%`;
    }, i * per));
    setTimeout(() => done(el, close), STEPS.length * per + 400);
  }

  function done(el, close) {
    const main = el.querySelector('.egg-main');
    main.innerHTML = `
      <p class="egg-kicker">Update complete</p>
      <h2>Hari is ready to start.</h2>
      <p class="egg-sub">Spring/Summer co-op · software engineering or ML · Philadelphia</p>
      <div class="egg-actions">
        <a class="egg-btn" href="hari_resume.pdf?v=3" download="Hari_Patel_Resume.pdf">Download resume</a>
        <a class="egg-btn egg-primary" href="mailto:${EMAIL}?subject=${encodeURIComponent('Found the hariOS update')}">Email Hari</a>
      </div>
      <button type="button" class="egg-close" aria-label="Close">Restart later</button>`;
    main.querySelector('.egg-close').addEventListener('click', close);
    main.querySelector('.egg-primary').focus();
    if (!reduceMotion) confetti();
  }

  function confetti() {
    const c = document.createElement('canvas');
    c.className = 'egg-confetti';
    c.width = innerWidth * devicePixelRatio;
    c.height = innerHeight * devicePixelRatio;
    document.body.appendChild(c);
    const ctx = c.getContext('2d');
    ctx.scale(devicePixelRatio, devicePixelRatio);
    const colors = ['#7c66b0', '#b8a4ec', '#f7d27c', '#ff9f6b', '#3ddc84', '#ffffff'];
    const parts = Array.from({ length: 160 }, () => ({
      x: innerWidth / 2 + (Math.random() - 0.5) * 120,
      y: innerHeight * 0.42,
      vx: (Math.random() - 0.5) * 16,
      vy: -Math.random() * 15 - 5,
      r: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      w: 6 + Math.random() * 6,
      h: 3 + Math.random() * 5,
      c: colors[(Math.random() * colors.length) | 0],
    }));
    const start = performance.now();
    (function frame(t) {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      parts.forEach(p => {
        p.vy += 0.38; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
      });
      if (t - start < 3500) requestAnimationFrame(frame); else c.remove();
    })(start);
  }
})();
