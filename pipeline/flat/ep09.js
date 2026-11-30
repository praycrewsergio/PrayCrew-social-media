// Episode 9 – The pastor's role
function scale(x, y, t0, labL, labR) {
  const g = node(null, x, y);
  rect(x - 12, y - 40, 24, 420, 10, C.navy, g); rect(x - 140, y + 370, 280, 40, 16, C.navy, g);
  const beam = node(g, x, y - 40);
  rect(x - 380, y - 52, 760, 24, 12, C.navy, beam);
  const pan = (px, lab, col, heavy) => { const pg = node(beam, px, y - 40);
    path(`M${px} ${y - 40} L${px - 120} ${y + 140} M${px} ${y - 40} L${px + 120} ${y + 140}`, 'none', pg, { stroke: C.grey, 'stroke-width': 6 });
    path(`M${px - 160} ${y + 140} L${px + 160} ${y + 140} Q${px + 140} ${y + 220} ${px} ${y + 220} Q${px - 140} ${y + 220} ${px - 160} ${y + 140} Z`, col, pg);
    text(tx(lab), px, y + 290, { size: 40, color: C.navy, maxW: 340 }, pg);
    if (heavy) [0, 1, 2].forEach(i => rect(px - 90 + i * 60, y + 80 - (i % 2) * 20, 50, 60, 10, C.coral, pg));
    return pg; };
  const L = pan(x - 340, labL, C.mustard, false), R = pan(x + 340, labR, C.mint, true);
  A(beam, t0 + 1.0, 1.2, (s, q) => { s.r += 12 * ease.inout(q); });
  [L, R].forEach(pg => A(pg, t0 + 1.0, 1.2, (s, q) => { s.r -= 12 * ease.inout(q); }));
  pop(g, t0); return g;
}
const SCENES = [
  { dur: 6.0, bg: C.navy, build() {
      seriesTag(true);
      stage(1260, 0.2);
      named(DANIEL, 540, 1250, 1.3, '', 0.4);
      crowd(150, 1500, 7, 2, 130, 0.8, 0.02);
      say(T('Pastor, your church is always\nwatching what you value.', 'Pastor, tu iglesia siempre está\nobservando lo que valoras.'), 420, 1.4, C.white, 60);
  } },
  { dur: 7.0, bg: C.cream, build() {
      cap(T('What we say vs. what we do', 'Lo que decimos vs. lo que hacemos'), false, 240, 60);
      scale(540, 700, 0.3, T('What we say', 'Lo que decimos'), T('What we do', 'Lo que hacemos'));
      say(T('If prayer only shows up in the bulletin,\npeople will see it as an extra.', 'Si la oración solo aparece en el boletín,\nla gente la verá como algo extra.'), 1380, 2.4, C.navy, 44);
      say(T('If they see you praying,\nthey\'ll learn it matters.', 'Si te ven orando,\naprenderán que importa.'), 1580, 3.8, C.coral, 52);
  } },
  { dur: 7.0, bg: C.sky, build() {
      cap(T('Start with a simple\nweekly rhythm.', 'Empieza con un ritmo\nsemanal sencillo.'), false, 250);
      const pg = pill(540, 480, tx(T('Monday morning', 'Lunes por la mañana')), C.navy, 0.4, C.mustard, 40);
      const tb = node(null, 540, 1200); rect(120, 1160, 840, 70, 24, '#8A6A4E', tb); fadeIn(tb, 0.3);
      named(DANIEL, 360, 1160, 1.2, '', 0.5);
      const cup = node(null, 820, 1120); rect(780, 1080, 80, 80, 16, C.coral, cup); pop(cup, 0.9);
      const ph = miniPhone(560, 1040, 0.8); pop(ph, 0.8);
      [0, 1, 2].forEach(k => { const c = node(null, 560, 980); rect(512, 960 + k * 40, 96, 28, 6, [C.white, C.mustard, C.white][k], c); pop(c, 1.1 + k * 0.2, 0.3); });
      say(T('Read and pray over your church\'s requests.\nYour team responds, but stay close to\nwhat your people are carrying.', 'Lee y ora por las peticiones de tu iglesia.\nTu equipo responde, pero mantente cerca\nde lo que tu gente está cargando.'), 1460, 2.2, C.navy, 42);
  } },
  { dur: 7.0, bg: C.cream, build() {
      cap(T('Record a short video.', 'Graba un video corto.'), false, 250);
      const ph = phoneMock(290, 430, 500, 860, 0.3);
      const pv = person(540, 1060, 1.1, DANIEL, ph);
      const rec = node(ph, 540, 520); circ(400, 520, 18, C.coral, rec); text('REC', 470, 532, { size: 32, color: C.coral }, rec); A(rec, 1.0, 9, (s, q, t) => { s.o *= (Math.floor(t * 2) % 2) ? 0.3 : 1; });
      const b = bubble(540, 1340, 860, 140, tx(T('"Hi Johnny, I\'ve been praying\nfor your job search…"', '"Hola Johnny, he estado orando\npor tu búsqueda de trabajo…"')), { tail: 'left', size: 42 }); pop(b, 1.2);
      say(T('When a pastor prays for someone by name,\na large church suddenly feels personal.', 'Cuando un pastor ora por alguien por nombre,\nuna iglesia grande de pronto se siente cercana.'), 1600, 2.6, C.navy, 42);
  } },
  { dur: 4.4, bg: C.sky, app: { clip: 'followup', st: { en: 35.2, es: 30.8 } }, build() {
      appScene(T('A minute of prayer, by name.', 'Un minuto de oración, por nombre.'));
  } },
  { dur: 7.0, bg: C.navy, build() {
      cap(T('Make prayer visible\nin your services.', 'Haz visible la oración\nen tus servicios.'), true, 230);
      const sc = bigScreen(140, 420, 800, 420, 0.3);
      text(T('This week we prayed\nfor 42 requests', 'Esta semana oramos\npor 42 peticiones')[LANG], 540, 590, { size: 58, color: C.navy }, sc);
      stage(1220, 0.4); named(DANIEL, 540, 1210, 1.1, '', 0.6);
      crowd(150, 1440, 7, 2, 130, 0.9, 0.02);
      say(T('Pray for the needs your church has shared,\nwithout names unless you have permission.', 'Oren por las necesidades que la iglesia compartió,\nsin nombres a menos que tengas permiso.'), 1720, 2.2, C.mustard, 38, 600);
  } },
  { dur: 6.6, bg: C.cream, build() {
      cap(T('Honor your prayer team publicly.', 'Honra públicamente a tu equipo.'), false, 240, 60);
      stage(1200, 0.2);
      named(DANIEL, 380, 1190, 1.2, 'Pastor Daniel', 0.4);
      named(MARIA, 700, 1190, 1.2, 'Maria', 0.6);
      const sp = node(null, 700, 600); [0, 1, 2, 3, 4].forEach(i => { const a = -Math.PI / 2 + (i - 2) * 0.4; rect(700 + Math.cos(a) * 170 - 6, 640 + Math.sin(a) * 170 - 30, 12, 60, 6, C.mustard, sp); }); pop(sp, 1.4);
      hearts([[200, 700], [900, 720]], 1.6);
      say(T('When the pastor stands behind the prayer\nministry, the whole church pays attention.', 'Cuando el pastor respalda el ministerio de oración,\ntoda la iglesia presta atención.'), 1500, 2.2, C.navy, 42);
  } },
  { dur: 7.0, bg: C.sky, build() {
      cap(T('And let your church\npray for you too.', 'Y deja que tu iglesia\nore por ti también.'), false, 240);
      reqCard(110, 470, 860, T('"Please pray for wisdom as I lead\nour church this season." — Pastor Daniel', '"Oren por sabiduría para guiar\nla iglesia en esta temporada." — Pastor Daniel'), 0.4, { h: 240, bar: C.blue, size: 36 });
      const msgs = T(['Praying for you, Pastor!', 'Lord, give him wisdom', 'We\'ve got your back'], ['¡Orando por usted, pastor!', 'Señor, dale sabiduría', 'Estamos con usted'])[LANG];
      msgs.forEach((m, k) => chatBub(k % 2 ? 720 : 360, 820 + k * 150, 500, m, k % 2 === 1, 1.0 + k * 0.4, { size: 36, h: 100 }));
      say(T('A leader who asks for prayer shows\neveryone it\'s safe to ask.', 'Un líder que pide oración le muestra\na todos que es seguro pedir.'), 1430, 2.6, C.navy, 46);
  } },
  { dur: 6.4, bg: C.navy, build() {
      const groups = [[250, 820], [800, 820], [520, 1150], [220, 1420], [840, 1420]];
      groups.forEach(([x, y], k) => { const g = miniGroup(x, y, 5, 1.4); pop(g, 0.3 + k * 0.2); pulse(g, 1.6 + k * 0.15, 0.05, 1.4); });
      say(T('The culture of a church rarely rises\nabove the example of its leader.', 'La cultura de una iglesia rara vez\nsupera el ejemplo de su líder.'), 380, 0.6, C.white, 50);
      say(T('When you lead in prayer,\nyour people will follow.', 'Cuando diriges en oración,\ntu gente te seguirá.'), 1680, 2.4, C.mustard, 54);
  } },
  TAG_SCENE,
];
const V = build(SCENES);
function buildScene(i, l) { return V.buildScene(i, l); }
function sceneCount() { return V.sceneCount(); }
