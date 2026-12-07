module.exports = {
  id:          'effet-dunning-kruger',
  title:       'Effet Dunning-Kruger',
  category:    'Psychologie & Comportement',
  tagline:     "Pour mesurer son incompétence, il faut de la compétence.",
  description: "Biais cognitif décrit par Kruger et Dunning en 1999 : les personnes les moins compétentes surestiment nettement leur niveau, faute des compétences nécessaires pour mesurer leurs erreurs.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const ground = 820;
    const person = (x, size, style) => `
    <circle cx="${x}" cy="${ground - size * 1.55}" r="${size * 0.32}" ${style}/>
    <path d="M${x - size * 0.5},${ground} v${-size * 0.55} a${size * 0.5},${size * 0.5} 0 0 1 ${size},0 v${size * 0.55} z" ${style}/>`;
    const mirror = (x) => `
    <rect x="${x - 6}" y="380" width="12" height="${ground - 380}" rx="4" fill="${p.muted}" opacity="0.6"/>`;
    const self = `fill="${p.text}"`;
    const reflection = `fill="${p.gold}" fill-opacity="0.15" stroke="${p.gold}" stroke-width="3" stroke-dasharray="8 6"`;

    // Sizes follow Kruger & Dunning (1999): the least skilled estimate themselves far above
    // their actual level, but still below the self-estimate of the most skilled
    return `
    <line x1="160" y1="${ground}" x2="1040" y2="${ground}" stroke="${p.muted}" stroke-width="1.5" opacity="0.5"/>`
      + person(230, 90, self) + mirror(320) + person(415, 165, reflection)
      + person(700, 230, self) + mirror(830) + person(950, 205, reflection) + `
    <text x="320" y="880" text-anchor="middle"
          font-family="${font}" font-weight="700" font-size="22"
          letter-spacing="2" fill="${p.text}">LE NOVICE</text>
    <text x="320" y="908" text-anchor="middle"
          font-family="${font}" font-size="20"
          letter-spacing="1.5" fill="${p.text}" opacity="0.8">se voit bien plus grand</text>
    <text x="830" y="880" text-anchor="middle"
          font-family="${font}" font-weight="700" font-size="22"
          letter-spacing="2" fill="${p.text}">L'EXPERT</text>
    <text x="830" y="908" text-anchor="middle"
          font-family="${font}" font-size="20"
          letter-spacing="1.5" fill="${p.text}" opacity="0.8">se voit un peu plus petit</text>`;
  },
};
