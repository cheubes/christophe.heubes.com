'use strict';

module.exports = {
  id:          'effet-cobra-en',
  title:       'Cobra Effect',
  category:    'Economics & Incentives',
  tagline:     "An incentive designed to solve a problem ends up making it worse.",
  description: "Phenomenon whereby an incentive produces the opposite of the intended effect, named after an anecdote from colonial India.",

  render(ctx) {
    const { palette: p, font } = ctx;

    // The incentive starts as an arrow toward the goal, turns around and becomes a cobra
    const body = 'M200,700 L700,700 C860,700 930,600 880,500 C840,420 720,420 640,470 C560,520 500,500 450,470';

    return `
    <circle cx="1000" cy="700" r="50" fill="none" stroke="${p.muted}" stroke-width="2" opacity="0.7"/>
    <circle cx="1000" cy="700" r="28" fill="none" stroke="${p.muted}" stroke-width="2" opacity="0.7"/>
    <circle cx="1000" cy="700" r="7" fill="${p.muted}" opacity="0.7"/>
    <text x="1040" y="800" text-anchor="end"
          font-family="${font}" font-weight="700" font-size="19"
          letter-spacing="2" fill="${p.muted}">THE GOAL</text>
    <text x="1040" y="828" text-anchor="end"
          font-family="${font}" font-size="16"
          letter-spacing="1.5" fill="${p.muted}" opacity="0.8">fewer cobras</text>
    <path d="${body}" fill="none" stroke="${p.gold}" stroke-width="16"
          stroke-linecap="round" stroke-linejoin="round"/>
    <ellipse cx="440" cy="462" rx="30" ry="50" fill="${p.gold}"/>
    <ellipse cx="380" cy="455" rx="48" ry="24" fill="${p.gold}"/>
    <circle cx="360" cy="446" r="5" fill="${p.bg}"/>
    <path d="M334,458 l-30,-8 m30,8 l-30,6" fill="none"
          stroke="${p.gold}" stroke-width="3" stroke-linecap="round"/>
    <text x="200" y="760"
          font-family="${font}" font-weight="700" font-size="19"
          letter-spacing="2" fill="${p.text}">THE BOUNTY</text>
    <text x="200" y="788"
          font-family="${font}" font-size="16"
          letter-spacing="1.5" fill="${p.text}" opacity="0.8">a dead cobra, a reward</text>
    <text x="200" y="330"
          font-family="${font}" font-weight="700" font-size="19"
          letter-spacing="2" fill="${p.gold}">THE RESULT</text>
    <text x="200" y="358"
          font-family="${font}" font-size="16"
          letter-spacing="1.5" fill="${p.gold}" opacity="0.8">more cobras than before</text>`;
  },
};
