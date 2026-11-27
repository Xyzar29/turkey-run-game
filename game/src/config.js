// Gobble Dash — tuning, stages and palettes.
// One clear job: every number the game balances on lives here, so the
// world, the renderer and the loop all read the same truth.

export const VIEW_WIDTH = 960;
export const VIEW_HEIGHT = 540;
export const GROUND_Y = 452;
export const TURKEY_X = 190;

export const GRAVITY = 2300;
export const JUMP_VELOCITY = -820;
export const DOUBLE_JUMP_VELOCITY = -760;
export const SLIDE_TIME = 0.55;

export const START_SPEED = 265;
export const MAX_SPEED = 540;
export const SPEED_PER_100M = 14;
export const PIXELS_PER_METER = 50;

export const MAX_LIVES = 3;
export const FARMER_START_GAP = 150;
export const FARMER_CLOSE_ON_HIT = 58;
export const FARMER_FALLBACK_PER_CORN = 9;
export const INVULNERABLE_SECONDS = 1.3;

export const ESCAPE_DISTANCE_M = 1500;

// Stages: the run grows harder from the farmyard to the kitchen.
export const STAGES = [
  {
    name: 'THE FARMYARD',
    fromM: 0,
    toM: 400,
    skyTop: '#f7b267',
    skyBottom: '#ffe3a3',
    hillFar: '#c98f4e',
    hillNear: '#a4713a',
    ground: '#8a5a2b',
    grass: '#7fae4c',
    obstacles: ['fence', 'hay', 'pumpkin'],
    gapMin: 340,
    gapMax: 560,
  },
  {
    name: 'THE BARN',
    fromM: 400,
    toM: 900,
    skyTop: '#e07840',
    skyBottom: '#f9c784',
    hillFar: '#9c5a33',
    hillNear: '#7d4526',
    ground: '#6e4423',
    grass: '#8fae4c',
    obstacles: ['fence', 'hay', 'pumpkin', 'knife', 'pin'],
    gapMin: 270,
    gapMax: 470,
  },
  {
    name: 'THE KITCHEN',
    fromM: 900,
    toM: Infinity,
    skyTop: '#7a3b2e',
    skyBottom: '#e8a35c',
    hillFar: '#5d2a20',
    hillNear: '#47211a',
    ground: '#4a2c1e',
    grass: '#6d8a3f',
    obstacles: ['fence', 'oven', 'pot', 'knife', 'pin', 'hay'],
    gapMin: 240,
    gapMax: 430,
  },
];

// Obstacle shapes: width, height, whether the turkey must jump or slide.
export const OBSTACLES = {
  fence:   { w: 34, h: 74, kind: 'jump', score: 5 },
  hay:     { w: 72, h: 58, kind: 'jump', score: 5 },
  pumpkin: { w: 46, h: 34, kind: 'jump', score: 5 },
  knife:   { w: 58, h: 26, kind: 'slide', score: 10 },
  pin:     { w: 64, h: 30, kind: 'jump', score: 10 },
  oven:    { w: 86, h: 118, kind: 'jump', score: 15 },
  pot:     { w: 56, h: 44, kind: 'jump', score: 10 },
};

export const CORN_SCORE = 10;
export const GOLDEN_CORN_SCORE = 50;
export const FEATHER_HEAL = 1;

export function stageFor(distanceM) {
  for (const stage of STAGES) {
    if (distanceM >= stage.fromM && distanceM < stage.toM) return stage;
  }
  return STAGES[STAGES.length - 1];
}

export function speedFor(distanceM) {
  const speed = START_SPEED + Math.floor(distanceM / 100) * SPEED_PER_100M;
  return Math.min(speed, MAX_SPEED);
}
