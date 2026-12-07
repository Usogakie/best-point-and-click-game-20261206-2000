// art.js — paints the whole scene on canvas: dusk sky, sea, lighthouse,
// keeper's cottage, cliff, table, sea-chest and lamp post. No images, only
// gradients and shapes, so the game ships no asset files at all.

// Fixed star positions, so every render is identical.
const STARS = [
  [60, 60, 2], [180, 40, 1.5], [300, 90, 2], [420, 50, 1.5], [540, 70, 2],
  [660, 36, 1.5], [780, 80, 2], [900, 44, 1.5], [1020, 70, 2], [1140, 48, 1.5],
  [1230, 110, 2], [240, 130, 1.5], [960, 130, 1.5], [90, 170, 1.5], [1180, 180, 2],
  [360, 150, 1.5], [700, 120, 1.5], [520, 160, 1], [840, 170, 1], [1080, 200, 1.5],
];

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function drawSky(ctx, w, h, dawn) {
  const sky = ctx.createLinearGradient(0, 0, 0, 430);
  if (dawn) {
    sky.addColorStop(0, '#274b73');
    sky.addColorStop(0.55, '#7d6a8c');
    sky.addColorStop(0.85, '#e8a56b');
    sky.addColorStop(1, '#ffd9a0');
  } else {
    sky.addColorStop(0, '#141b38');
    sky.addColorStop(0.55, '#3c2a55');
    sky.addColorStop(0.85, '#8a4a52');
    sky.addColorStop(1, '#d97b4a');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, 432);

  // Stars only while it is still dusk.
  if (!dawn) {
    ctx.fillStyle = '#fff8e0';
    for (const [x, y, r] of STARS) {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Low sun sinking (dusk) or risen (dawn).
  const sunY = dawn ? 330 : 392;
  const sunX = dawn ? 1080 : 980;
  const glow = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, 130);
  glow.addColorStop(0, dawn ? 'rgba(255, 236, 180, 0.95)' : 'rgba(255, 190, 110, 0.9)');
  glow.addColorStop(0.4, dawn ? 'rgba(255, 210, 130, 0.45)' : 'rgba(255, 150, 80, 0.4)');
  glow.addColorStop(1, 'rgba(255, 150, 80, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(sunX - 140, sunY - 140, 280, 280);
  ctx.fillStyle = dawn ? '#ffeec0' : '#ffb46a';
  ctx.beginPath();
  ctx.arc(sunX, sunY, dawn ? 34 : 30, 0, Math.PI * 2);
  ctx.fill();
}

export function drawSea(ctx, w, dawn) {
  const sea = ctx.createLinearGradient(0, 430, 0, 560);
  if (dawn) {
    sea.addColorStop(0, '#e8a56b');
    sea.addColorStop(0.5, '#4a6a8c');
    sea.addColorStop(1, '#2c4a6e');
  } else {
    sea.addColorStop(0, '#c96f3f');
    sea.addColorStop(0.5, '#3a3f6e');
    sea.addColorStop(1, '#232a52');
  }
  ctx.fillStyle = sea;
  ctx.fillRect(0, 430, w, 132);

  // Wave lines and a glitter path under the sun.
  ctx.strokeStyle = dawn ? 'rgba(255, 230, 170, 0.55)' : 'rgba(255, 180, 110, 0.5)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i += 1) {
    const y = 448 + i * 20;
    ctx.beginPath();
    ctx.moveTo(880, y);
    ctx.lineTo(1120, y);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 4; i += 1) {
    const y = 458 + i * 26;
    ctx.beginPath();
    ctx.moveTo(60, y);
    ctx.quadraticCurveTo(200, y - 6, 340, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(560, y + 8);
    ctx.quadraticCurveTo(700, y + 2, 820, y + 8);
    ctx.stroke();
  }
}

export function drawLighthouse(ctx, lit, t) {
  const x = 150;
  const baseY = 560;
  // Tower: tapered, cream with two red bands.
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.moveTo(x - 46, baseY);
  ctx.lineTo(x - 30, baseY - 300);
  ctx.lineTo(x + 30, baseY - 300);
  ctx.lineTo(x + 46, baseY);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#a83c34';
  ctx.fillRect(x - 41, baseY - 110, 82, 34);
  ctx.fillRect(x - 35, baseY - 220, 70, 34);
  // Gallery and lamp room.
  ctx.fillStyle = '#2c2c3a';
  ctx.fillRect(x - 38, baseY - 312, 76, 12);
  ctx.fillStyle = lit ? '#ffe9a8' : '#3a3f55';
  ctx.fillRect(x - 26, baseY - 344, 52, 32);
  ctx.fillStyle = '#2c2c3a';
  ctx.beginPath();
  ctx.moveTo(x - 32, baseY - 344);
  ctx.lineTo(x, baseY - 366);
  ctx.lineTo(x + 32, baseY - 344);
  ctx.closePath();
  ctx.fill();
  // Rock the tower stands on.
  ctx.fillStyle = '#3a3f55';
  ctx.beginPath();
  ctx.moveTo(x - 70, baseY);
  ctx.lineTo(x - 52, baseY - 26);
  ctx.lineTo(x + 52, baseY - 26);
  ctx.lineTo(x + 70, baseY);
  ctx.closePath();
  ctx.fill();

  if (lit) {
    // Warm glow in the lamp room.
    const glow = ctx.createRadialGradient(x, baseY - 328, 4, x, baseY - 328, 90);
    glow.addColorStop(0, 'rgba(255, 233, 168, 0.9)');
    glow.addColorStop(1, 'rgba(255, 233, 168, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x - 95, baseY - 423, 190, 190);
    // Sweeping beam, fixed angle for screenshots, slow sweep in play.
    const angle = -0.5 + Math.sin(t * 0.35) * 0.22;
    ctx.save();
    ctx.translate(x, baseY - 328);
    ctx.rotate(angle);
    const beam = ctx.createLinearGradient(0, 0, 900, 0);
    beam.addColorStop(0, 'rgba(255, 240, 190, 0.5)');
    beam.addColorStop(1, 'rgba(255, 240, 190, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, -14);
    ctx.lineTo(900, -64);
    ctx.lineTo(900, 64);
    ctx.lineTo(0, 14);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

export function drawCottage(ctx) {
  // Walls.
  ctx.fillStyle = '#c9a06a';
  ctx.fillRect(380, 380, 320, 180);
  // Timber framing.
  ctx.fillStyle = '#6e4a26';
  ctx.fillRect(380, 380, 320, 10);
  ctx.fillRect(380, 470, 320, 8);
  ctx.fillRect(380, 380, 10, 180);
  ctx.fillRect(690, 380, 10, 180);
  ctx.fillRect(530, 380, 10, 180);
  // Roof.
  ctx.fillStyle = '#7a3b32';
  ctx.beginPath();
  ctx.moveTo(360, 384);
  ctx.lineTo(540, 292);
  ctx.lineTo(720, 384);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#5d2d26';
  ctx.fillRect(352, 380, 376, 10);
  // Chimney with smoke dots.
  ctx.fillStyle = '#8a7a68';
  ctx.fillRect(648, 300, 26, 70);
  ctx.fillStyle = 'rgba(220, 220, 220, 0.5)';
  ctx.beginPath();
  ctx.arc(664, 288, 7, 0, Math.PI * 2);
  ctx.arc(672, 268, 9, 0, Math.PI * 2);
  ctx.arc(684, 246, 11, 0, Math.PI * 2);
  ctx.fill();
  // Door.
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(496, 452, 62, 108);
  ctx.fillStyle = '#d9b06a';
  ctx.beginPath();
  ctx.arc(548, 508, 4, 0, Math.PI * 2);
  ctx.fill();
  // Warm window.
  ctx.fillStyle = '#ffd98a';
  roundRect(ctx, 606, 420, 66, 58, 6);
  ctx.fill();
  ctx.strokeStyle = '#4a3220';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(639, 420);
  ctx.lineTo(639, 478);
  ctx.moveTo(606, 449);
  ctx.lineTo(672, 449);
  ctx.stroke();
  // Window glow spilling onto the cliff.
  const glow = ctx.createRadialGradient(639, 449, 4, 639, 449, 110);
  glow.addColorStop(0, 'rgba(255, 217, 138, 0.35)');
  glow.addColorStop(1, 'rgba(255, 217, 138, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(529, 339, 220, 220);
}

export function drawCliff(ctx, w) {
  const ground = ctx.createLinearGradient(0, 556, 0, 720);
  ground.addColorStop(0, '#4a5a3a');
  ground.addColorStop(0.4, '#33402a');
  ground.addColorStop(1, '#1e2618');
  ctx.fillStyle = ground;
  ctx.fillRect(0, 556, w, 164);
  // Grass tufts.
  ctx.strokeStyle = '#5a7046';
  ctx.lineWidth = 2;
  const tufts = [40, 120, 250, 330, 760, 830, 960, 1040, 1180, 1240];
  for (const x of tufts) {
    ctx.beginPath();
    ctx.moveTo(x, 566);
    ctx.lineTo(x - 5, 552);
    ctx.moveTo(x + 6, 566);
    ctx.lineTo(x + 10, 550);
    ctx.moveTo(x + 12, 566);
    ctx.lineTo(x + 18, 554);
    ctx.stroke();
  }
  // Rocks.
  ctx.fillStyle = '#4a4a58';
  ctx.beginPath();
  ctx.ellipse(300, 600, 26, 12, 0, 0, Math.PI * 2);
  ctx.ellipse(1150, 620, 34, 14, 0, 0, Math.PI * 2);
  ctx.fill();
}

export function drawTable(ctx, hasKey) {
  // Small wooden table right of the cottage.
  ctx.fillStyle = '#6e4a26';
  ctx.fillRect(838, 516, 88, 10);
  ctx.fillRect(846, 526, 8, 34);
  ctx.fillRect(910, 526, 8, 34);
  if (!hasKey) {
    drawBrassKey(ctx, 882, 500, 1);
  }
}

export function drawBrassKey(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#e8c25a';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(-14, 0, 9, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-5, 0);
  ctx.lineTo(22, 0);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(14, 0);
  ctx.lineTo(14, 9);
  ctx.moveTo(21, 0);
  ctx.lineTo(21, 9);
  ctx.stroke();
  ctx.restore();
}

export function drawChest(ctx, open, hasLens, t) {
  // Sea-chest with a drawer front, between cottage and table.
  const x = 688;
  const y = 516;
  ctx.fillStyle = '#5d3a1e';
  roundRect(ctx, x, y, 84, 48, 6);
  ctx.fill();
  ctx.fillStyle = '#7a4e28';
  ctx.fillRect(x, y, 84, 10);
  ctx.strokeStyle = '#d9b06a';
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 6, y + 16, 72, 28);
  ctx.fillStyle = '#d9b06a';
  ctx.beginPath();
  ctx.arc(x + 42, y + 30, 4, 0, Math.PI * 2);
  ctx.fill();
  if (open && !hasLens) {
    // Drawer slid open, glass lens glowing inside.
    ctx.fillStyle = '#3a2410';
    ctx.fillRect(x + 10, y + 44, 64, 22);
    const pulse = 0.55 + Math.sin(t * 2.4) * 0.25;
    const glow = ctx.createRadialGradient(x + 42, y + 54, 2, x + 42, y + 54, 46);
    glow.addColorStop(0, `rgba(170, 225, 255, ${pulse})`);
    glow.addColorStop(1, 'rgba(170, 225, 255, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x - 6, y + 6, 96, 96);
    drawLens(ctx, x + 42, y + 54, 1);
  }
}

export function drawLens(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = 'rgba(190, 230, 255, 0.9)';
  ctx.beginPath();
  ctx.ellipse(0, 0, 15, 11, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8fb8d8';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-8, -4);
  ctx.lineTo(2, 3);
  ctx.stroke();
  ctx.restore();
}

export function drawLampPost(ctx, fitted, lit, t) {
  // Hook post by the cottage door; the oil lamp hangs from it.
  ctx.strokeStyle = '#2c2c3a';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(430, 560);
  ctx.lineTo(430, 372);
  ctx.lineTo(470, 372);
  ctx.stroke();
  // The lamp itself.
  const x = 470;
  const y = 396;
  ctx.strokeStyle = '#2c2c3a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(470, 372);
  ctx.lineTo(470, 380);
  ctx.stroke();
  ctx.fillStyle = '#3a3f55';
  ctx.beginPath();
  ctx.moveTo(x - 10, y - 18);
  ctx.lineTo(x + 10, y - 18);
  ctx.lineTo(x + 6, y - 26);
  ctx.lineTo(x - 6, y - 26);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = lit ? '#ffe9a8' : '#8a94b8';
  roundRect(ctx, x - 13, y - 18, 26, 30, 5);
  ctx.fill();
  ctx.fillStyle = '#2c2c3a';
  ctx.fillRect(x - 8, y + 12, 16, 6);
  if (fitted && !lit) {
    drawLens(ctx, x, y - 3, 0.55);
  }
  if (lit) {
    const flicker = 0.5 + Math.sin(t * 5) * 0.08;
    const glow = ctx.createRadialGradient(x, y - 3, 4, x, y - 3, 110);
    glow.addColorStop(0, `rgba(255, 233, 168, ${flicker})`);
    glow.addColorStop(1, 'rgba(255, 233, 168, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x - 115, y - 118, 230, 230);
  }
}

export function drawFencePost(ctx) {
  ctx.fillStyle = '#5d3a1e';
  ctx.fillRect(1066, 470, 14, 90);
  ctx.fillRect(1040, 462, 66, 12);
  ctx.fillStyle = '#7a4e28';
  ctx.fillRect(1040, 462, 66, 5);
}

export function paintScene(ctx, state, t) {
  const dawn = state.lampLit || state.mode === 'ending';
  drawSky(ctx, 1280, 720, dawn);
  drawSea(ctx, 1280, dawn);
  drawLighthouse(ctx, state.lampLit, t);
  drawCottage(ctx);
  drawCliff(ctx, 1280);
  drawTable(ctx, state.hasKey);
  drawChest(ctx, state.drawerOpen, state.hasLens, t);
  drawLampPost(ctx, state.lensFitted, state.lampLit, t);
  drawFencePost(ctx);
}
