/* Fenraven Studio home page: the night fen behind the logo. */
(function () {
  var A = window.FenArt;   /* dragons from games/ashen-dynasty/art.js; without it the fen is just quiet */
  var cv = document.getElementById('fen'), hero = cv.parentNode, S, born = performance.now() / 1000;
  var trees, reeds, ravens, mists, flies = [], stars;
  var flight = null, nextFlight = 3, passes = 0, lastDir = Math.random() < 0.5 ? 1 : -1, queue = [];
  function newFlight(age) {
    if (!queue.length) {   // each dragon once, in a shuffled order, before any repeats
      queue = Object.keys(A.ELDERS).sort(function () { return Math.random() - 0.5; });
      if (passes > 0) queue.splice(1 + Math.floor(Math.random() * 5), 0, 'phoenix');
    }
    passes++;
    lastDir = Math.random() < 0.7 ? -lastDir : lastDir;
    var band = ['high', 'moon', 'low'][Math.floor(Math.random() * 3)];
    var far = band === 'low';
    var k = queue.shift();
    A.flyer(k);
    if (queue.length) A.flyer(queue[0]);   // fetch the next one while this one flies
    return { br: A.newBreather(), k: k, at: age, dur: (far ? 13 : 9) + Math.random() * 3, dir: lastDir, band: band,
             climb: (Math.random() - 0.5) * 0.14, wob: Math.random() * 6.28,
             scale: far ? 0.7 + Math.random() * 0.2 : 1 + Math.random() * 0.35, light: far ? 0.7 : 0.85 };
  }
  function build() {
    var r = rng(11), W = S.w, H = S.h, i;
    trees = []; for (i = 0; i <= 90; i++) trees.push(0.3 + r() * 0.7 * (r() > 0.75 ? 1 : 0.4));
    reeds = []; var n = Math.round(W / 8);
    for (i = 0; i < n; i++) reeds.push({ x: r() * W, h: 30 + r() * 110, lean: (r() - 0.5) * 0.5, ph: r() * 6.28, head: r() > 0.55 });
    ravens = []; for (i = 0; i < 7; i++) ravens.push({ x: r() * 1.3 - 0.15, y: 0.1 + r() * 0.25, s: 6 + r() * 9, v: 0.01 + r() * 0.012, ph: r() * 6.28, fl: 5 + r() * 3 });
    mists = []; for (i = 0; i < 7; i++) mists.push({ x: r(), y: 0.62 + r() * 0.2, w: 0.3 + r() * 0.45, v: (r() - 0.5) * 0.006, a: 0.05 + r() * 0.06 });
    stars = []; for (i = 0; i < 120; i++) stars.push({ x: r(), y: r() * 0.55, s: r() * 1.2 + 0.2, ph: r() * 6.28 });
    flies = []; for (i = 0; i < 18; i++) flies.push({ x: r() * W, y: H * (0.55 + r() * 0.4), vx: 0, vy: 0, ph: r() * 6.28, life: 1e9 });
  }
  function size() { S = fit(cv); build(); }
  function raven(c, x, y, s, flap) {
    var wy = Math.sin(flap) * s * 0.55;
    c.beginPath(); c.moveTo(x - s, y - wy);
    c.quadraticCurveTo(x - s * 0.45, y - wy * 0.3 - s * 0.28, x, y);
    c.quadraticCurveTo(x + s * 0.45, y - wy * 0.3 - s * 0.28, x + s, y - wy);
    c.quadraticCurveTo(x + s * 0.4, y - wy * 0.2 + s * 0.05, x + s * 0.12, y + s * 0.2);
    c.lineTo(x - s * 0.3, y + s * 0.16);
    c.quadraticCurveTo(x - s * 0.45, y - wy * 0.2 + s * 0.05, x - s, y - wy); c.fill();
  }
  function star4(c, x, y, r) {
    c.beginPath(); c.moveTo(x, y - r); c.lineTo(x + r * 0.18, y - r * 0.18); c.lineTo(x + r * 0.6, y); c.lineTo(x + r * 0.18, y + r * 0.18);
    c.lineTo(x, y + r); c.lineTo(x - r * 0.18, y + r * 0.18); c.lineTo(x - r * 0.6, y); c.lineTo(x - r * 0.18, y - r * 0.18); c.closePath(); c.fill();
  }
  var mouse = null;
  if (HOVER) {
    hero.addEventListener('pointermove', function (e) { var b = cv.getBoundingClientRect(); mouse = { x: e.clientX - b.left, y: e.clientY - b.top, t: performance.now() }; });
    hero.addEventListener('pointerleave', function () { mouse = null; });
  }
  function draw(t) {
    var c = S.c, W = S.w, H = S.h, sc = Math.min(window.scrollY, H);
    var age = STILL ? 9 : performance.now() / 1000 - born;
    var hz = H * 0.68, i;
    // sky
    c.save(); c.translate(0, sc * 0.35);
    var g = c.createLinearGradient(0, 0, 0, hz);
    g.addColorStop(0, '#030505'); g.addColorStop(0.6, '#0a1513'); g.addColorStop(1, '#1d2d29');
    c.fillStyle = g; c.fillRect(0, -sc, W, hz + sc);
    for (i = 0; i < stars.length; i++) { var st = stars[i]; c.globalAlpha = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(t * 1.3 + st.ph)); c.fillStyle = '#e2dccf'; c.fillRect(st.x * W, st.y * hz, st.s, st.s); }
    c.globalAlpha = 1;
    // golden crescent moon, like the ring in the logo
    var mx = W * 0.78, my = hz * 0.34, mr = Math.max(34, Math.min(W, H) * 0.075);
    if (W < 640) { mx = W * 0.85; my = Math.max(150, hz * 0.27); mr = 24; }
    var halo = c.createRadialGradient(mx, my, mr * 0.6, mx, my, mr * 6);
    halo.addColorStop(0, 'rgba(242,200,121,0.22)'); halo.addColorStop(1, 'rgba(242,200,121,0)');
    c.fillStyle = halo; c.fillRect(mx - mr * 6, my - mr * 6, mr * 12, mr * 12);
    c.save(); c.beginPath(); c.arc(mx, my, mr, 0, 6.283); c.clip();
    var mg = c.createLinearGradient(mx - mr, my - mr, mx + mr, my + mr); mg.addColorStop(0, '#f6d48a'); mg.addColorStop(1, '#a8742f');
    c.fillStyle = mg; c.beginPath(); c.rect(mx - mr, my - mr, mr * 2, mr * 2); c.arc(mx + mr * 0.42, my - mr * 0.18, mr * 0.9, 0, 6.283); c.fill('evenodd');
    c.restore();
    c.fillStyle = '#f2c879'; c.globalAlpha = 0.7 + 0.3 * Math.sin(t * 2.1);
    star4(c, mx - mr * 0.3, my - mr * 1.9, mr * 0.32 * (0.9 + 0.1 * Math.sin(t * 2.1)));
    c.globalAlpha = 1;
    // beasts from the game cross the sky: a different one each time, from either side, at different heights
    if (A && !STILL && !flight && age >= nextFlight) flight = newFlight(age);
    if (flight) {
      var u = (age - flight.at) / flight.dur;
      if (u >= 1) { flight = null; nextFlight = age + 7 + Math.random() * 9; }
      else {
        var F = A.flyer(flight.k), fx = flight.dir > 0 ? -0.15 * W + u * W * 1.3 : 1.15 * W - u * W * 1.3;
        var base = flight.band === 'high' ? H * (W < 640 ? 0.17 : 0.13) : flight.band === 'moon' ? my : hz - H * 0.06;
        var fy = base + (u - 0.5) * flight.climb * H + Math.sin(u * 6.28 + flight.wob) * mr * 0.3;
        var dw = Math.max(70, Math.min(W, H) * 0.13) * flight.scale * (F.fw / 190);
        var dh = dw * F.fh / F.fw, fr = Math.floor(t * F.fps) % F.n;
        if (A.ready(F.img)) {
          c.save(); c.translate(fx, fy); c.scale(flight.dir, 1); c.rotate(-flight.climb * 0.6 + Math.sin(u * 6.28 + flight.wob) * 0.05);
          c.filter = flight.k === 'phoenix' ? 'brightness(0.95)' : 'brightness(' + flight.light + ') saturate(0.85)';
          c.drawImage(F.img, (fr % F.cols) * F.fw, Math.floor(fr / F.cols) * F.fh, F.fw, F.fh, -dw / 2, -dh / 2, dw, dh);
          if (A.BREATH[flight.k]) A.breathe(c, flight.br, flight.k, fr, -dw / 2, -dh / 2, dw / 460);
          c.restore();
        }
      }
    }
    c.fillStyle = '#010202';
    for (i = 0; i < ravens.length; i++) { var b = ravens[i]; var px = ((b.x + t * b.v) % 1.3 + 1.3) % 1.3 - 0.15; raven(c, px * W, b.y * H + Math.sin(t * 0.5 + b.ph) * 6, b.s, t * b.fl + b.ph); }
    c.restore();
    // treeline and water
    c.save(); c.translate(0, sc * 0.22);
    c.fillStyle = '#07100f'; c.beginPath(); c.moveTo(0, hz);
    for (i = 0; i < trees.length; i++) c.lineTo(i / (trees.length - 1) * W, hz - trees[i] * H * 0.075);
    c.lineTo(W, hz); c.fill();
    g = c.createLinearGradient(0, hz, 0, H); g.addColorStop(0, '#1a2925'); g.addColorStop(0.4, '#0a1311'); g.addColorStop(1, '#040606');
    c.fillStyle = g; c.fillRect(0, hz, W, H - hz + sc);
    c.fillStyle = '#f2c879';
    for (i = 0; i < 12; i++) { var yy = hz + 4 + i * i * 1.1 + i * 3; if (yy > H) break; var ww = mr * (0.4 + i * 0.2) * (0.8 + 0.2 * Math.sin(t * 0.9 + i * 1.7)); c.globalAlpha = 0.4 - i * 0.03; c.fillRect(mx - ww / 2 + Math.sin(t * 0.6 + i) * 3, yy, ww, 1.4); }
    c.globalAlpha = 1;
    // mist, thick at first, then it parts
    var thick = STILL ? 1 : 1 + Math.max(0, 3.2 - age) * 1.4;
    for (i = 0; i < mists.length; i++) {
      var m = mists[i], cx = (((m.x + t * m.v) % 1.4) + 1.4) % 1.4 - 0.2;
      var rg = c.createRadialGradient(cx * W, m.y * H, 0, cx * W, m.y * H, m.w * W);
      rg.addColorStop(0, 'rgba(170,178,174,' + Math.min(0.5, m.a * thick) + ')'); rg.addColorStop(1, 'rgba(170,178,174,0)');
      c.save(); c.translate(0, m.y * H); c.scale(1, 0.15 * (thick > 1 ? 1 + (thick - 1) * 0.8 : 1)); c.translate(0, -m.y * H);
      c.fillStyle = rg; c.beginPath(); c.arc(cx * W, m.y * H, m.w * W, 0, 6.283); c.fill(); c.restore();
    }
    c.restore();
    // reeds, nearest layer
    c.save(); c.translate(0, sc * 0.08);
    c.strokeStyle = '#010202'; c.fillStyle = '#010202'; c.lineWidth = 1.6; c.lineCap = 'round';
    for (i = 0; i < reeds.length; i++) {
      var q = reeds[i], sway = Math.sin(t * 0.8 + q.ph) * 5 + q.lean * q.h, tx = q.x + sway, ty = H - q.h;
      c.beginPath(); c.moveTo(q.x, H); c.quadraticCurveTo(q.x + sway * 0.2, H - q.h * 0.55, tx, ty); c.stroke();
      if (q.head) { c.beginPath(); c.ellipse(tx, ty + 7, 2.4, 8, sway * 0.01, 0, 6.283); c.fill(); }
    }
    c.restore();
    // fireflies; on a computer they gather where the pointer is
    c.save(); c.globalCompositeOperation = 'lighter';
    if (mouse && performance.now() - mouse.t < 1500 && flies.length < 60 && Math.random() < 0.35)
      flies.push({ x: mouse.x, y: mouse.y, vx: (Math.random() - 0.5) * 0.6, vy: -0.2 - Math.random() * 0.5, ph: Math.random() * 6.28, life: 2.5 });
    for (i = flies.length - 1; i >= 0; i--) {
      var f = flies[i];
      f.x += f.vx + Math.sin(t * 0.9 + f.ph) * 0.35; f.y += f.vy * 0.6 + Math.cos(t * 0.7 + f.ph) * 0.25;
      if (f.life < 1e8) { f.life -= 1 / 60; if (f.life <= 0) { flies.splice(i, 1); continue; } }
      if (f.x < -10) f.x = W + 10; if (f.x > W + 10) f.x = -10; if (f.y < H * 0.3 && f.life > 1e8) f.y = H * 0.95;
      var a = (0.35 + 0.65 * Math.max(0, Math.sin(t * 2 + f.ph))) * Math.min(1, f.life);
      var fg = c.createRadialGradient(f.x, f.y, 0, f.x, f.y, 7); fg.addColorStop(0, 'rgba(242,200,121,' + a + ')'); fg.addColorStop(1, 'rgba(242,200,121,0)');
      c.fillStyle = fg; c.fillRect(f.x - 7, f.y - 7, 14, 14);
    }
    c.restore();
    // vignette so the logo reads
    var vg = c.createRadialGradient(W / 2, H * 0.46, Math.min(W, H) * 0.15, W / 2, H * 0.46, Math.max(W, H) * 0.75);
    vg.addColorStop(0, 'rgba(4,6,6,0.85)'); vg.addColorStop(0.5, 'rgba(4,6,6,0.25)'); vg.addColorStop(1, 'rgba(4,6,6,0.75)');
    c.fillStyle = vg; c.fillRect(0, 0, W, H);
  }
  size();
  var redraw = loop(hero, draw);
  window.addEventListener('resize', function () { size(); redraw(); });
})();

