// PrayCrew getting started for Austin's small group, landscape 1920x1080. Loaded after flat.js, series.js and vo/jn_durs.js.
// 2D explainer scenes around real app recordings (render.py overlays app.rec into PHWIN).
const CX = W / 2;
const PHWIN = { x: 1250, y: 105, w: 420, h: 854 };
const U = '/mnt/user-data/uploads/';
const R = n => U + 'ScreenRecording_10-20-2026_' + n + '.mp4';
const REC = { create: R('12-02-08_1_2'), approve: R('12-06-08_1'), landing: R('14-38-39_1'), pr: R('12-22-58_1_1'), fu: R('13-00-26_1'),
  chat: R('14-04-08_1_1'), gm: R('16-55-32_1'), remember: R('17-03-35_1'), guided: R('15-37-52_1_1'),
  notif: U + 'e3abaafc-PrayCrew_video_notification.mp4', web: U + '83a1fc5d-PrayCrew_Walkthrough_3_Branded-Prayer-Forms_EN.mp4' };
const REC_M = R('16-04-03_1_1');
const PHONE_CROP = [0, 150, 1170, 2382];
const rec = (src, segs, o = {}) => Object.assign({ rec: src, segs, crop: PHONE_CROP, win: PHWIN, radius: 34 }, o);
const D = (typeof AU_DURS !== 'undefined') ? AU_DURS : Array(17).fill(9);
const SERGIO = { skin: 1, hair: 0, shirt: 1, style: 'short' };
const MOM = { skin: 4, hair: 1, shirt: 7, style: 'bun' }, MAN = { skin: 3, hair: 2, shirt: 3, style: 'curly' }, GIRL = { skin: 0, hair: 3, shirt: 4, style: 'long' };
const CREW4 = [{ skin: 0, hair: 1, shirt: 2, style: 'bun' }, { skin: 3, hair: 2, shirt: 4, style: 'short' }, { skin: 4, hair: 1, shirt: 7, style: 'long' }, { skin: 1, hair: 0, shirt: 3, style: 'short' }];

