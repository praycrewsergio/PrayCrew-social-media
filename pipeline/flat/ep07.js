// Episode 7 – Caring for the people who pray
function battery(x, y, s, t0, from, to, d) {
  const g = node(null, x, y);
  rect(x - 150 * s, y - 70 * s, 300 * s, 140 * s, 24 * s, C.white, g, { stroke: C.navy, 'stroke-width': 10 * s }); rect(x + 150 * s, y - 30 * s, 24 * s, 60 * s, 8 * s, C.navy, g);
  const lvl = rect(x - 132 * s, y - 52 * s, 264 * s * from, 104 * s, 14 * s, C.mint, g);
  anims.push({ t0, d, raw: p => { const v = from + (to - from) * ease.inout(p); lvl.setAttribute('width', Math.max(0.01, 264 * s * v)); lvl.setAttribute('fill', v > 0.6 ? C.mint : v > 0.3 ? C.mustard : C.coral); } });
  pop(g, 0.2); return g;
}
const SCENES = [
  { dur: 6.0, bg: '#2E3D57', build() {
      seriesTag(true);
      const win = node(null, 800, 520); rect(660, 380, 280, 280, 20, '#22304A', win); circ(860, 470, 40, '#F3E3B0', win); fadeIn(win, 0.2);
      const tb = node(null, 540, 1250); rect(140, 1230, 800, 40, 16, '#8A6A4E', tb); fadeIn(tb, 0.3);
      const p = person(400, 1230, 1.2, W1); fadeIn(p, 0.5);
      const ph = miniPhone(600, 1120, 0.7, null, '#F3E3B0'); pop(ph, 0.8);
      for (let i = 0; i < 9; i++) { const c = node(null, 760, 1200); rect(690 + (i % 3) * 8, 1180 - i * 26, 150, 22, 6, [C.white, C.sky, C.mustard][i % 3], c); pop(c, 1.0 + i * 0.15, 0.3); }
      say(T('Your prayer team carries a lot.\nEvery request is a real person with a real burden.', 'Tu equipo de oración carga mucho.\nCada petición es una persona real con una carga real.'), 1480, 2.4, C.white, 42, 600);
  } },
  { dur: 5.4, bg: C.slate, build() {
      battery(540, 820, 1.6, 0.8, 1.0, 0.12, 2.6);
      say(T('When only a few people carry everything,\neven the most faithful hearts get tired.', 'Cuando pocos cargan con todo, hasta\nlos corazones más fieles se cansan.'), 300, 0.2, C.navy, 54);
      const p = person(540, 1500, 1.2, W1); slide(p, 0.4, 0, 80); A(p, 1.6, 2, (s, q) => { s.r += -6 * ease.out(q); s.ty += 20 * q; });
  } },
  { dur: 7.0, bg: C.cream, build() {
      cap(T('Share the load.', 'Comparte la carga.'), false, 250);
      const xs = [150, 345, 540, 735, 930];
      xs.forEach((x, k) => { const p = person(x, 980, 0.72, TEAM[k]); slide(p, 0.4 + k * 0.12, 0, 80);
        [0, 1].forEach(j => { const c = node(null, x, 760); rect(x - 55, 720 - j * 30, 110, 24, 6, [C.white, C.sky, C.mustard, C.lav, C.peach][(k + j) % 5], c); A(c, 1.2 + k * 0.1, 0.8, (s, q) => { s.tx += (540 - x) * (1 - ease.inout(q)); s.ty += -100 * (1 - ease.inout(q)); s.o *= q > 0 ? 1 : 0; }); }); });
      const rot = T([['Mon & Wed', 'Maria, Ana'], ['Tue & Thu', 'Luis, Sara'], ['Fri', 'Pedro']], [['Lun y Mié', 'Maria, Ana'], ['Mar y Jue', 'Luis, Sara'], ['Vie', 'Pedro']])[LANG];
      rot.forEach(([d, n], k) => { const g = node(null, 540, 1180 + k * 130); rect(140, 1130 + k * 130, 800, 104, 26, C.white, g); rect(140, 1130 + k * 130, 260, 104, 26, [C.blue, C.coral, C.mint][k], g);
        text(d, 270, 1195 + k * 130, { size: 38, color: C.white, maxW: 230 }, g); text(n, 660, 1195 + k * 130, { size: 40, weight: 600, color: C.navy, maxW: 480 }, g); slide(g, 2.4 + k * 0.4, 0, 60); });
      say(T('Grow your team and set a rotation.', 'Haz crecer tu equipo y organiza turnos.'), 1640, 3.8, C.navy, 46);
  } },
  { dur: 6.0, bg: C.sky, build() {
      cap(T('Champions, check in\non your warriors.', 'Líderes, pregunten cómo están\nsus guerreros.'), false, 260);
      named(MARIA, 260, 1250, 1.2, 'Maria', 0.4, C.coral);
      const ph = miniPhone(420, 1080, 0.8); pop(ph, 0.8);
      named(W1, 820, 1250, 1.2, '', 0.6);
      const b = bubble(540, 650, 640, 140, tx(T('"How are YOU doing?"', '"¿Y TÚ cómo estás?"')), { tail: 'left', size: 56 }); pop(b, 1.4);
      say(T('Not only how the requests are doing.', 'No solo cómo van las peticiones.'), 1550, 2.4, C.navy, 48);
  } },
  { dur: 6.0, bg: C.cream, build() {
      cap(T('And pray for your prayer team.', 'Y oren por su equipo de oración.'), false, 250);
      const ring = [[540, 1000, MARIA], [300, 1080, W2], [780, 1080, W3], [400, 1300, W4], [680, 1300, W1]];
      ring.forEach(([x, y, l], k) => { const p = person(x, y, k === 0 ? 1.0 : 0.85, l); pop(p, 0.4 + k * 0.15); });
      hearts([[540, 620], [380, 700], [700, 700]], 1.6, 120);
      say(T('Those who intercede for others\nneed someone interceding for them too.', 'Quienes interceden por otros también\nnecesitan que alguien interceda por ellos.'), 1550, 2.4, C.navy, 46);
  } },
  { dur: 6.6, bg: C.navy, build() {
      cap(T('Celebrate them.', 'Celébralos.'), true, 250);
      const sc = node(null, 540, 640); rect(190, 460, 700, 360, 30, C.white, sc);
      text('Elena', 540, 560, { size: 48, color: C.navy }, sc); text(T('"I\'m pain free!"', '"¡Ya no tengo dolor!"')[LANG], 540, 650, { size: 56, color: C.mint }, sc);
      rect(380, 705, 320, 70, 35, C.mustard, sc); text(T('Answered', 'Contestada')[LANG], 540, 742, { size: 36, color: C.navy, middle: true }, sc); pop(sc, 0.4);
      [150, 345, 540, 735, 930].forEach((x, k) => { const p = person(x, 1180, 0.72, TEAM[k]); slide(p, 0.8 + k * 0.1, 0, 80); A(p, 1.8 + k * 0.08, 1.2, (s, q) => { s.ty -= 40 * Math.abs(Math.sin(q * Math.PI * 2)); }); });
      const card = node(null, 540, 1430); rect(240, 1320, 600, 230, 24, C.peach, card);
      text(T('Thank you, team!\n— Pastor Daniel', '¡Gracias, equipo!\n— Pastor Daniel')[LANG], 540, 1410, { size: 46, color: C.navy }, card); A(card, 0, 1, s => { s.r += 4; }); pop(card, 2.6);
      say(T('Let them see their faithfulness is making a difference.', 'Que vean que su fidelidad está haciendo la diferencia.'), 1700, 3.2, C.white, 38, 600);
  } },
  { dur: 5.6, bg: C.cream, build() {
      cap(T('And give permission to rest.', 'Y den permiso para descansar.'), false, 250);
      const p = person(380, 1250, 1.3, W1); slide(p, 0.3, -100, 0);
      const cup = node(null, 700, 1150); rect(640, 1100, 110, 120, 20, C.coral, cup); path('M750 1130 Q800 1130 800 1160 Q800 1190 750 1190', 'none', cup, { stroke: C.coral, 'stroke-width': 14 }); pop(cup, 0.8);
      [0, 1, 2].forEach(k => { const st = node(null, 680 + k * 22, 1060); path(`M${680 + k * 22} 1080 q-12 -25 0 -50`, 'none', st, { stroke: C.grey, 'stroke-width': 6, 'stroke-linecap': 'round' }); A(st, 1.0, 9, (s, q, t) => { s.ty -= 10 * Math.sin(t * 2 + k); s.o *= 0.6; }); });
      const bk = node(null, 860, 1180); rect(800, 1130, 140, 100, 10, C.navy, bk); rect(866, 1130, 8, 100, 2, C.mustard, bk); pop(bk, 1.0);
      const st = node(null, 540, 700); rect(270, 650, 540, 100, 50, C.lav, st); text(T('Taking a break', 'Tomando un descanso')[LANG], 540, 700, { size: 44, color: C.white, middle: true }, st); pop(st, 1.4);
      say(T('Stepping back for a season isn\'t failure.\nIt\'s wisdom.', 'Tomar una pausa por un tiempo no es fracaso.\nEs sabiduría.'), 1500, 2.2, C.navy, 46);
  } },
  { dur: 6.0, bg: C.sky, build() {
      battery(540, 560, 1.1, 0.4, 0.15, 1.0, 1.6);
      [150, 345, 540, 735, 930].forEach((x, k) => { const p = person(x, 1180, 0.72, TEAM[k]); slide(p, 0.6 + k * 0.1, 0, 80); A(p, 1.6, 9, (s, q, t) => { s.ty -= 6 * Math.abs(Math.sin(t * 4 + k)); }); });
      say(T('A healthy prayer team is a lasting prayer team.', 'Un equipo sano es un equipo que permanece.'), 1380, 1.8, C.navy, 50);
      say(T('Take care of the people who pray.', 'Cuida a quienes oran.'), 1560, 2.6, C.coral, 56);
  } },
  TAG_SCENE,
];
const V = build(SCENES);
function buildScene(i, l) { return V.buildScene(i, l); }
function sceneCount() { return V.sceneCount(); }
