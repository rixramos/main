'use client';
import { useEffect, useRef } from 'react';

// Elements that make the custom cursor grow.
const HOVER_SELECTOR =
  'a,button,.nav-email,.hr-skill,.proj-card,.pd-btn,.icon-back-btn,.pd-back,.social-item,.cv-side,.pd-stack-tag,.ab-contact-email,.ab-contact-social,.proj-h-screenshot,.proj-see-all-btn,.proj-h-btn,.ab-strength-desc,.slb-close';

export default function Cursor() {
  const curRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouch) return;
    const cur = curRef.current, dot = dotRef.current;
    let mx = 0, my = 0, tx = 0, ty = 0, visible = false, raf;

    const onMove = (e) => {
      mx = e.clientX; my = e.clientY;
      dot.style.left = mx + 'px'; dot.style.top = my + 'px';
      if (!visible) { visible = true; cur.classList.add('visible'); dot.classList.add('visible'); }
    };
    // Delegated hover so dynamically rendered elements (cards, overlay, lightbox) work too.
    const onOver = (e) => { cur.classList.toggle('hover', !!(e.target.closest && e.target.closest(HOVER_SELECTOR))); };
    const animate = () => {
      tx += (mx - tx) * 0.12; ty += (my - ty) * 0.12;
      cur.style.left = tx + 'px'; cur.style.top = ty + 'px';
      raf = requestAnimationFrame(animate);
    };
    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    animate();
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
    };
  }, []);

  return (
    <>
      <div id="cur" ref={curRef} />
      <div id="curDot" ref={dotRef} />
    </>
  );
}
