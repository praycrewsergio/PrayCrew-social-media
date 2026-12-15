// PrayCrew gala explainer – landscape 1920x1080, ~2:13. Loaded after flat.js, series.js and vo/gala_durs.js.
// Story: the culture of intentional prayer first, the app as the tool that supports it.
const CX = W / 2;
const JOSH = { skin: 2, hair: 2, shirt: 1, style: 'short' };
const PHWIN = { x: 1250, y: 105, w: 420, h: 854 };
const APPWIN = { win: PHWIN, radius: 34 };
const D = (typeof GALA_DURS !== 'undefined') ? GALA_DURS : Array(17).fill(8);
function hd(str, y, o = {}) {
  const x = o.x || CX, g = node(null, x, y);
  text(str, x, y, { size: o.size || 76, color: o.color || C.navy, weight: o.weight || 800, maxW: o.maxW || 1700, anchor: o.anchor }, g);
  slide(g, o.t0 == null ? 0.1 : o.t0, 0, 50, 0.6); return g;
}
function sub(str, y, t0, o = {}) { return hd(str, y, Object.assign({ size: 46, weight: 600, t0 }, o)); }
function tag(str, x, y, fill, t0, color = C.white, size = 34) { return pill(x, y, str, fill, t0, color, size); }
function appL(head, body, dark) {
  hd(head, 430, { x: 640, size: 74, color: dark ? C.white : C.navy, maxW: 1000 });
  if (body) sub(body, 640, 0.6, { x: 640, size: 44, color: dark ? C.sky : C.navy, maxW: 1000 });
  const ph = phoneFrame(PHWIN.x - 22, PHWIN.y - 34, PHWIN.w + 44, PHWIN.h + 70); slide(ph, 0.05, 0, 120, 0.5);
}
function notif(x, y, w, str, t0) {
  const g = node(null, x, y + 50); rect(x - w / 2, y, w, 100, 26, C.white, g);
  el('image', { href: 'media/logo_icon.png', x: x - w / 2 + 24, y: y + 22, width: 56, height: 56 }, g);
  text(str, x - w / 2 + 100, y + 62, { size: 32, weight: 600, color: C.ink, anchor: 'start', maxW: w - 120 }, g); slide(g, t0, 0, -60, 0.45); return g;
}
function card(x, y, w, h, col, label, t0, icon) { // feature card with an icon drawn on top
  const g = node(null, x, y); rect(x - w / 2, y - h / 2, w, h, 40, col, g);
  if (icon) icon(x, y - 50, g);
  text(label, x, y + h / 2 - 70, { size: 44, color: C.white, maxW: w - 60 }, g); pop(g, t0); return g;
}
function badge(n, x, y, col, t0) { const g = node(null, x, y); circ(x, y, 46, col, g); text(n, x, y, { size: 50, color: C.white, middle: true }, g); pop(g, t0); return g; }

