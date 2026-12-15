// Dua Senja boot and input: mouse marks, keyboard reticle, buttons.
// The clock runs on requestAnimationFrame; rendering is render.js,
// rules are game-state.js, art is paint/.
import {
  PHASE, createGame, startRun, nextScene, markAt, useHint, tick,
} from './game-state.js';
import { VIEW_W, VIEW_H, drawGame, toPanel } from './render.js';
import { stageShot } from './shots.js';
import {
  setSound, soundOn, playFind, playMiss, playHint,
  playSceneClear, playTimeUp, playTick,
} from './audio.js';

const canvas = document.getElementById('stage');
const ctx = canvas.getContext('2d');
canvas.width = VIEW_W;
canvas.height = VIEW_H;

const game = createGame();
const params = new URLSearchParams(location.search);
const shot = Number(params.get('shot') || 0);
const staged = shot >= 1 && shot <= 4;
if (staged) stageShot(game, shot, performance.now());

function canvasPoint(event) {
  const box = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - box.left) / box.width) * VIEW_W,
    y: ((event.clientY - box.top) / box.height) * VIEW_H,
  };
}

function advance(now) {
  if (game.phase === PHASE.TITLE || game.phase === PHASE.FINISHED) {
    startRun(game, now);
  } else if (game.phase === PHASE.SCENE_CLEAR || game.phase === PHASE.TIME_UP) {
    nextScene(game, now);
  }
}

function attemptMark(x, y, now) {
  const result = markAt(game, x, y, now);
  if (result === 'found') playFind(game.combo);
  else if (result === 'cleared') {
    playFind(game.combo);
    playSceneClear();
  } else if (result === 'miss') playMiss();
  return result;
}

canvas.addEventListener('pointermove', (event) => {
  game.pointer = canvasPoint(event);
});

canvas.addEventListener('pointerleave', () => {
  game.pointer = null;
});

canvas.addEventListener('pointerdown', (event) => {
  const now = performance.now();
  const point = canvasPoint(event);
  game.pointer = point;
  if (game.phase !== PHASE.PLAYING) {
    advance(now);
    return;
  }
  const hit = toPanel(point.x, point.y);
  if (hit) attemptMark(hit.x, hit.y, now);
});

const RETICLE_STEP = 16;

window.addEventListener('keydown', (event) => {
  const now = performance.now();
  const key = event.key.toLowerCase();
  if (key === 'enter' || key === ' ') {
    event.preventDefault();
    if (game.phase !== PHASE.PLAYING) advance(now);
    else if (game.reticle.active) attemptMark(game.reticle.x, game.reticle.y, now);
    return;
  }
  if (key.startsWith('arrow')) {
    event.preventDefault();
    game.reticle.active = true;
    const step = event.shiftKey ? RETICLE_STEP * 3 : RETICLE_STEP;
    if (key === 'arrowleft') game.reticle.x -= step;
    if (key === 'arrowright') game.reticle.x += step;
    if (key === 'arrowup') game.reticle.y -= step;
    if (key === 'arrowdown') game.reticle.y += step;
    if (game.reticle.x < 0 && game.reticle.panel === 1) {
      game.reticle.panel = 0;
      game.reticle.x += 596;
    }
    if (game.reticle.x >= 596 && game.reticle.panel === 0) {
      game.reticle.panel = 1;
      game.reticle.x -= 596;
    }
    game.reticle.x = Math.max(8, Math.min(588, game.reticle.x));
    game.reticle.y = Math.max(8, Math.min(462, game.reticle.y));
    return;
  }
  if (key === 'tab') {
    event.preventDefault();
    game.reticle.active = true;
    game.reticle.panel = game.reticle.panel === 0 ? 1 : 0;
    return;
  }
  if (key === 'h') {
    if (useHint(game, now)) playHint();
  } else if (key === 'm') {
    game.magnifier = !game.magnifier;
    syncButtons();
  } else if (key === 'p') {
    if (game.phase === PHASE.PLAYING) game.paused = !game.paused;
  } else if (key === 'r') {
    startRun(game, now);
  } else if (key === 's') {
    setSound(!soundOn());
    syncButtons();
  }
});

const buttons = {
  hint: document.getElementById('btn-hint'),
  magnifier: document.getElementById('btn-magnifier'),
  pause: document.getElementById('btn-pause'),
  sound: document.getElementById('btn-sound'),
  restart: document.getElementById('btn-restart'),
};

function syncButtons() {
  buttons.magnifier.setAttribute('aria-pressed', String(game.magnifier));
  buttons.magnifier.textContent = game.magnifier ? 'Magnifier on (M)' : 'Magnifier (M)';
  buttons.sound.setAttribute('aria-pressed', String(soundOn()));
  buttons.sound.textContent = soundOn() ? 'Sound on (S)' : 'Sound off (S)';
  buttons.pause.textContent = game.paused ? 'Resume (P)' : 'Pause (P)';
}

buttons.hint.addEventListener('click', () => {
  if (useHint(game, performance.now())) playHint();
});
buttons.magnifier.addEventListener('click', () => {
  game.magnifier = !game.magnifier;
  syncButtons();
});
buttons.pause.addEventListener('click', () => {
  if (game.phase === PHASE.PLAYING) game.paused = !game.paused;
  syncButtons();
});
buttons.sound.addEventListener('click', () => {
  setSound(!soundOn());
  syncButtons();
});
buttons.restart.addEventListener('click', () => {
  startRun(game, performance.now());
});
syncButtons();

let lastFrame = performance.now();

function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (!staged) {
    const event = tick(game, dt, now);
    if (event === 'tick') playTick();
    else if (event === 'time-up') playTimeUp();
  }
  drawGame(ctx, game, now);
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
