// Dua Senja renderer: postcard frame, twin panels, markers, HUD.
// Scene art is painted once per scene into offscreen canvases, then
// stamped into both panels each frame so markers and effects stay cheap.
import { SCENES, TOTAL_DIFFS } from './scenes.js';
import { PHASE, scene, remaining, bestScore } from './game-state.js';
import { PANEL_W, PANEL_H } from './paint/common.js';

export const VIEW_W = 1240;
export const VIEW_H = 720;
export const PANEL_Y = 118;
export const PANEL_X = [16, 628];

const INK = '#22303c';
const PAPER = '#f3e9d2';
const VERMILION = '#d64533';
const TEAL = '#17616b';
const GOLD = '#e9b44c';

let cache = { index: -1, left: null, right: null };

function panelCanvas(index, side) {
  const canvas = document.createElement('canvas');
  canvas.width = PANEL_W;
  canvas.height = PANEL_H;
  const ctx = canvas.getContext('2d');
  const alt = side === 1 ? new Set(SCENES[index].diffs.map((d) => d.id)) : new Set();
  SCENES[index].paint(ctx, alt);
  return canvas;
}

function panelsFor(index) {
  if (cache.index !== index) {
    cache = { index, left: panelCanvas(index, 0), right: panelCanvas(index, 1) };
  }
  return cache;
}

// Convert a canvas point to panel space, or null outside both panels.
export function toPanel(px, py) {
  for (let side = 0; side < 2; side++) {
    const x = px - PANEL_X[side];
    const y = py - PANEL_Y;
    if (x >= 0 && x < PANEL_W && y >= 0 && y < PANEL_H) return { x, y, side };
  }
  return null;
}

function rr(ctx, x, y, w, h, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fill();
}

