module.exports = {
  id:          'ikigai',
  title:       'Ikigai',
  category:    'Psychologie & Comportement',
  tagline:     "Ce qui fait que la vie vaut la peine d'être vécue.",
  description: "Mot japonais qui désigne ce qui fait que la vie vaut la peine d'être vécue : un proche, une passion, un travail ou un simple plaisir quotidien. Le diagramme à quatre cercles qui lui est souvent associé est une invention occidentale.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const reasons = ['le café du matin', 'un petit-enfant', 'le jardin', 'un ami', 'le travail bien fait', 'la musique', 'une promenade'];
    const cx = 600, cy = 600, radius = 250;

    let s = '';
    reasons.forEach((text, i) => {
      const angle = -Math.PI / 2 + i * 2 * Math.PI / reasons.length;
      const cos = Math.cos(angle), sin = Math.sin(angle);
      const x = cx + cos * radius, y = cy + sin * radius;
      const anchor = Math.abs(cos) < 0.3 ? 'middle' : (cos > 0 ? 'start' : 'end');
      const labelX = x + (anchor === 'start' ? 28 : anchor === 'end' ? -28 : 0);
      const labelY = y + (anchor === 'middle' ? (sin < 0 ? -28 : 42) : 6);
      s += `
    <line x1="${(cx + cos * 80).toFixed(1)}" y1="${(cy + sin * 80).toFixed(1)}" x2="${(x - cos * 22).toFixed(1)}" y2="${(y - sin * 22).toFixed(1)}" stroke="${p.gold}" stroke-width="2" stroke-dasharray="4 6" opacity="0.7"/>
    <circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="14" fill="${p.gold}"/>
    <text x="${labelX.toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="${anchor}" font-family="${font}" font-size="20" letter-spacing="2" fill="${p.text}">${text}</text>`;
    });

    return `${s}
    <circle cx="${cx}" cy="${cy - 30}" r="26" fill="${p.text}" opacity="0.9"/>
    <rect x="${cx - 23}" y="${cy + 4}" width="46" height="82" rx="9" fill="${p.text}" opacity="0.9"/>`;
  },
};
