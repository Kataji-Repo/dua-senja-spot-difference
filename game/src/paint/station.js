// Scene 4: Stasiun Tengah Malam, the last train home.
// Differences: departure minute, dark train window, tower clock,
// suitcase colour, missing pigeon, signal light, poster moon,
// scarf colour, vending drink.
import {
  PANEL_W, PANEL_H, rect, circle, ellipse, tri, poly, line, arc,
  roundRect, text, stars, lantern, person, windowLit,
} from './common.js';

export function paintStation(ctx, alt) {
  // Night sky, moon and rooftops.
  rect(ctx, 0, 0, PANEL_W, PANEL_H, '#1d2a44');
  rect(ctx, 0, 0, PANEL_W, 150, '#16223a');
  stars(ctx, 73, 70, 170);
  circle(ctx, 66, 62, 26, '#f3e9d2');
  circle(ctx, 78, 54, 22, '#16223a');
  poly(ctx, [[0, 210], [0, 160], [80, 138], [160, 160], [160, 210]], '#101a2e');
  poly(ctx, [[420, 200], [470, 150], [540, 150], [596, 186], [596, 200]], '#101a2e');

  // Clock tower behind the station roof.
  rect(ctx, 262, 66, 72, 150, '#33456b');
  tri(ctx, 252, 70, 298, 26, 344, 70, '#d64533');
  circle(ctx, 298, 112, 27, '#f3e9d2');
  arc(ctx, 298, 112, 27, 0, Math.PI * 2, '#101a2e', 4);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, 298 + Math.cos(a) * 21, 112 + Math.sin(a) * 21, 2, '#33456b');
  }
  if (alt.has('towerclock')) {
    line(ctx, 298, 112, 298, 92, '#22303c', 4);
    line(ctx, 298, 112, 312, 120, '#22303c', 3.5);
  } else {
    line(ctx, 298, 112, 286, 98, '#22303c', 4);
    line(ctx, 298, 112, 314, 104, '#22303c', 3.5);
  }
  windowLit(ctx, 286, 158, 24, 34, true, '#101a2e');

  // Station building with a long canopy.
  rect(ctx, 24, 196, 300, 132, '#46587e');
  poly(ctx, [[8, 200], [60, 162], [290, 162], [344, 200]], '#2c3a58');
  for (let i = 0; i < 5; i++) windowLit(ctx, 44 + i * 56, 224, 34, 46, i !== 2, '#1d2a44');
  rect(ctx, 150, 282, 52, 46, '#1d2a44');
  arc(ctx, 176, 282, 26, Math.PI, Math.PI * 2, '#1d2a44', 8);
  roundRect(ctx, 52, 176, 248, 30, 6, '#f3e9d2');
  text(ctx, 'STASIUN SENJA', 176, 192, 21, '#22303c');

  // Departure board; the minute digit changes in the twin.
  roundRect(ctx, 356, 168, 150, 74, 7, '#101a2e');
  roundRect(ctx, 362, 174, 138, 62, 5, '#22303c');
  text(ctx, 'BERANGKAT', 431, 188, 13, '#ffd97a', 'center', '700', 'Verdana, sans-serif');
  text(ctx, alt.has('board') ? '23:46' : '23:45', 431, 214, 30, '#7fd1c0', 'center', '700', 'Verdana, sans-serif');
  line(ctx, 380, 242, 380, 300, '#101a2e', 6);
  line(ctx, 482, 242, 482, 300, '#101a2e', 6);

  // The train waiting at the platform; one window goes dark in the twin.
  roundRect(ctx, 318, 262, 278, 92, 16, '#17616b');
  rect(ctx, 318, 262, 278, 20, '#124e57');
  rect(ctx, 318, 330, 278, 10, '#e9b44c');
  for (let i = 0; i < 5; i++) {
    const x = 332 + i * 48;
    const lit = !(alt.has('trainwindow') && i === 2);
    roundRect(ctx, x, 290, 36, 34, 6, lit ? '#ffd97a' : '#22303c');
    if (lit && i % 2 === 0) {
      circle(ctx, x + 18, 308, 8, '#8a5a4a');
      ellipse(ctx, x + 18, 324, 11, 7, '#5d4a7e');
    }
  }
  circle(ctx, 576, 318, 9, '#fff3b0');
  circle(ctx, 576, 318, 17, 'rgba(255,243,176,0.3)');
  for (const x of [356, 420, 500, 556]) {
    circle(ctx, x, 362, 13, '#101a2e');
    circle(ctx, x, 362, 5, '#5d6b82');
  }
  text(ctx, 'SENJA-9', 352, 274, 13, '#f3e9d2', 'left', '700', 'Verdana, sans-serif');

  // Platform, tracks and the safety line.
  rect(ctx, 0, 354, PANEL_W, 62, '#5d5468');
  for (let i = 0; i < 12; i++) line(ctx, i * 52, 354, i * 52, 416, 'rgba(20,16,30,0.35)', 3);
  rect(ctx, 0, 404, PANEL_W, 7, '#e9b44c');
  rect(ctx, 0, 416, PANEL_W, PANEL_H - 416, '#2c2438');
  for (let i = 0; i < 14; i++) rect(ctx, 8 + i * 44, 432, 28, 8, '#4a3a2c');
  line(ctx, 0, 430, PANEL_W, 430, '#9aa7ba', 4);
  line(ctx, 0, 448, PANEL_W, 448, '#9aa7ba', 4);

  // Platform lamps.
  for (const x of [64, 300, 540]) {
    line(ctx, x, 404, x, 300, '#101a2e', 6);
    lantern(ctx, x, 286, 14, '#e9b44c');
  }

  // Bench with a traveller, a suitcase and pigeons.
  rect(ctx, 96, 368, 128, 10, '#8a5a33');
  rect(ctx, 96, 344, 128, 9, '#96603a');
  for (const x of [106, 204]) {
    rect(ctx, x, 378, 9, 28, '#3a2c20');
    rect(ctx, x, 344, 8, 26, '#3a2c20');
  }
  person(ctx, 150, 404, 0.92, '#7a5fa0');
  // Scarf colour is a difference.
  rect(ctx, 138, 340, 24, 9, alt.has('scarf') ? '#2a9d8f' : '#d64533');
  rect(ctx, 154, 348, 9, 22, alt.has('scarf') ? '#2a9d8f' : '#d64533');
  // Suitcase beside the bench changes colour in the twin.
  roundRect(ctx, 232, 368, 44, 36, 6, alt.has('suitcase') ? '#2a7f8f' : '#b03a2e');
  line(ctx, 232, 386, 276, 386, 'rgba(20,16,30,0.5)', 4);
  arc(ctx, 254, 368, 12, Math.PI, Math.PI * 2, '#3a2c20', 4);
  rect(ctx, 244, 378, 20, 13, '#f3e9d2');
  const pigeons = [[306, 398], [336, 406], [366, 396]];
  pigeons.forEach(([x, y], i) => {
    if (alt.has('pigeon') && i === 1) return;
    ellipse(ctx, x, y, 13, 9, '#8d99ae');
    circle(ctx, x + 12, y - 8, 6, '#6b7a90');
    tri(ctx, x + 17, y - 9, x + 24, y - 6, x + 17, y - 4, '#e9b44c');
    tri(ctx, x - 12, y - 2, x - 24, y - 9, x - 20, y + 3, '#6b7a90');
    circle(ctx, x + 13, y - 9, 1.6, '#101a2e');
  });

  // Poster on the wall; its moon turns full in the twin.
  roundRect(ctx, 36, 284, 54, 70, 4, '#f3e9d2');
  rect(ctx, 42, 290, 42, 40, '#2c3a58');
  circle(ctx, 63, 310, 13, '#ffd97a');
  if (!alt.has('poster')) circle(ctx, 70, 304, 11, '#2c3a58');
  circle(ctx, 48, 298, 2, '#f3e9d2');
  circle(ctx, 78, 322, 2, '#f3e9d2');
  circle(ctx, 50, 324, 1.6, '#f3e9d2');
  text(ctx, 'MALAM', 63, 342, 11, '#22303c');

  // Vending machine; one drink is missing in the twin.
  roundRect(ctx, 516, 300, 58, 104, 7, '#b03a2e');
  rect(ctx, 524, 310, 34, 58, '#22303c');
  const drinks = ['#e9b44c', '#7fd1c0', '#e97aa8', '#7fb8c4', '#f08c2e', '#9b7ec8'];
  drinks.forEach((c, i) => {
    if (alt.has('drink') && i === 4) return;
    const x = 528 + (i % 3) * 11;
    const y = 316 + Math.floor(i / 3) * 26;
    roundRect(ctx, x, y, 8, 18, 2, c);
  });
  rect(ctx, 524, 378, 34, 14, '#101a2e');
  circle(ctx, 566, 318, 4, '#ffd97a');

  // Track signal; green in one panel, red in the twin.
  line(ctx, 470, 430, 470, 376, '#101a2e', 6);
  roundRect(ctx, 458, 340, 24, 42, 6, '#101a2e');
  circle(ctx, 470, 352, 7, alt.has('signal') ? '#5d2a2a' : '#d64533');
  circle(ctx, 470, 370, 7, alt.has('signal') ? '#39d98a' : '#1e4d38');
  if (alt.has('signal')) circle(ctx, 470, 370, 13, 'rgba(57,217,138,0.25)');
  else circle(ctx, 470, 352, 13, 'rgba(214,69,51,0.3)');

  // Conductor waving the train out.
  person(ctx, 428, 406, 0.95, '#22303c');
  rect(ctx, 414, 330, 28, 8, '#101a2e');
  rect(ctx, 420, 318, 16, 13, '#101a2e');
  line(ctx, 448, 352, 470, 326, '#c98a5a', 6);
  circle(ctx, 474, 320, 7, '#39d98a');
  circle(ctx, 474, 320, 13, 'rgba(57,217,138,0.3)');
}