function label(ctx, str, x, y, size, color, align = 'left', weight = '700') {
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px Georgia, serif`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

function drawHeader(ctx, game) {
  label(ctx, 'DUA SENJA', 20, 38, 40, INK);
  label(ctx, 'spot the difference', 22, 74, 19, TEAL, 'left', 'italic 400');
  const s = scene(game);
  label(ctx, `Scene ${game.sceneIndex + 1} of ${SCENES.length}`, 430, 30, 17, TEAL);
  label(ctx, s.title, 430, 58, 27, INK);
  label(ctx, s.place, 430, 86, 16, '#6b5a44', 'left', 'italic 400');

  // The counter the whole game hangs on, big enough to read shrunk.
  rr(ctx, 806, 14, 196, 88, 12, TEAL);
  label(ctx, String(remaining(game)), 846, 58, 54, PAPER, 'center');
  label(ctx, remaining(game) === 1 ? 'difference left' : 'differences left', 934, 44, 17, PAPER, 'center');
  label(ctx, `${game.found.size} of ${s.diffs.length} found`, 934, 72, 16, '#bfe0d8', 'center', '400');

  // Timer bar, score and combo on the right.
  const frac = Math.max(0, game.timeLeft / s.seconds);
  rr(ctx, 1020, 20, 200, 18, 9, '#d8c9a8');
  rr(ctx, 1020, 20, Math.max(18, 200 * frac), 18, 9, game.timeLeft <= 10 ? VERMILION : GOLD);
  label(ctx, `${Math.ceil(game.timeLeft)}s`, 1120, 29, 15, INK, 'center');
  label(ctx, `Score ${game.score}`, 1020, 60, 21, INK);
  label(ctx, game.combo > 1 ? `Combo x${game.combo}` : `Hints ${game.hintsLeft}`, 1020, 88, 17,
    game.combo > 1 ? VERMILION : TEAL);
}

function drawMarker(ctx, x, y, r, now, fresh) {
  const pulse = fresh ? 1 + Math.sin(now / 90) * 0.08 : 1;
  ctx.strokeStyle = PAPER;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(x, y, r * pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = VERMILION;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(x, y, r * pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = VERMILION;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - r * 0.34, y + 1);
  ctx.lineTo(x - r * 0.1, y + r * 0.3);
  ctx.lineTo(x + r * 0.4, y - r * 0.32);
  ctx.stroke();
}

function drawBurst(ctx, x, y, age) {
  if (age < 0 || age > 650) return;
  const t = age / 650;
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    const dist = 14 + t * 52;
    ctx.fillStyle = i % 3 ? GOLD : VERMILION;
    ctx.globalAlpha = 1 - t;
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * dist, y + Math.sin(a) * dist - t * 18, 4.5 - t * 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawPanels(ctx, game, now) {
  const panels = panelsFor(game.sceneIndex);
  const shake = now < game.shakeUntil ? Math.sin(now / 18) * 5 : 0;
  for (let side = 0; side < 2; side++) {
    const x = PANEL_X[side] + shake;
    // Postcard frame with a soft shadow.
    rr(ctx, x - 5, PANEL_Y - 5, PANEL_W + 10, PANEL_H + 10, 10, 'rgba(34,48,60,0.28)');
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, PANEL_Y, PANEL_W, PANEL_H, 7);
    ctx.clip();
    ctx.drawImage(side === 0 ? panels.left : panels.right, x, PANEL_Y);
    // Found markers ring the same spot in both pictures.
    for (const diff of scene(game).diffs) {
      if (!game.found.has(diff.id)) continue;
      const fresh = game.lastFound && game.lastFound.diff.id === diff.id && now - game.lastFound.at < 1400;
      drawMarker(ctx, x + diff.x, PANEL_Y + diff.y, Math.min(diff.r, 40), now, fresh);
    }
    // Hint ring closes in, then fades.
    if (game.hintTarget && now < game.hintUntil) {
      const diff = scene(game).diffs.find((d) => d.id === game.hintTarget);
      if (diff && !game.found.has(diff.id)) {
        const t = 1 - (game.hintUntil - now) / 2600;
        const r = 130 - t * (130 - diff.r);
        ctx.strokeStyle = GOLD;
        ctx.lineWidth = 5;
        ctx.setLineDash([12, 9]);
        ctx.beginPath();
        ctx.arc(x + diff.x, PANEL_Y + diff.y, r, now / 300, now / 300 + Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
    // Wrong marks fade as a red cross.
    for (const mark of game.marks) {
      const age = now - mark.at;
      if (age > 900) continue;
      ctx.globalAlpha = 1 - age / 900;
      ctx.strokeStyle = VERMILION;
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x + mark.x - 13, PANEL_Y + mark.y - 13);
      ctx.lineTo(x + mark.x + 13, PANEL_Y + mark.y + 13);
      ctx.moveTo(x + mark.x + 13, PANEL_Y + mark.y - 13);
      ctx.lineTo(x + mark.x - 13, PANEL_Y + mark.y + 13);
      ctx.stroke();
      ctx.globalAlpha = 1;
    }
    for (const burst of game.bursts) drawBurst(ctx, x + burst.x, PANEL_Y + burst.y, now - burst.at);
    ctx.restore();
    label(ctx, side === 0 ? 'the first dusk' : 'the twin dusk', x + PANEL_W / 2, PANEL_Y + PANEL_H + 22,
      16, '#6b5a44', 'center', 'italic 400');
  }
}

function drawMagnifier(ctx, game) {
  if (!game.magnifier || !game.pointer) return;
  const hit = toPanel(game.pointer.x, game.pointer.y);
  if (!hit) return;
  const panels = panelsFor(game.sceneIndex);
  const source = hit.side === 0 ? panels.left : panels.right;
  const zoom = 2.1;
  const r = 92;
  const cx = game.pointer.x;
  const cy = game.pointer.y;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = PAPER;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  ctx.drawImage(
    source,
    hit.x - r / zoom, hit.y - r / zoom, (r * 2) / zoom, (r * 2) / zoom,
    cx - r, cy - r, r * 2, r * 2,
  );
  // Found rings stay visible through the lens.
  for (const diff of scene(game).diffs) {
    if (!game.found.has(diff.id)) continue;
    const mx = cx + (diff.x - hit.x) * zoom;
    const my = cy + (diff.y - hit.y) * zoom;
    ctx.strokeStyle = VERMILION;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(mx, my, Math.min(diff.r, 40) * zoom, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(cx + r * 0.72, cy + r * 0.72);
  ctx.lineTo(cx + r * 1.18, cy + r * 1.18);
  ctx.stroke();
}

function drawReticle(ctx, game) {
  if (game.phase !== PHASE.PLAYING || !game.reticle.active) return;
  const x = PANEL_X[game.reticle.panel] + game.reticle.x;
  const y = PANEL_Y + game.reticle.y;
  ctx.strokeStyle = PAPER;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(x, y, 24, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = TEAL;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(x, y, 24, 0, Math.PI * 2);
  ctx.stroke();
  for (const [dx, dy] of [[0, -34], [0, 34], [-34, 0], [34, 0]]) {
    ctx.beginPath();
    ctx.moveTo(x + dx * 0.72, y + dy * 0.72);
    ctx.lineTo(x + dx, y + dy);
    ctx.stroke();
  }
}

function drawFooter(ctx, game) {
  // Found pips for this scene.
  const s = scene(game);
  s.diffs.forEach((diff, i) => {
    const x = 34 + i * 34;
    ctx.beginPath();
    ctx.arc(x, 648, 12, 0, Math.PI * 2);
    ctx.fillStyle = game.found.has(diff.id) ? VERMILION : '#d8c9a8';
    ctx.fill();
    if (game.found.has(diff.id)) label(ctx, '✓', x, 649, 15, PAPER, 'center');
  });
  label(ctx, `${game.foundTotal} of ${TOTAL_DIFFS} in the whole run`, 34, 688, 16, TEAL);
  label(ctx, game.message, 620, 650, 20, INK, 'center');
  label(ctx, 'Click a difference · H hint · M magnifier · Arrows + Enter mark · P pause',
    620, 688, 16, '#6b5a44', 'center', '400');
  if (bestScore() > 0) label(ctx, `Best ${bestScore()}`, 1206, 688, 16, TEAL, 'right');
}

function drawOverlay(ctx, game) {
  let title = null;
  let lines = [];
  if (game.phase === PHASE.TITLE) {
    title = 'DUA SENJA';
    lines = [
      'Four places, each painted twice at dusk.',
      'Thirty-two small things changed between the twins.',
      'Mark them before the light runs out.',
      '',
      'Click, or press Enter, to begin.',
    ];
  } else if (game.phase === PHASE.SCENE_CLEAR) {
    title = 'Scene cleared';
    lines = [game.message, 'Press Enter for the next scene.'];
  } else if (game.phase === PHASE.TIME_UP) {
    title = 'The light ran out';
    lines = [game.message, 'Press Enter to move on.'];
  } else if (game.phase === PHASE.FINISHED) {
    title = `Grade ${game.grade}`;
    const accuracy = game.clicks ? Math.round((game.foundTotal / game.clicks) * 100) : 0;
    lines = [
      `${game.foundTotal} of ${TOTAL_DIFFS} differences found`,
      `Score ${game.score} · accuracy ${accuracy}% · best combo x${game.bestCombo}`,
      `Hints used ${game.hintsUsed} · misses ${game.misses}`,
      '',
      'Press Enter to play again.',
    ];
  } else if (game.paused) {
    title = 'Paused';
    lines = ['Press P to keep looking.'];
  }
  if (!title) return;
  ctx.fillStyle = 'rgba(24,32,44,0.45)';
  ctx.fillRect(0, PANEL_Y, VIEW_W, PANEL_H + 34);
  rr(ctx, 370, 238, 500, 252, 16, PAPER);
  rr(ctx, 370, 238, 500, 10, 5, VERMILION);
  label(ctx, title, 620, 292, 42, INK, 'center');
  lines.forEach((lineText, i) => {
    if (lineText) label(ctx, lineText, 620, 344 + i * 30, 19, '#43536a', 'center', '400');
  });
}

export function drawGame(ctx, game, now) {
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  // A thin vermilion rule under the header, like a postcard edge.
  ctx.fillStyle = VERMILION;
  ctx.fillRect(0, 106, VIEW_W, 4);
  drawHeader(ctx, game);
  drawPanels(ctx, game, now);
  drawMagnifier(ctx, game);
  drawReticle(ctx, game);
  drawFooter(ctx, game);
  drawOverlay(ctx, game);
}
