// Gobble Dash — main loop.
// One clear job: run the game. It owns the canvas, the frame loop, the
// state machine (title, playing, paused, caught, escaped) and the
// screenshot mode the maker uses to capture the game's own renders.

import { VIEW_WIDTH, VIEW_HEIGHT } from './config.js';
import { SoundBank } from './audio.js';
import { Input } from './input.js';
import { makeWorld, startRun, updateWorld, buildShotScene } from './world.js';
import { renderWorld, drawTitle, drawEnd } from './render.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
canvas.width = VIEW_WIDTH;
canvas.height = VIEW_HEIGHT;

const sounds = new SoundBank();
const input = new Input(canvas);
const world = makeWorld();
world.best = Number(localStorage.getItem('gobble-dash-best') || 0);
// Play-test hook: the live state, read-only for automated checks.
window.__gobbleDash = world;

const params = new URLSearchParams(window.location.search);
const shotKind = params.get('shot'); // start | play | kitchen | end
const shotMode = shotKind === 'start' || shotKind === 'play' || shotKind === 'kitchen' || shotKind === 'end';

if (shotMode) buildShotScene(world, shotKind);

function insideButton(x, y, bx, by, bw, bh) {
  return x >= bx && x <= bx + bw && y >= by && y <= by + bh;
}

function handleClick(actions) {
  if (!actions.click) return;
  const x = actions.clickX;
  const y = actions.clickY;
  if (world.state === 'title' && insideButton(x, y, VIEW_WIDTH / 2 - 130, 250, 260, 56)) {
    startRun(world);
    sounds.playGobble();
  } else if ((world.state === 'caught' || world.state === 'escaped')
    && insideButton(x, y, VIEW_WIDTH / 2 - 130, 370, 260, 56)) {
    startRun(world);
    sounds.playGobble();
  } else if (world.state === 'paused') {
    world.state = 'playing';
  } else if (world.state === 'playing' && !actions.jump) {
    // A click anywhere else is a jump.
    actions.jump = true;
  }
}
function step(dt) {
  const actions = input.consume();
  sounds.unlock();

  if (actions.mute) sounds.toggleMute();

  if (shotMode) return; // Frozen frame: the screenshot is this render.

  if (actions.pause && (world.state === 'playing' || world.state === 'paused')) {
    world.state = world.state === 'playing' ? 'paused' : 'playing';
  }

  if (world.state === 'title' && actions.confirm) {
    startRun(world);
    sounds.playGobble();
  } else if ((world.state === 'caught' || world.state === 'escaped') && actions.confirm) {
    startRun(world);
    sounds.playGobble();
  }

  handleClick(actions);
  updateWorld(world, dt, actions, sounds);

  if (world.state === 'caught' || world.state === 'escaped') {
    localStorage.setItem('gobble-dash-best', String(world.best));
  }
}

function draw() {
  if (world.state === 'title') {
    drawTitle(ctx, world, world.time);
  } else if (world.state === 'caught' || world.state === 'escaped') {
    drawEnd(ctx, world, world.time);
  } else {
    renderWorld(ctx, world, sounds.muted);
  }
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  step(dt);
  draw();
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