function hd(str, y, o = {}) {
  const x = o.x || CX, g = node(null, x, y);
  text(str, x, y, { size: o.size || 76, color: o.color || C.navy, weight: o.weight || 800, maxW: o.maxW || 1700, anchor: o.anchor }, g);
  slide(g, o.t0 == null ? 0.1 : o.t0, 0, 50, 0.6); return g;
}
function sub(str, y, t0, o = {}) { return hd(str, y, Object.assign({ size: 46, weight: 600, t0 }, o)); }
function kicker(str, t0 = 0.05, x = 640, y = 150, dark = false) { return pill(x, y, str, dark ? C.mustard : C.navy, t0, dark ? C.navy : C.white, 28); }
// left column next to the real app in the phone frame
function appL(k, head, body, o = {}) {
  if (k) kicker(k, 0.05, 640, 170, o.dark);
  hd(head, o.hy || 400, { x: 640, size: o.hs || 74, color: o.dark ? C.white : C.navy, maxW: 1000, t0: 0.15 });
  if (body) sub(body, o.by || 610, 0.7, { x: 640, size: 44, color: o.dark ? C.sky : C.navy, maxW: 1000 });
  const ph = phoneFrame(PHWIN.x - 22, PHWIN.y - 34, PHWIN.w + 44, PHWIN.h + 70); slide(ph, 0.05, 0, 120, 0.5);
}
function card(x, y, w, h, col, label, t0, icon, lsize = 44) {
  const g = node(null, x, y); rect(x - w / 2, y - h / 2, w, h, 40, col, g);
  if (icon) icon(x, y - 50, g);
  text(label, x, y + h / 2 - 70, { size: lsize, color: C.white, maxW: w - 60 }, g); pop(g, t0); return g;
}
function laptop(x, y, w, h, t0, url) { // browser window with an address bar; returns {g, top}
  const g = node(null, x + w / 2, y + h / 2); rect(x - 24, y - 24, w + 48, h + 48, 26, '#c9d4e0', g); rect(x, y, w, h, 10, C.white, g);
  rect(x, y, w, 56, 10, '#eef2f6', g); [0, 1, 2].forEach(k => circ(x + 30 + k * 26, y + 28, 8, [C.coral, C.mustard, C.mint][k], g));
  if (url) { rect(x + 120, y + 12, w - 160, 32, 16, C.white, g); text(url, x + 140, y + 36, { size: 22, weight: 600, color: C.grey, anchor: 'start', maxW: w - 200 }, g); }
  path(`M${x - 90} ${y + h + 24} L${x + w + 90} ${y + h + 24} L${x + w + 40} ${y + h + 80} L${x - 40} ${y + h + 80} Z`, '#a9b7c6', g);
  if (t0 != null) slide(g, t0, 0, 100, 0.5); return g;
}
function envelope(x, y, s, col, p) {
  const g = node(p, x, y); rect(x - 60 * s, y - 40 * s, 120 * s, 80 * s, 10 * s, col, g);
  path(`M${x - 60 * s} ${y - 36 * s} L${x} ${y + 8 * s} L${x + 60 * s} ${y - 36 * s}`, 'none', g, { stroke: C.white, 'stroke-width': 6 * s, 'stroke-linejoin': 'round' }); return g;
}
function lock(x, y, s, col, p) {
  const g = node(p, x, y); path(`M${x - 22 * s} ${y - 8 * s} L${x - 22 * s} ${y - 28 * s} Q${x - 22 * s} ${y - 54 * s} ${x} ${y - 54 * s} Q${x + 22 * s} ${y - 54 * s} ${x + 22 * s} ${y - 28 * s} L${x + 22 * s} ${y - 8 * s}`, 'none', g, { stroke: col, 'stroke-width': 9 * s });
  rect(x - 36 * s, y - 10 * s, 72 * s, 58 * s, 10 * s, col, g); circ(x, y + 16 * s, 8 * s, C.white, g); return g;
}
function hands(x, y, s, col, p) { // praying hands, simple
  const g = node(p, x, y);
  path(`M${x - 4 * s} ${y + 50 * s} L${x - 4 * s} ${y - 40 * s} Q${x - 10 * s} ${y - 62 * s} ${x - 24 * s} ${y - 50 * s} L${x - 46 * s} ${y + 10 * s} L${x - 46 * s} ${y + 50 * s} Z`, col, g);
  path(`M${x + 4 * s} ${y + 50 * s} L${x + 4 * s} ${y - 40 * s} Q${x + 10 * s} ${y - 62 * s} ${x + 24 * s} ${y - 50 * s} L${x + 46 * s} ${y + 10 * s} L${x + 46 * s} ${y + 50 * s} Z`, col, g); return g;
}
function avatar(x, y, r, k, p) { const g = node(p, x, y); circ(x, y, r, SHIRTS[k % 8], g); circ(x, y - r * 0.18, r * 0.42, SKINS[k % 6], g); return g; }
function miniReq(x, y, w, str, col, p) { const g = node(p, x, y); rect(x - w / 2, y - 34, w, 68, 16, C.white, g); rect(x - w / 2, y - 34, 10, 68, 5, col, g);
  text(str, x - w / 2 + 28, y + 11, { size: 28, weight: 700, color: C.ink, anchor: 'start', maxW: w - 50 }, g); return g; }


