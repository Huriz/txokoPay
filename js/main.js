/* txokoPay · web pública: menú del móvil, fotos que se agrandan y año del pie. */
(function () {
  document.documentElement.classList.remove('sin-js');
  var boton = document.querySelector('.menu-boton');
  var nav = document.getElementById('navegacion');
  if (boton && nav) {
    var cerrar = function () { nav.classList.remove('abierta'); boton.setAttribute('aria-expanded', 'false'); boton.setAttribute('aria-label', 'Abrir el menú'); };
    boton.addEventListener('click', function () {
      var abierto = nav.classList.toggle('abierta');
      boton.setAttribute('aria-expanded', abierto ? 'true' : 'false');
      boton.setAttribute('aria-label', abierto ? 'Cerrar el menú' : 'Abrir el menú');
    });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) cerrar(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('abierta')) { cerrar(); boton.focus(); } });
  }

  // Fotos: al tocarlas se ven en grande; se cierran tocando en cualquier sitio o con Escape
  var lupa = document.querySelector('.lupa');
  if (lupa && lupa.showModal) {
    var grande = lupa.querySelector('img'), pie = lupa.querySelector('p');
    document.querySelectorAll('.ampliar').forEach(function (b) {
      b.addEventListener('click', function () {
        var foto = b.querySelector('img'), texto = b.parentNode.querySelector('figcaption span');
        grande.src = foto.src; grande.alt = foto.alt;
        pie.textContent = texto ? texto.textContent : '';
        lupa.showModal();
      });
    });
    lupa.addEventListener('click', function () { lupa.close(); });
  }

  var anio = document.getElementById('anio');
  if (anio) anio.textContent = new Date().getFullYear();
})();
