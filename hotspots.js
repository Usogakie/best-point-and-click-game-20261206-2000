// hotspots.js — the clickable things in the scene: where they are, when they
// show, and how they answer the cursor. A hotspot that answers is drawn with
// a pulsing ring and a label chip, so the player always sees what is usable.

export const HOTSPOTS = [
  { id: 'key', label: 'BRASS KEY', x: 882, y: 500, r: 50, visible: (s) => !s.hasKey },
  { id: 'lamp', label: 'OIL LAMP', x: 470, y: 396, r: 58, visible: () => true },
  { id: 'gull', label: 'GULL', x: 1080, y: 445, r: 56, visible: () => true },
  { id: 'drawer', label: 'SEA-CHEST', x: 730, y: 540, r: 56, labelAbove: true, visible: () => true },
];

export function visibleHotspots(state) {
  return HOTSPOTS.filter((h) => h.visible(state));
}

export function hitHotspot(state, x, y) {
  let best = null;
  let bestDist = Infinity;
  for (const h of visibleHotspots(state)) {
    const d = Math.hypot(x - h.x, y - h.y);
    if (d <= h.r && d < bestDist) {
      best = h;
      bestDist = d;
    }
  }
  return best;
}

function drawLabelChip(ctx, x, y, text) {
  ctx.font = 'bold 17px Georgia, serif';
  const w = ctx.measureText(text).width + 22;
  const bx = x - w / 2;
  const by = y;
  ctx.fillStyle = 'rgba(16, 20, 44, 0.88)';
  ctx.beginPath();
  ctx.roundRect(bx, by, w, 28, 8);
  ctx.fill();
  ctx.strokeStyle = '#d9b06a';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#ffe9a8';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, by + 15);
}

export function drawHotspot(ctx, h, state, t) {
  const isHovered = state.hovered === h.id;
  const isSelected = visibleHotspots(state)[state.selected] === h;
  const showLabel = state.forceLabels || isHovered || isSelected;
  const pulse = 1 + Math.sin(t * 3 + h.x) * 0.06;

  // Pulsing ring around the hotspot.
  ctx.save();
  ctx.strokeStyle = isHovered ? '#ffe9a8' : 'rgba(255, 233, 168, 0.75)';
  ctx.lineWidth = isHovered ? 4 : 3;
  ctx.setLineDash([10, 7]);
  ctx.lineDashOffset = -t * 24;
  ctx.beginPath();
  ctx.arc(h.x, h.y, h.r * pulse, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Small dot at the centre so the ring reads even at half scale.
  ctx.fillStyle = 'rgba(255, 233, 168, 0.9)';
  ctx.beginPath();
  ctx.arc(h.x, h.y, 4, 0, Math.PI * 2);
  ctx.fill();

  if (showLabel) {
    const labelY = h.labelAbove ? h.y - h.r - 34 : h.y + h.r + 6;
    drawLabelChip(ctx, h.x, labelY, h.label);
  }
}

export function drawHotspots(ctx, state, t) {
  for (const h of visibleHotspots(state)) {
    drawHotspot(ctx, h, state, t);
  }
}
