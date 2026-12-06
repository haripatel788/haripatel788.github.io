const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;

// theme
const darkQuery = window.matchMedia('(prefers-color-scheme: dark)');
const themeButtons = document.querySelectorAll('[data-theme-choice]');
const applyTheme = (pref) => {
  const dark = pref === 'dark' || (pref === 'system' && darkQuery.matches);
  root.dataset.theme = dark ? 'dark' : 'light';
  themeButtons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.themeChoice === pref)));
};
let themePref = localStorage.getItem('theme') || 'system';
applyTheme(themePref);
themeButtons.forEach(b => b.addEventListener('click', () => {
  themePref = b.dataset.themeChoice;
  localStorage.setItem('theme', themePref);
  applyTheme(themePref);
}));
darkQuery.addEventListener('change', () => { if (themePref === 'system') applyTheme('system'); });

// cursor: dot follows the pointer exactly, ring trails behind
const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reduceMotion && cursorDot && cursorRing) {
  document.body.classList.add('cursor-ready');
  let mx = -100, my = -100, rx = -100, ry = -100;
  const render = () => {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    cursorRing.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
    requestAnimationFrame(render);
  };
  window.addEventListener('pointermove', e => {
    mx = e.clientX; my = e.clientY;
    cursorDot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
    cursorDot.classList.add('is-visible');
    cursorRing.classList.add('is-visible');
  }, { passive: true });
  document.addEventListener('pointerover', e => {
    cursorRing.classList.toggle('is-hovering', Boolean(e.target.closest('a, button, .feature, .project-row')));
  });
  document.addEventListener('pointerdown', () => cursorRing.classList.add('is-pressed'));
  document.addEventListener('pointerup', () => cursorRing.classList.remove('is-pressed'));
  document.documentElement.addEventListener('mouseleave', () => {
    cursorDot.classList.remove('is-visible');
    cursorRing.classList.remove('is-visible');
  });
  requestAnimationFrame(render);
}

// mobile menu
const hamBtn = document.getElementById('hamBtn');
const mobileMenu = document.getElementById('mobileMenu');
const setMenuOpen = (open) => {
  hamBtn.classList.toggle('open', open);
  mobileMenu.classList.toggle('open', open);
  hamBtn.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
};
hamBtn.addEventListener('click', () => setMenuOpen(!mobileMenu.classList.contains('open')));
mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenuOpen(false)));

// word-by-word headline reveal
document.querySelectorAll('[data-split]').forEach(el => {
  let i = 0;
  el.querySelectorAll('.line').forEach(line => {
    const words = line.textContent.trim().split(/\s+/);
    line.textContent = '';
    words.forEach((w, idx) => {
      const outer = document.createElement('span');
      outer.className = 'word';
      const inner = document.createElement('span');
      inner.textContent = w;
      inner.style.setProperty('--i', i++);
      outer.appendChild(inner);
      line.appendChild(outer);
      if (idx < words.length - 1) line.appendChild(document.createTextNode(' '));
    });
  });
});

// count-up numbers
const countUp = (el) => {
  const to = parseFloat(el.dataset.count);
  const decimals = parseInt(el.dataset.decimals || '0', 10);
  const suffix = el.dataset.suffix || '';
  if (reduceMotion) return;
  const start = performance.now();
  const dur = 1200;
  const tick = (now) => {
    const t = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - t, 4);
    el.textContent = (to * eased).toFixed(decimals) + suffix;
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};

// scroll reveals
document.querySelectorAll('.stagger').forEach(list => {
  [...list.children].forEach((child, i) => child.style.setProperty('--i', i));
});
const revealObs = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  e.target.querySelectorAll('[data-count]').forEach(countUp);
  if (e.target.matches('[data-count]')) countUp(e.target);
  revealObs.unobserve(e.target);
}), { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.reveal, .stagger, [data-split], .showcase-stats').forEach(el => revealObs.observe(el));

// container scroll: tilt the showcase card flat as it scrolls into view
const card = document.getElementById('showcaseCard');
if (card && !reduceMotion) {
  let ticking = false;
  const update = () => {
    const rect = card.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 0.75)));
    card.style.setProperty('--p', p.toFixed(4));
    ticking = false;
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
} else if (card) {
  card.style.setProperty('--p', 1);
}

// nav: sliding highlight follows hover, rests on the current section
const navLinks = document.getElementById('navLinks');
const indicator = document.getElementById('navIndicator');
const links = [...navLinks.querySelectorAll('a')];
let activeLink = null;
const moveIndicator = (link) => {
  if (!link) { indicator.style.opacity = '0'; return; }
  indicator.style.opacity = '1';
  indicator.style.width = `${link.offsetWidth}px`;
  indicator.style.transform = `translateX(${link.offsetLeft}px)`;
};
links.forEach(l => l.addEventListener('mouseenter', () => moveIndicator(l)));
navLinks.addEventListener('mouseleave', () => moveIndicator(activeLink));

const spy = new IntersectionObserver(entries => entries.forEach(e => {
  if (!e.isIntersecting) return;
  activeLink = links.find(l => l.getAttribute('href') === `#${e.target.id}`) || null;
  links.forEach(l => l.classList.toggle('active', l === activeLink));
  if (activeLink) activeLink.setAttribute('aria-current', 'true');
  links.filter(l => l !== activeLink).forEach(l => l.removeAttribute('aria-current'));
  if (!navLinks.matches(':hover')) moveIndicator(activeLink);
}), { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));

document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const t = document.querySelector(a.getAttribute('href'));
  if (!t) return;
  e.preventDefault();
  t.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
}));

// email copy
const EMAIL = 'haririteshpatel@gmail.com';
const emailBtn = document.getElementById('emailBtn');
const emailBtnText = document.getElementById('emailBtnText');
const toast = document.getElementById('toast');
emailBtn.addEventListener('click', () => {
  if (!navigator.clipboard) { window.location.href = `mailto:${EMAIL}`; return; }
  navigator.clipboard.writeText(EMAIL).then(() => {
    emailBtnText.textContent = 'Copied to clipboard';
    emailBtn.classList.add('copied');
    toast.textContent = 'Email copied. Paste it into your mail app.';
    setTimeout(() => {
      emailBtnText.textContent = EMAIL;
      emailBtn.classList.remove('copied');
      toast.textContent = '';
    }, 2200);
  }).catch(() => { window.location.href = `mailto:${EMAIL}`; });
});

// resume preview: swap skeleton for the PDF once loaded
const embed = document.getElementById('resumeEmbed');
const skeleton = document.querySelector('.resume-frame-wrap .skeleton');
if (embed) embed.addEventListener('load', () => {
  embed.classList.add('loaded');
  if (skeleton) setTimeout(() => skeleton.remove(), 320);
});

// resume modal
const modal = document.getElementById('resumeModal');
const modalFrame = modal.querySelector('.modal-frame');
const closeResume = document.getElementById('closeResume');
let lastFocused = null;
const openModal = () => {
  if (!modalFrame.src) modalFrame.src = modalFrame.dataset.src;
  lastFocused = document.activeElement;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
  closeResume.focus();
};
const closeModal = () => {
  if (!modal.classList.contains('open')) return;
  modal.classList.remove('open');
  document.body.style.overflow = '';
  if (lastFocused) lastFocused.focus();
};
document.getElementById('openResume').addEventListener('click', openModal);
closeResume.addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
modal.addEventListener('keydown', e => {
  if (e.key !== 'Tab') return;
  const focusable = [...modal.querySelectorAll('a[href], button, iframe')];
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  closeModal();
  if (mobileMenu.classList.contains('open')) setMenuOpen(false);
});
