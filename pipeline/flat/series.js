// Shared building blocks for the "Building a culture of intentional prayer" 2D series (loaded after flat.js).
const T = (en, es) => ({ en, es });
const WINB = { x: 240, y: 520, w: 600, h: 1220 };
const PORTAL = { image: 'media/portal.png', zoom: [[0, 0, 1657, 936], [0, 60, 1100, 621]], win: { x: 100, y: 760, w: 880, h: 496 }, radius: 12 };
const SERIES = T('Building a culture of intentional prayer', 'Construyendo una cultura de oración intencional');
const TAGLINE = T('Intentional prayer means\nwe believe with them.', 'La oración intencional significa\nque creemos junto con ellos.');
// recurring cast (fictional)
const DANIEL = { skin: 1, hair: 2, shirt: 1, style: 'short' };
const MARIA = { skin: 2, hair: 0, shirt: 0, style: 'long' };
const JOHNNY = { skin: 4, hair: 4, shirt: 6, style: 'short' };
const ELENA = { skin: 5, hair: 5, shirt: 5, style: 'long' };
const CARLOS = { skin: 3, hair: 2, shirt: 3, style: 'curly' };
const YMOM = { skin: 0, hair: 3, shirt: 7, style: 'bun' };
const W1 = { skin: 0, hair: 1, shirt: 2, style: 'bun' }, W2 = { skin: 3, hair: 2, shirt: 4, style: 'short' }, W3 = { skin: 4, hair: 1, shirt: 7, style: 'long' }, W4 = { skin: 1, hair: 0, shirt: 3, style: 'short' };
const TEAM = [MARIA, W1, W2, W3, W4];
let LANG = 'en';
const tx = o => (typeof o === 'string' ? o : o[LANG]);

