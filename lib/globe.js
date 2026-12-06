import { SKILLS } from './skills';

// 3D tech-stack globe drawn on a <canvas>. Returns a cleanup function.
export function initGlobe(canvas) {
  const ctx = canvas.getContext('2d');
  function setSize() { canvas.width = canvas.parentElement.clientWidth; canvas.height = canvas.parentElement.clientHeight; }
  setSize();
  window.addEventListener('resize', setSize);
  const ICON_SIZE = 128;
  function fibSphere(n) { const pts = [], G = Math.PI * (3 - Math.sqrt(5)); for (let i = 0; i < n; i++) { const y = 1 - (i / (n - 1)) * 2, r = Math.sqrt(1 - y * y), t = G * i; pts.push([Math.cos(t) * r, y, Math.sin(t) * r]); } return pts; }
  const urls = [];
  function renderIcons(size) {
    return SKILLS.map((sk) => {
      const svgStr = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="${size}" height="${size}">${sk.svg}</svg>`;
      const url = URL.createObjectURL(new Blob([svgStr], { type: 'image/svg+xml' }));
      urls.push(url);
      const img = new Image();
      img.src = url;
      return { img, name: sk.name, url: sk.url };
    });
  }
  const icons = renderIcons(ICON_SIZE), pts = fibSphere(SKILLS.length);
  let rotY = 0, rotX = 0.3, isDragging = false, lastMX = 0, lastMY = 0, velX = 0, velY = 0.005, hoveredIdx = -1;

  const onMouseDown = (e) => { isDragging = true; lastMX = e.clientX; lastMY = e.clientY; velX = 0; velY = 0; };
  const onMouseUp = () => { isDragging = false; };
  const onWinMove = (e) => { if (!isDragging) return; const dx = e.clientX - lastMX, dy = e.clientY - lastMY; velY = -dx * 0.01; velX = -dy * 0.01; rotY += velY; rotX += velX; lastMX = e.clientX; lastMY = e.clientY; };
  let lastTX = 0, lastTY = 0;
  const onTouchStart = (e) => { isDragging = true; lastTX = e.touches[0].clientX; lastTY = e.touches[0].clientY; velX = 0; velY = 0; };
  const onTouchEnd = () => { isDragging = false; };
  const onTouchMove = (e) => { const dx = e.touches[0].clientX - lastTX, dy = e.touches[0].clientY - lastTY; velY = -dx * 0.012; velX = -dy * 0.012; rotY += velY; rotX += velX; lastTX = e.touches[0].clientX; lastTY = e.touches[0].clientY; e.preventDefault(); };
  function proj(x, y, z) { const cy = Math.cos(rotY), sy = Math.sin(rotY); const x1 = x * cy - z * sy, z1 = x * sy + z * cy; const cx = Math.cos(rotX), sx2 = Math.sin(rotX); const y1 = y * cx - z1 * sx2, z2 = y * sx2 + z1 * cx; return { sx: x1, sy: y1, d: z2 }; }
  const onCanvasMove = (e) => {
    if (isDragging) { hoveredIdx = -1; return; }
    const rect = canvas.getBoundingClientRect(); const mx = e.clientX - rect.left, my = e.clientY - rect.top; hoveredIdx = -1;
    const cx = canvas.width / 2, cy = canvas.height / 2, R = Math.min(canvas.width, canvas.height) * 0.48;
    pts.forEach(([x, y, z], i) => { const { sx, sy, d } = proj(x, y, z); if (d < 0) return; const px = cx + sx * R, py = cy + sy * R; if (Math.hypot(mx - px, my - py) < 28) { hoveredIdx = i; canvas.style.cursor = 'pointer'; } });
    if (hoveredIdx === -1) canvas.style.cursor = 'grab';
  };
  const onClick = () => { if (hoveredIdx >= 0 && SKILLS[hoveredIdx].url) window.open(SKILLS[hoveredIdx].url, '_blank'); };

  canvas.addEventListener('mousedown', onMouseDown);
  window.addEventListener('mouseup', onMouseUp);
  window.addEventListener('mousemove', onWinMove);
  canvas.addEventListener('touchstart', onTouchStart);
  canvas.addEventListener('touchend', onTouchEnd);
  canvas.addEventListener('touchmove', onTouchMove, { passive: false });
  canvas.addEventListener('mousemove', onCanvasMove);
  canvas.addEventListener('click', onClick);

  function drawGrid(cx, cy, R) {
    ctx.save();
    for (let lat = 0; lat < 10; lat++) {
      const phi = (lat / 10) * Math.PI, yr = Math.cos(phi), xr = Math.sin(phi);
      ctx.beginPath(); let first = true;
      for (let j = 0; j <= 80; j++) {
        const t = (j / 80) * Math.PI * 2; const { sx, sy, d } = proj(xr * Math.cos(t), yr, xr * Math.sin(t));
        if (d < -0.05) { first = true; ctx.stroke(); ctx.beginPath(); continue; }
        ctx.strokeStyle = `rgba(0,255,65,${0.08 + (d + 1) / 2 * 0.1})`; ctx.lineWidth = 0.7;
        const px = cx + sx * R, py = cy + sy * R; if (first) { ctx.moveTo(px, py); first = false; } else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    for (let lng = 0; lng < 16; lng++) {
      const theta = (lng / 16) * Math.PI * 2; ctx.beginPath(); let first = true;
      for (let j = 0; j <= 40; j++) {
        const phi = (j / 40) * Math.PI; const { sx, sy, d } = proj(Math.sin(phi) * Math.cos(theta), Math.cos(phi), Math.sin(phi) * Math.sin(theta));
        if (d < -0.05) { first = true; ctx.stroke(); ctx.beginPath(); continue; }
        ctx.strokeStyle = `rgba(0,255,65,${0.07 + (d + 1) / 2 * 0.09})`; ctx.lineWidth = 0.7;
        const px = cx + sx * R, py = cy + sy * R; if (first) { ctx.moveTo(px, py); first = false; } else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    const grd = ctx.createRadialGradient(cx, cy, R * 0.85, cx, cy, R * 1.15);
    grd.addColorStop(0, 'rgba(0,255,65,0)'); grd.addColorStop(0.5, 'rgba(0,255,65,0.04)'); grd.addColorStop(1, 'rgba(0,255,65,0)');
    ctx.beginPath(); ctx.arc(cx, cy, R * 1.1, 0, Math.PI * 2); ctx.fillStyle = grd; ctx.fill();
    ctx.restore();
  }

  function drawSkills(cx, cy, R) {
    const items = pts.map(([x, y, z], i) => { const { sx, sy, d } = proj(x, y, z); return { sx, sy, d, i }; }).sort((a, b) => a.d - b.d);
    items.forEach(({ sx, sy, d, i }) => {
      if (d < -0.1) return;
      const t = (d + 1) / 2; if (t < 0.05) return;
      const alpha = Math.pow(t, 1.2), scale = 0.5 + t * 0.5;
      const px = cx + sx * R, py = cy + sy * R;
      const isHov = i === hoveredIdx, iconR = R * 0.085 * scale * (isHov ? 1.25 : 1);
      ctx.save(); ctx.globalAlpha = alpha;
      if (isHov) {
        const grd = ctx.createRadialGradient(px, py, 0, px, py, iconR * 3);
        grd.addColorStop(0, 'rgba(0,255,65,0.35)'); grd.addColorStop(1, 'rgba(0,255,65,0)');
        ctx.beginPath(); ctx.arc(px, py, iconR * 3, 0, Math.PI * 2); ctx.fillStyle = grd; ctx.fill();
      }
      // NOTE: the original read SKILLS[i].color, which was never defined, so the browser ignored those
      // (invalid) colours and kept canvas defaults (black), or the hover glow gradient when hovered.
      // Reproduced explicitly here.
      ctx.beginPath(); ctx.arc(px, py, iconR, 0, Math.PI * 2);
      if (!isHov) ctx.fillStyle = '#000000';
      ctx.strokeStyle = isHov ? 'rgba(0,255,65,0.9)' : '#000000';
      ctx.lineWidth = (isHov ? 2 : 1.2) * scale; ctx.fill(); ctx.stroke();
      const ic = icons[i];
      if (ic.img.complete && ic.img.naturalWidth) { const s = iconR * 1.35; ctx.drawImage(ic.img, px - s / 2, py - s / 2, s, s); }
      else { ctx.beginPath(); ctx.arc(px, py, iconR * 0.5, 0, Math.PI * 2); ctx.fill(); }
      const fs = Math.max(9, R * 0.048 * scale * (isHov ? 1.1 : 1));
      ctx.fillStyle = isHov ? '#5bf56a' : '#ffffff'; ctx.font = `${isHov ? '600' : '400'} ${fs}px Outfit,sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.shadowColor = 'rgba(0,0,0,0.8)'; ctx.shadowBlur = 4;
      ctx.fillText(SKILLS[i].name, px, py + iconR + 3 * scale); ctx.shadowBlur = 0;
      ctx.restore();
    });
  }

  let raf;
  function loop() {
    raf = requestAnimationFrame(loop);
    const w = canvas.width, h = canvas.height; if (!w || !h) return;
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.48;
    if (!isDragging) { rotY += velY; velY += (-0.005 - velY) * 0.02; velX *= 0.95; rotX += velX; rotX += (0.3 - rotX) * 0.01; }
    drawGrid(cx, cy, R); drawSkills(cx, cy, R);
  }
  loop();

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', setSize);
    window.removeEventListener('mouseup', onMouseUp);
    window.removeEventListener('mousemove', onWinMove);
    canvas.removeEventListener('mousedown', onMouseDown);
    canvas.removeEventListener('touchstart', onTouchStart);
    canvas.removeEventListener('touchend', onTouchEnd);
    canvas.removeEventListener('touchmove', onTouchMove);
    canvas.removeEventListener('mousemove', onCanvasMove);
    canvas.removeEventListener('click', onClick);
    urls.forEach((u) => URL.revokeObjectURL(u));
  };
}
