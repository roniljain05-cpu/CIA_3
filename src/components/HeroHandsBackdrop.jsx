import { useEffect, useRef } from 'react';

function distToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = dx * dx + dy * dy || 1;
  const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / len));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

function ellipse(x, y, cx, cy, rx, ry, rot = 0) {
  const cos = Math.cos(-rot);
  const sin = Math.sin(-rot);
  const dx = x - cx;
  const dy = y - cy;
  const px = dx * cos - dy * sin;
  const py = dx * sin + dy * cos;
  return (px * px) / (rx * rx) + (py * py) / (ry * ry) <= 1;
}

function capsule(x, y, x1, y1, x2, y2, radius) {
  return distToSegment(x, y, x1, y1, x2, y2) <= radius;
}

function noise(x, y) {
  return Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
}

function handMask(x, y, side) {
  if (side === 'left') {
    return (
      ellipse(x, y, -504, 88, 238, 76, 0.08) ||
      ellipse(x, y, -292, 24, 120, 88, -0.16) ||
      capsule(x, y, -284, -80, 50, -45, 24) ||
      ellipse(x, y, 58, -45, 30, 18, -0.08) ||
      capsule(x, y, -294, -20, -42, -2, 23) ||
      ellipse(x, y, -34, -2, 24, 16, 0.04) ||
      capsule(x, y, -302, 32, -78, 60, 21) ||
      ellipse(x, y, -70, 60, 22, 15, 0.14) ||
      capsule(x, y, -314, 80, -122, 114, 18) ||
      ellipse(x, y, -116, 114, 19, 13, 0.18) ||
      capsule(x, y, -296, 48, -154, 168, 27) ||
      ellipse(x, y, -150, 168, 26, 18, 0.78)
    );
  }

  return (
    ellipse(x, y, 510, 90, 246, 80, -0.06) ||
    ellipse(x, y, 292, 24, 126, 88, 0.15) ||
    capsule(x, y, 296, -80, -52, -45, 24) ||
    ellipse(x, y, -60, -45, 31, 18, 0.08) ||
    capsule(x, y, 302, -20, 48, -2, 23) ||
    ellipse(x, y, 40, -2, 24, 16, -0.04) ||
    capsule(x, y, 308, 34, 82, 62, 21) ||
    ellipse(x, y, 74, 62, 22, 15, -0.12) ||
    capsule(x, y, 320, 84, 126, 118, 18) ||
    ellipse(x, y, 119, 118, 19, 13, -0.18) ||
    capsule(x, y, 304, 50, 156, 170, 27) ||
    ellipse(x, y, 151, 170, 26, 18, -0.78)
  );
}

function drawDottedHand(ctx, width, height, side, time) {
  const scale = Math.min(width / 1320, height / 790);
  const centerX = side === 'left' ? width * 0.215 : width * 0.785;
  const centerY = height * 0.75 + Math.sin(time * 0.001 + (side === 'left' ? 0 : 1.3)) * 8;
  const dot = 7.4;
  const base = side === 'left' ? [235, 235, 232] : [236, 169, 139];

  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.scale(scale, scale);

  for (let y = -174; y <= 218; y += dot * 1.58) {
    for (let x = -760; x <= 760; x += dot * 1.58) {
      if (!handMask(x, y, side)) continue;
      const n = noise(Math.round(x), Math.round(y));
      if (n < 0.1) continue;

      const fade = Math.max(0.22, 1 - Math.abs(x) / 760);
      const pulse = 0.86 + Math.sin(time * 0.003 + n * 8) * 0.12;
      const warm = side === 'right' ? n * 28 : n * 8;

      ctx.beginPath();
      ctx.arc(x, y, dot * (0.56 + n * 0.2) * pulse, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${base[0] + warm}, ${base[1] + warm * 0.25}, ${base[2]}, ${0.58 + fade * 0.32})`;
      ctx.shadowBlur = side === 'left' ? 8 : 10;
      ctx.shadowColor = side === 'left' ? 'rgba(255,255,255,0.34)' : 'rgba(251,146,60,0.26)';
      ctx.fill();
    }
  }

  ctx.restore();
}

function drawShard(ctx, length, width, fill, stroke) {
  ctx.beginPath();
  ctx.moveTo(-width * 0.55, 0);
  ctx.lineTo(-width * 0.2, -length * 0.72);
  ctx.lineTo(width * 0.34, -length);
  ctx.lineTo(width * 0.62, -length * 0.2);
  ctx.lineTo(width * 0.24, length * 0.22);
  ctx.lineTo(-width * 0.42, length * 0.12);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2;
  ctx.stroke();
}

function drawCore(ctx, width, height, time) {
  const cx = width * 0.5;
  const cy = height * 0.75;
  const scale = Math.min(width / 1500, height / 900);

  const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 240 * scale);
  glow.addColorStop(0, 'rgba(255,255,255,0.96)');
  glow.addColorStop(0.14, 'rgba(236,214,255,0.7)');
  glow.addColorStop(0.32, 'rgba(126,58,242,0.34)');
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(cx - 270 * scale, cy - 270 * scale, 540 * scale, 540 * scale);

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.rotate(Math.sin(time * 0.001) * 0.08);
  ctx.shadowBlur = 34;
  ctx.shadowColor = 'rgba(167,139,250,0.86)';

  for (let i = 0; i < 6; i += 1) {
    ctx.save();
    ctx.rotate((Math.PI * 2 * i) / 6 + (i % 2 ? 0.14 : -0.05));
    ctx.translate(0, -18);
    const gradient = ctx.createLinearGradient(-40, -110, 50, 30);
    gradient.addColorStop(0, i % 2 ? '#a78bfa' : '#6d28d9');
    gradient.addColorStop(0.48, '#5b21b6');
    gradient.addColorStop(0.78, i % 2 ? '#f0abfc' : '#c4b5fd');
    gradient.addColorStop(1, '#ffffff');
    drawShard(ctx, 126 + (i % 2) * 22, 58, gradient, 'rgba(255,255,255,0.52)');
    ctx.restore();
  }

  ctx.beginPath();
  ctx.arc(0, 0, 22 + Math.sin(time * 0.004) * 4, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.shadowBlur = 70;
  ctx.shadowColor = '#ffffff';
  ctx.fill();
  ctx.restore();
}

function drawBackground(ctx, width, height) {
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, width, height);
  const vignette = ctx.createRadialGradient(width * 0.5, height * 0.42, 0, width * 0.5, height * 0.48, height * 0.82);
  vignette.addColorStop(0, 'rgba(255,255,255,0.025)');
  vignette.addColorStop(0.46, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(0,0,0,0.82)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);
}

export function HeroHandsBackdrop() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let frame;
    let width = 0;
    let height = 0;

    const resize = () => {
      const ratio = window.devicePixelRatio || 1;
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const render = (time) => {
      drawBackground(ctx, width, height);
      drawDottedHand(ctx, width, height, 'left', time);
      drawDottedHand(ctx, width, height, 'right', time);
      drawCore(ctx, width, height, time);
      ctx.fillStyle = 'rgba(0,0,0,0.08)';
      ctx.fillRect(0, 0, width, height);
      frame = requestAnimationFrame(render);
    };

    resize();
    frame = requestAnimationFrame(render);
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden bg-black" aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div className="absolute inset-x-0 top-0 h-[46%] bg-gradient-to-b from-black/70 via-black/30 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_44%_at_50%_22%,transparent_22%,rgba(0,0,0,0.38)_100%)]" />
    </div>
  );
}
