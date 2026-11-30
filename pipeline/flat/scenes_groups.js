// 2D explainer: PrayCrew for small groups (Bible studies, life groups, connection groups...) + the church dashboard.
const T = (en, es) => ({ en, es });
const WINB = { x: 240, y: 520, w: 600, h: 1220 };
const PORTAL = { image: 'media/portal.png', zoom: [[0, 0, 1657, 936], [0, 60, 1100, 621]], win: { x: 100, y: 760, w: 880, h: 496 }, radius: 12 };

function appScene(txt, lang, dark = false) {
  const g = title(txt[lang], 250, { size: 70, color: dark ? C.white : C.navy });
  const ph = phoneFrame(WINB.x - 22, WINB.y - 34, WINB.w + 44, WINB.h + 70); slide(ph, 0.05, 0, 120, 0.5);
}
function pill(x, y, str, fill, t0, color = C.white, size = 46) {
  const g = node(null, x, y); const w = str.length * size * 0.56 + 90, h = size * 2.1;
  rect(x - w / 2, y - h / 2, w, h, h / 2, fill, g); text(str, x, y, { size, weight: 700, color, middle: true }, g);
  pop(g, t0); return g;
}

const SCENES = [
  { dur: 4.8, bg: C.cream, build(lang) {
      const names = T(['Bible study', 'Life group', 'Connection group', 'Small group', 'Interest group'],
                      ['Estudio bíblico', 'Grupo de vida', 'Grupo de conexión', 'Grupo pequeño', 'Grupo de interés'])[lang];
      [[330, 560, C.coral], [760, 720, C.blue], [380, 900, C.mint], [740, 1080, C.mustard], [380, 1260, C.lav]].forEach(([x, y, f], k) => {
        const g = pill(x, y, names[k], f, 0.2 + k * 0.35); float(g, 6, 2.2 + k * 0.3, k * 0.2);
      });
      const g = node(null, 540, 1560);
      text(T('Every church calls them\nsomething different…', 'Cada iglesia los llama\nde forma distinta…')[lang], 540, 1540, { size: 66, color: C.navy }, g);
      slide(g, 2.2, 0, 60);
      wipe(this.dur);
  } },
  { dur: 5.6, bg: C.sky, build(lang) {
      title(T('…but the idea is the same.', '…pero la idea es la misma.')[lang], 270, { color: C.navy });
      const room = node(null, 540, 1100);
      rect(120, 1290, 840, 30, 15, '#c9d9ea', room);
      [[250, 1110, 0], [420, 1095, 1], [580, 1100, 2], [740, 1095, 3], [880, 1110, 4]].forEach(([x, y, l], k) => {
        const p = person(x, y, 0.85, l, room); slide(p, 0.5 + k * 0.15, 0, 80, 0.5); float(p, 3, 2.6, k * 0.3);
      });
      rect(140, 1040, 800, 120, 40, C.navy, room); rect(110, 1000, 90, 200, 40, C.navy, room); rect(880, 1000, 90, 200, 40, C.navy, room);
      rect(170, 1150, 740, 70, 20, '#2b4d75', room);
      const tbl = node(null, 540, 1300); rect(380, 1250, 320, 40, 14, C.peach, tbl); rect(410, 1290, 20, 70, 6, C.peach, tbl); rect(650, 1290, 20, 70, 6, C.peach, tbl);
      [460, 540, 620].forEach((x, k) => { rect(x - 20, 1210, 40, 40, 8, [C.white, C.mustard, C.white][k], tbl); });
      slide(tbl, 0.3, 0, 60);
      fadeIn(room, 0.1, 0.4);
      const ch = T(['Weekly', 'Every 2 weeks', 'Monthly'], ['Semanal', 'Cada 2 semanas', 'Mensual'])[lang];
      text(T('A few people meet regularly', 'Unas personas se reúnen con regularidad')[lang], 540, 560, { size: 50, weight: 600, color: C.navy }, (() => { const g = node(null, 540, 560); slide(g, 1.4, 0, 40); return g; })());
      ch.forEach((c, k) => pill([190, 540, 890][k], 700, c, [C.coral, C.blue, C.mint][k], 2.0 + k * 0.35, C.white, 36));
      wipe(this.dur);
  } },
  { dur: 5.6, bg: C.cream, build(lang) {
      title(T('And prayer is at the heart\nof every group.', 'Y la oración está en el\ncorazón de cada grupo.')[lang], 250, { color: C.navy });
      const h = heart(540, 1000, 3.2); pop(h, 0.4, 0.7); pulse(h, 1.2, 0.06, 0.9);
      const req = T(['Pray for my job interview', 'My mom\'s surgery is Friday', 'Wisdom for our marriage'],
                    ['Oren por mi entrevista', 'La cirugía de mi mamá es el viernes', 'Sabiduría para nuestro matrimonio'])[lang];
      [[540, 560, 'left'], [300, 1280, 'right'], [780, 1440, 'left']].forEach(([x, y, tl], k) => {
        const b = bubble(x, y, Math.min(700, req[k].length * 24 + 100), 110, req[k], { tail: tl, size: 42 }); pop(b, 1.4 + k * 0.6); float(b, 5, 2.4, k * 0.4);
      });
      [[180, 1760, 5], [900, 1760, 6]].forEach(([x, y, l], k) => slide(person(x, y, 0.8, l), 0.6 + k * 0.2, 0, 100));
      wipe(this.dur);
  } },
  { dur: 5.4, bg: C.slate, build(lang) {
      title(T('But after the meeting…\nrequests get forgotten.', 'Pero después de la reunión…\nlas peticiones se olvidan.')[lang], 250, { color: C.navy });
      const notes = T(['Job interview', 'Mom\'s surgery', 'Our marriage', 'New baby', 'Finances'], ['Entrevista', 'Cirugía de mamá', 'Matrimonio', 'Bebé en camino', 'Finanzas'])[lang];
      [[300, 640, -6], [720, 700, 5], [420, 900, 4], [760, 960, -4], [540, 1140, 3]].forEach(([x, y, r], k) => {
        const g = node(null, x, y); rect(x - 170, y - 90, 340, 180, 16, [C.mustard, C.peach, C.mint, C.lav, C.sky][k], g);
        text(notes[k], x, y, { size: 42, weight: 700, color: C.navy, middle: true, maxW: 300 }, g);
        A(g, 0, 1, (s) => { s.r += r; }); pop(g, 0.3 + k * 0.15); drop(g, 2.2 + k * 0.25, 1100, 1.1);
      });
      const q = node(null, 540, 1500); text(T('Did anyone follow up?', '¿Alguien dio seguimiento?')[lang], 540, 1500, { size: 66, color: C.coral }, q); pop(q, 3.6);
      wipe(this.dur);
  } },
  { dur: 4.6, bg: C.navy, build(lang) {
      const ic = node(null, 540, 820);
      rect(375, 655, 330, 330, 74, C.white, ic, { opacity: 0.15 });
      el('image', { href: 'media/logo_icon.png', x: 390, y: 670, width: 300, height: 300 }, ic);
      pop(ic, 0.2, 0.7);
      title('PrayCrew', 1150, { size: 120, color: C.white }, 0.7);
      title(T('is designed for small groups.', 'está diseñado para grupos pequeños.')[lang], 1300, { size: 64, color: C.sky, weight: 600 }, 1.2);
      [[200, 500], [880, 560], [160, 1500], [920, 1450]].forEach(([x, y], k) => { const h = heart(x, y, 0.8, [C.coral, C.mustard, C.mint, C.peach][k]); pop(h, 1.6 + k * 0.2); float(h, 10, 2.5, k * .3); });
      wipe(this.dur);
  } },
  { dur: 4.4, bg: C.sky, app: { clip: 'crews', st: { en: 3.6, es: 3.8 } }, build(lang) {
      appScene(T('Create a crew\nfor your group.', 'Crea un grupo\npara tu célula.'), lang); wipe(this.dur);
  } },
  { dur: 4.4, bg: C.sky, app: { clip: 'addmembers', st: { en: 5.2, es: 4.0 } }, build(lang) {
      appScene(T('Invite everyone\nwith a QR code.', 'Invita a todos\ncon un código QR.'), lang); wipe(this.dur);
  } },
  { dur: 4.6, bg: C.sky, app: { clip: 'prayerrequest', st: { en: 5.5, es: 4.5 } }, build(lang) {
      appScene(T('Keep track of every\nprayer request.', 'Lleva el registro de cada\npetición de oración.'), lang); wipe(this.dur);
  } },
  { dur: 6.2, bg: C.cream, build(lang) {
      title(T('Pray for one another,\nintentionally.', 'Oren unos por otros,\ncon intención.')[lang], 250, { color: C.navy });
      const hs = [[200, 760], [540, 640], [880, 760]];
      hs.forEach(([x, y], k) => { const h = house(x, y, 1.0, [C.peach, C.mint, C.lav][k]); pop(h, 0.3 + k * 0.2); });
      const me = person(540, 1500, 1.4, 3); slide(me, 0.5, 0, 120);
      const ph = miniPhone(720, 1330, 0.9); pop(ph, 1.0);
      hs.forEach(([x, y], k) => {
        const a = arc(x, y + 40, 540, 1180, 0.15 * (k - 1), [C.coral, C.blue, C.mint][k], 1.4 + k * 0.5, 0.7);
        const h = heart(x, y + 40, 0.5, [C.coral, C.blue, C.mint][k]); a.along(h, 1.6 + k * 0.5, 0.9);
      });
      const badge = node(null, 540, 1720); rect(300, 1670, 480, 100, 50, C.navy, badge);
      const t = text('0', 410, 1735, { size: 52, color: C.mustard }, badge);
      text(T('times prayed for', 'veces que oraron')[lang], 610, 1735, { size: 40, weight: 600, color: C.white, maxW: 300 }, badge);
      pop(badge, 3.0); countUp(t, 12, 3.1, 1.6);
      wipe(this.dur);
  } },
  { dur: 4.4, bg: C.sky, app: { clip: 'notifications', st: { en: 6.3, es: 6.4 } }, build(lang) {
      appScene(T('Know every time someone\nprays for you.', 'Entérate cada vez que\nalguien ora por ti.'), lang); wipe(this.dur);
  } },
  { dur: 5.4, bg: '#E3F5EE', build(lang) {
      title(T('Plus a group chat for\neveryday communication.', 'Además, un chat grupal para\nla comunicación diaria.')[lang], 250, { color: C.navy });
      const msgs = T(['Meeting moved to Thursday!', 'I\'ll bring dinner', 'Running 5 min late', 'Praying for you, Ana!'],
                     ['¡La reunión pasa al jueves!', 'Yo llevo la cena', 'Llego 5 min tarde', '¡Orando por ti, Ana!'])[lang];
      msgs.forEach((m, k) => {
        const right = k % 2 === 1, w = Math.min(640, m.length * 26 + 100);
        const b = bubble(right ? 980 - w / 2 : 100 + w / 2, 600 + k * 230, w, 120, m, { tail: right ? 'right' : 'left', fill: right ? C.blue : C.white, color: right ? C.white : C.ink, size: 44 });
        slide(b, 0.5 + k * 0.6, right ? 120 : -120, 0, 0.5);
        const av = node(null, 0, 0); circ(right ? 1010 : 70, 700 + k * 230, 34, SHIRTS[k + 1], av); circ(right ? 1010 : 70, 690 + k * 230, 16, SKINS[k], av); pop(av, 0.45 + k * 0.6);
      });
      const typing = node(null, 160, 1560); rect(100, 1520, 150, 80, 40, C.white, typing);
      [130, 175, 220].forEach((x, k) => { const d = node(typing, x, 1560); circ(x, 1560, 11, C.grey, d); A(d, 3.0, 9, (s, p, t) => { s.ty += -8 * Math.max(0, Math.sin((t * 2.5 - k * 0.25) * Math.PI)); }); });
      fadeIn(typing, 3.0, 0.3);
      wipe(this.dur);
  } },
  { dur: 4.2, bg: C.sky, app: { clip: 'chat', st: { en: 5.77, es: 6.6 } }, build(lang) {
      appScene(T('Messages, voice notes,\nphotos and polls.', 'Mensajes, notas de voz,\nfotos y encuestas.'), lang); wipe(this.dur);
  } },
  { dur: 6.2, bg: C.cream, build(lang) {
      title(T('Every group links to your\nchurch or organization.', 'Cada grupo se vincula a tu\niglesia u organización.')[lang], 250, { color: C.navy });
      const ch = church(540, 1180, 1.0); pop(ch, 0.3, 0.6);
      const pts = [[180, 620], [900, 620], [130, 1060], [950, 1060], [220, 1500], [860, 1500]];
      pts.forEach(([x, y], k) => {
        arc(x, y, 540, 1000, 0.08 * (k % 2 ? 1 : -1), C.navy, 1.4 + k * 0.2, 0.6, false).pa.setAttribute('stroke-width', 5);
        const g = miniGroup(x, y, 4 + (k % 3), 0.75); pop(g, 0.8 + k * 0.15); float(g, 6, 2.6, k * 0.2);
      });
      const lab = node(null, 540, 1700); text(T('Grace Church', 'Iglesia Gracia')[lang], 540, 1720, { size: 56, color: C.navy }, lab); slide(lab, 2.4, 0, 40);
      wipe(this.dur);
  } },
  { dur: 5.6, bg: C.navy, app: PORTAL, build(lang) {
      title(T('Your ministry gets one\ncentral dashboard.', 'Tu ministerio recibe un\ntablero central.')[lang], 300, { color: C.white });
      const lp = node(null, 540, 1000);
      rect(PORTAL.win.x - 30, PORTAL.win.y - 30, PORTAL.win.w + 60, PORTAL.win.h + 60, 26, '#c9d4e0', lp);
      path(`M40 ${PORTAL.win.y + PORTAL.win.h + 30} L1040 ${PORTAL.win.y + PORTAL.win.h + 30} L1000 ${PORTAL.win.y + PORTAL.win.h + 90} L80 ${PORTAL.win.y + PORTAL.win.h + 90} Z`, '#a9b7c6', lp);
      slide(lp, 0.05, 0, 120, 0.5);
      wipe(this.dur);
  } },
  { dur: 6.6, bg: C.cream, build(lang) {
      title(T('See what\'s happening\nin your community.', 'Ve lo que está pasando\nen tu comunidad.')[lang], 250, { color: C.navy });
      const kpis = [[4588, T('prayers offered', 'oraciones'), C.coral], [234, T('prayer requests', 'peticiones'), C.blue], [18, T('active groups', 'grupos activos'), C.mint]];
      kpis.forEach(([n, lab, col], k) => {
        const x = 200 + k * 340, g = node(null, x, 640);
        rect(x - 150, 520, 300, 250, 32, C.white, g); rect(x - 150, 520, 300, 18, 9, col, g);
        const t = text('0', x, 650, { size: 74, color: col }, g); text(lab[lang], x, 720, { size: 32, weight: 600, color: C.navy, maxW: 260 }, g);
        pop(g, 0.4 + k * 0.2); countUp(t, n, 0.7 + k * 0.2, 1.6);
      });
      const tp = node(null, 540, 1150); rect(90, 860, 900, 640, 36, C.white, tp); slide(tp, 1.0, 0, 80);
      text(T('Top prayer topics', 'Temas de oración principales')[lang], 140, 940, { size: 44, color: C.navy, anchor: 'start' }, tp);
      const topics = T(['Health', 'Family', 'Work', 'Finances', 'Faith'], ['Salud', 'Familia', 'Trabajo', 'Finanzas', 'Fe'])[lang];
      [0.92, 0.78, 0.6, 0.45, 0.33].forEach((v, k) => {
        const y = 990 + k * 95;
        text(topics[k], 140, y + 48, { size: 38, weight: 600, color: C.ink, anchor: 'start' }, tp);
        rect(380, y + 10, 560, 50, 25, C.slate, tp); const b = rect(380, y + 10, 0.01, 50, 25, [C.coral, C.blue, C.mint, C.mustard, C.lav][k], tp);
        growW(b, 560 * v, 1.6 + k * 0.2, 1.0);
      });
      const foot = node(null, 540, 1640); text(T('Just a few of the metrics.', 'Solo algunas de las métricas.')[lang], 540, 1650, { size: 52, weight: 600, color: C.navy }, foot); slide(foot, 3.4, 0, 40);
      wipe(this.dur);
  } },
  { dur: 6.4, bg: C.navy, build(lang) {
      title(T('Small groups that\npray together.', 'Grupos pequeños que\noran juntos.')[lang], 560, { size: 88, color: C.white }, 0.2);
      title(T('A church that knows\nits people.', 'Una iglesia que conoce\na su gente.')[lang], 860, { size: 88, color: C.mustard }, 1.4);
      [[260, 1380, 0], [420, 1360, 2], [580, 1370, 5], [740, 1360, 3], [880, 1380, 1]].forEach(([x, y, l], k) => {
        const p = person(x, y, 0.7, l); slide(p, 2.2 + k * 0.12, 0, 100, 0.5); float(p, 4, 2.4, k * .3);
      });
      const h = heart(540, 1000 + 120, 1.0, C.coral); pop(h, 3.0); pulse(h, 3.6, 0.08, 0.8);
      title(T('PrayCrew for small groups', 'PrayCrew para grupos pequeños')[lang], 1600, { size: 64, color: C.sky, weight: 700 }, 3.4);
      wipe(this.dur);
  } },
];
function buildScene(i, lang) {
  const sc = SCENES[i]; newScene(sc.bg, i + 1 < SCENES.length ? SCENES[i + 1].bg : C.white);
  sc.build(lang); setTime(0); return { dur: sc.dur, app: sc.app || null };
}
function sceneCount() { return SCENES.length; }
