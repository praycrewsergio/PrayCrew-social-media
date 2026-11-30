// Episode 3 – Equipping your prayer warriors
function face(x, y, s, happy, p) {
  const g = node(p, x, y); circ(x, y, 70 * s, SKINS[2], g); circ(x - 24 * s, y - 10 * s, 7 * s, C.ink, g); circ(x + 24 * s, y - 10 * s, 7 * s, C.ink, g);
  path(happy ? `M${x - 26 * s} ${y + 22 * s} Q${x} ${y + 48 * s} ${x + 26 * s} ${y + 22 * s}` : `M${x - 22 * s} ${y + 30 * s} L${x + 22 * s} ${y + 30 * s}`, 'none', g, { stroke: C.ink, 'stroke-width': 6 * s, 'stroke-linecap': 'round' });
  return g;
}
function iconTile(x, y, kind, label, col, t0) {
  const g = node(null, x, y); rect(x - 140, y - 140, 280, 280, 48, col, g);
  if (kind === 'key') [0, 1, 2].forEach(r => [0, 1, 2, 3].forEach(c => rect(x - 75 + c * 40, y - 60 + r * 40, 30, 30, 6, C.white, g)));
  if (kind === 'mic') { rect(x - 30, y - 80, 60, 110, 30, C.white, g); path(`M${x - 55} ${y} Q${x - 55} ${y + 60} ${x} ${y + 60} Q${x + 55} ${y + 60} ${x + 55} ${y}`, 'none', g, { stroke: C.white, 'stroke-width': 10 }); rect(x - 5, y + 60, 10, 40, 5, C.white, g); }
  if (kind === 'cam') { rect(x - 80, y - 50, 120, 100, 18, C.white, g); path(`M${x + 50} ${y} L${x + 90} ${y - 35} L${x + 90} ${y + 35} Z`, C.white, g); }
  const t = node(g, x, y + 200); text(tx(label), x, y + 210, { size: 38, color: C.navy, maxW: 300 }, g);
  pop(g, t0); return g;
}
const SCENES = [
  { dur: 5.8, bg: C.cream, build() {
      seriesTag();
      cap(T('Your prayer team is ready.\nNow equip them.', 'Tu equipo de oración está listo.\nAhora equípalo.'), false, 300);
      named(MARIA, 540, 1250, 1.1, 'Maria', 0.5, C.coral);
      [[230, W1], [390, W2], [700, W3]].forEach(([x, l], k) => { const p = person(x === 700 ? 860 : x - 40, 1260, 0.8, l); slide(p, 1.0 + k * 0.2, 0, 100); });
      hearts([[230, 820], [860, 800]], 1.8);
      say(T('Help them respond in a way\npeople truly feel.', 'Ayúdalos a responder de una forma\nque la gente realmente sienta.'), 1560, 2.4, C.navy, 50);
  } },
  { dur: 6.4, bg: C.slate, build() {
      cap(T('Imagine sharing something heavy\nand getting back one word.', 'Imagina compartir algo difícil\ny recibir una sola palabra.'), false, 260);
      reqCard(110, 520, 860, T('"Please pray for my mom.\nShe has surgery Friday."', '"Oren por mi mamá.\nLa operan el viernes."'), 0.4, { h: 260 });
      chatBub(720, 880, 360, T('Praying.', 'Orando.'), true, 1.4, { size: 46 });
      const f = face(300, 1250, 1.4, false); pop(f, 2.2);
      say(T('It\'s kind… but it doesn\'t feel personal.', 'Es amable… pero no se siente personal.'), 1560, 3.0, C.navy, 50);
  } },
  { dur: 7.4, bg: C.cream, build() {
      cap(T('Now imagine a prayer\nwritten just for you.', 'Ahora imagina una oración\nescrita solo para ti.'), false, 250);
      const b = node(null, 540, 820); rect(90, 500, 900, 620, 40, C.blue, b);
      text(T('"Lord, we lift up Ana\'s mom\nas she goes into surgery\non Friday. Guide the doctors\'\nhands and fill this family\nwith Your peace."', '"Señor, levantamos a la mamá\nde Ana, que entra a cirugía\nel viernes. Guía las manos de\nlos médicos y llena a esta\nfamilia de Tu paz."')[LANG], 540, 610, { size: 50, color: C.white, maxW: 820 }, b);
      slide(b, 0.6, 120, 0, 0.6);
      const f = face(540, 1350, 1.5, true); pop(f, 2.6); pulse(f, 3.0, 0.06, 0.8);
      hearts([[330, 1300], [760, 1280]], 3.0);
      say(T('That\'s the difference.', 'Esa es la diferencia.'), 1620, 3.4, C.coral, 60);
  } },
  { dur: 6.6, bg: C.sky, build() {
      cap(T('Three ways to respond', 'Tres formas de responder'), false, 260);
      iconTile(220, 700, 'key', T('Type a prayer', 'Escribe una oración'), C.blue, 0.5);
      iconTile(540, 700, 'mic', T('Voice note', 'Nota de voz'), C.coral, 1.2);
      iconTile(860, 700, 'cam', T('Short video', 'Video corto'), C.mint, 1.9);
      say(T('A typed prayer they can\nread again and again.', 'Una oración escrita que\npueden leer una y otra vez.'), 1160, 2.6, C.navy, 46);
      say(T('A voice note: we love to hear\nsomeone pray for us.', 'Una nota de voz: nos gusta\nescuchar que oran por nosotros.'), 1360, 3.2, C.navy, 46);
      say(T('A short video makes it\neven more personal.', 'Un video corto lo hace\naún más personal.'), 1560, 3.8, C.navy, 46);
  } },
  { dur: 4.4, bg: C.sky, app: { clip: 'followup', st: { en: 35.2, es: 30.8 } }, build() {
      appScene(T('Make it personal.', 'Hazlo personal.'));
  } },
  { dur: 6.6, bg: C.cream, build() {
      cap(T('A good response…', 'Una buena respuesta…'), false, 260);
      [T('Uses their name', 'Usa su nombre'), T('Mentions their situation', 'Menciona su situación'), T('Can include a Bible verse', 'Puede incluir un versículo'), T('Ends with a follow-up question', 'Termina con una pregunta')]
        .forEach((s, k) => listRow(520 + k * 170, true, s, 0.5 + k * 0.5));
      chatBub(540, 1240, 900, T('"How is your mom doing\nafter the surgery?"', '"¿Cómo sigue tu mamá\ndespués de la cirugía?"'), true, 2.8, { size: 48, h: 190 });
  } },
  { dur: 6.8, bg: C.slate, build() {
      cap(T('And a few things to avoid', 'Y algunas cosas que evitar'), false, 260);
      [T('Advice they didn\'t ask for', 'Consejos que no pidieron'), T('Trying to fix the problem', 'Intentar arreglar el problema'), T('Promising outcomes', 'Prometer resultados')]
        .forEach((s, k) => listRow(540 + k * 190, false, s, 0.5 + k * 0.6, 120, 48));
      const g = node(null, 540, 1260); rect(110, 1150, 860, 220, 40, C.white, g);
      text(T('Point them to God\'s\nfaithfulness instead.', 'Mejor apúntalos a la\nfidelidad de Dios.')[LANG], 540, 1235, { size: 54, color: C.mint }, g); pop(g, 2.8);
  } },
  { dur: 6.6, bg: C.sky, build() {
      cap(T('Set a simple rhythm:\npray 3–4 times a week.', 'Un ritmo sencillo:\noren 3 a 4 veces por semana.'), false, 250);
      calWeek(520, [0, 2, 4, 5], 0.4);
      const c = node(null, 540, 1250); rect(170, 1120, 740, 260, 36, C.navy, c);
      text(T('Pray. Respond.\nFollow up.', 'Ora. Responde.\nDa seguimiento.')[LANG], 540, 1220, { size: 64, color: C.mustard }, c);
      A(c, 0, 1, s => { s.r += -3; }); pop(c, 2.4);
      say(T('Every time. So people know they\'re not alone.', 'Siempre. Para que sepan que no están solos.'), 1530, 3.2, C.navy, 44);
  } },
  TAG_SCENE,
];
const V = build(SCENES);
function buildScene(i, l) { return V.buildScene(i, l); }
function sceneCount() { return V.sceneCount(); }
