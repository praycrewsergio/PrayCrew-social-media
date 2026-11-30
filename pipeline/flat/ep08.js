// Episode 8 – A crew for every ministry
const MINS = T(['Youth', 'Women', 'Men', 'Small\nGroups', 'Kids &\nParents', 'Spanish\nMinistry', 'Staff'],
               ['Jóvenes', 'Mujeres', 'Hombres', 'Grupos\npequeños', 'Niños y\npadres', 'Ministerio\nhispano', 'Personal']);
const RING = [[540, 520], [850, 660], [900, 1000], [760, 1300], [320, 1300], [180, 1000], [230, 660]];
const RCOL = [C.coral, C.lav, C.blue, C.mint, C.mustard, C.peach, C.sky];
function hub(x, y, r, label, col, t0, size = 34, txtCol = C.navy) {
  const g = node(null, x, y); circ(x, y, r, col, g); text(tx(label), x, y, { size, color: txtCol, middle: true, maxW: r * 1.8 }, g); pop(g, t0); return g;
}
const SCENES = [
  { dur: 5.6, bg: C.sky, build() {
      seriesTag();
      const ch = church(540, 1250, 1.5); slide(ch, 0.2, 0, 100);
      hub(540, 1110, 120, T('Prayer\nTeam', 'Equipo de\noración'), C.mustard, 1.0, 36);
      say(T('When most churches start, prayer lives\nin one place: the prayer team.', 'Cuando la mayoría de las iglesias empieza,\nla oración vive en un solo lugar: el equipo de oración.'), 1560, 1.8, C.navy, 46);
  } },
  { dur: 6.6, bg: C.cream, build() {
      cap(T('A crew for every ministry', 'Un equipo para cada ministerio'), false, 230);
      hub(540, 900, 130, T('Prayer\nTeam', 'Equipo de\noración'), C.mustard, 0.3, 36);
      MINS[LANG].forEach((m, k) => { const [x, y] = RING[k]; hub(x, y + 50, 105, m, RCOL[k], 0.8 + k * 0.25, 32, k === 0 || k === 2 ? C.white : C.navy); });
      say(T('A culture of prayer grows when every\nministry has its own crew.', 'Una cultura de oración crece cuando cada\nministerio tiene su propio equipo.'), 1600, 2.8, C.navy, 46);
  } },
  { dur: 6.8, bg: C.navy, build() {
      cap(T('Youth', 'Jóvenes'), true, 240);
      [[230, W2], [420, W4], [860, W3]].forEach(([x, l], k) => { const p = person(x, 1180, 0.85, l); slide(p, 0.3 + k * 0.15, 0, 80); const ph = miniPhone(x + 70, 1100, 0.45); pop(ph, 0.6 + k * 0.15); });
      reqCard(120, 430, 840, T('"Pray for my exam tomorrow."', '"Oren por mi examen de mañana."'), 0.8, { h: 200, bar: C.mustard });
      named(DANIEL, 640, 1180, 0.95, '', 1.2); hearts([[640, 780]], 1.8, 80);
      say(T('Students pray for each other: exams, friendships,\nfamily struggles, with leaders following up.', 'Los jóvenes oran unos por otros: exámenes, amistades,\nluchas familiares, y sus líderes dan seguimiento.'), 1520, 2.4, C.white, 40, 600);
  } },
  { dur: 6.8, bg: C.cream, build() {
      cap(T('Small groups', 'Grupos pequeños'), false, 240);
      const sofa = node(null, 540, 1150); rect(140, 1080, 800, 160, 50, C.lav, sofa); rect(110, 1040, 90, 220, 40, C.lav, sofa); rect(880, 1040, 90, 220, 40, C.lav, sofa); fadeIn(sofa, 0.2);
      [[280, W1], [420, W2], [660, W3], [800, W4]].forEach(([x, l], k) => { const p = person(x, 1100, 0.75, l); slide(p, 0.3 + k * 0.1, 0, 60); });
      named(MARIA, 540, 1100, 0.85, '', 0.5); const ph = miniPhone(610, 1010, 0.5); pop(ph, 0.9);
      const req = T(['Pray for my job interview', 'My dad\'s surgery', 'Wisdom for a decision'], ['Mi entrevista de trabajo', 'La cirugía de mi papá', 'Sabiduría para una decisión'])[LANG];
      req.forEach((r, k) => chatBub(540, 450 + k * 140, 760, r, false, 1.2 + k * 0.4, { size: 38, h: 100 }));
      say(T('Keep the group\'s requests in one place, pray during\nthe week, and ask for updates when you meet.', 'Guarden las peticiones del grupo en un solo lugar, oren\ndurante la semana y pidan noticias al reunirse.'), 1500, 2.6, C.navy, 40);
  } },
  { dur: 4.4, bg: C.sky, app: { clip: 'crews', st: { en: 3.6, es: 3.8 } }, build() {
      appScene(T('One crew for each ministry.', 'Un equipo para cada ministerio.'));
  } },
  { dur: 6.8, bg: C.slate, build() {
      cap(T('Women, men, and other languages', 'Mujeres, hombres y otros idiomas'), false, 240, 58);
      const a = node(null, 290, 760); rect(80, 470, 420, 600, 36, C.white, a); text(T('Women', 'Mujeres')[LANG], 290, 540, { size: 44, color: C.coral }, a);
      [[200, W1], [290, ELENA], [380, W3]].forEach(([x, l]) => person(x, 900, 0.55, l, a)); slide(a, 0.4, -100, 0);
      const b = node(null, 790, 760); rect(580, 470, 420, 600, 36, C.white, b); text(T('Spanish Ministry', 'Ministerio hispano')[LANG], 790, 540, { size: 40, color: C.blue, maxW: 380 }, b);
      [[700, CARLOS], [790, W2], [880, YMOM]].forEach(([x, l]) => person(x, 900, 0.55, l, b)); slide(b, 0.8, 100, 0);
      chatBub(790, 1000, 380, '"Oren por mi familia."', true, 1.6, { size: 34, h: 100 });
      say(T('Each ministry can pray in a way\nthat fits its people.', 'Cada ministerio puede orar de una forma\nque encaje con su gente.'), 1360, 2.4, C.navy, 48);
  } },
  { dur: 6.0, bg: C.cream, build() {
      cap(T('Even your staff', 'Incluso tu personal'), false, 240);
      const tb = node(null, 540, 1100); rect(140, 1060, 800, 80, 30, '#8A6A4E', tb); fadeIn(tb, 0.2);
      [[220, DANIEL], [400, MARIA], [680, W4], [860, W2]].forEach(([x, l], k) => { const p = person(x, 1060, 0.8, l); slide(p, 0.3 + k * 0.12, 0, 60); });
      hearts([[300, 640], [540, 600], [780, 640]], 1.4, 100);
      say(T('…so the people who serve are\nalso being prayed for.', '…para que quienes sirven también\nreciban oración.'), 1450, 2.2, C.navy, 50);
  } },
  { dur: 6.6, bg: C.navy, build() {
      cap(T('Each crew has its own champion…', 'Cada equipo tiene su propio líder…'), true, 220, 58);
      const lines = node(null, 540, 900);
      RING.forEach(([x, y], k) => { const ln = path(`M540 950 L${x} ${y + 50}`, 'none', lines, { stroke: C.mustard, 'stroke-width': 8, 'stroke-linecap': 'round', opacity: 0.8 }); drawStroke(ln, 1.0 + k * 0.1, 0.6); });
      hub(540, 950, 130, T('Prayer\nTeam', 'Equipo de\noración'), C.mustard, 0.2, 36);
      MINS[LANG].forEach((m, k) => { const [x, y] = RING[k]; const h = hub(x, y + 50, 100, m, RCOL[k], 0.3 + k * 0.08, 28, k === 0 || k === 2 ? C.white : C.navy); pulse(h, 2.0 + k * 0.1, 0.05, 1.2); });
      say(T('…but together they form\none praying church.', '…pero juntos forman\nuna iglesia que ora.'), 1620, 2.4, C.white, 54);
  } },
  { dur: 5.2, bg: C.navy, app: PORTAL, build() {
      portalScene(T('See every crew in one place.', 'Ve todos los equipos en un solo lugar.'));
  } },
  { dur: 6.0, bg: C.sky, build() {
      const glow = node(null, 540, 1000); circ(540, 1000, 480, C.mustard, glow, { opacity: 0.35 }); circ(540, 1000, 360, C.mustard, glow, { opacity: 0.35 });
      A(glow, 0.6, 1.4, (s, q) => { s.s *= 0.3 + 0.7 * ease.out(q); s.o *= q > 0 ? 1 : 0; }); pulse(glow, 2.2, 0.04, 1.6);
      const ch = church(540, 1250, 1.4); pop(ch, 0.2);
      say(T('When prayer isn\'t one department but part\nof every ministry…', 'Cuando la oración no es un departamento sino parte\nde cada ministerio…'), 330, 0.6, C.navy, 46);
      say(T('…it becomes your culture.', '…se convierte en tu cultura.'), 1560, 2.2, C.coral, 64);
  } },
  TAG_SCENE,
];
const V = build(SCENES);
function buildScene(i, l) { return V.buildScene(i, l); }
function sceneCount() { return V.sceneCount(); }
