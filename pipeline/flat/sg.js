// PrayCrew small-group quick guide (year-end social). Vertical (1080x1920) or 16:9 (window.VW=1920).
// Loaded after flat.js, series.js and vo/sg_durs.js. Real app recordings are overlaid into PH by render.py.
const L16 = W > H, CX = W / 2;
const PH = L16 ? { x: 1250, y: 105, w: 420, h: 854 } : { x: 270, y: 690, w: 532, h: 1082 };
const U = '/mnt/user-data/uploads/', R = n => U + 'ScreenRecording_10-20-2026_' + n + '.mp4';
const REC = {
  en: { create: R('12-02-08_1_2'), approve: R('12-06-08_1'), fu: R('13-00-26_1'), chat: R('14-04-08_1_1'), gm: R('16-55-32_1'), rem: R('17-03-35_1') },
  es: { create: R('12-08-00_1_3'), approve: R('12-06-08_1'), fu: R('13-03-21_1_1'), chat: R('13-58-25_1_3'), gm: R('16-56-34_1'), rem: R('17-02-09_1') } };
const SEGS = {
  2: { en: [[6.2, 20], [36, 41]], es: [[4.2, 18], [34, 38.5]] }, 3: { en: [[56, 69.5]], es: [[48, 58.5]] },
  5: { en: [[18, 36.7]], es: [[18, 36.7]] }, 7: { en: [[2.3, 12]], es: [[2.3, 12]] },
  8: { en: [[30, 38.6], [44, 56], [78, 90]], es: [[20, 28.5], [33, 45], [60, 73]] } };
const SRC = { 2: 'create', 3: 'create', 5: 'approve', 7: 'fu', 8: 'fu' };
function appOf(i) {
  if (i === 9) { const r = REC[LANG]; return { rec: r.chat, segs: LANG === 'en' ? [[6, 12], [1.6, 8, r.gm], [7.2, 13, r.rem]] : [[8, 14], [1.4, 8, r.gm], [7.2, 13, r.rem]], crop: [0, 150, 1170, 2382], win: PH, radius: 34 }; }
  return { rec: REC[LANG][SRC[i]], segs: SEGS[i][LANG], crop: [0, 150, 1170, 2382], win: PH, radius: 34 };
}
const DUR = i => SG_DURS[LANG][i] + (i === SG_DURS.en.length - 1 ? 3.53 : 0);
const GUYS = [{ skin: 0, hair: 1, shirt: 2, style: 'bun' }, { skin: 3, hair: 2, shirt: 4, style: 'short' }, { skin: 1, hair: 0, shirt: 1, style: 'short' }, { skin: 4, hair: 3, shirt: 3, style: 'long' }, { skin: 2, hair: 1, shirt: 6, style: 'curly' }];

function hd(str, y, o = {}) {
  const x = o.x || CX, g = node(null, x, y);
  text(str, x, y, { size: o.size || (L16 ? 76 : 84), color: o.color || C.navy, weight: o.weight || 800, maxW: o.maxW || (L16 ? 1700 : 960) }, g);
  slide(g, o.t0 == null ? 0.1 : o.t0, 0, 50, 0.6); return g;
}
function sub(str, y, t0, o = {}) { return hd(str, y, Object.assign({ size: L16 ? 46 : 50, weight: 600, t0 }, o)); }
function frame() { const ph = phoneFrame(PH.x - 22, PH.y - 34, PH.w + 44, PH.h + 70); slide(ph, 0.05, 0, 120, 0.5); }
// text block for app scenes: left column (16:9) or top block (vertical)
function appText(k, head, body, dark) {
  const x = L16 ? 640 : CX, ky = L16 ? 170 : 150, hy = L16 ? 400 : 330, by = L16 ? 610 : 530;
  if (k) pill(x, ky, tx(k), dark ? C.mustard : C.navy, 0.05, dark ? C.navy : C.white, L16 ? 28 : 34);
  hd(tx(head), hy, { x, size: L16 ? 80 : 88, color: dark ? C.white : C.navy, maxW: L16 ? 1000 : 960, t0: 0.15 });
  if (body) sub(tx(body), by, 0.7, { x, size: L16 ? 46 : 48, color: dark ? C.sky : C.navy, maxW: L16 ? 1000 : 960 });
  frame();
}
const S = (i, bg, b) => ({ get dur() { return DUR(i); }, get app() { return SRC[i] || i === 9 ? appOf(i) : null; }, bg, build: b });

