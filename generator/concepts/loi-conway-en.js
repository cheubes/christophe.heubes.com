module.exports = {
  id:          'loi-conway-en',
  title:       "Conway's Law",
  category:    'Engineering & Technology',
  tagline:     "Systems mirror the communication structure of the organizations that build them.",
  description: "Stated by Melvin Conway in 1968: an organization that designs a system produces a design that copies its own communication structure.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const label = (x, y, text, color, size, weight) =>
      `<text x="${x}" y="${y}" text-anchor="start" font-family="${font}" font-weight="${weight}" font-size="${size}" letter-spacing="2" fill="${color}">${text}</text>`;

    const mirror = 610;

    // The same tree drawn on both sides of the mirror line: people above, components below
    const tree = (side, color, node) => {
      const rootY = mirror + side * 300;
      const leafY = mirror + side * 150;
      const branchY = (rootY + leafY) / 2;
      const leaves = [300, 600, 900];
      let out = `
    <line x1="600" y1="${rootY}" x2="600" y2="${branchY}" stroke="${color}" stroke-width="3"/>
    <line x1="300" y1="${branchY}" x2="900" y2="${branchY}" stroke="${color}" stroke-width="3"/>`;
      for (const x of leaves) out += `<line x1="${x}" y1="${branchY}" x2="${x}" y2="${leafY}" stroke="${color}" stroke-width="3"/>`;
      out += node(600, rootY, color);
      for (const x of leaves) out += node(x, leafY, color);
      return out;
    };
    const person = (x, y, color) => `<circle cx="${x}" cy="${y}" r="30" fill="${color}"/>`;
    const component = (x, y, color) => `<rect x="${x - 60}" y="${y - 26}" width="120" height="52" rx="6" fill="${color}"/>`;

    return `
    ${tree(-1, p.muted, person)}
    <line x1="160" y1="${mirror}" x2="1040" y2="${mirror}" stroke="${p.text}" stroke-width="1.5" stroke-dasharray="6 8" opacity="0.6"/>
    ${tree(1, p.gold, component)}
    ${label(160, mirror - 24, 'THE ORGANIZATION', p.muted, 22, 500)}
    ${label(160, mirror + 40, 'THE SYSTEM', p.gold, 22, 500)}`;
  },
};
