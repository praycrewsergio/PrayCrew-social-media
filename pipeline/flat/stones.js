// Dec 29 video: "Remembrance stones" (Joshua 4). EN: NLT, ES: RVR1909. Vertical; 16:9 via landscape.js.
const DARK = '#13243a', SAND = '#e9d5b3', RIVER = '#5aa7d6', DUSK = '#3b3a5c';
const MIN = [7, 8, 9, 10, 7, 6, 10, 15, 7, 9, 8];
function DUR(i) {
  const d = Math.max(MIN[i], (typeof DUR_OVERRIDE !== 'undefined' && DUR_OVERRIDE[LANG]) ? DUR_OVERRIDE[LANG][i] : 0);
  return i === MIN.length - 1 && typeof layoutScene !== 'function' ? +(d + 3.53).toFixed(2) : d;
}
function S(i, bg, b) { return { get dur() { return DUR(i); }, bg, build: b }; }
const STONE = ['#cfc6b8', '#bdb3a3', '#d9d1c3', '#b3aa9a', '#c8bfae'];
function stone(cx, cy, rx, ry, k, p) {
  const g = node(p, cx, cy);
  el('ellipse', { cx, cy: cy + ry * 0.18, rx: rx * 1.02, ry: ry * 0.95, fill: 'rgba(0,0,0,0.18)' }, g);
  el('ellipse', { cx, cy, rx, ry, fill: STONE[k % STONE.length] }, g);
  el('ellipse', { cx: cx - rx * 0.25, cy: cy - ry * 0.35, rx: rx * 0.5, ry: ry * 0.32, fill: 'rgba(255,255,255,0.28)' }, g);
  return g;
}
function verse(lines, ref, color, refColor, y0, size, t0 = 0.5) {
  const q = node(null, 540, y0 - 170); text('\u201C', 540, y0 - 90, { size: 220, color: C.mustard }, q); pop(q, t0 - 0.3);
  const g = node(null, 540, y0); text(tx(lines), 540, y0, { size, color, weight: 700, maxW: 960, lh: 1.25 }, g); fadeIn(g, t0, 1.2);
  const r = node(null, 540, 0); text(tx(ref), 540, 0, { size: 42, color: refColor, weight: 800 }, r); fadeIn(r, t0 + 1.6); return r;
}
function setY(r, y) { r.firstChild.setAttribute('y', y); r._st.py = y; }
function glow(x, y, r, col, t0) {
  const g = node(null, x, y); circ(x, y, r, col, g, { opacity: 0.16 }); circ(x, y, r * 0.62, col, g, { opacity: 0.26 }); circ(x, y, r * 0.3, col, g, { opacity: 0.5 });
  pop(g, t0, 0.9); pulse(g, t0 + 0.9, 0.06, 2.2); return g;
}
function nltCredit() {
  if (LANG !== 'en') return;
  const L = typeof LW !== 'undefined', x = L ? LW / 2 : 540, y = L ? LH - 60 : 1820;
  const g = el('g', { opacity: 0.7 }, svg);
  ['Scripture quotations are taken from the Holy Bible, New Living Translation, copyright \u00A91996, 2004, 2015 by Tyndale House Foundation.',
   'Used by permission of Tyndale House Publishers, Carol Stream, Illinois 60188. All rights reserved.'].forEach((s, k) =>
    el('text', { x, y: y + k * 24, 'text-anchor': 'middle', 'font-family': 'Poppins', 'font-weight': 500, 'font-size': L ? 18 : 17, fill: C.white }, g).textContent = s);
}
const LABELS = T(['My job', 'Our home', 'My health', 'Healing', 'The business\nstill standing', 'My family', 'Friends who\nprayed for me', 'Peace in the storm', 'A prayer answered'],
  ['Mi trabajo', 'Nuestro hogar', 'Mi salud', 'Sanidad', 'El negocio\nsigue en pie', 'Mi familia', 'Amigos que\noraron por mí', 'Paz en la tormenta', 'Una oración contestada']);
// the pile: salvation at the base, then the year's stones
function pile(t0, step, labelled) {
  const base = node(null, 540, 1660); stone(540, 1660, 320, 100, 0, base);
  const cr = el('g', {}, base); rect(528, 1600, 24, 120, 6, '#8d8474', cr); rect(490, 1630, 100, 22, 6, '#8d8474', cr);
  pop(base, t0 < 0 ? 0 : 0.3);
  const L = tx(LABELS), rows = [[0, 1], [2, 3], [4, 5], [6], [7], [8]];
  let k = 0;
  rows.forEach((row, r) => row.forEach((idx, j) => {
    const n = row.length, rx = n === 2 ? 215 : 255 - (r - 3) * 12, cx = n === 2 ? 540 + (j ? 1 : -1) * 220 : 540 + (r % 2 ? 18 : -18), cy = 1480 - r * 178;
    const g = node(null, cx, cy); stone(cx, cy, rx, 86, idx + 1, g);
    if (labelled) text(L[idx], cx, cy + (L[idx].includes('\n') ? -4 : 14), { size: 40, weight: 700, color: C.ink, maxW: rx * 1.75, lh: 1.05 }, g);
    if (t0 >= 0) { const t = t0 + idx * step; A(g, t, 0.55, (s, p) => { const e = ease.out(p); s.ty -= 260 * (1 - e); s.o *= p > 0 ? Math.min(1, p * 3) : 0; }); }
    k++;
  }));
}

