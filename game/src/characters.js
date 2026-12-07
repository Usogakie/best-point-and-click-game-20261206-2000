// characters.js — the two characters, drawn by silhouette: keeper Maren in her
// long teal coat and cream scarf, and the white gull who watches everything.

export function drawMaren(ctx, x, feetY, scale, mood) {
  ctx.save();
  ctx.translate(x, feetY);
  ctx.scale(scale, scale);
  // Boots.
  ctx.fillStyle = '#2c2118';
  ctx.fillRect(-16, -14, 13, 14);
  ctx.fillRect(4, -14, 13, 14);
  // Long teal coat.
  ctx.fillStyle = '#2e6b6b';
  ctx.beginPath();
  ctx.moveTo(-26, -14);
  ctx.lineTo(-20, -120);
  ctx.quadraticCurveTo(0, -132, 20, -120);
  ctx.lineTo(26, -14);
  ctx.quadraticCurveTo(0, -4, -26, -14);
  ctx.closePath();
  ctx.fill();
  // Coat trim and belt.
  ctx.strokeStyle = '#d9b06a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-24, -30);
  ctx.lineTo(24, -30);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, -122);
  ctx.lineTo(0, -30);
  ctx.stroke();
  // Arms: one resting, one raised toward the lamp when she is hopeful.
  ctx.strokeStyle = '#2e6b6b';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-18, -112);
  ctx.lineTo(-30, -66);
  ctx.stroke();
  ctx.beginPath();
  if (mood === 'hope') {
    ctx.moveTo(18, -112);
    ctx.lineTo(44, -150);
  } else {
    ctx.moveTo(18, -112);
    ctx.lineTo(30, -66);
  }
  ctx.stroke();
  // Head, hair bun, face.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(0, -148, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a2a1a';
  ctx.beginPath();
  ctx.arc(0, -154, 17, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -170, 8, 0, Math.PI * 2);
  ctx.fill();
  // Cream scarf.
  ctx.fillStyle = '#efe3c2';
  ctx.fillRect(-14, -134, 28, 9);
  ctx.beginPath();
  ctx.moveTo(8, -126);
  ctx.lineTo(16, -100);
  ctx.lineTo(22, -104);
  ctx.lineTo(16, -126);
  ctx.closePath();
  ctx.fill();
  // Eyes and smile.
  ctx.fillStyle = '#1c1c22';
  ctx.beginPath();
  ctx.arc(-6, -149, 2, 0, Math.PI * 2);
  ctx.arc(6, -149, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#1c1c22';
  ctx.lineWidth = 2;
  ctx.beginPath();
  if (mood === 'hope') {
    ctx.arc(0, -142, 6, 0.15 * Math.PI, 0.85 * Math.PI);
  } else {
    ctx.moveTo(-4, -139);
    ctx.lineTo(4, -139);
  }
  ctx.stroke();
  ctx.restore();
}

export function drawGull(ctx, x, y, t, alert) {
  ctx.save();
  ctx.translate(x, y + Math.sin(t * 1.8) * 3);
  // Tail.
  ctx.fillStyle = '#c8c8d0';
  ctx.beginPath();
  ctx.moveTo(-22, 2);
  ctx.lineTo(-38, -6);
  ctx.lineTo(-36, 6);
  ctx.closePath();
  ctx.fill();
  // Body.
  ctx.fillStyle = '#f4f4f8';
  ctx.beginPath();
  ctx.ellipse(0, 0, 26, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  // Folded wing.
  ctx.fillStyle = '#b8bcc8';
  ctx.beginPath();
  ctx.ellipse(-2, -2, 18, 8, -0.25, 0, Math.PI * 2);
  ctx.fill();
  // Head and beak.
  ctx.fillStyle = '#f4f4f8';
  ctx.beginPath();
  ctx.arc(22, -12, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e08a2e';
  ctx.beginPath();
  ctx.moveTo(30, -14);
  ctx.lineTo(44, -10);
  ctx.lineTo(30, -8);
  ctx.closePath();
  ctx.fill();
  // Eye: wide when alert, calm otherwise.
  ctx.fillStyle = '#1c1c22';
  ctx.beginPath();
  ctx.arc(24, -14, alert ? 2.6 : 1.8, 0, Math.PI * 2);
  ctx.fill();
  // Legs on the post.
  ctx.strokeStyle = '#e08a2e';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(-6, 14);
  ctx.lineTo(-6, 24);
  ctx.moveTo(6, 14);
  ctx.lineTo(6, 24);
  ctx.stroke();
  ctx.restore();
}
