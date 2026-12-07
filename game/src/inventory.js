// inventory.js — the keeper's pack: a strip with two slots, the brass key and
// the glass lens. What the keeper carries is always visible, bottom right.

import { drawBrassKey, drawLens } from './art.js';
import { inventoryItems } from './state.js';

const SLOTS = [
  { id: 'key', label: 'BRASS KEY' },
  { id: 'lens', label: 'LENS' },
];

export function drawInventoryStrip(ctx, state) {
  const x = 848;
  const y = 596;
  const w = 408;
  const h = 104;
  const items = inventoryItems(state);
  ctx.fillStyle = 'rgba(14, 18, 40, 0.92)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 12);
  ctx.fill();
  ctx.strokeStyle = '#d9b06a';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = '#d9b06a';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('PACK', x + 18, y + 28);

  SLOTS.forEach((slot, i) => {
    const sx = x + 96 + i * 148;
    const sy = y + 12;
    const held = items.includes(slot.id);
    const used = slot.id === 'lens' && state.lensFitted;
    ctx.fillStyle = held ? 'rgba(217, 176, 106, 0.22)' : 'rgba(255, 255, 255, 0.05)';
    ctx.beginPath();
    ctx.roundRect(sx, sy, 62, 62, 10);
    ctx.fill();
    ctx.strokeStyle = held ? '#ffe9a8' : 'rgba(217, 176, 106, 0.45)';
    ctx.lineWidth = held ? 3 : 2;
    ctx.setLineDash(held ? [] : [6, 5]);
    ctx.stroke();
    ctx.setLineDash([]);
    if (held) {
      if (slot.id === 'key') drawBrassKey(ctx, sx + 31, sy + 31, 1.0);
      if (slot.id === 'lens') drawLens(ctx, sx + 31, sy + 31, 1.4);
    } else if (used) {
      ctx.fillStyle = '#8fb8d8';
      ctx.font = 'bold 28px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('✓', sx + 31, sy + 42);
    }
    ctx.fillStyle = held || used ? '#ffe9a8' : 'rgba(244, 234, 210, 0.5)';
    ctx.font = 'bold 14px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(used ? 'FITTED' : slot.label, sx + 31, sy + 80);
  });
}
