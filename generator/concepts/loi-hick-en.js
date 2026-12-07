module.exports = {
  id:          'loi-hick-en',
  title:       "Hick's Law",
  category:    'Psychology & Behavior',
  tagline:     "The more choices, the longer the decision takes.",
  description: "Law stated by psychologist William Edmund Hick in 1952: the time it takes to choose between several options grows with the logarithm of their number.",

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
      out += label(cx, 760, `${count} LAMPS`, p.muted, 20, 500);
    });

    return `
    ${out}
    ${label(150, 645, 'reaction time', p.muted, 20, 400, 'start')}
    ${label(600, 880, 'each doubling adds the same time', p.text, 20, 400)}`;
  },
};
