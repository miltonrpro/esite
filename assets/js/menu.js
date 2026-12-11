/* Menu "Serviços": clique abre/fecha o dropdown (essencial para mobile/touch).
   Sem o clique, o link levaria para a página do ventilador; com JS, o clique
   alterna o submenu e o link-pai vira apenas o gatilho do dropdown.
   Ao fechar pelo clique, .fechado bloqueia o :hover/:focus-within do CSS
   (que manteria o painel visível com o mouse sobre o link) e o blur() tira o
   foco do link; o mouseleave e a reabertura removem .fechado. */
(function () {
  var item = document.querySelector('.main-nav .has-submenu');
  if (!item) return;
  var link = item.querySelector('a');
  if (!link) return;

  function fechar() {
    item.classList.remove('aberto');
    link.setAttribute('aria-expanded', 'false');
  }

  link.addEventListener('click', function (e) {
    e.preventDefault();
    var aberto = item.classList.toggle('aberto');
    link.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    if (aberto) {
      item.classList.remove('fechado');
    } else {
      item.classList.add('fechado');
      link.blur();
    }
  });

  item.addEventListener('mouseleave', function () {
    item.classList.remove('fechado');
  });

  document.addEventListener('click', function (e) {
    if (!item.contains(e.target)) fechar();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') fechar();
  });
})();
