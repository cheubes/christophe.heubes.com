'use strict';

module.exports = {
  id:          'principe-peter',
  title:       "Principe de Peter",
  category:    'Management & Organisations',
  tagline:     "Dans une hiérarchie, chacun tend à s'élever jusqu'à son niveau d'incompétence.",
  description: "Principe formulé par Laurence J. Peter et Raymond Hull (1969) : on promeut ceux qui réussissent à leur poste, jusqu'à un poste où ils ne réussissent plus, et ils y restent.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const label = (x, y, t, color, size, weight) =>
      `<text x="${x}" y="${y}" text-anchor="middle" font-family="${font}" font-weight="${weight}" font-size="${size}" letter-spacing="1.5" fill="${color}">${t}</text>`;
    const person = (x, y, col) => `<g transform="translate(${x} ${y})">
      <circle cx="0" cy="-34" r="20" fill="${col}"/>
      <path d="M-34,30 Q-34,-6 0,-6 Q34,-6 34,30 Z" fill="${col}"/></g>`;
    const check = (x, y, col) => `
      <circle cx="${x}" cy="${y}" r="16" fill="none" stroke="${col}" stroke-width="2.5"/>
      <path d="M${x - 7},${y} L${x - 2},${y + 6} L${x + 8},${y - 6}" fill="none" stroke="${col}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
    const cross = (x, y, col) => `
      <circle cx="${x}" cy="${y}" r="16" fill="none" stroke="${col}" stroke-width="2.5"/>
      <path d="M${x - 6},${y - 6} L${x + 6},${y + 6} M${x + 6},${y - 6} L${x - 6},${y + 6}" stroke="${col}" stroke-width="3" stroke-linecap="round"/>`;

    const STEPS = ['EMPLOYÉ', 'CHEF D\'ÉQUIPE', 'RESPONSABLE', 'DIRECTEUR', 'PRÉSIDENT'];
    const STOP = 3;
    const X0 = 100, Y0 = 900, W = 200, H = 110;

    let svg = `
      <line x1="${X0}" y1="${Y0}" x2="${X0 + STEPS.length * W}" y2="${Y0}" stroke="${p.muted}" stroke-width="2"/>
      <line x1="${X0 + STEPS.length * W}" y1="${Y0}" x2="${X0 + STEPS.length * W}" y2="${Y0 - STEPS.length * H}" stroke="${p.muted}" stroke-width="2" stroke-dasharray="8 8"/>`;

    STEPS.forEach((name, i) => {
      const x = X0 + i * W, y = Y0 - (i + 1) * H;
      const reached = i <= STOP;
      const col = reached ? p.text : p.muted;
      svg += `<path d="M${x},${y + H} L${x},${y} L${x + W},${y}" fill="none" stroke="${col}" stroke-width="3" ${reached ? '' : 'stroke-dasharray="8 8"'}/>`;
      svg += label(x + W / 2, y + 36, name, col, 22, 700);
      // Competent on every step below the stop, incompetent on the stop
      if (i < STOP) svg += check(x + W / 2, y + 70, p.gold);
      if (i === STOP) svg += cross(x + W / 2, y + 70, p.muted);
    });

    const xStop = X0 + STOP * W + W / 2, yStop = Y0 - (STOP + 1) * H;
    svg += person(xStop, yStop - 30, p.gold);
    svg += label(xStop, yStop - 100, 'IL RESTE ICI', p.gold, 22, 700);
    return svg;
  },
};
