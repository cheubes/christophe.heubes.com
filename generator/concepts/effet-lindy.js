module.exports = {
  id:          'effet-lindy',
  title:       'Effet Lindy',
  category:    'Épistémologie',
  tagline:     "Plus une chose a duré, plus elle a de chances de durer encore.",
  description: "Heuristique popularisée par Nassim Taleb : pour les choses non périssables (idées, livres, technologies), l'espérance de vie restante augmente avec l'âge.",

  render(ctx) {
    const { palette: p, font } = ctx;

    // Fixed seed so that the lines are identical on every generation
    let seed = 9;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

    const now = 640, start0 = 170;
    const survivors = [3, 9, 15, 21];
    let lines = '';
    for (let i = 0; i < 26; i++) {
      const y = 330 + i * 22;
      const start = start0 + random() * (now - start0 - 40);
      if (survivors.includes(i)) {
        // A survivor projects roughly as far ahead as it has lived
        const age = now - start;
        const color = age > 300 ? p.gold : p.text;
        lines += `
    <line x1="${start.toFixed(0)}" y1="${y}" x2="${now}" y2="${y}" stroke="${color}" stroke-width="4" stroke-linecap="round"/>
    <line x1="${now}" y1="${y}" x2="${Math.min(1040, now + age * 0.85).toFixed(0)}" y2="${y}"
          stroke="${color}" stroke-width="3" stroke-dasharray="6 7" opacity="0.7"/>`;
      } else {
        const end = Math.min(now - 20, start + 20 + random() * 160);
        lines += `
    <line x1="${start.toFixed(0)}" y1="${y}" x2="${end.toFixed(0)}" y2="${y}" stroke="${p.muted}" stroke-width="3" stroke-linecap="round" opacity="0.5"/>
    <circle cx="${end.toFixed(0)}" cy="${y}" r="4" fill="${p.muted}" opacity="0.7"/>`;
      }
    }

    return `
    <line x1="${now}" y1="300" x2="${now}" y2="900" stroke="${p.text}" stroke-width="2" opacity="0.6"/>
    <text x="${now}" y="285" text-anchor="middle"
          font-family="${font}" font-weight="700" font-size="22"
          letter-spacing="2" fill="${p.text}">AUJOURD'HUI</text>` + lines + `
    <text x="${start0}" y="940"
          font-family="${font}" font-size="20"
          letter-spacing="1.5" fill="${p.muted}">la plupart disparaissent vite</text>
    <text x="1040" y="940" text-anchor="end"
          font-family="${font}" font-size="20"
          letter-spacing="1.5" fill="${p.gold}">les plus anciens iront le plus loin</text>`;
  },
};
