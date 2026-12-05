// DBU presentation explainer – landscape 1920x1080. Loaded after flat.js and series.js (uses W/H = 1920x1080).
const CX = W / 2;
const SARAH = { skin: 0, hair: 3, shirt: 6, style: 'long' };
const JOSH = { skin: 2, hair: 2, shirt: 1, style: 'short' };
const PHWIN = { x: 1250, y: 105, w: 420, h: 854 };
function hd(str, y, o = {}) { // headline
  const x = o.x || CX, g = node(null, x, y);
  text(str, x, y, { size: o.size || 76, color: o.color || C.navy, weight: o.weight || 800, maxW: o.maxW || 1700, anchor: o.anchor }, g);
  slide(g, o.t0 == null ? 0.1 : o.t0, 0, 50, 0.6); return g;
}
function sub(str, y, t0, o = {}) { return hd(str, y, Object.assign({ size: 46, weight: 600, t0 }, o)); }
function tag(str, x, y, fill, t0, color = C.white, size = 34) { return pill(x, y, str, fill, t0, color, size); }
function appL(head, body, dark) { // landscape app scene: copy on the left, phone recording on the right
  hd(head, 430, { x: 640, size: 70, color: dark ? C.white : C.navy, maxW: 1000 });
  if (body) sub(body, 610, 0.5, { x: 640, size: 42, color: dark ? C.sky : C.navy, maxW: 1000 });
  const ph = phoneFrame(PHWIN.x - 22, PHWIN.y - 34, PHWIN.w + 44, PHWIN.h + 70); slide(ph, 0.05, 0, 120, 0.5);
}
const APPWIN = { win: PHWIN, radius: 34 };
function browser(x, y, w, h, label, t0) {
  const g = node(null, x + w / 2, y + h / 2);
  rect(x, y, w, h, 24, C.white, g, { stroke: '#c9d4e0', 'stroke-width': 4 }); rect(x, y, w, 70, 24, '#E9EEF4', g); rect(x, y + 40, w, 30, 0, '#E9EEF4', g);
  [0, 1, 2].forEach(i => circ(x + 40 + i * 32, y + 35, 10, [C.coral, C.mustard, C.mint][i], g));
  rect(x + 160, y + 16, w - 200, 38, 19, C.white, g); text(label, x + 190, y + 46, { size: 24, weight: 600, color: C.grey, anchor: 'start' }, g);
  slide(g, t0, 0, 80); return g;
}
function tile(x, y, kind, label, col, t0) {
  const g = node(null, x, y); rect(x - 170, y - 170, 340, 340, 56, col, g);
  if (kind === 'key') [0, 1, 2].forEach(r => [0, 1, 2, 3].forEach(c => rect(x - 90 + c * 48, y - 70 + r * 48, 36, 36, 7, C.white, g)));
  if (kind === 'mic') { rect(x - 36, y - 95, 72, 130, 36, C.white, g); path(`M${x - 65} ${y} Q${x - 65} ${y + 72} ${x} ${y + 72} Q${x + 65} ${y + 72} ${x + 65} ${y}`, 'none', g, { stroke: C.white, 'stroke-width': 12 }); rect(x - 6, y + 72, 12, 46, 6, C.white, g); }
  if (kind === 'cam') { rect(x - 95, y - 60, 140, 120, 22, C.white, g); path(`M${x + 60} ${y} L${x + 108} ${y - 42} L${x + 108} ${y + 42} Z`, C.white, g); }
  text(label, x, y + 250, { size: 42, color: C.navy, maxW: 420 }, g);
  pop(g, t0); return g;
}
function notif(x, y, w, str, t0) {
  const g = node(null, x, y + 50); rect(x - w / 2, y, w, 100, 26, C.white, g); circ(x - w / 2 + 52, y + 50, 30, C.navy, g);
  el('image', { href: 'media/logo_icon.png', x: x - w / 2 + 24, y: y + 22, width: 56, height: 56 }, g);
  text(str, x - w / 2 + 100, y + 62, { size: 32, weight: 600, color: C.ink, anchor: 'start', maxW: w - 120 }, g); slide(g, t0, 0, -60, 0.45); return g;
}

