module.exports = {
  id:          'loi-hick',
  title:       "Loi de Hick",
  category:    'Psychologie & Comportement',
  tagline:     "Plus il y a de choix, plus la décision prend du temps.",
  description: "Loi formulée par le psychologue William Edmund Hick en 1952 : le temps pour choisir entre plusieurs options croît avec le logarithme de leur nombre.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const label = (x, y, text, color, size, weight, anchor = 'middle') =>
      `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-weight="${weight}" font-size="${size}" letter-spacing="2" fill="${color}">${text}</text>`;

    // Hick's setup: lamps in a ring, one of them lit; the reaction time grows by equal steps
    const panels = [[260, 2], [600, 4], [940, 8]];
    let out = '';
    panels.forEach(([cx, count], i) => {
      const cy = 480;
      const radius = 95;
      for (let k = 0; k < count; k++) {
        const angle = -Math.PI / 2 + k * 2 * Math.PI / count;
        const lit = k === 1;
        out += `<circle cx="${(cx + radius * Math.cos(angle)).toFixed(1)}" cy="${(cy + radius * Math.sin(angle)).toFixed(1)}" r="20" fill="${lit ? p.gold : 'none'}" stroke="${lit ? p.gold : p.muted}" stroke-width="3"/>`;
      }
      out += label(cx, cy + 8, `${count}`, p.text, 22, 700);
      out += `<rect x="${cx - 110}" y="660" width="${60 + i * 70}" height="34" rx="4" fill="${p.gold}" opacity="${0.6 + i * 0.2}"/>`;
      out += label(cx, 760, `${count} LAMPES`, p.muted, 20, 500);
    });

    return `
    ${out}
    ${label(150, 645, 'temps de réaction', p.muted, 20, 400, 'start')}
    ${label(600, 880, 'chaque doublement ajoute le même temps', p.text, 20, 400)}`;
  },
};
