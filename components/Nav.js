'use client';
import { useEffect, useRef, useState } from 'react';
import { EMAIL } from '@/lib/data';

const LONG = 'John Rick Ramos';

function RixLogo() {
  // delay: stagger letters in only when "RiX" is (re)built
  const [logo, setLogo] = useState({ text: 'RiX', vis: true, delay: true });
  const hovered = useRef(false);
  const raf = useRef(0);
  const timer = useRef(0);

  useEffect(() => () => { cancelAnimationFrame(raf.current); clearTimeout(timer.current); }, []);

  const enter = () => {
    hovered.current = true;
    clearTimeout(timer.current);
    setLogo({ text: LONG, vis: false, delay: false });
    raf.current = requestAnimationFrame(() => {
      raf.current = requestAnimationFrame(() => setLogo((l) => ({ ...l, vis: true })));
    });
  };
  const leave = () => {
    hovered.current = false;
    cancelAnimationFrame(raf.current);
    setLogo((l) => ({ ...l, vis: false, delay: false }));
    timer.current = setTimeout(() => {
      if (!hovered.current) setLogo({ text: 'RiX', vis: true, delay: true });
    }, 200);
  };

  return (
    <div className="nav-logo" id="rixLogo" onMouseEnter={enter} onMouseLeave={leave}>
      {[...logo.text].map((ch, i) => (
        <span
          key={logo.text + i}
          className={'logo-letter' + (logo.vis ? ' vis' : '')}
          style={{ transitionDelay: logo.delay ? i * 40 + 'ms' : '0ms' }}
        >
          {ch === ' ' ? ' ' : ch}
        </span>
      ))}
    </div>
  );
}

export default function Nav({ activeNav, scrollToSection }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL).then(() => {
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    });
  };
  const cls = (id, extra = '') => 'nav-link' + extra + (activeNav === id ? ' active' : '');

  return (
    <nav>
      <div className="nav-left"><RixLogo /></div>
      <div className="nav-email-wrap">
        <button className={'nav-email' + (copied ? ' copied' : '')} id="emailBtn" onClick={copyEmail}>
          <span className="copy-flash">Copied!</span>
          <span className="nav-email-text">{EMAIL}</span>
        </button>
        <span className="nav-email-hint">Click to copy email</span>
      </div>
      <div className="nav-right">
        <button className={cls('navHome', ' nav-link-icon')} id="navHome" onClick={() => scrollToSection('home')} title="Home">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
        </button>
        <button className={cls('navAbout')} id="navAbout" onClick={() => scrollToSection('about')}>About</button>
        <button className={cls('navProjects')} id="navProjects" onClick={() => scrollToSection('projects')}>Projects</button>
        <button className={cls('navContact')} id="navContact" onClick={() => scrollToSection('contact')}>Contact</button>
      </div>
    </nav>
  );
}
