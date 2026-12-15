// Dua Senja game state: scenes, timer, combo scoring, hints.
// Pure logic, no drawing. main.js feeds it clicks and clock ticks,
// render.js reads it every frame.
import { SCENES, TOTAL_DIFFS } from './scenes.js';

export const PHASE = {
  TITLE: 'title',
  PLAYING: 'playing',
  SCENE_CLEAR: 'scene-clear',
  TIME_UP: 'time-up',
  FINISHED: 'finished',
};

export function createGame() {
  return {
    phase: PHASE.TITLE,
    sceneIndex: 0,
    found: new Set(),
    foundTotal: 0,
    score: 0,
    combo: 0,
    bestCombo: 0,
    misses: 0,
    clicks: 0,
    hintsLeft: 3,
    hintsUsed: 0,
    hintTarget: null,
    hintUntil: 0,
    timeLeft: SCENES[0].seconds,
    elapsed: 0,
    message: 'Two pictures, one dusk. Mark every difference you can find.',
    lastFound: null,
    marks: [],
    bursts: [],
    paused: false,
    magnifier: false,
    pointer: null,
    reticle: { x: 298, y: 235, panel: 0 },
    shakeUntil: 0,
    sceneStartedAt: 0,
    grade: null,
  };
}

export function scene(game) {
  return SCENES[game.sceneIndex];
}

export function remaining(game) {
  return scene(game).diffs.length - game.found.size;
}

export function startRun(game, now) {
  game.phase = PHASE.PLAYING;
  game.sceneIndex = 0;
  game.foundTotal = 0;
  game.score = 0;
  game.combo = 0;
  game.bestCombo = 0;
  game.misses = 0;
  game.clicks = 0;
  game.hintsLeft = 3;
  game.hintsUsed = 0;
  game.elapsed = 0;
  game.paused = false;
  beginScene(game, now);
}

export function beginScene(game, now) {
  game.found = new Set();
  game.timeLeft = scene(game).seconds;
  game.hintTarget = null;
  game.lastFound = null;
  game.marks = [];
  game.bursts = [];
  game.sceneStartedAt = now;
  game.message = `${scene(game).title}: ${scene(game).diffs.length} differences hide here.`;
}

export function nextScene(game, now) {
  if (game.sceneIndex >= SCENES.length - 1) {
    finishRun(game);
    return;
  }
  game.sceneIndex += 1;
  game.phase = PHASE.PLAYING;
  beginScene(game, now);
}

function finishRun(game) {
  game.phase = PHASE.FINISHED;
  const accuracy = game.clicks ? game.foundTotal / game.clicks : 0;
  let grade = 'C';
  if (game.foundTotal === TOTAL_DIFFS && accuracy >= 0.85) grade = 'S';
  else if (game.foundTotal >= TOTAL_DIFFS - 3 && accuracy >= 0.7) grade = 'A';
  else if (game.foundTotal >= TOTAL_DIFFS * 0.7) grade = 'B';
  game.grade = grade;
  game.message = `Run complete: ${game.foundTotal} of ${TOTAL_DIFFS} differences, grade ${grade}.`;
  try {
    const best = Number(localStorage.getItem('dua-senja-best') || 0);
    if (game.score > best) localStorage.setItem('dua-senja-best', String(game.score));
  } catch {
    // Storage may be unavailable; the run still counts.
  }
}

export function bestScore() {
  try {
    return Number(localStorage.getItem('dua-senja-best') || 0);
  } catch {
    return 0;
  }
}

// A mark attempt in panel space. Returns 'found', 'miss' or 'ignored'.
export function markAt(game, x, y, now) {
  if (game.phase !== PHASE.PLAYING || game.paused) return 'ignored';
  game.clicks += 1;
  const diff = scene(game).diffs.find(
    (d) => !game.found.has(d.id) && Math.hypot(d.x - x, d.y - y) <= d.r,
  );
  if (diff) {
    game.found.add(diff.id);
    game.foundTotal += 1;
    game.combo += 1;
    game.bestCombo = Math.max(game.bestCombo, game.combo);
    const points = 100 + (game.combo - 1) * 25 + Math.round(game.timeLeft);
    game.score += points;
    game.lastFound = { diff, points, at: now };
    game.message = `${diff.label}. +${points}`;
    if (game.hintTarget === diff.id) game.hintTarget = null;
    game.bursts.push({ x: diff.x, y: diff.y, at: now });
    if (remaining(game) === 0) {
      const bonus = Math.round(game.timeLeft) * 10;
      game.score += bonus;
      game.phase = game.sceneIndex >= SCENES.length - 1 ? PHASE.FINISHED : PHASE.SCENE_CLEAR;
      if (game.phase === PHASE.FINISHED) finishRun(game);
      else game.message = `${scene(game).title} cleared. Time bonus +${bonus}. Press Enter for the next scene.`;
      return 'cleared';
    }
    return 'found';
  }
  game.misses += 1;
  game.combo = 0;
  game.timeLeft = Math.max(0, game.timeLeft - 5);
  game.shakeUntil = now + 280;
  game.marks.push({ x, y, at: now });
  game.message = 'Not a difference. Five seconds gone.';
  return 'miss';
}

export function useHint(game, now) {
  if (game.phase !== PHASE.PLAYING || game.paused) return null;
  if (game.hintsLeft <= 0) {
    game.message = 'No hints left. Trust your eyes.';
    return null;
  }
  const unfound = scene(game).diffs.filter((d) => !game.found.has(d.id));
  if (!unfound.length) return null;
  const target = unfound[Math.floor(Math.random() * unfound.length)];
  game.hintsLeft -= 1;
  game.hintsUsed += 1;
  game.hintTarget = target.id;
  game.hintUntil = now + 2600;
  game.score = Math.max(0, game.score - 150);
  game.message = 'A ring closes on one hiding place. -150';
  return target;
}

// Advance the clock by dt seconds. Returns 'time-up' once when it ends.
export function tick(game, dt, now) {
  if (game.phase !== PHASE.PLAYING || game.paused) return null;
  game.elapsed += dt;
  const before = Math.ceil(game.timeLeft);
  game.timeLeft = Math.max(0, game.timeLeft - dt);
  if (game.timeLeft <= 10 && Math.ceil(game.timeLeft) !== before && game.timeLeft > 0) {
    game.message = `${Math.ceil(game.timeLeft)} seconds left in ${scene(game).title}.`;
    return 'tick';
  }
  if (game.timeLeft <= 0) {
    game.combo = 0;
    if (game.sceneIndex >= SCENES.length - 1) {
      finishRun(game);
    } else {
      game.phase = PHASE.TIME_UP;
      game.message = `Time up in ${scene(game).title}. ${remaining(game)} stayed hidden. Press Enter to move on.`;
    }
    return 'time-up';
  }
  return null;
}
