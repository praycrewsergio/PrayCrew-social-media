// 2D explainer, culture of prayer part 2: share what God is doing (numbers, testimonies, stage, newsletter).
const T = (en, es) => ({ en, es });
const PORTAL = { image: 'media/portal.png', zoom: [[0, 0, 1657, 936], [0, 60, 1100, 621]], win: { x: 100, y: 760, w: 880, h: 496 }, radius: 12 };
const SERIES = T('Building a culture of prayer', 'Construyendo una cultura de oración');

function pill(x, y, str, fill, t0, color = C.white, size = 40) {
  const g = node(null, x, y); const w = str.length * size * 0.56 + 80, h = size * 2.1;
  rect(x - w / 2, y - h / 2, w, h, h / 2, fill, g); text(str, x, y, { size, weight: 700, color, middle: true }, g);
  pop(g, t0); return g;
}
function seriesTag(lang, dark) { const g = pill(540, 140, SERIES[lang], dark ? C.mustard : C.navy, 0.05, dark ? C.navy : C.white, 32); return g; }
function megaphone(x, y, s, p) {
  const g = node(p, x, y);
  path(`M${x - 150 * s} ${y - 50 * s} L${x + 90 * s} ${y - 150 * s} L${x + 90 * s} ${y + 150 * s} L${x - 150 * s} ${y + 50 * s} Z`, C.coral, g);
  rect(x - 210 * s, y - 60 * s, 80 * s, 120 * s, 20 * s, C.navy, g);
  rect(x + 80 * s, y - 165 * s, 40 * s, 330 * s, 20 * s, C.navy, g);
  rect(x - 140 * s, y + 40 * s, 50 * s, 120 * s, 16 * s, C.navy, g);
  [[0, -1], [1, 0], [0, 1]].forEach(([a, b], k) => { const w = node(g, x + 170 * s, y); path(`M${x + 160 * s} ${y + (k - 1) * 90 * s} l${60 * s} ${(k - 1) * 35 * s}`, 'none', w, { stroke: C.mustard, 'stroke-width': 14 * s, 'stroke-linecap': 'round' }); pulse(w, 1.0 + k * 0.15, 0.25, 0.5); });
  return g;
}
function exampleTag(x, y, lang, p, t0 = 1.2) { const g = node(p, x, y); fadeIn(g, t0, 0.5); rect(x - 95, y - 26, 190, 52, 26, C.slate, g); text(T('Example', 'Ejemplo')[lang], x, y, { size: 28, weight: 700, color: C.grey, middle: true }, g); return g; }
function testimony(lang, name, look, need, months, result, col, icon) {
  title(T(`We've been praying for ${name}…`, `Hemos orado por ${name}…`)[lang], 270, { size: 68, color: C.navy }, 0.1);
  const p = person(270, 900, 1.25, look); slide(p, 0.4, -200, 0, 0.6);
  const nb = node(null, 270, 960); text(name, 270, 975, { size: 52, color: C.navy }, nb); fadeIn(nb, 0.8);
  const nd = bubble(720, 560, 520, 150, need[lang], { tail: 'left', size: 40 }); pop(nd, 1.0);
  // months of prayer: a track that fills with hearts
  const tr = node(null, 540, 1200); rect(100, 1150, 880, 100, 50, C.white, tr); fadeIn(tr, 1.6);
  const mlab = T(m => `${m} months of prayer`, m => `${m} meses de oración`)[lang];
  const n = months * 3;
  for (let i = 0; i < n; i++) { const x = 150 + i * (780 / (n - 1)), h = heart(x, 1205, 0.42, col); pop(h, 2.0 + i * (1.6 / n), 0.3); }
  const ml = node(null, 540, 1310); text(mlab(months), 540, 1320, { size: 40, weight: 600, color: C.grey }, ml); fadeIn(ml, 2.2);
  const res = node(null, 540, 1520); rect(120, 1430, 840, 190, 40, col, res); icon(220, 1525, res);
  text(result[lang], 590, 1525, { size: 54, color: C.white, middle: true, maxW: 620 }, res); pop(res, 4.0, 0.6);
  exampleTag(540, 1720, lang).setAttribute('opacity', 1);
  const st = star(880, 1400, 40, C.mustard); pop(st, 4.5); wiggle(st, 4.8, 12, 0.5, 1.2);
}
function star(x, y, r, fill, p) {
  const g = node(p, x, y); let d = '';
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; d += (i ? 'L' : 'M') + (x + Math.cos(a) * rr) + ' ' + (y + Math.sin(a) * rr); }
  path(d + 'Z', fill, g); return g;
}

