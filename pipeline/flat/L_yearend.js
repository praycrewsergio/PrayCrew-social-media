// 16:9 overrides for the year-end video: the list in two columns, Psalm 23:4 without the hills.
SCENES[3].build = function () {
  const L = T(['The doctor brought bad news.', 'Still fighting cancer.', 'Still waiting for the miracle.', 'Still looking for a job.', 'My son hasn\'t come back to God.',
    'The anger I can\'t shake.', 'The anxiety that won\'t leave.', 'The business that failed.', 'The marriage that ended.'],
    ['El doctor trajo malas noticias.', 'Sigo luchando contra el cáncer.', 'Sigo esperando el milagro.', 'Sigo buscando trabajo.', 'Mi hijo no ha vuelto a Dios.',
    'El enojo que no puedo soltar.', 'La ansiedad que no se va.', 'El negocio que fracasó.', 'El matrimonio que terminó.'])[LANG];
  const ts = [0.7, 2.3, 3.9, 5.6, 6.8, 8.0, 9.2, 10.4, 11.6];
  L.forEach((s, k) => { const c = k < 5 ? 0 : 1, r = k < 5 ? k : k - 5, x = 40 + c * 560, y = 300 + r * 150 + (c ? 75 : 0), g = node(null, x + 250, y + 55);
    rect(x, y, 520, 110, 28, '#22364f', g); text(s, x + 36, y + 68, { size: 36, weight: 600, color: C.white, anchor: 'start', maxW: 460 }, g); slide(g, ts[k], 0, 40, 0.7); });
};
SCENES[9].build = function () {
  const v = verse(T('Even though I walk\nthrough the darkest valley,\nI will fear no evil,\nfor you are with me;\nyour rod and your staff,\nthey comfort me.\u201D',
    'Aunque ande en valle\nde sombra de muerte,\nno temeré mal alguno;\nporque tú estarás conmigo:\ntu vara y tu cayado\nme infundirán aliento.\u201D'), T('Psalm 23:4 (NIV)', 'Salmo 23:4 (RVR1909)'), C.navy, C.coral, 720, 64);
  placeRef(v, 1330);
};