const SCENES = [
  // 0 – the trust people place in their church
  { dur: D[0], bg: C.navy, build() {
      hd('Every week, people trust their church\nwith their deepest needs.', 190, { size: 72, color: C.white, t0: 0.3 });
      const ch = church(520, 900, 0.95); pop(ch, 0.6, 0.6);
      [['A sick mother', C.coral], ['A lost job', C.mustard], ['A child far from God', C.mint]].forEach(([s, col], k) => {
        const y = 470 + k * 170, g = node(null, 1300, y); rect(980, y - 62, 660, 124, 30, C.white, g); rect(980, y - 62, 22, 124, 11, col, g);
        text(s, 1040, y + 16, { size: 48, color: C.navy, anchor: 'start', maxW: 580 }, g); slide(g, [4.3, 5.6, 6.9][k], 80, 0, 0.5); });
      hearts([[220, 420], [1760, 300]], 2.0);
  } },
  // 1 – received, never carried
  { dur: D[1], bg: C.slate, build() {
      const c = reqCard(200, 330, 620, '"Please pray for my mom."', 0.3, { h: 210, size: 42 });
      tag('Received ✓', 510, 600, C.grey, 1.2, C.white, 36);
      hd('Received  ≠  carried', 250, { x: 1330, size: 96, color: C.navy, t0: 2.4, maxW: 900 });
      named(W2, 1330, 860, 1.05, '', 0.6);
      const b = bubble(1330, 440, 560, 110, '"Did anyone pray for me?"', { tail: 'down', size: 36 }); pop(b, 3.4); float(b, 6, 2.6);
      sub('It isn\'t a technology problem.\nIt\'s a culture problem.', 900, 5.6, { x: 520, size: 50, color: C.coral, weight: 800, maxW: 900 });
  } },
  // 2 – who PrayCrew is
  { dur: D[2], bg: C.navy, build() {
      const ic = node(null, CX, 330); el('image', { href: 'media/logo_icon.png', x: CX - 120, y: 210, width: 240, height: 240 }, ic); pop(ic, 0.3, 0.6);
      hd('PrayCrew', 560, { size: 110, color: C.white, t0: 0.8 });
      hd('Cultivating a culture of\nintentional prayer', 790, { size: 80, color: C.mustard, t0: 2.4 });
      hearts([[330, 330], [1590, 330], [360, 820], [1560, 840]], 3.0);
  } },
  // 3 – training organizations
  { dur: D[3], bg: C.cream, build() {
      badge('1', 200, 160, C.coral, 0.1); hd('We train churches and organizations', 170, { x: 280, anchor: 'start', size: 66, t0: 0.2 });
      const sc = bigScreen(460, 280, 1000, 470, 0.6);
      text('A culture of intentional prayer', CX, 370, { size: 46, color: C.navy }, sc);
      ['Pastors and leaders set the example', 'Every request is carried', 'Prayer is part of every ministry'].forEach((s, k) => {
        const y = 460 + k * 90, g = node(null, CX, y); vMark(560, y, 0.7, 1.6 + k * 0.7); text(s, 620, y + 14, { size: 38, weight: 700, color: C.ink, anchor: 'start' }, g); fadeIn(g, 1.6 + k * 0.7); });
      named(JOSH, 1660, 760, 0.95, '', 0.9);
      crowd(330, 950, 9, 1, 150, 2.2, 0.05);
      sub('Culture follows the example of its leader.', 815, 6.6, { size: 46, color: C.coral, weight: 800 });
  } },
  // 4 – training prayer warriors
  { dur: D[4], bg: C.sky, build() {
      badge('2', 200, 160, C.blue, 0.1); hd('We train prayer warriors to carry every request', 170, { x: 280, anchor: 'start', size: 62, t0: 0.2, maxW: 1560 });
      card(440, 580, 460, 460, C.coral, 'Pray\npersonally', 2.6, (x, y, g) => { const h = heart(x, y - 10, 1.4, C.white, g); });
      card(CX, 580, 460, 460, C.blue, 'Respond\nwith care', 3.8, (x, y, g) => { rect(x - 100, y - 70, 200, 130, 30, C.white, g); path(`M${x - 40} ${y + 58} L${x - 60} ${y + 100} L${x} ${y + 58} Z`, C.white, g);
        [-50, 0, 50].forEach(d => circ(x + d, y - 5, 14, C.blue, g)); });
      card(1480, 580, 460, 460, C.mint, 'Follow up\nuntil the end', 5.1, (x, y, g) => { rect(x - 110, y - 6, 220, 12, 6, C.white, g);
        [-110, -37, 37, 110].forEach((d, k) => circ(x + d, y, k === 3 ? 26 : 18, C.white, g)); });
      sub('…until the end of the story.', 930, 7.2, { size: 48, color: C.navy, weight: 800 });
  } },
  // 5 – a crew for every ministry
  { dur: D[5], bg: C.navy, build() {
      badge('3', 200, 160, C.mint, 0.1); hd('Every ministry gets its own crew', 170, { x: 280, anchor: 'start', size: 66, color: C.white, t0: 0.2 });
      [['Youth', 1.6], ['Small groups', 2.6], ['Women', 3.4], ['Men', 4.0], ['Español', 5.6]].forEach(([l, t], k) => {
        const x = 260 + k * 350, g = miniGroup(x, 520, 5, 1.15); pop(g, t); pulse(g, t + 1.2, 0.04, 1.4);
        const lab = node(null, x, 760); text(l, x, 770, { size: 44, color: C.white }, lab); fadeIn(lab, t + 0.1); });
      sub('In English and in Spanish.', 930, 6.0, { size: 46, color: C.mustard, weight: 800 });
  } },
  // 6 – Maria's story: walking with her
  { dur: D[6], bg: C.sky, build() {
      hd('When Maria asked for prayer…', 160, { size: 70 });
      const line = node(null, CX, 520); rect(160, 512, 1600, 16, 8, C.navy, line); fadeIn(line, 0.4);
      const steps = [['Request', '"Please pray\nfor my mom."', C.coral], ['Day 1', '"Praying for\nyou, Maria!"', C.blue], ['Week 1', 'Voice note:\n"Still praying 🙏"', C.blue],
        ['Month 1', '"How is your\nmom doing?"', C.blue], ['Month 4', '"We\'re still\nwith you."', C.mint]];
      const ts = [0.8, 2.6, 4.3, 5.8, 7.6];
      steps.forEach(([d, m, col], k) => { const x = 260 + k * 350, t = ts[k]; const dot = node(null, x, 520); circ(x, 520, 30, col, dot); pop(dot, t);
        const l = node(null, x, 450); text(d, x, 455, { size: 38, color: C.navy }, l); fadeIn(l, t + 0.1);
        const b = bubble(x, 590, 320, 170, m, { tail: 'none', size: 34, fill: k === 4 ? C.mint : C.white, color: k === 4 ? C.white : C.ink }); pop(b, t + 0.2); });
      sub('Her crew didn\'t just pray once.', 900, 2.0, { color: C.coral, size: 54, weight: 800 });
  } },
  // 7 – answered, testimony
  { dur: D[7], bg: C.navy, build() {
      const c = node(null, 700, 560); rect(260, 340, 880, 420, 40, C.white, c);
      text('Maria', 700, 450, { size: 52, color: C.navy }, c); text('"God answered!"', 700, 545, { size: 60, color: C.mint, maxW: 800 }, c);
      rect(540, 620, 320, 84, 42, C.mustard, c); text('Answered', 700, 663, { size: 42, color: C.navy, middle: true }, c); slide(c, 0.4, 0, 100);
      for (let i = 0; i < 22; i++) { const x = 220 + (i * 71) % 1500, cf = node(null, x, 300); rect(x, 300, 18, 30, 4, [C.coral, C.mustard, C.mint, C.lav, C.sky][i % 5], cf);
        A(cf, 1.2 + (i % 6) * 0.08, 2.5, (s, q) => { s.ty += 800 * q; s.r += 360 * q * (i % 2 ? 1 : -1); s.o *= q > 0 && q < 1 ? 1 : 0; }); }
      const t = node(null, 1500, 560); rect(1250, 400, 500, 320, 30, C.mustard, t); text('A testimony\nfor the whole\nchurch', 1500, 520, { size: 50, color: C.navy }, t);
      text('(with permission)', 1500, 680, { size: 30, weight: 600, color: C.navy }, t); pop(t, 3.0);
      hd('And when God answered…', 160, { size: 64, color: C.white, t0: 0.2 });
  } },
  // 8 – the app supports the culture: notifications
  { dur: D[8], bg: C.navy, build() {
      hd('The app supports\nthe culture.', 330, { x: 620, size: 80, color: C.white, maxW: 1000 });
      sub('People know when\nsomeone prayed for them.', 640, 2.4, { x: 620, color: C.mustard, size: 52, weight: 800, maxW: 1000 });
      phoneMock(1150, 120, 560, 880, 0.2);
      ['Josh prayed for you 🙏', 'Anna prayed for you 🙏', 'David sent a voice prayer', 'Your crew prayed 12 times'].forEach((s, k) => notif(1430, 250 + k * 150, 490, s, 1.6 + k * 0.7));
  } },
  // 9 – follow up by text, voice or video (recording)
  { dur: D[9], bg: C.sky, app: Object.assign({ clip: 'followup', st: { en: 37.8 } }, APPWIN), build() {
      appL('Follow up by text,\nvoice or video.', 'Personal. Intentional.');
  } },
  // 10 – the fruit: 3x
  { dur: D[10], bg: C.cream, build() {
      hd('When people feel cared for, they share more.', 160, { size: 66 });
      const cols = [C.coral, C.mustard, C.lav, C.peach, C.blue, C.mint];
      for (let k = 0; k < 3; k++) { const y = 820 - k * 70, g = node(null, 420, y); rect(300, y - 26, 240, 52, 12, cols[k], g); slide(g, 1.0 + k * 0.2, 0, -60, 0.4); }
      for (let k = 0; k < 9; k++) { const y = 820 - k * 70, g = node(null, 800, y); rect(680, y - 26, 240, 52, 12, cols[k % 6], g); slide(g, 3.4 + k * 0.18, 0, -60, 0.4); }
      [['Before', 420, 1.0], ['With intentional\nfollow-up', 800, 3.4]].forEach(([l, x, t]) => { const g = node(null, x, 920); text(l, x, 920, { size: 36, color: C.navy }, g); fadeIn(g, t); });
      const big = node(null, 1420, 520); text('3×', 1420, 560, { size: 260, color: C.coral }, big); pop(big, 5.2, 0.6);
      const lb = node(null, 1420, 700); text('more prayer requests', 1420, 720, { size: 52, color: C.navy }, lb); fadeIn(lb, 5.6);
      sub('Because someone cares, and someone follows up.', 1010, 7.4, { size: 44, color: C.navy, weight: 700 });
  } },
  // 11 – a pastoral tool: dashboard
  { dur: D[11], bg: C.navy, app: { image: 'media/portal.png', zoom: [[0, 0, 1657, 936], [0, 60, 1100, 621]], win: { x: 420, y: 250, w: 1080, h: 610 }, radius: 14 }, build() {
      hd('For pastors and leaders: a pastoral tool', 140, { size: 66, color: C.white });
      const lp = node(null, CX, 600); rect(390, 220, 1140, 670, 26, '#c9d4e0', lp);
      path('M300 890 L1620 890 L1560 950 L360 950 Z', '#a9b7c6', lp); slide(lp, 0.05, 0, 120, 0.5);
      sub('The pulse of your people, in one click.', 1010, 2.4, { size: 46, color: C.mustard, weight: 800 });
  } },
  // 12 – from their phone (recording)
  { dur: D[12], bg: C.sky, app: Object.assign({ clip: 'groupmetrics', st: { en: 17.5 } }, APPWIN), build() {
      appL('No more\nasking around.', 'Know what your people are carrying,\nconnect with them, and serve them well.');
  } },
  // 13 – God is moving: the movement around the world
  { dur: D[13], bg: '#14273d', build() {
      tag('GOD IS MOVING', 250, 150, C.mustard, 0.1, C.navy, 30);
      const mp = node(null, 1290, 540); el('path', { d: MAP_LAND, fill: '#2a4766' }, mp); fadeIn(mp, 0.2, 1.0);
      const out = (g, t) => A(g, t, 0.4, (s, p) => { s.o *= 1 - p; });
      const st = node(null, 380, 520);
      const n1 = text('0', 110, 400, { size: 140, color: C.white, anchor: 'start' }, st); countUp(n1, 50000, 1.8, 1.6, '+');
      const l1 = node(null, 110, 470); text('prayers', 116, 470, { size: 44, weight: 600, color: C.sky, anchor: 'start' }, l1); fadeIn(l1, 1.9);
      const st2 = node(null, 380, 640); const n2 = text('0', 110, 680, { size: 140, color: C.white, anchor: 'start' }, st2); countUp(n2, 200, 4.2, 1.2, '+'); fadeIn(st2, 4.1, 0.3);
      const l2 = node(null, 110, 750); text('prayer groups', 116, 750, { size: 44, weight: 600, color: C.sky, anchor: 'start' }, l2); fadeIn(l2, 4.3);
      fadeIn(st, 1.7, 0.3); [st, st2, l1, l2].forEach(g => out(g, 6.4));
      const CONT = [['america', 'The Americas', '#6EC1F2', 6.9, 10.1], ['europe', 'Europe', C.coral, 10.3, 11.5], ['africa', 'Africa', C.mustard, 11.7, 12.9],
        ['asia', 'Asia', C.lav, 13.1, 14.3], ['oceania', 'Oceania', C.mint, 14.5, 15.6]];
      const ORDER = { america: ['United States', 'Canada', 'Mexico', 'Honduras', 'Costa Rica', 'Panama', 'Puerto Rico', 'Venezuela', 'Dominican Republic', 'Colombia', 'Ecuador', 'Peru', 'Brazil', 'Paraguay', 'Argentina'] };
      CONT.forEach(([k, label, col, t0, t1]) => {
        const g = node(null, 380, 500); text(label, 110, 330, { size: 58, color: col, anchor: 'start' }, g);
        const names = ORDER[k] || MAP_PTS[k].map(p => p[0]);
        names.forEach((n, j) => { const two = names.length > 8, cx = two && j >= 8 ? 400 : 110, y = 420 + (two ? j % 8 : j) * 54;
          text(n, cx, y, { size: two ? 32 : 46, weight: 700, color: C.white, anchor: 'start' }, g); });
        fadeIn(g, t0, 0.35); if (k !== 'oceania') out(g, t1); else out(g, t1);
        MAP_PTS[k].forEach(([n, x, y], j) => { const d = node(null, x, y); circ(x, y, 24, col, d, { opacity: 0.28 }); circ(x, y, 9, col, d);
          pop(d, t0 + 0.15 + j * 0.09); pulse(d, t0 + 0.8 + j * 0.09, 0.12, 1.6); });
      });
      const fin = node(null, 380, 560);
      text('22 countries', 110, 400, { size: 96, color: C.white, anchor: 'start' }, fin);
      text('5 continents', 110, 510, { size: 96, color: C.mustard, anchor: 'start' }, fin);
      text('50,000+ prayers', 116, 640, { size: 44, weight: 600, color: C.sky, anchor: 'start' }, fin);
      text('200+ prayer groups', 116, 710, { size: 44, weight: 600, color: C.sky, anchor: 'start' }, fin);
      fadeIn(fin, 15.9, 0.5);
      sub('It\'s a movement of intentional prayer.', 1010, 15.9, { x: 1290, size: 40, color: C.white, weight: 700, maxW: 1100 });
  } },
  // 14 – the verse
  { dur: D[14], bg: C.sky, build() {
      const q = node(null, CX, 230); text('“', CX, 300, { size: 260, color: C.mustard }, q); pop(q, 0.2);
      hd('Carry one another’s burdens, and in this way\nyou will fulfill the law of Christ.', 520, { size: 74, t0: 0.5, maxW: 1600 });
      sub('Galatians 6:2', 780, 2.6, { size: 50, color: C.coral, weight: 800 });
      hearts([[300, 860], [1620, 860]], 3.2);
  } },
  // 15 – the close
  { dur: D[15], bg: C.navy, build() {
      hd('Technology is a tool.', 300, { size: 96, color: C.white, t0: 0.4 });
      hd('Culture is the calling.', 440, { size: 96, color: C.mustard, t0: 1.9 });
      hd('Intentional prayer means\nwe believe with them.', 720, { size: 70, color: C.white, weight: 700, t0: 4.0 });
      hearts([[230, 380], [1690, 360], [300, 860], [1620, 880]], 2.6);
  } },
  // 16 – end card: join the movement + stores
  { dur: D[16] + 3.53, bg: C.white, build() {
      const ic = node(null, 560, 430); el('image', { href: 'media/logo_icon.png', x: 390, y: 260, width: 340, height: 340 }, ic); pop(ic, 0.3, 0.6);
      hd('PrayCrew', 780, { x: 560, size: 110, color: C.navy, t0: 0.7 });
      hd('Join the movement.', 230, { x: 1330, size: 80, color: C.navy, t0: 0.6, maxW: 1000 });
      sub('Bring a culture of intentional prayer\nto your church or ministry.', 380, 1.4, { x: 1330, size: 42, color: C.navy, maxW: 1000 });
      const ap = node(null, 1330, 620); el('image', { href: 'media/badge_apple.png', x: 1130, y: 510, width: 400, height: 124 }, ap);
      el('image', { href: 'media/badge_google.png', x: 1121, y: 655, width: 418, height: 129 }, ap); slide(ap, 2.6, 0, 50);
      sub('praycrew.com', 900, 3.0, { x: 1330, size: 54, color: C.blue, weight: 800 });
  } },
];
const V = build(SCENES);
function buildScene(i, l) { return V.buildScene(i, l); }
function sceneCount() { return V.sceneCount(); }
