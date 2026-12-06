'use client';
import { useEffect } from 'react';

export default function ScreenshotLightbox({ src, onClose }) {
  const open = !!src;
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [open]);
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div id="screenshotLightbox" className={open ? 'slb-open' : undefined}>
      <div className="slb-bg" onClick={onClose} />
      <div className="slb-inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {open && <img id="slbImg" src={src} alt="" />}
        <button className="slb-close" onClick={onClose}>&#10005;</button>
      </div>
    </div>
  );
}
