'use strict';

module.exports = {
  id:          'carte-territoire',
  title:       'La carte n\'est pas le territoire',
  category:    'Épistémologie',
  tagline:     "Nos modèles du monde ne sont pas le monde.",
  description: "Aphorisme d'Alfred Korzybski : toute représentation (carte, modèle, concept) est une simplification de la réalité. La confondre avec la réalité mène à l'erreur.",

  render(ctx) {
    const { palette: p, font } = ctx;

    // Fixed seed so that the coastline is identical on every generation
    let seed = 7;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const toPath = (points) => 'M' + points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' L') + ' Z';

    const centerX = 600, centerY = 630, radius = 270;
    const mapPoints = [];
    for (let i = 0; i < 10; i++) {
      const angle = i / 10 * Math.PI * 2;
      const r = radius * (0.8 + random() * 0.35);
      mapPoints.push([centerX + Math.cos(angle) * r * 1.15, centerY + Math.sin(angle) * r]);
    }

    // Midpoint displacement turns each straight map segment into a ragged coast
    let coastPoints = mapPoints;
    for (let level = 0; level < 7; level++) {
      const next = [];
      coastPoints.forEach(([x1, y1], i) => {
        const [x2, y2] = coastPoints[(i + 1) % coastPoints.length];
        const dx = x2 - x1, dy = y2 - y1, length = Math.hypot(dx, dy);
        const offset = (random() - 0.5) * length * 0.45;
        next.push([x1, y1], [(x1 + x2) / 2 - dy / length * offset, (y1 + y2) / 2 + dx / length * offset]);
      });
      coastPoints = next;
    }

    let vertices = '';
    for (const [x, y] of mapPoints) {
      vertices += `
    <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="6" fill="${p.gold}"/>`;
    }

    return `
    <path d="${toPath(coastPoints)}" fill="${p.muted}" fill-opacity="0.08"
          stroke="${p.muted}" stroke-width="1.5" stroke-linejoin="round" opacity="0.8"/>
    <path d="${toPath(mapPoints)}" fill="none"
          stroke="${p.gold}" stroke-width="3" stroke-linejoin="round"/>` + vertices + `
    <text x="160" y="300"
          font-family="${font}" font-weight="700" font-size="22"
          letter-spacing="2" fill="${p.gold}">LA CARTE</text>
    <text x="160" y="328"
          font-family="${font}" font-size="20"
          letter-spacing="1.5" fill="${p.gold}" opacity="0.8">dix traits droits</text>
    <text x="1040" y="300" text-anchor="end"
          font-family="${font}" font-weight="700" font-size="22"
          letter-spacing="2" fill="${p.muted}">LE TERRITOIRE</text>
    <text x="1040" y="328" text-anchor="end"
          font-family="${font}" font-size="20"
          letter-spacing="1.5" fill="${p.muted}" opacity="0.8">chaque crique, chaque rocher</text>`;
  },
};
