module.exports = {
  id:          'effet-projecteur',
  title:       'Effet de projecteur',
  category:    'Psychologie & Comportement',
  tagline:     "Nous surévaluons l'attention que les autres nous portent.",
  description: "Biais égocentrique : nous surestimons à quel point les autres remarquent notre apparence, nos erreurs et nos comportements.",

  render(ctx) {
    const { palette: p, font } = ctx;

    // Top view: a head with a nose pointing where it looks
    const head = (x, y, angle, color, gazeLength) => {
      const dx = Math.cos(angle), dy = Math.sin(angle);
      const px = -dy * 9, py = dx * 9;
      const gaze = gazeLength
        ? `<line x1="${(x + dx * 30).toFixed(1)}" y1="${(y + dy * 30).toFixed(1)}" x2="${(x + dx * gazeLength).toFixed(1)}" y2="${(y + dy * gazeLength).toFixed(1)}" stroke="${p.gold}" stroke-width="2.5" stroke-dasharray="5 6"/>`
        : '';
      return `${gaze}
    <polygon points="${(x + px + dx * 14).toFixed(1)},${(y + py + dy * 14).toFixed(1)} ${(x + dx * 26).toFixed(1)},${(y + dy * 26).toFixed(1)} ${(x - px + dx * 14).toFixed(1)},${(y - py + dy * 14).toFixed(1)}" fill="${color}"/>
    <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="18" fill="${color}"/>`;
    };

    // In reality, only the heads with a zero offset look at the center
    const offsets = [2.4, -1.9, 0, 2.8, -2.2, 1.6, -2.6, 0, 2.0, -1.4];
    const ring = (cx, cy, actual) => {
      const radius = 165;
      let s = `
    <circle cx="${cx}" cy="${cy}" r="26" fill="${p.gold}"/>`;
      offsets.forEach((offset, i) => {
        const angle = (i / offsets.length) * 2 * Math.PI - Math.PI / 2;
        const x = cx + Math.cos(angle) * radius, y = cy + Math.sin(angle) * radius;
        const looks = !actual || offset === 0;
        s += head(x, y, angle + Math.PI + (looks ? 0 : offset), looks ? p.text : p.muted, looks ? radius - 36 : 0);
      });
      return s;
    };

    const label = (x, y, text, color, size, weight) =>
      `<text x="${x}" y="${y}" text-anchor="middle" font-family="${font}" font-weight="${weight}" font-size="${size}" letter-spacing="2" fill="${color}">${text}</text>`;

    return `${ring(370, 610, false)}
    ${ring(830, 610, true)}
    ${label(370, 330, 'CE QUE TU IMAGINES', p.muted, 22, 500)}
    ${label(830, 330, 'CE QUI SE PASSE', p.muted, 22, 500)}
    ${label(370, 880, 'tous les regards sur toi', p.text, 20, 400)}
    ${label(830, 880, 'la plupart regardent ailleurs', p.text, 20, 400)}`;
  },
};
