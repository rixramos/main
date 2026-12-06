'use client';
import { useEffect, useRef, useState } from 'react';
import { PROJECTS, GRID_FALLBACK_ICONS } from '@/lib/data';
import { BackIcon, ExternalIcon, GithubIcon, InlineSvg } from './icons';
import { ProjectName, StackTags } from './ProjectParts';

function CardThumb({ p, i }) {
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth) setLoaded(true);
  }, []);
  return (
    <div className="pc-img" style={{ position: 'relative', overflow: 'hidden' }}>
      {p.screenshot && (
        // eslint-disable-next-line @next/next/no-img-element
        <img ref={imgRef} id={'pc-ti-' + i} src={p.screenshot} alt="" className={'pc-thumb-img' + (loaded ? ' loaded' : '')}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', opacity: 0, transition: 'opacity .4s', ...(failed ? { display: 'none' } : {}) }}
          onLoad={() => setLoaded(true)} onError={() => setFailed(true)} />
      )}
      <div id={'pc-fb-' + i} className="pc-img-inner" style={loaded ? { display: 'none' } : undefined}>
        <InlineSvg markup={GRID_FALLBACK_ICONS[i]} />
      </div>
    </div>
  );
}

export default function ProjectsOverlay({ display, visible, onClose, onShot }) {
  const [detail, setDetail] = useState(null);
  const [animating, setAnimating] = useState(false);
  const [shotLoaded, setShotLoaded] = useState(false);
  const shotRef = useRef(null);
  const timer = useRef(0);

  // opening the overlay always starts on the grid
  useEffect(() => { setDetail(null); }, [display]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const openDetail = (i) => {
    setDetail(i);
    setShotLoaded(false);
    setAnimating(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAnimating(false), 800);
  };
  const p = detail !== null ? PROJECTS[detail] : null;

  // cached screenshot
  useEffect(() => {
    const img = shotRef.current;
    if (p && p.screenshot && img && img.complete && img.naturalWidth) setShotLoaded(true);
  }, [detail, p]);

  const demoOk = p && p.demo && p.demo !== '#';
  const ghOk = p && p.github && p.github !== '#';
  const rows = [PROJECTS.slice(0, 3), PROJECTS.slice(3)];

  return (
    <div id="page-projects-full" style={{ display: display ? 'flex' : 'none' }} className={visible ? 'visible' : undefined}>
      <div id="proj-grid-view" style={{ display: detail === null ? 'flex' : 'none' }}>
        <button className="icon-back-btn" onClick={onClose}><BackIcon /></button>
        <div className="proj-grid-header">
          <div className="pgh-title">MY <span>PROJECTS</span></div>
        </div>
        <div className="proj-rows-wrap">
          {rows.map((row, r) => (
            <div className="proj-row" key={r}>
              {row.map((proj, k) => {
                const i = r * 3 + k;
                return (
                  <div className="proj-card" key={i} onClick={() => openDetail(i)}>
                    <CardThumb p={proj} i={i} />
                    <div className="pc-body">
                      <div className="pc-title"><ProjectName name={proj.name} /></div>
                      <div className="pc-tags"><span className="pc-tag">HTML</span><span className="pc-tag">CSS</span><span className="pc-tag">JS</span></div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div id="proj-detail-view" className={animating ? 'animating' : undefined} style={{ display: detail !== null ? 'flex' : 'none' }}>
        <div className="pd-topbar">
          <button className="pd-back" onClick={() => setDetail(null)}><BackIcon /></button>
          <div className="pd-crumb">Projects / <b id="pd-crumb-name">{p ? p.name : '—'}</b></div>
        </div>
        <div className="pd-body">
          <div className="pd-screenshot">
            {p && p.screenshot ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={detail} ref={shotRef} id="pd-screenshot-img" src={p.screenshot} alt="Project Screenshot"
                style={{ display: 'block' }} className={shotLoaded ? 'loaded' : undefined}
                onLoad={() => setShotLoaded(true)} onError={() => setShotLoaded(false)} />
            ) : null}
            <div className="pd-scan-line" />
            <div className="pd-shot-inner" id="pd-shot-placeholder" style={shotLoaded ? { display: 'none' } : undefined}>
              <svg viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>
              <div className="pd-shot-label">SCREENSHOT</div>
            </div>
            <div className="pd-corner tl" /><div className="pd-corner tr" />
            <div className="pd-corner bl" /><div className="pd-corner br" />
          </div>
          <div className="pd-info">
            <div>
              <div className="pd-proj-index" id="pd-index">{'PROJECT ' + (detail !== null ? String(detail + 1).padStart(2, '0') : '00')}</div>
              <div className="pd-proj-name" id="pd-name">{p ? <ProjectName name={p.name} /> : '—'}</div>
            </div>
            <div className="pd-divider" />
            <div className="pd-section"><div className="pd-section-lbl">Description</div><div className="pd-desc" id="pd-desc">{p ? p.desc : '—'}</div></div>
            <div className="pd-section"><div className="pd-section-lbl">Tech Stack</div><div className="pd-stack" id="pd-stack">{p && <StackTags stack={p.stack} />}</div></div>
            <div className="pd-actions">
              <a className={'pd-btn pd-btn-primary' + (p && !demoOk ? ' disabled' : '')} id="pd-demo" href={demoOk ? p.demo : '#'}
                {...(demoOk ? { target: '_blank', rel: 'noopener noreferrer' } : { onClick: (e) => e.preventDefault() })}>
                <ExternalIcon />{p && !demoOk ? 'Coming Soon' : 'Live Demo'}
              </a>
              <a className={'pd-btn pd-btn-outline' + (p && !ghOk ? ' disabled' : '')} id="pd-github" href={ghOk ? p.github : '#'}
                {...(ghOk ? { target: '_blank', rel: 'noopener noreferrer' } : { onClick: (e) => e.preventDefault() })}>
                <GithubIcon />GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
