// 2D explainer: the key to a culture of intentional prayer (prayer champion, team, follow-up, rhythm, Scripture, leader videos, results).
const T = (en, es) => ({ en, es });
const WINB = { x: 240, y: 520, w: 600, h: 1220 };

function appScene(txt, lang, step) {
  title(txt[lang], 250, { size: 70, color: C.navy });
  if (step) { const b = node(null, 120, 150); circ(120, 150, 52, C.coral, b); text(step, 120, 150, { size: 52, color: C.white, middle: true }, b); pop(b, 0.1); }
  const ph = phoneFrame(WINB.x - 22, WINB.y - 34, WINB.w + 44, WINB.h + 70); slide(ph, 0.05, 0, 120, 0.5);
}
function stepBadge(n, t0 = 0.1, dark = false) {
  const b = node(null, 540, 150); rect(440, 100, 200, 100, 50, dark ? C.mustard : C.coral, b);
  text(n, 540, 150, { size: 50, color: dark ? C.navy : C.white, middle: true }, b); pop(b, t0); return b;
}
function pill(x, y, str, fill, t0, color = C.white, size = 40) {
  const g = node(null, x, y); const w = str.length * size * 0.56 + 80, h = size * 2.1;
  rect(x - w / 2, y - h / 2, w, h, h / 2, fill, g); text(str, x, y, { size, weight: 700, color, middle: true }, g);
  pop(g, t0); return g;
}
function keyIcon(x, y, s, p) {
  const g = node(p, x, y);
  circ(x - 90 * s, y, 70 * s, C.mustard, g); circ(x - 90 * s, y, 30 * s, C.cream, g);
  rect(x - 30 * s, y - 20 * s, 200 * s, 40 * s, 12 * s, C.mustard, g);
  rect(x + 110 * s, y + 10 * s, 30 * s, 50 * s, 6 * s, C.mustard, g); rect(x + 150 * s, y + 10 * s, 26 * s, 38 * s, 6 * s, C.mustard, g);
  return g;
}
function star(x, y, r, fill, p) {
  const g = node(p, x, y); let d = '';
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; d += (i ? 'L' : 'M') + (x + Math.cos(a) * rr) + ' ' + (y + Math.sin(a) * rr); }
  path(d + 'Z', fill, g); return g;
}
function card(x, y, w, h, col, p) { const g = node(p, x + w / 2, y + h / 2); rect(x, y, w, h, 36, C.white, g); rect(x, y, 16, h, 8, col, g); return g; }

