module.exports = {
  id:          'marteau-maslow',
  title:       "Marteau de Maslow",
  category:    'Biais & Heuristiques',
  tagline:     "Quand on n'a qu'un marteau, tout ressemble à un clou.",
  description: "Idée formulée par Abraham Kaplan (1964) puis par Abraham Maslow (1966) : quand on maîtrise un outil, on tend à voir chaque problème comme fait pour lui, même quand il ne l'est pas.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const label = (x, y, t, color, size, weight, anchor = 'middle') =>
      `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-weight="${weight}" font-size="${size}" letter-spacing="2" fill="${color}">${t}</text>`;
    const place = (x, y, s, body, rot = 0) =>
      `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${body}</g>`;

    const hammer = (col) => `
      <rect x="-8" y="-20" width="16" height="190" rx="5" fill="${col}"/>
      <path d="M-62,-58 L46,-58 L62,-48 L62,-12 L46,-2 L-62,-2 Z" fill="${col}"/>`;
    const nail = (col) => `
      <rect x="-16" y="-60" width="32" height="10" rx="2" fill="${col}"/>
      <rect x="-4" y="-50" width="8" height="88" fill="${col}"/>
      <path d="M-4,38 L4,38 L0,58 Z" fill="${col}"/>`;
    const screw = (col) => `
      <circle cx="0" cy="-46" r="16" fill="${col}"/>
      <line x1="-11" y1="-46" x2="11" y2="-46" stroke="${p.bg}" stroke-width="4"/>
      <rect x="-5" y="-30" width="10" height="74" fill="${col}"/>
      ${[-22, -10, 2, 14, 26, 38].map(d => `<line x1="-11" y1="${d}" x2="11" y2="${d + 6}" stroke="${col}" stroke-width="3"/>`).join('')}
      <path d="M-5,44 L5,44 L0,58 Z" fill="${col}"/>`;
    const nut = (col) => {
      const pts = [...Array(6)].map((_, i) => {
        const a = Math.PI / 6 + i * Math.PI / 3;
        return `${(44 * Math.cos(a)).toFixed(1)},${(44 * Math.sin(a)).toFixed(1)}`;
      }).join(' ');
      return `<polygon points="${pts}" fill="${col}"/><circle cx="0" cy="0" r="18" fill="${p.bg}"/>`;
    };
    const bulb = (col) => `
      <circle cx="0" cy="-20" r="38" fill="none" stroke="${col}" stroke-width="5"/>
      <path d="M-10,-24 L0,-6 L10,-24" fill="none" stroke="${col}" stroke-width="3"/>
      <rect x="-18" y="18" width="36" height="16" rx="3" fill="${col}"/>
      <rect x="-13" y="36" width="26" height="10" rx="3" fill="${col}"/>`;

    const XS = [330, 540, 750, 960];
    const TOP = 400;
    const BENCH = 760;

    // Before: four distinct objects
    const before = [nail(p.gold), screw(p.text), nut(p.text), bulb(p.text)]
      .map((o, i) => place(XS[i], TOP, 1, o)).join('');

    // The same operation applied to each of them
    const strikes = XS.map(x => `
      <line x1="${x}" y1="${TOP + 100}" x2="${x}" y2="${BENCH - 150}" stroke="${p.gold}" stroke-width="2"/>
      <path d="M${x - 8},${BENCH - 160} L${x},${BENCH - 145} L${x + 8},${BENCH - 160}" fill="none" stroke="${p.gold}" stroke-width="2"/>`).join('');

    // After: only the nail comes out right
    const after = `
      <rect x="${XS[0] - 22}" y="${BENCH - 12}" width="44" height="12" rx="2" fill="${p.gold}"/>
      <g transform="translate(${XS[1]} ${BENCH - 58})">
        <circle cx="0" cy="0" r="16" fill="${p.muted}"/>
        <line x1="-11" y1="0" x2="11" y2="0" stroke="${p.bg}" stroke-width="4"/>
        <path d="M0,16 L0,34 Q4,52 30,58" fill="none" stroke="${p.muted}" stroke-width="10"/>
      </g>
      <g transform="translate(${XS[2]} ${BENCH - 22}) scale(1.25 0.5)">${nut(p.muted)}</g>
      <g transform="translate(${XS[3]} ${BENCH})">
        <rect x="-18" y="-36" width="36" height="16" rx="3" fill="${p.muted}"/>
        <rect x="-13" y="-20" width="26" height="10" rx="3" fill="${p.muted}"/>
        <path d="M-20,-36 L-28,-60 L-14,-52 L-6,-76 M20,-36 L30,-58 L14,-50 L10,-70" fill="none" stroke="${p.muted}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M-60,-6 L-48,-14 L-40,-4 M48,-8 L58,-16 L66,-6" fill="none" stroke="${p.muted}" stroke-width="3"/>
      </g>`;

    const names = ['CLOU',  'VIS',  'ÉCROU',  'AMPOULE'];
    const fates = ['enfoncé',  'tordue',  'écrasé',  'brisée'];
    const legend = XS.map((x, i) => {
      const col = i === 0 ? p.gold : p.muted;
      return label(x, 830, names[i], col, 22, 700) + label(x, 870, fates[i], col, 20, 400);
    }).join('');

    return `
      ${label(150, TOP + 8, 'AVANT', p.muted, 22, 700, 'start')}
      ${label(150, BENCH - 30, 'APRÈS', p.muted, 22, 700, 'start')}
      ${before}
      <line x1="250" y1="${TOP + 70}" x2="1040" y2="${TOP + 70}" stroke="${p.muted}" stroke-width="1" opacity="0.4"/>
      ${strikes}
      ${place(170, TOP + 165, 0.6, hammer(p.gold), 90)}
      <line x1="250" y1="${BENCH}" x2="1040" y2="${BENCH}" stroke="${p.muted}" stroke-width="3"/>
      ${after}
      ${legend}`;
  },
};
