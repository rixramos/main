'use client';
import { useEffect, useRef, useState } from 'react';
import { asset } from '@/lib/basePath';

// Cinematic video loader. Calls onDone() once it has faded out.
export default function Loader({ onDone }) {
  const videoRef = useRef(null);
  const [boot, setBoot] = useState([false, false, false, false]);
  const [text2, setText2] = useState(false);
  const [bar, setBar] = useState({ width: '0%', transition: undefined });
  const [opacity, setOpacity] = useState(undefined);

  useEffect(() => {
    const video = videoRef.current;
    const timers = [];
    const at = (fn, ms) => timers.push(setTimeout(fn, ms));

    // Play muted first (browser requirement), unmute on first interaction
    video.muted = true;
    video.loop = true;
    video.play().catch(() => {});
    const unmute = () => {
      video.muted = false;
      video.volume = 1.0;
      document.removeEventListener('click', unmute);
      document.removeEventListener('keydown', unmute);
    };
    document.addEventListener('click', unmute);
    document.addEventListener('keydown', unmute);

    [0, 200, 400, 650].forEach((d, i) => at(() => setBoot((b) => b.map((v, j) => (j === i ? true : v))), d));
    at(() => setText2(true), 900);

    at(() => setBar({ width: '20%', transition: 'width 0.4s ease' }), 0);
    at(() => setBar((b) => ({ ...b, width: '40%' })), 200);
    at(() => setBar((b) => ({ ...b, width: '60%' })), 400);
    at(() => setBar((b) => ({ ...b, width: '75%' })), 650);
    at(() => setBar({ width: '88%', transition: 'width 0.6s ease' }), 900);

    // launch
    at(() => {
      video.pause();
      video.removeAttribute('src');
      video.load();
      setBar({ width: '100%', transition: 'width 0.4s ease' });
      at(() => setOpacity(0), 300);
      at(() => onDone(), 1150);
    }, 2000);

    return () => {
      timers.forEach(clearTimeout);
      document.removeEventListener('click', unmute);
      document.removeEventListener('keydown', unmute);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const lines = ['INITIALIZING SYSTEMS...', 'LOADING ASSETS...', 'CALIBRATING HYPERDRIVE...', 'JUMP COORDINATES SET'];
  return (
    <>
      <div id="ld-flash" />
      <div id="loader" style={opacity === 0 ? { transition: 'opacity 0.8s cubic-bezier(.4,0,.2,1)', opacity: 0 } : undefined}>
        <div id="ld-progress"><div id="ld-progress-bar" style={{ width: bar.width, transition: bar.transition }} /></div>
        <video id="ld-video" ref={videoRef} playsInline src={asset('/audio/video.mp4')} />
        <div className="ld-center-text">
          <div className="ld-text" id="ldText1">ENTERING THE UNIVERSE...</div>
          <div className={'ld-text ld-text-big' + (text2 ? ' ld-visible' : '')} id="ldText2">WELCOME TO MY UNIVERSE</div>
        </div>
        <div className="ld-boot-log" id="ldBootLog">
          {lines.map((l, i) => (
            <span key={i} className={'ld-boot-line' + (boot[i] ? ' ld-boot-visible' : '')} id={'ldBoot' + (i + 1)}>{l}</span>
          ))}
        </div>
      </div>
    </>
  );
}
