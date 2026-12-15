// Canvas drawing for every procedural element type + panel backgrounds.
import { PANEL_W, PANEL_H } from './scenes.js';

export function drawBackground(ctx, theme) {
  const sky = ctx.createLinearGradient(0, 0, 0, 190);
  sky.addColorStop(0, theme.sky[0]); sky.addColorStop(1, theme.sky[1]);
  ctx.fillStyle = sky; ctx.fillRect(0, 0, PANEL_W, 190);
  ctx.fillStyle = theme.sea; ctx.fillRect(0, 190, PANEL_W, 84);
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  for (let i = 0; i < 6; i++) { ctx.fillRect(18 + i * 92, 208 + (i % 3) * 18, 44, 3); }
  ctx.fillStyle = theme.sand; ctx.fillRect(0, 274, PANEL_W, PANEL_H - 274);
  ctx.fillStyle = 'rgba(0,0,0,0.08)'; ctx.fillRect(0, 274, PANEL_W, 5);
}

function stripes(ctx, x, y, w, h, n, color) {
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  ctx.fillStyle = color;
  for (let i = 0; i < n; i++) ctx.fillRect(x + (i * w) / n, y, w / (n * 2), h);
  ctx.restore();
}

export function drawElement(ctx, el) {
  if (el.hidden) return;
  ctx.save();
  ctx.translate(el.x, el.y);
  if (el.flip) ctx.scale(-1, 1);
  ctx.scale(el.s, el.s);
  const c = el.color;
  switch (el.type) {
    case 'sun': ctx.fillStyle = c; ctx.beginPath(); ctx.arc(0, 0, 22, 0, 7); ctx.fill();
      ctx.strokeStyle = c; ctx.lineWidth = 3;
      for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 27, Math.sin(a) * 27); ctx.lineTo(Math.cos(a) * 36, Math.sin(a) * 36); ctx.stroke(); } break;
    case 'cloud': ctx.fillStyle = 'rgba(255,255,255,0.92)';
      [[0, 0, 20], [-18, 4, 14], [18, 4, 15], [0, 7, 17]].forEach(([x, y, r]) => { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); }); break;
    case 'bird': ctx.strokeStyle = c; ctx.lineWidth = 3; ctx.beginPath();
      ctx.moveTo(-12, 0); ctx.quadraticCurveTo(-5, -8, 0, 0); ctx.quadraticCurveTo(5, -8, 12, 0); ctx.stroke(); break;
    case 'fish': ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(0, 0, 15, 7, 0, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.moveTo(13, 0); ctx.lineTo(23, -7); ctx.lineTo(23, 7); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-7, -1, 2.4, 0, 7); ctx.fill(); break;
    case 'boat': ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(26, 0); ctx.lineTo(18, 13); ctx.lineTo(-18, 13); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(0, -2); ctx.lineTo(0, -30); ctx.lineTo(20, -2); ctx.closePath(); ctx.fill();
      if (el.pattern === 1) stripes(ctx, -26, 2, 52, 9, 4, 'rgba(255,255,255,0.7)');
      if (el.pattern === 2) { ctx.fillStyle = '#ffd400'; ctx.beginPath(); ctx.arc(0, 6, 5, 0, 7); ctx.fill(); } break;
    case 'buoy': ctx.fillStyle = c; ctx.fillRect(-7, -12, 14, 24);
      if (el.pattern !== 1) { ctx.fillStyle = '#fff'; ctx.fillRect(-7, -3, 14, 6); }
      if (el.pattern === 2) { ctx.fillStyle = '#ffd400'; ctx.fillRect(-7, 3, 14, 5); }
      ctx.fillStyle = '#333'; ctx.fillRect(-2, -17, 4, 5); break;
    case 'lighthouse': ctx.fillStyle = '#f4f4f4'; ctx.beginPath(); ctx.moveTo(-13, 30); ctx.lineTo(-9, -26); ctx.lineTo(9, -26); ctx.lineTo(13, 30); ctx.closePath(); ctx.fill();
      if (el.pattern === 0) stripes(ctx, -12, -8, 24, 12, 1, c);
      if (el.pattern === 1) { stripes(ctx, -12, -8, 24, 12, 1, c); stripes(ctx, -11, 10, 22, 10, 1, c); }
      if (el.pattern === 2) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(0, 2, 6, 0, 7); ctx.fill(); }
      ctx.fillStyle = c; ctx.fillRect(-11, -36, 22, 10); ctx.fillStyle = '#ffe66d'; ctx.fillRect(-6, -34, 12, 6); break;
    case 'house': ctx.fillStyle = '#fdf6e3'; ctx.fillRect(-20, -6, 40, 30);
      ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-25, -6); ctx.lineTo(0, -26); ctx.lineTo(25, -6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#5b4326'; ctx.fillRect(-5, 8, 10, 16);
      ctx.fillStyle = el.pattern === 2 ? '#ffd400' : '#9ad1ff'; ctx.fillRect(-16, 2, 8, 8); ctx.fillRect(8, 2, 8, 8); break;
    case 'palm': ctx.strokeStyle = '#7a4a21'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 30); ctx.quadraticCurveTo(4, 0, 10, -24); ctx.stroke();
      ctx.strokeStyle = '#2e9e5b'; ctx.lineWidth = 5;
      for (let i = 0; i < 5; i++) { const a = -0.4 - i * 0.5; ctx.beginPath(); ctx.moveTo(10, -24); ctx.quadraticCurveTo(10 + Math.cos(a) * 20, -24 + Math.sin(a) * 14 - 6, 10 + Math.cos(a) * 32, -24 + Math.sin(a) * 22 + 8); ctx.stroke(); }
      if (el.pattern === 1) { ctx.fillStyle = '#8a5a2b'; ctx.beginPath(); ctx.arc(6, -20, 5, 0, 7); ctx.arc(15, -19, 5, 0, 7); ctx.fill(); } break;
    case 'pierpost': ctx.fillStyle = '#8a5a2b'; ctx.fillRect(-5, -22, 10, 46);
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(0, -26, 7, 0, 7); ctx.fill(); break;
    case 'crab': ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(0, 0, 13, 8, 0, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.arc(-15, -8, 5.5, 0, 7); ctx.arc(15, -8, 5.5, 0, 7); ctx.fill();
      ctx.strokeStyle = c; ctx.lineWidth = 2.5;
      [-9, 0, 9].forEach((dx) => { ctx.beginPath(); ctx.moveTo(dx, 6); ctx.lineTo(dx * 1.5, 13); ctx.stroke(); });
      ctx.fillStyle = '#111'; ctx.beginPath(); ctx.arc(-4, -6, 1.8, 0, 7); ctx.arc(4, -6, 1.8, 0, 7); ctx.fill(); break;
    case 'turtle': ctx.fillStyle = '#5b8c5a'; ctx.beginPath(); ctx.ellipse(0, 0, 15, 10, 0, 0, 7); ctx.fill();
      ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(0, 0, 10, 6.5, 0, 0, 7); ctx.fill();
      ctx.fillStyle = '#5b8c5a'; ctx.beginPath(); ctx.arc(17, -2, 4.5, 0, 7); ctx.fill(); break;
    case 'shell': ctx.fillStyle = c; ctx.beginPath(); ctx.arc(0, 2, 11, Math.PI, 0); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(0,0,0,0.25)'; ctx.lineWidth = 1.6;
      [-6, 0, 6].forEach((dx) => { ctx.beginPath(); ctx.moveTo(0, 3); ctx.lineTo(dx, -7); ctx.stroke(); });
      if (el.pattern === 2) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, -3, 3, 0, 7); ctx.fill(); } break;
    case 'starfish': ctx.fillStyle = c;
      ctx.beginPath(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5; const a2 = a + Math.PI / 5; ctx.lineTo(Math.cos(a) * 13, Math.sin(a) * 13); ctx.lineTo(Math.cos(a2) * 5.5, Math.sin(a2) * 5.5); } ctx.closePath(); ctx.fill();
      if (el.pattern === 1) { ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.beginPath(); ctx.arc(0, 0, 3, 0, 7); ctx.fill(); } break;
    case 'umbrella': ctx.fillStyle = c; ctx.beginPath(); ctx.arc(0, 0, 20, Math.PI, 0); ctx.closePath(); ctx.fill();
      if (el.pattern === 1) stripes(ctx, -20, -20, 40, 20, 3, 'rgba(255,255,255,0.75)');
      if (el.pattern === 2) { ctx.fillStyle = '#ffd400'; ctx.beginPath(); ctx.arc(0, -8, 5, 0, 7); ctx.fill(); }
      ctx.strokeStyle = '#6b4a2b'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 18); ctx.stroke(); break;
    case 'rock': ctx.fillStyle = '#8d99ae'; ctx.beginPath(); ctx.moveTo(-15, 8); ctx.lineTo(-8, -7); ctx.lineTo(4, -11); ctx.lineTo(15, 2); ctx.lineTo(13, 8); ctx.closePath(); ctx.fill();
      if (el.pattern === 1) { ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.beginPath(); ctx.arc(-3, -4, 3.4, 0, 7); ctx.fill(); } break;
    case 'bucket': ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-10, -8); ctx.lineTo(10, -8); ctx.lineTo(7, 10); ctx.lineTo(-7, 10); ctx.closePath(); ctx.fill();
      if (el.pattern === 2) { ctx.fillStyle = '#fff'; ctx.fillRect(-9, -2, 18, 4); }
      ctx.strokeStyle = '#555'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, -8, 10, Math.PI, 0); ctx.stroke(); break;
    default: ctx.fillStyle = c; ctx.beginPath(); ctx.arc(0, 0, 10, 0, 7); ctx.fill();
  }
  ctx.restore();
}

export function drawPanel(ctx, ox, oy, theme, elements) {
  ctx.save(); ctx.translate(ox, oy);
  ctx.beginPath(); ctx.rect(0, 0, PANEL_W, PANEL_H); ctx.clip();
  drawBackground(ctx, theme);
  for (const el of elements) drawElement(ctx, el);
  ctx.restore();
  ctx.strokeStyle = '#12303f'; ctx.lineWidth = 3; ctx.strokeRect(ox, oy, PANEL_W, PANEL_H);
}
