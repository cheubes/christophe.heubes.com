'use strict';

module.exports = {
  id:          'principe-hanlon-en',
  title:       "Hanlon's Razor",
  category:    'Epistemology',
  tagline:     "Never attribute to malice that which is adequately explained by stupidity.",
  description: "Aphorism published in 1980: faced with a wrong, look for an ordinary explanation (error, ignorance, negligence) before assuming an intent to harm.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const label = (x, y, t, color, size, weight) =>
      `<text x="${x}" y="${y}" text-anchor="middle" font-family="${font}" font-weight="${weight}" font-size="${size}" letter-spacing="1.5" fill="${color}">${t}</text>`;

    // Cubic Bezier sampled into a polyline between t0 and t1
    const cubic = (P, t) => {
      const u = 1 - t;
      return [0, 1].map(k => u * u * u * P[0][k] + 3 * u * u * t * P[1][k] + 3 * u * t * t * P[2][k] + t * t * t * P[3][k]);
    };
    const poly = (P, t0, t1) => {
      const pts = [];
      for (let i = 0; i <= 40; i++) {
        const [x, y] = cubic(P, t0 + (t1 - t0) * i / 40);
        pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      }
      return pts.join(' ');
    };

    const ROOT = [600, 400];
    const LEAF_Y = 760;
    const XS = [240, 480, 720, 960];
    const NAMES = ['ERROR', 'IGNORANCE', 'OVERLOAD', 'MALICE'];

    let branches = '';
    XS.forEach((x, i) => {
      const P = [ROOT, [ROOT[0], (ROOT[1] + LEAF_Y) / 2], [x, (ROOT[1] + LEAF_Y) / 2 - 40], [x, LEAF_Y - 40]];
      if (i < 3) {
        branches += `
          <polyline points="${poly(P, 0, 1)}" fill="none" stroke="${p.gold}" stroke-width="3"/>
          <circle cx="${x}" cy="${LEAF_Y}" r="34" fill="none" stroke="${p.gold}" stroke-width="3"/>
          ${label(x, LEAF_Y + 80, NAMES[i], p.gold, 16, 700)}`;
        return;
      }

      // Malice: the branch is broken off, like a cut in a technical drawing
      branches += `
        <polyline points="${poly(P, 0, 0.54)}" fill="none" stroke="${p.muted}" stroke-width="3"/>
        <polyline points="${poly(P, 0.64, 1)}" fill="none" stroke="${p.muted}" stroke-width="3" stroke-dasharray="8 8" opacity="0.6"/>
        <circle cx="${x}" cy="${LEAF_Y}" r="34" fill="none" stroke="${p.muted}" stroke-width="3" stroke-dasharray="8 8" opacity="0.6"/>
        ${label(x, LEAF_Y + 80, NAMES[i], p.muted, 16, 700)}
        ${label(x, LEAF_Y + 104, 'UNLESS PROVEN', p.muted, 13, 500)}`;
      [0.555, 0.625].forEach(t => {
        const [a, b] = cubic(P, t - 0.01), [c, d] = cubic(P, t + 0.01), [mx, my] = cubic(P, t);
        const angle = Math.atan2(d - b, c - a) + Math.PI / 2 + 0.35;
        const dx = 30 * Math.cos(angle), dy = 30 * Math.sin(angle);
        branches += `<line x1="${(mx - dx).toFixed(1)}" y1="${(my - dy).toFixed(1)}" x2="${(mx + dx).toFixed(1)}" y2="${(my + dy).toFixed(1)}" stroke="${p.gold}" stroke-width="5" stroke-linecap="round"/>`;
      });
    });

    return `
      <rect x="${ROOT[0] - 170}" y="${ROOT[1] - 80}" width="340" height="80" rx="40" fill="none" stroke="${p.text}" stroke-width="3"/>
      ${label(ROOT[0], ROOT[1] - 32, 'SOMETHING WENT WRONG', p.text, 16, 700)}
      ${branches}`;
  },
};
