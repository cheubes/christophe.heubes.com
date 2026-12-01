'use strict';

module.exports = {
  id:          'fenetre-overton',
  title:       "Fenêtre d'Overton",
  category:    'Économie & Incitations',
  tagline:     "Le champ des idées acceptables n'est pas fixe : il se déplace.",
  description: "Modèle de Joseph Overton : à un moment donné, seule une partie des politiques envisageables est jugée acceptable par l'opinion. Les élus suivent cette fenêtre plus qu'ils ne la déplacent.",

  render(ctx) {
    const { palette: p, font } = ctx;

    // Degrees of acceptance, symmetric around the policy in force
    const degrees = ['POLITIQUE EN VIGUEUR', 'POPULAIRE', 'RAISONNABLE', 'ACCEPTABLE', 'RADICAL', 'IMPENSABLE'];
    const levels = [...degrees.slice().reverse(), ...degrees.slice(1)];
    const top = 290, rowH = 52, x = 400, width = 400;
    const window = [2, 8], previousWindow = [0, 6];
    const policy = degrees[0];

    let rows = '';
    levels.forEach((text, i) => {
      const y = top + i * rowH;
      const inside = i >= window[0] && i <= window[1];
      const color = inside ? (text === policy ? p.gold : p.text) : p.muted;
      rows += `
    <rect x="${x}" y="${y}" width="${width}" height="${rowH - 4}" rx="3" fill="${inside ? p.gold : p.muted}" fill-opacity="${inside ? 0.12 : 0.06}"/>
    <text x="600" y="${y + rowH / 2 + 4}" text-anchor="middle" font-family="${font}" font-weight="${text === policy ? 700 : 500}" font-size="15" letter-spacing="2" fill="${color}">${text}</text>`;
    });

    const frame = ([first, last], color, width_, dashed) => `
    <rect x="${x - 14}" y="${top + first * rowH - 10}" width="${width + 28}" height="${(last - first + 1) * rowH + 16}" rx="8" fill="none" stroke="${color}" stroke-width="${width_}"${dashed ? ' stroke-dasharray="8 7"' : ''}/>`;

    const arrowX = x + width + 60;
    return `${rows}${frame(previousWindow, p.muted, 2.5, true)}${frame(window, p.gold, 5, false)}
    <path d="M${arrowX},${top + 3 * rowH} L${arrowX},${top + 5 * rowH}" stroke="${p.muted}" stroke-width="3"/>
    <path d="M${arrowX - 10},${top + 5 * rowH - 14} L${arrowX},${top + 5 * rowH + 2} L${arrowX + 10},${top + 5 * rowH - 14}" fill="none" stroke="${p.muted}" stroke-width="3"/>`;
  },
};