const SCENES = [
  { dur: 6.5, bg: C.navy, build() {
      tag('A PrayCrew presentation for Dallas Baptist University', CX, 150, C.mustard, 0.1, C.navy, 32);
      hd('Building a culture of\nintentional prayer', 400, { size: 104, color: C.white, t0: 0.4 });
      sub('at DBU', 690, 1.0, { color: C.mustard, size: 60, weight: 800 });
      crowd(260, 930, 12, 1, 130, 1.4, 0.04);
      hearts([[230, 420], [1690, 400]], 1.8);
  } },
  { dur: 8.0, bg: C.cream, build() {
      hd('Today, students and alumni can already\nsend prayer requests on the DBU website.', 170, { size: 60 });
      browser(140, 330, 720, 520, 'DBU website  ·  Prayer', 0.4);
      const f = node(null, 500, 600); text('Prayer request', 500, 460, { size: 38, color: C.navy }, f);
      [500, 580].forEach(y => rect(220, y, 560, 58, 14, C.slate, f)); rect(220, 660, 560, 90, 14, C.slate, f);
      text('Please pray for my mom. She has surgery Friday.', 240, 715, { size: 22, weight: 600, color: C.ink, anchor: 'start', maxW: 520 }, f); fadeIn(f, 0.7);
      const btn = node(null, 500, 795); rect(390, 768, 220, 56, 28, C.blue, btn); text('Submit', 500, 797, { size: 28, color: C.white, middle: true }, btn); pop(btn, 1.0);
      A(btn, 2.0, 0.3, (s, q) => { s.s *= 1 - 0.12 * Math.sin(q * Math.PI); });
      const ar = node(null, 980, 590); path('M900 590 L1050 590', 'none', ar, { stroke: C.grey, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-dasharray': '4 18' }); slide(ar, 2.4, -40, 0);
      const em = node(null, 1440, 590); rect(1100, 400, 680, 380, 30, C.white, em, { stroke: '#c9d4e0', 'stroke-width': 4 });
      rect(1150, 450, 90, 64, 10, C.grey, em); path('M1150 450 L1195 490 L1240 450', 'none', em, { stroke: C.white, 'stroke-width': 6, 'stroke-linejoin': 'round' });
      text('no-reply@', 1270, 495, { size: 30, weight: 600, color: C.grey, anchor: 'start' }, em);
      text('"Thank you. Your prayer\nrequest has been received."', 1150, 600, { size: 36, weight: 600, color: C.ink, anchor: 'start', maxW: 590 }, em); slide(em, 2.8, 0, 60);
      tag('Automated email', 1440, 740, C.grey, 3.6, C.white, 30);
      sub('And that\'s usually where the story ends.', 990, 4.8, { color: C.grey, size: 44 });
  } },
  { dur: 7.5, bg: C.slate, build() {
      hd('But an automated email doesn\'t create impact.', 170, { size: 66 });
      named(SARAH, 520, 900, 1.3, 'Sarah', 0.3);
      const b = bubble(560, 330, 640, 120, '"Did anyone actually pray for me?"', { tail: 'left', size: 38 }); pop(b, 1.0); float(b, 6, 2.6);
      ['Day 1', 'Day 3', 'Day 7'].forEach((d, k) => { const x = 1080 + k * 230, g = node(null, x, 560); rect(x - 95, 470, 190, 190, 26, C.white, g);
        text(d, x, 540, { size: 36, color: C.navy }, g); text('No follow-up', x, 610, { size: 26, weight: 600, color: C.grey }, g); pop(g, 1.6 + k * 0.5); });
      sub('The request was received, but no one followed up.\nShe never knew if anyone prayed.', 820, 3.4, { x: 1310, size: 40, maxW: 900 });
  } },
  { dur: 9.0, bg: C.sky, build() {
      hd('When we follow up until God answers…', 160, { size: 68 });
      const line = node(null, CX, 520); rect(160, 512, 1600, 16, 8, C.navy, line); fadeIn(line, 0.3);
      const steps = [['Request', '"Pray for my\nmom\'s surgery"', C.coral], ['Day 1', '"Praying for\nyou, Sarah!"', C.blue], ['Day 3', '"How is your\nmom doing?"', C.blue], ['Day 6', 'Voice note:\n"Still praying!"', C.blue], ['Day 8', '"It\'s\nanswered! 🙌"', C.mint]];
      steps.forEach(([d, m, col], k) => { const x = 260 + k * 350; const dot = node(null, x, 520); circ(x, 520, 30, col, dot); pop(dot, 0.6 + k * 0.6);
        const l = node(null, x, 450); text(d, x, 455, { size: 36, color: C.navy }, l); fadeIn(l, 0.7 + k * 0.6);
        const b = bubble(x, 590, 320, 170, m, { tail: 'none', size: 34, fill: k === 4 ? C.mint : C.white, color: k === 4 ? C.white : C.ink }); pop(b, 0.8 + k * 0.6); });
      sub('…we\'re caring for them and believing with them.', 900, 4.2, { color: C.coral, size: 58, weight: 800 });
  } },
  { dur: 5.4, bg: C.navy, build() {
      hd('How PrayCrew works at DBU', 300, { color: C.white, size: 88 });
      [['1', 'Student small groups', C.coral], ['2', 'A central prayer team', C.mint]].forEach(([n, l, col], k) => {
        const x = 560 + k * 800, g = node(null, x, 640); circ(x - 260, 640, 60, col, g); text(n, x - 260, 640, { size: 64, color: C.white, middle: true }, g);
        text(l, x - 180, 662, { size: 52, color: C.white, anchor: 'start', maxW: 560 }, g); slide(g, 1.0 + k * 0.5, 0, 60); });
  } },
  { dur: 8.0, bg: C.cream, build() {
      tag('1', 220, 150, C.coral, 0.1, C.white, 40); hd('Student small groups', 170, { x: 300, anchor: 'start', size: 72 });
      [['Bible study', 360], ['Dorm hall', 760], ['Athletes', 1160], ['Life group', 1560]].forEach(([l, x], k) => {
        const g = miniGroup(x, 520, 6, 1.35); pop(g, 0.5 + k * 0.25); pulse(g, 2.0 + k * 0.2, 0.04, 1.4);
        const t = node(null, x, 760); text(l, x, 770, { size: 42, color: C.navy }, t); fadeIn(t, 0.7 + k * 0.25); });
      sub('Each group shares requests in one place\nand prays for each other during the week.', 920, 2.2, { size: 44 });
  } },
  { dur: 4.8, bg: C.sky, app: Object.assign({ clip: 'crews', st: { en: 3.6 } }, APPWIN), build() {
      appL('Every group gets\nits own crew.', 'Students pray for one another,\nnot just on the day they meet.');
  } },
  { dur: 9.0, bg: C.sky, build() {
      tag('2', 220, 150, C.mint, 0.1, C.white, 40); hd('A central prayer team', 170, { x: 300, anchor: 'start', size: 72 });
      const br = browser(120, 300, 760, 560, 'DBU website  ·  Prayer', 0.3);
      const f = node(null, 500, 600); text('How can we pray for you?', 500, 440, { size: 40, color: C.navy, maxW: 640 }, f);
      [500, 590].forEach(y => rect(200, y, 600, 64, 14, C.slate, f)); rect(200, 680, 600, 110, 14, C.slate, f);
      fadeIn(f, 0.6);
      const btn = node(null, 500, 830); rect(380, 800, 240, 64, 32, C.blue, btn); text('Send', 500, 832, { size: 32, color: C.white, middle: true }, btn); pop(btn, 0.9);
      const team = node(null, 1450, 580); circ(1450, 580, 300, C.white, team); pop(team, 0.5);
      [[1450, 520, JOSH], [1300, 640, W1], [1600, 640, W3], [1370, 760, W2], [1530, 760, W4]].forEach(([x, y, l], k) => { const p = person(x, y, 0.42, l); pop(p, 0.8 + k * 0.1); });
      const tl = node(null, 1450, 940); text('Central prayer team', 1450, 950, { size: 40, color: C.navy }, tl); fadeIn(tl, 1.0);
      for (let k = 0; k < 4; k++) { const c = node(null, 820, 600); rect(780, 580, 80, 52, 8, [C.coral, C.mustard, C.lav, C.peach][k], c);
        const a = arc(840, 600, 1240, 560, -0.15, C.navy, 9, 0.1, null, false); a.pa.setAttribute('opacity', 0); a.along(c, 2.0 + k * 0.7, 1.0); }
      sub('Every request from the website goes to one dedicated team.', 1030, 2.6, { size: 40 });
  } },
  { dur: 7.0, bg: C.cream, build() {
      hd('No app. No account.', 190, { size: 84 });
      named(SARAH, 440, 820, 1.3, 'Sarah', 0.3);
      const lp = node(null, 620, 680); rect(560, 600, 220, 140, 14, C.navy, lp); rect(574, 612, 192, 116, 8, C.sky, lp); rect(530, 740, 280, 18, 9, '#a9b7c6', lp); pop(lp, 0.6);
      [[false, 'Download an app', 400], [false, 'Create an account', 560], [true, 'Just share the request', 720]].forEach(([ok, s, y], k) => {
        (ok ? vMark : xMark)(1000, y, 1.2, 1.0 + k * 0.6); const g = node(null, 1090, y); text(s, 1090, y + 18, { size: 52, weight: 700, color: ok ? C.navy : C.grey, anchor: 'start', maxW: 760 }, g); slide(g, 1.1 + k * 0.6, -40, 0, 0.4); });
      sub('The person who asks for prayer doesn\'t need to download anything.', 990, 3.0, { size: 38, color: C.grey });
  } },
  { dur: 7.0, bg: C.navy, build() {
      hd('Every time someone prays,\nshe gets notified.', 230, { x: 620, size: 66, color: C.white, maxW: 1000 });
      named(SARAH, 620, 1010, 1.15, '', 0.3);
      const ph = phoneMock(1150, 120, 560, 880, 0.2);
      ['Josh prayed for you 🙏', 'Anna prayed for you 🙏', 'David sent a voice prayer', 'Josh prayed for you again'].forEach((s, k) => notif(1430, 250 + k * 150, 490, s, 1.0 + k * 0.8));
      hearts([[420, 640], [820, 600]], 2.2, 120);
      sub('She knows she\'s not alone.', 470, 3.6, { x: 620, color: C.mustard, size: 48, weight: 800, maxW: 1000 });
  } },
  { dur: 8.5, bg: C.slate, build() {
      hd('The culture isn\'t built by the technology.', 170, { size: 66 });
      const c = reqCard(160, 400, 560, '"Pray for my mom."', 1.0, { h: 200, size: 40 });
      const ar = node(null, 900, 500); path('M780 500 L1020 500', 'none', ar, { stroke: C.navy, 'stroke-width': 14, 'stroke-linecap': 'round' }); path('M1000 460 L1050 500 L1000 540 Z', C.navy, ar); slide(ar, 1.8, -60, 0);
      named(JOSH, 1300, 640, 1.3, 'Josh', 2.2);
      tag('Assigned to Josh', 1300, 760, C.coral, 2.6, C.white, 34);
      sub('It\'s built when every request is assigned to someone\nwho intentionally follows up.', 920, 3.4, { size: 46, color: C.navy, weight: 700 });
  } },
  { dur: 8.0, bg: C.cream, build() {
      hd('Three ways to follow up', 160, { size: 74 });
      tile(460, 480, 'key', 'Type a prayer', C.blue, 0.6);
      tile(960, 480, 'mic', 'Record a voice prayer', C.coral, 1.3);
      tile(1460, 480, 'cam', 'Record a short video', C.mint, 2.0);
      sub('Personal, intentional, and something she can come back to.', 950, 3.0, { size: 42 });
  } },
  { dur: 4.8, bg: C.sky, app: Object.assign({ clip: 'followup', st: { en: 37.8 } }, APPWIN), build() {
      appL('Make it personal.', 'A 30-second video prayer\nby name can change someone\'s week.');
  } },
  { dur: 8.5, bg: C.navy, build() {
      hd('Keep following up until she tells you…', 160, { size: 62, color: C.white });
      const c = node(null, 700, 560); rect(260, 340, 880, 420, 40, C.white, c);
      text('Sarah', 700, 450, { size: 52, color: C.navy }, c); text('"Mom\'s surgery went great!"', 700, 545, { size: 54, color: C.mint, maxW: 800 }, c);
      rect(540, 620, 320, 84, 42, C.mustard, c); text('Answered', 700, 663, { size: 42, color: C.navy, middle: true }, c); slide(c, 0.5, 0, 100);
      for (let i = 0; i < 22; i++) { const x = 220 + (i * 71) % 1500, cf = node(null, x, 300); rect(x, 300, 18, 30, 4, [C.coral, C.mustard, C.mint, C.lav, C.sky][i % 5], cf);
        A(cf, 1.6 + (i % 6) * 0.08, 2.5, (s, q) => { s.ty += 800 * q; s.r += 360 * q * (i % 2 ? 1 : -1); s.o *= q > 0 && q < 1 ? 1 : 0; }); }
      const t = node(null, 1500, 560); rect(1270, 420, 460, 280, 30, C.mustard, t); text('Testimony\ncollected', 1500, 530, { size: 52, color: C.navy }, t);
      text('(with permission)', 1500, 660, { size: 30, weight: 600, color: C.navy }, t); pop(t, 2.8);
      sub('Every answered prayer becomes a story your community can celebrate.', 920, 3.6, { size: 40, color: C.sky });
  } },
  { dur: 9.5, bg: C.cream, build() {
      hd('Share what God is doing with your alumni', 150, { size: 64 });
      const m = node(null, 620, 600); rect(160, 270, 920, 700, 30, C.white, m, { stroke: '#c9d4e0', 'stroke-width': 4 }); rect(160, 270, 920, 90, 30, C.navy, m); rect(160, 320, 920, 40, 0, C.navy, m);
      text('DBU Alumni Newsletter', 620, 330, { size: 36, color: C.white }, m);
      text('This semester our prayer team prayed', 620, 450, { size: 36, weight: 600, color: C.ink, maxW: 820 }, m);
      const n1 = text('0', 420, 590, { size: 110, color: C.coral }, m); countUp(n1, 2480, 1.2, 1.6); text('times', 420, 650, { size: 34, color: C.navy }, m);
      const n2 = text('0', 820, 590, { size: 110, color: C.blue }, m); countUp(n2, 136, 1.2, 1.6); text('requests', 820, 650, { size: 34, color: C.navy }, m);
      text('"Mom\'s surgery went great!" — a DBU student', 620, 780, { size: 32, weight: 600, color: C.mint, maxW: 820 }, m);
      rect(420, 840, 400, 70, 35, C.coral, m); text('Share a prayer request', 620, 876, { size: 28, color: C.white, middle: true }, m); slide(m, 0.4, 0, 80);
      const tp = node(null, 1500, 600); text('Top topics', 1500, 330, { size: 44, color: C.navy }, tp); fadeIn(tp, 2.0);
      [['Health', 0.9, C.coral], ['Family', 0.75, C.blue], ['Career', 0.6, C.mint], ['Faith', 0.5, C.lav], ['Finances', 0.35, C.mustard]].forEach(([l, v, col], k) => {
        const y = 420 + k * 105, g = node(null, 1500, y); text(l, 1240, y + 12, { size: 32, weight: 700, color: C.navy, anchor: 'start' }, g); fadeIn(g, 2.2 + k * 0.2);
        const r = rect(1430, y - 22, 0.01, 44, 22, col, null); growW(r, 330 * v, 2.3 + k * 0.2); });
      sub('Example numbers', 1040, 2.0, { x: 1500, size: 26, color: C.grey });
  } },
  { dur: 5.6, bg: C.navy, app: { image: 'media/portal.png', zoom: [[0, 0, 1657, 936], [0, 60, 1100, 621]], win: { x: 420, y: 250, w: 1080, h: 610 }, radius: 14 }, build() {
      hd('For leadership: one central dashboard', 140, { size: 66, color: C.white });
      const lp = node(null, CX, 600); rect(390, 220, 1140, 670, 26, '#c9d4e0', lp);
      path('M300 890 L1620 890 L1560 950 L360 950 Z', '#a9b7c6', lp); slide(lp, 0.05, 0, 120, 0.5);
      sub('Prayers, requests and topics in one place.', 1010, 1.0, { size: 40, color: C.sky });
  } },
  { dur: 5.0, bg: C.sky, app: Object.assign({ clip: 'groupmetrics', st: { en: 17.5 } }, APPWIN), build() {
      appL('A pastoral tool.', 'Get a better pulse of what your\nstudents and alumni are carrying.');
  } },
  { dur: 9.0, bg: C.sky, build() {
      const steps = [['Share', C.coral], ['Assign', C.mustard], ['Pray', C.blue], ['Follow up', C.mint], ['Answered', C.lav], ['Celebrate', C.peach]];
      const R = 330, cy = 560;
      const cen = node(null, CX, cy); circ(CX, cy, 210, C.white, cen); text('A culture of\nintentional\nprayer', CX, cy - 40, { size: 44, color: C.navy }, cen); pop(cen, 0.3);
      steps.forEach(([l, col], k) => { const a = -Math.PI / 2 + k * Math.PI / 3, x = CX + Math.cos(a) * R * 1.45, y = cy + Math.sin(a) * R;
        const g = node(null, x, y); rect(x - 150, y - 50, 300, 100, 50, col, g); text(l, x, y, { size: 40, color: C.navy, middle: true, maxW: 270 }, g); pop(g, 0.8 + k * 0.45);
        const b = -Math.PI / 2 + (k + 0.5) * Math.PI / 3, d = node(null, CX + Math.cos(b) * R * 1.3, cy + Math.sin(b) * R * 0.95);
        circ(CX + Math.cos(b) * R * 1.3, cy + Math.sin(b) * R * 0.95, 9, C.navy, d); pop(d, 1.0 + k * 0.45); });
      sub('The more people see prayers answered, the more they share.', 1010, 3.8, { size: 42 });
  } },
  { dur: 6.0, bg: C.navy, build() {
      hd('Intentional prayer means\nwe believe with them.', 380, { size: 96, color: C.white, t0: 0.3 });
      sub('PrayCrew  ×  Dallas Baptist University', 760, 1.6, { color: C.mustard, size: 50, weight: 800 });
      hearts([[260, 380], [1660, 360], [300, 820], [1620, 840]], 2.0);
  } },
  { dur: 7.0, bg: C.white, build() {
      const ic = node(null, 640, 470); el('image', { href: 'media/logo_icon.png', x: 470, y: 300, width: 340, height: 340 }, ic); pop(ic, 0.3, 0.6);
      hd('PrayCrew', 820, { x: 640, size: 110, color: C.navy, t0: 0.7 });
      hd('Let\'s build it\ntogether.', 360, { x: 1340, size: 84, color: C.navy, t0: 1.3, maxW: 900 });
      const ap = node(null, 1340, 700); el('image', { href: 'media/badge_apple.png', x: 990, y: 640, width: 330, height: 102 }, ap);
      el('image', { href: 'media/badge_google.png', x: 1345, y: 637, width: 347, height: 107 }, ap); slide(ap, 2.0, 0, 50);
      sub('Available on iPhone and Android', 840, 2.2, { x: 1340, size: 34, color: C.grey });
  } },
];
const V = build(SCENES);
function buildScene(i, l) { return V.buildScene(i, l); }
function sceneCount() { return V.sceneCount(); }
