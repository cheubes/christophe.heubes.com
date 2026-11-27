module.exports = {
  id:          'cloture-chesterton',
  title:       'Clôture de Chesterton',
  category:    'Épistémologie',
  tagline:     "Ne supprime pas ce que tu ne comprends pas encore.",
  description: "Principe formulé par G. K. Chesterton en 1929 : avant de supprimer une règle ou une structure existante, il faut comprendre pourquoi elle a été mise en place.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const ground = 560;
    const posts = [300, 500, 700, 900];
    const reasons = ['une fraude', 'un incident', 'une loi', 'un client perdu'];

    let roots = '';
    posts.forEach((x, i) => {
      const side = i % 2 ? 1 : -1;
      roots += `
    <path d="M${x},${ground} C${x},${ground + 80} ${x + side * 30},${ground + 120} ${x + side * 20},${ground + 220}"
          fill="none" stroke="${p.gold}" stroke-width="3" stroke-linecap="round"/>
    <path d="M${x + side * 6},${ground + 90} C${x - side * 30},${ground + 120} ${x - side * 50},${ground + 140} ${x - side * 60},${ground + 180}"
          fill="none" stroke="${p.gold}" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
    <path d="M${x + side * 24},${ground + 150} C${x + side * 50},${ground + 170} ${x + side * 60},${ground + 190} ${x + side * 70},${ground + 215}"
          fill="none" stroke="${p.gold}" stroke-width="1.5" stroke-linecap="round" opacity="0.6"/>
    <text x="${x}" y="${ground + 280}" text-anchor="middle"
          font-family="${font}" font-size="18" letter-spacing="1.5" fill="${p.gold}">${reasons[i]}</text>`;
    });

    let fence = '';
    for (const y of [ground - 128, ground - 68]) {
      fence += `
    <line x1="300" y1="${y}" x2="900" y2="${y}" stroke="${p.text}" stroke-width="9.6" stroke-linecap="round"/>`;
    }
    for (const x of posts) {
      fence += `
    <line x1="${x}" y1="${ground - 170}" x2="${x}" y2="${ground}" stroke="${p.text}" stroke-width="12" stroke-linecap="round"/>`;
    }

    return `
    <rect x="160" y="${ground}" width="880" height="${980 - ground}" fill="${p.muted}" opacity="0.05"/>`
      + roots + fence + `
    <line x1="160" y1="${ground}" x2="1040" y2="${ground}" stroke="${p.text}" stroke-width="2" opacity="0.7"/>
    <text x="160" y="300"
          font-family="${font}" font-weight="700" font-size="19"
          letter-spacing="2" fill="${p.text}">CE QU'ON VOIT</text>
    <text x="160" y="328"
          font-family="${font}" font-size="16"
          letter-spacing="1.5" fill="${p.text}" opacity="0.8">une clôture sans raison apparente</text>
    <text x="160" y="${ground + 360}"
          font-family="${font}" font-weight="700" font-size="19"
          letter-spacing="2" fill="${p.gold}">CE QUI L'A FAIT NAÎTRE</text>
    <text x="160" y="${ground + 388}"
          font-family="${font}" font-size="16"
          letter-spacing="1.5" fill="${p.gold}" opacity="0.8">enfoui, oublié</text>`;
  },
};
