module.exports = {
  id:          'effet-pygmalion',
  title:       'Effet Pygmalion',
  category:    'Psychologie & Comportement',
  tagline:     "Ce qu'on attend des autres influence ce qu'ils accomplissent.",
  description: "Les attentes que l'on porte sur quelqu'un modifient notre comportement envers lui, qui à son tour modifie sa performance : une prophétie autoréalisatrice.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const pot = (x) => `
    <path d="M${x - 70},780 L${x + 70},780 L${x + 52},880 L${x - 52},880 Z" fill="${p.muted}" opacity="0.6"/>
    <rect x="${x - 80}" y="766" width="160" height="22" rx="4" fill="${p.muted}" opacity="0.75"/>`;

    const leaf = (x, y, dir, size, color) => `
    <path d="M${x},${y} C${x + dir * size * 0.5},${y - size * 0.7} ${x + dir * size},${y - size * 0.4} ${x + dir * size * 1.1},${y - size * 0.1} C${x + dir * size * 0.7},${y + size * 0.2} ${x + dir * size * 0.3},${y + size * 0.1} ${x},${y} Z" fill="${color}"/>`;

    const plant = (x, height, color, leaves) => {
      let s = `
    <path d="M${x},766 C${x - 10},${766 - height * 0.4} ${x + 10},${766 - height * 0.7} ${x},${766 - height}" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round"/>`;
      for (let i = 0; i < leaves; i++) {
        const y = 766 - height * (0.3 + 0.65 * (i / Math.max(1, leaves - 1)));
        s += leaf(x, y, i % 2 ? 1 : -1, 55 - i * 4, color);
      }
      return s;
    };

    const drops = (x, count, color) => {
      let s = '';
      for (let i = 0; i < count; i++) {
        const dx = x - 30 + (i % 3) * 30, dy = 360 + Math.floor(i / 3) * 38 + (i % 2) * 14;
        s += `
    <path d="M${dx},${dy} q-7,12 0,16 q7,-4 0,-16 Z" fill="${color}"/>`;
      }
      return s;
    };

    const label = (x, y, text, color) =>
      `<text x="${x}" y="${y}" text-anchor="middle" font-family="${font}" font-weight="500" font-size="20" letter-spacing="2" fill="${color}">${text}</text>`;

    return `${drops(370, 9, p.gold)}
    ${drops(830, 2, p.muted)}
    ${plant(370, 330, p.gold, 6)}
    ${plant(830, 120, p.text, 2)}
    ${pot(370)}
    ${pot(830)}
    ${label(370, 320, '"IL IRA LOIN"', p.gold)}
    ${label(830, 320, '"IL N\'Y ARRIVERA PAS"', p.muted)}
    ${label(600, 935, 'LA MÊME GRAINE', p.muted)}`;
  },
};
