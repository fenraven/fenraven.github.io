/* Ashen Dynasty page: the dragon showcase, crystal shards behind the bands and the chronicle toy. Needs /assets/site.js and art.js. */
/* ---------- the beasts ---------- */
(function () {
  var A = FenArt, ELDERS = A.ELDERS, ready = A.ready, breathe = A.breathe, newBreather = A.newBreather, elderArt = A.elderArt;
  var PHX = A.flyer('phoenix').img;
  var cv = document.getElementById('beast'), S;
  var B = {
    storm: { name: 'Tempest Drake', epi: 'Lair: the Thunder Spire', label: 'The elder Tempest Drake in flight, wreathed in blue lightning.',
      text: 'Lightning runs in its veins and crackles from its jaws when it roars. As an elder it flies inside its own storm, and its breath is a living bolt.',
      fact: '<b>Elder aura:</b> blue lightning. Grown, it carries its rider above the clouds.' },
    ember: { name: 'Emberwing Drake', epi: 'Lair: the Ember Lair', label: 'The elder Emberwing Drake in flight, wrapped in orange flame.',
      text: 'A lean crimson drake whose belly glows like cooling lava and whose jaws never stop smoking. The elder burns so hot the air shimmers around its wings.',
      fact: '<b>Elder aura:</b> roaring flame. Its fire turns castle gates to ash.' },
    obsidian: { name: 'Obsidian Ravager', epi: 'Lair: the Obsidian Caldera', label: 'The elder Obsidian Ravager in flight, armoured in violet crystal.',
      text: 'Armoured in volcanic glass, with violet crystal spikes along its spine and tail. Born in the fire under the mountain, it is almost impossible to wound.',
      fact: '<b>Elder aura:</b> violet crystal fire. One of the eggs a Founder can choose.' },
    bone: { name: 'Gravebone Wyrm', epi: 'Lair: the Wyrm Barrow', label: 'The elder Gravebone Wyrm in flight, its bones bound in green soul-fire.',
      text: 'A dragon that would not stay dead. Bare bones bound together by green soul-fire that burns in its ribs and eyes, and blazes brighter with every year.',
      fact: '<b>Elder aura:</b> green soul-fire. One of the eggs a Founder can choose.' },
    lung: { name: 'Crimson Goldwing', epi: 'Lair: the Cloud Shrine', label: 'The elder Crimson Goldwing in flight, golden wings trailing jade light.',
      text: 'A crimson drake with wings of beaten gold, kept by the priests of the Cloud Shrine. As an elder it trails a jade light across the sky.',
      fact: '<b>Elder aura:</b> jade spirit-light. One of the eggs a Founder can choose.' },
    king: { name: 'The Dragon King', epi: 'Lair: the Ashen Crown', label: 'The elder Dragon King in flight, crowned in golden fire.',
      text: 'The oldest and mightiest dragon alive. Its horns are its crown, and no household can face it alone. Those who raise one rule the sky.',
      fact: '<b>Elder aura:</b> royal gold. Its egg is the prize of the Sovereign of the World.' },
    ancient: { name: 'Ancient Bloodwyrm', epi: 'Lair: unknown', label: 'The elder Ancient Bloodwyrm in flight, black hide cracked with blood-red fire.',
      text: 'Black as old ash, with blood-red fire pulsing through every crack in its hide. No one knows where its kind nest. Your father found one egg, and left it to you.',
      fact: '<b>Elder aura:</b> blood-red fire. Every reign begins with its egg.' },
    phoenix: { name: 'Aurelion, the Undying Phoenix', epi: 'Chooses its own roost', label: 'Aurelion the phoenix in flight, its feathers burning gold and red.',
      text: 'The rarest beast in the realm. It cannot be hunted, tamed or ridden: it comes only to a just ruler and leaves a tyrant. Once in each generation, a fallen ruler or heir of its house rises again from the phoenix fire.',
      fact: '<b>Legendary.</b> Its tears heal the wounded, and where it nests winter cannot stop the harvest.' }
  };
  var THEME = {
    storm:    { a: '#0f2350', b: '#02040a', glow: 'rgba(60,170,255,', mote: [150, 210, 255] },
    ember:    { a: '#4a1406', b: '#080201', glow: 'rgba(255,120,20,', mote: [255, 170, 60] },
    obsidian: { a: '#2a1050', b: '#050209', glow: 'rgba(176,70,255,', mote: [210, 150, 255] },
    bone:     { a: '#0f3318', b: '#030605', glow: 'rgba(70,230,90,', mote: [130, 255, 140] },
    lung:     { a: '#0d3a3a', b: '#020707', glow: 'rgba(80,226,206,', mote: [150, 245, 225] },
    king:     { a: '#3d2a06', b: '#070501', glow: 'rgba(255,196,40,', mote: [255, 220, 110] },
    ancient:  { a: '#3a0508', b: '#070101', glow: 'rgba(232,22,30,', mote: [255, 90, 70] },
    phoenix:  { a: '#47300c', b: '#060301', glow: 'rgba(255,200,110,', mote: [255, 190, 90] }
  };
  var br = newBreather(), cur = 'storm', since = 0, parts = [], bolt = null, nextBolt = 1.2;
  function size() { S = fit(cv); }
  function set(k) {
    cur = k; since = performance.now() / 1000; parts = []; bolt = null; nextBolt = 1.2; br = newBreather(); br.on = true;
    var d = B[k];
    document.getElementById('l-name').textContent = d.name;
    document.getElementById('l-epi').textContent = d.epi;
    document.getElementById('l-text').textContent = d.text;
    document.getElementById('l-fact').innerHTML = d.fact;
    cv.setAttribute('aria-label', d.label);
    document.querySelectorAll('.tab').forEach(function (b) {
      var on = b.dataset.k === k; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1;
      if (on) document.getElementById('lore').setAttribute('aria-labelledby', b.id);
    });
    if (STILL) { var im = k === 'phoenix' ? PHX : elderArt(k); if (ready(im)) draw(4); else im.addEventListener('load', function () { draw(4); }, { once: true }); }
  }
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  tabs.forEach(function (b, i) {
    b.addEventListener('click', function () { set(b.dataset.k); });
    b.addEventListener('keydown', function (e) {
      var j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
      if (j === null) return; e.preventDefault(); j = (j + tabs.length) % tabs.length; tabs[j].focus(); set(tabs[j].dataset.k);
    });
  });
  function draw(t) {
    var c = S.c, W = S.w, H = S.h, k = cur, th = THEME[k], age = STILL ? 3 : performance.now() / 1000 - since;
    var fade = Math.min(1, age / 0.5), i, p;
    c.clearRect(0, 0, W, H);
    var g = c.createRadialGradient(W * 0.5, H * 0.45, 10, W * 0.5, H * 0.5, Math.max(W, H) * 0.75);
    g.addColorStop(0, th.a); g.addColorStop(1, th.b); c.fillStyle = g; c.fillRect(0, 0, W, H);
    // pulsing glow behind the beast
    var pulse = 0.5 + 0.5 * Math.sin(t * 2);
    var gl = c.createRadialGradient(W * 0.5, H * 0.5, 0, W * 0.5, H * 0.5, Math.min(W, H) * 0.6);
    gl.addColorStop(0, th.glow + (0.18 + pulse * 0.12) + ')'); gl.addColorStop(1, th.glow + '0)');
    c.fillStyle = gl; c.fillRect(0, 0, W, H);
    // lightning for the storm drake
    var flash = 0;
    if (k === 'storm') {
      if (!STILL && age > nextBolt) {
        nextBolt = age + 1.8 + Math.random() * 2.4;
        var bx = W * (0.1 + Math.random() * 0.8), pts = [[bx, 0]];
        while (pts[pts.length - 1][1] < H * (0.5 + Math.random() * 0.5)) { var lp = pts[pts.length - 1]; pts.push([lp[0] + (Math.random() - 0.5) * W * 0.09, lp[1] + H * (0.05 + Math.random() * 0.07)]); }
        bolt = { pts: pts, at: age };
      }
      flash = bolt ? Math.max(0, 1 - (age - bolt.at) / 0.35) : 0;
      if (flash > 0) {
        c.fillStyle = 'rgba(150,190,255,' + flash * 0.22 + ')'; c.fillRect(0, 0, W, H);
        c.strokeStyle = 'rgba(225,238,255,' + flash + ')'; c.lineWidth = 2; c.shadowColor = '#7fb0ff'; c.shadowBlur = 18;
        c.beginPath(); bolt.pts.forEach(function (q, j) { j ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]); }); c.stroke(); c.shadowBlur = 0;
      }
    }
    // drifting motes in the beast's own colour
    if (!STILL && Math.random() < 0.45) parts.push({ x: Math.random() * W, y: H + 4, vx: (Math.random() - 0.5) * 0.4, vy: -0.4 - Math.random() * 0.9, r: 0.8 + Math.random() * 2, l: 1 });
    c.save(); c.globalCompositeOperation = 'lighter';
    for (i = parts.length - 1; i >= 0; i--) {
      p = parts[i]; p.x += p.vx + Math.sin(t * 2 + i) * 0.25; p.y += p.vy; p.l -= 0.004;
      if (p.l <= 0 || p.y < -5) { parts.splice(i, 1); continue; }
      c.fillStyle = 'rgba(' + th.mote[0] + ',' + th.mote[1] + ',' + th.mote[2] + ',' + p.l * 0.8 + ')';
      c.beginPath(); c.arc(p.x, p.y, p.r, 0, 6.283); c.fill();
    }
    c.restore();
    // the beast itself
    c.save(); c.globalAlpha = fade;
    if (k === 'phoenix') {
      if (ready(PHX)) {
        var fr = Math.floor(t * 9.61) % 8, pw = Math.min(W * 0.72, H * 0.86 * 206 / 200), ph = pw * 200 / 206;
        c.translate(W / 2, H / 2 + Math.sin(t * 1.4) * H * 0.03);
        c.shadowColor = 'rgba(255,190,90,0.7)'; c.shadowBlur = 30;
        c.drawImage(PHX, fr * 206, 0, 206, 200, -pw / 2, -ph / 2, pw, ph);
      }
    } else {
      var im = elderArt(k), fh = ELDERS[k];
      if (ready(im)) {
        var ef = Math.floor(t * 7.14) % 20, ih = Math.min(H * 1.22, W * 1.12 * fh / 460), iw = ih * 460 / fh;
        c.translate(W / 2, H / 2 + Math.sin(t * 1.1) * H * 0.02);
        c.drawImage(im, (ef % 8) * 460, Math.floor(ef / 8) * fh, 460, fh, -iw / 2, -ih / 2, iw, ih);
        breathe(c, br, k, ef, -iw / 2, -ih / 2, iw / 460);
        if (flash > 0) { c.globalCompositeOperation = 'lighter'; c.globalAlpha = flash * 0.3; c.drawImage(im, (ef % 8) * 460, Math.floor(ef / 8) * fh, 460, fh, -iw / 2, -ih / 2, iw, ih); }
      }
    }
    c.restore();
  }
  size();
  var redraw = loop(cv, draw);
  [elderArt('storm'), PHX].forEach(function (im) { im.addEventListener('load', function () { if (STILL) redraw(); }); });
  window.addEventListener('resize', function () { size(); redraw(); });
})();

