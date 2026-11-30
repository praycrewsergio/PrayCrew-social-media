// Episode 11 – Praying beyond your walls
const SON = { skin: 0, hair: 3, shirt: 2, style: 'short' };
function hood(t0, glow) {
  const spots = [[180, 1300, C.peach], [380, 1380, C.mint], [700, 1380, C.lav], [900, 1300, C.blue], [250, 1600, C.mustard], [830, 1600, C.coral]];
  if (glow) spots.forEach(([x, y], k) => { const gl = node(null, x, y - 50); circ(x, y - 50, 125, 'none', gl, { stroke: C.mustard, 'stroke-width': 8, opacity: 0.85 }); pop(gl, glow + 0.8 + k * 0.15); });
  spots.forEach(([x, y, c], k) => { const h = house(x, y, 0.6, c); pop(h, t0 + 0.2 + k * 0.1); });
  const ch = church(540, 1050, 0.75); pop(ch, t0);
  if (glow) spots.forEach(([x, y], k) => { const ln = path(`M540 1000 Q${(540 + x) / 2} ${Math.min(1000, y) - 160} ${x} ${y - 100}`, 'none', null, { stroke: C.mustard, 'stroke-width': 7, 'stroke-linecap': 'round' }); drawStroke(ln, glow + k * 0.12, 0.8); });
}
const SCENES = [
  { dur: 6.4, bg: C.sky, build() {
      seriesTag();
      hood(0.3, 0);
      const sc = node(null, 820, 760); rect(720, 640, 200, 200, 16, C.white, sc); text(T('School', 'Escuela')[LANG], 820, 870, { size: 30, color: C.navy }, sc); rect(780, 680, 80, 40, 6, C.mustard, sc); pop(sc, 1.2);
      const hp = node(null, 260, 760); rect(160, 640, 200, 200, 16, C.white, hp); rect(240, 680, 40, 100, 6, C.coral, hp); rect(210, 710, 100, 40, 6, C.coral, hp); text(T('Hospital', 'Hospital')[LANG], 260, 870, { size: 30, color: C.navy }, hp); pop(hp, 1.4);
      say(T('Your church is surrounded by people\nwho need prayer…', 'Tu iglesia está rodeada de personas\nque necesitan oración…'), 360, 0.6, C.navy, 50);
      say(T('…and most will never walk\nthrough your doors on a Sunday.', '…y la mayoría nunca cruzará\ntus puertas un domingo.'), 1800, 2.4, C.coral, 46);
  } },
  { dur: 6.4, bg: C.cream, build() {
      const stop = node(null, 150, 1000); rect(140, 640, 20, 660, 8, C.grey, stop); rect(70, 580, 160, 100, 16, C.blue, stop); text('BUS', 150, 630, { size: 40, color: C.white, middle: true }, stop); fadeIn(stop, 0.2);
      const m = person(360, 1350, 1.3, YMOM); slide(m, 0.3, -100, 0);
      const ph = phoneMock(560, 620, 360, 560, 0.8);
      const ad = node(ph, 740, 900); rect(590, 680, 300, 440, 20, C.navy, ad); text(T('How can we\npray for you?', '¿Cómo podemos\norar por ti?')[LANG], 740, 820, { size: 38, color: C.white, maxW: 260 }, ad);
      rect(630, 1000, 220, 60, 30, C.mustard, ad); text(T('Share', 'Compartir')[LANG], 740, 1032, { size: 30, color: C.navy, middle: true }, ad); pop(ad, 1.4);
      say(T('What if your prayer ministry\nreached them first?', '¿Y si tu ministerio de oración\nllegara primero a ellos?'), 300, 1.8, C.navy, 54);
  } },
  { dur: 7.0, bg: C.slate, build() {
      cap(T('Share your prayer link\nwith your community.', 'Comparte tu enlace de oración\ncon tu comunidad.'), false, 240);
      const tiles = [[T('Community groups', 'Grupos de la comunidad'), C.blue, 0], [T('Coffee shop flyer', 'Volante en cafetería'), C.coral, 1], [T('Food drive', 'Entrega de alimentos'), C.mint, 2], [T('School events', 'Eventos escolares'), C.lav, 3]];
      tiles.forEach(([lab, col, k]) => { const x = k % 2 ? 790 : 290, y = 680 + Math.floor(k / 2) * 440, g = node(null, x, y);
        rect(x - 210, y - 170, 420, 340, 36, col, g); qr(x, y - 10, 0.9, g); text(tx(lab), x, y + 230, { size: 36, color: C.navy, maxW: 420 }, g); pop(g, 0.5 + k * 0.35); });
      say(T('Let people know they can ask for prayer\neven if they don\'t attend your church.', 'Que sepan que pueden pedir oración\naunque no asistan a tu iglesia.'), 1640, 2.4, C.navy, 42);
  } },
  { dur: 7.0, bg: C.cream, build() {
      cap(T('Respond the same way you\nwould for a member.', 'Responde igual que lo harías\ncon un miembro.'), false, 240);
      reqCard(110, 450, 860, T('"My son is sick and I\'m a single\nmom. Please pray."', '"Mi hijo está enfermo y soy\nmamá soltera. Por favor oren."'), 0.4, { h: 240 });
      chatBub(540, 880, 900, T('"Lord, we lift up this mom and her son.\nBring healing and Your peace…"', '"Señor, levantamos a esta mamá y a su hijo.\nTrae sanidad y Tu paz…"'), true, 1.2, { size: 38, h: 180 });
      const vn = node(null, 600, 1130); rect(260, 1080, 640, 100, 50, C.coral, vn); circ(320, 1130, 30, C.white, vn); path('M310 1115 L335 1130 L310 1145 Z', C.coral, vn);
      for (let i = 0; i < 16; i++) rect(380 + i * 30, 1130 - (10 + (i * 37) % 30), 14, 2 * (10 + (i * 37) % 30), 7, C.white, vn); slide(vn, 2.0, 120, 0);
      say(T('Personally, intentionally,\nand with follow-up.', 'De forma personal, intencional\ny con seguimiento.'), 1470, 2.6, C.navy, 52);
  } },
  { dur: 6.6, bg: C.navy, build() {
      const m = person(540, 1350, 1.8, YMOM); fadeIn(m, 0.2);
      const ph = miniPhone(760, 1180, 0.9); pop(ph, 0.4);
      [0, 1, 2].forEach(i => { const w = node(null, 860, 1000); path(`M${830 + i * 30} ${1060 - i * 10} q30 -40 0 -80`, 'none', w, { stroke: C.mustard, 'stroke-width': 8, 'stroke-linecap': 'round' }); A(w, 0.8 + i * 0.2, 9, (s, q, t) => { s.o *= 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i)); }); });
      const b = bubble(540, 620, 820, 150, tx(T('"A stranger prayed for me by name."', '"Un desconocido oró por mí por nombre."')), { tail: 'left', size: 44 }); pop(b, 1.4);
      say(T('For many, it\'s the first time anyone\nhas prayed for them by name.', 'Para muchos, es la primera vez que alguien\nora por ellos por nombre.'), 300, 2.2, C.white, 46);
      say(T('That moment can open a door to the Gospel.', 'Ese momento puede abrir una puerta al Evangelio.'), 1680, 3.2, C.mustard, 42);
  } },
  { dur: 6.4, bg: C.sky, build() {
      cap(T('As trust grows,\ngently invite them.', 'A medida que crece la confianza,\ninvítalos con amabilidad.'), false, 240);
      chatBub(540, 640, 880, T('"We\'d love to meet you. Here\'s an invitation\nto our family service this Sunday."', '"Nos encantaría conocerte. Te invitamos a\nnuestro servicio familiar este domingo."'), true, 0.5, { size: 38, h: 190 });
      const opts = T(['A service', 'A small group', 'Coffee with our team'], ['Un servicio', 'Un grupo pequeño', 'Un café con el equipo'])[LANG];
      opts.forEach((o, k) => listRow(950 + k * 170, true, o, 1.4 + k * 0.4, 160));
  } },
  { dur: 6.6, bg: C.cream, build() {
      const ch = church(540, 1150, 1.2); pop(ch, 0.2);
      named(MARIA, 820, 1420, 1.0, 'Maria', 0.6, C.coral);
      const m = person(250, 1420, 1.0, YMOM); const s = person(400, 1440, 0.65, SON);
      [m, s].forEach(g => A(g, 0.6, 1.6, (st, q) => { st.tx -= 160 * (1 - ease.out(q)); st.o *= q > 0 ? 1 : 0; }));
      hearts([[540, 1300]], 2.0, 90);
      say(T('Prayer is often the first bridge between\na neighbor and a church family.', 'La oración suele ser el primer puente entre\nun vecino y una familia de fe.'), 1680, 2.0, C.navy, 42);
  } },
  { dur: 6.4, bg: C.navy, build() {
      hood(0.1, 0.8);
      say(T('A culture of prayer doesn\'t stay\ninside four walls.', 'Una cultura de oración no se queda\nentre cuatro paredes.'), 360, 0.4, C.white, 52);
      say(T('It reaches the whole community.', 'Alcanza a toda la comunidad.'), 1820, 2.4, C.mustard, 52);
  } },
  TAG_SCENE,
];
const V = build(SCENES);
function buildScene(i, l) { return V.buildScene(i, l); }
function sceneCount() { return V.sceneCount(); }
