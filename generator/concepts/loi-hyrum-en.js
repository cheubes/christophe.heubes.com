'use strict';

module.exports = {
  id:          'loi-hyrum-en',
  title:       "Hyrum's Law",
  category:    'Engineering & Technology',
  tagline:     "With enough users, every observable behavior becomes a dependency.",
  description: "Observation by Google engineer Hyrum Wright: whatever an interface's documentation promises, its users end up depending on everything it lets them observe.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const label = (x, y, text, color, size, weight) =>
      `<text x="${x}" y="${y}" text-anchor="middle" font-family="${font}" font-weight="${weight}" font-size="${size}" letter-spacing="2" fill="${color}">${text}</text>`;
    const coat = (x, y, color) =>
      `<path d="M${x},${y} l-36,26 l-10,120 l92,0 l-10,-120 Z" fill="${color}"/><circle cx="${x}" cy="${y}" r="5" fill="${color}"/>`;

    const floor = 880;

    // The one hook meant for coats
    const hook = `
    <rect x="200" y="320" width="16" height="16" rx="3" fill="${p.gold}"/>
    <path d="M216,328 q20,0 20,20" fill="none" stroke="${p.gold}" stroke-width="5" stroke-linecap="round"/>
    ${coat(236, 352, p.gold)}`;

    // Everything else in the room that can hold a coat: a door handle, a floor lamp, a chair
    const door = `
    <rect x="420" y="300" width="200" height="${floor - 300}" fill="none" stroke="${p.muted}" stroke-width="3"/>
    <circle cx="590" cy="600" r="9" fill="${p.muted}"/>
    ${coat(590, 610, p.text)}`;
    const lamp = `
    <line x1="820" y1="${floor}" x2="820" y2="420" stroke="${p.muted}" stroke-width="4"/>
    <path d="M760,420 L880,420 L850,340 L790,340 Z" fill="none" stroke="${p.muted}" stroke-width="3"/>
    ${coat(820, 520, p.text)}`;
    const chair = `
    <path d="M940,${floor} L940,720 L1020,720 L1020,${floor} M940,720 L940,600" fill="none" stroke="${p.muted}" stroke-width="4"/>
    ${coat(940, 600, p.text)}`;

    return `
    <line x1="140" y1="${floor}" x2="1060" y2="${floor}" stroke="${p.muted}" stroke-width="2"/>
    ${hook}
    ${door}
    ${lamp}
    ${chair}
    ${label(236, 300, 'THE COAT HOOK', p.gold, 15, 500)}
    ${label(600, 960, 'anything that can hold a coat holds one', p.muted, 16, 400)}`;
  },
};
