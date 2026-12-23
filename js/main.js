/* txokoPay · web pública: menú del móvil, pestañas de las capturas y año del pie. */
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

  // Pestañas del visor de capturas (con flechas del teclado)
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.visor [role="tab"]'));
  var elegir = function (t, foco) {
    tabs.forEach(function (x) {
      var si = x === t;
      x.setAttribute('aria-selected', si ? 'true' : 'false');
      x.tabIndex = si ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !si;
    });
    if (foco) t.focus();
  };
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { elegir(t); });
    t.addEventListener('keydown', function (e) {
      var j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
      if (j === null) return;
      e.preventDefault(); elegir(tabs[(j + tabs.length) % tabs.length], true);
    });
  });

  var anio = document.getElementById('anio');
  if (anio) anio.textContent = new Date().getFullYear();
})();
