// main.js — boots the game: input, the frame loop, and the draw order.
// Click a hotspot (or Tab + Enter, or keys 1-4) to play the puzzle chain.

import { paintScene } from './art.js';
import { drawMaren, drawGull } from './characters.js';
import { drawHotspots, hitHotspot, visibleHotspots } from './hotspots.js';
import { drawDialogueBox } from './dialogue.js';
import { drawInventoryStrip } from './inventory.js';
import { SoundEngine } from './audio.js';
import { drawTitle, drawEnding } from './screens.js';
import { applyShot, readShotParam } from './shots.js';
import { createState, doHotspot } from './state.js';

const W = 1280;
const H = 720;

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const state = createState();
const sound = new SoundEngine();

function draw(t) {
  ctx.clearRect(0, 0, W, H);
  paintScene(ctx, state, t);
  const mood = state.lampLit || state.lensFitted ? 'hope' : 'calm';
  drawMaren(ctx, 600, 560, 1, mood);
  drawGull(ctx, 1080, 445, t, state.gullClicks > 0);
  if (state.mode === 'play') {
    drawHotspots(ctx, state, t);
    drawDialogueBox(ctx, state);
    drawInventoryStrip(ctx, state);
  } else if (state.mode === 'title') {
    drawTitle(ctx, W, H, t);
  } else if (state.mode === 'ending') {
    drawHotspots(ctx, state, t);
    drawDialogueBox(ctx, state);
    drawInventoryStrip(ctx, state);
    drawEnding(ctx, W, H);
  }
  drawMuteButton();
}

function drawMuteButton() {
  ctx.fillStyle = 'rgba(14, 18, 40, 0.85)';
  ctx.beginPath();
  ctx.roundRect(1216, 16, 48, 40, 8);
  ctx.fill();
  ctx.strokeStyle = '#d9b06a';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(state.muted ? '✕' : '♪', 1240, 37);
}

function useHotspot(id) {
  const result = doHotspot(state, id);
  state.dialogue = result.dialogue;
  sound.play(result.sound);
  if (result.ending) {
    state.mode = 'ending';
  }
  draw(state.time);
}

function canvasPos(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

canvas.addEventListener('pointermove', (event) => {
  if (state.mode !== 'play' && state.mode !== 'ending') return;
  const pos = canvasPos(event);
  const hit = hitHotspot(state, pos.x, pos.y);
  state.hovered = hit ? hit.id : null;
  canvas.style.cursor = hit ? 'pointer' : 'default';
  draw(state.time);
});

canvas.addEventListener('pointerdown', (event) => {
  sound.ensure();
  const pos = canvasPos(event);
  if (pos.x >= 1216 && pos.x <= 1264 && pos.y >= 16 && pos.y <= 56) {
    state.muted = !state.muted;
    sound.muted = state.muted;
    draw(state.time);
    return;
  }
  if (state.mode === 'title') {
    state.mode = 'play';
    sound.play('click');
    draw(state.time);
    return;
  }
  if (state.mode === 'ending') {
    Object.assign(state, createState());
    state.mode = 'play';
    state.dialogue = 'intro';
    draw(state.time);
    return;
  }
  const hit = hitHotspot(state, pos.x, pos.y);
  if (hit) useHotspot(hit.id);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'm' || event.key === 'M') {
    state.muted = !state.muted;
    sound.muted = state.muted;
    draw(state.time);
    return;
  }
  if (state.mode === 'title' && (event.key === 'Enter' || event.key === ' ')) {
    state.mode = 'play';
    draw(state.time);
    return;
  }
  if (state.mode !== 'play' && state.mode !== 'ending') return;
  const visible = visibleHotspots(state);
  if (event.key === 'Tab') {
    event.preventDefault();
    state.selected = (state.selected + 1) % Math.max(1, visible.length);
    state.hovered = visible[state.selected] ? visible[state.selected].id : null;
    draw(state.time);
  } else if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    const target = visible[state.selected] || visible[0];
    if (target) useHotspot(target.id);
  } else if (event.key >= '1' && event.key <= '4') {
    const target = visible[Number(event.key) - 1];
    if (target) useHotspot(target.id);
  }
});

// If an error ever escapes, say so in the title so a screenshot shows it.
window.addEventListener('error', (event) => {
  document.title = `ERR: ${event.message}`;
});

function frame(now) {
  state.time = now / 1000;
  draw(state.time);
  if (!state.shot) {
    requestAnimationFrame(frame);
  }
}

const shot = readShotParam();
if (shot) {
  applyShot(state, shot);
  draw(0);
} else {
  requestAnimationFrame(frame);
}
