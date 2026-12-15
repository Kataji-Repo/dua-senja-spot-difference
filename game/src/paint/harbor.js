// Scene 2: Pelabuhan Fajar, fishing boats at first light.
// Differences: sail stripe, lighthouse lamp, missing gull, boat flag,
// hull stripe, buoy colour, hanging fish, dock lantern.
import {
  PANEL_W, PANEL_H, rect, circle, ellipse, tri, poly, line, arc,
  roundRect, text, seeded, lantern, person, bird, cloud, flag,
} from './common.js';

function boat(ctx, x, y, scale, hull, sail, alt) {
  // Hull with a painted stripe; the stripe colour is a difference.
  poly(ctx, [
    [x - 86 * scale, y], [x + 86 * scale, y],
    [x + 62 * scale, y + 34 * scale], [x - 58 * scale, y + 34 * scale],
  ], hull);
  poly(ctx, [
    [x - 80 * scale, y + 9 * scale], [x + 80 * scale, y + 9 * scale],
    [x + 74 * scale, y + 18 * scale], [x - 74 * scale, y + 18 * scale],
  ], alt.has('hull') ? '#e9b44c' : '#f3e9d2');
  rect(ctx, x - 88 * scale, y - 7 * scale, 176 * scale, 9 * scale, '#5b3a1e');
  // Mast, boom and sail with one bold stripe.
  line(ctx, x, y - 6 * scale, x, y - 158 * scale, '#5b3a1e', 5 * scale);
  line(ctx, x, y - 14 * scale, x + 74 * scale, y - 26 * scale, '#5b3a1e', 4 * scale);
  poly(ctx, [[x + 5 * scale, y - 152 * scale], [x + 5 * scale, y - 20 * scale], [x + 72 * scale, y - 28 * scale]], sail);
  poly(ctx, [
    [x + 5 * scale, y - 108 * scale], [x + 5 * scale, y - 84 * scale],
    [x + 36 * scale, y - 88 * scale], [x + 25 * scale, y - 108 * scale],
  ], alt.has('sail') ? '#17616b' : '#d64533');
  poly(ctx, [[x - 5 * scale, y - 146 * scale], [x - 5 * scale, y - 22 * scale], [x - 58 * scale, y - 22 * scale]], '#f3e9d2');
  // Flag at the masthead flips colour in the twin.
  flag(ctx, x, y - 160 * scale, 30 * scale, 15 * scale, alt.has('flag') ? '#e9b44c' : '#d64533');
  // Crates and a coiled rope on deck.
  rect(ctx, x - 52 * scale, y - 26 * scale, 30 * scale, 20 * scale, '#96603a');
  rect(ctx, x - 46 * scale, y - 42 * scale, 24 * scale, 17 * scale, '#a0683c');
  arc(ctx, x + 34 * scale, y - 14 * scale, 12 * scale, 0, Math.PI * 2, '#c9a86a', 4 * scale);
  arc(ctx, x + 34 * scale, y - 14 * scale, 6 * scale, 0, Math.PI * 2, '#c9a86a', 3 * scale);
}

