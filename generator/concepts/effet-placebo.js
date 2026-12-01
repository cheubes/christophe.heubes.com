module.exports = {
  id:          'effet-placebo',
  title:       'Effet placebo',
  category:    'Psychologie & Comportement',
  tagline:     "Croire qu'on est soigné suffit parfois à aller mieux.",
  description: "Amélioration d'un état de santé produite non par une substance active, mais par la croyance en l'efficacité du traitement et le contexte du soin.",

  render(ctx) {
    const { palette: p, font } = ctx;

    // Same placebo at two prices (Waber, Shiv, Carmon & Ariely, 2008)
    const capsule = (cx) => `
    <path d="M${cx},510 H${cx - 80} A50,50 0 0 0 ${cx - 80},610 H${cx} Z" fill="${p.text}"/>
    <path d="M${cx},510 H${cx + 80} A50,50 0 0 1 ${cx + 80},610 H${cx} Z" fill="${p.muted}"/>
    <rect x="${cx - 130}" y="510" width="260" height="100" rx="50" fill="none" stroke="${p.text}" stroke-width="4"/>`;
    const tag = (x, price, color) => `
    <path d="M${x - 70},360 H${x + 40} L${x + 70},390 L${x + 40},420 H${x - 70} Z" fill="none" stroke="${color}" stroke-width="3"/>
    <circle cx="${x + 38}" cy="390" r="6" fill="${color}"/>
    <text x="${x - 20}" y="398" text-anchor="middle"
          font-family="${font}" font-weight="700" font-size="24" fill="${color}">${price}</text>`;

    return tag(370, '0,10 $', p.muted) + tag(830, '2,50 $', p.gold)
      + capsule(370) + capsule(830) + `
    <text x="600" y="575" text-anchor="middle"
          font-family="${font}" font-weight="700" font-size="44" fill="${p.muted}">=</text>
    <text x="370" y="760" text-anchor="middle"
          font-family="${font}" font-weight="700" font-size="72" fill="${p.text}">61 %</text>
    <text x="830" y="760" text-anchor="middle"
          font-family="${font}" font-weight="700" font-size="72" fill="${p.gold}">85 %</text>
    <text x="600" y="830" text-anchor="middle"
          font-family="${font}" font-size="17"
          letter-spacing="1.5" fill="${p.muted}">ressentent moins la douleur</text>
    <text x="600" y="300" text-anchor="middle"
          font-family="${font}" font-weight="500" font-size="18"
          letter-spacing="2" fill="${p.muted}">LE MÊME PLACEBO, DEUX PRIX</text>`;
  },
};
