/* Inexo page: environment gallery and drifting dust in the light. Needs /assets/site.js. */
(function () {
  var main = document.getElementById('d-shot'), cap = document.getElementById('d-cap');
  document.querySelectorAll('.thumbs button').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.thumbs button').forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
      main.src = 'assets/' + b.dataset.src + '.webp';
      main.alt = b.querySelector('img').alt;
      cap.textContent = b.dataset.cap;
      if (typeof track === 'function') track('darkness_env', { env: b.dataset.src });
    });
  });
  var cv = document.getElementById('motes');
  if (!cv || STILL) return;
  var ctx = cv.getContext('2d'), r = rng(29), dots = [];
  for (var i = 0; i < 46; i++) dots.push({ x: r(), y: r(), s: 0.4 + r() * 1.4, v: 0.02 + r() * 0.05, p: r() * 6.28 });
  function draw(t) {
    var w = cv.clientWidth, h = cv.clientHeight, d = window.devicePixelRatio || 1;
    if (cv.width !== Math.round(w * d)) { cv.width = Math.round(w * d); cv.height = Math.round(h * d); }
    ctx.setTransform(d, 0, 0, d, 0, 0);
    ctx.clearRect(0, 0, w, h);
    var g = ctx.createRadialGradient(w * 0.82, -h * 0.05, 0, w * 0.82, -h * 0.05, h * 0.9);
    g.addColorStop(0, 'rgba(244,236,220,0.10)'); g.addColorStop(1, 'rgba(244,236,220,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    dots.forEach(function (o) {
      var x = ((o.x + Math.sin(t / 4000 + o.p) * 0.02) % 1) * w, y = ((o.y - t / 1000 * o.v * 0.05 + 10) % 1) * h;
      ctx.fillStyle = 'rgba(244,236,220,' + (0.18 + 0.18 * Math.sin(t / 900 + o.p)) + ')';
      ctx.fillRect(x, y, o.s, o.s);
    });
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
})();

document.querySelectorAll('.trailer .yt').forEach(function (b) {
  b.addEventListener('click', function () {
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + b.dataset.id + '?autoplay=1&rel=0';
    f.title = 'Inexo trailer';
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    var wrap = document.createElement('div');
    wrap.className = 'yt';
    wrap.appendChild(f);
    b.replaceWith(wrap);
  });
});