// ---------- text ----------
function cap(o, dark = false, y = 250, size = 70, t0 = 0.1) { return title(tx(o), y, { size, color: dark ? C.white : C.navy }, t0); }
function say(o, y, t0, color = C.navy, size = 52, weight = 700, maxW = 960) {
  const g = node(null, 540, y); text(tx(o), 540, y, { size, color, weight, maxW }, g); slide(g, t0, 0, 40); return g;
}
function pill(x, y, str, fill, t0, color = C.white, size = 40) {
  const g = node(null, x, y); const w = str.length * size * 0.56 + 80, h = size * 2.1;
  rect(x - w / 2, y - h / 2, w, h, h / 2, fill, g); text(str, x, y, { size, weight: 700, color, middle: true, maxW: w - 40 }, g);
  pop(g, t0); return g;
}
function seriesTag(dark = false, t0 = 0.05) { return pill(540, 120, tx(SERIES), dark ? C.mustard : C.navy, t0, dark ? C.navy : C.white, 30); }
// ---------- people ----------
function named(look, x, y, s, name, t0, color = C.navy) {
  const p = person(x, y, s, look); slide(p, t0, 0, 100, 0.5);
  if (name) { const g = node(null, x, y + 50); text(name, x, y + 60, { size: 40 * Math.max(0.8, s), color }, g); fadeIn(g, t0 + 0.3); }
  return p;
}
function crowd(x0, y0, cols, rows, gap, t0, step = 0.03) {
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const x = x0 + c * gap + (r % 2) * gap / 2, y = y0 + r * gap * 0.9, k = r * cols + c, g = node(null, x, y);
    circ(x, y + gap * 0.22, gap * 0.3, SHIRTS[k % 8], g); circ(x, y - gap * 0.14, gap * 0.22, SKINS[k % 6], g); slide(g, t0 + k * step, 0, 50, 0.4);
  }
}
// ---------- cards & icons ----------
function reqCard(x, y, w, body, t0, o = {}) {
  const h = o.h || 230, g = node(null, x + w / 2, y + h / 2);
  rect(x, y, w, h, 32, o.fill || C.white, g); rect(x, y, 14, h, 7, o.bar || C.coral, g);
  text(tx(o.head || T('Prayer request', 'Petición de oración')), x + 50, y + 62, { size: 32, color: o.bar || C.coral, anchor: 'start', maxW: w - 80 }, g);
  text(tx(body), x + 50, y + 130, { size: o.size || 40, weight: 600, color: C.ink, anchor: 'start', maxW: w - 90 }, g);
  if (t0 != null) slide(g, t0, 0, 80, 0.5);
  return g;
}
function xMark(x, y, s, t0) { const g = node(null, x, y); circ(x, y, 40 * s, C.coral, g); path(`M${x - 16 * s} ${y - 16 * s} L${x + 16 * s} ${y + 16 * s} M${x + 16 * s} ${y - 16 * s} L${x - 16 * s} ${y + 16 * s}`, 'none', g, { stroke: C.white, 'stroke-width': 9 * s, 'stroke-linecap': 'round' }); pop(g, t0); return g; }
function vMark(x, y, s, t0) { const g = node(null, x, y); circ(x, y, 40 * s, C.mint, g); path(`M${x - 18 * s} ${y} L${x - 4 * s} ${y + 15 * s} L${x + 20 * s} ${y - 15 * s}`, 'none', g, { stroke: C.white, 'stroke-width': 9 * s, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); pop(g, t0); return g; }
function listRow(y, ok, str, t0, x0 = 120, size = 44, color = C.ink) {
  (ok ? vMark : xMark)(x0 + 40, y, 0.9, t0);
  const g = node(null, x0 + 110, y); text(tx(str), x0 + 110, y + 15, { size, weight: 600, color, anchor: 'start', maxW: 960 - x0 - 110 }, g); slide(g, t0 + 0.1, -40, 0, 0.4); return g;
}
function star(x, y, r, fill, p) {
  const g = node(p, x, y); let d = '';
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; d += (i ? 'L' : 'M') + (x + Math.cos(a) * rr) + ' ' + (y + Math.sin(a) * rr); }
  path(d + 'Z', fill, g); return g;
}
function hearts(pts, t0, rise = 0) {
  pts.forEach(([x, y], k) => { const h = heart(x, y, 0.5, [C.coral, C.mustard, C.mint, C.lav, C.peach][k % 5]); pop(h, t0 + k * 0.15);
    if (rise) A(h, t0 + 0.3 + k * 0.15, 3, (s, q) => { s.ty -= rise * ease.out(q); s.o *= 1 - q * 0.7; }); else float(h, 8, 2.4, k * .3); });
}
function bigNum(n, x, y, label, t0, color = C.coral, size = 150, suffix = '') {
  const g = node(null, x, y); const t = text('0', x, y, { size, color }, g); text(tx(label), x, y + size * 0.55, { size: 40, weight: 700, color: C.navy, maxW: 460 }, g);
  pop(g, t0); countUp(t, n, t0 + 0.2, 1.6, suffix); return g;
}
function calWeek(y, checks, t0, label) {
  const days = T(['M', 'T', 'W', 'T', 'F', 'S', 'S'], ['L', 'M', 'M', 'J', 'V', 'S', 'D'])[LANG];
  const g = node(null, 540, y + 160); rect(80, y, 920, 330, 40, C.white, g); rect(80, y, 920, 70, 35, C.navy, g); rect(80, y + 35, 920, 35, 0, C.navy, g);
  days.forEach((d, k) => { const x = 160 + k * 127; text(d, x, y + 47, { size: 36, color: C.white, middle: true }, g); rect(x - 50, y + 100, 100, 200, 20, C.slate, g); });
  slide(g, t0, 0, 80);
  checks.forEach((k, i) => { const x = 160 + k * 127, c = node(null, x, y + 200); circ(x, y + 200, 40, C.mint, c); path(`M${x - 18} ${y + 200} L${x - 4} ${y + 216} L${x + 20} ${y + 184}`, 'none', c, { stroke: C.white, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); pop(c, t0 + 0.8 + i * 0.3); });
  if (label) say(label, y + 400, t0 + 2.0, C.navy, 46);
  return g;
}
function phoneMock(x, y, w, h, t0) { // simple flat phone with a light screen, returns group
  const g = node(null, x + w / 2, y + h / 2); rect(x, y, w, h, 50, C.navy, g); rect(x + 16, y + 26, w - 32, h - 52, 34, C.white, g);
  if (t0 != null) slide(g, t0, 0, 120, 0.5); return g;
}
function chatBub(x, y, w, str, right, t0, o = {}) {
  const b = bubble(x, y, w, o.h || 110, tx(str), { tail: right ? 'right' : 'left', fill: right ? (o.fill || C.blue) : C.white, color: right ? C.white : C.ink, size: o.size || 40 });
  slide(b, t0, right ? 120 : -120, 0, 0.45); return b;
}
function stage(y, t0) { const g = node(null, 540, y); rect(90, y, 900, 60, 20, C.peach, g); slide(g, t0, 0, 80); return g; }
function bigScreen(x, y, w, h, t0) { const g = node(null, x + w / 2, y + h / 2); rect(x, y, w, h, 28, '#0f2236', g); rect(x + 18, y + 18, w - 36, h - 36, 18, C.white, g); pop(g, t0, 0.6); return g; }
function qr(x, y, s, p, t0) {
  const g = node(p, x, y); rect(x - 90 * s, y - 90 * s, 180 * s, 180 * s, 12 * s, C.white, g);
  const cells = [[0, 0], [0, 1], [1, 0], [2, 2], [3, 1], [1, 3], [4, 4], [3, 3], [2, 4], [4, 2], [0, 4], [4, 0], [2, 0], [1, 2]];
  [[-60, -60], [60, -60], [-60, 60]].forEach(([dx, dy]) => { rect(x + dx * s - 22 * s, y + dy * s - 22 * s, 44 * s, 44 * s, 6 * s, C.navy, g); rect(x + dx * s - 10 * s, y + dy * s - 10 * s, 20 * s, 20 * s, 3 * s, C.white, g); });
  cells.forEach(([a, b]) => rect(x - 30 * s + a * 15 * s, y - 30 * s + b * 15 * s, 13 * s, 13 * s, 2 * s, C.navy, g));
  if (t0 != null) pop(g, t0); return g;
}
function appScene(o, dark = false) { cap(o, dark); const ph = phoneFrame(WINB.x - 22, WINB.y - 34, WINB.w + 44, WINB.h + 70); slide(ph, 0.05, 0, 120, 0.5); }
function portalScene(o) {
  cap(o, true, 300);
  const lp = node(null, 540, 1000);
  rect(PORTAL.win.x - 30, PORTAL.win.y - 30, PORTAL.win.w + 60, PORTAL.win.h + 60, 26, '#c9d4e0', lp);
  path(`M40 ${PORTAL.win.y + PORTAL.win.h + 30} L1040 ${PORTAL.win.y + PORTAL.win.h + 30} L1000 ${PORTAL.win.y + PORTAL.win.h + 90} L80 ${PORTAL.win.y + PORTAL.win.h + 90} Z`, '#a9b7c6', lp);
  slide(lp, 0.05, 0, 120, 0.5);
}
function logoBlock(y, t0, s = 1) {
  const ic = node(null, 540, y); el('image', { href: 'media/logo_icon.png', x: 540 - 110 * s, y: y - 110 * s, width: 220 * s, height: 220 * s }, ic); pop(ic, t0, 0.6);
  const w = node(null, 540, y + 200 * s); text('PrayCrew', 540, y + 220 * s, { size: 88 * s, color: C.white }, w); slide(w, t0 + 0.4, 0, 40);
}
// final scene shared by every episode
const TAG_SCENE = { dur: 5.6, bg: C.navy, build() {
  seriesTag(true);
  title(tx(TAGLINE), 640, { size: 84, color: C.white }, 0.3);
  logoBlock(1160, 1.6);
  hearts([[170, 1150], [910, 1130], [200, 1650], [880, 1680]], 2.2);
} };
function build(SC) {
  return {
    buildScene(i, lang) { LANG = lang; const sc = SC[i]; newScene(sc.bg, i + 1 < SC.length ? SC[i + 1].bg : C.white); sc.build.call(sc, lang); wipe(sc.dur); setTime(0); return { dur: sc.dur, app: sc.app || null }; },
    sceneCount() { return SC.length; },
    durs() { return SC.map(s => s.dur); },
  };
}
