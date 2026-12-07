// screens.js — the title screen and the dawn ending banner: the game's name,
// its premise, what it holds, and how to play, all in one readable frame.

export function drawTitle(ctx, w, h, t) {
  // Dim the scene behind the panel.
  ctx.fillStyle = 'rgba(10, 14, 34, 0.62)';
  ctx.fillRect(0, 0, w, h);
  const px = 190;
  const py = 96;
  const pw = 900;
  const ph = 528;
  ctx.fillStyle = 'rgba(14, 18, 40, 0.94)';
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, 18);
  ctx.fill();
  ctx.strokeStyle = '#d9b06a';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#d9b06a';
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillText('A POINT-AND-CLICK TALE', 640, py + 58);

  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'bold 58px Georgia, serif';
  ctx.fillText('THE LAST LIGHTKEEPER', 640, py + 132);

  ctx.fillStyle = '#f4ead2';
  ctx.font = '24px Georgia, serif';
  ctx.fillText('One lighthouse, one dark lamp, one gull who remembers.', 640, py + 186);
  ctx.fillText('Find the key. Open the chest. Light the dawn.', 640, py + 222);

  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'bold 19px Georgia, serif';
  ctx.fillText('1 SCENE  •  1 LIGHTHOUSE  •  4 HOTSPOTS  •  3-STEP PUZZLE', 640, py + 282);
  ctx.fillText('2 INVENTORY ITEMS  •  1 GULL WHO REMEMBERS  •  1 DAWN ENDING', 640, py + 312);

  ctx.fillStyle = '#f4ead2';
  ctx.font = '17px Georgia, serif';
  ctx.fillText('Click a hotspot to use it  •  Tab cycles, Enter uses  •  1–4 pick a hotspot', 640, py + 372);
  ctx.fillText('M mutes the sound  •  The gull gives hints — and remembers you', 640, py + 400);

  const pulse = 0.65 + Math.sin(t * 2.5) * 0.35;
  ctx.fillStyle = `rgba(255, 233, 168, ${pulse})`;
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillText('— CLICK TO BEGIN —', 640, py + 466);
}

export function drawEnding(ctx, w, h) {
  ctx.fillStyle = 'rgba(10, 14, 34, 0.35)';
  ctx.fillRect(0, 0, w, 120);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#ffe9a8';
  ctx.font = 'bold 46px Georgia, serif';
  ctx.fillText('THE LIGHT IS LIT', 640, 66);
  ctx.fillStyle = '#f4ead2';
  ctx.font = '22px Georgia, serif';
  ctx.fillText('Dawn breaks over the bay — the ships are safe. Click to play again.', 640, 102);
}
