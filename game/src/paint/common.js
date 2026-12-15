// Shared flat-illustration brushes for every Dua Senja scene.
// All scenes are drawn in a 596 x 470 panel space, origin top-left.
// A painter receives (ctx, alt) where alt is a Set of difference ids
// that are "switched on" in the right-hand panel.

export const PANEL_W = 596;
export const PANEL_H = 470;

export function rect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

export function circle(ctx, x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fill();
}

export function tri(ctx, x1, y1, x2, y2, x3, y3, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fill();
}

export function poly(ctx, points, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function line(ctx, x1, y1, x2, y2, color, width = 3) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function arc(ctx, x, y, r, a0, a1, color, width = 3) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x, y, r, a0, a1);
  ctx.stroke();
}

export function roundRect(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

export function text(ctx, str, x, y, size, color, align = 'center', weight = '700', font = 'Georgia, serif') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

// Deterministic pseudo-random from a seed, so both panels share texture.
export function seeded(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function stars(ctx, seed, count, yMax, color = '#fff6d8') {
  const rnd = seeded(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * PANEL_W;
    const y = rnd() * yMax;
    const r = 0.8 + rnd() * 1.7;
    circle(ctx, x, y, r, color);
  }
}

export function lantern(ctx, x, y, r, body, glow = true) {
  if (glow) {
    const g = ctx.createRadialGradient(x, y, 2, x, y, r * 3.2);
    g.addColorStop(0, 'rgba(255,196,86,0.55)');
    g.addColorStop(1, 'rgba(255,196,86,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r * 3.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ellipse(ctx, x, y, r * 0.82, r, body);
  arc(ctx, x, y, r * 0.55, -Math.PI / 2, Math.PI / 2, 'rgba(90,40,10,0.45)', 1.6);
  arc(ctx, x, y, r * 0.55, Math.PI / 2, Math.PI * 1.5, 'rgba(90,40,10,0.45)', 1.6);
  rect(ctx, x - r * 0.34, y - r - 3, r * 0.68, 5, '#5b3a1e');
  rect(ctx, x - r * 0.34, y + r - 2, r * 0.68, 5, '#5b3a1e');
  line(ctx, x, y + r + 3, x, y + r + 13, '#d64533', 2.5);
}

export function stringLights(ctx, x0, y0, x1, y1, sag, count, colors, skipIndex = -1) {
  ctx.strokeStyle = 'rgba(30,26,40,0.85)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.quadraticCurveTo((x0 + x1) / 2, Math.max(y0, y1) + sag, x1, y1);
  ctx.stroke();
  for (let i = 0; i < count; i++) {
    if (i === skipIndex) continue;
    const t = count === 1 ? 0.5 : i / (count - 1);
    const mx = (x0 + x1) / 2;
    const my = Math.max(y0, y1) + sag;
    const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * mx + t * t * x1;
    const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * my + t * t * y1;
    line(ctx, x, y, x, y + 7, 'rgba(30,26,40,0.85)', 2);
    circle(ctx, x, y + 12, 5.5, colors[i % colors.length]);
    circle(ctx, x - 1.5, y + 10, 1.8, 'rgba(255,255,255,0.75)');
  }
}

export function tree(ctx, x, y, scale, leaf, trunk = '#4a3220') {
  rect(ctx, x - 4 * scale, y - 46 * scale, 8 * scale, 46 * scale, trunk);
  circle(ctx, x, y - 78 * scale, 34 * scale, leaf);
  circle(ctx, x - 28 * scale, y - 58 * scale, 24 * scale, leaf);
  circle(ctx, x + 28 * scale, y - 58 * scale, 24 * scale, leaf);
  circle(ctx, x - 12 * scale, y - 88 * scale, 20 * scale, leaf);
}

export function person(ctx, x, y, scale, shirt, skin = '#c98a5a', pants = '#33404f') {
  // y is the ground line under the feet.
  line(ctx, x, y - 34 * scale, x - 8 * scale, y, pants, 6 * scale);
  line(ctx, x, y - 34 * scale, x + 9 * scale, y, pants, 6 * scale);
  roundRect(ctx, x - 10 * scale, y - 66 * scale, 20 * scale, 36 * scale, 7 * scale, shirt);
  line(ctx, x - 9 * scale, y - 58 * scale, x - 20 * scale, y - 36 * scale, skin, 5 * scale);
  line(ctx, x + 9 * scale, y - 58 * scale, x + 20 * scale, y - 40 * scale, skin, 5 * scale);
  circle(ctx, x, y - 78 * scale, 11 * scale, skin);
  arc(ctx, x, y - 80 * scale, 11 * scale, Math.PI, Math.PI * 2, '#241d18', 6 * scale);
}

export function cat(ctx, x, y, scale, fur, tailUp = true) {
  ellipse(ctx, x, y - 10 * scale, 20 * scale, 11 * scale, fur);
  circle(ctx, x + 19 * scale, y - 18 * scale, 10 * scale, fur);
  tri(ctx, x + 12 * scale, y - 25 * scale, x + 15 * scale, y - 36 * scale, x + 20 * scale, y - 26 * scale, fur);
  tri(ctx, x + 21 * scale, y - 26 * scale, x + 27 * scale, y - 35 * scale, x + 29 * scale, y - 23 * scale, fur);
  if (tailUp) {
    arc(ctx, x - 22 * scale, y - 16 * scale, 14 * scale, Math.PI * 0.4, Math.PI * 1.25, fur, 5 * scale);
  } else {
    line(ctx, x - 18 * scale, y - 8 * scale, x - 38 * scale, y - 4 * scale, fur, 5 * scale);
  }
  circle(ctx, x + 22 * scale, y - 19 * scale, 1.8 * scale, '#1d1d1d');
  line(ctx, x - 8 * scale, y - 2 * scale, x - 8 * scale, y + 4 * scale, fur, 4 * scale);
  line(ctx, x + 10 * scale, y - 2 * scale, x + 10 * scale, y + 4 * scale, fur, 4 * scale);
}

export function bird(ctx, x, y, scale, color) {
  arc(ctx, x - 8 * scale, y, 9 * scale, Math.PI * 1.08, Math.PI * 1.92, color, 2.6 * scale);
  arc(ctx, x + 8 * scale, y, 9 * scale, Math.PI * 1.08, Math.PI * 1.92, color, 2.6 * scale);
}

export function cloud(ctx, x, y, scale, color) {
  ellipse(ctx, x, y, 42 * scale, 15 * scale, color);
  ellipse(ctx, x - 26 * scale, y + 5 * scale, 28 * scale, 12 * scale, color);
  ellipse(ctx, x + 28 * scale, y + 5 * scale, 30 * scale, 12 * scale, color);
  ellipse(ctx, x + 2 * scale, y - 10 * scale, 26 * scale, 14 * scale, color);
}

export function windowLit(ctx, x, y, w, h, lit, frame = '#3a2c20') {
  rect(ctx, x - 3, y - 3, w + 6, h + 6, frame);
  rect(ctx, x, y, w, h, lit ? '#ffd97a' : '#2c3e50');
  line(ctx, x + w / 2, y, x + w / 2, y + h, frame, 3);
  line(ctx, x, y + h / 2, x + w, y + h / 2, frame, 3);
}

export function flag(ctx, x, y, w, h, color, flip = false) {
  const d = flip ? -1 : 1;
  poly(ctx, [[x, y], [x + d * w, y + h / 2], [x, y + h]], color);
}
