'use strict';

module.exports = {
  id:          'loi-kerr',
  title:       "Loi de Kerr",
  category:    'Économie & Incitations',
  tagline:     "On récompense A, on espère B, et on obtient A.",
  description: "Principe tiré de l'article de Steven Kerr (1975) : quand le système de récompense pousse vers un comportement, il est vain d'en espérer un autre.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const label = (x, y, text, color, size, weight) =>
      `<text x="${x}" y="${y}" text-anchor="middle" font-family="${font}" font-weight="${weight}" font-size="${size}" letter-spacing="2" fill="${color}">${text}</text>`;

    // A compass whose north is what we hope for
    const cx = 480;
    const cy = 600;
    const radius = 230;
    let compass = `<circle cx="${cx}" cy="${cy}" r="${radius}" fill="none" stroke="${p.muted}" stroke-width="4"/>`;
    for (let i = 0; i < 24; i++) {
      const angle = i * Math.PI / 12;
      const inner = i % 6 === 0 ? radius - 30 : radius - 16;
      compass += `<line x1="${(cx + Math.cos(angle) * inner).toFixed(1)}" y1="${(cy + Math.sin(angle) * inner).toFixed(1)}" x2="${(cx + Math.cos(angle) * (radius - 6)).toFixed(1)}" y2="${(cy + Math.sin(angle) * (radius - 6)).toFixed(1)}" stroke="${p.muted}" stroke-width="3"/>`;
    }
    compass += label(cx, cy - radius + 64, 'B', p.text, 30, 700);
    compass += `<line x1="${cx}" y1="${cy - radius + 76}" x2="${cx}" y2="${cy - 20}" stroke="${p.text}" stroke-width="2" stroke-dasharray="5 7"/>`;

    // The needle, pulled away from north by the magnet
    const needleAngle = -0.12;
    const tip = [cx + Math.cos(needleAngle) * (radius - 44), cy + Math.sin(needleAngle) * (radius - 44)];
    const tail = [cx - Math.cos(needleAngle) * (radius - 80), cy - Math.sin(needleAngle) * (radius - 80)];
    const side = [-Math.sin(needleAngle) * 15, Math.cos(needleAngle) * 15];
    const needle = `
    <polygon points="${tip[0].toFixed(1)},${tip[1].toFixed(1)} ${(cx + side[0]).toFixed(1)},${(cy + side[1]).toFixed(1)} ${(cx - side[0]).toFixed(1)},${(cy - side[1]).toFixed(1)}" fill="${p.gold}"/>
    <polygon points="${tail[0].toFixed(1)},${tail[1].toFixed(1)} ${(cx + side[0]).toFixed(1)},${(cy + side[1]).toFixed(1)} ${(cx - side[0]).toFixed(1)},${(cy - side[1]).toFixed(1)}" fill="${p.muted}"/>
    <circle cx="${cx}" cy="${cy}" r="11" fill="${p.text}"/>`;

    // A horseshoe magnet: what we reward
    const mx = 960;
    const my = 590;
    const bend = 77;
    const arm = 88;
    const thickness = 37;
    const magnet = `
    <path d="M${mx - arm},${my - bend} L${mx},${my - bend} A${bend},${bend} 0 0 1 ${mx},${my + bend} L${mx - arm},${my + bend}" fill="none" stroke="${p.gold}" stroke-width="${thickness}"/>
    <rect x="${mx - arm - 33}" y="${my - bend - thickness / 2}" width="33" height="${thickness}" fill="${p.text}"/>
    <rect x="${mx - arm - 33}" y="${my + bend - thickness / 2}" width="33" height="${thickness}" fill="${p.text}"/>`;

    return `
    ${compass}
    ${needle}
    ${magnet}
    ${label(930, 470, 'A', p.gold, 30, 700)}
    ${label(cx, 890, 'LE NORD : CE QU\'ON ESPÈRE', p.text, 22, 500)}
    ${label(930, 760, 'L\'AIMANT : CE QU\'ON', p.gold, 22, 500)}
    ${label(930, 790, 'RÉCOMPENSE', p.gold, 22, 500)}`;
  },
};
