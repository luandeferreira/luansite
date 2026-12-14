// Filtros genéricos: botões [data-filter-for][data-value] controlam alvos
// [data-filter-id] cujo data-values lista os valores em que aparecem.
document.querySelectorAll<HTMLElement>('[data-filter-group]').forEach((group) => {
  const id = group.dataset.filterGroup!;
  const buttons = group.querySelectorAll<HTMLButtonElement>('button[data-value]');
  const targets = document.querySelectorAll<HTMLElement>(`[data-filter-id="${id}"]`);

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const value = button.dataset.value!;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      targets.forEach((el) => {
        const values = (el.dataset.values ?? '').split(' ');
        el.hidden = !values.includes(value);
      });
    });
  });
});
