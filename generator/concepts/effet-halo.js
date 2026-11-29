'use strict';

module.exports = {
  id:          'effet-halo',
  title:       'Effet de halo',
  category:    'Biais & Heuristiques',
  tagline:     "Un trait positif teinte toute la perception d'une personne.",
  description: "Biais cognitif identifié par Edward Thorndike (1920) : l'impression favorable que laisse un trait saillant oriente inconsciemment le jugement porté sur tous les autres traits.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const ground = 800, size = 170, headY = ground - size * 1.55;
    const pill = (x, y, text) => `
    <rect x="${x - 95}" y="${y - 26}" width="190" height="52" rx="26"
          fill="${p.gold}" fill-opacity="0.08" stroke="${p.gold}" stroke-width="2" stroke-dasharray="6 5"/>
    <text x="${x}" y="${y + 7}" text-anchor="middle"
          font-family="${font}" font-size="20" letter-spacing="1" fill="${p.gold}">${text}</text>`;

    return `
    <defs>
      <radialGradient id="halo-glow" cx="600" cy="${headY}" r="330" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="${p.gold}" stop-opacity="0.35"/>
        <stop offset="1" stop-color="${p.gold}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <circle cx="600" cy="${headY}" r="330" fill="url(#halo-glow)"/>
    <ellipse cx="600" cy="${headY - size * 0.48}" rx="${size * 0.42}" ry="${size * 0.11}"
             fill="none" stroke="${p.gold}" stroke-width="7"/>
    <circle cx="600" cy="${headY}" r="${size * 0.32}" fill="${p.text}"/>
    <path d="M${600 - size * 0.5},${ground} v${-size * 0.55} a${size * 0.5},${size * 0.5} 0 0 1 ${size},0 v${size * 0.55} z"
          fill="${p.text}"/>`
      + pill(290, 430, 'compétent ?') + pill(910, 430, 'honnête ?') + pill(270, 650, 'intelligent ?') + pill(930, 650, 'fiable ?') + `
    <line x1="160" y1="${ground}" x2="1040" y2="${ground}" stroke="${p.muted}" stroke-width="1.5" opacity="0.5"/>
    <text x="600" y="${ground + 60}" text-anchor="middle"
          font-family="${font}" font-weight="700" font-size="19"
          letter-spacing="2" fill="${p.text}">UN SEUL TRAIT OBSERVÉ</text>
    <text x="600" y="${ground + 88}" text-anchor="middle"
          font-family="${font}" font-size="16"
          letter-spacing="1.5" fill="${p.text}" opacity="0.8">l'aisance suffit à tout éclairer</text>`;
  },
};
