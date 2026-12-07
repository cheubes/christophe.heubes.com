'use strict';

module.exports = {
  id:          'biais-survivant',
  title:       'Biais du survivant',
  category:    'Biais & Heuristiques',
  tagline:     "On tire des leçons des survivants, pas des disparus.",
  description: "Erreur cognitive qui consiste à se concentrer sur les cas ayant réussi en ignorant ceux qui ont échoué, invisibles par définition.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const mirror = (points) => points.map(([x, y]) => [1200 - x, y]);
    const polygon = (points) => points.map(([x, y]) => `${x},${y}`).join(' ');
    const wing = [[565, 500], [180, 560], [188, 602], [565, 625]];
    const tailplane = [[570, 830], [440, 862], [444, 890], [570, 880]];
    const leadingEdgeY = (x) => 500 + (565 - Math.min(x, 1200 - x)) / 385 * 60;
    const engineCenters = [330, 455, 745, 870].map((x) => [x, leadingEdgeY(x) - 8]);
    const style = `fill="${p.text}" fill-opacity="0.05" stroke="${p.text}" stroke-width="2.5"
          stroke-linejoin="round" opacity="0.85"`;

    let plane = '';
    for (const points of [wing, mirror(wing), tailplane, mirror(tailplane)]) {
      plane += `
    <polygon points="${polygon(points)}" ${style}/>`;
    }
    plane += `
    <ellipse cx="600" cy="600" rx="40" ry="300" ${style}/>`;
    for (const [x, y] of engineCenters) {
      plane += `
    <ellipse cx="${x}" cy="${y}" rx="17" ry="42" ${style}/>`;
    }

    const hits = [
      [230, 575], [255, 590], [280, 568], [300, 592], [385, 560], [400, 590], [372, 600],
      [510, 585], [530, 560], [520, 607], [395, 575],
      [915, 588], [940, 570], [965, 595], [990, 580], [800, 575], [820, 600], [785, 560],
      [690, 590], [672, 565], [700, 610],
      [595, 650], [610, 690], [588, 720], [612, 760], [598, 790], [605, 620],
      [480, 868], [510, 858], [540, 872], [700, 860], [725, 873], [670, 868], [598, 860],
    ];
    let hitDots = '';
    for (const [x, y] of hits) {
      hitDots += `
    <circle cx="${x}" cy="${y}" r="5" fill="${p.muted}"/>`;
    }

    // Undamaged zones: the planes hit there never came back
    let criticalZones = '';
    for (const [x, y] of [[600, 380], ...engineCenters]) {
      criticalZones += `
    <circle cx="${x}" cy="${y}" r="${x === 600 ? 62 : 58}" fill="none"
            stroke="${p.gold}" stroke-width="2.5" stroke-dasharray="8 6"/>`;
    }

    return plane + hitDots + criticalZones + `
    <text x="160" y="300"
          font-family="${font}" font-weight="700" font-size="22"
          letter-spacing="2" fill="${p.muted}">IMPACTS RELEVÉS</text>
    <text x="160" y="328"
          font-family="${font}" font-size="20"
          letter-spacing="1.5" fill="${p.muted}" opacity="0.8">sur les avions rentrés</text>
    <text x="1040" y="300" text-anchor="end"
          font-family="${font}" font-weight="700" font-size="22"
          letter-spacing="2" fill="${p.gold}">LÀ OÙ IL FAUT BLINDER</text>
    <text x="1040" y="328" text-anchor="end"
          font-family="${font}" font-size="20"
          letter-spacing="1.5" fill="${p.gold}" opacity="0.8">touchés ici, ils ne rentraient pas</text>`;
  },
};
