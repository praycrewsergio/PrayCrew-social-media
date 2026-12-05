// Flat 2D motion-graphics engine (SVG, frame-accurate via setTime). Same page API as the doodle engine:
// buildScene(i, lang) -> {dur, app}, setTime(t), sceneCount().
const NS = 'http://www.w3.org/2000/svg';
const W = window.VW || 1080, H = window.VH || 1920;
const C = {
  navy: '#1E3A5F', blue: '#3D7DD8', sky: '#D6E8FA', cream: '#FFF6EA', peach: '#F7B994', coral: '#EF6F5E',
  mustard: '#F5C453', mint: '#6CC7A8', lav: '#B9A7E8', white: '#FFFFFF', ink: '#1E2B38', slate: '#E6EAF0', grey: '#9AA6B2',
};
const SKINS = ['#F2C6A0', '#E0A47A', '#C68456', '#8D5A3B', '#F6D2B6', '#B97750'];
const HAIRS = ['#2B1E16', '#5A3825', '#1A1A1A', '#A0522D', '#D8A25E', '#3B2A20'];
const SHIRTS = [C.coral, C.blue, C.mint, C.mustard, C.lav, '#F08FB0', '#5BB4E5', '#8FCB6B'];
const LOOKS = [
  { skin: 0, hair: 1, shirt: 0, style: 'long' }, { skin: 2, hair: 2, shirt: 1, style: 'short' }, { skin: 4, hair: 4, shirt: 2, style: 'bun' },
  { skin: 3, hair: 2, shirt: 3, style: 'curly' }, { skin: 1, hair: 0, shirt: 4, style: 'short' }, { skin: 5, hair: 5, shirt: 5, style: 'long' },
  { skin: 0, hair: 3, shirt: 6, style: 'short' }, { skin: 2, hair: 0, shirt: 7, style: 'bun' },
];
let svg, root, anims, nodes, NEXT_BG;

function el(tag, attrs = {}, parent) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  (parent || root).appendChild(e); return e;
}
function newScene(bg, nextBg) {
  document.body.innerHTML = '';
  svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  document.body.appendChild(svg);
  el('rect', { x: 0, y: 0, width: W, height: H, fill: bg }, svg);
  root = el('g', {}, svg); anims = []; nodes = []; NEXT_BG = nextBg;
}
// ---------- nodes & animation ----------
function node(parent, px = 0, py = 0) {
  const g = el('g', {}, parent); g._st = { px, py }; nodes.push(g); return g;
}
const ease = {
  out: p => 1 - Math.pow(1 - p, 3),
  inout: p => p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2,
  back: p => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(p - 1, 3) + c1 * Math.pow(p - 1, 2); },
};
function A(g, t0, d, fn) { anims.push({ g, t0, d, fn }); return g; }
const pop = (g, t0, d = 0.5) => A(g, t0, d, (s, p) => { s.s *= p <= 0 ? 0 : ease.back(p); s.o *= p > 0 ? 1 : 0; });
const fadeIn = (g, t0, d = 0.5) => A(g, t0, d, (s, p) => { s.o *= ease.out(p); });
const fadeOut = (g, t0, d = 0.4) => A(g, t0, d, (s, p) => { s.o *= 1 - ease.out(p); });
const slide = (g, t0, dx, dy, d = 0.6) => A(g, t0, d, (s, p) => { const e = ease.out(p); s.tx += dx * (1 - e); s.ty += dy * (1 - e); s.o *= p > 0 ? Math.min(1, p * 3) : 0; });
const move = (g, t0, dx, dy, d = 0.8) => A(g, t0, d, (s, p) => { const e = ease.inout(p); s.tx += dx * e; s.ty += dy * e; });
const scaleTo = (g, t0, k, d = 0.6) => A(g, t0, d, (s, p) => { s.s *= 1 + (k - 1) * ease.inout(p); });
const float = (g, amp = 8, per = 2.4, ph = 0) => A(g, 0, 1e9, (s, p, t) => { s.ty += amp * Math.sin((t / per + ph) * 2 * Math.PI); });
const pulse = (g, t0, amp = 0.08, per = 1.0) => A(g, t0, 1e9, (s, p, t) => { if (t > t0) s.s *= 1 + amp * Math.pow(Math.sin((t - t0) / per * Math.PI), 2); });
const wiggle = (g, t0, deg = 8, per = 0.5, dur = 1.2) => A(g, t0, dur, (s, p, t) => { if (p > 0 && p < 1) s.r += deg * Math.sin((t - t0) / per * 2 * Math.PI) * (1 - p); });
const drop = (g, t0, dy = 900, d = 1.0) => A(g, t0, d, (s, p) => { const e = p * p; s.ty += dy * e; s.r += 25 * e; s.o *= 1 - Math.max(0, (p - .6) / .4); });
function drawStroke(path, t0, d = 0.8) {
  const len = path.getTotalLength(); path.style.strokeDasharray = len;
  anims.push({ t0, d, raw: p => { path.style.strokeDashoffset = len * (1 - ease.inout(p)); path.style.visibility = p > 0 ? 'visible' : 'hidden'; } });
}
function countUp(t, n, t0, d = 1.4, suffix = '') {
  anims.push({ t0, d, raw: p => { t.textContent = Math.round(n * ease.out(p)).toLocaleString('en-US') + suffix; } });
}
function growW(r, w, t0, d = 0.8) { anims.push({ t0, d, raw: p => r.setAttribute('width', Math.max(0.01, w * ease.out(p))) }); }

