'use strict';

module.exports = {
  id:          'loi-metcalfe',
  title:       "Loi de Metcalfe",
  category:    'Ingénierie & Technologie',
  tagline:     "La valeur d'un réseau croît comme le carré du nombre de ses utilisateurs.",
  description: "Idée formulée par Robert Metcalfe au début des années 1980 : le coût d'un réseau croît avec le nombre de ses utilisateurs, sa valeur avec le carré de ce nombre.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const label = (x, y, text, color, size, weight, anchor = 'middle') =>
      `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-weight="${weight}" font-size="${size}" letter-spacing="2" fill="${color}">${text}</text>`;

    // Metcalfe's slide: cost grows with the number of users, value with its square
    const x0 = 200;
    const y0 = 860;
    const width = 800;
    const height = 540;
    const xAt = (t) => x0 + t * width;
    const yAt = (v) => y0 - v * height;
    const cost = (t) => 0.08 + 0.54 * t;
    const value = (t) => t * t;
    // Critical mass: where value catches up with cost
    const critical = (0.54 + Math.sqrt(0.54 * 0.54 + 4 * 0.08)) / 2;

    let valuePath = '';
    for (let t = 0; t <= 1.0001; t += 0.02) {
      valuePath += `${valuePath ? 'L' : 'M'}${xAt(t).toFixed(1)},${yAt(value(t)).toFixed(1)} `;
    }

    return `
    <line x1="${x0}" y1="${y0}" x2="${x0 + width + 20}" y2="${y0}" stroke="${p.muted}" stroke-width="2"/>
    <line x1="${x0}" y1="${y0}" x2="${x0}" y2="${y0 - height - 20}" stroke="${p.muted}" stroke-width="2"/>
    <path d="M${xAt(0)},${yAt(cost(0))} L${xAt(1)},${yAt(cost(1))}" fill="none" stroke="${p.muted}" stroke-width="4"/>
    <path d="${valuePath}" fill="none" stroke="${p.gold}" stroke-width="5"/>
    <circle cx="${xAt(critical).toFixed(1)}" cy="${yAt(cost(critical)).toFixed(1)}" r="10" fill="${p.text}"/>
    <line x1="${xAt(critical).toFixed(1)}" y1="${(yAt(cost(critical)) + 14).toFixed(1)}" x2="${xAt(critical).toFixed(1)}" y2="${y0}" stroke="${p.text}" stroke-width="1.5" stroke-dasharray="4 6"/>
    ${label(xAt(critical).toFixed(1), y0 + 40, 'MASSE CRITIQUE', p.text, 22, 500)}
    ${label(xAt(1) + 10, yAt(cost(1)) + 6, 'COÛT', p.muted, 22, 500, 'start')}
    ${label(xAt(0.9) - 20, yAt(value(0.9)) - 10, 'VALEUR', p.gold, 22, 500, 'end')}
    ${label(x0, y0 - height - 40, 'COÛT ET VALEUR', p.muted, 22, 500, 'start')}
    ${label(x0 + width, y0 - 16, 'UTILISATEURS', p.muted, 22, 500, 'end')}`;
  },
};
