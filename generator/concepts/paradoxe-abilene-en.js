'use strict';

module.exports = {
  id:          'paradoxe-abilene-en',
  title:       "Abilene Paradox",
  category:    'Management & Organizations',
  tagline:     "A group can collectively decide what nobody individually wants.",
  description: "Described by Jerry Harvey (1974): each person wrongly believes the others want an action and approves it so as not to let them down. The group then does what nobody wanted.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const label = (x, y, t, color, size, weight, anchor = 'middle') =>
      `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-weight="${weight}" font-size="${size}" letter-spacing="1.5" fill="${color}">${t}</text>`;

    const XS = [430, 590, 750, 910];
    const MID = (XS[0] + XS[3]) / 2;
    const ROWS = [400, 580, 760];

    // Row labels, right-aligned in the left margin
    const rowLabels = [
      [['WHAT EACH ONE WANTS'], p.muted],
      [['WHAT EACH ONE THINKS', 'THE OTHERS WANT'], p.goldLight],
      [['WHAT THE GROUP', 'DECIDES'], p.gold],
    ].map(([lines, col], k) => lines.map((line, i) =>
      label(320, ROWS[k] + (lines.length === 1 ? 6 : -4 + i * 22), line, col, 14, 700, 'end')).join('')).join('');

    // What each one wants, then what each one believes the others want
    const circles = [[ROWS[0], 'NO', p.muted], [ROWS[1], 'YES', p.goldLight]].map(([y, t, col]) =>
      XS.map(x => `
        <circle cx="${x}" cy="${y}" r="48" fill="none" stroke="${col}" stroke-width="2.5"/>
        ${label(x, y + 8, t, col, 22, 700)}`).join('')).join('');

    const links = XS.map(x => `
      <line x1="${x}" y1="${ROWS[0] + 52}" x2="${x}" y2="${ROWS[1] - 54}" stroke="${p.muted}" stroke-width="1.5" stroke-dasharray="4 6"/>`).join('');

    // What the group decides
    const decision = `
      <line x1="${MID}" y1="${ROWS[1] + 52}" x2="${MID}" y2="${ROWS[2] - 54}" stroke="${p.gold}" stroke-width="2"/>
      <rect x="${XS[0] - 48}" y="${ROWS[2] - 48}" width="${XS[3] - XS[0] + 96}" height="96" rx="48" fill="${p.gold}"/>
      ${label(MID, ROWS[2] + 10, 'YES, UNANIMOUSLY', p.bg, 26, 700)}`;

    return rowLabels + circles + links + decision;
  },
};
