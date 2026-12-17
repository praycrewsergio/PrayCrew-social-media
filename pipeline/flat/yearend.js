// Year-end video: "When the answer isn't what we expected" (EN/ES, NIV / RVR1909).
// Vertical scenes; 16:9 comes from landscape.js. Durations follow the narration (vo/yearend_durs.js).
const DARK = '#13243a', DEEP = '#0e1b2c', CALM = '#1d3350', WARM = '#fff4e6';
const MIN = [7, 7, 7, 14, 8, 8, 9, 8, 8, 10, 8];
function DUR(i) {
  const d = Math.max(MIN[i], (typeof DUR_OVERRIDE !== 'undefined' && DUR_OVERRIDE[LANG]) ? DUR_OVERRIDE[LANG][i] : 0);
  const last = i === MIN.length - 1, landscape = typeof layoutScene === 'function';
  return last && !landscape ? +(d + 3.53).toFixed(2) : d;     // music ring-out; landscape.js adds its own
}
function S(i, bg, b) { return { get dur() { return DUR(i); }, bg, build: b }; }
const WALKER = { skin: 2, hair: 1, shirt: 3, style: 'short' };
function verse(lines, ref, color, refColor, y0, size, t0 = 0.5) {
  const q = node(null, 540, y0 - 170); text('\u201C', 540, y0 - 90, { size: 220, color: C.mustard }, q); pop(q, t0 - 0.3);
  const g = node(null, 540, y0); text(tx(lines), 540, y0, { size, color, weight: 700, maxW: 960, lh: 1.25 }, g); fadeIn(g, t0, 1.2);
  const r = node(null, 540, 0); text(tx(ref), 540, 0, { size: 42, color: refColor, weight: 800 }, r);
  fadeIn(r, t0 + 1.6); return { g, r };
}
function placeRef(v, y) { v.r.firstChild.setAttribute('y', y); v.r._st.py = y; }
function glow(x, y, r, col, t0, p) {
  const g = node(p, x, y); circ(x, y, r, col, g, { opacity: 0.16 }); circ(x, y, r * 0.62, col, g, { opacity: 0.26 }); circ(x, y, r * 0.3, col, g, { opacity: 0.55 });
  pop(g, t0, 0.9); pulse(g, t0 + 0.9, 0.06, 2.2); return g;
}
function nivCredit() {
  if (LANG !== 'en') return;
  const L = typeof LW !== 'undefined', x = L ? LW / 2 : 540, y = L ? LH - 46 : 1840;
  const g = el('g', { opacity: 0.7 }, svg);
  ['Scripture quotations taken from The Holy Bible, New International Version\u00AE NIV\u00AE.',
   'Copyright \u00A9 1973, 1978, 1984, 2011 by Biblica, Inc.\u2122 Used by permission. All rights reserved worldwide.'].forEach((s, k) =>
    el('text', { x, y: y + k * 26, 'text-anchor': 'middle', 'font-family': 'Poppins', 'font-weight': 500, 'font-size': 19, fill: C.white }, g).textContent = s);
}

