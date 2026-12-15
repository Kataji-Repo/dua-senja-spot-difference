// Scene 1: Warung Kopi Senja, a coffee stall at dusk.
// Differences: sign word, roof stripe, shelf jar, lantern colour,
// wall clock, orange crate, cat tail.
import {
  PANEL_W, PANEL_H, rect, circle, ellipse, tri, poly, line, arc,
  roundRect, text, stars, lantern, stringLights, tree, person, cat,
} from './common.js';

export function paintWarung(ctx, alt) {
  // Dusk sky in flat bands, sun sinking behind the rooftops.
  rect(ctx, 0, 0, PANEL_W, PANEL_H, '#f2a65a');
  rect(ctx, 0, 0, PANEL_W, 120, '#e2703a');
  rect(ctx, 0, 0, PANEL_W, 58, '#8c4a63');
  stars(ctx, 11, 26, 52);
  circle(ctx, 512, 96, 34, '#ffd97a');
  circle(ctx, 512, 96, 44, 'rgba(255,217,122,0.25)');

  // Rooftop silhouettes.
  poly(ctx, [[0, 190], [0, 128], [70, 104], [140, 128], [140, 190]], '#5d3a52');
  poly(ctx, [[430, 196], [430, 140], [505, 116], [580, 140], [596, 132], [596, 196]], '#53334b');
  for (const [x, y] of [[34, 146], [86, 158], [468, 156], [532, 164]]) {
    rect(ctx, x, y, 16, 20, '#ffd97a');
    line(ctx, x + 8, y, x + 8, y + 20, '#5d3a52', 2);
  }

  // Ground: packed earth with a woven mat in front of the stall.
  rect(ctx, 0, 356, PANEL_W, PANEL_H - 356, '#7a4a2b');
  rect(ctx, 0, 356, PANEL_W, 10, '#96603a');
  for (let i = 0; i < 9; i++) rect(ctx, 60 + i * 56, 414, 44, 8, i % 2 ? '#b57748' : '#a0683c');
  ellipse(ctx, 300, 446, 250, 16, 'rgba(0,0,0,0.18)');

  // String lights across the top.
  stringLights(ctx, 18, 44, 578, 40, 52, 13, ['#ffd97a', '#ff8c66', '#7fd1c0', '#ffd97a']);

  // The stall: posts, counter, back shelf.
  rect(ctx, 96, 196, 12, 168, '#5b3a1e');
  rect(ctx, 372, 196, 12, 168, '#5b3a1e');
  rect(ctx, 108, 216, 264, 148, '#8a5a33');
  rect(ctx, 108, 216, 264, 148, 'rgba(255,190,110,0.16)');
  for (let i = 0; i < 6; i++) line(ctx, 108, 240 + i * 24, 372, 240 + i * 24, 'rgba(70,40,16,0.35)', 2);
  rect(ctx, 88, 318, 304, 16, '#6e4525');
  rect(ctx, 88, 334, 304, 30, '#7d502c');
  for (let i = 0; i < 8; i++) line(ctx, 104 + i * 38, 334, 104 + i * 38, 364, 'rgba(70,40,16,0.4)', 3);

  // Shelf of jars. One jar is missing in the twin.
  rect(ctx, 126, 262, 150, 7, '#5b3a1e');
  const jarColors = ['#d64533', '#e9b44c', '#4f9d8f', '#e2703a', '#7a5fa0', '#c95d7b'];
  jarColors.forEach((c, i) => {
    if (alt.has('jar') && i === 3) return;
    const x = 140 + i * 24;
    roundRect(ctx, x, 236, 17, 26, 4, c);
    rect(ctx, x + 2, 231, 13, 6, '#3a2c20');
    rect(ctx, x + 3, 244, 5, 12, 'rgba(255,255,255,0.45)');
  });
  // Cups and a kettle on the counter.
  for (let i = 0; i < 4; i++) {
    roundRect(ctx, 300 + i * 22, 302, 15, 13, 3, ['#f3e9d2', '#7fd1c0', '#f3e9d2', '#e9b44c'][i]);
    arc(ctx, 315 + i * 22, 308, 5, -1.2, 1.2, '#3a2c20', 2);
  }
  ellipse(ctx, 150, 306, 24, 14, '#33404f');
  arc(ctx, 150, 298, 15, Math.PI, Math.PI * 2, '#33404f', 5);
  poly(ctx, [[170, 300], [188, 290], [172, 312]], '#33404f');
  arc(ctx, 196, 282, 7, Math.PI * 0.2, Math.PI * 1.1, 'rgba(255,255,255,0.8)', 3);
  arc(ctx, 204, 266, 9, Math.PI * 0.2, Math.PI * 1.1, 'rgba(255,255,255,0.55)', 3);

  // Cook behind the counter, ladle raised.
  person(ctx, 238, 322, 1.05, '#17616b');
  line(ctx, 258, 282, 282, 256, '#c98a5a', 6);
  line(ctx, 282, 256, 292, 238, '#d9d9d9', 3);
  circle(ctx, 294, 234, 6, '#d9d9d9');
  rect(ctx, 222, 226, 32, 9, '#d64533');

  // Roof with stripes; the middle stripe changes colour in the twin.
  poly(ctx, [[64, 202], [112, 140], [368, 140], [416, 202]], '#b03a2e');
  const stripes = ['#d64533', '#e2703a', '#e9b44c', '#d64533', '#e2703a'];
  stripes.forEach((c, i) => {
    const x0 = 112 + i * 51.2;
    const color = alt.has('roof') && i === 2 ? '#17616b' : c;
    poly(ctx, [[x0, 140], [x0 + 51.2, 140], [x0 + 51.2 + (i - 2) * 9.6, 202], [x0 + (i - 2) * 9.6, 202]], color);
  });
  rect(ctx, 58, 198, 364, 10, '#7d2a20');

  // Sign board on the roof. The last word changes in the twin.
  roundRect(ctx, 148, 92, 184, 44, 8, '#f3e9d2');
  roundRect(ctx, 154, 98, 172, 32, 6, '#17616b');
  text(ctx, alt.has('sign') ? 'KOPI PAGI' : 'KOPI SENJA', 240, 115, 25, '#f3e9d2');
  line(ctx, 176, 136, 176, 146, '#5b3a1e', 4);
  line(ctx, 304, 136, 304, 146, '#5b3a1e', 4);

  // Hanging lanterns; the left one changes colour in the twin.
  line(ctx, 118, 208, 118, 228, '#3a2c20', 2.5);
  lantern(ctx, 118, 248, 17, alt.has('lantern') ? '#2a9d8f' : '#d64533');
  line(ctx, 362, 208, 362, 228, '#3a2c20', 2.5);
  lantern(ctx, 362, 248, 17, '#e9b44c');

  // Wall clock beside the shelf; its hands move in the twin.
  circle(ctx, 330, 238, 19, '#f3e9d2');
  arc(ctx, 330, 238, 19, 0, Math.PI * 2, '#3a2c20', 3.5);
  if (alt.has('clock')) {
    line(ctx, 330, 238, 330, 224, '#22303c', 3.5);
    line(ctx, 330, 238, 342, 244, '#22303c', 3);
  } else {
    line(ctx, 330, 238, 320, 228, '#22303c', 3.5);
    line(ctx, 330, 238, 340, 230, '#22303c', 3);
  }
  circle(ctx, 330, 238, 2.6, '#d64533');

  // Menu chalkboard leaning on the counter.
  poly(ctx, [[404, 300], [452, 292], [456, 366], [408, 372]], '#22303c');
  poly(ctx, [[409, 306], [447, 299], [450, 360], [413, 365]], '#2e4a44');
  text(ctx, 'MENU', 429, 314, 13, '#f3e9d2');
  for (let i = 0; i < 3; i++) line(ctx, 416, 328 + i * 12, 444, 326 + i * 12, 'rgba(243,233,210,0.75)', 2.5);

  // Table, stools and a customer on the right.
  ellipse(ctx, 512, 352, 52, 12, '#6e4525');
  rect(ctx, 506, 352, 10, 44, '#5b3a1e');
  roundRect(ctx, 486, 330, 16, 14, 3, '#f3e9d2');
  roundRect(ctx, 524, 330, 16, 14, 3, '#d64533');
  arc(ctx, 492, 320, 6, Math.PI * 0.2, Math.PI * 1.1, 'rgba(255,255,255,0.8)', 2.5);
  rect(ctx, 452, 372, 34, 10, '#8a5a33');
  rect(ctx, 458, 382, 7, 24, '#5b3a1e');
  rect(ctx, 474, 382, 7, 24, '#5b3a1e');
  rect(ctx, 540, 372, 34, 10, '#8a5a33');
  rect(ctx, 546, 382, 7, 24, '#5b3a1e');
  rect(ctx, 562, 382, 7, 24, '#5b3a1e');
  person(ctx, 486, 406, 0.95, '#e9b44c');

  // Crate of oranges; one orange is gone in the twin.
  poly(ctx, [[28, 392], [96, 392], [90, 430], [34, 430]], '#96603a');
  for (let i = 0; i < 3; i++) line(ctx, 32, 404 + i * 10, 93, 404 + i * 10, 'rgba(70,40,16,0.45)', 3);
  const oranges = [[44, 386], [64, 382], [82, 386], [54, 372], [74, 372]];
  oranges.forEach(([x, y], i) => {
    if (alt.has('orange') && i === 3) return;
    circle(ctx, x, y, 11, '#f08c2e');
    ellipse(ctx, x + 4, y - 10, 6, 3, '#4f9d5a', -0.5);
  });

  // Tree and a parked bicycle silhouette at the far right.
  tree(ctx, 566, 356, 0.9, '#3f6b4f');
  arc(ctx, 520, 432, 17, 0, Math.PI * 2, '#22303c', 3.5);
  arc(ctx, 568, 432, 17, 0, Math.PI * 2, '#22303c', 3.5);
  line(ctx, 520, 432, 542, 404, '#22303c', 3.5);
  line(ctx, 542, 404, 568, 432, '#22303c', 3.5);
  line(ctx, 542, 404, 538, 432, '#22303c', 3.5);
  line(ctx, 530, 400, 552, 400, '#22303c', 4);

  // The stall cat, tail up in one panel and down in the twin.
  cat(ctx, 196, 430, 1.15, '#3a3a44', !alt.has('cat'));
  ellipse(ctx, 196, 442, 34, 6, 'rgba(0,0,0,0.25)');
}
