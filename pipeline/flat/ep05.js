// Episode 5 – Walking with someone until the end
const SCENES = [
  { dur: 6.0, bg: C.cream, build() {
      seriesTag();
      cap(T('When a new request comes in,\neveryone responds.', 'Cuando llega una petición nueva,\ntodos responden.'), false, 300);
      reqCard(110, 520, 860, T('"Please pray for my back pain." — Elena', '"Oren por mi dolor de espalda." — Elena'), 0.4, { h: 200 });
      const msgs = T(['Praying for you!', 'Lord, bring healing', 'We\'re with you, Elena', 'Praying today'], ['¡Orando por ti!', 'Señor, trae sanidad', 'Estamos contigo, Elena', 'Orando hoy'])[LANG];
      msgs.forEach((m, k) => chatBub(k % 2 ? 740 : 340, 800 + k * 150, 460, m, k % 2 === 1, 1.0 + k * 0.35, { size: 38, h: 100 }));
      const wk = node(null, 540, 1500); rect(370, 1450, 340, 90, 45, C.navy, wk); text(T('Week 1', 'Semana 1')[LANG], 540, 1495, { size: 42, color: C.white, middle: true }, wk); pop(wk, 2.6);
  } },
  { dur: 6.8, bg: C.slate, build() {
      cap(T('But some requests\ndon\'t end in a week.', 'Pero algunas peticiones\nno terminan en una semana.'), false, 260);
      const wks = T(['Week 3', 'Week 6', 'Week 10'], ['Semana 3', 'Semana 6', 'Semana 10'])[LANG];
      wks.forEach((w, k) => { const g = node(null, 540, 700); rect(340, 560, 400, 280, 30, C.white, g); rect(340, 560, 400, 70, 30, C.coral, g); rect(340, 600, 400, 30, 0, C.coral, g);
        text(w, 540, 750, { size: 64, color: C.navy }, g); text([3, 1, 0][k] + ' ' + T('replies', 'respuestas')[LANG], 540, 810, { size: 34, weight: 600, color: C.grey }, g);
        A(g, 0.5 + k * 0.9, 0.9, (s, q) => { s.o *= q > 0 && (k === 2 || q < 1) ? 1 : 0; s.tx += k < 2 ? -600 * Math.max(0, (q - 0.7) / 0.3) : 0; }); });
      const p = person(540, 1350, 1.2, ELENA); fadeIn(p, 3.2); A(p, 3.2, 1.0, (s, q) => { s.o *= 1 - 0.3 * q; });
      say(T('Sickness. A son far from God. A long job search.\nAnd slowly, the prayers fade.', 'Una enfermedad. Un hijo lejos de Dios. Meses sin trabajo.\nY poco a poco, las oraciones se apagan.'), 1560, 3.6, C.navy, 40);
  } },
  { dur: 6.0, bg: C.cream, build() {
      cap(T('Don\'t let anyone fall\nthrough the cracks.', 'Que nadie se quede\nen el olvido.'), false, 260);
      named(MARIA, 260, 1250, 1.1, 'Maria', 0.4, C.coral);
      const c = reqCard(440, 640, 560, T('Elena: back pain', 'Elena: dolor de espalda'), 0.8, { h: 200 });
      const pin = node(null, 940, 640); circ(940, 640, 30, C.coral, pin); rect(934, 650, 12, 50, 6, C.grey, pin); pop(pin, 1.6);
      const lt = node(null, 720, 920); rect(560, 880, 320, 80, 40, C.navy, lt); text(T('Long-term', 'Largo plazo')[LANG], 720, 920, { size: 40, color: C.mustard, middle: true }, lt); pop(lt, 2.0);
      say(T('Mark long-term requests so your team\nkeeps them in front of them.', 'Marca las peticiones de largo plazo\npara que tu equipo no las pierda de vista.'), 1530, 2.6, C.navy, 46);
  } },
  { dur: 7.4, bg: C.sky, build() {
      cap(T('Keep walking with them.', 'Sigue caminando con ellos.'), false, 250);
      const line = node(null, 540, 520); rect(100, 470, 880, 16, 8, C.navy, line); fadeIn(line, 0.3);
      const months = T(['Month 1', 'Month 2', 'Month 3', 'Month 4'], ['Mes 1', 'Mes 2', 'Mes 3', 'Mes 4'])[LANG];
      months.forEach((m, k) => { const x = 160 + k * 253; const d = node(null, x, 478); circ(x, 478, 24, C.mustard, d); pop(d, 0.5 + k * 0.2); const l = node(null, x, 420); text(m, x, 430, { size: 32, color: C.navy }, l); fadeIn(l, 0.6 + k * 0.2); });
      const msgs = T(['"How are you feeling this week?"', '"Isaiah 41:10 — Do not fear, for I am with you."', '(voice note) "Still praying for you!"', '"Any update from the doctor?"'],
                     ['"¿Cómo te sientes esta semana?"', '"Isaías 41:10 — No temas, que yo soy contigo."', '(nota de voz) "¡Seguimos orando por ti!"', '"¿Alguna noticia del doctor?"'])[LANG];
      msgs.forEach((m, k) => chatBub(k % 2 ? 620 : 460, 620 + k * 230, 840, m, k % 2 === 1, 1.2 + k * 0.8, { size: 38, h: 130 }));
      say(T('Each message says: "We haven\'t forgotten you."', 'Cada mensaje dice: "No te hemos olvidado."'), 1620, 4.6, C.coral, 46);
  } },
  { dur: 5.8, bg: C.cream, build() {
      const p = person(540, 1250, 1.8, ELENA); slide(p, 0.3, 0, 100);
      const ph = miniPhone(760, 1110, 1.0); pop(ph, 0.6);
      hearts([[260, 820], [820, 780], [300, 1000]], 1.2);
      say(T('Sometimes the most powerful thing\nisn\'t the answer itself…', 'A veces lo más poderoso\nno es la respuesta…'), 300, 1.0, C.navy, 64);
      say(T('…it\'s knowing someone is still\nwith you in month four.', '…es saber que alguien sigue\ncontigo en el mes cuatro.'), 1500, 2.4, C.coral, 56);
  } },
  { dur: 6.6, bg: C.navy, build() {
      cap(T('And when God answers,\nclose the loop.', 'Y cuando Dios responda,\ncierra el ciclo.'), true, 260);
      const c = node(null, 540, 800); rect(140, 600, 800, 400, 40, C.white, c);
      text('Elena', 540, 700, { size: 54, color: C.navy }, c); text(T('"I\'m pain free!"', '"¡Ya no tengo dolor!"')[LANG], 540, 800, { size: 64, color: C.mint }, c);
      slide(c, 0.4, 0, 100);
      A(c, 1.6, 0.6, (s, q) => { s.s *= 1 + 0.06 * Math.sin(q * Math.PI); });
      const bg = node(null, 540, 960); rect(330, 920, 420, 90, 45, C.mustard, bg); text(T('Answered', 'Contestada')[LANG], 540, 965, { size: 46, color: C.navy, middle: true }, bg); pop(bg, 1.8);
      for (let i = 0; i < 18; i++) { const x = 140 + (i * 47) % 800, cf = node(null, x, 560); rect(x, 560, 18, 30, 4, [C.coral, C.mustard, C.mint, C.lav, C.sky][i % 5], cf);
        A(cf, 2.0 + (i % 6) * 0.08, 2.5, (s, q) => { s.ty += 900 * q; s.r += 360 * q * (i % 2 ? 1 : -1); s.o *= q > 0 && q < 1 ? 1 : 0; }); }
      say(T('Mark it answered, thank God together,\nand celebrate with them.', 'Márcala como contestada, den gracias\na Dios juntos y celebren con ella.'), 1300, 2.6, C.white, 48);
  } },
  { dur: 4.4, bg: C.sky, app: { clip: 'remember', st: { en: 19.0, es: 19.5 } }, build() {
      appScene(T('With permission, it becomes\na testimony for your church.', 'Con su permiso, se convierte en\nun testimonio para tu iglesia.'));
  } },
  { dur: 5.8, bg: C.cream, build() {
      named(MARIA, 230, 1450, 1.2, 'Maria', 0.3, C.coral);
      const wb = node(null, 640, 900); rect(330, 560, 640, 700, 30, C.white, wb, { stroke: '#c9d4e0', 'stroke-width': 14 });
      const t = text(T('We pray until\nthe end of\nthe story.', 'Oramos hasta\nel final de\nla historia.')[LANG], 650, 800, { size: 76, color: C.blue }, wb);
      pop(wb, 0.6);
      const mk = node(null, 400, 1200); rect(380, 1180, 120, 24, 12, C.coral, mk); slide(mk, 1.2, -100, 0);
      say(T('Not just at the beginning.', 'No solo al principio.'), 1680, 2.4, C.navy, 54);
  } },
  TAG_SCENE,
];
const V = build(SCENES);
function buildScene(i, l) { return V.buildScene(i, l); }
function sceneCount() { return V.sceneCount(); }
