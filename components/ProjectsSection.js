'use client';
import { memo, useEffect, useRef, useState } from 'react';
import { PROJECTS } from '@/lib/data';
import { GithubIcon, ExternalIcon } from './icons';
import { ProjectName, StackTags } from './ProjectParts';

function ProjectCard({ p, i, onOpenScreenshot }) {
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const demoDisabled = !p.demo || p.demo === '#';
  const githubDisabled = !p.github || p.github === '#';
  const disabledStyle = { opacity: 0.4, pointerEvents: 'none' };

  // image may already be cached before hydration
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth) setLoaded(true);
  }, []);

  return (
    <div className="proj-h-card">
      <div className="proj-h-num">{String(i + 1).padStart(2, '0')}</div>
      <div className="proj-h-top">
        <div className="proj-h-category">{p.category}</div>
        <div className="proj-h-name"><ProjectName name={p.name} /> </div>
      </div>
      <div className="proj-h-tools-label">Tools and features</div>
      <div className="proj-h-tags"><StackTags stack={p.stack} /></div>
      <div className="proj-h-screenshot" data-idx={i} style={{ cursor: 'zoom-in' }} onClick={() => onOpenScreenshot(p.screenshot)}>
        {p.screenshot && (
          // eslint-disable-next-line @next/next/no-img-element
          <img ref={imgRef} src={p.screenshot} alt={p.name} className={loaded ? 'loaded' : undefined}
            style={failed ? { display: 'none' } : undefined}
            onLoad={() => setLoaded(true)} onError={() => setFailed(true)} />
        )}
        <div className="proj-h-corner tl" /><div className="proj-h-corner tr" />
        <div className="proj-h-corner bl" /><div className="proj-h-corner br" />
      </div>
      <div className="proj-h-actions">
        <a className="proj-h-btn proj-h-btn-primary" href={demoDisabled ? '#' : p.demo}
          {...(!demoDisabled ? { target: '_blank', rel: 'noopener noreferrer' } : { onClick: (e) => e.preventDefault(), style: disabledStyle })}>
          <ExternalIcon />
          {demoDisabled ? 'Coming Soon' : 'Live Demo'}
        </a>
        <a className="proj-h-btn proj-h-btn-outline" href={githubDisabled ? '#' : p.github}
          {...(!githubDisabled ? { target: '_blank', rel: 'noopener noreferrer' } : { onClick: (e) => e.preventDefault(), style: disabledStyle })}>
          <GithubIcon />
          {githubDisabled ? 'Private' : 'GitHub'}
        </a>
      </div>
    </div>
  );
}

export const ProjectsSection = memo(function ProjectsSection({ onOpenAll, onOpenScreenshot, active }) {
  const wrapperRef = useRef(null);
  const trackRef = useRef(null);

  // Horizontal scroll: vertical wheel / touch drag moves the track sideways
  useEffect(() => {
    if (!active) return;
    const wrapper = wrapperRef.current, track = trackRef.current;
    let hPos = 0;
    const getMax = () => Math.max(0, track.scrollWidth - wrapper.clientWidth);
    const onWheel = (e) => {
      const max = getMax();
      if (max <= 0) return;
      if ((e.deltaY > 0 && hPos < max) || (e.deltaY < 0 && hPos > 0)) {
        e.preventDefault();
        hPos = Math.max(0, Math.min(max, hPos + e.deltaY * 1.5));
        track.style.transform = `translateX(-${hPos}px)`;
      }
    };
    let startX = 0, startH = 0;
    const onTouchStart = (e) => { startX = e.touches[0].clientX; startH = hPos; };
    const onTouchMove = (e) => {
      const dx = startX - e.touches[0].clientX;
      hPos = Math.max(0, Math.min(getMax(), startH + dx));
      track.style.transform = `translateX(-${hPos}px)`;
    };
    wrapper.addEventListener('wheel', onWheel, { passive: false });
    wrapper.addEventListener('touchstart', onTouchStart, { passive: true });
    wrapper.addEventListener('touchmove', onTouchMove, { passive: true });
    return () => {
      wrapper.removeEventListener('wheel', onWheel);
      wrapper.removeEventListener('touchstart', onTouchStart);
      wrapper.removeEventListener('touchmove', onTouchMove);
    };
  }, [active]);

  return (
    <section className="scroll-section section-projects" id="section-projects">
      <div className="proj-section-header">
        <h2 className="ab-big-title" id="projectsTitle"><span className="ab-title-white">MY</span> <span className="ab-title-blue">WORK</span></h2>
        <div className="ab-underline" id="projectsUnderline" />
      </div>
      <div className="proj-hscroll-wrapper" id="projHscrollWrapper" ref={wrapperRef}>
        <div className="proj-hscroll-track" id="projHscrollTrack" ref={trackRef}>
          {PROJECTS.map((p, i) => <ProjectCard key={i} p={p} i={i} onOpenScreenshot={onOpenScreenshot} />)}
        </div>
      </div>
      <div className="proj-see-all-wrap">
        <button className="proj-see-all-btn" onClick={onOpenAll}>See All Works &#8594;</button>
      </div>
    </section>
  );
});
