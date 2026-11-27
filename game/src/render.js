// Gobble Dash — render.
// One clear job: draw everything. The turkey, the farmer, the farm and
// the kitchen, the HUD and every screen, all as original canvas vector art.

import { VIEW_WIDTH, VIEW_HEIGHT, GROUND_Y, stageFor } from './config.js';

export function drawTurkey(ctx, x, y, phase, sliding, invulnerable, time) {
  ctx.save();
  ctx.translate(x, y);
  if (invulnerable > 0 && Math.floor(time * 14) % 2 === 0) ctx.globalAlpha = 0.35;

  const legSwing = sliding ? 0 : Math.sin(phase) * 9;
  const bodyBob = sliding ? 0 : Math.abs(Math.sin(phase)) * 2;

  // Fan tail.
  ctx.save();
  ctx.translate(-22, -34 - bodyBob);
  for (let i = -2; i <= 2; i++) {
    ctx.save();
    ctx.rotate((i * 0.42));
    ctx.fillStyle = i % 2 === 0 ? '#8a5a2b' : '#a4713a';
    ctx.beginPath();
    ctx.ellipse(0, -26, 9, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8b04b';
    ctx.beginPath();
    ctx.ellipse(0, -44, 5, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  // Legs.
  ctx.strokeStyle = '#e8912d';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  if (sliding) {
    ctx.beginPath(); ctx.moveTo(-4, -12); ctx.lineTo(14, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(4, -12); ctx.lineTo(20, 0); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.moveTo(-6, -14); ctx.lineTo(-6 + legSwing, 0); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(6, -14); ctx.lineTo(6 - legSwing, 0); ctx.stroke();
  }

  // Body.
  ctx.fillStyle = '#7a4a21';
  ctx.beginPath();
  ctx.ellipse(0, -30 - bodyBob, 26, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8a5a2b';
  ctx.beginPath();
  ctx.ellipse(2, -28 - bodyBob, 20, 17, 0, 0, Math.PI * 2);
  ctx.fill();

  // Wing.
  ctx.fillStyle = '#5d3a1a';
  ctx.beginPath();
  ctx.ellipse(-8, -28 - bodyBob, 13, 9, -0.4, 0, Math.PI * 2);
  ctx.fill();

  // Neck and head.
  ctx.strokeStyle = '#c98f4e';
  ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(16, -44 - bodyBob); ctx.quadraticCurveTo(24, -56, 20, -64 - bodyBob); ctx.stroke();
  ctx.fillStyle = '#e8b04b';
  ctx.beginPath();
  ctx.arc(20, -66 - bodyBob, 11, 0, Math.PI * 2);
  ctx.fill();
  // Beak.
  ctx.fillStyle = '#f08c1e';
  ctx.beginPath();
  ctx.moveTo(29, -68 - bodyBob); ctx.lineTo(40, -64 - bodyBob); ctx.lineTo(29, -60 - bodyBob);
  ctx.closePath(); ctx.fill();
  // Wattle.
  ctx.fillStyle = '#d9382b';
  ctx.beginPath();
  ctx.ellipse(26, -56 - bodyBob, 4, 7, 0.3, 0, Math.PI * 2);
  ctx.fill();
  // Eye.
  ctx.fillStyle = '#1d1d1d';
  ctx.beginPath();
  ctx.arc(23, -69 - bodyBob, 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(24, -70 - bodyBob, 1, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

export function drawFarmer(ctx, x, y, phase, time) {
  ctx.save();
  ctx.translate(x, y);
  const legSwing = Math.sin(phase) * 10;
  const bob = Math.abs(Math.sin(phase)) * 2;

  // Legs (blue overalls).
  ctx.strokeStyle = '#2f5d8a';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-5, -34); ctx.lineTo(-5 + legSwing, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(5, -34); ctx.lineTo(5 - legSwing, 0); ctx.stroke();

  // Body: red plaid shirt.
  ctx.fillStyle = '#b03a2e';
  ctx.fillRect(-14, -62 - bob, 28, 30);
  ctx.strokeStyle = '#7d241c';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-14, -52 - bob); ctx.lineTo(14, -52 - bob); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-14, -42 - bob); ctx.lineTo(14, -42 - bob); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-4, -62 - bob); ctx.lineTo(-4, -32 - bob); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(6, -62 - bob); ctx.lineTo(6, -32 - bob); ctx.stroke();

  // Arm reaching forward, pitchfork in hand.
  ctx.strokeStyle = '#b03a2e';
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(10, -56 - bob); ctx.lineTo(26, -44 - bob); ctx.stroke();
  ctx.strokeStyle = '#8a6d3b';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(26, -72 - bob); ctx.lineTo(26, -30 - bob); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(20, -72 - bob); ctx.lineTo(20, -60 - bob); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(26, -72 - bob); ctx.lineTo(26, -60 - bob); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(32, -72 - bob); ctx.lineTo(32, -60 - bob); ctx.stroke();

  // Head and straw hat.
  ctx.fillStyle = '#f2c89b';
  ctx.beginPath();
  ctx.arc(0, -72 - bob, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8c15a';
  ctx.beginPath();
  ctx.ellipse(0, -80 - bob, 20, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-11, -92 - bob, 22, 12);
  // Angry eyes and moustache.
  ctx.strokeStyle = '#1d1d1d';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-8, -76 - bob); ctx.lineTo(-3, -74 - bob); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(8, -76 - bob); ctx.lineTo(3, -74 - bob); ctx.stroke();
  ctx.fillStyle = '#5d3a1a';
  ctx.fillRect(-7, -66 - bob, 14, 4);

  ctx.restore();
}

function drawFence(ctx, o) {
  ctx.fillStyle = '#a4713a';
  ctx.fillRect(o.x, o.y + 8, o.w, 10);
  ctx.fillRect(o.x, o.y + 38, o.w, 10);
  ctx.fillStyle = '#8a5a2b';
  ctx.fillRect(o.x + 2, o.y, 7, o.h);
  ctx.fillRect(o.x + o.w - 9, o.y, 7, o.h);
  ctx.fillStyle = '#c98f4e';
  ctx.beginPath();
  ctx.moveTo(o.x + 2, o.y); ctx.lineTo(o.x + 5.5, o.y - 7); ctx.lineTo(o.x + 9, o.y);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(o.x + o.w - 9, o.y); ctx.lineTo(o.x + o.w - 5.5, o.y - 7); ctx.lineTo(o.x + o.w - 2, o.y);
  ctx.closePath(); ctx.fill();
}

function drawHay(ctx, o) {
  ctx.fillStyle = '#d9a441';
  ctx.beginPath();
  ctx.ellipse(o.x + o.w / 2, o.y + o.h - 16, o.w / 2, 26, 0, Math.PI, 0);
  ctx.fill();
  ctx.strokeStyle = '#b57f2a';
  ctx.lineWidth = 2;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(o.x + o.w / 2 + i * 12, o.y + o.h - 40);
    ctx.quadraticCurveTo(o.x + o.w / 2 + i * 14, o.y + o.h - 22, o.x + o.w / 2 + i * 12, o.y + o.h - 4);
    ctx.stroke();
  }
}

function drawPumpkin(ctx, o) {
  ctx.fillStyle = '#e8721c';
  ctx.beginPath();
  ctx.ellipse(o.x + o.w / 2, o.y + o.h / 2 + 6, o.w / 2, o.h / 2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c85a10';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(o.x + o.w / 2 - 10, o.y + o.h / 2 + 6, 7, o.h / 2 - 2, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(o.x + o.w / 2 + 10, o.y + o.h / 2 + 6, 7, o.h / 2 - 2, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#4a7a2e';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(o.x + o.w / 2, o.y + 4); ctx.lineTo(o.x + o.w / 2 + 3, o.y - 6); ctx.stroke();
}

function drawKnife(ctx, o, time) {
  const sway = Math.sin(time * 6 + o.bobPhase) * 3;
  ctx.save();
  ctx.translate(o.x + o.w / 2, o.y + o.h / 2 + sway);
  ctx.rotate(-0.5);
  // Blade.
  ctx.fillStyle = '#dfe6ea';
  ctx.beginPath();
  ctx.moveTo(-26, -6); ctx.lineTo(10, -10); ctx.lineTo(24, 0); ctx.lineTo(10, 8); ctx.lineTo(-26, 6);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#9aa5ab';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(-22, -4); ctx.lineTo(12, -7); ctx.stroke();
  // Handle.
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(-34, -7, 12, 14);
  ctx.restore();
  // Glint.
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fillRect(o.x + 18, o.y + 4 + sway, 10, 2);
}

function drawPin(ctx, o, time) {
  const roll = time * 8 + o.bobPhase;
  ctx.save();
  ctx.translate(o.x + o.w / 2, o.y + o.h / 2);
  ctx.rotate(roll * 0.15);
  ctx.fillStyle = '#c98f4e';
  ctx.beginPath();
  ctx.roundRect(-o.w / 2, -9, o.w, 18, 9);
  ctx.fill();
  ctx.fillStyle = '#a4713a';
  ctx.fillRect(-o.w / 2 - 8, -5, 10, 10);
  ctx.fillRect(o.w / 2 - 2, -5, 10, 10);
  ctx.restore();
}

function drawOven(ctx, o, time) {
  ctx.fillStyle = '#4a4a52';
  ctx.fillRect(o.x, o.y, o.w, o.h);
  ctx.fillStyle = '#2e2e34';
  ctx.fillRect(o.x + 6, o.y + 8, o.w - 12, o.h - 50);
  // Fire inside the open door.
  const flicker = Math.sin(time * 11) * 4;
  ctx.fillStyle = '#ff7b1c';
  ctx.beginPath();
  ctx.moveTo(o.x + 16, o.y + o.h - 44);
  ctx.quadraticCurveTo(o.x + 26, o.y + o.h - 78 - flicker, o.x + 36, o.y + o.h - 44);
  ctx.quadraticCurveTo(o.x + 46, o.y + o.h - 82 + flicker, o.x + 56, o.y + o.h - 44);
  ctx.quadraticCurveTo(o.x + 66, o.y + o.h - 76 - flicker, o.x + o.w - 16, o.y + o.h - 44);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffd23f';
  ctx.beginPath();
  ctx.ellipse(o.x + o.w / 2, o.y + o.h - 48, 16, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  // Dials and a hot sign.
  ctx.fillStyle = '#e8e8e8';
  ctx.beginPath(); ctx.arc(o.x + 18, o.y + 14, 5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(o.x + 38, o.y + 14, 5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ff5d5d';
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('HOT!', o.x + o.w / 2, o.y + 34);
}

function drawPot(ctx, o) {
  ctx.fillStyle = '#3a3a42';
  ctx.beginPath();
  ctx.ellipse(o.x + o.w / 2, o.y + o.h - 12, o.w / 2, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(o.x, o.y + 10, o.w, o.h - 22);
  ctx.fillStyle = '#55555e';
  ctx.fillRect(o.x - 6, o.y + 12, 8, 8);
  ctx.fillRect(o.x + o.w - 2, o.y + 12, 8, 8);
  // Steam.
  ctx.strokeStyle = 'rgba(255,255,255,0.6)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(o.x + o.w / 2 - 10, o.y + 4);
  ctx.quadraticCurveTo(o.x + o.w / 2 - 14, o.y - 8, o.x + o.w / 2 - 8, o.y - 16);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(o.x + o.w / 2 + 10, o.y + 4);
  ctx.quadraticCurveTo(o.x + o.w / 2 + 14, o.y - 8, o.x + o.w / 2 + 8, o.y - 16);
  ctx.stroke();
}

export function drawObstacle(ctx, o, time) {
  if (o.type === 'fence') drawFence(ctx, o);
  else if (o.type === 'hay') drawHay(ctx, o);
  else if (o.type === 'pumpkin') drawPumpkin(ctx, o);
  else if (o.type === 'knife') drawKnife(ctx, o, time);
  else if (o.type === 'pin') drawPin(ctx, o, time);
  else if (o.type === 'oven') drawOven(ctx, o, time);
  else if (o.type === 'pot') drawPot(ctx, o);
  // Danger marker above tall jump obstacles.
  if (o.kind === 'jump' && o.h >= 58) {
    ctx.fillStyle = '#ff5d5d';
    ctx.font = 'bold 16px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('!', o.x + o.w / 2, o.y - 10);
  }
}

export function drawPickup(ctx, pickup, time) {
  const bobY = pickup.y + Math.sin(time * 3 + pickup.bobPhase) * 4;
  if (pickup.kind === 'feather') {
    ctx.save();
    ctx.translate(pickup.x, bobY);
    ctx.rotate(Math.sin(time * 2 + pickup.bobPhase) * 0.3);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(0, 0, 7, 16, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#c98f4e';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(-4, 14); ctx.stroke();
    ctx.restore();
    return;
  }
  const golden = pickup.kind === 'golden';
  const radius = golden ? 15 : 11;
  ctx.fillStyle = golden ? '#ffb703' : '#ffd23f';
  ctx.beginPath();
  ctx.arc(pickup.x, bobY, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = golden ? '#e08a00' : '#e0a800';
  ctx.lineWidth = 2;
  ctx.stroke();
  // Corn kernels.
  ctx.fillStyle = golden ? '#fff3b0' : '#fff0a0';
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.arc(pickup.x + i * 6, bobY - 4, 2.2, 0, Math.PI * 2);
    ctx.arc(pickup.x + i * 6, bobY + 4, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  if (golden) {
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 12px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('★', pickup.x, bobY - radius - 4);
  }
}

function drawBackground(ctx, world, stage) {
  // Sky.
  const sky = ctx.createLinearGradient(0, 0, 0, VIEW_HEIGHT);
  sky.addColorStop(0, stage.skyTop);
  sky.addColorStop(1, stage.skyBottom);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);

  // Sun (outdoors only: the kitchen has a round window instead).
  if (stage.name === 'THE KITCHEN') {
    ctx.fillStyle = '#2e1a12';
    ctx.beginPath();
    ctx.arc(820, 84, 52, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f7b267';
    ctx.beginPath();
    ctx.arc(820, 84, 40, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#6b3a2a';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(820, 84, 52, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(820, 32); ctx.lineTo(820, 136); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(768, 84); ctx.lineTo(872, 84); ctx.stroke();
  } else {
    ctx.fillStyle = '#fff3b0';
    ctx.beginPath();
    ctx.arc(820, 84, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,243,176,0.35)';
    ctx.beginPath();
    ctx.arc(820, 84, 58, 0, Math.PI * 2);
    ctx.fill();
  }

  // Clouds drift with the scroll (outdoors only).
  if (stage.name !== 'THE KITCHEN') {
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    for (let i = 0; i < 4; i++) {
      const cx = ((i * 320 - world.scrollX * 0.15) % 1200 + 1200) % 1200 - 120;
      const cy = 56 + i * 34;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 52, 18, 0, 0, Math.PI * 2);
      ctx.ellipse(cx + 34, cy + 4, 36, 14, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Far hills.
  ctx.fillStyle = stage.hillFar;
  ctx.beginPath();
  ctx.moveTo(0, GROUND_Y);
  for (let x = 0; x <= VIEW_WIDTH; x += 60) {
    ctx.lineTo(x, GROUND_Y - 96 - Math.sin((x + world.scrollX * 0.3) * 0.008) * 34);
  }
  ctx.lineTo(VIEW_WIDTH, GROUND_Y);
  ctx.closePath();
  ctx.fill();

  // Kitchen stage: a window frame and hanging pots instead of hills.
  if (stage.name === 'THE KITCHEN') {
    ctx.fillStyle = '#6b3a2a';
    ctx.fillRect(0, 90, VIEW_WIDTH, 10);
    ctx.fillStyle = '#8a5a2b';
    for (let i = 0; i < 5; i++) {
      const px = 90 + i * 180 - (world.scrollX * 0.5 % 180);
      ctx.fillRect(px, 100, 6, 34);
      ctx.beginPath();
      ctx.arc(px + 3, 146, 16, 0, Math.PI * 2);
      ctx.fillStyle = '#3a3a42';
      ctx.fill();
      ctx.fillStyle = '#8a5a2b';
    }
  } else {
    // Farm props on the far hill: barn, trees, windmill.
    const barnX = 640 - (world.scrollX * 0.5 % 960);
    ctx.fillStyle = '#a83226';
    ctx.fillRect(barnX, GROUND_Y - 150, 110, 112);
    ctx.fillStyle = '#7d241c';
    ctx.beginPath();
    ctx.moveTo(barnX - 8, GROUND_Y - 150);
    ctx.lineTo(barnX + 55, GROUND_Y - 186);
    ctx.lineTo(barnX + 118, GROUND_Y - 150);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffe3a3';
    ctx.fillRect(barnX + 42, GROUND_Y - 64, 26, 26);
    for (let i = 0; i < 3; i++) {
      const tx = ((i * 380 + 160 - world.scrollX * 0.4) % 1100 + 1100) % 1100 - 60;
      ctx.fillStyle = '#5d3a1a';
      ctx.fillRect(tx, GROUND_Y - 118, 10, 52);
      ctx.fillStyle = '#c96a1e';
      ctx.beginPath();
      ctx.arc(tx + 5, GROUND_Y - 128, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e8721c';
      ctx.beginPath();
      ctx.arc(tx - 14, GROUND_Y - 112, 16, 0, Math.PI * 2);
      ctx.arc(tx + 22, GROUND_Y - 116, 14, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Near ground.
  ctx.fillStyle = stage.ground;
  ctx.fillRect(0, GROUND_Y, VIEW_WIDTH, VIEW_HEIGHT - GROUND_Y);
  ctx.fillStyle = stage.grass;
  ctx.fillRect(0, GROUND_Y, VIEW_WIDTH, 12);
  // Ground dashes rushing past.
  ctx.strokeStyle = 'rgba(0,0,0,0.18)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 14; i++) {
    const gx = ((i * 90 - world.scrollX) % 1260 + 1260) % 1260 - 150;
    ctx.beginPath();
    ctx.moveTo(gx, GROUND_Y + 34);
    ctx.lineTo(gx + 34, GROUND_Y + 34);
    ctx.stroke();
  }
  // Grass tufts.
  ctx.strokeStyle = stage.grass;
  ctx.lineWidth = 2;
  for (let i = 0; i < 18; i++) {
    const gx = ((i * 67 - world.scrollX * 1.2) % 1080 + 1080) % 1080 - 60;
    ctx.beginPath();
    ctx.moveTo(gx, GROUND_Y + 8);
    ctx.lineTo(gx - 4, GROUND_Y - 4);
    ctx.moveTo(gx + 4, GROUND_Y + 8);
    ctx.lineTo(gx + 8, GROUND_Y - 4);
    ctx.stroke();
  }
}

function drawHud(ctx, world, muted) {
  ctx.save();
  // Top bar.
  ctx.fillStyle = 'rgba(43,24,10,0.72)';
  ctx.beginPath();
  ctx.roundRect(10, 10, VIEW_WIDTH - 20, 52, 12);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'left';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('SCORE', 26, 30);
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText(String(Math.floor(world.score)), 26, 52);

  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('DISTANCE', 200, 30);
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText(Math.floor(world.distanceM) + ' m', 200, 52);

  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('STAGE', 380, 30);
  ctx.font = 'bold 18px sans-serif';
  ctx.fillStyle = '#ffd23f';
  ctx.fillText(world.stageName, 380, 52);

  // Lives as feathers.
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('LIVES', 620, 30);
  for (let i = 0; i < 3; i++) {
    ctx.save();
    ctx.translate(640 + i * 30, 44);
    ctx.rotate(0.3);
    ctx.fillStyle = i < world.lives ? '#ffffff' : 'rgba(255,255,255,0.25)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 6, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Farmer gap meter: how close the farmer is.
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('FARMER', 760, 30);
  ctx.fillStyle = 'rgba(255,255,255,0.25)';
  ctx.beginPath();
  ctx.roundRect(760, 38, 120, 12, 6);
  ctx.fill();
  const gapRatio = Math.max(0, Math.min(1, world.farmerGap / 150));
  ctx.fillStyle = gapRatio > 0.5 ? '#7fae4c' : gapRatio > 0.25 ? '#ffd23f' : '#ff5d5d';
  ctx.beginPath();
  ctx.roundRect(760, 38, 120 * gapRatio, 12, 6);
  ctx.fill();

  // Mute state, bottom-right so it never collides with the top bar.
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.font = 'bold 14px sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(muted ? 'MUTED (M)' : 'SOUND ON (M)', VIEW_WIDTH - 14, VIEW_HEIGHT - 14);
  ctx.textAlign = 'left';

  // Stage message banner.
  if (world.messageTimer > 0) {
    ctx.globalAlpha = Math.min(1, world.messageTimer);
    ctx.fillStyle = 'rgba(43,24,10,0.8)';
    const msgW = ctx.measureText(world.message).width + 48;
    ctx.beginPath();
    ctx.roundRect((VIEW_WIDTH - msgW) / 2, 84, msgW, 40, 10);
    ctx.fill();
    ctx.fillStyle = '#ffd23f';
    ctx.font = 'bold 22px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(world.message, VIEW_WIDTH / 2, 112);
    ctx.textAlign = 'left';
    ctx.globalAlpha = 1;
  }
  ctx.restore();
}

function drawButton(ctx, x, y, w, h, label) {
  ctx.fillStyle = '#d9382b';
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 12);
  ctx.fill();
  ctx.strokeStyle = '#8f1d12';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 22px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, x + w / 2, y + h / 2 + 8);
  ctx.textAlign = 'left';
}

export function drawTitle(ctx, world, time) {
  const stage = stageFor(0);
  drawBackground(ctx, world, stage);
  // The turkey poses on the lawn, the farmer lurks at the edge.
  drawTurkey(ctx, 170, GROUND_Y, Math.sin(time * 2) * 0.4, false, 0, time);
  drawFarmer(ctx, 830, GROUND_Y, time * 6, time);
  ctx.fillStyle = 'rgba(43,24,10,0.55)';
  ctx.beginPath();
  ctx.roundRect(120, 60, VIEW_WIDTH - 240, 150, 18);
  ctx.fill();
  ctx.fillStyle = '#ffd23f';
  ctx.font = 'bold 64px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('GOBBLE DASH', VIEW_WIDTH / 2, 128);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 24px sans-serif';
  ctx.fillText("A TURKEY'S GREAT ESCAPE", VIEW_WIDTH / 2, 164);
  ctx.font = '18px sans-serif';
  ctx.fillStyle = '#ffe3a3';
  ctx.fillText('Thanksgiving is coming. The farmer is coming faster. RUN!', VIEW_WIDTH / 2, 194);

  drawButton(ctx, VIEW_WIDTH / 2 - 130, 250, 260, 56, '▶  START THE RUN');
  ctx.fillStyle = '#ffffff';
  ctx.font = '17px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SPACE / ↑ / CLICK — jump (twice for a double jump)', VIEW_WIDTH / 2, 340);
  ctx.fillText('↓ — slide under the carving knives', VIEW_WIDTH / 2, 366);
  ctx.fillText('Grab corn to score and slow the farmer. Reach 1500 m to escape!', VIEW_WIDTH / 2, 392);
  ctx.fillText('Dodge fences, hay bales, pumpkins, ovens and knives.', VIEW_WIDTH / 2, 418);
  if (world.best > 0) {
    ctx.fillStyle = '#ffd23f';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('BEST SCORE: ' + world.best, VIEW_WIDTH / 2, 452);
  }
  if (Math.floor(time * 1.6) % 2 === 0) {
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 18px sans-serif';
    ctx.fillText('— PRESS SPACE TO START —', VIEW_WIDTH / 2, 500);
  }
  ctx.textAlign = 'left';
}

export function drawEnd(ctx, world, time) {
  const stage = stageFor(world.distanceM);
  drawBackground(ctx, world, stage);
  const escaped = world.state === 'escaped';
  ctx.fillStyle = escaped ? 'rgba(20,60,20,0.45)' : 'rgba(60,10,10,0.5)';
  ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);

  if (escaped) {
    drawTurkey(ctx, 480, GROUND_Y, Math.sin(time * 3) * 0.5, false, 0, time);
    ctx.fillStyle = '#ffd23f';
    ctx.font = 'bold 60px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ESCAPED!', VIEW_WIDTH / 2, 130);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('The turkey made it past the kitchen and into the wild!', VIEW_WIDTH / 2, 172);
    ctx.font = '18px sans-serif';
    ctx.fillText('No Thanksgiving dinner tonight. Freedom tastes better than gravy.', VIEW_WIDTH / 2, 202);
  } else {
    // The farmer stands over the turkey he just caught, off to the side
    // so the score panel and the button stay clear.
    drawFarmer(ctx, 800, GROUND_Y, time * 5, time);
    // The caught turkey, upside down in the farmer's grip.
    ctx.save();
    ctx.translate(170, GROUND_Y - 30);
    ctx.rotate(Math.PI);
    drawTurkey(ctx, 0, 0, 0, false, 0, time);
    ctx.restore();
    ctx.fillStyle = '#ff5d5d';
    ctx.font = 'bold 60px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('CAUGHT!', VIEW_WIDTH / 2, 130);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('The farmer got the turkey... this time.', VIEW_WIDTH / 2, 172);
    ctx.font = '18px sans-serif';
    ctx.fillText('The oven was already hot. Better luck on the next run!', VIEW_WIDTH / 2, 202);
  }

  ctx.fillStyle = 'rgba(43,24,10,0.72)';
  ctx.beginPath();
  ctx.roundRect(VIEW_WIDTH / 2 - 220, 230, 440, 110, 14);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 18px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SCORE   ' + Math.floor(world.score), VIEW_WIDTH / 2, 268);
  ctx.fillText('DISTANCE   ' + Math.floor(world.distanceM) + ' m', VIEW_WIDTH / 2, 300);
  ctx.fillStyle = '#ffd23f';
  ctx.fillText('BEST   ' + world.best, VIEW_WIDTH / 2, 328);
  ctx.textAlign = 'left';

  drawButton(ctx, VIEW_WIDTH / 2 - 130, 370, 260, 56, '↻  RUN AGAIN');
  if (Math.floor(time * 1.6) % 2 === 0) {
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('— PRESS SPACE TO RUN AGAIN —', VIEW_WIDTH / 2, 466);
    ctx.textAlign = 'left';
  }
}

export function drawPaused(ctx, world) {
  ctx.fillStyle = 'rgba(20,20,20,0.55)';
  ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 48px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PAUSED', VIEW_WIDTH / 2, 250);
  ctx.font = '20px sans-serif';
  ctx.fillText('Press P or click to keep running', VIEW_WIDTH / 2, 290);
  ctx.textAlign = 'left';
}

export function renderWorld(ctx, world, muted) {
  const stage = stageFor(world.distanceM);
  drawBackground(ctx, world, stage);

  // World-space entities (obstacles, pickups) scroll past the turkey.
  ctx.save();
  ctx.translate(-world.scrollX, 0);
  for (const pickup of world.pickups) drawPickup(ctx, pickup, world.time);
  for (const obstacle of world.obstacles) drawObstacle(ctx, obstacle, world.time);
  ctx.restore();

  // The farmer trails behind the turkey by the gap.
  const farmerX = world.turkey.x - world.farmerGap - 46;
  drawFarmer(ctx, farmerX, GROUND_Y, world.time * 9, world.time);

  // Particles.
  for (const particle of world.particles) {
    ctx.globalAlpha = Math.max(0, 1 - particle.age / particle.life);
    ctx.fillStyle = particle.color;
    ctx.fillRect(particle.x, particle.y, particle.size, particle.size);
  }
  ctx.globalAlpha = 1;

  const turkey = world.turkey;
  drawTurkey(ctx, turkey.x, turkey.y, turkey.runPhase, turkey.sliding, world.invulnerable, world.time);

  // Hit flash.
  if (world.flashTimer > 0) {
    ctx.fillStyle = `rgba(255,60,60,${world.flashTimer * 0.5})`;
    ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  }

  drawHud(ctx, world, muted);

  if (world.state === 'paused') drawPaused(ctx, world);
}
