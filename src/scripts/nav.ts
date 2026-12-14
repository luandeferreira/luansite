const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
const panel = document.querySelector<HTMLElement>('[data-nav-panel]');

function setOpen(open: boolean) {
  if (!toggle || !panel) return;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? toggle.dataset.labelClose! : toggle.dataset.labelOpen!);
  panel.dataset.open = String(open);
}

toggle?.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
panel?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setOpen(false);
});

// O seletor PT/EN mantém a seção atual: o href ganha o hash da seção visível.
function currentSection(): string {
  const ids = ['sobre', 'trajetoria', 'projetos', 'publicacoes', 'escritos', 'contato'];
  let current = '';
  for (const id of ids) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = id;
  }
  return current && current !== 'sobre' ? `#${current}` : '';
}

document.querySelectorAll<HTMLAnchorElement>('[data-lang-link]').forEach((a) => {
  a.addEventListener('click', () => {
    a.href = a.href.split('#')[0] + currentSection();
  });
});
