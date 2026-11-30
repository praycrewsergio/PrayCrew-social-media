// Episode 6 – When the answer isn't what we hoped (gentle tone, softer colors)
const SOFT1 = '#EEF0F6', SOFT2 = '#E7EEF3', DUSK = '#2E3D57';
const SCENES = [
  { dur: 6.0, bg: SOFT1, build() {
      seriesTag();
      reqCard(110, 480, 860, T('"Please pray for my dad.\nHe\'s in the hospital." — Carlos', '"Oren por mi papá.\nEstá en el hospital." — Carlos'), 0.4, { h: 260, bar: C.blue });
      const msgs = T(['Praying for your dad', 'Lord, bring healing', 'We\'re with you, Carlos'], ['Orando por tu papá', 'Señor, trae sanidad', 'Estamos contigo, Carlos'])[LANG];
      msgs.forEach((m, k) => chatBub(k % 2 ? 720 : 360, 860 + k * 150, 500, m, k % 2 === 1, 1.0 + k * 0.4, { size: 38, h: 100, fill: '#7FA6D6' }));
      say(T('Not every prayer story ends\nthe way we hoped.', 'No todas las historias de oración\nterminan como esperábamos.'), 1470, 2.6, C.navy, 54);
  } },
  { dur: 7.0, bg: DUSK, build() {
      const sky = node(null, 540, 700); circ(820, 520, 70, '#F3C9A0', sky, { opacity: 0.7 }); fadeIn(sky, 0.2, 1.2);
      const bench = node(null, 540, 1240); rect(300, 1206, 480, 34, 12, '#8A6A4E', bench); rect(330, 1240, 20, 90, 6, '#6F543E', bench); rect(730, 1240, 20, 90, 6, '#6F543E', bench); fadeIn(bench, 0.3);
      const p = person(540, 1210, 1.2, CARLOS); fadeIn(p, 0.6, 1.0);
      const b = bubble(540, 620, 700, 130, tx(T('"My dad passed away last night."', '"Mi papá falleció anoche."')), { tail: 'left', size: 44, fill: '#DCE3EE' }); fadeIn(b, 1.6, 0.8);
      say(T('Sometimes the healing doesn\'t come here.\nAnd the person who asked us to pray\nis now grieving.', 'A veces la sanidad no llega aquí.\nY la persona que nos pidió orar\nahora está de luto.'), 1520, 2.6, '#DCE3EE', 46, 600);
  } },
  { dur: 6.6, bg: SOFT2, build() {
      cap(T('This is the moment many\nteams go quiet.', 'Es el momento en que muchos\nequipos se quedan callados.'), false, 260);
      const kb = node(null, 540, 1150); rect(200, 1080, 680, 220, 30, '#C7D2DE', kb);
      for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) rect(230 + c * 72, 1100 + r * 64, 56, 48, 8, C.white, kb);
      fadeIn(kb, 0.4);
      const w = person(540, 1070, 1.1, W3); fadeIn(w, 0.6, 0.6); wiggle(w, 1.4, 4, 0.8, 2.0);
      const b = bubble(540, 560, 620, 130, tx(T('"What do I even say?"', '"¿Y ahora qué le digo?"')), { tail: 'left', size: 46 }); fadeIn(b, 1.6, 0.6);
      say(T('But silence can feel like being abandoned.', 'Pero el silencio puede sentirse como abandono.'), 1530, 2.8, C.navy, 46);
  } },
  { dur: 6.6, bg: SOFT1, build() {
      cap(T('We don\'t need perfect words.\nAvoid quick answers.', 'No necesitamos palabras perfectas.\nEvita respuestas rápidas.'), false, 260);
      [T('"Everything happens for a reason."', '"Todo pasa por algo."'), T('"God needed another angel."', '"Dios necesitaba otro ángel."'), T('"At least…"', '"Por lo menos…"')]
        .forEach((s, k) => listRow(620 + k * 200, false, s, 0.6 + k * 0.7, 110, 46, C.grey));
      say(T('They try to explain the pain.', 'Intentan explicar el dolor.'), 1400, 2.8, C.navy, 50);
  } },
  { dur: 7.0, bg: SOFT2, build() {
      cap(T('Instead, be present.', 'En cambio, acompaña.'), false, 260);
      [T('"We\'re so sorry."', '"Lo sentimos mucho."'), T('"We\'re still praying for you\nand your family."', '"Seguimos orando por ti\ny por tu familia."'), T('"Can we bring you a meal\nthis week?"', '"¿Te podemos llevar comida\nesta semana?"')]
        .forEach((s, k) => listRow(560 + k * 220, true, s, 0.5 + k * 0.8, 110, 46));
      say(T('Say you\'re sorry. Keep praying.\nOffer practical help.', 'Di que lo sientes. Sigue orando.\nOfrece ayuda práctica.'), 1400, 2.8, C.navy, 50);
  } },
  { dur: 7.0, bg: SOFT1, build() {
      const bk = node(null, 540, 900);
      path('M120 620 Q330 560 540 640 L540 1180 Q330 1100 120 1160 Z', C.white, bk); path('M960 620 Q750 560 540 640 L540 1180 Q750 1100 960 1160 Z', '#F7F3EA', bk);
      rect(532, 630, 16, 560, 8, '#D9CDB6', bk); slide(bk, 0.3, 0, 80, 0.8);
      const hl = node(null, 330, 860); rect(170, 760, 330, 200, 10, '#FBE7A1', hl, { opacity: 0.9 }); fadeIn(hl, 1.4, 0.8);
      text(T('"The LORD is near\nto the broken-\nhearted."', '"Cercano está\nJehová a los\nquebrantados de\ncorazón."')[LANG], 330, 810, { size: 42, color: C.navy, maxW: 320 }, hl);
      const ref = node(null, 750, 880); text(T('Psalm 34:18', 'Salmo 34:18')[LANG], 750, 890, { size: 48, color: C.blue }, ref); fadeIn(ref, 2.0, 0.6);
      say(T('Remind them of the truth\nthat never changes.', 'Recuérdales la verdad\nque nunca cambia.'), 1450, 2.6, C.navy, 56);
  } },
  { dur: 7.0, bg: SOFT2, build() {
      cap(T('Keep following up in the\nweeks after.', 'Sigue acompañando en las\nsemanas siguientes.'), false, 260);
      const ms = T(['1 week', '1 month', '2 months'], ['1 semana', '1 mes', '2 meses'])[LANG];
      const txts = T(['"Thinking of you today."', '"How are you holding up?"', '"We remembered your dad today."'], ['"Pensamos en ti hoy."', '"¿Cómo lo estás llevando?"', '"Hoy recordamos a tu papá."'])[LANG];
      ms.forEach((m, k) => { pill(200, 560 + k * 200, m, C.blue, 0.5 + k * 0.7, C.white, 34); chatBub(670, 510 + k * 200, 560, txts[k], true, 0.7 + k * 0.7, { size: 36, h: 100, fill: '#7FA6D6' }); });
      [[340, CARLOS, 1.0], [180, W1, 0.85], [520, MARIA, 0.85], [700, W2, 0.85], [870, W4, 0.85]].forEach(([x, l, s], k) => { const p = person(x, 1460, s, l); fadeIn(p, 2.6 + k * 0.15, 0.6); });
      say(T('That\'s when grief often feels heaviest.', 'Ahí es cuando el duelo suele pesar más.'), 1640, 3.4, C.navy, 46);
  } },
  { dur: 6.4, bg: DUSK, build() {
      named(MARIA, 540, 1250, 1.4, 'Maria', 0.3, C.mustard);
      say(T('"We don\'t only pray for the answer.\nWe pray for the person."', '"No solo oramos por la respuesta.\nOramos por la persona."'), 450, 0.8, C.white, 60);
      say(T('A culture of prayer loves people\nthrough every answer.', 'Una cultura de oración ama a las personas\nen cada respuesta.'), 1520, 2.4, C.mustard, 46);
  } },
  TAG_SCENE,
];
const V = build(SCENES);
function buildScene(i, l) { return V.buildScene(i, l); }
function sceneCount() { return V.sceneCount(); }
