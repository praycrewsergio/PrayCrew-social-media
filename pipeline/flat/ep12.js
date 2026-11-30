// Episode 12 – Your prayer culture health check
function signHead(n, label, col, t0) {
  const g = node(null, 540, 470); circ(540, 470, 120, col, g); text(String(n), 540, 470, { size: 150, color: C.white, middle: true }, g); pop(g, t0);
  const l = node(null, 540, 680); text(tx(label), 540, 690, { size: 62, color: C.navy }, l); slide(l, t0 + 0.3, 0, 40);
}
function stopwatch(x, y, s, t0) {
  const g = node(null, x, y); rect(x - 25 * s, y - 165 * s, 50 * s, 40 * s, 10 * s, C.navy, g);
  circ(x, y, 140 * s, C.navy, g); circ(x, y, 115 * s, C.white, g);
  const hand = node(g, x, y); rect(x - 6 * s, y - 95 * s, 12 * s, 100 * s, 6 * s, C.coral, hand); circ(x, y, 14 * s, C.coral, g);
  A(hand, t0 + 0.4, 9, (st, q, t) => { st.r += (t - t0) * 90; });
  pop(g, t0); return g;
}
const SCENES = [
  { dur: 6.4, bg: C.sky, build() {
      seriesTag();
      const st = node(null, 540, 860);
      path('M380 600 Q380 900 540 920 Q700 900 700 600', 'none', st, { stroke: C.navy, 'stroke-width': 18, 'stroke-linecap': 'round' });
      circ(380, 590, 18, C.navy, st); circ(700, 590, 18, C.navy, st); path('M540 920 L540 1040', 'none', st, { stroke: C.navy, 'stroke-width': 18 });
      circ(540, 1080, 50, C.grey, st); fadeIn(st, 0.3); A(st, 1.6, 0.6, (s, q) => { s.o *= 1 - q; });
      const h = heart(540, 860, 2.2, C.coral); A(h, 1.8, 0.6, (s, q) => { s.s *= q > 0 ? ease.back(q) : 0; s.o *= q > 0 ? 1 : 0; }); pulse(h, 2.6, 0.08, 0.8);
      say(T('It\'s good to check the health\nof our prayer culture.', 'Es bueno revisar la salud\nde nuestra cultura de oración.'), 320, 0.4, C.navy, 56);
      say(T('Here are five simple signs.', 'Aquí hay cinco señales sencillas.'), 1500, 2.4, C.coral, 56);
  } },
  { dur: 6.6, bg: C.cream, build() {
      signHead(1, T('Response time', 'Tiempo de respuesta'), C.coral, 0.2);
      stopwatch(320, 1060, 1.0, 0.8);
      reqCard(540, 920, 440, T('New request', 'Nueva petición'), 1.0, { h: 180, size: 36 });
      pill(760, 1180, tx(T('Replied in 2 hours', 'Respondido en 2 horas')), C.mint, 1.8, C.white, 32);
      say(T('How quickly does someone hear back?\nA response within a day says: "You matter."', '¿Qué tan rápido reciben respuesta?\nResponder en un día dice: "Tú importas."'), 1500, 2.4, C.navy, 42);
  } },
  { dur: 6.6, bg: C.sky, build() {
      signHead(2, T('Follow-up', 'Seguimiento'), C.blue, 0.2);
      reqCard(110, 850, 860, T('"Please pray for my back pain." — Elena', '"Oren por mi dolor de espalda." — Elena'), 0.6, { h: 200, size: 38 });
      T(['Week 1', 'Week 3', 'Week 6'], ['Semana 1', 'Semana 3', 'Semana 6'])[LANG].forEach((w, k) => { const x = 260 + k * 280; vMark(x, 1180, 1.1, 1.2 + k * 0.4); const l = node(null, x, 1260); text(w, x, 1270, { size: 34, color: C.navy }, l); fadeIn(l, 1.3 + k * 0.4); });
      say(T('Do warriors come back to ask how people are,\nor do requests get one prayer and go quiet?', '¿Los guerreros vuelven a preguntar cómo están,\no las peticiones reciben una oración y se olvidan?'), 1500, 2.6, C.navy, 40);
  } },
  { dur: 6.8, bg: C.cream, build() {
      signHead(3, T('Requests per week', 'Peticiones por semana'), C.mint, 0.2);
      const vals = [5, 9, 14, 19, 25], base = 1300;
      vals.forEach((v, k) => { const x = 170 + k * 180, h = v * 18, g = node(null, x + 60, base);
        const r = rect(x, base - h, 120, h, 16, k === 4 ? C.mint : '#A8D9C6', g);
        A(g, 0.8 + k * 0.3, 0.6, (s, q) => { s.o *= q > 0 ? 1 : 0; }); anims.push({ t0: 0.8 + k * 0.3, d: 0.6, raw: q => { const hh = h * ease.out(q); r.setAttribute('y', base - hh); r.setAttribute('height', Math.max(0.01, hh)); } });
        text(String(v), x + 60, base - h - 30, { size: 40, color: C.navy }, g);
        text(T('W', 'S')[LANG] + (k + 1), x + 60, base + 50, { size: 32, color: C.grey }, g); });
      say(T('When people feel cared for, they share more.\nA growing number is a sign of growing trust.', 'Cuando la gente se siente cuidada, comparte más.\nUn número creciente es señal de confianza.'), 1520, 2.6, C.navy, 40);
  } },
  { dur: 6.4, bg: C.sky, build() {
      signHead(4, T('Active prayer warriors', 'Guerreros de oración activos'), C.lav, 0.2);
      const xs = [150, 345, 540, 735, 930];
      xs.slice(0, 3).forEach((x, k) => { const p = person(x, 1150, 0.72, TEAM[k]); pop(p, 0.6 + k * 0.1); });
      xs.slice(3).forEach((x, k) => { const p = person(x, 1150, 0.72, TEAM[3 + k]); slide(p, 1.6 + k * 0.3, 200, 0); const b = pill(x, 900, tx(T('New', 'Nuevo')), C.coral, 1.9 + k * 0.3, C.white, 30); });
      say(T('Is your team growing,\nand is the load shared fairly?', '¿Tu equipo está creciendo\ny la carga se reparte bien?'), 1460, 2.6, C.navy, 50);
  } },
  { dur: 4.6, bg: C.sky, app: { clip: 'groupmetrics', st: { en: 7.88, es: 7.87 } }, build() {
      appScene(T('See who\'s praying.', 'Ve quién está orando.'));
  } },
  { dur: 6.6, bg: C.navy, build() {
      signHead(5, T('Answered prayers', 'Oraciones contestadas'), C.mustard, 0.2);
      document.querySelectorAll;
      const c = node(null, 540, 1020); rect(140, 860, 800, 320, 40, C.white, c);
      text('Johnny', 540, 960, { size: 52, color: C.navy }, c); text(T('found a new job!', '¡encontró trabajo!')[LANG], 540, 1050, { size: 52, color: C.mint }, c);
      rect(370, 1105, 340, 74, 37, C.mustard, c); text(T('Answered', 'Contestada')[LANG], 540, 1143, { size: 38, color: C.navy, middle: true }, c); slide(c, 0.8, 0, 80);
      say(T('Are you recording what God is doing\nand sharing it with your church?', '¿Estás registrando lo que Dios hace\ny compartiéndolo con tu iglesia?'), 1460, 2.0, C.white, 44);
  } },
  { dur: 6.6, bg: C.cream, build() {
      cap(T('Review them once a month.', 'Revísenlas una vez al mes.'), false, 250, 62);
      const tb = node(null, 540, 1180); rect(160, 1140, 760, 70, 24, '#8A6A4E', tb); fadeIn(tb, 0.2);
      named(MARIA, 300, 1140, 1.1, '', 0.3); named(DANIEL, 780, 1140, 1.1, '', 0.4);
      [[300, 'Maria', C.coral], [780, 'Pastor Daniel', C.navy]].forEach(([x, n, c]) => { const g = node(null, x, 1280); text(n, x, 1290, { size: 42, color: c }, g); fadeIn(g, 0.8); });
      [440, 640].forEach((x, k) => { const cup = node(null, x, 1100); rect(x - 30, 1080, 60, 60, 12, [C.coral, C.blue][k], cup); pop(cup, 0.7); });
      const cl = node(null, 540, 640); rect(290, 470, 500, 340, 30, C.white, cl);
      [0, 1, 2, 3, 4].forEach(i => { circ(350, 520 + i * 60, 18, C.mint, cl); rect(390, 510 + i * 60, 300 - (i % 2) * 80, 20, 10, C.slate, cl); }); pop(cl, 0.9);
      say(T('Celebrate what\'s growing,\nand adjust what isn\'t.', 'Celebren lo que crece\ny ajusten lo que no.'), 1520, 1.8, C.navy, 52);
  } },
  { dur: 7.0, bg: C.navy, build() {
      const nums = ['25', '3×', '2h', '8', '12'];
      nums.forEach((n, k) => { const x = 150 + k * 195, g = node(null, x, 900); text(n, x, 920, { size: 80, color: C.mustard }, g); A(g, 0.2, 1.4, (s, q) => { s.o *= q < 0.6 ? 1 : 1 - (q - 0.6) / 0.4; }); });
      [[JOHNNY, 'Johnny'], [ELENA, 'Elena'], [CARLOS, 'Carlos'], [YMOM, '']].forEach(([l, nm], k) => { const x = 170 + k * 247; const p = named(l, x, 1050, 0.85, nm, 1.4 + k * 0.15, C.white); });
      say(T('The numbers serve the people,\nnever the other way around.', 'Los números sirven a las personas,\nnunca al revés.'), 380, 0.6, C.white, 54);
      say(T('Behind every number is\na person God loves.', 'Detrás de cada número hay\nuna persona que Dios ama.'), 1500, 2.6, C.mustard, 56);
  } },
  TAG_SCENE,
];
const V = build(SCENES);
function buildScene(i, l) { return V.buildScene(i, l); }
function sceneCount() { return V.sceneCount(); }
