module.exports = {
  id:          'loi-hofstadter',
  title:       "Loi de Hofstadter",
  category:    'Management & Organisations',
  tagline:     "Tout prend plus longtemps que prévu, même en tenant compte de cette loi.",
  description: "Loi formulée par Douglas Hofstadter en 1979 : les durées sont sous-estimées, même quand on corrige l'estimation pour en tenir compte.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const label = (x, y, text, color, size, weight) =>
      `<text x="${x}" y="${y}" text-anchor="start" font-family="${font}" font-weight="${weight}" font-size="${size}" letter-spacing="2" fill="${color}">${text}</text>`;

    // The estimate, corrected twice, the second time by the law itself; reality still runs past
    const x0 = 180;
    const unit = 110;
    const height = 56;
    const rows = [
      ['ESTIMATION', 3, p.muted, 0.5],
      ['+ MARGE', 4.5, p.muted, 0.7],
      ['+ LOI DE HOFSTADTER', 6, p.muted, 0.9],
      ['RÉALITÉ', 7.6, p.gold, 1],
    ];
    let out = '';
    rows.forEach(([name, length, color, opacity], i) => {
      const y = 330 + i * 140;
      out += `<rect x="${x0}" y="${y}" width="${length * unit}" height="${height}" rx="4" fill="${color}" opacity="${opacity}"/>`;
      out += label(x0, y - 16, name, color === p.gold ? p.gold : p.text, 15, 500);
    });
    const lastCorrection = x0 + 6 * unit;
    out += `<line x1="${lastCorrection}" y1="300" x2="${lastCorrection}" y2="${330 + 3 * 140 + height + 20}" stroke="${p.text}" stroke-width="1.5" stroke-dasharray="5 7"/>`;

    return out;
  },
};