const SCENES = [
  // 0 – looking back on the year
  S(0, C.cream, function () {
    cap(T('Looking back on 2026', 'Mirando atrás en 2026'), false, 260, 76);
    const cal = node(null, 540, 930); rect(250, 560, 580, 700, 40, C.white, cal); rect(250, 560, 580, 150, 40, C.coral, cal); rect(250, 650, 580, 60, 0, C.coral, cal);
    text('2026', 540, 650, { size: 64, color: C.white }, cal);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) circ(330 + c * 84, 1020 + r * 60, 12, '#e6dccd', cal);
    pop(cal, 0.4, 0.6);
    const M = T(['JANUARY', 'APRIL', 'JULY', 'OCTOBER', 'DECEMBER'], ['ENERO', 'ABRIL', 'JULIO', 'OCTUBRE', 'DICIEMBRE'])[LANG];
    M.forEach((m, k) => { const g = node(null, 540, 820); text(m, 540, 840, { size: 70, color: C.navy }, g);
      const t = 1.0 + k * 0.9; fadeIn(g, t, 0.25); if (k < M.length - 1) A(g, t + 0.65, 0.25, (s, p) => { s.o *= 1 - p; s.ty -= 30 * p; }); });
    hearts([[170, 1480], [910, 1420]], 5.4);
  }),
  // 1 – celebrating answered prayers
  S(1, C.sky, function () {
    cap(T('Celebrating the prayers\nGod answered', 'Celebrando las oraciones\nque Dios respondió'), false, 250, 70);
    [T('"Please pray for my dad\'s surgery."', '"Oren por la cirugía de mi papá."'), T('"Praying for a new job."', '"Oren por un nuevo trabajo."'),
     T('"Pray for our baby on the way."', '"Oren por nuestro bebé en camino."')].forEach((b, k) => {
      const y = 520 + k * 330; reqCard(110, y, 860, b, 0.5 + k * 0.5, { h: 230 });
      const p = pill(800, y + 230, T('Answered ✓', 'Contestada ✓')[LANG], C.mint, 1.6 + k * 0.6, C.white, 34); });
    hearts([[180, 1560], [540, 1620], [900, 1560]], 3.4, 120);
  }),
  // 2 – the turn
  S(2, DARK, function () {
    cap(T('But what about the prayers\nthat weren\'t answered\nthe way we expected?', 'Pero, ¿qué pasa con\nlas oraciones que no fueron\nrespondidas como esperábamos?'), true, 300, 64);
    const c = reqCard(110, 820, 860, T('"Please heal my mom."', '"Por favor, sana a mi mamá."'), 0.6, { h: 230, fill: '#dfe5ec', bar: '#5b6f86' });
    pill(540, 1150, T('Still waiting…', 'Todavía esperando…')[LANG], '#5b6f86', 2.2, C.white, 38);
  }),
  // 3 – the weight people carry
  S(3, DEEP, function () {
    const L = T(['The doctor brought bad news.', 'Still fighting cancer.', 'Still waiting for the miracle.', 'Still looking for a job.', 'My son hasn\'t come back to God.',
      'The anger I can\'t shake.', 'The anxiety that won\'t leave.', 'The business that failed.', 'The marriage that ended.'],
      ['El doctor trajo malas noticias.', 'Sigo luchando contra el cáncer.', 'Sigo esperando el milagro.', 'Sigo buscando trabajo.', 'Mi hijo no ha vuelto a Dios.',
      'El enojo que no puedo soltar.', 'La ansiedad que no se va.', 'El negocio que fracasó.', 'El matrimonio que terminó.'])[LANG];
    const ts = [0.7, 2.3, 3.9, 5.6, 6.8, 8.0, 9.2, 10.4, 11.6];
    L.forEach((s, k) => { const y = 200 + k * 172, g = node(null, 540, y + 60); rect(100, y, 880, 124, 30, '#22364f', g);
      text(s, 150, y + 78, { size: 46, weight: 600, color: C.white, anchor: 'start', maxW: 800 }, g); slide(g, ts[k], 0, 40, 0.7); });
  }),
  // 4 – Psalm 34:18
  S(4, DEEP, function () {
    glow(540, 860, 420, C.mustard, 0.2);
    const v = verse(T('The LORD is close\nto the brokenhearted\nand saves those who are\ncrushed in spirit.\u201D', 'Cercano está Jehová\na los quebrantados de corazón;\ny salvará a los contritos\nde espíritu.\u201D'),
      T('Psalm 34:18 (NIV)', 'Salmo 34:18 (RVR1909)'), C.white, C.mustard, 760, 74);
    placeRef(v, 1270);
  }),
  // 5 – not forgotten
  S(5, DARK, function () {
    cap(T('God has not forgotten you.', 'Dios no se ha olvidado de ti.'), true, 260, 72);
    const road = node(null, 540, 1000); path('M470 620 L610 620 L900 1400 L180 1400 Z', '#2b4361', road); path('M535 660 L545 660 L560 1380 L520 1380 Z', '#4a6585', road); fadeIn(road, 0.3);
    const p = person(440, 1180, 1.25, WALKER); slide(p, 0.6, -60, 0, 1.2);
    glow(650, 1060, 170, C.mustard, 1.6);
    say(T('Even when it feels like He\'s silent,\nHe is walking right beside you.', 'Aun cuando parece que guarda silencio,\nÉl camina a tu lado.'), 1560, 2.6, C.mustard, 48);
  }),
  // 6 – honest faith: John 16:33
  S(6, CALM, function () {
    cap(T('Following Jesus doesn\'t mean\nlife will be easy.', 'Seguir a Jesús no significa\nque la vida será fácil.'), true, 280, 68);
    const c = node(null, 540, 1040); rect(110, 760, 860, 560, 40, C.white, c);
    text(T('\u201CIn this world you will\nhave trouble. But take heart!\nI have overcome the world.\u201D', '\u201CEn el mundo tendréis\naflicción: mas confiad,\nyo he vencido al mundo.\u201D')[LANG], 540, 1000, { size: 56, color: C.navy, maxW: 780 }, c);
    text(T('John 16:33 (NIV)', 'Juan 16:33 (RVR1909)')[LANG], 540, 1240, { size: 40, color: C.coral }, c); slide(c, 2.6, 0, 80, 0.7);
  }),
  // 7 – the cross
  S(7, C.navy, function () {
    cap(T('He sent His Son to die\non the cross for you.', 'Él envió a su Hijo a morir\nen la cruz por ti.'), true, 280, 68);
    glow(540, 880, 380, C.mustard, 0.4);
    const hill = node(null, 540, 1300); path('M0 1420 Q540 1120 1080 1420 L1080 1500 L0 1500 Z', '#2a4766', hill); fadeIn(hill, 0.2);
    const cr = node(null, 540, 1000); rect(510, 640, 60, 560, 12, C.white, cr); rect(380, 760, 320, 56, 12, C.white, cr); slide(cr, 0.8, 0, 60, 0.9);
    say(T('That\'s how much you are loved.', 'Así de grande es su amor por ti.'), 1600, 3.2, C.mustard, 54, 800);
  }),
  // 8 – He still has a plan
  S(8, C.navy, function () {
    cap(T('This is hard.\nBut He still has a plan.', 'Es difícil.\nPero Él todavía tiene un plan.'), true, 280, 72);
    [0, 1, 2, 3].forEach(k => { const g = node(null, 540, 1020); circ(540, 1020, 160 + k * 120, C.mustard, g, { opacity: 0.22 - k * 0.04 }); pop(g, 0.6 + k * 0.5, 0.9); });
    const p = person(540, 1180, 1.1, WALKER); fadeIn(p, 0.4);
    say(T('His light can shine through you,\neven here.', 'Su luz puede brillar a través de ti,\naun aquí.'), 1560, 3.0, C.white, 50);
  }),
  // 9 – Psalm 23:4
  S(9, WARM, function () {
    const h = node(null, 540, 1600); path('M0 1640 Q300 1480 560 1620 T1080 1560 L1080 1920 L0 1920 Z', '#f3dcc0', h); path('M0 1760 Q400 1620 760 1740 T1080 1700 L1080 1920 L0 1920 Z', '#ecc9a2', h); fadeIn(h, 0.2);
    const v = verse(T('Even though I walk\nthrough the darkest valley,\nI will fear no evil,\nfor you are with me;\nyour rod and your staff,\nthey comfort me.\u201D',
      'Aunque ande en valle\nde sombra de muerte,\nno temeré mal alguno;\nporque tú estarás conmigo:\ntu vara y tu cayado\nme infundirán aliento.\u201D'), T('Psalm 23:4 (NIV)', 'Salmo 23:4 (RVR1909)'), C.navy, C.coral, 720, 64);
    placeRef(v, 1330);
  }),
  // 10 – the invitation
  S(10, C.navy, function () {
    cap(T('You don\'t have to\ncarry it alone.', 'No tienes que\ncargarlo solo.'), true, 300, 80);
    say(T('Share your prayer request with us.\nWe\'ll pray for you.', 'Compártenos tu petición de oración.\nOraremos por ti.'), 560, 1.4, C.mustard, 50);
    logoBlock(1080, 2.4, 1.1);
    hearts([[200, 900], [880, 880], [240, 1560], [840, 1600]], 2.8);
    nivCredit();
  }),
];
const V = build(SCENES);
function buildScene(i, l) { return V.buildScene(i, l); }
function sceneCount() { return V.sceneCount(); }
