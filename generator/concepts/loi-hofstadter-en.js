module.exports = {
  id:          'loi-hofstadter-en',
  title:       "Hofstadter's Law",
  category:    'Management & Organizations',
  tagline:     "It always takes longer than you expect, even when you account for this law.",
  description: "Law stated by Douglas Hofstadter in 1979: durations are underestimated, even when the estimate is corrected to account for it.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const label = (x, y, text, color, size, weight) =>
      `<text x="${x}" y="${y}" text-anchor="start" font-family="${font}" font-weight="${weight}" font-size="${size}" letter-spacing="2" fill="${color}">${text}</text>`;

    // The estimate, corrected twice, the second time by the law itself; reality still runs past
    const x0 = 180;
    const unit = 110;
    const height = 56;
    const rows = [
      ['ESTIMATE', 3, p.muted, 0.5],
      ['+ BUFFER', 4.5, p.muted, 0.7],
      ['+ HOFSTADTER\'S LAW', 6, p.muted, 0.9],
      ['REALITY', 7.6, p.gold, 1],
    ];
    let out = '';
    rows.forEach(([name, length, color, opacity], i) => {
      const y = 330 + i * 140;
      out += `<rect x="${x0}" y="${y}" width="${length * unit}" height="${height}" rx="4" fill="${color}" opacity="${opacity}"/>`;
      out += label(x0, y - 16, name, color === p.gold ? p.gold : p.text, 20, 500);
    });
    const lastCorrection = x0 + 6 * unit;
    out += `<line x1="${lastCorrection}" y1="300" x2="${lastCorrection}" y2="${330 + 3 * 140 + height + 20}" stroke="${p.text}" stroke-width="1.5" stroke-dasharray="5 7"/>`;

    return out;
  },
};
