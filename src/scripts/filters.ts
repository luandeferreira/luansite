export {};
// Filtros: botões em [data-filter-group] controlam alvos [data-filter-id] cujo
// data-values lista os valores em que aparecem. Pílula deslizante (clip-path) e
// saída com fade + escala.
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FADE_MS = 300;

function placePill(group: HTMLElement, pill: HTMLElement) {
  const b = group.querySelector<HTMLElement>('button[aria-pressed="true"]');
  if (!b) return;
  const top = b.offsetTop;
  const left = b.offsetLeft;
  const right = group.clientWidth - (left + b.offsetWidth);
  const bottom = group.clientHeight - (top + b.offsetHeight);
  pill.style.clipPath = `inset(${top}px ${right}px ${bottom}px ${left}px round 999px)`;
}

function show(el: HTMLElement) {
  const wasHidden = el.hidden;
  el.hidden = false;
  el.querySelectorAll<HTMLElement>('[data-reveal]').forEach((c) => c.classList.add('in'));
  if (wasHidden && !RM) {
    el.classList.add('fade-out');
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.remove('fade-out')));
  } else {
    el.classList.remove('fade-out');
  }
}

function hide(el: HTMLElement) {
  if (el.hidden) return;
  if (RM) {
    el.hidden = true;
    return;
  }
  el.classList.add('fade-out');
  setTimeout(() => {
    if (el.classList.contains('fade-out')) {
      el.hidden = true;
      el.classList.remove('fade-out');
    }
  }, FADE_MS);
}

document.querySelectorAll<HTMLElement>('[data-filter-group]').forEach((group) => {
  const id = group.dataset.filterGroup!;
  const buttons = group.querySelectorAll<HTMLButtonElement>('button[data-value]');
  const targets = document.querySelectorAll<HTMLElement>(`[data-filter-id="${id}"]`);

  const pill = document.createElement('span');
  pill.className = 'pill';
  pill.setAttribute('aria-hidden', 'true');
  group.prepend(pill);
  group.classList.add('has-pill');
  const place = () => placePill(group, pill);
  place();
  requestAnimationFrame(() => group.classList.add('ready'));
  addEventListener('resize', place);
  document.fonts?.ready.then(place);

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const value = button.dataset.value!;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      place();
      targets.forEach((el) => {
        const values = (el.dataset.values ?? '').split(' ');
        if (values.includes(value)) show(el);
        else hide(el);
      });
    });
  });
});
