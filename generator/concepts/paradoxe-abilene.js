'use strict';

module.exports = {
  id:          'paradoxe-abilene',
  title:       "Paradoxe d'Abilène",
  category:    'Management & Organisations',
  tagline:     "Un groupe peut décider collectivement ce que personne ne veut individuellement.",
  description: "Décrit par Jerry Harvey (1974) : chacun croit à tort que les autres veulent une action et l'approuve pour ne pas les contrarier. Le groupe fait alors ce que personne ne voulait.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const label = (x, y, t, color, size, weight, anchor = 'middle') =>
      `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-weight="${weight}" font-size="${size}" letter-spacing="1.5" fill="${color}">${t}</text>`;

    const XS = [430, 590, 750, 910];
    const MID = (XS[0] + XS[3]) / 2;
    const ROWS = [400, 580, 760];

    // Row labels, right-aligned in the left margin
    const rowLabels = [
      [['CE QUE CHACUN VEUT'], p.muted],
      [['CE QUE CHACUN CROIT', 'QUE LES AUTRES VEULENT'], p.goldLight],
      [['CE QUE LE GROUPE', 'DÉCIDE'], p.gold],
    ].map(([lines, col], k) => lines.map((line, i) =>
      label(320, ROWS[k] + (lines.length === 1 ? 6 : -4 + i * 22), line, col, 14, 700, 'end')).join('')).join('');

    // What each one wants, then what each one believes the others want
    const circles = [[ROWS[0], 'NON', p.muted], [ROWS[1], 'OUI', p.goldLight]].map(([y, t, col]) =>
      XS.map(x => `
        <circle cx="${x}" cy="${y}" r="48" fill="none" stroke="${col}" stroke-width="2.5"/>
        ${label(x, y + 8, t, col, 22, 700)}`).join('')).join('');

    const links = XS.map(x => `
      <line x1="${x}" y1="${ROWS[0] + 52}" x2="${x}" y2="${ROWS[1] - 54}" stroke="${p.muted}" stroke-width="1.5" stroke-dasharray="4 6"/>`).join('');

    // What the group decides
    const decision = `
      <line x1="${MID}" y1="${ROWS[1] + 52}" x2="${MID}" y2="${ROWS[2] - 54}" stroke="${p.gold}" stroke-width="2"/>
      <rect x="${XS[0] - 48}" y="${ROWS[2] - 48}" width="${XS[3] - XS[0] + 96}" height="96" rx="48" fill="${p.gold}"/>
      ${label(MID, ROWS[2] + 10, 'OUI, À L\'UNANIMITÉ', p.bg, 26, 700)}`;

    return rowLabels + circles + links + decision;
  },
};