/* ---------- crystal shards falling through the violet glow, as on the feature graphic ---------- */
document.querySelectorAll('canvas.shards').forEach(function (cv) {
  var S, bits = [];
  function size() { S = fit(cv); }
  function draw(t) {
    var c = S.c, W = S.w, H = S.h;
    c.clearRect(0, 0, W, H);
    if (STILL && t !== 4) return;
    var want = Math.min(46, W / 26);
    while (bits.length < want) bits.push({ x: Math.random() * W, y: Math.random() * H, vy: 0.12 + Math.random() * 0.35, r: 1.6 + Math.random() * 3.2, ph: Math.random() * 6.28 });
    for (var i = 0; i < bits.length; i++) {
      var b = bits[i];
      if (!STILL) { b.y += b.vy; b.x += Math.sin(t * 0.6 + b.ph) * 0.12; }
      if (b.y > H + 10) { b.y = -10; b.x = Math.random() * W; }
      var a = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(t * 1.7 + b.ph));
      c.fillStyle = 'rgba(168,112,216,' + a.toFixed(3) + ')';
      c.beginPath(); c.moveTo(b.x, b.y - b.r * 1.6); c.lineTo(b.x + b.r * 0.7, b.y); c.lineTo(b.x, b.y + b.r * 1.6); c.lineTo(b.x - b.r * 0.7, b.y); c.closePath(); c.fill();
    }
  }
  size();
  var redraw = loop(cv, draw);
  window.addEventListener('resize', function () { size(); redraw(); });
});

