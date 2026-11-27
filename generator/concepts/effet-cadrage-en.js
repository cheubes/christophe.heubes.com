'use strict';

module.exports = {
  id:          'effet-cadrage-en',
  title:       'The Framing Effect',
  category:    'Biases & Heuristics',
  tagline:     "The same data produces opposite decisions depending on how it is presented.",
  description: "Cognitive bias in which the way information is framed, not its content, determines the decision made.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const top = 340, bottom = 860, level = 600;
    // x of the glass wall at height y, for side -1 (left) or 1 (right)
    const wallX = (y, side) => 600 + side * (170 - (y - top) / (bottom - top) * 50);

    return `
    <polygon points="${wallX(level, -1)},${level} ${wallX(level, 1)},${level} ${wallX(bottom, 1)},${bottom} ${wallX(bottom, -1)},${bottom}"
             fill="${p.gold}" fill-opacity="0.45"/>
    <line x1="${wallX(level, -1)}" y1="${level}" x2="${wallX(level, 1)}" y2="${level}"
          stroke="${p.gold}" stroke-width="3"/>
    <path d="M${wallX(top, -1)},${top} L${wallX(bottom, -1)},${bottom} L${wallX(bottom, 1)},${bottom} L${wallX(top, 1)},${top}"
          fill="none" stroke="${p.text}" stroke-width="4" stroke-linejoin="round"/>
    <line x1="${wallX(bottom, -1) - 10}" y1="${bottom}" x2="${wallX(bottom, 1) + 10}" y2="${bottom}"
          stroke="${p.text}" stroke-width="6" stroke-linecap="round"/>
    <line x1="${wallX(730, 1) + 20}" y1="730" x2="860" y2="730" stroke="${p.gold}" stroke-width="2"/>
    <text x="875" y="724"
          font-family="${font}" font-weight="700" font-size="20"
          letter-spacing="2" fill="${p.gold}">HALF</text>
    <text x="875" y="750"
          font-family="${font}" font-weight="700" font-size="20"
          letter-spacing="2" fill="${p.gold}">FULL</text>
    <line x1="${wallX(470, -1) - 20}" y1="470" x2="340" y2="470" stroke="${p.muted}" stroke-width="2"/>
    <text x="325" y="464" text-anchor="end"
          font-family="${font}" font-weight="700" font-size="20"
          letter-spacing="2" fill="${p.muted}">HALF</text>
    <text x="325" y="490" text-anchor="end"
          font-family="${font}" font-weight="700" font-size="20"
          letter-spacing="2" fill="${p.muted}">EMPTY</text>
    <text x="600" y="300" text-anchor="middle"
          font-family="${font}" font-weight="500" font-size="18"
          letter-spacing="2" fill="${p.muted}">THE SAME GLASS</text>`;
  },
};