const SCENES = [
  { dur: 5.0, bg: C.cream, build(lang) {
      const k = keyIcon(560, 760, 1.6); A(k, 0, 1, s => { s.r += -20; }); pop(k, 0.2, 0.7); wiggle(k, 1.0, 6, 0.6, 1.4);
      title(T('What\'s the key to a\nculture of intentional\nprayer?', '¿Cuál es la clave para\nuna cultura de oración\nintencional?')[lang], 1150, { size: 84, color: C.navy }, 0.8);
      [[180, 420], [900, 460], [160, 1700], [920, 1680]].forEach(([x, y], k) => { const h = heart(x, y, 0.7, [C.coral, C.mint, C.lav, C.mustard][k]); pop(h, 1.6 + k * 0.15); float(h, 10, 2.4, k * 0.3); });
      wipe(this.dur);
  } },
  { dur: 6.0, bg: C.sky, build(lang) {
      stepBadge('1');
      title(T('Choose a prayer champion.', 'Elige a un campeón de oración.')[lang], 330, { size: 72, color: C.navy }, 0.3);
      const spot = node(null, 540, 900); path('M470 380 L610 380 L780 1400 L300 1400 Z', '#FFF3C4', spot, { opacity: 0.85 }); fadeIn(spot, 1.6, 0.5);
      const xs = [140, 330, 540, 750, 940];
      xs.forEach((x, k) => { const p = person(x, 1380, k === 2 ? 1.15 : 0.9, [1, 5, 0, 3, 6][k]); slide(p, 0.5 + k * 0.12, 0, 100, 0.5); if (k !== 2) A(p, 1.6, 0.5, (s, q) => { s.o *= 1 - 0.45 * q; }); else scaleTo(p, 1.7, 1.08, 0.4); });
      const st = star(540, 1010, 50, C.mustard); pop(st, 2.1); wiggle(st, 2.6, 10, 0.5, 1.2);
      const b = pill(540, 1520, T('Prayer champion', 'Campeón de oración')[lang], C.navy, 2.4, C.white, 44);
      const n = node(null, 540, 1700); text(T('Someone who owns it and leads the team.', 'Alguien que lo asuma y guíe al equipo.')[lang], 540, 1700, { size: 44, weight: 600, color: C.navy }, n); slide(n, 3.2, 0, 40);
      wipe(this.dur);
  } },
  { dur: 6.4, bg: C.cream, build(lang) {
      stepBadge('2');
      title(T('Pick people with a\nheart for prayer.', 'Escoge personas con un\ncorazón para orar.')[lang], 330, { size: 72, color: C.navy }, 0.3);
      const ppl = [[180, 1000, 0, 1], [420, 1000, 1, 0], [660, 1000, 2, 1], [900, 1000, 3, 0], [180, 1420, 4, 0], [420, 1420, 5, 1], [660, 1420, 6, 0], [900, 1420, 7, 1]];
      const chosen = ppl.filter(p => p[3]);
      ppl.forEach(([x, y, l, h], k) => {
        const p = person(x, y, 0.75, l); pop(p, 0.6 + k * 0.08);
        if (h) { const hh = heart(x + 60, y - 230, 0.55); pop(hh, 1.6 + k * 0.1); pulse(hh, 2.2, 0.12, 0.7);
          const ci = chosen.findIndex(c => c[0] === x && c[1] === y); move(p, 3.4, 180 + ci * 240 - x, 1650 - y, 0.9); move(hh, 3.4, 180 + ci * 240 - x, 1650 - y, 0.9); }
        else fadeOut(p, 3.2, 0.4);
      });
      const n = node(null, 540, 1780); text(T('Your prayer team', 'Tu equipo de oración')[lang], 540, 1800, { size: 52, color: C.coral }, n); pop(n, 4.4);
      wipe(this.dur);
  } },
  { dur: 4.6, bg: C.sky, app: { clip: 'crews', st: { en: 3.6, es: 3.8 } }, build(lang) {
      appScene(T('Create the crew\non PrayCrew…', 'Crea el grupo\nen PrayCrew…'), lang, '3'); wipe(this.dur);
  } },
  { dur: 4.4, bg: C.sky, app: { clip: 'addmembers', st: { en: 5.2, es: 4.0 } }, build(lang) {
      appScene(T('…and add your team as\nprayer warriors.', '…y agrega a tu equipo como\nguerreros de oración.'), lang); wipe(this.dur);
  } },
  { dur: 5.6, bg: C.navy, build(lang) {
      title(T('When a prayer request\ncomes in…', 'Cuando llega una\npetición de oración…')[lang], 300, { size: 72, color: C.white }, 0.1);
      const n = card(140, 560, 800, 300, C.coral); slide(n, 0.6, 0, -200, 0.6);
      const b = bell(250, 690, 0.7, n, C.coral); wiggle(b, 1.2, 14, 0.25, 1.2);
      text(T('New prayer request', 'Nueva petición de oración')[lang], 340, 650, { size: 44, color: C.navy, anchor: 'start', maxW: 560 }, n);
      text(T('"Please pray for my dad\'s\nsurgery on Friday."', '"Oren por la cirugía de\nmi papá el viernes."')[lang], 340, 730, { size: 36, weight: 600, color: C.ink, anchor: 'start', maxW: 570 }, n);
      [[200, 1500, 0], [420, 1520, 5], [660, 1520, 3], [880, 1500, 7]].forEach(([x, y, l], k) => {
        const p = person(x, y, 0.85, l); slide(p, 1.6 + k * 0.12, 0, 120);
        const h = heart(x, y - 280, 0.45, [C.coral, C.mustard, C.mint, C.lav][k]); pop(h, 2.6 + k * 0.2); A(h, 2.8 + k * 0.2, 2.5, (s, q) => { s.ty -= 260 * ease.out(q); s.o *= 1 - q * 0.8; });
      });
      const t = node(null, 540, 1720); text(T('…the team prays.', '…el equipo ora.')[lang], 540, 1740, { size: 60, color: C.mustard }, t); pop(t, 3.2);
      wipe(this.dur);
  } },
  { dur: 4.4, bg: C.sky, app: { clip: 'followup', st: { en: 6.03, es: 6.35 } }, build(lang) {
      appScene(T('Tap the hands so they\nknow you prayed.', 'Toca las manos para que\nsepan que oraste.'), lang); wipe(this.dur);
  } },
  { dur: 7.4, bg: C.cream, build(lang) {
      title(T('Then follow up,\nintentionally.', 'Luego da seguimiento,\ncon intención.')[lang], 270, { size: 76, color: C.navy }, 0.1);
      const items = T([['Type your prayer', 'People love to read your words.'], ['Send a voice note', 'We all love to hear someone pray for us.'], ['Record a short video', 'Make it personal.']],
                      [['Escribe tu oración', 'A la gente le gusta leer tus palabras.'], ['Envía una nota de voz', 'Nos gusta escuchar que alguien ora por nosotros.'], ['Graba un video corto', 'Hazlo personal.']])[lang];
      items.forEach(([h, sub], k) => {
        const y = 560 + k * 400, col = [C.blue, C.coral, C.mint][k], g = card(90, y, 900, 320, col); slide(g, 0.6 + k * 1.6, -300, 0, 0.6);
        const ic = node(g, 240, y + 160); circ(240, y + 160, 95, col, ic, { opacity: 0.18 });
        if (k === 0) { [0, 1, 2].forEach(r => [0, 1, 2, 3].forEach(c => rect(170 + c * 37, y + 110 + r * 37, 28, 28, 6, col, ic))); }
        if (k === 1) { [30, 60, 90, 50, 80, 40, 70].forEach((hh, i) => { const bar = node(ic, 160 + i * 27, y + 160); rect(150 + i * 27, y + 160 - hh / 2, 16, hh, 8, col, bar);
          A(bar, 1.0 + k * 1.6, 20, (s, q, t) => { s.s *= 0.6 + 0.4 * Math.abs(Math.sin(t * 5 + i)); }); }); }
        if (k === 2) { rect(170, y + 115, 110, 90, 16, col, ic); path(`M285 ${y + 160} L330 ${y + 125} L330 ${y + 195} Z`, col, ic); const rec = node(ic, 200, y + 140); circ(200, y + 140, 12, C.white, rec); pulse(rec, 1.0, 0.4, 0.5); }
        pop(ic, 1.0 + k * 1.6);
        text(h, 380, y + 135, { size: 52, color: C.navy, anchor: 'start', maxW: 580 }, g);
        text(sub, 380, y + 210, { size: 34, weight: 600, color: C.grey, anchor: 'start', maxW: 580 }, g);
      });
      wipe(this.dur);
  } },
  { dur: 4.6, bg: C.sky, app: { clip: 'followup', st: { en: 35.2, es: 30.8 } }, build(lang) {
      appScene(T('We are human: we love to\nhear people pray for us.', 'Somos humanos: nos gusta\nescuchar que oran por nosotros.'), lang); wipe(this.dur);
  } },
  { dur: 6.4, bg: C.sky, build(lang) {
      title(T('Pray 3–4 times a week,\nand show real interest.', 'Oren 3 a 4 veces por semana\ny muestren interés real.')[lang], 270, { size: 70, color: C.navy }, 0.1);
      const days = T(['M', 'T', 'W', 'T', 'F', 'S', 'S'], ['L', 'M', 'M', 'J', 'V', 'S', 'D'])[lang];
      const cal = node(null, 540, 720); rect(80, 520, 920, 360, 40, C.white, cal); rect(80, 520, 920, 70, 35, C.navy, cal); rect(80, 555, 920, 35, 0, C.navy, cal);
      days.forEach((d, k) => { const x = 160 + k * 127; text(d, x, 567, { size: 36, color: C.white, middle: true }, cal); rect(x - 50, 620, 100, 220, 20, C.slate, cal); });
      slide(cal, 0.4, 0, 80);
      [0, 2, 4, 5].forEach((k, i) => { const x = 160 + k * 127, c = node(null, x, 730); circ(x, 730, 40, C.mint, c); path(`M${x - 18} ${730} L${x - 4} ${746} L${x + 20} ${714}`, 'none', c, { stroke: C.white, 'stroke-width': 10, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); pop(c, 1.2 + i * 0.35); });
      const q = T(['How are you doing today?', 'Any updates on your dad?', 'Still praying for you!'], ['¿Cómo estás hoy?', '¿Alguna noticia de tu papá?', '¡Seguimos orando por ti!'])[lang];
      q.forEach((m, k) => { const right = k % 2 === 1, w = Math.min(760, m.length * 25 + 110);
        const b = bubble(right ? 980 - w / 2 : 100 + w / 2, 1040 + k * 220, w, 120, m, { tail: right ? 'right' : 'left', fill: right ? C.blue : C.white, color: right ? C.white : C.ink, size: 44 });
        slide(b, 2.8 + k * 0.8, right ? 120 : -120, 0, 0.5); });
      wipe(this.dur);
  } },
  { dur: 6.6, bg: C.cream, build(lang) {
      title(T('Share a Bible verse for what\nthey\'re going through.', 'Comparte un versículo para lo\nque están viviendo.')[lang], 270, { size: 68, color: C.navy }, 0.1);
      const m = bubble(400, 540, 600, 120, T('I\'m so anxious about Friday…', 'Estoy muy ansiosa por el viernes…')[lang], { tail: 'left', size: 40 }); slide(m, 0.6, -120, 0, 0.5);
      const v = node(null, 600, 1000); rect(200, 760, 800, 420, 40, C.blue, v);
      text(T('"Do not fear, for I am\nwith you; do not be afraid,\nfor I am your God."', '"No temas, que yo soy\ncontigo; no desmayes,\nque yo soy tu Dios."')[lang], 600, 880, { size: 46, weight: 700, color: C.white, maxW: 720 }, v);
      text(T('Isaiah 41:10', 'Isaías 41:10')[lang], 600, 1120, { size: 40, weight: 600, color: C.mustard }, v);
      path('M900 1178 L960 1230 L940 1172 Z', C.blue, v); slide(v, 1.6, 120, 0, 0.6);
      const p = person(220, 1640, 1.0, 0); slide(p, 2.6, 0, 120);
      const h = heart(380, 1340, 0.8); pop(h, 3.2); pulse(h, 3.6, 0.1, 0.8);
      const n = node(null, 680, 1500); text(T('A reminder of the truth:\nGod is with them.', 'Un recordatorio de la verdad:\nDios está con ellos.')[lang], 680, 1480, { size: 48, color: C.navy, maxW: 640 }, n); slide(n, 3.6, 0, 40);
      wipe(this.dur);
  } },
  { dur: 6.8, bg: C.navy, build(lang) {
      title(T('Pastors and leaders: record a\nvideo for a few requests.', 'Pastores y líderes: graben un\nvideo para algunas peticiones.')[lang], 270, { size: 64, color: C.white }, 0.1);
      const pastor = person(300, 1100, 1.3, 4); slide(pastor, 0.5, -200, 0, 0.6);
      const cam = miniPhone(440, 900, 0.9, null, '#2b4d75'); pop(cam, 1.0);
      const rec = node(null, 440, 810); circ(440, 810, 14, C.coral, rec); A(rec, 1.2, 99, (s, q, t) => { s.o *= Math.sin(t * 6) > 0 ? 1 : 0.2; });
      const crowd = node(null, 760, 1250);
      for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
        const x = 610 + c * 80 + (r % 2) * 40, y = 1150 + r * 80, k = r * 5 + c, g = node(crowd, x, y);
        circ(x, y + 20, 26, SHIRTS[k % 8], g); circ(x, y - 10, 18, SKINS[k % 6], g); pop(g, 1.6 + k * 0.04, 0.3);
      }
      [[650, 1080], [770, 1120], [890, 1070], [700, 1250], [860, 1260]].forEach(([x, y], k) => { const h = heart(x, y, 0.35, [C.coral, C.mustard, C.mint, C.lav, C.peach][k]); pop(h, 2.8 + k * 0.2); float(h, 6, 2, k * .3); });
      const n = node(null, 540, 1620); text(T('A large crowd feels it\'s personal.', 'Una multitud lo siente personal.')[lang], 540, 1620, { size: 54, color: C.mustard }, n); slide(n, 3.8, 0, 40);
      wipe(this.dur);
  } },
  { dur: 5.6, bg: C.slate, build(lang) {
      title(T('"When we digitize prayer\nrequests, people send fewer."', '"Cuando digitalizamos las\npeticiones, la gente envía menos."')[lang], 520, { size: 64, color: C.navy, weight: 700 }, 0.2);
      const st = node(null, 540, 900); rect(370, 830, 340, 140, 24, 'none', st, { stroke: C.coral, 'stroke-width': 10 });
      text(T('Myth?', '¿Mito?')[lang], 540, 900, { size: 72, color: C.coral, middle: true }, st);
      A(st, 0, 1, s => { s.r += -8; }); A(st, 1.8, 0.4, (s, q) => { s.s *= q <= 0 ? 0 : 1 + 1.5 * (1 - ease.out(q)); s.o *= q > 0 ? 1 : 0; });
      const n = node(null, 540, 1250); text(T('Here\'s what we found:', 'Esto es lo que encontramos:')[lang], 540, 1250, { size: 58, color: C.navy }, n); slide(n, 2.8, 0, 40);
      wipe(this.dur);
  } },
  { dur: 7.6, bg: C.cream, build(lang) {
      title(T('Prayer requests per week', 'Peticiones de oración por semana')[lang], 260, { size: 62, color: C.navy }, 0.1);
      const base = 1500;
      rect(110, base, 860, 8, 4, C.navy, (() => { const g = node(null, 540, base); fadeIn(g, 0.3); return g; })());
      const b1 = rect(230, base, 240, 0.01, 20, C.grey); const b2 = rect(610, base, 240, 0.01, 20, C.mint);
      anims.push({ t0: 0.6, d: 0.8, raw: p => { const h = 150 * ease.out(p); b1.setAttribute('height', Math.max(.01, h)); b1.setAttribute('y', base - h); } });
      anims.push({ t0: 2.0, d: 1.6, raw: p => { const h = 900 * ease.out(p); b2.setAttribute('height', Math.max(.01, h)); b2.setAttribute('y', base - h); } });
      const l1 = node(null, 350, base - 220); text('3–5', 350, base - 200, { size: 80, color: C.grey }, l1); pop(l1, 1.2);
      const l2 = node(null, 730, base - 970); text('20–30', 730, base - 950, { size: 96, color: C.mint }, l2); pop(l2, 3.4);
      const a = node(null, 540, 900); path('M470 1150 Q520 900 640 760', 'none', a, { stroke: C.coral, 'stroke-width': 12, 'stroke-linecap': 'round' }); path('M600 740 L660 745 L640 800 Z', C.coral, a); fadeIn(a, 3.0, 0.5);
      const lb = node(null, 540, base + 90);
      text(T('Before', 'Antes')[lang], 350, base + 80, { size: 46, color: C.navy }, lb);
      text(T('With a praying team\nthat follows up', 'Con un equipo que ora\ny da seguimiento')[lang], 730, base + 80, { size: 40, color: C.navy, maxW: 420 }, lb);
      fadeIn(lb, 0.8);
      const n = node(null, 540, 1820); text(T('From organizations using PrayCrew', 'De organizaciones que usan PrayCrew')[lang], 540, 1830, { size: 34, weight: 600, color: C.grey }, n); fadeIn(n, 4.2);
      wipe(this.dur);
  } },
  { dur: 6.4, bg: C.sky, build(lang) {
      title(T('It\'s not the technology.', 'No es la tecnología.')[lang], 300, { size: 76, color: C.navy }, 0.1);
      title(T('It\'s showing interest\nand believing with them.', 'Es mostrar interés y\ncreer junto con ellos.')[lang], 520, { size: 76, color: C.coral }, 1.2);
      const h = heart(540, 1060, 2.6); pop(h, 2.0, 0.6); pulse(h, 2.6, 0.06, 0.9);
      [[170, 1560, 0], [370, 1580, 3], [540, 1600, 5], [710, 1580, 1], [910, 1560, 6]].forEach(([x, y, l], k) => { const p = person(x, y, 0.8, l); slide(p, 2.4 + k * 0.12, 0, 120); float(p, 4, 2.4, k * .3); });
      const n = node(null, 540, 1800); text(T('People feel safe to share more.', 'La gente se siente segura de compartir más.')[lang], 540, 1810, { size: 46, weight: 600, color: C.navy }, n); slide(n, 3.6, 0, 40);
      wipe(this.dur);
  } },
  { dur: 6.6, bg: C.navy, build(lang) {
      title(T('God is moving.', 'Dios se está moviendo.')[lang], 560, { size: 104, color: C.white }, 0.2);
      title(T('Create a culture of\nintentional prayer.', 'Crea una cultura de\noración intencional.')[lang], 820, { size: 76, color: C.mustard }, 1.4);
      const ic = node(null, 540, 1250); el('image', { href: 'media/logo_icon.png', x: 430, y: 1140, width: 220, height: 220 }, ic); pop(ic, 2.6, 0.6);
      const w = node(null, 540, 1480); text('PrayCrew', 540, 1500, { size: 88, color: C.white }, w); slide(w, 3.0, 0, 40);
      [[170, 1200], [910, 1180], [200, 1650], [880, 1680]].forEach(([x, y], k) => { const h = heart(x, y, 0.7, [C.coral, C.mustard, C.mint, C.peach][k]); pop(h, 3.2 + k * 0.15); float(h, 10, 2.5, k * .3); });
      wipe(this.dur);
  } },
];
function buildScene(i, lang) {
  const sc = SCENES[i]; newScene(sc.bg, i + 1 < SCENES.length ? SCENES[i + 1].bg : C.white);
  sc.build(lang); setTime(0); return { dur: sc.dur, app: sc.app || null };
}
function sceneCount() { return SCENES.length; }