const SCENES = [
  { dur: 5.2, bg: C.cream, build(lang) {
      seriesTag(lang);
      const m = megaphone(540, 760, 1.4); A(m, 0, 1, s => { s.r += -12; }); pop(m, 0.3, 0.7);
      title(T('Share what God\nis doing.', 'Comparte lo que Dios\nestá haciendo.')[lang], 1250, { size: 96, color: C.navy }, 0.9);
      const sub = node(null, 540, 1520); text(T('…through the prayers of your community.', '…a través de las oraciones de tu comunidad.')[lang], 540, 1520, { size: 46, weight: 600, color: C.coral }, sub); slide(sub, 1.8, 0, 40);
      wipe(this.dur);
  } },
  { dur: 5.2, bg: C.navy, app: PORTAL, build(lang) {
      title(T('Start with your PrayCrew\ndashboard.', 'Empieza con tu tablero\nde PrayCrew.')[lang], 300, { color: C.white });
      const lp = node(null, 540, 1000);
      rect(PORTAL.win.x - 30, PORTAL.win.y - 30, PORTAL.win.w + 60, PORTAL.win.h + 60, 26, '#c9d4e0', lp);
      path(`M40 ${PORTAL.win.y + PORTAL.win.h + 30} L1040 ${PORTAL.win.y + PORTAL.win.h + 30} L1000 ${PORTAL.win.y + PORTAL.win.h + 90} L80 ${PORTAL.win.y + PORTAL.win.h + 90} Z`, '#a9b7c6', lp);
      slide(lp, 0.05, 0, 120, 0.5);
      wipe(this.dur);
  } },
  { dur: 6.6, bg: C.navy, build(lang) {
      title(T('"In the last 30 days,\nas a congregation…"', '"En los últimos 30 días,\ncomo congregación…"')[lang], 300, { size: 70, color: C.white }, 0.1);
      const a = node(null, 540, 760); rect(110, 560, 860, 400, 48, C.white, a);
      const t1 = text('0', 540, 760, { size: 170, color: C.coral }, a); text(T('times we prayed', 'veces que oramos')[lang], 540, 870, { size: 50, weight: 700, color: C.navy }, a);
      pop(a, 0.8); countUp(t1, 5000, 1.0, 2.0);
      const b = node(null, 540, 1260); rect(110, 1060, 860, 400, 48, C.white, b);
      const t2 = text('0', 540, 1260, { size: 170, color: C.mint }, b); text(T('new prayer requests', 'nuevas peticiones de oración')[lang], 540, 1370, { size: 50, weight: 700, color: C.navy }, b);
      pop(b, 2.4); countUp(t2, 30, 2.6, 1.6);
      [[150, 520], [930, 540], [140, 1520], [940, 1500]].forEach(([x, y], k) => { const h = heart(x, y, 0.6, [C.coral, C.mustard, C.mint, C.peach][k]); pop(h, 3.6 + k * 0.15); float(h, 8, 2.4, k * .3); });
      exampleTag(540, 1640, lang, null, 3.0);
      wipe(this.dur);
  } },
  { dur: 7.0, bg: C.cream, build(lang) {
      testimony(lang, 'Johnny', 4, T('Seeking a new job', 'Buscando un nuevo trabajo'), 2,
        T('God opened the door: a new job!', '¡Dios abrió la puerta: nuevo trabajo!'), C.blue,
        (x, y, p) => { rect(x - 45, y - 70, 90, 140, 8, C.white, p); rect(x - 45, y - 70, 60, 140, 8, C.mustard, p); circ(x + 2, y, 7, C.navy, p); });
      wipe(this.dur);
  } },
  { dur: 7.0, bg: C.sky, build(lang) {
      testimony(lang, 'Elena', 5, T('Struggling with pain', 'Luchando con dolor'), 4,
        T('Elena is now pain free!', '¡Elena hoy está libre de dolor!'), C.mint,
        (x, y, p) => { heart(x, y, 1.1, C.white, p); });
      wipe(this.dur);
  } },
  { dur: 4.4, bg: C.sky, app: { clip: 'remember', st: { en: 11.1, es: 11.1 } }, build(lang) {
      title(T('Remember keeps every\nanswered prayer.', 'Recordar guarda cada\noración contestada.')[lang], 250, { size: 70, color: C.navy });
      const ph = phoneFrame(240 - 22, 520 - 34, 600 + 44, 1220 + 70); slide(ph, 0.05, 0, 120, 0.5);
      wipe(this.dur);
  } },
  { dur: 6.2, bg: C.navy, build(lang) {
      title(T('Make time for people to share\ntheir testimony on stage.', 'Dales tiempo para compartir\nsu testimonio en el escenario.')[lang], 280, { size: 64, color: C.white }, 0.1);
      const st = node(null, 540, 1000); path('M440 420 L640 420 L860 1150 L220 1150 Z', '#FFF3C4', st, { opacity: 0.18 }); rect(140, 1150, 800, 70, 20, C.peach, st); fadeIn(st, 0.4);
      const sp = person(540, 1150, 1.3, 5); slide(sp, 0.8, 0, 120);
      const mic = node(null, 700, 990); rect(693, 990, 14, 170, 7, C.grey, mic); circ(700, 975, 24, C.ink, mic); pop(mic, 1.0);
      for (let r = 0; r < 2; r++) for (let c = 0; c < 7; c++) {
        const x = 140 + c * 133 + (r % 2) * 66, y = 1420 + r * 130, k = r * 7 + c, g = node(null, x, y);
        circ(x, y + 30, 40, SHIRTS[k % 8], g); circ(x, y - 18, 30, SKINS[k % 6], g); slide(g, 1.4 + k * 0.03, 0, 60, 0.4);
      }
      [[260, 1330], [540, 1300], [800, 1330], [400, 1380], [680, 1380]].forEach(([x, y], k) => { const h = heart(x, y, 0.45, [C.coral, C.mustard, C.mint, C.lav, C.peach][k]); pop(h, 2.6 + k * 0.2); A(h, 2.8 + k * 0.2, 3, (s, q) => { s.ty -= 200 * ease.out(q); s.o *= 1 - q * 0.7; }); });
      wipe(this.dur);
  } },
  { dur: 6.2, bg: C.cream, build(lang) {
      title(T('Include it in your\nweekly newsletter.', 'Inclúyelo en tu boletín\nsemanal.')[lang], 270, { size: 72, color: C.navy }, 0.1);
      const nl = node(null, 540, 1050); rect(170, 560, 740, 1000, 36, C.white, nl); rect(170, 560, 740, 150, 36, C.navy, nl); rect(170, 660, 740, 50, 0, C.navy, nl);
      text(T('This week at church', 'Esta semana en la iglesia')[lang], 540, 650, { size: 46, color: C.white, maxW: 640 }, nl);
      text(T('What God is doing', 'Lo que Dios está haciendo')[lang], 230, 800, { size: 44, color: C.coral, anchor: 'start', maxW: 640 }, nl);
      slide(nl, 0.4, 0, 160, 0.6);
      const lines = T(['5,000 prayers in 30 days', '30 new prayer requests', 'Johnny found a new job!', 'Elena is pain free!'],
                      ['5,000 oraciones en 30 días', '30 nuevas peticiones', '¡Johnny encontró trabajo!', '¡Elena está libre de dolor!'])[lang];
      lines.forEach((l, k) => {
        const g = node(null, 540, 900 + k * 140); circ(250, 900 + k * 140, 22, [C.coral, C.mint, C.blue, C.mustard][k], g);
        text(l, 300, 915 + k * 140, { size: 42, weight: 600, color: C.ink, anchor: 'start', maxW: 560 }, g); slide(g, 1.4 + k * 0.5, -60, 0, 0.4);
      });
      [[260, 1480], [420, 1480]].forEach(([x, y], k) => rect(x - 60, y - 20, k ? 300 : 120, 40, 20, C.slate, nl));
      wipe(this.dur);
  } },
  { dur: 7.0, bg: C.navy, build(lang) {
      title(T('When everyone sees what\nGod is doing…', 'Cuando todos ven lo que\nDios está haciendo…')[lang], 280, { size: 70, color: C.white }, 0.1);
      const ppl = [[150, 1250], [330, 1270], [540, 1280], [750, 1270], [930, 1250]];
      ppl.forEach(([x, y], k) => { const p = person(x, y, 0.75, k + 1); slide(p, 0.6 + k * 0.1, 0, 120); });
      const box = node(null, 540, 1620); rect(300, 1520, 480, 220, 40, C.white, box); path('M300 1600 L420 1600 L450 1650 L630 1650 L660 1600 L780 1600', 'none', box, { stroke: C.navy, 'stroke-width': 8 });
      const cnt = text('3', 540, 1720, { size: 60, color: C.coral }, box); pop(box, 2.0);
      ppl.forEach(([x, y], k) => {
        for (let j = 0; j < 2; j++) {
          const c = node(null, x, y - 320); rect(x - 45, y - 350, 90, 60, 12, [C.mustard, C.mint, C.coral, C.lav, C.peach][(k + j) % 5], c);
          A(c, 2.6 + k * 0.25 + j * 0.9, 0.9, (s, q) => { s.o *= q > 0 && q < 1 ? 1 : 0; s.tx += (540 - x) * ease.inout(q); s.ty += (1600 - (y - 320)) * ease.inout(q); s.s *= 1 - 0.4 * q; });
        }
      });
      countUp(cnt, 30, 2.8, 3.4);
      const t = node(null, 540, 820); text(T('…more people share\ntheir prayer requests.', '…más personas comparten\nsus peticiones de oración.')[lang], 540, 760, { size: 70, color: C.mustard }, t); slide(t, 1.4, 0, 40);
      wipe(this.dur);
  } },
  { dur: 6.4, bg: C.navy, build(lang) {
      seriesTag(lang, true);
      title(T('Include everyone in what\nGod is doing.', 'Incluye a todos en lo que\nDios está haciendo.')[lang], 520, { size: 80, color: C.white }, 0.3);
      title(T('Build a culture of prayer.', 'Construye una cultura de oración.')[lang], 820, { size: 72, color: C.mustard }, 1.4);
      const ic = node(null, 540, 1200); el('image', { href: 'media/logo_icon.png', x: 430, y: 1090, width: 220, height: 220 }, ic); pop(ic, 2.4, 0.6);
      const w = node(null, 540, 1430); text('PrayCrew', 540, 1450, { size: 88, color: C.white }, w); slide(w, 2.8, 0, 40);
      [[170, 1150], [910, 1130], [200, 1650], [880, 1680]].forEach(([x, y], k) => { const h = heart(x, y, 0.7, [C.coral, C.mustard, C.mint, C.peach][k]); pop(h, 3.0 + k * 0.15); float(h, 10, 2.5, k * .3); });
      wipe(this.dur);
  } },
];
function buildScene(i, lang) {
  const sc = SCENES[i]; newScene(sc.bg, i + 1 < SCENES.length ? SCENES[i + 1].bg : C.white);
  sc.build(lang); setTime(0); return { dur: sc.dur, app: sc.app || null };
}
function sceneCount() { return SCENES.length; }
