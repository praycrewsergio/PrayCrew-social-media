// Landscape override: close with the series line, like every other episode.
SCENES[SCENES.length - 1] = Object.assign({}, SCENES[SCENES.length - 1], { bg: C.navy, build(lang) {
  const L = lang === 'es';
  const tg = node(null, 540, 120), s = L ? 'Construyendo una cultura de oración intencional' : 'Building a culture of intentional prayer', w = s.length * 30 * 0.56 + 80;
  rect(540 - w / 2, 120 - 32, w, 64, 32, C.mustard, tg); text(s, 540, 120, { size: 30, weight: 700, color: C.navy, middle: true }, tg); pop(tg, 0.05);
  title(L ? 'La oración intencional significa\nque creemos junto con ellos.' : 'Intentional prayer means\nwe believe with them.', 640, { size: 84, color: C.white }, 0.3);
  const ic = node(null, 540, 1160); el('image', { href: 'media/logo_icon.png', x: 430, y: 1050, width: 220, height: 220 }, ic); pop(ic, 1.6, 0.6);
  const wm = node(null, 540, 1360); text('PrayCrew', 540, 1380, { size: 88, color: C.white }, wm); slide(wm, 2.0, 0, 40);
  [[170, 1150], [910, 1130], [200, 1650], [880, 1680]].forEach(([x, y], k) => { const h = heart(x, y, 0.5, [C.coral, C.mustard, C.mint, C.lav][k]); pop(h, 2.2 + k * 0.15); float(h, 8, 2.4, k * .3); });
} });
