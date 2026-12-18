export {};
// Animações do site (SPEC 5b): intro, revelação ao rolar, menu, brilho dos cartões.
// JavaScript puro; só transform, opacity e clip-path são animados (no CSS).
const root = document.documentElement;
root.setAttribute('data-m', ''); // avisa o init.js que o script carregou
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Intro ---------- */
const intro = document.querySelector<HTMLElement>('[data-intro-root]');
if (intro && root.classList.contains('intro')) {
  const count = intro.querySelector<HTMLElement>('[data-intro-count]')!;
  const bar = intro.querySelector<HTMLElement>('[data-intro-bar]')!;
  const skip = intro.querySelector<HTMLButtonElement>('[data-intro-skip]')!;
  const behind = document.querySelectorAll<HTMLElement>('main, .nav');
  let done = false;
  let raf = 0;

  behind.forEach((el) => el.setAttribute('inert', ''));
  skip.focus({ preventScroll: true });

  const finish = () => {
    if (done) return;
    done = true;
    cancelAnimationFrame(raf);
    count.textContent = '100';
    bar.style.setProperty('--p', '1');
    intro.classList.add('out');
    root.classList.remove('lock');
    behind.forEach((el) => el.removeAttribute('inert'));
    skip.blur();
    setTimeout(() => root.classList.add('go'), 350);
    setTimeout(() => intro.classList.add('gone'), 1200);
    try {
      sessionStorage.setItem('introVista', '1');
    } catch {
      /* modo privado: a intro volta na próxima visita, sem problema */
    }
  };

  const t0 = performance.now();
  const DURATION = 1700;
  const tick = (t: number) => {
    const k = Math.min(1, (t - t0) / DURATION);
    const e = 1 - Math.pow(1 - k, 3);
    count.textContent = String(Math.round(e * 100)).padStart(3, '0');
    bar.style.setProperty('--p', String(e));
    if (k < 1) raf = requestAnimationFrame(tick);
    else setTimeout(finish, 350);
  };
  raf = requestAnimationFrame(tick);

  skip.addEventListener('click', finish);
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape') finish();
  });
}

/* ---------- Revelação ao rolar (uma vez só) ---------- */
if (root.classList.contains('js')) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        el.classList.add('in');
        io.unobserve(el);
        // Depois da entrada, devolve o elemento ao CSS do componente (hover etc.).
        if (el.hasAttribute('data-reveal') || el.hasAttribute('data-row')) {
          setTimeout(() => {
            el.removeAttribute('data-reveal');
            el.removeAttribute('data-row');
          }, 2800);
        }
      }
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' },
  );
  document.querySelectorAll('[data-reveal], [data-row], .section-title').forEach((el) => io.observe(el));
}

/* ---------- Menu: some ao descer, volta ao subir, fundo com desfoque ---------- */
const header = document.querySelector<HTMLElement>('.nav');
if (header) {
  let lastY = scrollY;
  let ticking = false;
  const update = () => {
    const y = scrollY;
    header.classList.toggle('solid', y > 20);
    if (!RM && !header.hasAttribute('data-menu-open')) {
      header.classList.toggle('hide', y > lastY && y > 200);
    }
    lastY = y;
    ticking = false;
  };
  addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  // Links com âncora: ao focar por teclado, o menu volta.
  header.addEventListener('focusin', () => header.classList.remove('hide'));
  update();
}

/* ---------- Link da seção atual ---------- */
const links = document.querySelectorAll<HTMLAnchorElement>('[data-section-link]');
if (links.length) {
  const so = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        links.forEach((a) => {
          if (a.dataset.sectionLink === e.target.id) a.setAttribute('aria-current', 'location');
          else a.removeAttribute('aria-current');
        });
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  document.querySelectorAll('section[id]').forEach((s) => so.observe(s));
}

/* ---------- Brilho que segue o mouse nos cartões de projeto ---------- */
document.querySelectorAll<HTMLElement>('#projetos .card').forEach((card) => {
  const top = card.querySelector<HTMLElement>('.top');
  if (!top) return;
  card.addEventListener('pointermove', (e) => {
    const r = top.getBoundingClientRect();
    top.style.setProperty('--mx', `${e.clientX - r.left}px`);
    top.style.setProperty('--my', `${e.clientY - r.top}px`);
  });
});
