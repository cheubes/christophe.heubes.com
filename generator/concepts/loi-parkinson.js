module.exports = {
  id:          'loi-parkinson',
  title:       "Loi de Parkinson",
  category:    'Management & Organisations',
  tagline:     "Le travail se dilate pour remplir tout le temps disponible.",
  description: "Formulée par l'historien C. Northcote Parkinson dans un essai satirique de 1955 : le travail s'étend pour occuper tout le temps qu'on lui accorde.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const label = (x, y, text, color, size, weight) =>
      `<text x="${x}" y="${y}" text-anchor="middle" font-family="${font}" font-weight="${weight}" font-size="${size}" letter-spacing="2" fill="${color}">${text}</text>`;

    // The same amount of work, like a gas, spreads out to fill whatever container it gets
    let seed = 7;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const work = (x, y, size) => {
      let out = `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="8" fill="none" stroke="${p.muted}" stroke-width="3"/>`;
      for (let i = 0; i < 24; i++) {
        out += `<circle cx="${(x + 18 + random() * (size - 36)).toFixed(1)}" cy="${(y + 18 + random() * (size - 36)).toFixed(1)}" r="9" fill="${p.gold}"/>`;
      }
      return out;
    };

    return `
    ${work(200, 560, 200)}
    ${work(560, 320, 440)}
    <line x1="160" y1="760" x2="1040" y2="760" stroke="${p.muted}" stroke-width="2"/>
    ${label(300, 810, 'UN JOUR', p.text, 22, 500)}
    ${label(780, 810, 'UNE SEMAINE', p.text, 22, 500)}
    ${label(600, 900, 'le même travail occupe tout l\'espace qu\'on lui donne', p.muted, 20, 400)}`;
  },
};
