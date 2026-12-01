'use strict';

module.exports = {
  id:          'loi-brandolini',
  title:       "Loi de Brandolini",
  category:    'Épistémologie',
  tagline:     "Réfuter une bêtise demande dix fois plus d'énergie que l'énoncer.",
  description: "Principe d'asymétrie formulé par Alberto Brandolini en 2013 : réfuter une affirmation fausse demande un ordre de grandeur d'énergie de plus que la produire.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const label = (x, y, text, color, size, weight) =>
      `<text x="${x}" y="${y}" text-anchor="middle" font-family="${font}" font-weight="${weight}" font-size="${size}" letter-spacing="2" fill="${color}">${text}</text>`;

    // A claim: a speech bubble holding a single line
    const claim = `
    <rect x="200" y="560" width="300" height="70" rx="35" fill="none" stroke="${p.muted}" stroke-width="3"/>
    <path d="M250,628 L236,660 L280,630" fill="${p.bg}" stroke="${p.muted}" stroke-width="3" stroke-linejoin="round"/>
    <rect x="230" y="590" width="240" height="10" rx="5" fill="${p.muted}"/>`;

    // Its refutation: a stack of ten pages, the top one written out with footnotes
    let refutation = '';
    for (let i = 9; i >= 0; i--) {
      const top = i === 0;
      refutation += `
    <rect x="${690 + i * 9}" y="${330 + i * 9}" width="270" height="360" rx="6" fill="${p.bg}" stroke="${top ? p.gold : p.muted}" stroke-width="${top ? 3 : 1.5}" opacity="${top ? 1 : 0.6}"/>`;
    }
    for (let j = 0; j < 12; j++) {
      refutation += `
    <rect x="715" y="${370 + j * 24}" width="${j % 4 === 3 ? 140 : 220}" height="8" rx="4" fill="${p.gold}" opacity="0.8"/>`;
    }
    refutation += `
    <line x1="715" y1="646" x2="935" y2="646" stroke="${p.gold}" stroke-width="1" opacity="0.5"/>
    <rect x="715" y="658" width="120" height="5" rx="2" fill="${p.gold}" opacity="0.5"/>
    <rect x="715" y="670" width="160" height="5" rx="2" fill="${p.gold}" opacity="0.5"/>`;

    return `${claim}${refutation}
    ${label(350, 830, 'AFFIRMER', p.muted, 18, 500)}
    ${label(350, 860, 'une phrase', p.text, 17, 400)}
    ${label(860, 830, 'RÉFUTER', p.gold, 18, 500)}
    ${label(860, 860, 'des sources, du contexte, des explications', p.text, 17, 400)}`;
  },
};
