module.exports = {
  id:          'loi-tesler',
  title:       "Loi de Tesler",
  category:    'Ingénierie & Technologie',
  tagline:     "La complexité est incompressible : elle se déplace, elle ne disparaît pas.",
  description: "Idée défendue par Larry Tesler (Xerox PARC, Apple) : toute application a une part de complexité irréductible, que l'on peut seulement déplacer entre l'utilisateur et le système.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const label = (x, y, text, color, size, weight, anchor = 'middle') =>
      `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-weight="${weight}" font-size="${size}" letter-spacing="2" fill="${color}">${text}</text>`;

    const gear = (cx, cy, radius) => {
      let teeth = '';
      for (let i = 0; i < 8; i++) {
        teeth += `<rect x="${cx - 5}" y="${cy - radius - 8}" width="10" height="12" fill="${p.gold}" transform="rotate(${i * 45} ${cx} ${cy})"/>`;
      }
      return `${teeth}<circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="${p.gold}" stroke-width="4"/><circle cx="${cx}" cy="${cy}" r="${(radius * 0.3).toFixed(1)}" fill="${p.gold}"/>`;
    };

    // The same device cut in two: the controls the user sees above, the machinery below
    const device = (x, buttons, gears) => {
      const width = 320;
      const top = 320;
      const split = 470;
      const bottom = 820;
      let out = `
    <rect x="${x}" y="${top}" width="${width}" height="${bottom - top}" rx="16" fill="none" stroke="${p.muted}" stroke-width="3"/>
    <line x1="${x}" y1="${split}" x2="${x + width}" y2="${split}" stroke="${p.muted}" stroke-width="2" stroke-dasharray="6 6"/>`;
      const columns = buttons > 4 ? 8 : buttons;
      const step = width / (columns + 1);
      for (let i = 0; i < buttons; i++) {
        const column = i % columns;
        const row = Math.floor(i / columns);
        out += `<circle cx="${(x + step * (column + 1)).toFixed(1)}" cy="${top + 45 + row * 34}" r="${buttons > 4 ? 10 : 18}" fill="${p.text}"/>`;
      }
      const slots = [[80, 560], [200, 560], [140, 660], [260, 660], [80, 750], [200, 750]];
      for (let i = 0; i < gears; i++) out += gear(x + slots[i][0], slots[i][1], 32);
      return out;
    };

    return `
    ${device(180, 24, 1)}
    ${device(700, 1, 6)}
    ${label(160, 400, 'CE QUE VOIT', p.text, 14, 500, 'end')}
    ${label(160, 422, 'L\'UTILISATEUR', p.text, 14, 500, 'end')}
    ${label(160, 650, 'CE QUE FAIT', p.gold, 14, 500, 'end')}
    ${label(160, 672, 'LE SYSTÈME', p.gold, 14, 500, 'end')}
    ${label(340, 870, 'INTERFACE COMPLIQUÉE', p.muted, 15, 500)}
    ${label(860, 870, 'INTERFACE SIMPLE', p.muted, 15, 500)}`;
  },
};
