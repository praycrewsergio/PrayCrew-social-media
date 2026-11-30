// Episode 0 – Why culture beats technology
function basket(x, y, s, t0) {
  const g = node(null, x, y);
  path(`M${x - 170 * s} ${y - 40 * s} L${x + 170 * s} ${y - 40 * s} L${x + 130 * s} ${y + 130 * s} L${x - 130 * s} ${y + 130 * s} Z`, '#C98B4E', g);
  [0, 1, 2].forEach(i => rect(x - 160 * s, y - 10 * s + i * 45 * s, 320 * s, 10 * s, 5 * s, '#A86F3A', g));
  path(`M${x - 140 * s} ${y - 40 * s} Q${x} ${y - 230 * s} ${x + 140 * s} ${y - 40 * s}`, 'none', g, { stroke: '#A86F3A', 'stroke-width': 16 * s });
  pop(g, t0); return g;
}
const SCENES = [
  { dur: 5.6, bg: C.cream, build() {
      seriesTag();
      cap(T('Most churches have a way\nto collect prayer requests.', 'Casi todas las iglesias tienen una\nforma de recibir peticiones.'), false, 300);
      basket(300, 1050, 1.1, 0.5);
      [[-60, 0], [0, -20], [60, 5]].forEach(([dx, dy], k) => { const c = node(null, 300 + dx, 900); rect(260 + dx, 820 + dy, 90, 120, 10, [C.white, C.sky, C.mustard][k], c); A(c, 0.9 + k * 0.35, 0.6, (s, q) => { s.ty -= 200 * (1 - ease.out(q)); s.o *= q > 0 ? 1 : 0; }); });
      const f = node(null, 780, 1000); rect(600, 760, 360, 470, 30, C.white, f);
      text(T('Prayer request', 'Petición')[LANG], 780, 830, { size: 36, color: C.navy, maxW: 320 }, f);
      [880, 960, 1040].forEach(y => rect(640, y, 280, 50, 12, C.slate, f));
      rect(660, 1130, 240, 70, 35, C.blue, f); text(T('Submit', 'Enviar')[LANG], 780, 1167, { size: 34, color: C.white, middle: true }, f);
      slide(f, 2.0, 120, 0, 0.5);
      say(T('A card in the lobby. A form on the website.', 'Una tarjeta en el vestíbulo. Un formulario en la web.'), 1450, 2.8, C.navy, 46);
  } },
  { dur: 6.2, bg: C.slate, build() {
      cap(T('But what happens after\nsomeone hits "submit"?', '¿Pero qué pasa cuando\nalguien presiona "enviar"?'), false, 260);
      const d = node(null, 540, 900); rect(240, 780, 600, 300, 24, '#B9C3CF', d); rect(280, 820, 520, 220, 16, '#A6B1BE', d); rect(470, 900, 140, 26, 13, C.navy, d); slide(d, 0.4, 0, 80);
      [0, 1, 2].forEach(k => { const c = node(null, 540, 700); rect(470 + k * 20, 640 - k * 10, 140, 100, 10, [C.white, C.sky, C.mustard][k], c); A(c, 1.0 + k * 0.3, 0.6, (s, q) => { s.ty += 220 * ease.inout(q); s.o *= q < 1 ? 1 : 0; }); });
      [[330, 760], [560, 740], [760, 770]].forEach(([x, y], k) => { const dd = node(null, x, y); circ(x, y, 8, C.grey, dd); fadeIn(dd, 2.6 + k * 0.2, 0.6); float(dd, 10, 3, k * .3); });
      const p = person(780, 1560, 0.9, ELENA); slide(p, 2.2, 120, 0);
      const ph = miniPhone(640, 1430, 0.7); pop(ph, 2.6);
      say(T('Too often… nothing.\nThe request is received, but never carried.', 'Muchas veces… nada.\nLa petición se recibe, pero nadie la carga.'), 1180, 3.2, C.coral, 48);
  } },
  { dur: 6.6, bg: C.cream, build() {
      cap(T('Receiving is easy.\nCarrying is different.', 'Recibir es fácil.\nCargar es otra cosa.'), false, 260);
      const L = node(null, 280, 900); rect(60, 520, 440, 760, 40, C.white, L);
      text(T('Receiving', 'Recibir')[LANG], 280, 610, { size: 52, color: C.grey }, L);
      rect(200, 760, 160, 120, 20, C.grey, L); rect(272, 880, 16, 200, 8, C.grey, L); rect(340, 740, 14, 70, 6, C.coral, L); rect(340, 740, 50, 30, 6, C.coral, L);
      slide(L, 0.5, -120, 0);
      const R = node(null, 800, 900); rect(580, 520, 440, 760, 40, C.white, R);
      text(T('Carrying', 'Cargar')[LANG], 800, 610, { size: 52, color: C.mint }, R);
      slide(R, 1.2, 120, 0);
      const p1 = person(730, 1180, 0.8, MARIA); const p2 = person(880, 1190, 0.75, ELENA); pop(p1, 1.6); pop(p2, 1.7);
      const h = heart(805, 860, 0.7, C.coral); pop(h, 2.2); pulse(h, 2.6, 0.12, 0.7);
      say(T('Someone prays, follows up,\nand walks with them until God answers.', 'Alguien ora, da seguimiento\ny camina con ellos hasta que Dios responde.'), 1440, 2.8, C.navy, 46);
  } },
  { dur: 6.2, bg: C.sky, build() {
      cap(T('"We went digital and\ngot fewer requests."', '"Nos digitalizamos y\nrecibimos menos peticiones."'), false, 260);
      const ch = node(null, 640, 900); rect(440, 640, 520, 460, 30, C.white, ch);
      const ln = path('M480 720 L600 800 L720 860 L860 1010', 'none', ch, { stroke: C.coral, 'stroke-width': 14, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
      pop(ch, 0.5); drawStroke(ln, 0.9, 1.0);
      const p = person(250, 1150, 1.0, DANIEL); slide(p, 0.6, -120, 0); wiggle(p, 1.8, 6, 0.4, 1.0);
      say(T('If nobody answers,\nwhy would they keep sharing?', 'Si nadie responde,\n¿para qué seguir compartiendo?'), 1400, 2.6, C.navy, 54);
  } },
  { dur: 6.8, bg: C.cream, build() {
      cap(T('But we\'ve seen the opposite.', 'Pero hemos visto lo contrario.'), false, 250);
      const base = 1150;
      const b1 = rect(220, base, 240, 0.01, 20, C.grey), b2 = rect(620, base, 240, 0.01, 20, C.mint);
      anims.push({ t0: 0.5, d: 0.7, raw: p => { const h = 130 * ease.out(p); b1.setAttribute('height', Math.max(.01, h)); b1.setAttribute('y', base - h); } });
      anims.push({ t0: 1.6, d: 1.4, raw: p => { const h = 620 * ease.out(p); b2.setAttribute('height', Math.max(.01, h)); b2.setAttribute('y', base - h); } });
      const l1 = node(null, 340, base - 180); text('3–5', 340, base - 170, { size: 72, color: C.grey }, l1); pop(l1, 1.0);
      const l2 = node(null, 740, base - 680); text('20–30', 740, base - 670, { size: 88, color: C.mint }, l2); pop(l2, 2.8);
      const lab = node(null, 540, base + 70); text(T('requests a week', 'peticiones por semana')[LANG], 540, base + 80, { size: 40, weight: 600, color: C.grey }, lab); fadeIn(lab, 0.8);
      say(T('Churches with a team that prays\nconsistently and follows up on every request.', 'Iglesias con un equipo que ora con constancia\ny da seguimiento a cada petición.'), 1420, 3.4, C.navy, 44);
  } },
  { dur: 4.6, bg: C.sky, app: { clip: 'followup', st: { en: 6.03, es: 6.35 } }, build() {
      appScene(T('It wasn\'t the technology.\nIt was people who showed interest.', 'No fue la tecnología.\nFueron personas que mostraron interés.'));
  } },
  { dur: 6.4, bg: C.cream, build() {
      cap(T('When people feel cared for,\nthey trust you with more.', 'Cuando la gente se siente cuidada,\nte confía más.'), false, 260);
      const p = person(330, 1300, 1.3, ELENA); slide(p, 0.4, -120, 0);
      const ph = phoneMock(560, 640, 400, 760, 0.8);
      const r = chatBub(760, 760, 330, T('How are you doing today?', '¿Cómo estás hoy?'), true, 1.4, { size: 32, h: 120 });
      const h = heart(700, 1000, 0.7); pop(h, 2.2);
      const btn = node(null, 760, 1260); rect(600, 1220, 320, 80, 40, C.coral, btn); text(T('+ New request', '+ Nueva petición')[LANG], 760, 1260, { size: 30, color: C.white, middle: true, maxW: 290 }, btn); pop(btn, 2.8); pulse(btn, 3.3, 0.08, 0.6);
      say(T('That\'s how a culture of prayer is born.', 'Así nace una cultura de oración.'), 1600, 3.6, C.coral, 54);
  } },
  { dur: 6.4, bg: C.navy, build() {
      cap(T('In this series, step by step:', 'En esta serie, paso a paso:'), true, 250);
      const eps = T(['Equipping your prayer warriors', 'Protecting trust', 'Walking with someone until the end', 'When the answer isn\'t what we hoped', 'Caring for the people who pray', 'A crew for every ministry', 'The pastor\'s role', 'Inviting people to share', 'Praying beyond your walls', 'Your prayer culture health check', 'Your first 30 days'],
                    ['Equipa a tus guerreros de oración', 'Protege la confianza', 'Camina con ellos hasta el final', 'Cuando la respuesta no es la esperada', 'Cuida a quienes oran', 'Un grupo para cada ministerio', 'El rol del pastor', 'Invita a compartir', 'Ora más allá de tus paredes', 'Chequeo de tu cultura de oración', 'Tus primeros 30 días'])[LANG];
      eps.forEach((e, k) => { const g = node(null, 540, 440 + k * 110); rect(110, 395 + k * 110, 860, 90, 24, k % 2 ? '#2b4d75' : '#24456b', g);
        text(e, 160, 455 + k * 110, { size: 38, weight: 700, color: C.white, anchor: 'start', maxW: 760 }, g); slide(g, 0.4 + k * 0.22, 0, 50, 0.4); });
  } },
  TAG_SCENE,
];
const V = build(SCENES);
function buildScene(i, l) { return V.buildScene(i, l); }
function sceneCount() { return V.sceneCount(); }
