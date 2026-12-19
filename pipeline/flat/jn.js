// PrayCrew for Jesus.net – demo video, landscape 1920x1080. Loaded after flat.js, series.js and vo/jn_durs.js.
// 2D explainer scenes around real app recordings (render.py overlays app.rec into PHWIN).
const CX = W / 2;
const PHWIN = { x: 1250, y: 105, w: 420, h: 854 };
const U = '/mnt/user-data/uploads/';
const R = n => U + 'ScreenRecording_10-20-2026_' + n + '.mp4';
const REC = { create: R('12-02-08_1_2'), approve: R('12-06-08_1'), landing: R('14-38-39_1'), pr: R('12-22-58_1_1'), fu: R('13-00-26_1'),
  chat: R('14-04-08_1_1'), gm: R('16-55-32_1'), remember: R('17-03-35_1'), guided: R('15-37-52_1_1'),
  notif: U + 'e3abaafc-PrayCrew_video_notification.mp4', web: U + '83a1fc5d-PrayCrew_Walkthrough_3_Branded-Prayer-Forms_EN.mp4' };
const PHONE_CROP = [0, 150, 1170, 2382];
const rec = (src, segs, o = {}) => Object.assign({ rec: src, segs, crop: PHONE_CROP, win: PHWIN, radius: 34 }, o);
const D = (typeof JN_DURS !== 'undefined') ? JN_DURS : Array(33).fill(9);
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

