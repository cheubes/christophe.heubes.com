module.exports = {
  id:          'loi-carlson',
  title:       "Loi de Carlson",
  category:    'Management & Organisations',
  tagline:     "Un travail mené d'une traite avance mieux qu'un travail haché.",
  description: "Règle tirée de l'étude de Sune Carlson sur les dirigeants suédois (1951) : chaque interruption se paie à la reprise, le temps de se remettre dans le sujet.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const label = (x, y, text, color, size, weight, anchor = 'middle') =>
      `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-weight="${weight}" font-size="${size}" letter-spacing="2" fill="${color}">${text}</text>`;

    const x0 = 160;
    const unit = 22;
    const height = 56;
    const work = 8;
    const reentry = 3;
    const gap = 38;
    const interruptedY = 420;
    const continuousY = 700;

    // Interrupted: four sessions, each starting with a dotted re-entry segment
    let interrupted = '';
    let x = x0;
    for (let i = 0; i < 4; i++) {
      interrupted += `<rect x="${x}" y="${interruptedY}" width="${reentry * unit}" height="${height}" fill="none" stroke="${p.muted}" stroke-width="2" stroke-dasharray="4 4"/>`;
      x += reentry * unit;
      interrupted += `<rect x="${x}" y="${interruptedY}" width="${work / 2 * unit}" height="${height}" fill="${p.muted}"/>`;
      x += work / 2 * unit;
      if (i < 3) {
        interrupted += `<path d="M${x + 13},${interruptedY + 5} l12,22 l-10,0 l12,24" fill="none" stroke="${p.text}" stroke-width="3" stroke-linejoin="round"/>`;
        x += gap;
      }
    }
    const interruptedEnd = x;

    // Continuous: one re-entry, then the same amount of work in one go
    const continuousEnd = x0 + reentry * unit + work * 2 * unit;
    const continuous = `
    <rect x="${x0}" y="${continuousY}" width="${reentry * unit}" height="${height}" fill="none" stroke="${p.gold}" stroke-width="2" stroke-dasharray="4 4"/>
    <rect x="${x0 + reentry * unit}" y="${continuousY}" width="${work * 2 * unit}" height="${height}" fill="${p.gold}"/>`;

    const lost = `
    <line x1="${continuousEnd}" y1="${continuousY + height + 14}" x2="${interruptedEnd}" y2="${continuousY + height + 14}" stroke="${p.muted}" stroke-width="2"/>
    <line x1="${interruptedEnd}" y1="${interruptedY + height + 6}" x2="${interruptedEnd}" y2="${continuousY + height + 22}" stroke="${p.muted}" stroke-width="1.5" stroke-dasharray="3 5"/>`;

    return `
    ${interrupted}
    ${continuous}
    ${lost}
    ${label(x0, interruptedY - 40, 'INTERROMPU', p.muted, 22, 500, 'start')}
    ${label(x0, continuousY - 40, 'D\'UNE TRAITE', p.gold, 22, 500, 'start')}
    ${label((interruptedEnd + continuousEnd) / 2, continuousY + height + 46, 'temps perdu', p.text, 20, 400)}
    ${label(x0, 900, 'pointillé : le temps de se remettre dans le sujet', p.muted, 20, 400, 'start')}`;
  },
};
