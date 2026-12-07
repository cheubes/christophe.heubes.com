'use strict';

module.exports = {
  id:          'loi-brooks-en',
  title:       "Brooks's Law",
  category:    'Engineering & Technology',
  tagline:     "Adding developers to a late project makes it later.",
  description: "Law stated by Fred Brooks in The Mythical Man-Month (1975): adding people to a late software project makes it later, because newcomers must be trained and coordination grows faster than headcount.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const label = (x, y, text, color, size, weight) =>
      `<text x="${x}" y="${y}" text-anchor="middle" font-family="${font}" font-weight="${weight}" font-size="${size}" letter-spacing="2" fill="${color}">${text}</text>`;

    const graph = (cx, cy, r, n, color, edgeOpacity) => {
      const rotation = n === 4 ? Math.PI / 4 : 0;
      const nodes = [];
      for (let i = 0; i < n; i++) {
        const angle = 2 * Math.PI * i / n - Math.PI / 2 + rotation;
        nodes.push([cx + r * Math.cos(angle), cy + r * Math.sin(angle)]);
      }
      let out = '';
      for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
          out += `<line x1="${nodes[i][0].toFixed(1)}" y1="${nodes[i][1].toFixed(1)}" x2="${nodes[j][0].toFixed(1)}" y2="${nodes[j][1].toFixed(1)}" stroke="${color}" stroke-width="2" opacity="${edgeOpacity}"/>`;
        }
      }
      for (const [x, y] of nodes) out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="16" fill="${color}"/>`;
      return out;
    };

    return `
    ${graph(320, 560, 130, 4, p.muted, 0.7)}
    ${graph(860, 560, 200, 8, p.gold, 0.55)}
    ${label(320, 830, '4 PEOPLE', p.muted, 22, 500)}
    ${label(320, 860, '6 links', p.text, 20, 400)}
    ${label(860, 830, '8 PEOPLE', p.gold, 22, 500)}
    ${label(860, 860, '28 links', p.text, 20, 400)}
    ${label(600, 960, 'twice the people, nearly five times the links', p.muted, 20, 400)}`;
  },
};
