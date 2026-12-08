// Landscape overrides for Episode 1: the series preview becomes three parts, revealed one at a time.
SCENES[7] = { dur: 6.4, bg: C.navy, build() {
  cap(T('In this series, step by step:', 'En esta serie, paso a paso:'), true, 250);
  [[T('Part 1', 'Parte 1'), T('Lay the foundation', 'Pon el fundamento'), '01–05', C.coral],
   [T('Part 2', 'Parte 2'), T('Put it into practice', 'Llévalo a la práctica'), '06–09', C.blue],
   [T('Part 3', 'Parte 3'), T('Grow and sustain', 'Crece y sostén'), '10–14', C.mint]].forEach(([p, t, r, col], k) => {
    const y = 470 + k * 300, g = node(null, 540, y + 120);
    rect(110, y, 860, 240, 40, col, g);
    text(tx(p).toUpperCase(), 170, y + 62, { size: 30, weight: 700, color: C.white, anchor: 'start' }, g);
    text(tx(t), 170, y + 140, { size: 62, color: C.white, anchor: 'start', maxW: 760 }, g);
    text(T('Episodes ', 'Episodios ')[LANG] + r, 170, y + 200, { size: 32, weight: 600, color: C.white, anchor: 'start' }, g);
    slide(g, [1.2, 3.4, 5.6][k], 80, 0, 0.6);
  });
} };
