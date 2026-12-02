/* Ashen Dynasty dragon art: sprite sheets from the game, loaded only when a dragon is about to be drawn.
   Used by this game's page and by the studio home page hero. Paths are relative to this file. */
(function () {
  var here = (document.currentScript && document.currentScript.src) || location.href;
  var base = here.replace(/[^\/]*$/, '') + 'assets/';
  /* elder flight sheets from the game: 20 frames, 8 columns, 460 px wide frames with room for the aura */
  var ELDERS = { storm: 412, ember: 432, obsidian: 420, bone: 410, lung: 440, king: 428, ancient: 426 };
  /* elder breath: its own small sheet, one picture per flight frame at a fixed spot */
  var BREATH = {"ember":{"x":365,"y":178,"w":78,"h":52,"down":[0.0,0.0,0.55,1.0,1.0,1.0,0.8,0.45,0.2,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0]},"king":{"x":347,"y":185,"w":74,"h":46,"down":[0.0,0.0,0.55,1.0,1.0,1.0,0.8,0.45,0.2,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0]},"obsidian":{"x":360,"y":195,"w":70,"h":54,"down":[0.0,0.0,0.55,1.0,1.0,1.0,0.8,0.45,0.2,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0]},"storm":{"x":352,"y":176,"w":72,"h":56,"down":[0.0,0.0,0.55,1.0,1.0,1.0,1.0,0.8,0.45,0.2,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0]},"bone":{"x":375,"y":173,"w":74,"h":60,"down":[0.0,0.0,0.55,1.0,1.0,1.0,1.0,0.8,0.45,0.2,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0]},"lung":{"x":291,"y":130,"w":96,"h":36,"down":[0.0,0.0,0.55,1.0,1.0,0.8,0.45,0.2,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0]},"ancient":{"x":373,"y":185,"w":72,"h":60,"down":[0.0,0.0,0.55,1.0,1.0,1.0,1.0,0.8,0.45,0.2,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0,0.0]}};
  /* small flight sheets for the sky: frame size, frame count, columns, frames per second */
  var FLYERS = { phoenix: { fw: 206, fh: 216, n: 8, cols: 8, fps: 9.61, src: base + 'fly-phoenix.webp' } };
  Object.keys(ELDERS).forEach(function (k) { FLYERS[k] = { fw: 230, fh: ELDERS[k] / 2, n: 20, cols: 8, fps: 7.14, src: base + 'fly-elder-' + k + '.webp' }; });
  var cache = {};
  function img(src) {
    if (!cache[src]) { var im = new Image(); im.decoding = 'async'; im.src = src; cache[src] = im; }
    return cache[src];
  }
  function ready(im) { return im.complete && im.naturalWidth > 0; }
  function breathImg(k) { return BREATH[k] ? img(base + 'breath-' + k + '.webp') : null; }
  /* a dragon's small flight sheet (and its breath), fetched on first use */
  function flyer(k) { var F = FLYERS[k]; if (!F.img) { F.img = img(F.src); breathImg(k); } return F; }
  /* full-size sheet for the showcase, fetched on first use */
  function elderArt(k) { breathImg(k); return img(base + 'elder-' + k + '.webp'); }
  /* shown only on some downstrokes (never three beats in a row, never more than two quiet beats) */
  function newBreather() { return { last: -1, on: Math.random() < 0.5, streak: 0, gap: 0 }; }
  function breathe(c, st, k, f, x0, y0, s) {   /* frame f of dragon k drawn at x0,y0, s pixels per sheet pixel */
    var B = BREATH[k], im = breathImg(k);
    if (!B || !ready(im)) return;
    if (f < st.last) {
      if (st.on) { st.streak++; st.gap = 0; st.on = st.streak < 3 && Math.random() < 0.45; }
      else { st.gap++; st.streak = 0; st.on = st.gap >= 2 || Math.random() < 0.5; }
    }
    st.last = f;
    var w = st.on ? B.down[f] : 0;
    if (w < 0.01) return;
    var a = c.globalAlpha; c.globalAlpha = a * w;
    c.drawImage(im, f * B.w, 0, B.w, B.h, x0 + B.x * s, y0 + B.y * s, B.w * s, B.h * s);
    c.globalAlpha = a;
  }
  window.FenArt = { ELDERS: ELDERS, BREATH: BREATH, FLYERS: FLYERS, flyer: flyer, elderArt: elderArt, ready: ready, newBreather: newBreather, breathe: breathe };
})();
