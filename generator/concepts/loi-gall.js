'use strict';

module.exports = {
  id:          'loi-gall',
  title:       "Loi de Gall",
  category:    'Ingénierie & Technologie',
  tagline:     "Un système complexe qui fonctionne est né d'un système simple qui fonctionnait.",
  description: "Maxime de John Gall (Systemantics, 1975) : les systèmes complexes qui fonctionnent sont issus de systèmes simples qui fonctionnaient, et ceux conçus complexes d'emblée ne fonctionnent pas.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const label = (x, y, text, color, size, weight, anchor = 'middle') =>
      `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-weight="${weight}" font-size="${size}" letter-spacing="2" fill="${color}">${text}</text>`;
    const check = (x, y) =>
      `<path d="M${x - 10},${y} l7,8 l14,-16" fill="none" stroke="${p.gold}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
    const cross = (x, y) =>
      `<path d="M${x - 9},${y - 9} l18,18 M${x + 9},${y - 9} l-18,18" stroke="${p.muted}" stroke-width="3.5" stroke-linecap="round"/>`;

    const grownY = 470;
    const bigBangY = 760;

    // Grown: six versions, each one larger and each one working
    let grown = `<line x1="180" y1="${grownY}" x2="1020" y2="${grownY}" stroke="${p.gold}" stroke-width="3"/>`;
    const positions = [220, 380, 540, 700, 860, 1000];
    positions.forEach((x, i) => {
      const r = 12 + i * 5;
      grown += `<circle cx="${x}" cy="${grownY}" r="${r}" fill="${p.gold}"/>`;
      grown += check(x, grownY - r - 26);
      grown += label(x, grownY + r + 34, `v${i + 1}`, p.text, 15, 400);
    });

    // Big bang: nothing until a single full-size version that does not work
    const bigBang = `
    <line x1="180" y1="${bigBangY}" x2="963" y2="${bigBangY}" stroke="${p.muted}" stroke-width="3" stroke-dasharray="6 8"/>
    <circle cx="1000" cy="${bigBangY}" r="37" fill="none" stroke="${p.muted}" stroke-width="3"/>
    ${cross(1000, bigBangY - 70)}
    ${label(1000, bigBangY + 72, 'v1', p.text, 15, 400)}`;

    return `
    ${grown}
    ${bigBang}
    ${label(180, grownY - 110, 'CHAQUE VERSION MARCHE', p.gold, 16, 500, 'start')}
    ${label(180, bigBangY - 110, 'TOUT EN UNE VERSION', p.muted, 16, 500, 'start')}`;
  },
};
