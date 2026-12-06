import { SECTION_NAV_MAP, SCROLL_TARGETS } from './data';

// Progress bar + active nav highlight. Returns cleanup.
export function initScrollSystem(sc, progressEl, onActiveNav) {
  let last = null;
  const onScroll = () => {
    const max = sc.scrollHeight - sc.clientHeight;
    const pct = max > 0 ? (sc.scrollTop / max) * 100 : 0;
    if (progressEl) progressEl.style.setProperty('--progress', pct + '%');
    const scrollMid = sc.scrollTop + sc.clientHeight * 0.4;
    let activeSection = null;
    Object.keys(SECTION_NAV_MAP).forEach((id) => {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= scrollMid) activeSection = id;
    });
    const nav = activeSection ? SECTION_NAV_MAP[activeSection] : null;
    if (nav !== last) { last = nav; onActiveNav(nav); }
  };
  sc.addEventListener('scroll', onScroll, { passive: true });
  return () => sc.removeEventListener('scroll', onScroll);
}

// Animated scroll with ease-in-out cubic.
export function scrollToSection(sc, name) {
  const id = SCROLL_TARGETS[name] || 'section-' + name;
  const el = document.getElementById(id);
  if (!el || !sc) return;
  const startScrollTop = sc.scrollTop;
  const distance = el.offsetTop - startScrollTop;
  const duration = Math.min(1200, Math.max(500, Math.abs(distance) * 0.6));
  const startTime = performance.now();
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    sc.scrollTop = startScrollTop + distance * ease(progress);
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

// Bidirectional scroll reveal for sections and inner elements. Returns cleanup.
export function initScrollReveal(sc) {
  const sections = [...sc.querySelectorAll('.scroll-section:not(.section-home)')];
  const innerEls = [...sc.querySelectorAll('.ab-big-title,.ab-quote-wrap,.ab-globe-wrap,.ab-strength-card,.wid-cards-anim')];
  const timers = new Set();
  const later = (fn, ms) => { const t = setTimeout(() => { timers.delete(t); fn(); }, ms); timers.add(t); };

  const sectionStates = new Map();
  sections.forEach((el) => sectionStates.set(el.id, 'below'));

  function updateSections() {
    const viewTop = sc.scrollTop;
    const viewBottom = viewTop + sc.clientHeight;
    const threshold = sc.clientHeight * 0.15;
    sections.forEach((el) => {
      const elTop = el.offsetTop, elBottom = elTop + el.offsetHeight;
      const prev = sectionStates.get(el.id);
      let next;
      if (elBottom < viewTop + threshold) next = 'above';
      else if (elTop > viewBottom - threshold) next = 'below';
      else next = 'visible';
      if (next === prev) return;
      sectionStates.set(el.id, next);
      el.classList.remove('section-visible', 'section-exit-up', 'section-exit-down');
      if (next === 'visible') requestAnimationFrame(() => el.classList.add('section-visible'));
      else if (next === 'above') el.classList.add('section-exit-up');
      else el.classList.add('section-exit-down');
    });
  }

  const cards = [...sc.querySelectorAll('.ab-strength-card')];
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const el = e.target;
      if (e.isIntersecting) {
        if (el.classList.contains('ab-strength-card')) {
          later(() => { el.classList.remove('ab-exit'); el.classList.add('ab-visible'); }, cards.indexOf(el) * 110);
        } else {
          el.classList.remove('ab-exit');
          requestAnimationFrame(() => el.classList.add('ab-visible'));
        }
      } else {
        el.classList.remove('ab-visible');
        el.classList.add('ab-exit');
        later(() => el.classList.remove('ab-exit'), 500);
      }
    });
  }, { root: sc, threshold: 0.1 });
  innerEls.forEach((el) => io.observe(el));

  sc.addEventListener('scroll', updateSections, { passive: true });
  later(updateSections, 100);

  return () => {
    io.disconnect();
    sc.removeEventListener('scroll', updateSections);
    timers.forEach(clearTimeout);
  };
}

// Career timeline: fill line follows scroll, entries fade in while the section is in view.
export function initCareerLine(sc) {
  const section = sc.querySelector('#section-career');
  const fill = document.getElementById('careerLineFill');
  const dot = document.getElementById('careerLineDot');
  if (!section || !fill || !dot) return () => {};
  const entries = [...section.querySelectorAll('.career-entry')];
  const titleEls = [...section.querySelectorAll('.career-title-1,.career-title-2,.career-title-ul')];
  const all = [...titleEls, ...entries];

  all.forEach((el) => { el.style.transition = 'opacity .7s cubic-bezier(.16,1,.3,1), transform .7s cubic-bezier(.16,1,.3,1)'; });

  function update() {
    const secTop = section.offsetTop, secH = section.offsetHeight, viewH = sc.clientHeight, st = sc.scrollTop;
    const pct = Math.max(0, Math.min(1, (st - (secTop - viewH * 0.7)) / ((secTop + secH - viewH * 0.3) - (secTop - viewH * 0.7))));
    fill.style.height = pct * 100 + '%';
    dot.style.top = pct * 100 + '%';
    const visible = pct > 0.03 && pct < 0.97;
    titleEls.forEach((el, i) => {
      el.style.transitionDelay = visible ? i * 0.08 + 's' : '0s';
      el.style.opacity = visible ? '1' : '0';
      el.style.transform = visible ? 'translateY(0)' : 'translateY(20px)';
    });
    entries.forEach((e, i) => {
      e.style.transitionDelay = visible ? 0.1 + i * 0.07 + 's' : '0s';
      e.style.opacity = visible ? '1' : '0';
      e.style.transform = visible ? 'translateY(0)' : 'translateY(16px)';
    });
  }

  all.forEach((el) => { el.style.opacity = '0'; el.style.transform = 'translateY(16px)'; });
  sc.addEventListener('scroll', update, { passive: true });
  update();
  return () => sc.removeEventListener('scroll', update);
}
