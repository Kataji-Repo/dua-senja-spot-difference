// Screenshot staging: ?shot=1..4 freezes a real mid-hunt moment in
// each scene, markers on found differences, several still unfound,
// counter and timer live. Used by shots.json to take the entry's
// screenshots; normal play never passes through here.
import { PHASE, beginScene } from './game-state.js';

const STAGED = [
  { scene: 0, found: ['sign', 'lantern', 'cat'], timeLeft: 74, score: 1240, combo: 3, hintsLeft: 3 },
  { scene: 1, found: ['sail', 'lamp', 'buoy', 'fish'], timeLeft: 58, score: 2860, combo: 4, hintsLeft: 2 },
  { scene: 2, found: ['tulip', 'birdhouse', 'hat'], timeLeft: 47, score: 4310, combo: 2, hintsLeft: 2 },
  { scene: 3, found: ['board', 'towerclock', 'suitcase', 'poster', 'signal'], timeLeft: 29, score: 5980, combo: 5, hintsLeft: 1 },
];

export function stageShot(game, shot, now) {
  const staged = STAGED[shot - 1];
  if (!staged) return false;
  game.sceneIndex = staged.scene;
  beginScene(game, now);
  game.phase = PHASE.PLAYING;
  game.found = new Set(staged.found);
  game.foundTotal = STAGED.slice(0, staged.scene).reduce(
    (sum, s, i) => sum + [7, 8, 8, 9][i], 0,
  ) + staged.found.length;
  game.timeLeft = staged.timeLeft;
  game.score = staged.score;
  game.combo = staged.combo;
  game.bestCombo = staged.combo;
  game.hintsLeft = staged.hintsLeft;
  game.clicks = game.foundTotal + 2;
  game.misses = 2;
  const last = game.found.values().next().value;
  const diff = game.found.size
    ? [...game.found].map((id) => ({ id })).pop()
    : null;
  game.lastFound = diff ? { diff: { id: diff.id }, points: 180, at: now - 400 } : null;
  game.message = last
    ? 'Marked in both pictures. Keep hunting, the light is going.'
    : game.message;
  // One hint ring closing in the third shot shows the hint at work.
  if (shot === 3) {
    game.hintTarget = 'butterfly';
    game.hintUntil = now + 1500;
    game.message = 'A hint ring closes on one hiding place.';
  }
  if (shot === 4) {
    game.message = 'Last scene, twenty-nine seconds of light left.';
  }
  return true;
}
