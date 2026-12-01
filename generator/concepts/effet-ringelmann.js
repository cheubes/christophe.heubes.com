'use strict';

module.exports = {
  id:          'effet-ringelmann',
  title:       'Effet Ringelmann',
  category:    'Psychologie & Comportement',
  tagline:     "Plus le groupe est grand, moins chaque membre contribue.",
  description: "Mis en évidence par Maximilien Ringelmann à la fin du XIXe siècle : plus un groupe grandit, moins chacun de ses membres fournit d'effort, par perte de coordination et par baisse de motivation.",

  render(ctx) {
    const { palette: p, font } = ctx;

    // Share of individual pulling force per person, as measured by Ringelmann
    const groups = [[1, 1], [2, 0.93], [3, 0.85], [8, 0.49]];
    const foot = 760, height = 150, gap = 46, groupGap = 126;
    const scale = height / 210;
    const headR = 30 * scale, bodyH = 122 * scale, bodyW = 52 * scale;
    const bodyTop = foot - bodyH, headY = bodyTop - 8 * scale - headR, top = headY - headR;

    let defs = '', figures = '', x = 180;
    groups.forEach(([size, effort], g) => {
      const fillTop = foot - (foot - top) * effort;
      for (let i = 0; i < size; i++) {
        const cx = x + i * gap, id = `person-${g}-${i}`;
        const head = `<circle cx="${cx}" cy="${headY}" r="${headR}"`;
        const body = `<rect x="${cx - bodyW / 2}" y="${bodyTop}" width="${bodyW}" height="${bodyH}" rx="${10 * scale}"`;
        defs += `
      <clipPath id="${id}">${head}/>${body}/></clipPath>`;
        figures += `
    ${head} fill="none" stroke="${p.muted}" stroke-width="2"/>
    ${body} fill="none" stroke="${p.muted}" stroke-width="2"/>
    <rect x="${cx - 40}" y="${fillTop}" width="80" height="${foot - fillTop}" fill="${p.gold}" clip-path="url(#${id})"/>`;
      }
      const center = x + (size - 1) * gap / 2;
      figures += `
    <text x="${center}" y="${foot + 50}" text-anchor="middle" font-family="${font}" font-weight="700" font-size="20" letter-spacing="2" fill="${effort === 1 ? p.gold : p.text}">${Math.round(effort * 100)} %</text>`;
      x += (size - 1) * gap + groupGap;
    });

    return `
    <defs>${defs}
    </defs>${figures}
    <line x1="140" y1="${foot + 2}" x2="1060" y2="${foot + 2}" stroke="${p.muted}" stroke-width="2" opacity="0.4"/>
    <text x="600" y="480" text-anchor="middle" font-family="${font}" font-weight="500" font-size="18" letter-spacing="2" fill="${p.muted}">L'EFFORT DE CHACUN</text>`;
  },
};
