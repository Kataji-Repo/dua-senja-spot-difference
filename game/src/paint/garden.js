// Scene 3: Rumah Kaca Pagi, inside a botanical glasshouse.
// Differences: tulip colour, butterfly, snail, birdhouse roof,
// hanging pot, gardener hat, fountain droplet, sign arrow.
import {
  PANEL_W, PANEL_H, rect, circle, ellipse, tri, poly, line, arc,
  roundRect, text, seeded, tree, person, flag,
} from './common.js';

function flower(ctx, x, y, petal, scale = 1) {
  line(ctx, x, y, x, y - 22 * scale, '#3f7a4a', 3 * scale);
  ellipse(ctx, x - 7 * scale, y - 10 * scale, 7 * scale, 3.5 * scale, '#4f9d5a', -0.6);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    circle(ctx, x + Math.cos(a) * 6 * scale, y - 26 * scale + Math.sin(a) * 6 * scale, 5.5 * scale, petal);
  }
  circle(ctx, x, y - 26 * scale, 4 * scale, '#e9b44c');
}

function leafyPlant(ctx, x, y, scale, color) {
  for (let i = -2; i <= 2; i++) {
    ellipse(ctx, x + i * 13 * scale, y - 26 * scale - Math.abs(i) * -4 * scale, 9 * scale, 26 * scale, color, i * 0.42);
  }
  poly(ctx, [[x - 20 * scale, y], [x + 20 * scale, y], [x + 15 * scale, y + 26 * scale], [x - 15 * scale, y + 26 * scale]], '#b56545');
  rect(ctx, x - 22 * scale, y - 6 * scale, 44 * scale, 9 * scale, '#9c4f35');
}

