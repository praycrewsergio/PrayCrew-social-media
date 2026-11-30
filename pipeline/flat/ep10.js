// Episode 10 – Inviting people to share
const MAN = { skin: 2, hair: 4, shirt: 3, style: 'short' };
function pew(y, p) { const g = node(p, 540, y); rect(80, y, 920, 40, 14, '#8A6A4E', g); rect(80, y - 90, 920, 30, 12, '#A07E60', g); return g; }
function cloud(x, y, s, col, p) {
  const g = node(p, x, y); [[-60, 10, 55], [0, -20, 70], [65, 10, 55], [0, 25, 60]].forEach(([dx, dy, r]) => circ(x + dx * s, y + dy * s, r * s, col, g)); return g;
}
const SCENES = [
  { dur: 6.4, bg: C.cream, build() {
      seriesTag();
      pew(1260); [[200, W2], [380, W4], [740, W1], [900, W3]].forEach(([x, l], k) => { const p = person(x, 1220, 0.8, l); fadeIn(p, 0.3 + k * 0.1); });
      const m = person(560, 1220, 0.9, MAN); fadeIn(m, 0.3); wiggle(m, 1.6, 5, 1.0, 2.4);
      const cl = cloud(560, 860, 1.1, '#8C96A8'); pop(cl, 1.0); float(cl, 6, 2.6);
      [0, 1, 2].forEach(i => { const d = node(null, 520 + i * 40, 940); rect(518 + i * 40, 930, 6, 30, 3, C.blue, d); A(d, 1.4 + i * 0.2, 9, (s, q, t) => { s.ty += ((t * 120 + i * 30) % 90); s.o *= 0.8; }); });
      say(T('Every Sunday, people walk in carrying\nsomething heavy…', 'Cada domingo, la gente llega cargando\nalgo pesado…'), 380, 0.6, C.navy, 52);
      say(T('…and many walk out without\never telling anyone.', '…y muchos se van sin\ncontárselo a nadie.'), 1520, 2.6, C.coral, 52);
  } },
  { dur: 6.8, bg: C.slate, build() {
      const m = person(540, 1400, 1.3, MAN); fadeIn(m, 0.2);
      const th = T(['"I don\'t want to bother anyone."', '"Where would I even ask?"', '"They\'ll think I\'m weak."'], ['"No quiero molestar a nadie."', '"¿Dónde pediría oración?"', '"Van a pensar que soy débil."'])[LANG];
      th.forEach((s, k) => { const b = bubble([360, 720, 420][k], 520 + k * 210, 600, 130, s, { tail: k % 2 ? 'right' : 'left', size: 38, fill: C.white }); pop(b, 0.5 + k * 0.6); float(b, 5, 2.4, k * 0.4); });
      say(T('Our job is to make asking for prayer\neasy and normal.', 'Nuestra tarea es que pedir oración\nsea fácil y normal.'), 1640, 2.6, C.navy, 46);
  } },
  { dur: 7.0, bg: C.navy, build() {
      cap(T('Invite them during the service.', 'Invítalos durante el servicio.'), true, 240, 60);
      const sc = bigScreen(190, 400, 700, 520, 0.3);
      text(T('We want to pray\nfor you this week', 'Queremos orar por\nti esta semana')[LANG], 540, 500, { size: 46, color: C.navy }, sc);
      qr(540, 760, 1.1, sc, 0.9);
      stage(1220, 0.3); named(DANIEL, 540, 1210, 1.1, '', 0.4);
      const b = bubble(540, 1440, 880, 130, tx(T('"If you need prayer this week, scan this code."', '"Si necesitas oración esta semana, escanea este código."')), { tail: 'left', size: 36 }); pop(b, 1.6);
      crowd(170, 1640, 7, 1, 125, 1.8, 0.02);
  } },
  { dur: 7.0, bg: C.cream, build() {
      cap(T('Put the invitation\neverywhere.', 'Lleva la invitación\na todas partes.'), false, 240);
      const tiles = [[T('Newsletter', 'Boletín'), C.blue], [T('Welcome cards', 'Tarjetas de bienvenida'), C.coral], [T('Website', 'Sitio web'), C.mint], [T('Social media', 'Redes sociales'), C.lav]];
      tiles.forEach(([lab, col], k) => { const x = k % 2 ? 790 : 290, y = 640 + Math.floor(k / 2) * 440, g = node(null, x, y);
        rect(x - 210, y - 170, 420, 340, 36, C.white, g); rect(x - 210, y - 170, 420, 80, 36, col, g); rect(x - 210, y - 120, 420, 30, 0, col, g);
        [0, 1].forEach(i => rect(x - 150, y - 50 + i * 40, 160, 18, 9, C.slate, g)); qr(x + 110, y + 0, 0.45, g);
        rect(x - 150, y + 80, 300, 60, 30, C.navy, g); text(T('Pray for me', 'Oren por mí')[LANG], x, y + 112, { size: 28, color: C.white, middle: true }, g);
        text(tx(lab), x, y + 230, { size: 38, color: C.navy, maxW: 420 }, g); pop(g, 0.5 + k * 0.4); });
      say(T('Everywhere your people already are.', 'Donde tu gente ya está.'), 1640, 2.6, C.navy, 48);
  } },
  { dur: 6.4, bg: C.sky, build() {
      cap(T('Train your leaders to ask\nevery time they gather.', 'Entrena a tus líderes a preguntar\ncada vez que se reúnen.'), false, 240);
      [[220, W1], [400, W2], [680, W3], [860, W4]].forEach(([x, l], k) => { const p = person(x, 1280, 0.85, l); slide(p, 0.3 + k * 0.1, 0, 60); });
      named(MARIA, 540, 1200, 1.0, '', 0.4);
      const b = bubble(540, 700, 820, 160, tx(T('"How can we pray\nfor you this week?"', '"¿Cómo podemos orar\npor ti esta semana?"')), { tail: 'left', size: 54 }); pop(b, 1.0);
  } },
  { dur: 7.0, bg: C.cream, build() {
      cap(T('Respond quickly\nand personally.', 'Responde rápido\ny de forma personal.'), false, 240);
      const m = person(170, 1360, 0.95, MAN); slide(m, 0.2, -80, 0);
      const ph = phoneMock(330, 440, 700, 940, 0.3);
      reqCard(370, 540, 620, T('"Going through a hard\nseason at work."', '"Pasando una temporada\ndifícil en el trabajo."'), 0.8, { h: 240, size: 40 });
      chatBub(700, 960, 560, T('"Lord, give him strength\nand peace this week…"', '"Señor, dale fuerzas y\npaz esta semana…"'), true, 1.8, { size: 38, h: 200 });
      const tm = pill(700, 1250, tx(T('Replied in 1 hour', 'Respondido en 1 hora')), C.mint, 2.4, C.white, 36);
      say(T('The first response decides\nwhether they\'ll share again.', 'La primera respuesta decide si\nvolverán a compartir.'), 1560, 2.8, C.coral, 50);
  } },
  { dur: 6.6, bg: C.navy, build() {
      cap(T('Share what God is doing.', 'Comparte lo que Dios está haciendo.'), true, 240, 62);
      const sc = bigScreen(140, 420, 800, 480, 0.3);
      text(T('This month', 'Este mes')[LANG], 540, 500, { size: 40, color: C.grey }, sc);
      const n = text('0', 340, 640, { size: 100, color: C.coral }, sc); countUp(n, 5000, 0.8, 1.4); text(T('prayers', 'oraciones')[LANG], 340, 720, { size: 36, color: C.navy }, sc);
      const r = text('0', 740, 640, { size: 100, color: C.blue }, sc); countUp(r, 30, 0.8, 1.4); text(T('requests', 'peticiones')[LANG], 740, 720, { size: 36, color: C.navy }, sc);
      text(T('"Johnny found a new job!"', '"¡Johnny encontró trabajo!"')[LANG], 540, 820, { size: 38, color: C.mint }, sc);
      [[200, W2], [380, W4], [700, W1], [880, MAN]].forEach(([x, l], k) => { const p = person(x, 1300, 0.85, l); fadeIn(p, 0.5); const ph = miniPhone(x + 60, 1200, 0.45); A(ph, 2.0 + k * 0.25, 0.6, (s, q) => { s.ty += 60 * (1 - ease.out(q)); s.o *= q > 0 ? 1 : 0; }); });
      say(T('When people see requests are cared for,\nthey\'ll trust you with theirs.', 'Cuando ven que las peticiones se cuidan,\nconfían en ti con las suyas.'), 1600, 2.8, C.white, 42, 600);
  } },
  { dur: 6.6, bg: C.sky, build() {
      const sun = node(null, 640, 700); circ(640, 700, 130, C.mustard, sun);
      for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; rect(640 + Math.cos(a) * 190 - 8, 700 + Math.sin(a) * 190 - 30, 16, 60, 8, C.mustard, sun); }
      A(sun, 0.6, 1.4, (s, q) => { s.ty += 200 * (1 - ease.out(q)); s.o *= q > 0 ? 1 : 0; }); A(sun, 1.8, 9, (s, q, t) => { s.r += t * 8; });
      const cl = cloud(480, 820, 1.2, '#B8C2D2'); A(cl, 0.6, 1.6, (s, q) => { s.tx -= 160 * ease.inout(q); s.o *= 1 - 0.4 * q; });
      const m = person(540, 1300, 1.3, MAN); fadeIn(m, 0.2);
      say(T('Make the invitation clear.\nMake it often. Make it safe.', 'Haz la invitación clara.\nHazla seguido. Hazla segura.'), 300, 1.2, C.navy, 58);
      say(T('People are waiting to be asked.', 'La gente está esperando que le pregunten.'), 1580, 2.6, C.coral, 52);
  } },
  TAG_SCENE,
];
const V = build(SCENES);
function buildScene(i, l) { return V.buildScene(i, l); }
function sceneCount() { return V.sceneCount(); }