export function paintHarbor(ctx, alt) {
  // Dawn sky and a low sun.
  rect(ctx, 0, 0, PANEL_W, PANEL_H, '#f7d9a8');
  rect(ctx, 0, 0, PANEL_W, 150, '#f2b880');
  rect(ctx, 0, 0, PANEL_W, 74, '#d98a7e');
  circle(ctx, 128, 196, 40, '#fff0c0');
  circle(ctx, 128, 196, 58, 'rgba(255,240,192,0.35)');
  cloud(ctx, 330, 62, 1.1, 'rgba(255,238,214,0.9)');
  cloud(ctx, 96, 92, 0.8, 'rgba(255,238,214,0.75)');
  cloud(ctx, 486, 118, 0.7, 'rgba(255,238,214,0.7)');

  // Gulls; one of the flock is missing in the twin.
  const gulls = [[210, 84], [258, 64], [306, 92], [372, 58], [430, 84], [168, 118]];
  gulls.forEach(([x, y], i) => {
    if (alt.has('gull') && i === 3) return;
    bird(ctx, x, y, 1, '#5d4a52');
  });

  // Far headland.
  poly(ctx, [[0, 252], [0, 206], [90, 182], [196, 214], [250, 252]], '#7a6a7e');
  poly(ctx, [[0, 252], [60, 222], [150, 232], [250, 252]], '#66586e');

  // Sea with sparkle strokes.
  rect(ctx, 0, 250, PANEL_W, PANEL_H - 250, '#2a7f8f');
  rect(ctx, 0, 250, PANEL_W, 26, '#3b97a5');
  const rnd = seeded(27);
  for (let i = 0; i < 70; i++) {
    const x = rnd() * PANEL_W;
    const y = 258 + rnd() * 150;
    const w = 12 + rnd() * 30;
    line(ctx, x, y, x + w, y, rnd() > 0.5 ? 'rgba(255,240,192,0.5)' : 'rgba(255,255,255,0.35)', 2.5);
  }
  // Sun glitter path.
  for (let i = 0; i < 9; i++) {
    const y = 262 + i * 17;
    line(ctx, 104 - i * 3, y, 152 + i * 3, y, 'rgba(255,220,140,0.75)', 4);
  }

  // Small boat far off, then the hero boat.
  boat(ctx, 452, 292, 0.52, '#7a4a6b', '#e8dcc0', new Set());
  boat(ctx, 238, 348, 1.05, '#17616b', '#f7ecd2', alt);
  ellipse(ctx, 238, 392, 104, 10, 'rgba(10,50,60,0.35)');

  // Buoy bobbing in open water; its colour changes in the twin.
  poly(ctx, [[126, 348], [154, 348], [146, 324], [134, 324]], alt.has('buoy') ? '#2a9d8f' : '#d64533');
  rect(ctx, 130, 334, 20, 6, '#f3e9d2');
  line(ctx, 140, 324, 140, 310, '#3a2c20', 3);
  circle(ctx, 140, 306, 5, '#ffd97a');
  ellipse(ctx, 140, 354, 26, 5, 'rgba(255,255,255,0.4)');

  // Lighthouse on rocks at the right; its lamp is lit in one panel only.
  poly(ctx, [[478, 470], [500, 392], [552, 372], [596, 402], [596, 470]], '#4c4453');
  poly(ctx, [[500, 470], [524, 404], [566, 402], [596, 436], [596, 470]], '#5d5468');
  poly(ctx, [[516, 392], [526, 268], [556, 268], [566, 392]], '#f3e9d2');
  poly(ctx, [[521, 344], [524, 312], [558, 312], [561, 344]], '#d64533');
  poly(ctx, [[518, 392], [520, 366], [562, 366], [564, 392]], '#d64533');
  rect(ctx, 520, 244, 42, 26, '#33404f');
  rect(ctx, 526, 250, 30, 15, alt.has('lamp') ? '#33404f' : '#ffd97a');
  if (!alt.has('lamp')) {
    poly(ctx, [[526, 252], [420, 214], [424, 248], [526, 264]], 'rgba(255,217,122,0.35)');
  }
  tri(ctx, 512, 244, 541, 218, 570, 244, '#22303c');
  rect(ctx, 534, 352, 14, 24, '#33404f');

  // Wooden dock across the foreground.
  rect(ctx, 0, 414, 430, 16, '#7d502c');
  for (let i = 0; i < 11; i++) line(ctx, 8 + i * 40, 414, 8 + i * 40, 430, 'rgba(70,40,16,0.55)', 3);
  for (const x of [36, 150, 264, 386]) rect(ctx, x, 430, 14, 40, '#5b3a1e');
  rect(ctx, 0, 430, 430, 40, 'rgba(20,60,70,0.55)');

  // Fisher mending a net, baskets and barrels.
  person(ctx, 84, 414, 0.95, '#d64533');
  arc(ctx, 122, 396, 30, Math.PI * 0.1, Math.PI * 0.95, '#e8dcc0', 3);
  for (let i = 0; i < 4; i++) line(ctx, 98 + i * 16, 380, 104 + i * 14, 412, 'rgba(232,220,192,0.8)', 1.8);
  poly(ctx, [[150, 388], [192, 388], [186, 414], [156, 414]], '#b57748');
  ellipse(ctx, 171, 388, 21, 6, '#8a5a33');
  for (const x of [330, 366]) {
    roundRect(ctx, x, 376, 30, 38, 7, '#96603a');
    line(ctx, x, 388, x + 30, 388, '#5b3a1e', 3.5);
    line(ctx, x, 402, x + 30, 402, '#5b3a1e', 3.5);
  }

  // Fish drying on a rack; one fish is gone in the twin.
  line(ctx, 216, 414, 216, 348, '#5b3a1e', 5);
  line(ctx, 300, 414, 300, 348, '#5b3a1e', 5);
  line(ctx, 208, 352, 308, 352, '#5b3a1e', 4);
  for (let i = 0; i < 5; i++) {
    if (alt.has('fish') && i === 2) continue;
    const x = 228 + i * 16;
    line(ctx, x, 352, x, 360, '#3a2c20', 2);
    ellipse(ctx, x, 376, 6, 15, i % 2 ? '#9fc6c9' : '#c7dde0');
    tri(ctx, x - 6, 388, x + 6, 388, x, 400, '#7fa8ad');
    circle(ctx, x, 366, 2, '#22303c');
  }

  // Dock lantern on a post; lit amber in one panel, teal in the twin.
  line(ctx, 414, 414, 414, 344, '#3a2c20', 6);
  line(ctx, 414, 348, 392, 348, '#3a2c20', 5);
  lantern(ctx, 390, 368, 13, alt.has('docklight') ? '#2a9d8f' : '#e9b44c');
  text(ctx, 'PELABUHAN', 84, 446, 15, 'rgba(243,233,210,0.85)');
}
