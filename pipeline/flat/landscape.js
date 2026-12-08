// Landscape adapter (1920x1080) for the vertical series/explainer scenes. Load LAST, after the episode script.
// Each scene is built with its original vertical code, then re-composed:
//   - captions (title/cap) and lines (say) re-flow into a left text column,
//   - anything in the vertical header band (series tag, step badges) moves to the top of that column,
//   - the remaining illustration is scaled to fit the right panel (or centered, when there is no text),
//   - app recordings are re-positioned to follow their phone/laptop frame.
const LW = 1920, LH = 1080, TAIL = 3.53;            // TAIL: music ring-out that used to sit under the vertical endcard
const COL = { x: 130, w: 840, top: 80, bot: 1000 };
const PANEL = { x: 1030, y: 50, w: 820, h: 980 };
const FULL = { x: 120, y: 70, w: 1680, h: 940 };
let TXT = [], TROOT = null, VROOT = null, WIPE_DUR = null, SVG_BG = null;

newScene = function (bg, nextBg) {
  document.body.innerHTML = '';
  svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('width', LW); svg.setAttribute('height', LH); svg.setAttribute('viewBox', `0 0 ${LW} ${LH}`);
  document.body.appendChild(svg);
  SVG_BG = el('rect', { x: 0, y: 0, width: LW, height: LH, fill: bg }, svg);
  VROOT = el('g', {}, svg); TROOT = el('g', {}, svg);
  root = VROOT; anims = []; nodes = []; NEXT_BG = nextBg; TXT = []; WIPE_DUR = null;
};
wipe = function (dur) { WIPE_DUR = dur; };
function lwipe(dur) {
  if (!NEXT_BG) return;
  const g = node(svg); el('rect', { x: 0, y: 0, width: LW, height: LH, fill: NEXT_BG }, g);
  A(g, dur - 0.45, 0.42, (s, p) => { s.tx += LW * (1 - ease.inout(p)); s.o *= p > 0 ? 1 : 0; });
}
// text capture: a node is returned right away (callers may animate it); its text is filled in at layout time
function capture(kind, str, y, o, t0) {
  const wrap = el('g', {}, TROOT), g = node(wrap, 0, 0);
  slide(g, t0, 0, 40, 0.6);
  TXT.push({ kind, str, y, o, g, wrap }); return g;
}
title = function (str, y, o = {}, t0 = 0.1) { return capture('h', str, y, Object.assign({ size: 78 }, o), t0); };
if (typeof say === 'function') say = function (o, y, t0, color = C.navy, size = 52, weight = 700) {
  return capture('p', tx(o), y, { size, color, weight }, t0);
};

function wrap(str, size, weight, maxW) { // keep the author's line breaks, add more where a line is too wide
  const m = el('text', { 'font-family': 'Poppins', 'font-weight': weight, 'font-size': size }, svg), out = [];
  const w = t => { m.textContent = t; return m.getComputedTextLength(); };
  String(str).replace(/([^.?!…:"”])\n/g, '$1 ').split('\n').forEach(line => { let cur = '';
    line.split(' ').forEach(word => { const nx = cur ? cur + ' ' + word : word; if (cur && w(nx) > maxW) { out.push(cur); cur = word; } else cur = nx; });
    out.push(cur); });
  m.remove(); return out.join('\n');
}
function layoutScene(info, isLast) {
  setTime(Math.max(0, info.dur - 0.6));
  // 1) header band items (series tag, step badges) -> top of the text column
  const heads = [];
  [...VROOT.children].forEach(c => { let b; try { b = c.getBBox(); } catch (e) { return; }
    if (b.width && b.y + b.height < 240 && b.y > -50) heads.push({ c, b }); });
  heads.forEach(h => { const w = el('g', {}, TROOT); w.appendChild(h.c); h.w = w; });
  // 2) illustration bounds
  let vb = null; try { vb = VROOT.getBBox(); } catch (e) {}
  const hasVis = vb && vb.width * vb.height > 2500;
  const hasTxt = TXT.length + heads.length > 0;
  // 3) text items
  const center = !hasVis;
  const cx = center ? LW / 2 : COL.x, maxW = center ? 1500 : COL.w;
  TXT.sort((a, b) => a.y - b.y);
  TXT.forEach(it => {
    const sz = it.kind === 'h' ? Math.min(90, Math.max(72, it.o.size + 6)) : Math.min(60, Math.max(50, it.o.size + 6));
    const wt = it.o.weight || (it.kind === 'h' ? 800 : 700);
    text(wrap(it.str, sz, wt, maxW), cx, 0, { size: sz, color: it.o.color || C.navy, weight: it.o.weight || (it.kind === 'h' ? 800 : 700),
      anchor: center ? 'middle' : 'start', maxW, lh: it.o.lh }, it.g);
    it.g._st = { px: cx, py: 0 };
  });
  const items = [...heads.map(h => ({ w: h.w, b: h.b, head: true })), ...TXT.map(it => ({ w: it.wrap, b: it.g.getBBox(), kind: it.kind }))];
  const gap = (a, b) => (a.head ? 46 : a.kind === 'h' && b.kind === 'p' ? 56 : 40);
  let total = 0; items.forEach((it, k) => { total += it.b.height + (k ? gap(items[k - 1], it) : 0); });
  let y = Math.max(COL.top, (LH - total) / 2);
  items.forEach((it, k) => {
    if (k) y += gap(items[k - 1], it);
    const dx = it.head ? (center ? LW / 2 - (it.b.x + it.b.width / 2) : COL.x - it.b.x) : 0;
    it.w.setAttribute('transform', `translate(${dx} ${y - it.b.y})`); y += it.b.height;
  });
  // 4) fit the illustration
  let map = null;
  if (hasVis) {
    const P = hasTxt ? PANEL : FULL;
    const k = Math.min(P.w / vb.width, P.h / vb.height, hasTxt ? 1.0 : 1.25);
    const ox = P.x + (P.w - vb.width * k) / 2 - vb.x * k, oy = P.y + (P.h - vb.height * k) / 2 - vb.y * k;
    VROOT.setAttribute('transform', `translate(${ox} ${oy}) scale(${k})`);
    map = { k, ox, oy };
  }
  // 5) app recording window follows the frame
  if (info.app && map) {
    const src = info.app.win || (info.app.image ? PORTAL.win : { x: 240, y: 520, w: 600, h: 1220 }), even = v => 2 * Math.round(v / 2);
    info.app.win = { x: Math.round(map.ox + src.x * map.k), y: Math.round(map.oy + src.y * map.k), w: even(src.w * map.k), h: even(src.h * map.k) };
    info.app.radius = Math.round((info.app.radius || (info.app.image ? PORTAL.radius : 44)) * map.k);
  }
  if (isLast) info.dur = +(info.dur + TAIL).toFixed(2);
  else if (WIPE_DUR != null) lwipe(info.dur);
  setTime(0);
  return info;
}
const _buildScene = buildScene;
buildScene = function (i, lang) {
  const info = _buildScene(i, lang);
  if (typeof DUR_OVERRIDE !== 'undefined' && DUR_OVERRIDE[lang]) info.dur = Math.max(info.dur, DUR_OVERRIDE[lang][i]);
  return layoutScene(info, i === sceneCount() - 1);
};
