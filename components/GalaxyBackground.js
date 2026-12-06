'use client';
import { useEffect, useRef } from 'react';

const NEBULAS = [
  { cx: 0.18, cy: 0.28, rx: 0.32, ry: 0.22, color: '0,255,65', alpha: 0.06 },
  { cx: 0.76, cy: 0.65, rx: 0.28, ry: 0.2, color: '0,255,65', alpha: 0.05 },
  { cx: 0.5, cy: 0.5, rx: 0.42, ry: 0.3, color: '0,255,65', alpha: 0.03 },
  { cx: 0.86, cy: 0.18, rx: 0.2, ry: 0.16, color: '0,255,65', alpha: 0.04 },
  { cx: 0.12, cy: 0.76, rx: 0.22, ry: 0.18, color: '0,255,65', alpha: 0.035 },
];
const ORBS = [
  { cx: 0.2, cy: 0.35, r: 95, color: '0,255,65', alpha: 0.08 },
  { cx: 0.8, cy: 0.62, r: 75, color: '0,255,65', alpha: 0.1 },
  { cx: 0.5, cy: 0.18, r: 60, color: '0,255,65', alpha: 0.07 },
];
const STAR_COUNT = 280;
const REPEL_RADIUS = 120, REPEL_FORCE = 6.5, FRICTION = 0.88, RETURN_FORCE = 0.045;

export default function GalaxyBackground() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    let W, H, raf;
    function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
    resize();

    const stars = Array.from({ length: STAR_COUNT }, () => {
      const x = Math.random() * window.innerWidth, y = Math.random() * window.innerHeight;
      return { ox: x, oy: y, x, y, vx: 0, vy: 0, r: Math.random() * 1.7 + 0.3, alpha: Math.random() * 0.6 + 0.3, twinkleSpeed: Math.random() * 0.9 + 0.3, twinkleOffset: Math.random() * Math.PI * 2, hue: 110 + Math.random() * 20, mass: Math.random() * 0.4 + 0.6 };
    });

    const onResize = () => { resize(); stars.forEach((s) => { s.ox = s.x = Math.random() * W; s.oy = s.y = Math.random() * H; }); };
    let mouseX = -9999, mouseY = -9999;
    const onMove = (e) => { mouseX = e.clientX; mouseY = e.clientY; };
    window.addEventListener('resize', onResize);
    window.addEventListener('mousemove', onMove);

    const shooters = [];
    function spawnShooter() {
      shooters.push({ x: Math.random() * 0.65, y: Math.random() * 0.45, len: 90 + Math.random() * 130, speed: 0.0016 + Math.random() * 0.002, progress: 0, alpha: 0.65 + Math.random() * 0.35, angle: Math.PI / 5 + (Math.random() - 0.5) * 0.3 });
    }
    const interval = setInterval(() => { if (shooters.length < 3) spawnShooter(); }, 3000);
    spawnShooter();

    let t = 0;
    function draw() {
      raf = requestAnimationFrame(draw);
      t += 0.005;
      const bg = ctx.createLinearGradient(0, 0, W * 0.5, H);
      bg.addColorStop(0, '#07070a'); bg.addColorStop(0.5, '#080810'); bg.addColorStop(1, '#07070a');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      NEBULAS.forEach((n) => {
        const g = ctx.createRadialGradient(n.cx * W, n.cy * H, 0, n.cx * W, n.cy * H, Math.max(n.rx * W, n.ry * H));
        g.addColorStop(0, `rgba(${n.color},${n.alpha})`); g.addColorStop(0.5, `rgba(${n.color},${n.alpha * 0.4})`); g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.save(); ctx.scale(1, n.ry / n.rx); ctx.beginPath(); ctx.arc(n.cx * W, (n.cy * H) * (n.rx / n.ry), n.rx * W, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill(); ctx.restore();
      });
      ORBS.forEach((o) => {
        const g = ctx.createRadialGradient(o.cx * W, o.cy * H, 0, o.cx * W, o.cy * H, o.r);
        g.addColorStop(0, `rgba(${o.color},${o.alpha})`); g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.beginPath(); ctx.arc(o.cx * W, o.cy * H, o.r, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
      });
      stars.forEach((s) => {
        const dx = mouseX - s.x, dy = mouseY - s.y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < REPEL_RADIUS && d > 0) { const f = (1 - d / REPEL_RADIUS) * REPEL_FORCE; s.vx -= (dx / d) * f; s.vy -= (dy / d) * f; }
        s.vx += (s.ox - s.x) * RETURN_FORCE; s.vy += (s.oy - s.y) * RETURN_FORCE;
        s.vx *= FRICTION; s.vy *= FRICTION; s.x += s.vx; s.y += s.vy;
        const tw = Math.sin(t * s.twinkleSpeed + s.twinkleOffset) * 0.5 + 0.5;
        const a = s.alpha * (0.6 + tw * 0.4);
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${s.hue},80%,85%,${a})`; ctx.fill();
      });
      for (let i = shooters.length - 1; i >= 0; i--) {
        const sh = shooters[i]; sh.progress += sh.speed;
        const sx = sh.x * W + Math.cos(sh.angle) * sh.progress * W * 1.5, sy = sh.y * H + Math.sin(sh.angle) * sh.progress * H * 1.5;
        const ex = sx - Math.cos(sh.angle) * sh.len, ey = sy - Math.sin(sh.angle) * sh.len;
        const g = ctx.createLinearGradient(ex, ey, sx, sy);
        g.addColorStop(0, 'rgba(0,255,65,0)'); g.addColorStop(1, `rgba(0,255,65,${sh.alpha * (1 - sh.progress)})`);
        ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(sx, sy);
        ctx.strokeStyle = g; ctx.lineWidth = 1.2; ctx.stroke();
        if (sh.progress > 1) shooters.splice(i, 1);
      }
    }
    draw();

    return () => {
      cancelAnimationFrame(raf);
      clearInterval(interval);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return <canvas id="galaxy-canvas" ref={ref} />;
}