const SCENES = [
  // 0 – every request is a person
  { dur: D[0], bg: C.cream, build() {
      hd('Every prayer request is a person.', 170, { size: 80, t0: 0.3 });
      [[MOM, 420, 'A mom in a\nhospital hallway', 2.0, C.coral], [MAN, CX, 'A young man who\njust lost his job', 4.4, C.mustard], [GIRL, 1500, 'Someone typing\nat 2 a.m.', 7.6, C.lav]].forEach(([look, x, l, t, col]) => {
        const bg = node(null, x, 560); circ(x, 560, 230, col, bg, { opacity: 0.25 }); pop(bg, t - 0.1);
        named(look, x, 760, 1.25, '', t);
        const lb = node(null, x, 900); text(l, x, 900, { size: 44, color: C.navy }, lb); fadeIn(lb, t + 0.3); });
      const ph = node(null, 1650, 640); rect(1600, 560, 100, 170, 18, C.navy, ph); rect(1610, 575, 80, 140, 10, C.sky, ph); pop(ph, 8.6);
      const moon = node(null, 1700, 360); circ(1700, 360, 46, C.mustard, moon); circ(1722, 345, 42, C.cream, moon); pop(moon, 8.2);
  } },
  // 1 – presence, not an answer
  { dur: D[1], bg: C.navy, build() {
      hd('What do they need most?', 200, { size: 70, color: C.white, t0: 0.3 });
      const a = node(null, CX, 470); text('An answer', CX, 500, { size: 110, color: C.grey }, a); fadeIn(a, 3.6);
      const st = node(null, CX, 470); const sr = rect(CX - 330, 462, 660, 14, 7, C.coral, st); growW(sr, 660, 5.6, 0.4); fadeIn(st, 5.6, 0.05);
      hd('Presence.', 760, { size: 150, color: C.mustard, t0: 6.3 });
      named(CREW4[1], 330, 980, 1.0, '', 6.8); named(MOM, 1590, 980, 1.0, '', 6.8);
      hearts([[330, 560], [1590, 560]], 7.2);
  } },
  // 2 – mission: culture first, the app is the tool
  { dur: D[2], bg: C.navy, build() {
      const ic = node(null, CX, 270); el('image', { href: 'media/logo_icon.png', x: CX - 110, y: 160, width: 220, height: 220 }, ic); pop(ic, 0.3, 0.6);
      hd('Cultivating a culture of\nintentional prayer', 520, { size: 86, color: C.white, t0: 0.9 });
      const t = node(null, CX, 860); rect(CX - 440, 800, 880, 120, 60, C.mustard, t); text('The app is simply the tool.', CX, 860, { size: 52, color: C.navy, middle: true }, t); pop(t, 5.8);
  } },
  // 2b – PrayCrew around the world
  { dur: D[3], bg: '#14273d', build() {
      const mp = node(null, 1290, 540); el('path', { d: MAP_LAND, fill: '#2a4766' }, mp); fadeIn(mp, 0.1, 0.8);
      const cols = { america: '#6EC1F2', europe: C.coral, africa: C.mustard, asia: C.lav, oceania: C.mint };
      let j = 0; Object.keys(MAP_PTS).forEach(k => MAP_PTS[k].forEach(([n, x, y]) => { const d = node(null, x, y); circ(x, y, 24, cols[k], d, { opacity: 0.28 }); circ(x, y, 9, cols[k], d);
        pop(d, 0.8 + j * 0.12); pulse(d, 2.0 + j * 0.05, 0.12, 1.6); j++; }));
      const a = node(null, 380, 380); const n1 = text('0', 110, 400, { size: 150, color: C.white, anchor: 'start' }, a); countUp(n1, 22, 0.8, 2.0);
      text('countries', 116, 470, { size: 46, weight: 600, color: C.sky, anchor: 'start' }, a); fadeIn(a, 0.6, 0.3);
      const b = node(null, 380, 600); const n2 = text('0', 110, 640, { size: 110, color: C.mustard, anchor: 'start' }, b); countUp(n2, 50000, 3.4, 1.6, '+');
      text('prayers offered', 116, 700, { size: 44, weight: 600, color: C.sky, anchor: 'start' }, b); fadeIn(b, 3.2, 0.3);
      const c = node(null, 380, 820); const n3 = text('0', 110, 860, { size: 110, color: C.mint, anchor: 'start' }, c); countUp(n3, 200, 5.6, 1.2, '+');
      text('prayer groups', 116, 920, { size: 44, weight: 600, color: C.sky, anchor: 'start' }, c); fadeIn(c, 5.4, 0.3);
  } },
  // 3 – my story: I submitted a request on Jesus.net
  { dur: D[4], bg: C.sky, build() {
      kicker('MY STORY', 0.05, CX, 110);
      laptop(220, 260, 820, 500, 0.3, 'jesus.net · prayer request');
      const f = node(null, 630, 520); text('How can we pray for you?', 630, 390, { size: 40, color: C.navy }, f);
      rect(300, 430, 660, 170, 16, C.slate, f); text('Please pray for wisdom and\nopen doors for my work…', 330, 490, { size: 30, weight: 600, color: C.ink, anchor: 'start' }, f);
      rect(780, 630, 180, 60, 30, C.blue, f); text('Send', 870, 660, { size: 30, color: C.white, middle: true }, f); fadeIn(f, 1.0);
      named(SERGIO, 1450, 1000, 1.35, '', 0.6);
      const e = node(null, 1450, 330); rect(1170, 230, 560, 200, 26, C.white, e); envelope(1250, 300, 0.7, C.blue, e);
      text('Thank you for your\nprayer request!', 1320, 300, { size: 34, color: C.navy, anchor: 'start' }, e); text('Automatic reply', 1320, 400, { size: 26, weight: 600, color: C.grey, anchor: 'start' }, e); pop(e, 5.4);
  } },
  // 4 – nine days later: 79 people prayed
  { dur: D[5], bg: C.cream, build() {
      hd('Nine days later…', 150, { size: 72, t0: 0.2 });
      for (let k = 0; k < 9; k++) { const x = 260 + k * 175, g = node(null, x, 330); rect(x - 70, 270, 140, 120, 18, k === 8 ? C.mint : C.white, g);
        text('Day ' + (k + 1), x, 342, { size: 32, color: k === 8 ? C.white : C.navy }, g); pop(g, 0.5 + k * 0.22); }
      const e = node(null, CX, 690); rect(360, 470, 1200, 470, 30, C.white, e); envelope(470, 540, 0.8, C.mint, e);
      text('79 people prayed for you', 560, 555, { size: 52, color: C.navy, anchor: 'start' }, e);
      for (let k = 0; k < 79; k++) { const x = 440 + (k % 20) * 54, y = 650 + Math.floor(k / 20) * 64; avatar(x, y, 22, k, e); }
      pop(e, 2.8, 0.6);
      const h = heart(1500, 520, 1.0, C.coral); pop(h, 6.4); pulse(h, 6.8, 0.1, 1.2);
  } },
  // 5 – for nine days, I couldn't see it
  { dur: D[6], bg: C.slate, build() {
      named(SERGIO, 430, 1000, 1.3, '', 0.2);
      const b = bubble(430, 330, 520, 120, '"Is anyone praying?"', { tail: 'down', size: 40 }); pop(b, 1.0);
      const wall = node(null, 1300, 560); rect(860, 260, 880, 640, 40, C.white, wall, { opacity: 0.55 }); fadeIn(wall, 2.6);
      for (let k = 0; k < 24; k++) { const g = node(null, 0, 0); avatar(940 + (k % 8) * 102, 400 + Math.floor(k / 8) * 150, 40, k + 3, g); A(g, 3.0 + k * 0.05, 0.4, (s, p) => { s.o *= 0.45 * p; }); }
      const lb = node(null, 1300, 860); text('Your prayer team', 1300, 860, { size: 44, color: C.navy }, lb); fadeIn(lb, 3.6);
      sub('Something beautiful was happening.\nI just couldn\'t see it.', 170, 5.6, { x: 1300, size: 46, color: C.navy, weight: 800, maxW: 900 });
  } },
  // 6 – what if…
  { dur: D[7], bg: C.navy, build() {
      hd('What if they could feel it\nwhile it\'s happening?', 330, { size: 82, color: C.white, t0: 0.6 });
      hd('…and your team kept walking with them?', 640, { size: 60, color: C.mustard, t0: 5.0 });
      for (let k = 0; k < 8; k++) { const x = 360 + k * 170, y = 870 + (k % 2) * 40, g = node(null, x, y); el('ellipse', { cx: x, cy: y, rx: 26, ry: 40, fill: C.sky, opacity: 0.8 }, g); fadeIn(g, 5.6 + k * 0.3, 0.3); }
  } },
  // 7 – title
  { dur: D[8], bg: C.white, build() {
      const ic = node(null, CX, 330); el('image', { href: 'media/logo_icon.png', x: CX - 120, y: 210, width: 240, height: 240 }, ic); pop(ic, 0.2, 0.6);
      hd('PrayCrew for Jesus.net', 600, { size: 100, t0: 0.6 });
      sub('How it could work for your prayer ministry', 730, 1.2, { size: 48, color: C.blue, weight: 700 });
  } },
  // 8 – create a crew (app)
  { dur: D[9], bg: C.sky, app: rec(REC.create, [[6.2, 26.5]]), build() {
      appL('1 · BUILD YOUR PRAYER TEAM', 'Create a crew for\nyour prayer team', 'In just a few taps.');
  } },
  // 9 – Large prayer ministry: requests rotate (app)
  { dur: D[10], bg: C.sky, app: rec(REC.create, [[36, 40]], { box: [42, 1690, 1086, 570, 1.6] }), build() {
      appL(null, 'Large prayer\nministry', 'Requests rotate evenly through\nyour prayer warriors.', { hy: 260, by: 470 });
      const inbox = [['Healing', C.coral], ['My job', C.mustard], ['My son', C.lav], ['Peace', C.mint]];
      inbox.forEach(([l, col], k) => { const g = miniReq(330, 650, 230, l, col); pop(g, 2.2 + k * 1.6, 0.4);
        A(g, 2.7 + k * 1.6, 0.8, (s, p) => { const q = ease.inout(p); s.tx += 520 * q; s.ty += k * 90 * q; }); });
      CREW4.forEach((lk, k) => { const g = node(null, 1030, 650 + k * 90); avatar(1030, 650 + k * 90, 34, k + 1, g); pop(g, 1.6 + k * 0.15); });
      sub('No one is overwhelmed.\nNo request is missed.', 1010, 9.0, { x: 640, size: 40, color: C.coral, weight: 800, maxW: 1000 });
  } },
  // 10 – invite volunteers: QR + approve (app)
  { dur: D[11], bg: C.sky, app: rec(REC.create, [[56, 69.5], [18, 36.7, REC.approve]]), build() {
      appL(null, 'Invite your\nvolunteers', 'They scan the crew\'s QR code.\nYou approve with one tap.');
  } },
  // 11 – prayer warrior training
  { dur: D[12], bg: C.cream, build() {
      kicker('PRAYER WARRIOR TRAINING', 0.05, CX, 110);
      hd('We equip your volunteers', 230, { size: 74, t0: 0.2 });
      card(440, 600, 460, 460, C.coral, 'Pray\nintentionally', 3.0, (x, y, g) => hands(x, y - 10, 1.4, C.white, g));
      card(CX, 600, 460, 460, C.blue, 'Respond\nwith care', 4.4, (x, y, g) => { rect(x - 100, y - 70, 200, 130, 30, C.white, g); path(`M${x - 40} ${y + 58} L${x - 60} ${y + 100} L${x} ${y + 58} Z`, C.white, g);
        [-50, 0, 50].forEach(d => circ(x + d, y - 5, 14, C.blue, g)); });
      card(1480, 600, 460, 460, C.mint, 'Follow up', 5.6, (x, y, g) => { rect(x - 110, y - 6, 220, 12, 6, C.white, g); [-110, -37, 37, 110].forEach((d, k) => circ(x + d, y, k === 3 ? 26 : 18, C.white, g)); });
      sub('Compassion and Scripture, not a script.', 960, 9.6, { size: 50, color: C.navy, weight: 800 });
  } },
  // 12 – two ways in
  { dur: D[13], bg: C.sky, build() {
      kicker('2 · RECEIVE PRAYER REQUESTS', 0.05, CX, 110);
      hd('How do people reach your team?', 230, { size: 68, t0: 0.2 });
      const po = node(null, 500, 620); rect(330, 330, 340, 500, 24, C.white, po); text('How can we\npray for you?', 500, 420, { size: 38, color: C.navy }, po); qr(500, 620, 1.1, po); slide(po, 3.0, 0, 80);
      const l1 = node(null, 500, 920); text('QR code at events\nand on printed materials', 500, 910, { size: 38, color: C.navy }, l1); fadeIn(l1, 3.4);
      laptop(1020, 360, 600, 380, 6.0, 'jesus.net/prayer');
      const f = node(null, 1320, 560); rect(1100, 450, 440, 200, 16, C.slate, f); text('Share your prayer request', 1320, 500, { size: 28, color: C.navy }, f);
      rect(1130, 530, 380, 60, 10, C.white, f); rect(1390, 605, 120, 34, 17, C.blue, f); fadeIn(f, 6.6);
      const l2 = node(null, 1320, 920); text('Your own prayer\nrequest page', 1320, 910, { size: 38, color: C.navy }, l2); fadeIn(l2, 6.6);
  } },
  // 13 – design the page in the crew (app)
  { dur: D[14], bg: C.sky, app: rec(REC.landing, [[13.6, 16], [21, 50]]), build() {
      appL(null, 'Your own prayer\nrequest page', 'Your colors, headline and a\nBible verse. Share the link or\nembed it on Jesus.net.');
  } },
  // 14 – visitors send a request, no app (web recording)
  { dur: D[15], bg: C.sky, app: rec(REC.web, [[6.7, 21.5]], { crop: [1294, 104, 446, 908] }), build() {
      appL(null, 'No app needed', 'AI suggests a category and title.\nThe request goes to the next\nprayer warrior in line.');
  } },
  // 15 – tap the praying hands (app)
  { dur: D[16], bg: C.navy, app: rec(REC.fu, [[2.3, 12]]), build() {
      appL('3 · WALK WITH THEM', 'Tap the\npraying hands', null, { dark: true });
  } },
  // 16 – the requester is notified (app)
  { dur: D[17], bg: C.navy, app: rec(REC.notif, [[3.5, 24]], { crop: [0, 49, 384, 783] }), build() {
      appL(null, 'They know,\nevery time.', '"Antonio prayed for you."', { dark: true });
  } },
  // 17 – respond with text, voice or video (app)
  { dur: D[18], bg: C.navy, app: rec(REC.fu, [[30, 38.6], [44, 56], [78, 90]]), build() {
      appL(null, 'Respond\npersonally', 'A written prayer · a voice note\n· a short video', { dark: true });
  } },
  // 18 – walk with them over time (app)
  { dur: D[19], bg: C.sky, app: rec(REC.pr, [[2.6, 37.2]]), build() {
      appL(null, 'Walk with them', 'Replies, updates and answered\nprayers. Some take a day,\nsome take months.');
  } },
  // 19 – no app? the email journey
  { dur: D[20], bg: C.cream, build() {
      hd('No app? That\'s okay.', 150, { size: 74, t0: 0.2 });
      [['Day 3', 1.0], ['Day 6', 1.6], ['Day 9', 2.2]].forEach(([l, t], k) => { const y = 380 + k * 200, g = node(null, 300, y); envelope(240, y, 0.9, C.blue, g);
        text(l, 330, y + 14, { size: 40, color: C.navy, anchor: 'start' }, g); slide(g, t, -80, 0, 0.45); });
      const e = node(null, 1200, 610); rect(700, 270, 1000, 690, 30, C.white, e);
      text('12 people prayed for you', 760, 360, { size: 46, color: C.navy, anchor: 'start' }, e);
      [0, 1, 2, 3, 4, 5].forEach(k => avatar(790 + k * 64, 430, 26, k + 2, e));
      [['"Praying for you today."', C.sky], ['"God is with you. Psalm 46:1"', C.sky]].forEach(([q, col], k) => { rect(760, 500 + k * 110, 880, 86, 18, col, e); text(q, 790, 555 + k * 110, { size: 32, weight: 600, color: C.ink, anchor: 'start' }, e); });
      rect(760, 770, 410, 90, 45, C.blue, e); text('Post an update', 965, 815, { size: 34, color: C.white, middle: true }, e);
      rect(1200, 770, 440, 90, 45, C.mint, e); text('Mark as answered', 1420, 815, { size: 34, color: C.white, middle: true }, e);
      slide(e, 3.6, 0, 80, 0.6);
      sub('Every three days, right from the web.', 1020, 9.0, { x: 1200, size: 40, color: C.navy, weight: 700, maxW: 1000 });
  } },
  // 20 – privacy
  { dur: D[21], bg: C.navy, build() {
      hd('Who sees what?', 140, { size: 74, color: C.white, t0: 0.2 });
      const z1 = node(null, 560, 590); rect(140, 260, 840, 660, 40, '#2a4766', z1); text('Crew members', 560, 330, { size: 46, color: C.mustard }, z1);
      [0, 1, 2, 3].forEach(k => avatar(310 + k * 110, 430, 40, k + 1, z1));
      ['Healing for my mom', 'A new job', 'My son\'s salvation'].forEach((s, k) => miniReq(560, 560 + k * 100, 640, s, [C.coral, C.mustard, C.lav][k], z1));
      fadeIn(z1, 2.0);
      const lb1 = node(null, 560, 980); text('See and pray for the crew\'s requests', 560, 975, { size: 36, color: C.white }, lb1); fadeIn(lb1, 3.0);
      const z2 = node(null, 1420, 590); rect(1080, 260, 680, 660, 40, '#2a4766', z2); text('Someone from outside', 1420, 330, { size: 42, color: C.mustard }, z2);
      avatar(1420, 440, 46, 6, z2); miniReq(1420, 580, 560, 'My prayer request', C.mint, z2);
      [680, 780].forEach(y => { rect(1140, y - 34, 560, 68, 16, '#3b5a7c', z2); lock(1420, y + 2, 0.55, '#7e95ad', z2); });
      fadeIn(z2, 6.2);
      const lb2 = node(null, 1420, 980); text('Only ever see their own', 1420, 975, { size: 36, color: C.white }, lb2); fadeIn(lb2, 7.0);
  } },
  // 21 – the portal: organization and divisions
  { dur: D[22], bg: C.sky, build() {
      kicker('4 · THE PRAYCREW PORTAL', 0.05, CX, 100);
      const org = node(null, CX, 250); rect(CX - 230, 190, 460, 120, 30, C.navy, org); text('Jesus.net', CX, 250, { size: 54, color: C.white, middle: true }, org); pop(org, 1.0);
      const divs = [['Netherlands', C.coral], ['Latin America', C.mustard], ['Español', C.mint], ['Prayer team', C.lav]];
      divs.forEach(([l, col], k) => { const x = 330 + k * 420, ln = node(null, x, 400);
        path(`M${CX} 310 L${CX} 360 L${x} 360 L${x} 430`, 'none', ln, { stroke: C.navy, 'stroke-width': 5 }); fadeIn(ln, 4.0 + k * 0.4);
        const d = node(null, x, 480); rect(x - 170, 430, 340, 100, 26, col, d); text(l, x, 480, { size: 36, color: C.white, middle: true, maxW: 300 }, d); pop(d, 4.2 + k * 0.4);
        [0, 1].forEach(j => { const gx = x - 85 + j * 170, g = miniGroup(gx, 700, 5, 0.6); pop(g, 9.0 + k * 0.3 + j * 0.15);
          const l2 = node(null, gx, 790); path(`M${x} 530 L${gx} 625`, 'none', l2, { stroke: C.navy, 'stroke-width': 4 }); fadeIn(l2, 8.8 + k * 0.3); }); });
      sub('Countries · regions · languages · teams', 900, 5.6, { size: 44, color: C.navy, weight: 800 });
      sub('Each crew linked where it belongs.', 990, 9.6, { size: 40, color: C.blue, weight: 700 });
  } },
  // 22 – portal dashboard (screenshot)
  { dur: D[23], bg: C.navy, app: { image: 'media/portal.png', zoom: [[0, 0, 1657, 936], [0, 270, 1100, 621]], win: { x: 420, y: 250, w: 1080, h: 610 }, radius: 14 }, build() {
      hd('The health of your prayer ministry', 140, { size: 64, color: C.white });
      const lp = node(null, CX, 600); rect(390, 220, 1140, 670, 26, '#c9d4e0', lp);
      path('M300 890 L1620 890 L1560 950 L360 950 Z', '#a9b7c6', lp); slide(lp, 0.05, 0, 120, 0.5);
      sub('Requests · prayers offered · first response · needs attention', 1010, 2.4, { size: 38, color: C.mustard, weight: 700 });
  } },
  // 23 – what people pray about (app)
  { dur: D[24], bg: C.sky, app: rec(REC.gm, [[1.6, 26.4]]), build() {
      appL(null, 'What people are\npraying about', 'Answered prayers month by month.\nAll anonymized, to protect\nevery person.');
  } },
  // 24 – measure and understand
  { dur: D[25], bg: C.cream, build() {
      card(440, 520, 460, 460, C.blue, 'Measure\nengagement', 0.4, (x, y, g) => { [0, 1, 2, 3].forEach(k => rect(x - 90 + k * 50, y + 40 - (k + 1) * 30, 36, (k + 1) * 30, 6, C.white, g)); });
      card(CX, 520, 460, 460, C.mint, 'Understand your\ncommunity', 1.8, (x, y, g) => { [0, 1, 2].forEach(k => { circ(x - 60 + k * 60, y - 10, 30, C.white, g); }); }, 40);
      card(1480, 520, 460, 460, C.coral, 'Serve them\nwell', 3.4, (x, y, g) => heart(x, y - 10, 1.4, C.white, g));
      sub('Insight that leads to care.', 920, 4.4, { size: 52, color: C.navy, weight: 800 });
  } },
  // 25 – beyond the prayer team
  { dur: D[26], bg: C.navy, build() {
      kicker('5 · BEYOND THE PRAYER TEAM', 0.05, CX, 110, true);
      hd('A crew for every circle', 240, { size: 74, color: C.white, t0: 0.2 });
      [['Bible studies', 3.4], ['Small groups', 4.4], ['Your staff', 5.4], ['Donors &\npartners', 6.6]].forEach(([l, t], k) => {
        const x = 330 + k * 420, g = miniGroup(x, 560, 5, 1.2); pop(g, t); pulse(g, t + 1.2, 0.04, 1.4);
        const lab = node(null, x, 790); text(l, x, 800, { size: 44, color: C.white }, lab); fadeIn(lab, t + 0.1); });
      sub('Carry each other\'s requests. Be present for one another.', 980, 10.4, { size: 44, color: C.mustard, weight: 800 });
  } },
  // 26 – crew chat (app)
  { dur: D[27], bg: C.sky, app: rec(REC.chat, [[6, 18], [44, 52], [118, 128]]), build() {
      appL('6 · MORE THAN PRAYER', 'Crew chat', 'Like WhatsApp or GroupMe,\nbuilt around prayer.');
  } },
  // 27 – remember (app)
  { dur: D[28], bg: C.sky, app: rec(REC.remember, [[1.4, 19.3]]), build() {
      appL(null, 'Remember', 'A video of answered prayers\nevery month, and for\nthe whole year.');
  } },
  // 28 – guided prayer (app)
  { dur: D[29], bg: C.sky, app: rec(REC.guided, [[2.6, 25]]), build() {
      appL(null, 'Guided prayer', 'Scripture-based. Fresh words\nfor your time with God.');
  } },
  // 29 – see it, feel it, stay connected
  { dur: D[30], bg: C.navy, build() {
      hd('Thousands of people\nready to pray.', 300, { size: 84, color: C.white, t0: 0.4 });
      [['See it.', 5.2], ['Feel it.', 6.6], ['Stay connected to it.', 8.0]].forEach(([s, t], k) => hd(s, 600 + k * 120, { size: 70, color: [C.mustard, C.mint, C.peach][k], t0: t }));
      hearts([[230, 380], [1690, 360]], 3.0);
  } },
  // 30 – the verse
  { dur: D[31], bg: C.sky, build() {
      const q = node(null, CX, 230); text('“', CX, 300, { size: 260, color: C.mustard }, q); pop(q, 0.2);
      hd('Carry one another’s burdens, and in this way\nyou will fulfill the law of Christ.', 520, { size: 74, t0: 0.5, maxW: 1600 });
      sub('Galatians 6:2 (BSB)', 780, 2.6, { size: 50, color: C.coral, weight: 800 });
  } },
  // 31 – thank you + contact
  { dur: D[32] + 3.53, bg: C.white, build() {
      const ic = node(null, 520, 400); el('image', { href: 'media/logo_icon.png', x: 370, y: 250, width: 300, height: 300 }, ic); pop(ic, 0.3, 0.6);
      hd('PrayCrew', 700, { x: 520, size: 100, t0: 0.7 });
      hd('Thank you.', 260, { x: 1300, size: 96, t0: 0.5, maxW: 1000 });
      sub('Let\'s explore a pilot together.', 400, 1.6, { x: 1300, size: 50, color: C.blue, weight: 700, maxW: 1000 });
      const c = node(null, 1300, 650); rect(880, 520, 840, 280, 30, C.sky, c);
      text('Sergio Armendariz', 1300, 600, { size: 50, color: C.navy }, c); text('Founder & CEO', 1300, 660, { size: 36, weight: 600, color: C.navy }, c);
      text('sergio.armendariz@praycrew.com', 1300, 740, { size: 36, weight: 700, color: C.blue }, c); slide(c, 2.6, 0, 50);
      sub('praycrew.com', 900, 3.2, { x: 1300, size: 54, color: C.navy, weight: 800 });
  } },
];
const V = build(SCENES);
function buildScene(i, l) { return V.buildScene(i, l); }
function sceneCount() { return V.sceneCount(); }
