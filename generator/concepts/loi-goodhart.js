module.exports = {
  id:          'loi-goodhart',
  title:       "Loi de Goodhart",
  category:    'Économie & Incitations',
  tagline:     "Quand une mesure devient un objectif, elle cesse d'être une bonne mesure.",
  description: "Formulée par l'économiste Charles Goodhart en 1975 : dès qu'un indicateur devient une cible, on agit sur l'indicateur plutôt que sur ce qu'il mesure, et il cesse de renseigner.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const label = (x, y, text, color, size, weight, anchor = 'middle') =>
      `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-weight="${weight}" font-size="${size}" letter-spacing="2" fill="${color}">${text}</text>`;

    // Thermometer heated by a candle until the mercury crosses the target line
    const x = 400;
    const top = 300;
    const height = 400;
    const level = height - 110;
    const targetY = top + 130;
    let ticks = '';
    for (let i = 1; i < 10; i++) {
      ticks += `<line x1="${x + 20}" y1="${top + i * height / 10}" x2="${x + (i % 2 ? 30 : 38)}" y2="${top + i * height / 10}" stroke="${p.muted}" stroke-width="2"/>`;
    }
    const thermometer = `
    <rect x="${x - 18}" y="${top}" width="36" height="${height}" rx="18" fill="none" stroke="${p.muted}" stroke-width="3"/>
    ${ticks}
    <circle cx="${x}" cy="${top + height + 20}" r="32" fill="${p.gold}"/>
    <rect x="${x - 8}" y="${top + height - level}" width="16" height="${level + 24}" fill="${p.gold}"/>`;

    const flameY = 840;
    const candle = `
    <path d="M${x},${flameY} C${x - 30},${flameY - 40} ${x - 10},${flameY - 70} ${x},${flameY - 100} C${x + 10},${flameY - 70} ${x + 30},${flameY - 40} ${x},${flameY} Z" fill="${p.gold}"/>
    <path d="M${x},${flameY - 6} C${x - 12},${flameY - 26} ${x - 4},${flameY - 44} ${x},${flameY - 58} C${x + 4},${flameY - 44} ${x + 12},${flameY - 26} ${x},${flameY - 6} Z" fill="${p.bg}" opacity="0.6"/>
    <rect x="${x - 14}" y="${flameY}" width="28" height="60" rx="4" fill="${p.muted}"/>`;

    const target = `<line x1="330" y1="${targetY}" x2="470" y2="${targetY}" stroke="${p.text}" stroke-width="3" stroke-dasharray="6 6"/>`;

    // Meanwhile the radiator, what the target was meant to reflect, stays cold
    let radiator = '';
    for (let i = 0; i < 6; i++) {
      radiator += `<rect x="${720 + i * 46}" y="560" width="34" height="220" rx="17" fill="none" stroke="${p.muted}" stroke-width="3"/>`;
    }
    radiator += `<line x1="706" y1="790" x2="1010" y2="790" stroke="${p.muted}" stroke-width="3"/>`;
    const snowflake = [0, 1, 2].map((i) => {
      const angle = i * Math.PI / 3;
      return `<line x1="${865 - Math.cos(angle) * 26}" y1="${480 - Math.sin(angle) * 26}" x2="${865 + Math.cos(angle) * 26}" y2="${480 + Math.sin(angle) * 26}" stroke="${p.muted}" stroke-width="3" stroke-linecap="round"/>`;
    }).join('');

    return `
    ${thermometer}
    ${candle}
    ${target}
    ${radiator}
    ${snowflake}
    ${label(480, targetY + 6, 'OBJECTIF ATTEINT', p.text, 22, 500, 'start')}
    ${label(865, 840, 'LE RADIATEUR : ÉTEINT', p.muted, 22, 500)}`;
  },
};
