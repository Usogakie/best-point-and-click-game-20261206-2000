// dialogue.js — Maren's lines and the gull's answers. Maren remembers what
// the keeper already did: every line is written for the exact state it
// appears in, so the scene is worth re-reading after each step.

export const LINES = {
  intro: {
    speaker: 'MAREN',
    text: 'The lamp is dark and the ships are coming. I need the brass key, the glass lens, and a steady hand.',
  },
  keyTaken: {
    speaker: 'MAREN',
    text: 'The brass key! It opens the sea-chest by the door — the lens is wrapped in sailcloth inside.',
  },
  keyAgain: {
    speaker: 'MAREN',
    text: 'Key’s already in my pocket. The sea-chest is next.',
  },
  drawerLocked: {
    speaker: 'MAREN',
    text: 'Locked tight. The brass key opens it — it was lying on the table, I think.',
  },
  drawerOpen: {
    speaker: 'MAREN',
    text: 'There — the glass lens, safe in sailcloth. Take it, gently now.',
  },
  lensTaken: {
    speaker: 'MAREN',
    text: 'Now fit the lens into the oil lamp by the door, and light it before dark.',
  },
  drawerEmpty: {
    speaker: 'MAREN',
    text: 'Nothing left in the chest but dust and old rope. The lens is already with us.',
  },
  lampNoLens: {
    speaker: 'MAREN',
    text: 'The lamp has no lens — its light would scatter and die on the rocks.',
  },
  lensFitted: {
    speaker: 'MAREN',
    text: 'The lens fits! One more thing: strike the lamp and bring the beam back.',
  },
  lampLit: {
    speaker: 'MAREN',
    text: 'Light it… yes! The beam is back — the ships can see us now.',
  },
  lampAlready: {
    speaker: 'MAREN',
    text: 'It burns bright. Listen — the gulls are already circling home.',
  },
  gullFirst: {
    speaker: 'GULL',
    text: 'Kree! (It eyes the table, then you. It knows exactly where the key is.)',
  },
  gullAgain: {
    speaker: 'GULL',
    text: 'Kree kree! (It remembers you. It taps the table twice, impatient as ever.)',
  },
  fitLens: {
    speaker: 'MAREN',
    text: 'Key in my pocket, lens in my hand. Fit it into the oil lamp — the ships are waiting.',
  },
  ending: {
    speaker: 'MAREN',
    text: 'Dawn breaks over the bay. The light is lit, the ships are safe. Thank you, keeper.',
  },
};

export function lineFor(key) {
  return LINES[key] || LINES.intro;
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export function drawDialogueBox(ctx, state) {
  const line = lineFor(state.dialogue);
  const x = 24;
  const y = 596;
  const w = 800;
  const h = 104;
  ctx.fillStyle = 'rgba(14, 18, 40, 0.92)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 12);
  ctx.fill();
  ctx.strokeStyle = '#d9b06a';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  // Speaker tag.
  ctx.fillStyle = '#d9b06a';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(line.speaker, x + 22, y + 30);
  // Body text, 21px so it stays readable when the shot is shrunk.
  ctx.fillStyle = '#f4ead2';
  ctx.font = '21px Georgia, serif';
  const lines = wrapText(ctx, line.text, w - 44);
  lines.slice(0, 2).forEach((ln, i) => {
    ctx.fillText(ln, x + 22, y + 62 + i * 28);
  });
}