/* ---------- the chronicle ---------- */
(function () {
  var names = ['Aldric', 'Maren', 'Isolde', 'Corvin', 'Thessa', 'Edmar', 'Rowena', 'Halden', 'Sybil', 'Oswin', 'Brannoc', 'Elira', 'Garrick', 'Ysolt'];
  var traits = ['the Builder', 'the Steward', 'the Warrior', 'the Strategist', 'the Pious', 'the Charmer', 'the Diplomat', 'the Farmer'];
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function fate() { return 52 + Math.floor(Math.random() * 26); }
  var year = 1, gen = 1, ruler = { name: 'You', age: 24, fate: fate() }, heir = null;
  var log = [['Year 1', 'Your father dies aged 61. You are crowned, and inherit his dragon egg.']];
  var elR = document.getElementById('c-ruler'), elA = document.getElementById('c-age'), elG = document.getElementById('c-gen'),
      elL = document.getElementById('c-log'), crown = document.getElementById('c-crown');
  function show() {
    elR.textContent = ruler.name; elA.textContent = ruler.age; elG.textContent = gen;
    elL.textContent = '';
    log.slice(0, 5).forEach(function (e) {
      var li = document.createElement('li'), a = document.createElement('span'), b = document.createElement('span');
      a.textContent = e[0]; b.textContent = e[1]; li.appendChild(a); li.appendChild(b); elL.appendChild(li);
    });
  }
  document.getElementById('c-go').addEventListener('click', function () {
    var yrs = 5 + Math.floor(Math.random() * 8);
    year += yrs; ruler.age += yrs; if (heir) heir.age += yrs;
    var stamp = 'Year ' + year;
    if (!heir) {
      heir = { name: pick(names), age: Math.floor(Math.random() * yrs), trait: pick(traits) };
      log.unshift([stamp, 'An heir is born to the house: ' + heir.name + '.']);
    } else if (ruler.age >= ruler.fate && heir.age >= 16) {
      var who = ruler.name === 'You' ? 'You die' : ruler.name + ' dies';
      log.unshift([stamp, who + ' aged ' + ruler.age + '. ' + heir.name + ' ' + heir.trait + ' is crowned.']);
      ruler = { name: heir.name, age: heir.age, fate: Math.max(heir.age + 12, fate()) };
      heir = null; gen += 1;
      crown.classList.remove('pass'); void crown.offsetWidth; crown.classList.add('pass');
    } else if (heir.age >= 16 && !heir.grown) {
      heir.grown = true;
      log.unshift([stamp, heir.name + ' comes of age and is known as ' + heir.trait + '.']);
    } else {
      log.unshift([stamp, pick(['A dragon of the house reaches its final form.', 'A neighbouring lord swears fealty.', 'A siege ends in surrender. A new fief is yours.', 'The harvest is rich and the treasury fills.', 'A phoenix is seen over the estate.'])]);
    }
    show();
  });
  show();
})();

/* ---------- events ---------- */
document.querySelectorAll('.tab').forEach(function (b) { b.addEventListener('click', function () { track('view_beast', { beast: b.dataset.k }); }); });
(function () {
  var years = 0;
  document.getElementById('c-go').addEventListener('click', function () { years++; if (years === 1 || years % 5 === 0) track('let_years_pass', { presses: years }); });
})();
