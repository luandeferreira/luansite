// Roda no <head>, antes da primeira pintura. Só marca a página: sem JS ou com
// movimento reduzido nada é escondido e a intro não existe.
(function () {
  var r = document.documentElement;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  r.classList.add('js');
  if (r.hasAttribute('data-intro')) {
    var seen = false;
    try { seen = sessionStorage.getItem('introVista') === '1'; } catch (e) {}
    if (!seen) r.classList.add('intro', 'lock');
  }
  // Se o script principal não carregar, desfaz tudo e o site aparece normal.
  setTimeout(function () {
    if (!r.hasAttribute('data-m')) r.classList.remove('js', 'intro', 'lock');
  }, 4000);
})();
