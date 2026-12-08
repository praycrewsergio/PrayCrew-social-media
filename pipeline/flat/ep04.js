// Episode 4 – Protecting trust
function padlock(x, y, s, t0) {
  const g = node(null, x, y);
  const sh = path(`M${x - 70 * s} ${y - 20 * s} L${x - 70 * s} ${y - 90 * s} Q${x - 70 * s} ${y - 170 * s} ${x} ${y - 170 * s} Q${x + 70 * s} ${y - 170 * s} ${x + 70 * s} ${y - 90 * s} L${x + 70 * s} ${y - 20 * s}`, 'none', g, { stroke: C.navy, 'stroke-width': 26 * s, 'stroke-linecap': 'round' });
  rect(x - 120 * s, y - 30 * s, 240 * s, 200 * s, 30 * s, C.mustard, g);
  circ(x, y + 50 * s, 20 * s, C.navy, g); rect(x - 8 * s, y + 55 * s, 16 * s, 50 * s, 6 * s, C.navy, g);
  pop(g, t0); return g;
}
function door(x, y, label, col, t0) {
  const g = node(null, x, y);
  rect(x - 130, y - 230, 260, 460, 24, col, g); rect(x - 105, y - 205, 210, 410, 16, '#ffffff', g, { opacity: 0.25 }); circ(x + 70, y + 20, 14, C.white, g);
  const lab = node(g, x, y + 290); text(tx(label), x, y + 300, { size: 36, color: C.navy, maxW: 300 }, g);
  pop(g, t0); return g;
}
const SCENES = [
  { dur: 6.0, bg: C.cream, build() {
      seriesTag();
      cap(T('Before sharing, people ask\none silent question…', 'Antes de compartir, la gente se\nhace una pregunta en silencio…'), false, 300);
      const p = person(380, 1400, 1.5, YMOM); slide(p, 0.4, -120, 0);
      const ph = miniPhone(640, 1250, 1.1); pop(ph, 0.8);
      const b = bubble(660, 640, 600, 140, tx(T('"Is it safe to share this here?"', '"¿Es seguro compartir esto aquí?"')), { tail: 'left', size: 44 }); pop(b, 1.6); float(b, 6, 2.4);
      const btn = node(null, 640, 1300); rect(560, 1275, 160, 50, 25, C.blue, btn); pop(btn, 1.2);
  } },
  { dur: 5.6, bg: C.sky, build() {
      cap(T('Trust is the foundation\nof a culture of prayer.', 'La confianza es la base de\nuna cultura de oración.'), false, 260);
      const c = reqCard(240, 760, 600, T('"I\'m struggling\nin my marriage."', '"Estoy pasando por un\nmomento difícil en mi matrimonio."'), 0.4, { h: 280, size: 40 });
      padlock(540, 1300, 1.2, 1.6);
      say(T('People share their real struggles\nonly when their story is protected.', 'La gente comparte sus luchas reales\nsolo cuando su historia está protegida.'), 1620, 2.4, C.navy, 46);
  } },
  { dur: 7.0, bg: C.cream, build() {
      cap(T('Give people options,\nand honor them.', 'Dales opciones\ny hónralas.'), false, 260);
      door(200, 900, T('Prayer team', 'Equipo de oración'), C.blue, 0.5);
      door(540, 900, T('Pastor only', 'Solo el pastor'), C.coral, 0.9);
      door(880, 900, T('Anonymous', 'Anónimo'), C.mint, 1.3);
      say(T('Some requests are for the whole team.\nSome only for a pastor.\nSome people want to stay anonymous.', 'Algunas son para todo el equipo.\nOtras solo para un pastor.\nY hay quien prefiere ser anónimo.'), 1420, 2.2, C.navy, 44);
  } },
  { dur: 6.4, bg: C.navy, build() {
      cap(T('One simple rule for your team:', 'Una regla sencilla para tu equipo:'), true, 250);
      const p = person(540, 1150, 1.5, W2); pop(p, 0.4);
      const z = node(null, 540, 920); rect(490, 908, 100, 24, 12, C.navy, z); [0, 1, 2, 3].forEach(i => rect(500 + i * 22, 900, 8, 40, 3, C.mustard, z)); pop(z, 1.2);
      const g = node(null, 540, 1420); rect(110, 1300, 860, 240, 40, C.mustard, g);
      text(T('What\'s shared in prayer\nstays in prayer.', 'Lo que se comparte en oración\nse queda en oración.')[LANG], 540, 1395, { size: 58, color: C.navy, maxW: 800 }, g); pop(g, 1.8);
      say(T('Not even as "something to pray for."', 'Ni siquiera como "algo por lo que orar".'), 1660, 2.8, C.white, 44, 600);
  } },
  { dur: 6.4, bg: C.cream, build() {
      cap(T('When God answers, celebrate it.\nBut always ask first.', 'Cuando Dios responda, celébralo.\nPero siempre pide permiso.'), false, 260);
      const c = node(null, 540, 820); rect(140, 580, 800, 480, 40, C.blue, c);
      text('Johnny', 540, 680, { size: 60, color: C.white }, c);
      text(T('found a new job!', '¡encontró trabajo!')[LANG], 540, 770, { size: 54, color: C.mustard }, c);
      slide(c, 0.4, 0, 100);
      const ok = node(null, 540, 960); rect(270, 915, 540, 90, 45, C.white, ok);
      text(T('Permission given', 'Con su permiso')[LANG], 580, 975, { size: 40, color: C.mint, maxW: 400 }, ok); circ(320, 960, 26, C.mint, ok); pop(ok, 1.6);
      named(JOHNNY, 540, 1500, 1.2, '', 2.0);
      say(T('A testimony is shared only with\nthe person\'s permission.', 'Un testimonio se comparte solo\ncon permiso de la persona.'), 1660, 2.6, C.navy, 46);
  } },
  { dur: 7.4, bg: C.slate, build() {
      cap(T('Some requests need\nmore than prayer.', 'Algunas peticiones necesitan\nmás que oración.'), false, 260);
      named(W3, 200, 1000, 1.0, '', 0.4);
      named(DANIEL, 860, 1000, 1.0, 'Pastor Daniel', 0.6, C.navy);
      const c = node(null, 300, 640); rect(230, 600, 150, 100, 14, C.white, c); circ(370, 605, 24, C.coral, c); text('!', 370, 618, { size: 34, color: C.white }, c);
      A(c, 1.4, 1.2, (s, q) => { s.tx += 470 * ease.inout(q); }); pop(c, 1.0);
      const ph = miniPhone(980, 860, 0.6); pop(ph, 2.6); wiggle(ph, 2.8, 8, 0.3, 1.0);
      say(T('If someone is in danger or in crisis,\npass it to a pastor right away,\nand to professional help when needed.', 'Si alguien está en peligro o en crisis,\npásalo a un pastor de inmediato\ny a ayuda profesional si es necesario.'), 1360, 2.8, C.navy, 44);
  } },
  { dur: 6.0, bg: C.cream, build() {
      cap(T('When people see their story\nis safe with you…', 'Cuando la gente ve que su historia\nestá segura contigo…'), false, 260);
      const p = person(380, 1300, 1.5, YMOM); slide(p, 0.3, -100, 0);
      const ph = miniPhone(640, 1150, 1.1); pop(ph, 0.5);
      const btn = node(null, 640, 1200); rect(560, 1175, 160, 50, 25, C.blue, btn); pop(btn, 0.7); A(btn, 1.4, 0.3, (s, q) => { s.s *= 1 - 0.15 * Math.sin(q * Math.PI); });
      vMark(780, 1000, 1.2, 1.8);
      say(T('…they open up. And that\'s when\nreal ministry happens.', '…se abren. Y ahí es cuando\nsucede el verdadero ministerio.'), 1580, 2.4, C.coral, 52);
  } },
  TAG_SCENE,
];
const V = build(SCENES);
function buildScene(i, l) { return V.buildScene(i, l); }
function sceneCount() { return V.sceneCount(); }
