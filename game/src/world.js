// Gobble Dash — world.
// One clear job: the run itself. It owns the turkey, the farmer, the
// obstacles and the corn, spawns them, moves them, scores them and decides
// when the turkey is caught or has escaped.

import {
  GROUND_Y, TURKEY_X, GRAVITY, JUMP_VELOCITY, DOUBLE_JUMP_VELOCITY,
  SLIDE_TIME, MAX_LIVES, FARMER_START_GAP, FARMER_CLOSE_ON_HIT,
  FARMER_FALLBACK_PER_CORN, INVULNERABLE_SECONDS, ESCAPE_DISTANCE_M,
  OBSTACLES, CORN_SCORE, GOLDEN_CORN_SCORE, FEATHER_HEAL,
  stageFor, speedFor, PIXELS_PER_METER,
} from './config.js';

export function makeTurkey() {
  return {
    x: TURKEY_X,
    y: GROUND_Y,
    vy: 0,
    jumps: 0,
    sliding: false,
    slideTimer: 0,
    runPhase: 0,
    width: 56,
    height: 64,
  };
}

export function makeWorld() {
  return {
    state: 'title', // title | playing | paused | caught | escaped
    distanceM: 0,
    score: 0,
    lives: MAX_LIVES,
    farmerGap: FARMER_START_GAP,
    invulnerable: 0,
    speed: 0,
    scrollX: 0,
    turkey: makeTurkey(),
    obstacles: [],
    pickups: [],
    particles: [],
    nextSpawnX: 1250,
    stageName: 'THE FARMYARD',
    message: '',
    messageTimer: 0,
    best: 0,
    flashTimer: 0,
    time: 0,
  };
}

export function startRun(world) {
  const fresh = makeWorld();
  fresh.best = world.best;
  fresh.state = 'playing';
  fresh.speed = 0;
  Object.assign(world, fresh);
  world.state = 'playing';
}

function spawnObstacle(world, x) {
  const stage = stageFor(world.distanceM);
  const type = stage.obstacles[Math.floor(Math.random() * stage.obstacles.length)];
  const def = OBSTACLES[type];
  world.obstacles.push({
    type,
    x,
    y: GROUND_Y - def.h,
    w: def.w,
    h: def.h,
    kind: def.kind,
    score: def.score,
    passed: false,
    bobPhase: Math.random() * Math.PI * 2,
  });
}

function spawnPickup(world, x, y, kind) {
  world.pickups.push({ x, y, kind, taken: false, bobPhase: Math.random() * Math.PI * 2 });
}

function spawnRow(world) {
  const stage = stageFor(world.distanceM);
  const gap = stage.gapMin + Math.random() * (stage.gapMax - stage.gapMin);
  const x = world.nextSpawnX;
  const roll = Math.random();
  if (roll < 0.62) {
    spawnObstacle(world, x);
    // A corn trail sometimes arcs over a jump obstacle.
    if (Math.random() < 0.55) {
      const def = OBSTACLES[world.obstacles[world.obstacles.length - 1].type];
      const topY = GROUND_Y - def.h - 96;
      spawnPickup(world, x - 30, topY + 40, 'corn');
      spawnPickup(world, x + def.w / 2, topY, 'corn');
      spawnPickup(world, x + def.w + 30, topY + 40, 'corn');
    }
  } else if (roll < 0.88) {
    // A flat corn line on the ground.
    for (let i = 0; i < 4; i++) spawnPickup(world, x + i * 46, GROUND_Y - 52, 'corn');
    if (Math.random() < 0.22) spawnPickup(world, x + 190, GROUND_Y - 120, 'golden');
  } else if (roll < 0.96) {
    // Two obstacles close together: a real jump test.
    spawnObstacle(world, x);
    spawnObstacle(world, x + 130);
  } else {
    // A rare feather: one life back, if the turkey is hurt.
    spawnPickup(world, x, GROUND_Y - 110, 'feather');
  }
  world.nextSpawnX = x + gap;
}

function turkeyBox(turkey) {
  if (turkey.sliding) return { x: turkey.x - 26, y: GROUND_Y - 30, w: 62, h: 30 };
  return { x: turkey.x - 24, y: turkey.y - 58, w: 48, h: 58 };
}

