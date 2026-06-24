// ---- Scale the fixed design canvas to the viewport width ----
// Desktop canvas = 1554px, mobile canvas = 440px. Scaling the whole
// canvas keeps every proportion identical to the Figma artboard.
(function () {
  var page = document.querySelector('.page');
  if (!page) return;
  function fit() {
    var w = document.documentElement.clientWidth;
    var base = w < 768 ? 440 : 1554;
    var z = w / base;
    if (base === 1554) z = Math.min(z, 1.6);
    page.style.zoom = z;
  }
  fit();
  window.addEventListener('resize', fit);
  window.addEventListener('orientationchange', fit);
})();

// ---- Mobile nav drawer ----
(function () {
  var drawer = document.getElementById('drawer');
  if (!drawer) return;
  function open() { drawer.classList.add('open'); document.body.style.overflow = 'hidden'; }
  function close() { drawer.classList.remove('open'); document.body.style.overflow = ''; }
  document.querySelectorAll('[data-menu-open]').forEach(function (b) { b.addEventListener('click', open); });
  document.querySelectorAll('[data-menu-close]').forEach(function (b) { b.addEventListener('click', close); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();
