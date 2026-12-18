export {};
const header = document.querySelector<HTMLElement>('.nav');
const toggle = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
const panel = document.querySelector<HTMLElement>('[data-nav-panel]');

function setMenuOpen(open: boolean) {
  if (!toggle || !panel || !header) return;
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? toggle.dataset.labelClose! : toggle.dataset.labelOpen!);
  panel.dataset.open = String(open);
  header.toggleAttribute('data-menu-open', open);
  // Só trava a rolagem no layout mobile (no desktop o painel é a barra normal).
  document.documentElement.classList.toggle('lock', open && matchMedia('(max-width: 899px)').matches);
}

toggle?.addEventListener('click', () => setMenuOpen(toggle.getAttribute('aria-expanded') !== 'true'));
panel?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenuOpen(false)));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') setMenuOpen(false);
});
matchMedia('(min-width: 900px)').addEventListener('change', (e) => {
  if (e.matches) setMenuOpen(false);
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
