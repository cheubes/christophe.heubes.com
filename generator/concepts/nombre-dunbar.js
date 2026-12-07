module.exports = {
  id:          'nombre-dunbar',
  title:       "Nombre de Dunbar",
  category:    'Management & Organisations',
  tagline:     "On n'entretient qu'environ 150 relations stables.",
  description: "Robin Dunbar a proposé une limite cognitive au nombre de relations sociales stables qu'un individu peut entretenir, organisées en couches de 5, 15, 50 et 150 personnes.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const label = (x, y, t, color, size, weight) =>
      `<text x="${x}" y="${y}" text-anchor="middle" font-family="${font}" font-weight="${weight}" font-size="${size}" letter-spacing="1.5" fill="${color}">${t}</text>`;

    // Each layer is drawn as a grid holding one dot per person
    const layers = [
      { n: 5,   cols: 5,  rows: 1,  color: p.gold,      name: 'INTIMES' },
      { n: 15,  cols: 5,  rows: 3,  color: p.goldLight, name: 'AMIS PROCHES' },
      { n: 50,  cols: 10, rows: 5,  color: p.text,      name: 'AMIS' },
      { n: 150, cols: 15, rows: 10, color: p.muted,     name: 'RELATIONS STABLES' },
    ];

    const STEP = 19;
    const GAP = 130;
    const BASE = 720;
    const widths = layers.map(l => (l.cols - 1) * STEP);
    const totalW = widths.reduce((a, b) => a + b, 0) + GAP * (layers.length - 1);

    let x = 600 - totalW / 2;
    let svg = '';
    layers.forEach((l, k) => {
      for (let r = 0; r < l.rows; r++) {
        for (let c = 0; c < l.cols; c++) {
          svg += `<circle cx="${x + c * STEP}" cy="${BASE - r * STEP}" r="6.5" fill="${l.color}"/>`;
        }
      }
      const mid = x + widths[k] / 2;
      svg += label(mid, BASE + 70, String(l.n), l.color, 40, 700);
      svg += label(mid, BASE + 102, l.name, l.color, 22, 600);
      if (k < layers.length - 1) svg += label(x + widths[k] + GAP / 2, BASE - 12, '×3', p.muted, 22, 500);
      x += widths[k] + GAP;
    });

    return `
      ${label(600, 430, 'CHAQUE COUCHE EST ENVIRON TROIS FOIS PLUS GRANDE QUE LA PRÉCÉDENTE', p.muted, 22, 500)}
      <line x1="${600 - totalW / 2 - 20}" y1="${BASE + 24}" x2="${600 + totalW / 2 + 20}" y2="${BASE + 24}"
            stroke="${p.muted}" stroke-width="1" opacity="0.4"/>
      ${svg}`;
  },
};
