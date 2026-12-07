module.exports = {
  id:          'paradoxe-jevons',
  title:       "Paradoxe de Jevons",
  category:    'Économie & Incitations',
  tagline:     "Plus une ressource est utilisée efficacement, plus on peut finir par en consommer.",
  description: "Observé par William Stanley Jevons en 1865 : un gain d'efficacité peut augmenter la consommation totale d'une ressource, parce qu'il en fait baisser le coût et en multiplie les usages.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const label = (x, y, t, color, size, weight) =>
      `<text x="${x}" y="${y}" text-anchor="middle" font-family="${font}" font-weight="${weight}" font-size="${size}" letter-spacing="1.5" fill="${color}">${t}</text>`;

    // Steam engine: boiler, chimney with smoke, flywheel
    const engine = (x, y, s) => {
      const spokes = [0, 45, 90, 135].map(a => {
        const dx = 26 * Math.cos(a * Math.PI / 180), dy = 26 * Math.sin(a * Math.PI / 180);
        return `<line x1="${48 - dx}" y1="${-2 - dy}" x2="${48 + dx}" y2="${-2 + dy}" stroke="${p.text}" stroke-width="2"/>`;
      }).join('');
      return `<g transform="translate(${x} ${y}) scale(${s})">
        <rect x="-60" y="-24" width="84" height="44" rx="22" fill="none" stroke="${p.text}" stroke-width="4"/>
        <path d="M-46,-24 L-42,-62 L-28,-62 L-24,-24" fill="none" stroke="${p.text}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="-35" cy="-78" r="6" fill="none" stroke="${p.text}" stroke-width="2.5" opacity="0.6"/>
        <circle cx="-26" cy="-94" r="8" fill="none" stroke="${p.text}" stroke-width="2.5" opacity="0.4"/>
        <circle cx="48" cy="-2" r="26" fill="none" stroke="${p.text}" stroke-width="4"/>
        ${spokes}
        <line x1="24" y1="-2" x2="48" y2="-2" stroke="${p.text}" stroke-width="4"/>
        <line x1="-70" y1="24" x2="80" y2="24" stroke="${p.text}" stroke-width="3"/>
      </g>`;
    };

    // Coal lump and a pile of n lumps, stacked in rows from the ground
    const lump = (x, y, col) =>
      `<polygon points="${[[-14, -6], [-6, -14], [8, -12], [15, -2], [10, 12], [-8, 13]].map(([a, b]) => `${x + a},${y + b}`).join(' ')}" fill="${col}"/>`;
    const pile = (cx, ground, n, col) => {
      let s = '', i = 0, row = 0;
      while (i < n) {
        const inRow = Math.max(1, 6 - row);
        for (let k = 0; k < inRow && i < n; k++, i++) {
          s += lump(cx + (k - (inRow - 1) / 2) * 32 + (row % 2) * 6, ground - 14 - row * 26, col);
        }
        row++;
      }
      return s;
    };

    const GROUND = 690;
    const BEFORE_X = 250;
    const AFTER_XS = [650, 820, 990];

    // Before: one engine burning 10 units
    const before = `
      ${engine(BEFORE_X, GROUND - 150, 1)}
      ${pile(BEFORE_X, GROUND, 10, p.muted)}
      ${label(BEFORE_X, GROUND + 50, '10', p.muted, 36, 700)}
      ${label(BEFORE_X, GROUND + 130, 'UNE MACHINE', p.muted, 22, 600)}`;

    // After: three engines twice as frugal, 5 units each
    const after = AFTER_XS.map(x => `
      ${engine(x, GROUND - 150, 0.8)}
      ${pile(x, GROUND, 5, p.gold)}
      ${label(x, GROUND + 50, '5', p.gold, 28, 700)}`).join('')
      + label(735, GROUND + 50, '+', p.muted, 26, 400)
      + label(905, GROUND + 50, '+', p.muted, 26, 400)
      + label(820, GROUND + 130, 'TROIS MACHINES DEUX FOIS PLUS SOBRES', p.gold, 22, 600)
      + label(820, GROUND + 165, '= 15 UNITÉS DE CHARBON', p.gold, 20, 700);

    return `
      ${label(470, GROUND - 60, 'devient', p.muted, 20, 400)}
      <line x1="140" y1="${GROUND}" x2="1080" y2="${GROUND}" stroke="${p.muted}" stroke-width="2"/>
      ${before}
      ${after}`;
  },
};
