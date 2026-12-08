// Promo teaser for praycrew.com/culture-of-prayer (vertical 1080x1920, ~24s)
const EPS = T([
  'Why culture beats technology', 'The pastor\'s role', 'The key to a culture of intentional prayer', 'Equipping your prayer warriors', 'Protecting trust',
  'Inviting people to share', 'Walking with someone until the end', 'When the answer isn\'t what we hoped', 'Share what God is doing', 'A crew for every ministry',
  'Praying beyond your walls', 'Caring for the people who pray', 'Your prayer culture health check', 'Your first 30 days'],
 ['Por qué la cultura le gana a la tecnología', 'El papel del pastor', 'La clave de una cultura de oración intencional', 'Equipa a tus guerreros de oración', 'Proteger la confianza',
  'Invita a la gente a compartir', 'Caminar con alguien hasta el final', 'Cuando la respuesta no es la esperada', 'Comparte lo que Dios está haciendo', 'Un equipo para cada ministerio',
  'Orar más allá de tus paredes', 'Cuida a quienes oran', 'Revisa la salud de tu cultura de oración', 'Tus primeros 30 días']);
const URL_TXT = 'praycrew.com/culture-of-prayer';
const SCENES = [
  { dur: 4.2, bg: C.navy, build() {
      say(T('Receiving a prayer request\nis just the beginning.', 'Recibir una petición de oración\nes solo el comienzo.'), 760, 0.2, C.white, 76, 800);
      reqCard(160, 1050, 760, T('"Please pray for my mom."', '"Oren por mi mamá."'), 1.2, { h: 180, size: 44 });
      hearts([[260, 1400], [820, 1380]], 2.2);
  } },
  { dur: 5.6, bg: C.cream, build() {
      cap(T('A free video series', 'Una serie de videos gratuita'), false, 230, 72);
      EPS[LANG].forEach((e, k) => { const y = 400 + k * 92, g = node(null, 540, y);
        rect(90, y - 38, 900, 76, 22, C.white, g); circ(140, y, 26, (k < 5 ? C.coral : k < 9 ? C.blue : C.mint), g);
        text(String(k + 1).padStart(2, '0'), 140, y + 1, { size: 24, color: C.white, middle: true }, g);
        text(e, 190, y + 12, { size: 32, weight: 700, color: C.navy, anchor: 'start', maxW: 770 }, g); slide(g, 0.4 + k * 0.17, 80, 0, 0.35); });
      say(T('14 short episodes', '14 episodios cortos'), 1760, 3.0, C.coral, 60, 800);
  } },
  { dur: 4.6, bg: C.sky, build() {
      cap(T('Three parts', 'Tres partes'), false, 300, 72);
      [[T('Lay the foundation', 'Pon el fundamento'), '01–05', C.coral], [T('Put it into practice', 'Llévalo a la práctica'), '06–09', C.blue], [T('Grow and sustain', 'Crece y sostén'), '10–14', C.mint]].forEach(([l, r, col], k) => {
        const y = 640 + k * 300, g = node(null, 540, y); rect(120, y - 110, 840, 220, 40, col, g);
        text(tx(l), 540, y - 10, { size: 54, color: C.white, maxW: 780 }, g); text(T('Episodes ', 'Episodios ')[LANG] + r, 540, y + 60, { size: 34, weight: 600, color: C.white }, g); slide(g, 0.4 + k * 0.45, 0, 80); });
  } },
  { dur: 4.8, bg: C.cream, build() {
      cap(T('Every episode includes', 'Cada episodio incluye'), false, 300, 66);
      [['cam', T('A short video', 'Un video corto'), C.coral], ['doc', T('An article', 'Un artículo'), C.blue], ['chk', T('A free checklist', 'Una lista gratuita'), C.mint]].forEach(([k2, l, col], k) => {
        const y = 640 + k * 300, g = node(null, 540, y); rect(150, y - 110, 220, 220, 44, col, g);
        if (k2 === 'cam') { rect(200, y - 45, 100, 90, 16, C.white, g); path(`M305 ${y} L340 ${y - 32} L340 ${y + 32} Z`, C.white, g); }
        if (k2 === 'doc') { rect(205, y - 70, 110, 140, 12, C.white, g); [0, 1, 2, 3].forEach(i => rect(225, y - 45 + i * 28, 70, 10, 5, C.blue, g)); }
        if (k2 === 'chk') { rect(205, y - 70, 110, 140, 12, C.white, g); [0, 1, 2].forEach(i => { path(`M220 ${y - 38 + i * 38} l10 10 l18 -20`, 'none', g, { stroke: C.mint, 'stroke-width': 7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }); rect(256, y - 38 + i * 38, 44, 8, 4, C.mint, g); }); }
        text(tx(l), 420, y + 18, { size: 54, color: C.navy, anchor: 'start', maxW: 560 }, g); slide(g, 0.4 + k * 0.45, -80, 0); });
  } },
  { dur: 4.0, bg: C.navy, build() {
      [T('Free.', 'Gratis.'), T('No registration.', 'Sin registro.'), T('English & Español.', 'Español e inglés.')].forEach((s, k) => say(s, 700 + k * 170, 0.3 + k * 0.6, k === 2 ? C.mustard : C.white, 84, 800));
  } },
  { dur: 5.6, bg: C.coral, build() {
      logoBlock(560, 0.2, 0.9);
      say(T('Start with Episode 1', 'Empieza con el Episodio 1'), 1060, 0.9, C.white, 66, 800);
      const u = node(null, 540, 1250); rect(80, 1190, 920, 120, 60, C.white, u); text(URL_TXT, 540, 1250, { size: 50, color: C.navy, middle: true, maxW: 860 }, u); pop(u, 1.4);
      say(T('Link in bio', 'Enlace en la bio'), 1420, 2.0, C.navy, 44, 700);
  } },
];
const V = build(SCENES);
function buildScene(i, l) { return V.buildScene(i, l); }
function sceneCount() { return V.sceneCount(); }