function step(n, x = 640, y = 170, dark = false) { return kicker('STEP ' + n, 0.05, x, y, dark); }
function phoneMock2(t0) { // 2D app screen in the phone window (for steps without a recording)
  const ph = phoneFrame(PHWIN.x - 22, PHWIN.y - 34, PHWIN.w + 44, PHWIN.h + 70); slide(ph, 0.05, 0, 120, 0.5);
  const g = node(null, PHWIN.x + PHWIN.w / 2, PHWIN.y + PHWIN.h / 2); rect(PHWIN.x, PHWIN.y, PHWIN.w, PHWIN.h, 34, '#fbf6ee', g); fadeIn(g, 0.3, 0.3); return g;
}
const GUYS = [{ skin: 0, hair: 1, shirt: 2, style: 'short' }, { skin: 3, hair: 2, shirt: 4, style: 'short' }, { skin: 1, hair: 0, shirt: 1, style: 'short' }, { skin: 4, hair: 3, shirt: 3, style: 'curly' }, { skin: 2, hair: 1, shirt: 6, style: 'short' }];
const SCENES = [
  // 0 – welcome
  { dur: D[0], bg: C.white, build() {
      const ic = node(null, CX, 300); el('image', { href: 'media/logo_icon.png', x: CX - 110, y: 190, width: 220, height: 220 }, ic); pop(ic, 0.2, 0.6);
      hd('Welcome, Austin!', 540, { size: 100, t0: 0.5 });
      sub('Getting started with PrayCrew in your small group', 670, 1.4, { size: 50, color: C.blue, weight: 700 });
      const s = node(null, CX, 860); ['Create', 'Invite', 'Approve', 'Share', 'Pray', 'Follow up'].forEach((l, k) => {
        const x = CX - 625 + k * 250, g = node(s, x, 860); rect(x - 110, 825, 220, 70, 35, [C.coral, C.mustard, C.mint, C.lav, C.blue, C.navy][k], g);
        text((k + 1) + ' · ' + l, x, 860, { size: 28, color: C.white, middle: true }, g); pop(g, 3.6 + k * 0.35); });
  } },
  // 1 – what a crew is
  { dur: D[1], bg: C.cream, build() {
      hd('A crew is a private prayer group', 180, { size: 76, t0: 0.2 });
      sub('for the people you already care about', 290, 1.4, { size: 50, color: C.blue, weight: 700 });
      const room = node(null, CX, 700); rect(CX - 620, 470, 1240, 470, 40, C.white, room); fadeIn(room, 3.2);
      rect(CX - 320, 800, 640, 34, 17, '#c9a57a', room);
      [[GUYS[0], CX - 420], [GUYS[1], CX - 200], [GUYS[2], CX], [GUYS[3], CX + 200], [GUYS[4], CX + 420]].forEach(([lk, x], k) => named(lk, x, 900, 0.95, '', 3.6 + k * 0.25));
      const l = node(null, CX, 1010); text('Your small group', CX, 1010, { size: 40, color: C.navy }, l); fadeIn(l, 5.2);
      hearts([[CX - 520, 520], [CX + 520, 520]], 6.0);
  } },
  // 2 – create (app)
  { dur: D[2], bg: C.sky, app: rec(REC.create, [[6.2, 26.5]]), build() {
      step(1); hd('Create your crew', 380, { x: 640, size: 80, maxW: 1000, t0: 0.15 });
      sub('Tap New Crew\nand give it a name.', 580, 0.8, { x: 640, size: 48, color: C.navy, maxW: 1000 });
      const ph = phoneFrame(PHWIN.x - 22, PHWIN.y - 34, PHWIN.w + 44, PHWIN.h + 70); slide(ph, 0.05, 0, 120, 0.5);
  } },
  // 3 – small group setting (app)
  { dur: D[3], bg: C.sky, app: rec(REC.create, [[34, 46.5]]), build() {
      appL(null, 'Choose\n"Small group"', 'Everyone in the crew\nsees every request.');
  } },
  // 4 – QR code (app)
  { dur: D[4], bg: C.sky, app: rec(REC.create, [[56, 69.5]]), build() {
      step(2); hd('Invite your group', 380, { x: 640, size: 80, maxW: 1000, t0: 0.15 });
      sub('Show your crew\'s QR code,\nor copy the link and text it.', 580, 0.8, { x: 640, size: 46, color: C.navy, maxW: 1000 });
      const ph = phoneFrame(PHWIN.x - 22, PHWIN.y - 34, PHWIN.w + 44, PHWIN.h + 70); slide(ph, 0.05, 0, 120, 0.5);
  } },
  // 5 – before scanning: download + account, then scan (2D)
  { dur: D[5], bg: C.cream, build() {
      pill(CX, 120, 'IMPORTANT · BEFORE SCANNING', C.coral, 0.1, C.white, 30);
      hd('Each person needs to:', 240, { size: 70, t0: 0.4 });
      [['1', 'Download\nPrayCrew', C.blue, 1.8, (x, y, g) => { rect(x - 60, y - 100, 120, 200, 20, C.white, g); el('image', { href: 'media/logo_icon.png', x: x - 40, y: y - 40, width: 80, height: 80 }, g); }],
       ['2', 'Create an\naccount', C.mint, 4.4, (x, y, g) => { circ(x, y - 40, 44, C.white, g); path(`M${x - 80} ${y + 90} Q${x} ${y - 10} ${x + 80} ${y + 90} Z`, C.white, g); }],
       ['3', 'Scan your\ncrew\'s QR code', C.coral, 7.2, (x, y, g) => { const q = node(g, x, y); rect(x - 85, y - 85, 170, 170, 18, C.white, q); qr(x, y, 0.8, q); }]
      ].forEach(([n, l, col, t, icon], k) => {
        const x = 440 + k * 520, g = node(null, x, 620); rect(x - 220, 380, 440, 480, 40, col, g);
        circ(x - 170, 430, 34, C.navy, g); text(n, x - 170, 432, { size: 40, color: C.white, middle: true }, g);
        icon(x, 560, g); text(l, x, 760, { size: 42, color: C.white }, g); pop(g, t);
        if (k < 2) { const ar = node(null, x + 260, 620); path(`M${x + 240} 600 L${x + 280} 620 L${x + 240} 640 Z`, C.navy, ar); fadeIn(ar, t + 0.6); } });
      sub('Then they ask to join, and you approve them.', 960, 9.4, { size: 44, color: C.navy, weight: 800 });
  } },
  // 6 – approve (app)
  { dur: D[6], bg: C.sky, app: rec(REC.approve, [[18, 36.7]]), build() {
      step(3); hd('Approve with\none tap', 400, { x: 640, size: 80, maxW: 1000, t0: 0.15 });
      sub('Now you\'re a crew.', 620, 0.8, { x: 640, size: 48, color: C.navy, maxW: 1000 });
      const ph = phoneFrame(PHWIN.x - 22, PHWIN.y - 34, PHWIN.w + 44, PHWIN.h + 70); slide(ph, 0.05, 0, 120, 0.5);
  } },
  // 7 – share a prayer request (2D phone)
  { dur: D[7], bg: C.sky, build() {
      step(4); hd('Share a prayer\nrequest', 380, { x: 640, size: 80, maxW: 1000, t0: 0.15 });
      sub('Tap New Prayer, write what\'s\non your heart, choose your\ncrew, and share.', 620, 0.8, { x: 640, size: 44, color: C.navy, maxW: 1000 });
      const scr = phoneMock2(); const X = PHWIN.x, Y = PHWIN.y, Wd = PHWIN.w;
      text('New prayer', X + Wd / 2, Y + 80, { size: 34, color: C.navy }, scr);
      const box = node(scr, X + Wd / 2, Y + 260); rect(X + 30, Y + 130, Wd - 60, 240, 20, C.white, box, { stroke: '#e4d6c4', 'stroke-width': 2 });
      const words = ['Please pray for', 'my dad. He has a', 'job interview on', 'Friday.'];
      words.forEach((w, k) => { const t = node(box, 0, 0); text(w, X + 54, Y + 190 + k * 46, { size: 30, weight: 600, color: C.ink, anchor: 'start' }, t); fadeIn(t, 1.6 + k * 0.7, 0.3); });
      text('Share with', X + 40, Y + 430, { size: 26, weight: 700, color: C.grey, anchor: 'start' }, scr);
      const chip = node(scr, X + Wd / 2, Y + 490); rect(X + 30, Y + 455, Wd - 60, 72, 36, C.mint, chip); text('Thursday Small Group ✓', X + Wd / 2, Y + 491, { size: 24, maxW: Wd - 90, color: C.white, middle: true }, chip); pop(chip, 4.6);
      const btn = node(scr, X + Wd / 2, Y + 780); rect(X + 30, Y + 740, Wd - 60, 84, 42, C.navy, btn); text('Share prayer', X + Wd / 2, Y + 782, { size: 32, color: C.white, middle: true }, btn); pop(btn, 6.0); pulse(btn, 7.0, 0.08, 0.5);
      const ok = node(null, X + Wd / 2, Y + 640); rect(X + 30, Y + 600, Wd - 60, 76, 20, C.ink, ok); text('Shared with your crew ✓', X + Wd / 2, Y + 638, { size: 24, maxW: Wd - 90, color: C.white, middle: true }, ok); pop(ok, 7.6);
  } },
  // 8 – tap the hands (app)
  { dur: D[8], bg: C.navy, app: rec(REC.fu, [[2.3, 12]]), build() {
      step(5, 640, 170, true); hd('Tap the\npraying hands', 400, { x: 640, size: 80, color: C.white, maxW: 1000, t0: 0.15 });
      sub('They get a notification\nthat you prayed.', 620, 0.8, { x: 640, size: 48, color: C.sky, maxW: 1000 });
      const ph = phoneFrame(PHWIN.x - 22, PHWIN.y - 34, PHWIN.w + 44, PHWIN.h + 70); slide(ph, 0.05, 0, 120, 0.5);
  } },
  // 9 – how many prayed (app)
  { dur: D[9], bg: C.navy, app: rec(REC.pr, [[2.6, 20.6]]), build() {
      appL(null, 'See who\'s\npraying for you', 'How many times,\nand by whom.', { dark: true });
  } },
  // 10 – follow up (app)
  { dur: D[10], bg: C.sky, app: rec(REC.fu, [[30, 38.6], [44, 56], [78, 90]]), build() {
      step(6); hd('Follow up', 380, { x: 640, size: 80, maxW: 1000, t0: 0.15 });
      sub('A written prayer · a voice note\n· a short video', 560, 0.8, { x: 640, size: 46, color: C.navy, maxW: 1000 });
      sub('Check in again as things change.', 760, 7.0, { x: 640, size: 42, color: C.coral, weight: 800, maxW: 1000 });
      const ph = phoneFrame(PHWIN.x - 22, PHWIN.y - 34, PHWIN.w + 44, PHWIN.h + 70); slide(ph, 0.05, 0, 120, 0.5);
  } },
  // 11 – more inside
  { dur: D[11], bg: C.navy, build() {
      hd('There\'s more inside\nevery crew', 470, { size: 96, color: C.white, t0: 0.2 });
      ['Chat', 'Metrics', 'Remember'].forEach((l, k) => { const x = CX - 380 + k * 380, g = node(null, x, 800); rect(x - 150, 760, 300, 80, 40, [C.mustard, C.mint, C.coral][k], g);
        text(l, x, 800, { size: 38, color: C.navy, middle: true }, g); pop(g, 1.2 + k * 0.4); });
  } },
  // 12 – chat (app)
  { dur: D[12], bg: C.sky, app: rec(REC.chat, [[6, 18], [44, 52], [118, 128]]), build() {
      appL('CHAT', 'Your crew\'s\nprivate chat', 'Messages, voice notes,\nphotos and polls.');
  } },
  // 13 – crew metrics (app)
  { dur: D[13], bg: C.sky, app: rec(REC.gm, [[1.6, 13.6], [21.4, 26.4]]), build() {
      appL('METRICS', 'Your crew\'s\npulse', 'Requests, answered prayers,\nwho\'s praying and what\nyou pray about.');
  } },
  // 14 – personal metrics (app)
  { dur: D[14], bg: C.sky, app: rec(REC_M, [[3.4, 20.9]]), build() {
      appL('METRICS', 'Your prayer life', 'Your daily habit, and how\nmany times others prayed\nfor you.');
  } },
  // 15 – remember (app)
  { dur: D[15], bg: C.sky, app: rec(REC.remember, [[1.4, 19.3]]), build() {
      appL('REMEMBER', 'Remember what\nGod has done', 'A video of your crew\'s answered\nprayers every month, and one\nfor the whole year.');
  } },
  // 16 – close + download
  { dur: D[16] + 3.53, bg: C.white, build() {
      hd('Pray. Follow up. Remember.', 200, { size: 84, t0: 0.4 });
      sub('We\'d love to hear how it goes with your group.', 320, 5.6, { size: 46, color: C.blue, weight: 700 });
      const ic = node(null, CX, 560); el('image', { href: 'media/logo_icon.png', x: CX - 120, y: 440, width: 240, height: 240 }, ic); pop(ic, 1.2, 0.6);
      hd('PrayCrew', 770, { size: 84, t0: 1.6 });
      const b = node(null, CX, 920); el('image', { href: 'media/badge_apple.png', x: CX - 420, y: 870, height: 100, width: 330 }, b);
      el('image', { href: 'media/badge_google.png', x: CX + 50, y: 870, height: 100, width: 340 }, b); fadeIn(b, 2.4);
  } },
];
const V = build(SCENES);
function buildScene(i, l) { return V.buildScene(i, l); }
function sceneCount() { return V.sceneCount(); }
