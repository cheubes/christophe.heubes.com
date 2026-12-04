module.exports = {
  id:          'loi-miller-en',
  title:       "Miller's Law",
  category:    'Psychology & Behavior',
  tagline:     "Working memory can only hold a handful of items at once.",
  description: "Idea drawn from George Miller's 1956 article: immediate memory is limited to a few chunks of information, and grouping information into chunks lets us hold more of it.",

  render(ctx) {
    const { palette: p, font } = ctx;

    const label = (x, y, text, color, size, weight, anchor = 'start') =>
      `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-weight="${weight}" font-size="${size}" letter-spacing="2" fill="${color}">${text}</text>`;

    const digits = '5551234567'.split('');
    const groups = [3, 3, 4];
    const x0 = 170;
    const right = 1035;

    // Ten separate digits to hold in mind
    let separate = '';
    const step = (right - x0 + 16) / digits.length;
    digits.forEach((digit, i) => {
      const x = x0 + i * step;
      separate += `<rect x="${x.toFixed(1)}" y="400" width="${(step - 16).toFixed(1)}" height="90" rx="8" fill="none" stroke="${p.muted}" stroke-width="2.5"/>`;
      separate += label((x + (step - 16) / 2).toFixed(1), 462, digit, p.text, 34, 700, 'middle');
    });

    // The same digits, grouped into a few chunks
    let chunks = '';
    const gap = 16;
    const chunkWidth = (right - x0 - gap * (groups.length - 1)) / groups.length;
    let position = 0;
    groups.forEach((size, i) => {
      const x = x0 + i * (chunkWidth + gap);
      chunks += `<rect x="${x.toFixed(1)}" y="640" width="${chunkWidth.toFixed(1)}" height="90" rx="12" fill="none" stroke="${p.gold}" stroke-width="4"/>`;
      chunks += label((x + chunkWidth / 2).toFixed(1), 702, digits.slice(position, position + size).join(''), p.gold, 38, 700, 'middle');
      position += size;
    });

    return `
    ${separate}
    ${chunks}
    ${label(x0, 370, 'TEN DIGITS', p.muted, 15, 500)}
    ${label(x0, 610, 'THREE CHUNKS', p.gold, 15, 500)}
    ${label(600, 830, 'you don\'t remember more digits, you remember fewer chunks', p.text, 16, 400, 'middle')}`;
  },
};