const SCENES = [
  // 0 – year-end: remember God's goodness
  S(0, C.cream, () => {
    hd(tx(T('As the year comes\nto an end…', 'Al terminar\nel año…')), L16 ? 170 : 300, { size: L16 ? 80 : 96, t0: 0.3 });
    sub(tx(T('remember God\'s goodness,\nand the people who prayed with you.', 'recuerda la bondad de Dios,\ny a quienes oraron contigo.')), L16 ? 360 : 560, 3.0, { color: C.blue, weight: 700 });
    const cy = L16 ? 760 : 1250, sc = L16 ? 1.0 : 1.15, sp = L16 ? 230 : 190;
    const glow = node(null, CX, cy - 60); circ(CX, cy - 60, L16 ? 330 : 400, C.mustard, glow, { opacity: 0.22 }); fadeIn(glow, 1.0, 1.0);
    GUYS.forEach((lk, k) => named(lk, CX + (k - 2) * sp, cy + 170, sc, '', 1.2 + k * 0.25));
    hearts(L16 ? [[CX - 520, 560], [CX + 520, 560]] : [[CX - 380, 980], [CX + 380, 980]], 4.6);
    const yr = node(null, CX, L16 ? 1010 : 1640); text('2026', CX, L16 ? 1010 : 1680, { size: L16 ? 44 : 64, color: C.coral }, yr); fadeIn(yr, 5.6);
  }),
  // 1 – PrayCrew for small groups, 6 steps
  S(1, C.navy, () => {
    const iy = L16 ? 250 : 420, ic = node(null, CX, iy); el('image', { href: 'media/logo_icon.png', x: CX - 100, y: iy - 100, width: 200, height: 200 }, ic); pop(ic, 0.2, 0.6);
    hd(tx(T('A culture of intentional\nprayer in your small group', 'Una cultura de oración\nintencional en tu grupo pequeño')), L16 ? 500 : 760, { size: L16 ? 72 : 76, color: C.white, t0: 0.6 });
    pill(CX, L16 ? 700 : 1010, tx(T('QUICK GUIDE · 6 STEPS', 'GUÍA RÁPIDA · 6 PASOS')), C.mustard, 4.6, C.navy, L16 ? 34 : 40);
    const labels = T(['Create', 'Invite', 'Approve', 'Share', 'Pray', 'Follow up'], ['Crea', 'Invita', 'Aprueba', 'Comparte', 'Ora', 'Seguimiento']);
    tx(labels).forEach((l, k) => {
      const cols = L16 ? 6 : 2, gx = L16 ? CX - 675 + k * 270 : CX - 230 + (k % 2) * 460, gy = L16 ? 870 : 1200 + Math.floor(k / 2) * 150;
      const g = node(null, gx, gy); rect(gx - (L16 ? 125 : 210), gy - 45, L16 ? 250 : 420, 90, 45, [C.coral, C.mustard, C.mint, C.lav, C.blue, C.peach][k], g);
      text((k + 1) + ' · ' + l, gx, gy, { size: L16 ? 30 : 40, color: C.navy, middle: true }, g); pop(g, 5.4 + k * 0.3); });
  }),
  // 2 – create (app)
  S(2, C.sky, () => appText(T('STEP 1', 'PASO 1'), T('Create your crew', 'Crea tu grupo'), T('Choose "Small group".', 'Elige "Grupo pequeño".'))),
  // 3 – QR (app)
  S(3, C.sky, () => appText(T('STEP 2', 'PASO 2'), T('Invite your group', 'Invita a tu grupo'), T('Share your crew\'s QR code.', 'Comparte el código QR.'))),
  // 4 – before scanning
  S(4, C.cream, () => {
    pill(CX, L16 ? 120 : 220, tx(T('BEFORE SCANNING', 'ANTES DE ESCANEAR')), C.coral, 0.1, C.white, L16 ? 30 : 38);
    hd(tx(T('Each person needs to:', 'Cada persona necesita:')), L16 ? 240 : 380, { size: L16 ? 70 : 80, t0: 0.4 });
    const items = [[T('Download\nPrayCrew', 'Descargar\nPrayCrew'), C.blue, 1.4, (x, y, g) => { rect(x - 55, y - 90, 110, 180, 20, C.white, g); el('image', { href: 'media/logo_icon.png', x: x - 38, y: y - 38, width: 76, height: 76 }, g); }],
      [T('Create an\naccount', 'Crear su\ncuenta'), C.mint, 3.0, (x, y, g) => { circ(x, y - 36, 40, C.white, g); path(`M${x - 74} ${y + 82} Q${x} ${y - 10} ${x + 74} ${y + 82} Z`, C.white, g); }],
      [T('Scan the\nQR code', 'Escanear el\ncódigo QR'), C.coral, 4.6, (x, y, g) => { const q = node(g, x, y); rect(x - 80, y - 80, 160, 160, 18, C.white, q); qr(x, y, 0.75, q); }]];
    items.forEach(([l, col, t, icon], k) => {
      const x = L16 ? 440 + k * 520 : CX, y = L16 ? 620 : 700 + k * 380, w = L16 ? 440 : 860, h = L16 ? 480 : 330;
      const g = node(null, x, y); rect(x - w / 2, y - h / 2, w, h, 40, col, g);
      circ(x - w / 2 + 50, y - h / 2 + 50, 32, C.navy, g); text(String(k + 1), x - w / 2 + 50, y - h / 2 + 52, { size: 38, color: C.white, middle: true }, g);
      if (L16) { icon(x, y - 60, g); text(tx(l), x, y + 140, { size: 42, color: C.white }, g); }
      else { icon(x - 250, y, g); text(tx(l), x + 120, y, { size: 52, color: C.white, middle: true }, g); }
      pop(g, t); });
    sub(tx(T('Then they ask to join.', 'Luego piden unirse.')), L16 ? 960 : 1800, 6.4, { weight: 800 });
  }),
  // 5 – approve (app)
  S(5, C.sky, () => appText(T('STEP 3', 'PASO 3'), T('Approve with\none tap', 'Apruébalos con\nun toque'), null)),
  // 6 – share a request (2D phone)
  S(6, C.sky, () => {
    const x = L16 ? 640 : CX;
    pill(x, L16 ? 170 : 150, tx(T('STEP 4', 'PASO 4')), C.navy, 0.05, C.white, L16 ? 28 : 34);
    hd(tx(T('Share a prayer\nrequest', 'Comparte una\npetición')), L16 ? 400 : 360, { x, size: L16 ? 80 : 88, maxW: L16 ? 1000 : 960, t0: 0.15 });
    frame(); const X = PH.x, Y = PH.y, Wd = PH.w, k = PH.h / 854;
    const scr = node(null, X + Wd / 2, Y + PH.h / 2); rect(X, Y, Wd, PH.h, 34, '#fbf6ee', scr); fadeIn(scr, 0.3, 0.3);
    text(tx(T('New prayer', 'Nueva oración')), X + Wd / 2, Y + 80 * k, { size: 34 * k, color: C.navy }, scr);
    rect(X + 30, Y + 130 * k, Wd - 60, 240 * k, 20, C.white, scr, { stroke: '#e4d6c4', 'stroke-width': 2 });
    tx(T(['Please pray for', 'my dad. He has a', 'job interview on', 'Friday.'], ['Oren por mi papá.', 'Tiene una', 'entrevista de', 'trabajo el viernes.'])).forEach((w, j) => {
      const t = node(scr, 0, 0); text(w, X + 54, Y + (190 + j * 46) * k, { size: 30 * k, weight: 600, color: C.ink, anchor: 'start' }, t); fadeIn(t, 1.0 + j * 0.45, 0.3); });
    const chip = node(scr, X + Wd / 2, Y + 490 * k); rect(X + 30, Y + 455 * k, Wd - 60, 72 * k, 36 * k, C.mint, chip);
    text(tx(T('Small group ✓', 'Grupo pequeño ✓')), X + Wd / 2, Y + 491 * k, { size: 26 * k, color: C.white, middle: true, maxW: Wd - 90 }, chip); pop(chip, 3.0);
    const btn = node(scr, X + Wd / 2, Y + 780 * k); rect(X + 30, Y + 740 * k, Wd - 60, 84 * k, 42 * k, C.navy, btn);
    text(tx(T('Share prayer', 'Compartir')), X + Wd / 2, Y + 782 * k, { size: 32 * k, color: C.white, middle: true }, btn); pop(btn, 3.8); pulse(btn, 4.4, 0.08, 0.5);
    const ok = node(null, X + Wd / 2, Y + 640 * k); rect(X + 30, Y + 600 * k, Wd - 60, 76 * k, 20, C.ink, ok);
    text(tx(T('Shared with your crew ✓', 'Compartida con tu grupo ✓')), X + Wd / 2, Y + 638 * k, { size: 24 * k, color: C.white, middle: true, maxW: Wd - 90 }, ok); pop(ok, 4.8);
  }),
  // 7 – pray: tap the hands (app)
  S(7, C.navy, () => appText(T('STEP 5', 'PASO 5'), T('Pray and tap\nthe hands', 'Ora y toca\nlas manos'), T('They\'ll know you prayed.', 'Sabrán que oraste.'), true)),
  // 8 – follow up (app)
  S(8, C.sky, () => appText(T('STEP 6', 'PASO 6'), T('Follow up', 'Da seguimiento'), T('Text · voice note · video', 'Texto · nota de voz · video'))),
  // 9 – extras montage (app)
  S(9, C.navy, () => appText(T('PLUS', 'ADEMÁS'), T('Chat · Metrics\n· Remember', 'Chat · Métricas\n· Recordando'), T('A video of your answered\nprayers, every month.', 'Un video de tus oraciones\ncontestadas, cada mes.'), true)),
  // 10 – close
  S(10, C.white, () => {
    hd(tx(T('This year, walk together.', 'Este año, caminen juntos.')), L16 ? 190 : 520, { size: L16 ? 84 : 92, t0: 0.4 });
    sub(tx(T('Start your crew today.', 'Crea tu grupo hoy.')), L16 ? 310 : 680, 3.4, { color: C.blue, weight: 800 });
    const iy = L16 ? 560 : 1020, ic = node(null, CX, iy); el('image', { href: 'media/logo_icon.png', x: CX - 120, y: iy - 120, width: 240, height: 240 }, ic); pop(ic, 1.2, 0.6);
    hd('PrayCrew', L16 ? 770 : 1260, { size: 84, t0: 1.6 });
    const by = L16 ? 870 : 1420, b = node(null, CX, by + 50);
    el('image', { href: 'media/badge_apple.png', x: CX - 420, y: by, height: 100, width: 330 }, b); el('image', { href: 'media/badge_google.png', x: CX + 50, y: by, height: 100, width: 340 }, b); fadeIn(b, 2.4);
  }),
];
const V = build(SCENES);
function buildScene(i, l) { return V.buildScene(i, l); }
function sceneCount() { return V.sceneCount(); }
