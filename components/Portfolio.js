'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import GalaxyBackground from './GalaxyBackground';
import Cursor from './Cursor';
import Loader from './Loader';
import Sidebar from './Sidebar';
import Nav from './Nav';
import ProjectsOverlay from './ProjectsOverlay';
import ScreenshotLightbox from './ScreenshotLightbox';
import { ProjectsSection } from './ProjectsSection';
import {
  HomeSection, WhatIDoSection, AboutSection, CareerSection,
  TechStackSection, StrengthsSection, ContactSection,
} from './sections';
import { initGlobe } from '@/lib/globe';
import { initCareerLine, initScrollReveal, initScrollSystem, scrollToSection as scrollTo } from '@/lib/scrollEffects';

export default function Portfolio() {
  const scRef = useRef(null);
  const progressRef = useRef(null);
  const globeRef = useRef(null);
  const overlayTimer = useRef(0);

  const [loading, setLoading] = useState(true);   // loader mounted
  const [launched, setLaunched] = useState(false); // app displayed
  const [appOpacity, setAppOpacity] = useState(0);
  const [activeNav, setActiveNav] = useState('navHome');
  const [overlay, setOverlay] = useState({ display: false, visible: false });
  const [shot, setShot] = useState('');

  const handleLoaderDone = useCallback(() => { setLoading(false); setLaunched(true); }, []);

  // fade the app in once the loader is gone
  useEffect(() => {
    if (!launched) return;
    let r2;
    const r1 = requestAnimationFrame(() => { r2 = requestAnimationFrame(() => setAppOpacity(1)); });
    return () => { cancelAnimationFrame(r1); cancelAnimationFrame(r2); };
  }, [launched]);

  // scroll-driven behaviour starts after the app is displayed (needs real layout)
  useEffect(() => {
    if (!launched) return;
    const sc = scRef.current;
    const cleanups = [
      initScrollSystem(sc, progressRef.current, setActiveNav),
      initScrollReveal(sc),
      initCareerLine(sc),
      initGlobe(globeRef.current),
    ];
    return () => cleanups.forEach((fn) => fn());
  }, [launched]);

  const scrollToSection = useCallback((name) => scrollTo(scRef.current, name), []);

  const openAll = useCallback(() => {
    clearTimeout(overlayTimer.current);
    setOverlay({ display: true, visible: false });
    requestAnimationFrame(() => setOverlay({ display: true, visible: true }));
  }, []);
  const closeAll = useCallback(() => {
    setOverlay((o) => ({ ...o, visible: false }));
    overlayTimer.current = setTimeout(() => setOverlay({ display: false, visible: false }), 400);
  }, []);
  useEffect(() => () => clearTimeout(overlayTimer.current), []);

  const openShot = useCallback((src) => { if (src) setShot(src); }, []);
  const closeShot = useCallback(() => setShot(''), []);

  return (
    <>
      <div id="progress-top" ref={progressRef} />
      <GalaxyBackground />
      <Cursor />

      {loading && <Loader onDone={handleLoaderDone} />}

      <div id="app" style={launched ? { display: 'block', opacity: appOpacity, transition: 'opacity 0.7s ease' } : undefined}>
        <Sidebar />
        <Nav activeNav={activeNav} scrollToSection={scrollToSection} />

        <div id="scroll-container" ref={scRef}>
          <HomeSection scrollToSection={scrollToSection} />
          <WhatIDoSection />
          <AboutSection />
          <CareerSection />
          <TechStackSection canvasRef={globeRef} />
          <StrengthsSection />
          <ProjectsSection onOpenAll={openAll} onOpenScreenshot={openShot} active={launched} />
          <ContactSection />
        </div>

        <ProjectsOverlay display={overlay.display} visible={overlay.visible} onClose={closeAll} />
      </div>

      <ScreenshotLightbox src={shot} onClose={closeShot} />
    </>
  );
}
