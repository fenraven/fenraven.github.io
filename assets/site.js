/* Fenraven Studio: helpers and studio chrome shared by every page (cookie choice, nav events).
   Game pages add their own game.js after this file. */
var STILL = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var HOVER = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
function rng(seed) { return function () { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; }; }
function fit(cv) {
  var dpr = Math.min(window.devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight;
  cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
  var c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { c: c, w: w, h: h };
}
/* run fn(t) every frame while el is on screen */
function loop(el, fn) {
  var on = false, raf = 0;
  function frame(ms) { fn(ms / 1000); if (on) raf = requestAnimationFrame(frame); }
  if (STILL) { fn(4); return function () { fn(4); }; }
  new IntersectionObserver(function (es) {
    var vis = es[0].isIntersecting;
    if (vis && !on) { on = true; raf = requestAnimationFrame(frame); }
    if (!vis) { on = false; cancelAnimationFrame(raf); }
  }).observe(el);
  return function () {};
}

/* ---------- cookie choice and events ---------- */
(function () {
  var box = document.getElementById('notice');
  if (!box) return;
  function choose(v) {
    try { localStorage.setItem('fen-analytics', v); } catch (e) {}
    gtag('consent', 'update', { analytics_storage: v === 'yes' ? 'granted' : 'denied' });
    box.hidden = true;
  }
  if (!GA_CHOICE) box.hidden = false;
  document.getElementById('ga-yes').addEventListener('click', function () { choose('yes'); });
  document.getElementById('ga-no').addEventListener('click', function () { choose('no'); });
  var reset = document.getElementById('ga-reset');
  if (reset) reset.addEventListener('click', function () { box.hidden = false; });
  document.querySelectorAll('a[href="#privacy"]').forEach(function (l) { l.addEventListener('click', function () { document.getElementById('privacy').open = true; }); });
  document.querySelectorAll('.nav a, .cue, .card a').forEach(function (a) { a.addEventListener('click', function () { track('nav_click', { target: a.getAttribute('href') }); }); });
})();
