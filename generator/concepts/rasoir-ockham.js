'use strict';

module.exports = {
  id:          'rasoir-ockham',
  title:       "Rasoir d'Ockham",
  category:    'Épistémologie',
  tagline:     "Entre deux explications équivalentes, choisir la plus simple.",
  description: "Principe de parcimonie attribué à Guillaume d'Ockham : entre deux explications qui rendent aussi bien compte des faits, préférer celle qui fait le moins d'hypothèses.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const label = (x, y, t, color, size, weight, anchor = 'middle') =>
      `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-weight="${weight}" font-size="${size}" letter-spacing="1.5" fill="${color}">${t}</text>`;

    const X0 = 180, X1 = 1020, Y0 = 880, Y1 = 300;
    const X = (t) => X0 + t * (X1 - X0);
    const Y = (v) => Y0 - v * (Y0 - Y1);

    // Noisy data scattered around a straight trend
    const DATA = [[0.05, 0.18], [0.15, 0.3], [0.25, 0.27], [0.35, 0.45], [0.45, 0.43], [0.55, 0.58], [0.65, 0.55], [0.75, 0.72], [0.85, 0.7], [0.95, 0.86]];
    const pts = DATA.map(([t, v]) => [X(t), Y(v)]);

    // Overfitted curve: threads every point and wiggles in between
    let curve = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      const bend = 30 * (i % 2 ? -1 : 1);
      const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6 - bend];
      const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6 - bend];
      curve += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0]},${p2[1]}`;
    }

    return `
      <line x1="${X0}" y1="${Y0}" x2="${X1}" y2="${Y0}" stroke="${p.muted}" stroke-width="2"/>
      <line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1 - 20}" stroke="${p.muted}" stroke-width="2"/>
      <path d="${curve}" fill="none" stroke="${p.muted}" stroke-width="2.5" stroke-dasharray="7 7"/>
      <line x1="${X(0)}" y1="${Y(0.17)}" x2="${X(1)}" y2="${Y(0.87)}" stroke="${p.gold}" stroke-width="4"/>
      ${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${p.text}"/>`).join('')}
      ${label(X(1), Y(0.87) - 30, 'UNE DROITE', p.gold, 22, 700, 'end')}
      ${label(X(0.3), Y(0.75), 'UNE COURBE QUI PASSE', p.muted, 22, 700)}
      ${label(X(0.3), Y(0.75) + 28, 'PAR CHAQUE POINT', p.muted, 22, 700)}
      ${label(600, Y0 + 50, 'LES DEUX COLLENT AUX DONNÉES, LE RASOIR GARDE LA DROITE', p.text, 22, 700)}`;
  },
};