function boxesOverlap(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function burst(world, x, y, color, count) {
  for (let i = 0; i < count; i++) {
    world.particles.push({
      x, y,
      vx: (Math.random() - 0.5) * 320,
      vy: -Math.random() * 260 - 40,
      life: 0.5 + Math.random() * 0.4,
      age: 0,
      color,
      size: 3 + Math.random() * 5,
    });
  }
}

export function updateWorld(world, dt, actions, sounds) {
  world.time += dt;

  if (world.state !== 'playing') return;

  const turkey = world.turkey;
  const stage = stageFor(world.distanceM);
  if (stage.name !== world.stageName) {
    world.stageName = stage.name;
    world.message = stage.name + (stage.name === 'THE KITCHEN' ? ' — THE OVEN IS HOT!' : ' — RUN!');
    world.messageTimer = 2.2;
    sounds.playStage();
  }

  // Speed ramps with distance; the turkey eases up to it.
  const targetSpeed = speedFor(world.distanceM);
  world.speed += (targetSpeed - world.speed) * Math.min(1, dt * 1.5);
  const advance = world.speed * dt;
  world.scrollX += advance;
  world.distanceM += advance / PIXELS_PER_METER;
  world.score += advance / PIXELS_PER_METER;

  // Jump, double jump and slide.
  if (actions.jump) {
    if (turkey.y >= GROUND_Y && turkey.jumps === 0) {
      turkey.vy = JUMP_VELOCITY;
      turkey.jumps = 1;
      turkey.sliding = false;
      sounds.playJump();
    } else if (turkey.jumps === 1 && turkey.y < GROUND_Y - 10) {
      turkey.vy = DOUBLE_JUMP_VELOCITY;
      turkey.jumps = 2;
      burst(world, turkey.x - 10, turkey.y, '#ffffff', 8);
      sounds.playDoubleJump();
    }
  }
  turkey.sliding = actions.slideHeld && turkey.y >= GROUND_Y;
  if (turkey.sliding) turkey.slideTimer = SLIDE_TIME;

  turkey.vy += GRAVITY * dt;
  turkey.y += turkey.vy * dt;
  if (turkey.y >= GROUND_Y) {
    turkey.y = GROUND_Y;
    turkey.vy = 0;
    turkey.jumps = 0;
  }
  turkey.runPhase += dt * (turkey.y >= GROUND_Y ? world.speed / 28 : 4);

  if (world.invulnerable > 0) world.invulnerable -= dt;
  if (world.flashTimer > 0) world.flashTimer -= dt;
  if (world.messageTimer > 0) world.messageTimer -= dt;

  // Spawn ahead of the screen.
  while (world.nextSpawnX < world.scrollX + 1400) spawnRow(world);

  // Move and cull obstacles; score the ones the turkey clears.
  // Obstacles live in world coordinates; the screen shows x - scrollX.
  for (const obstacle of world.obstacles) {
    const screenX = obstacle.x - world.scrollX;
    if (!obstacle.passed && screenX + obstacle.w < turkey.x - 24) {
      obstacle.passed = true;
      world.score += obstacle.score;
    }
  }
  world.obstacles = world.obstacles.filter((o) => o.x - world.scrollX + o.w > -100);

  world.pickups = world.pickups.filter((p) => !p.taken && p.x - world.scrollX > -100);

  // Corn: score, and the farmer falls back a little.
  const box = turkeyBox(turkey);
  for (const pickup of world.pickups) {
    if (pickup.taken) continue;
    const screenX = pickup.x - world.scrollX;
    const bobY = pickup.y + Math.sin(world.time * 3 + pickup.bobPhase) * 4;
    if (boxesOverlap(box, { x: screenX - 16, y: bobY - 16, w: 32, h: 32 })) {
      pickup.taken = true;
      if (pickup.kind === 'corn') {
        world.score += CORN_SCORE;
        world.farmerGap = Math.min(FARMER_START_GAP, world.farmerGap + FARMER_FALLBACK_PER_CORN);
        burst(world, screenX, bobY, '#ffd23f', 8);
        sounds.playCorn();
      } else if (pickup.kind === 'golden') {
        world.score += GOLDEN_CORN_SCORE;
        world.farmerGap = Math.min(FARMER_START_GAP, world.farmerGap + FARMER_FALLBACK_PER_CORN * 2);
        burst(world, screenX, bobY, '#ffb703', 14);
        sounds.playGoldenCorn();
      } else if (pickup.kind === 'feather') {
        world.lives = Math.min(MAX_LIVES, world.lives + FEATHER_HEAL);
        burst(world, screenX, bobY, '#ffffff', 12);
        sounds.playGoldenCorn();
      }
    }
  }

  // Hits: a stumble costs a life and lets the farmer close in.
  if (world.invulnerable <= 0) {
    for (const obstacle of world.obstacles) {
      const obstacleBox = { x: obstacle.x - world.scrollX, y: obstacle.y, w: obstacle.w, h: obstacle.h };
      if (boxesOverlap(box, obstacleBox)) {
        world.lives -= 1;
        world.farmerGap -= FARMER_CLOSE_ON_HIT;
        world.invulnerable = INVULNERABLE_SECONDS;
        world.flashTimer = 0.5;
        burst(world, turkey.x, turkey.y - 30, '#ff5d5d', 16);
        sounds.playHit();
        if (world.lives <= 0 || world.farmerGap <= 0) {
          catchTurkey(world, sounds);
          return;
        }
        break;
      }
    }
  }

  // Particles.
  for (const particle of world.particles) {
    particle.age += dt;
    particle.x += particle.vx * dt - advance * 0.4;
    particle.y += particle.vy * dt;
    particle.vy += 900 * dt;
  }
  world.particles = world.particles.filter((p) => p.age < p.life);

  // Escaped!
  if (world.distanceM >= ESCAPE_DISTANCE_M) {
    world.state = 'escaped';
    world.best = Math.max(world.best, Math.floor(world.score));
    sounds.playEscaped();
  }
}

function catchTurkey(world, sounds) {
  world.state = 'caught';
  world.best = Math.max(world.best, Math.floor(world.score));
  burst(world, world.turkey.x, world.turkey.y - 30, '#c97b4a', 24);
  sounds.playCaught();
}

// Build a fixed scene for a screenshot: same render code, no randomness
// in the frame. `kind` is 'start' | 'play' | 'kitchen' | 'end'.
export function buildShotScene(world, kind) {
  const fresh = makeWorld();
  Object.assign(world, fresh);
  world.best = 4230;
  if (kind === 'start') {
    world.state = 'title';
    world.score = 0;
    world.distanceM = 0;
    return;
  }
  if (kind === 'end') {
    world.state = 'caught';
    world.score = 1840;
    world.distanceM = 612;
    world.lives = 0;
    world.farmerGap = 0;
    return;
  }
  world.state = 'playing';
  world.speed = kind === 'kitchen' ? 430 : 340;
  world.distanceM = kind === 'kitchen' ? 1040 : 212;
  world.score = kind === 'kitchen' ? 2680 : 840;
  world.stageName = stageFor(world.distanceM).name;
  world.lives = 2;
  world.farmerGap = 96;
  world.scrollX = 0;
  const turkey = world.turkey;
  if (kind === 'play') {
    turkey.y = GROUND_Y - 96;
    turkey.vy = -320;
    turkey.jumps = 1;
    turkey.runPhase = 1.2;
    world.obstacles.push({ type: 'knife', x: 330, y: GROUND_Y - 26, w: 58, h: 26, kind: 'slide', score: 10, passed: false, bobPhase: 0 });
    world.obstacles.push({ type: 'fence', x: 620, y: GROUND_Y - 74, w: 34, h: 74, kind: 'jump', score: 5, passed: false, bobPhase: 0 });
    world.obstacles.push({ type: 'hay', x: 830, y: GROUND_Y - 58, w: 72, h: 58, kind: 'jump', score: 5, passed: false, bobPhase: 0 });
    world.pickups.push({ x: 300, y: GROUND_Y - 190, kind: 'corn', taken: false, bobPhase: 0 });
    world.pickups.push({ x: 360, y: GROUND_Y - 210, kind: 'corn', taken: false, bobPhase: 0 });
    world.pickups.push({ x: 520, y: GROUND_Y - 200, kind: 'golden', taken: false, bobPhase: 0 });
  } else {
    turkey.y = GROUND_Y;
    turkey.runPhase = 2.4;
    world.obstacles.push({ type: 'oven', x: 560, y: GROUND_Y - 118, w: 86, h: 118, kind: 'jump', score: 15, passed: false, bobPhase: 0 });
    world.obstacles.push({ type: 'pot', x: 760, y: GROUND_Y - 44, w: 56, h: 44, kind: 'jump', score: 10, passed: false, bobPhase: 0 });
    world.obstacles.push({ type: 'knife', x: 880, y: GROUND_Y - 26, w: 58, h: 26, kind: 'slide', score: 10, passed: false, bobPhase: 0 });
    world.pickups.push({ x: 500, y: GROUND_Y - 170, kind: 'corn', taken: false, bobPhase: 0 });
    world.pickups.push({ x: 700, y: GROUND_Y - 200, kind: 'golden', taken: false, bobPhase: 0 });
  }
}
