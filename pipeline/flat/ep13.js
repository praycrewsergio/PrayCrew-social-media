// Episode 13 – Your first 30 days
function month(y, t0, upto, flagDay) {
  const g = node(null, 540, y + 330); rect(90, y, 900, 660, 40, C.white, g); rect(90, y, 900, 80, 40, C.navy, g); rect(90, y + 40, 900, 40, 0, C.navy, g);
  text(T('30 days', '30 días')[LANG], 540, y + 55, { size: 40, color: C.white }, g);
  for (let d = 0; d < 30; d++) { const x = 160 + (d % 7) * 127, yy = y + 140 + Math.floor(d / 7) * 110, c = node(g, x, yy);
    rect(x - 50, yy - 40, 100, 90, 16, C.slate, c); text(String(d + 1), x, yy + 5, { size: 32, color: C.grey, middle: true }, c);
    if (d < upto) { const k = node(null, x, yy); rect(x - 50, yy - 40, 100, 90, 16, C.mint, k); text(String(d + 1), x, yy + 5, { size: 32, color: C.white, middle: true }, k); pop(k, t0 + 0.4 + d * 0.05, 0.3); } }
  slide(g, t0, 0, 80);
  if (flagDay != null) { const x = 160 + (flagDay % 7) * 127, yy = y + 140 + Math.floor(flagDay / 7) * 110, f = node(null, x, yy);
    rect(x - 4, yy - 90, 8, 100, 4, C.navy, f); path(`M${x + 4} ${yy - 90} L${x + 70} ${yy - 68} L${x + 4} ${yy - 46} Z`, C.coral, f); pop(f, t0 + 0.6); }
  return g;
}
function weekBanner(n, col, t0) { return pill(540, 470, tx(T('Week ' + n, 'Semana ' + n)), col, t0, C.white, 52); }
const SCENES = [
  { dur: 6.0, bg: C.sky, build() {
      seriesTag();
      say(T('You\'ve seen what a culture of\nintentional prayer looks like.', 'Ya viste cómo es una cultura\nde oración intencional.'), 330, 0.3, C.navy, 52);
      month(580, 0.6, 0, 0);
      say(T('Now let\'s start it,\nin just 30 days.', 'Ahora, empecémosla\nen solo 30 días.'), 1500, 2.0, C.coral, 60);
  } },
  { dur: 6.6, bg: C.cream, build() {
      weekBanner(1, C.coral, 0.2);
      cap(T('Choose your prayer champion.', 'Elige a tu líder de oración.'), false, 640, 60, 0.5);
      named(DANIEL, 360, 1180, 1.2, 'Pastor Daniel', 0.6); named(MARIA, 720, 1180, 1.2, 'Maria', 0.8, C.coral);
      hearts([[540, 900]], 1.4, 80);
      say(T('Pray about it, then select 4 to 8 people\nwith a heart for prayer.', 'Ora por ello y elige de 4 a 8 personas\ncon corazón de oración.'), 1520, 1.8, C.navy, 44);
  } },
  { dur: 7.0, bg: C.sky, build() {
      weekBanner(2, C.blue, 0.2);
      cap(T('Create your crew and\ntrain your team.', 'Crea tu equipo y\nentrena a tu gente.'), false, 640, 60, 0.5);
      [150, 345, 540, 735, 930].forEach((x, k) => { const p = person(x, 1130, 0.72, TEAM[k]); pop(p, 1.0 + k * 0.2); });
      const c = node(null, 540, 1430); rect(170, 1330, 740, 200, 36, C.navy, c); text(T('Pray. Respond.\nFollow up.', 'Ora. Responde.\nDa seguimiento.')[LANG], 540, 1410, { size: 56, color: C.mustard }, c);
      A(c, 0, 1, s => { s.r += -3; }); pop(c, 2.4);
      say(T('…and protect people\'s privacy.', '…y protege la privacidad de las personas.'), 1680, 3.2, C.navy, 42);
  } },
  { dur: 4.4, bg: C.sky, app: { clip: 'addmembers', st: { en: 5.2, es: 4.0 } }, build() {
      appScene(T('Add your prayer warriors.', 'Agrega a tus guerreros de oración.'));
  } },
  { dur: 6.8, bg: C.navy, build() {
      weekBanner(3, C.mint, 0.2);
      cap(T('Launch it.', 'Lánzalo.'), true, 620, 72, 0.5);
      const sc = bigScreen(220, 760, 640, 420, 0.7); qr(540, 970, 1.3, sc, 1.1);
      const tags = T(['Stage', 'Newsletter', 'Website', 'Social media'], ['Escenario', 'Boletín', 'Sitio web', 'Redes sociales'])[LANG];
      tags.forEach((t, k) => pill(k % 2 ? 790 : 290, 1350 + Math.floor(k / 2) * 130, t, [C.coral, C.blue, C.mint, C.lav][k], 1.6 + k * 0.3, C.white, 40));
      say(T('Announce it, show the QR code,\nand share the link everywhere.', 'Anúncialo, muestra el código QR\ny comparte el enlace en todas partes.'), 1700, 2.8, C.white, 42, 600);
  } },
  { dur: 7.0, bg: C.cream, build() {
      cap(T('Pray 3–4 times a week.\nFollow up with every person.', 'Oren 3 a 4 veces por semana.\nDen seguimiento a cada persona.'), false, 250, 62);
      reqCard(110, 440, 860, T('"Please pray for my mom\'s surgery." — Ana', '"Oren por la cirugía de mi mamá." — Ana'), 0.4, { h: 200, size: 38 });
      chatBub(600, 780, 760, T('"Lord, guide the doctors\' hands…"', '"Señor, guía las manos de los médicos…"'), true, 1.0, { size: 38, h: 110 });
      const vn = node(null, 600, 990); rect(300, 940, 600, 100, 50, C.coral, vn); circ(360, 990, 30, C.white, vn);
      for (let i = 0; i < 14; i++) rect(420 + i * 30, 990 - (10 + (i * 37) % 30), 14, 2 * (10 + (i * 37) % 30), 7, C.white, vn); slide(vn, 1.6, 120, 0);
      const ph = phoneMock(380, 1080, 320, 440, 2.2); const pv = person(540, 1440, 0.7, DANIEL, ph);
      const rec = node(ph, 540, 1130); circ(450, 1130, 12, C.coral, rec);
      say(T('Pastor, record a short video\nfor a few of them.', 'Pastor, graba un video corto\npara algunos.'), 1660, 2.8, C.navy, 46);
  } },
  { dur: 7.0, bg: C.navy, build() {
      weekBanner(4, C.mustard, 0.2);
      cap(T('Share what God is doing.', 'Comparte lo que Dios está haciendo.'), true, 620, 56, 0.4);
      const sc = bigScreen(140, 760, 800, 460, 0.6);
      text(T('This month we prayed', 'Este mes oramos')[LANG], 540, 850, { size: 40, color: C.grey }, sc);
      const n = text('0', 540, 970, { size: 110, color: C.coral }, sc); countUp(n, 1200, 1.0, 1.4, T(' times', ' veces')[LANG]);
      text(T('and received 25 requests', 'y recibimos 25 peticiones')[LANG], 540, 1080, { size: 44, color: C.navy }, sc);
      const c = node(null, 540, 1400); rect(190, 1310, 700, 180, 30, C.white, c); text(T('"God provided a job!"', '"¡Dios me dio trabajo!"')[LANG], 540, 1390, { size: 44, color: C.mint }, c);
      text(T('Testimony shared with permission', 'Testimonio compartido con permiso')[LANG], 540, 1450, { size: 28, color: C.grey, weight: 600 }, c); slide(c, 2.4, 0, 80);
      say(T('Tell your church: prayers, requests,\nand the first testimonies.', 'Cuéntale a tu iglesia: oraciones, peticiones\ny los primeros testimonios.'), 1680, 3.0, C.white, 42, 600);
  } },
  { dur: 7.0, bg: C.sky, build() {
      month(330, 0.2, 30, null);
      const tr = node(null, 540, 1500);
      rect(520, 1300, 40, 260, 12, '#8A6A4E', tr); [[540, 1230, 150], [440, 1300, 100], [640, 1300, 100]].forEach(([x, y, r]) => circ(x, y, r, C.mint, tr));
      A(tr, 2.2, 1.0, (s, q) => { s.s *= q > 0 ? ease.back(q) : 0; s.o *= q > 0 ? 1 : 0; });
      say(T('By day 30, you won\'t just have a new tool.\nYou\'ll have the beginning of a new culture.', 'En el día 30 no solo tendrás una herramienta nueva.\nTendrás el inicio de una nueva cultura.'), 1700, 3.0, C.navy, 40);
  } },
  { dur: 4.4, bg: C.sky, app: { clip: 'crews', st: { en: 3.6, es: 3.8 } }, build() {
      appScene(T('Ready to begin?\nCreate your crew.', '¿Listo para empezar?\nCrea tu equipo.'));
  } },
  { dur: 5.6, bg: C.coral, build() {
      logoBlock(700, 0.3, 1.1);
      say(T('Start your crew today.', 'Empieza tu equipo hoy.'), 1250, 1.2, C.white, 78);
      say(T('Where people feel seen, heard,\nand prayed for.', 'Donde la gente se siente vista,\nescuchada y acompañada en oración.'), 1500, 2.0, C.navy, 44);
  } },
  TAG_SCENE,
];
const V = build(SCENES);
function buildScene(i, l) { return V.buildScene(i, l); }
function sceneCount() { return V.sceneCount(); }