// twelve men: short or curly hair only, some with beards
const MEN = [[0,1,0,'short',1],[2,2,1,'curly',1],[4,3,2,'short',1],[3,2,3,'curly',1],[1,0,6,'short',1],[5,5,7,'short',1],
  [0,3,1,'curly',1],[2,0,0,'short',1],[1,5,3,'curly',1],[4,1,6,'short',1],[3,2,2,'short',1],[5,0,7,'curly',1]]
  .map(([skin,hair,shirt,style,b]) => ({ skin, hair, shirt, style, beard: !!b }));
function beard(x, y, s, col, p) {
  const S = v => v * s;
  path(`M${x - S(58)} ${y - S(200)} Q${x - S(62)} ${y - S(122)} ${x} ${y - S(116)} Q${x + S(62)} ${y - S(122)} ${x + S(58)} ${y - S(200)} Q${x + S(44)} ${y - S(160)} ${x + S(24)} ${y - S(156)} Q${x} ${y - S(170)} ${x - S(24)} ${y - S(156)} Q${x - S(44)} ${y - S(160)} ${x - S(58)} ${y - S(200)} Z`, col, p);
  path(`M${x - S(14)} ${y - S(150)} Q${x} ${y - S(141)} ${x + S(14)} ${y - S(150)}`, 'none', p, { stroke: '#f3e6d8', 'stroke-width': S(5), 'stroke-linecap': 'round' });
}
const SCENES = [
  // 0 – look back and give thanks
  S(0, C.cream, function () {
    cap(T('A time to look back\nand thank God', 'Un tiempo para mirar atrás\ny darle gracias a Dios'), false, 270, 76);
    glow(540, 1080, 300, C.mustard, 0.4);
    const hills = node(null, 540, 1500); path('M0 1420 Q300 1260 560 1400 T1080 1360 L1080 1920 L0 1920 Z', '#d8c39d', hills); path('M0 1560 Q420 1420 760 1540 T1080 1500 L1080 1920 L0 1920 Z', '#c9ae80', hills); fadeIn(hills, 0.2);
    hearts([[200, 760], [880, 700], [300, 1250], [800, 1230]], 2.2);
  }),
  // 1 – the Jordan stops
  S(1, C.sky, function () {
    cap(T('God stopped the Jordan River', 'Dios detuvo el río Jordán'), false, 240, 70);
    const bank = node(null, 540, 1100); rect(0, 560, 1080, 1100, 0, SAND, bank); rect(0, 900, 1080, 400, 0, '#cdb48a', bank); fadeIn(bank, 0.1);
    const w = node(null, 540, 1100); rect(0, 900, 1080, 400, 0, RIVER, w); [0, 1, 2].forEach(k => rect(80 + k * 330, 990 + k * 90, 200, 14, 7, '#8fc6e8', w));
    A(w, 1.6, 1.6, (s, p) => { s.o *= 1 - ease.inout(p); });
    const wall = node(null, 30, 1100); rect(0, 880, 70, 440, 20, '#3f8fc4', wall); A(wall, 1.6, 1.2, (s, p) => { s.o *= ease.out(p); });
    const ark = node(null, 540, 1100); rect(470, 1060, 140, 80, 10, C.mustard, ark); rect(420, 1130, 240, 12, 6, '#8a6a2a', ark); rect(420, 1070, 240, 12, 6, '#8a6a2a', ark); pop(ark, 2.6);
    for (let k = 0; k < 14; k++) { const x = 120 + (k % 7) * 140, g = node(null, x, 1560); circ(x, 1560, 26, SHIRTS[k % 8], g); circ(x, 1515, 18, SKINS[k % 6], g);
      A(g, 3.0 + (k % 7) * 0.12 + Math.floor(k / 7) * 0.5, 3.4, (s, p) => { s.ty -= 900 * ease.inout(p); }); }
    say(T('…and the whole nation crossed\non dry ground.', '…y todo el pueblo cruzó en seco.'), 1780, 3.2, C.navy, 48);
  }),
  // 2 – twelve men, twelve stones
  S(2, SAND, function () {
    cap(T('"Take twelve stones from\nthe middle of the river."', '"Tomen doce piedras\nde en medio del río."'), false, 260, 66);
    for (let k = 0; k < 12; k++) { const c = k % 4, r = Math.floor(k / 4), x = 210 + c * 220, y = 900 + r * 300;
      const g = node(null, x, y); const L = MEN[k]; person(x, y, 0.62, L, g); if (L.beard) beard(x, y, 0.62, HAIRS[L.hair], g); stone(x + 34, y - 150, 52, 32, k, g); slide(g, 0.6 + k * 0.16, 0, 120, 0.7); }
  }),
  // 3 – Joshua 4:6–7
  S(3, DARK, function () {
    const r = verse(T('In the future your children\nwill ask you, \u2018What do these\nstones mean?\u2019 Then you can\ntell them, \u2018They remind us\nthat the Jordan River\nstopped flowing.\u2019\u201D',
      '¿Qué os significan\nestas piedras? Les\nresponderéis: Que las aguas\ndel Jordán fueron partidas\ndelante del arca del pacto\nde Jehová.\u201D'), T('Joshua 4:6–7 (NLT)', 'Josué 4:6–7 (RVR1909)'), C.white, C.mustard, 660, 62);
    setY(r, 1300);
  }),
  // 4 – the memorial
  S(4, DUSK, function () {
    cap(T('A memorial,\nso they would never forget', 'Un memorial,\npara que nunca olvidaran'), true, 270, 68);
    const ground = node(null, 540, 1500); path('M60 1520 Q540 1300 1020 1520 L1020 1560 L60 1560 Z', '#2c2b45', ground); fadeIn(ground, 0.1);
    const pts = [[-180, 0], [-60, 0], [60, 0], [180, 0], [-120, -95], [0, -95], [120, -95], [-60, -185], [60, -185], [0, -270], [-150, -45], [150, -45]];
    pts.slice(0, 10).forEach(([dx, dy], k) => { const g = node(null, 540 + dx, 1330 + dy); stone(540 + dx, 1330 + dy, 70, 46, k, g);
      A(g, 0.5 + k * 0.22, 0.45, (s, p) => { s.ty -= 200 * (1 - ease.out(p)); s.o *= p > 0 ? 1 : 0; }); });
    const kid = person(860, 1420, 0.7, 2); slide(kid, 2.8, 60, 0, 0.8);
    star(200, 620, 16, C.mustard); star(880, 560, 12, C.mustard); star(760, 760, 10, C.mustard);
  }),
  // 5 – our own pile
  S(5, C.cream, function () {
    cap(T('As this year ends,\nlet\'s build our own\npile of stones.', 'Al terminar este año,\nlevantemos nuestro propio\nmontón de piedras.'), false, 300, 72);
    const m = node(null, 540, 1500); path('M120 1720 Q540 1380 960 1720 Z', '#9fbf8a', m); path('M220 1720 Q540 1470 860 1720 Z', '#b6d1a0', m); fadeIn(m, 0.4);
  }),
  // 6 – salvation, the first and biggest stone
  S(6, DARK, function () {
    cap(T('The first stone,\nand the biggest:', 'La primera piedra,\ny la más grande:'), true, 250, 70);
    glow(540, 1080, 420, C.mustard, 0.6);
    const g = node(null, 540, 1080); stone(540, 1080, 330, 190, 0, g);
    rect(512, 940, 56, 280, 10, C.white, g); rect(430, 1010, 220, 50, 10, C.white, g); pop(g, 0.8, 0.8);
    const lab = node(null, 540, 1420); text(T('Salvation', 'La salvación')[LANG], 540, 1440, { size: 96, color: C.mustard }, lab); pop(lab, 1.8);
    say(T('Everything else comes second.', 'Todo lo demás viene después.'), 1640, 5.0, C.white, 50);
  }),
  // 7 – the pile grows: thank you, God
  S(7, C.sky, function () {
    cap(T('Thank you, God…', 'Gracias, Dios…'), false, 230, 80);
    pile(1.0, 1.3, true);
  }),
  // 8 – your pile
  S(8, C.cream, function () {
    cap(T('What would you put on\nyour pile this year?', '¿Qué pondrías tú en\ntu montón este año?'), false, 250, 72);
    pile(-1, 0, true);
    hearts([[150, 700], [930, 650]], 1.0);
  }),
  // 9 – Joshua 4:24
  S(9, DARK, function () {
    glow(540, 860, 420, C.mustard, 0.2);
    const r = verse(T('He did this so all the nations\nof the earth might know that\nthe LORD\u2019s hand is powerful,\nand so you might fear\nthe LORD your God forever.\u201D',
      'Para que todos los pueblos\nde la tierra conozcan\nla mano de Jehová, que es fuerte;\npara que temáis a Jehová\nvuestro Dios todos los días.\u201D'), T('Joshua 4:24 (NLT)', 'Josué 4:24 (RVR1909)'), C.white, C.mustard, 700, 60);
    setY(r, 1230);
  }),
  // 10 – thank you, God
  S(10, C.navy, function () {
    cap(T('Thank you, God,\nfor everything You did\nthis year.', 'Gracias, Dios,\npor todo lo que hiciste\neste año.'), true, 280, 76);
    say(T('Share one stone from your year\nin the comments.', 'Comparte una piedra de tu año\nen los comentarios.'), 700, 1.8, C.mustard, 48);
    logoBlock(1130, 2.6, 1.1);
    hearts([[200, 950], [880, 930], [240, 1560], [840, 1600]], 3.0);
    nltCredit();
  }),
];
const V = build(SCENES);
function buildScene(i, l) { return V.buildScene(i, l); }
function sceneCount() { return V.sceneCount(); }