export function paintGarden(ctx, alt) {
  // Glasshouse shell: pale sky through arched panes.
  rect(ctx, 0, 0, PANEL_W, PANEL_H, '#cfe8d8');
  rect(ctx, 0, 0, PANEL_W, 210, '#bfe0ea');
  circle(ctx, 84, 66, 30, '#fff3b0');
  for (let i = 0; i < 7; i++) {
    const x = 20 + i * 92;
    arc(ctx, 298, 330, 118 + i * 62, Math.PI, Math.PI * 2, 'rgba(70,110,110,0.5)', 3);
    line(ctx, x, 40, x, 330, 'rgba(70,110,110,0.35)', 2.5);
  }
  for (let i = 0; i < 4; i++) line(ctx, 0, 84 + i * 62, PANEL_W, 84 + i * 62, 'rgba(70,110,110,0.3)', 2.5);
  rect(ctx, 288, 18, 20, 44, '#5d7a72');
  circle(ctx, 298, 14, 12, '#5d7a72');

  // Hanging pots from the arch; one pot is missing in the twin.
  const hangers = [[96, 128], [196, 96], [398, 96], [498, 128]];
  hangers.forEach(([x, y], i) => {
    if (alt.has('pot') && i === 1) return;
    line(ctx, x, y - 52, x, y - 12, '#5d7a72', 2.5);
    poly(ctx, [[x - 20, y - 12], [x + 20, y - 12], [x + 14, y + 14], [x - 14, y + 14]], '#b56545');
    for (let j = -2; j <= 2; j++) {
      ellipse(ctx, x + j * 10, y - 24, 7, 16, j % 2 ? '#4f9d5a' : '#3f7a4a', j * 0.4);
    }
    circle(ctx, x - 8, y - 30, 4, '#e97aa8');
    circle(ctx, x + 10, y - 26, 4, '#e9b44c');
  });

  // Back hedge and two round trees.
  rect(ctx, 0, 286, PANEL_W, 66, '#5d9a68');
  const rnd = seeded(41);
  for (let i = 0; i < 60; i++) {
    circle(ctx, rnd() * PANEL_W, 292 + rnd() * 52, 7 + rnd() * 9, rnd() > 0.5 ? '#6fae78' : '#4f8a5c');
  }
  tree(ctx, 66, 330, 1.15, '#3f7a4a');
  tree(ctx, 532, 330, 1.15, '#3f7a4a');
  for (const [x, y] of [[48, 252], [84, 238], [514, 246], [550, 260]]) circle(ctx, x, y, 6, '#e2703a');

  // Fountain at the centre; a droplet arc appears in one panel only.
  ellipse(ctx, 298, 368, 86, 20, '#9fc6c9');
  ellipse(ctx, 298, 362, 86, 20, '#c7e3e6');
  ellipse(ctx, 298, 362, 64, 13, '#7fb8c4');
  rect(ctx, 290, 306, 16, 56, '#8aa8a0');
  ellipse(ctx, 298, 308, 34, 10, '#a8c4bc');
  circle(ctx, 298, 288, 13, '#8aa8a0');
  arc(ctx, 298, 306, 40, Math.PI * 1.15, Math.PI * 1.85, 'rgba(90,160,190,0.85)', 3.5);
  if (!alt.has('droplet')) {
    arc(ctx, 298, 318, 58, Math.PI * 1.2, Math.PI * 1.8, 'rgba(90,160,190,0.6)', 3);
    for (const x of [244, 352]) circle(ctx, x, 344, 4, '#7fb8c4');
  }
  for (const x of [268, 328]) circle(ctx, x, 352, 3.5, '#eaf6f8');

  // Stone path to the fountain.
  poly(ctx, [[252, 470], [276, 384], [320, 384], [348, 470]], '#e4d6b8');
  for (let i = 0; i < 4; i++) {
    ellipse(ctx, 298, 402 + i * 20, 20 + i * 5, 7, '#d3bf98');
  }

  // Flower beds left and right; one tulip changes colour in the twin.
  poly(ctx, [[0, 470], [0, 392], [238, 392], [252, 470]], '#6b4a2f');
  poly(ctx, [[596, 470], [596, 392], [360, 392], [348, 470]], '#6b4a2f');
  const bedColors = ['#e97aa8', '#e9b44c', '#d64533', '#9b7ec8', '#f08c2e', '#e97aa8'];
  for (let row = 0; row < 2; row++) {
    for (let i = 0; i < 6; i++) {
      const x = 34 + i * 38 + row * 16;
      const y = 432 + row * 30;
      const c = alt.has('tulip') && row === 0 && i === 2 ? '#3a86c8' : bedColors[(i + row) % 6];
      flower(ctx, x, y, c, 1);
      const x2 = 386 + i * 38 - row * 10;
      flower(ctx, x2, y, bedColors[(i + row + 3) % 6], 1);
    }
  }

  // Potted plants flanking the path.
  leafyPlant(ctx, 218, 408, 0.95, '#4f9d5a');
  leafyPlant(ctx, 382, 408, 0.95, '#3f7a4a');

  // Birdhouse on a pole; its roof colour changes in the twin.
  line(ctx, 150, 392, 150, 318, '#5b3a1e', 6);
  roundRect(ctx, 126, 272, 48, 48, 5, '#e9b44c');
  tri(ctx, 118, 276, 150, 244, 182, 276, alt.has('birdhouse') ? '#17616b' : '#d64533');
  circle(ctx, 150, 292, 10, '#3a2c20');
  line(ctx, 138, 312, 162, 312, '#5b3a1e', 4);
  circle(ctx, 150, 306, 5, '#7fb8c4');

  // Gardener with a watering can; the hat colour changes in the twin.
  person(ctx, 452, 414, 1.0, '#4f9d5a');
  ellipse(ctx, 452, 332, 24, 7, alt.has('hat') ? '#d64533' : '#e9b44c');
  arc(ctx, 452, 332, 14, Math.PI, Math.PI * 2, alt.has('hat') ? '#d64533' : '#e9b44c', 9);
  poly(ctx, [[478, 384], [506, 384], [502, 408], [482, 408]], '#3a86c8');
  line(ctx, 478, 390, 460, 376, '#3a86c8', 6);
  arc(ctx, 492, 384, 12, Math.PI, Math.PI * 2, '#2c6aa0', 4);
  for (let i = 0; i < 4; i++) line(ctx, 458 - i * 3, 380 + i * 2, 452 - i * 4, 398 + i * 3, 'rgba(90,160,190,0.8)', 2);

  // Wooden sign; its arrow points the other way in the twin.
  line(ctx, 96, 470, 96, 410, '#5b3a1e', 7);
  roundRect(ctx, 52, 382, 92, 32, 6, '#8a5a33');
  text(ctx, 'ANGGREK', 98, 398, 15, '#f3e9d2');
  flag(ctx, alt.has('sign') ? 56 : 140, 362, 20, 15, '#d64533', alt.has('sign'));
  line(ctx, 96, 382, 96, 370, '#5b3a1e', 4);

  // Butterfly over the left bed; its wing colour changes in the twin.
  const wing = alt.has('butterfly') ? '#3a86c8' : '#e97aa8';
  ellipse(ctx, 179, 337, 13, 8, wing, -0.6);
  ellipse(ctx, 201, 337, 13, 8, wing, 0.6);
  ellipse(ctx, 183, 350, 10, 6.5, wing, 0.5);
  ellipse(ctx, 197, 350, 10, 6.5, wing, -0.5);
  circle(ctx, 176, 335, 3, '#f3e9d2');
  circle(ctx, 204, 335, 3, '#f3e9d2');
  ellipse(ctx, 190, 344, 4, 13, '#3a2c20');
  arc(ctx, 190, 330, 9, Math.PI * 1.1, Math.PI * 1.6, '#3a2c20', 2);
  arc(ctx, 190, 330, 9, Math.PI * 1.4, Math.PI * 1.9, '#3a2c20', 2);

  // A snail on the big leaf by the path; gone in the twin.
  ellipse(ctx, 246, 452, 30, 11, '#4f9d5a', -0.25);
  if (!alt.has('snail')) {
    circle(ctx, 240, 438, 11, '#e2703a');
    arc(ctx, 240, 438, 7, 0, Math.PI * 1.7, '#b03a2e', 3);
    arc(ctx, 240, 438, 3.5, 0, Math.PI * 1.7, '#7d2a20', 2.5);
    ellipse(ctx, 256, 446, 13, 6, '#e8c9a0');
    line(ctx, 266, 442, 272, 430, '#e8c9a0', 3);
    circle(ctx, 273, 428, 3, '#3a2c20');
  }

  // Bees drifting over the right bed.
  for (const [x, y] of [[420, 356], [500, 338], [548, 368]]) {
    ellipse(ctx, x, y, 9, 6.5, '#e9b44c');
    line(ctx, x - 2, y - 6, x - 2, y + 6, '#3a2c20', 3);
    line(ctx, x + 3, y - 6, x + 3, y + 6, '#3a2c20', 3);
    ellipse(ctx, x - 1, y - 9, 7, 4, 'rgba(255,255,255,0.8)', -0.4);
  }
}