function setTime(t) {
  for (const g of nodes) g._s = { tx: 0, ty: 0, s: 1, o: 1, r: 0 };
  for (const a of anims) {
    const p = Math.max(0, Math.min(1, (t - a.t0) / Math.max(1e-6, a.d)));
    if (a.raw) a.raw(p); else a.fn(a.g._s, p, t);
  }
  for (const g of nodes) {
    const s = g._s, st = g._st;
    g.setAttribute('transform', `translate(${s.tx} ${s.ty}) translate(${st.px} ${st.py}) rotate(${s.r}) scale(${Math.max(0, s.s)}) translate(${-st.px} ${-st.py})`);
    g.setAttribute('opacity', Math.max(0, Math.min(1, s.o)));
  }
}
// scene-change wipe: a band of the next scene's color sweeps up over the last 0.45 s
function wipe(dur) {
  if (!NEXT_BG) return;
  const g = node(svg); const r = el('rect', { x: 0, y: 0, width: W, height: H, fill: NEXT_BG }, g);
  const r2 = el('rect', { x: 0, y: -60, width: W, height: 60, fill: NEXT_BG, opacity: 0.5 }, g);
  A(g, dur - 0.45, 0.42, (s, p) => { s.ty += H * (1 - ease.inout(p)); s.o *= p > 0 ? 1 : 0; });
}
// ---------- primitives ----------
const rect = (x, y, w, h, r, fill, p, extra = {}) => el('rect', Object.assign({ x, y, width: w, height: h, rx: r, fill }, extra), p);
const circ = (x, y, r, fill, p, extra = {}) => el('circle', Object.assign({ cx: x, cy: y, r, fill }, extra), p);
const path = (d, fill, p, extra = {}) => el('path', Object.assign({ d, fill }, extra), p);
function text(str, x, y, o = {}, p) {
  const size = o.size || 64, lh = (o.lh || 1.18) * size, lines = String(str).split('\n');
  const t = el('text', { x, y, 'text-anchor': o.anchor || 'middle', 'font-family': 'Poppins', 'font-weight': o.weight || 800,
    'font-size': size, fill: o.color || C.ink }, p);
  lines.forEach((ln, i) => { const s = el('tspan', { x, dy: i ? lh : 0 }, t); s.textContent = ln; });
  const maxW = o.maxW || 980; const bb = t.getBBox();
  if (bb.width > maxW) { const k = maxW / bb.width; t.setAttribute('font-size', size * k); t.querySelectorAll('tspan').forEach((s, i) => s.setAttribute('dy', i ? lh * k : 0)); }
  if (o.middle) { const b2 = t.getBBox(); t.setAttribute('transform', `translate(0 ${y - (b2.y + b2.height / 2)})`); }
  return t;
}
// title that slides up line by line
function title(str, y, o = {}, t0 = 0.1) {
  const g = node(null, 540, y); text(str, 540, y, Object.assign({ size: 78 }, o), g); slide(g, t0, 0, 60, 0.6); return g;
}
function shadow(x, y, w, p, o = 0.12) { return el('ellipse', { cx: x, cy: y, rx: w / 2, ry: w / 9, fill: '#000', opacity: o }, p); }
// ---------- characters & icons ----------
function person(x, y, s, look, p) {
  const L = typeof look === 'number' ? LOOKS[look % LOOKS.length] : look;
  const skin = SKINS[L.skin], hair = HAIRS[L.hair], shirt = SHIRTS[L.shirt];
  const g = node(p, x, y);
  const S = v => v * s;
  if (L.style === 'long') path(`M${x - S(70)} ${y - S(170)} Q${x - S(80)} ${y - S(260)} ${x} ${y - S(262)} Q${x + S(80)} ${y - S(260)} ${x + S(70)} ${y - S(170)} L${x + S(76)} ${y - S(95)} L${x - S(76)} ${y - S(95)} Z`, hair, g);
  path(`M${x - S(105)} ${y} L${x - S(105)} ${y - S(55)} Q${x - S(105)} ${y - S(115)} ${x - S(40)} ${y - S(118)} L${x + S(40)} ${y - S(118)} Q${x + S(105)} ${y - S(115)} ${x + S(105)} ${y - S(55)} L${x + S(105)} ${y} Z`, shirt, g);
  rect(x - S(17), y - S(140), S(34), S(30), S(8), skin, g);
  circ(x, y - S(190), S(62), skin, g);
  if (L.style === 'short') path(`M${x - S(63)} ${y - S(190)} Q${x - S(66)} ${y - S(258)} ${x} ${y - S(256)} Q${x + S(66)} ${y - S(258)} ${x + S(63)} ${y - S(190)} Q${x + S(40)} ${y - S(228)} ${x - S(10)} ${y - S(224)} Q${x - S(45)} ${y - S(222)} ${x - S(63)} ${y - S(190)} Z`, hair, g);
  if (L.style === 'long') path(`M${x - S(64)} ${y - S(185)} Q${x - S(60)} ${y - S(256)} ${x} ${y - S(254)} Q${x + S(60)} ${y - S(256)} ${x + S(64)} ${y - S(185)} Q${x + S(30)} ${y - S(232)} ${x - S(64)} ${y - S(185)} Z`, hair, g);
  if (L.style === 'bun') { circ(x, y - S(262), S(28), hair, g); path(`M${x - S(63)} ${y - S(190)} Q${x - S(62)} ${y - S(254)} ${x} ${y - S(252)} Q${x + S(62)} ${y - S(254)} ${x + S(63)} ${y - S(190)} Q${x} ${y - S(236)} ${x - S(63)} ${y - S(190)} Z`, hair, g); }
  if (L.style === 'curly') [[-48, -230], [-18, -250], [18, -250], [48, -230], [60, -200], [-60, -200]].forEach(([dx, dy]) => circ(x + S(dx), y + S(dy), S(24), hair, g));
  circ(x - S(22), y - S(188), S(6.5), C.ink, g); circ(x + S(22), y - S(188), S(6.5), C.ink, g);
  circ(x - S(36), y - S(168), S(9), C.coral, g, { opacity: 0.35 }); circ(x + S(36), y - S(168), S(9), C.coral, g, { opacity: 0.35 });
  path(`M${x - S(16)} ${y - S(162)} Q${x} ${y - S(148)} ${x + S(16)} ${y - S(162)}`, 'none', g, { stroke: C.ink, 'stroke-width': S(5), 'stroke-linecap': 'round' });
  return g;
}
function heart(x, y, s, fill = C.coral, p) {
  const g = node(p, x, y);
  path(`M${x} ${y + 30 * s} C${x - 70 * s} ${y - 15 * s} ${x - 45 * s} ${y - 75 * s} ${x} ${y - 42 * s} C${x + 45 * s} ${y - 75 * s} ${x + 70 * s} ${y - 15 * s} ${x} ${y + 30 * s} Z`, fill, g);
  return g;
}
function bubble(x, y, w, h, str, o = {}, p) {
  x = Math.max(w / 2 + 30, Math.min(W - 30 - w / 2, x));
  const g = node(p, x, y + h / 2);
  rect(x - w / 2, y, w, h, Math.min(36, h / 2), o.fill || C.white, g, o.stroke ? { stroke: o.stroke, 'stroke-width': 4 } : {});
  const tx = o.tail === 'right' ? x + w / 2 - 50 : x - w / 2 + 50;
  if (o.tail !== 'none') path(`M${tx - 18} ${y + h - 2} L${tx + (o.tail === 'right' ? 20 : -20)} ${y + h + 30} L${tx + 18} ${y + h - 2} Z`, o.fill || C.white, g);
  text(str, x, y + h / 2, { size: o.size || 40, weight: 600, color: o.color || C.ink, maxW: w - 50, middle: true }, g);
  return g;
}
function phoneFrame(x, y, w, h, p) {
  const g = node(p, x + w / 2, y + h / 2);
  shadow(x + w / 2, y + h + 40, w * 0.9, g, 0.15);
  rect(x, y, w, h, 64, C.navy, g);
  rect(x + 22, y + 34, w - 44, h - 70, 44, '#0f2236', g);
  rect(x + w / 2 - 55, y + 12, 110, 12, 6, '#0f2236', g);
  return g;
}
function miniPhone(x, y, s, p, screen = C.sky) {
  const g = node(p, x, y);
  rect(x - 70 * s, y - 130 * s, 140 * s, 260 * s, 26 * s, C.navy, g);
  rect(x - 58 * s, y - 112 * s, 116 * s, 220 * s, 16 * s, screen, g);
  return g;
}
function bell(x, y, s, p, fill = C.mustard) {
  const g = node(p, x, y - 40 * s);
  path(`M${x - 55 * s} ${y + 30 * s} Q${x - 55 * s} ${y - 70 * s} ${x} ${y - 75 * s} Q${x + 55 * s} ${y - 70 * s} ${x + 55 * s} ${y + 30 * s} L${x + 70 * s} ${y + 45 * s} L${x - 70 * s} ${y + 45 * s} Z`, fill, g);
  circ(x, y + 60 * s, 16 * s, fill, g); circ(x, y - 82 * s, 10 * s, fill, g);
  return g;
}
function house(x, y, s, color, p) {
  const g = node(p, x, y);
  rect(x - 110 * s, y - 120 * s, 220 * s, 150 * s, 10 * s, color, g);
  path(`M${x - 140 * s} ${y - 110 * s} L${x} ${y - 230 * s} L${x + 140 * s} ${y - 110 * s} Z`, C.navy, g);
  rect(x - 30 * s, y - 50 * s, 60 * s, 80 * s, 8 * s, C.white, g, { opacity: 0.85 });
  rect(x - 85 * s, y - 95 * s, 40 * s, 40 * s, 6 * s, C.mustard, g); rect(x + 45 * s, y - 95 * s, 40 * s, 40 * s, 6 * s, C.mustard, g);
  return g;
}
function church(x, y, s, p) {
  const g = node(p, x, y);
  rect(x - 170 * s, y - 180 * s, 340 * s, 220 * s, 12 * s, C.white, g);
  path(`M${x - 200 * s} ${y - 170 * s} L${x} ${y - 320 * s} L${x + 200 * s} ${y - 170 * s} Z`, C.coral, g);
  rect(x - 55 * s, y - 440 * s, 110 * s, 150 * s, 10 * s, C.white, g);
  path(`M${x - 70 * s} ${y - 430 * s} L${x} ${y - 500 * s} L${x + 70 * s} ${y - 430 * s} Z`, C.coral, g);
  rect(x - 8 * s, y - 600 * s, 16 * s, 90 * s, 4 * s, C.mustard, g); rect(x - 32 * s, y - 575 * s, 64 * s, 16 * s, 4 * s, C.mustard, g);
  path(`M${x - 45 * s} ${y + 40 * s} L${x - 45 * s} ${y - 50 * s} Q${x} ${y - 100 * s} ${x + 45 * s} ${y - 50 * s} L${x + 45 * s} ${y + 40 * s} Z`, C.navy, g);
  circ(x, y - 380 * s, 24 * s, C.sky, g);
  return g;
}
function arc(x1, y1, x2, y2, bend, color, t0, d, p, dash = true) {
  const mx = (x1 + x2) / 2 - (y2 - y1) * bend, my = (y1 + y2) / 2 + (x2 - x1) * bend;
  const pa = path(`M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}`, 'none', p, { stroke: color, 'stroke-width': 6, 'stroke-linecap': 'round' });
  if (dash) {
    const len = pa.getTotalLength(); const m = el('mask', { id: 'm' + Math.random().toString(36).slice(2) }, svg);
    const mp = path(pa.getAttribute('d'), 'none', m, { stroke: '#fff', 'stroke-width': 10 }); pa.setAttribute('stroke-dasharray', '2 16'); pa.setAttribute('mask', `url(#${m.id})`);
    mp.style.strokeDasharray = len; anims.push({ t0, d, raw: q => { mp.style.strokeDashoffset = len * (1 - ease.inout(q)); } });
  } else drawStroke(pa, t0, d);
  return { pa, along: (g, t1, dd) => anims.push({ t0: t1, d: dd, raw: q => {
    const e = ease.inout(q), pt = pa.getPointAtLength(pa.getTotalLength() * e);
    g._s.tx += pt.x - g._st.px; g._s.ty += pt.y - g._st.py; g._s.o *= q > 0 && q < 1 ? 1 : 0; } }) };
}
// group of mini people (small group badge)
function miniGroup(x, y, n, s, p) {
  const g = node(p, x, y);
  circ(x, y, 120 * s, C.white, g);
  for (let i = 0; i < n; i++) {
    const a = -Math.PI / 2 + i * 2 * Math.PI / n, px = x + Math.cos(a) * 62 * s, py = y + Math.sin(a) * 62 * s;
    circ(px, py, 24 * s, SHIRTS[i % SHIRTS.length], g); circ(px, py - 6 * s, 12 * s, SKINS[i % SKINS.length], g);
  }
  circ(x, y, 26 * s, C.coral, g);
  return g;
}
