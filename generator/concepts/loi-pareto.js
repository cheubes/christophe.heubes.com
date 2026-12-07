module.exports = {
  id:          'loi-pareto',
  title:       "Loi de Pareto",
  category:    'Économie & Incitations',
  tagline:     "20 % des causes produisent 80 % des effets.",
  description: "Principe nommé par Joseph Juran d'après l'économiste Vilfredo Pareto : une minorité de causes produit souvent la majorité des effets.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const label = (x, y, text, color, size, weight, anchor = 'start') =>
      `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-weight="${weight}" font-size="${size}" letter-spacing="2" fill="${color}">${text}</text>`;

    // Two strips of a hundred cells each, aligned on the same edge
    const x0 = 160;
    const width = 880;
    const columns = 25;
    const rows = 4;
    const gap = 6;
    const cell = (width - (columns - 1) * gap) / columns;
    const stripHeight = rows * cell + (rows - 1) * gap;
    const strip = (y, highlighted) => {
      let out = '';
      for (let i = 0; i < 100; i++) {
        const column = Math.floor(i / rows);
        const row = i % rows;
        const lit = i < highlighted;
        out += `<rect x="${(x0 + column * (cell + gap)).toFixed(1)}" y="${(y + row * (cell + gap)).toFixed(1)}" width="${cell.toFixed(1)}" height="${cell.toFixed(1)}" rx="3" fill="${lit ? p.gold : p.muted}" opacity="${lit ? 1 : 0.35}"/>`;
      }
      return out;
    };

    const causesY = 380;
    const effectsY = 680;
    const causesMiddle = x0 + (5 * (cell + gap) - gap) / 2;
    const effectsMiddle = x0 + (20 * (cell + gap) - gap) / 2;

    return `
    ${strip(causesY, 20)}
    ${strip(effectsY, 80)}
    <path d="M${causesMiddle.toFixed(1)},${(causesY + stripHeight + 55).toFixed(1)} C${causesMiddle.toFixed(1)},600 ${effectsMiddle.toFixed(1)},560 ${effectsMiddle.toFixed(1)},${effectsY - 14}" fill="none" stroke="${p.gold}" stroke-width="2" stroke-dasharray="5 6"/>
    ${label(x0, causesY - 30, 'CAUSES', p.muted, 22, 500)}
    ${label(x0, effectsY - 30, 'EFFETS', p.muted, 22, 500)}
    ${label(causesMiddle.toFixed(1), causesY + stripHeight + 40, '20 %', p.gold, 22, 700, 'middle')}
    ${label(effectsMiddle.toFixed(1), effectsY + stripHeight + 40, '80 %', p.gold, 22, 700, 'middle')}`;
  },
};
