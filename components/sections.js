'use client';
import { memo } from 'react';
import { CV_URL, EMAIL, CAREER, FULL_QUOTE, STRENGTHS, WHAT_I_DO } from '@/lib/data';
import { asset } from '@/lib/basePath';
import { InlineSvg } from './icons';

const SKILL_ROWS = [
  [['HTML', 'https://developer.mozilla.org/en-US/docs/Web/HTML'], ['CSS', 'https://developer.mozilla.org/en-US/docs/Web/CSS'], ['JavaScript', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript']],
  [['PHP', 'https://www.php.net'], ['MySQL', 'https://www.mysql.com'], ['C++', 'https://cplusplus.com/']],
  [['Next.Js', 'https://nextjs.org/']],
];

export const HomeSection = memo(function HomeSection({ scrollToSection }) {
  return (
    <section className="scroll-section section-home" id="section-home">
      <div className="home-glow" />
      <div className="home-content">
        <div className="home-left">
          <p className="hl-hello">Hello! I&apos;m</p>
          <h1 className="hl-name"><span className="hl-Johnrick">John Rick </span><span className="hl-Ramos">Ramos</span></h1>
        </div>
        <div className="home-center">
          <div className="hc-wrap">
            <div className="hc-ring" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hc-photo" src={asset('/images/your-photo.png')} alt="John Rick Ramos" />
          </div>
          <a className="hc-contact-bar" href="#" onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}>GET IN TOUCH</a>
        </div>
        <div className="home-right">
          <p className="hr-an">Roles</p>
          <h2 className="hr-role"><span className="r1">Technical Support</span><span className="r2">Content Moderator</span></h2>
          <div className="hr-skills">
            {SKILL_ROWS.map((row, i) => (
              <div className="hr-skills-row" key={i}>
                {row.map(([label, url]) => (
                  <a className="hr-skill" href={url} target="_blank" rel="noopener noreferrer" key={label}>{label}</a>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});

export const WhatIDoSection = memo(function WhatIDoSection() {
  return (
    <section className="scroll-section section-whatido" id="section-whatido">
      <div className="wid-layout">
        <div className="wid-left">
          <h2 className="ab-big-title wid-title"><span className="wid-white">WHAT I</span> <span className="wid-blue">DO</span></h2>
          <div className="ab-underline" />
        </div>
        <div className="wid-right wid-cards-anim">
          {WHAT_I_DO.map((c) => (
            <div className="wid-card" key={c.title}>
              <div className="wid-card-inner">
                <div className="wid-card-header">
                  <div className="wid-card-texts">
                    <div className="wid-card-title">{c.title}</div>
                    <div className="wid-card-sub">{c.sub}</div>
                  </div>
                  <div className="wid-arrow">&#8964;</div>
                </div>
                <div className="wid-card-desc">{c.desc}</div>
                <div className="wid-card-body">
                  <div className="wid-tags">
                    {c.tags.map((t) => <span className="wid-tag" key={t}>{t}</span>)}
                  </div>
                </div>
              </div>
              <div className="wid-corner wid-tl" /><div className="wid-corner wid-tr" />
              <div className="wid-corner wid-bl" /><div className="wid-corner wid-br" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export const AboutSection = memo(function AboutSection() {
  return (
    <section className="scroll-section section-about" id="section-about">
      <div className="about-content">
        <h1 className="ab-big-title" id="aboutTitle"><span className="ab-title-white">ABOUT</span> <span className="ab-title-blue">ME</span></h1>
        <div className="ab-underline" id="aboutUnderline" />
        <div className="ab-quote-wrap" id="aboutQuote">
          <p className="ab-quote-text" id="abQuoteText">{FULL_QUOTE}</p>
        </div>
      </div>
    </section>
  );
});

export const CareerSection = memo(function CareerSection() {
  return (
    <section className="scroll-section section-career" id="section-career">
      <div className="career-title-wrap">
        <h2 className="ab-big-title career-title-1"><span className="ab-title-white">MY CAREER &amp;</span></h2>
        <h2 className="ab-big-title career-title-2"><span className="ab-title-blue">EXPERIENCE</span></h2>
        <div className="ab-underline career-title-ul" />
      </div>
      <div className="career-wrap">
        <div className="career-line-track">
          <div className="career-line-bg" />
          <div className="career-line-fill" id="careerLineFill" />
          <div className="career-line-dot" id="careerLineDot" />
        </div>
        <div className="career-entries">
          {CAREER.map((c) => (
            <div className="career-entry" key={c.year}>
              <div className="career-left">
                <div className="career-role">{c.role}</div>
                <div className="career-type">{c.type}</div>
              </div>
              <div className="career-year">{c.year}</div>
              <div className="career-right"><p className="career-desc">{c.desc}</p></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

export const TechStackSection = memo(function TechStackSection({ canvasRef }) {
  return (
    <section className="scroll-section section-techstack" id="section-techstack">
      <h2 className="ab-big-title" id="techStackTitle"><span className="ab-title-white">TECH</span> <span className="ab-title-blue">STACK</span></h2>
      <div className="ab-underline" id="techStackUnderline" />
      <div className="ab-globe-wrap" id="abGlobeSection">
        <canvas id="globeCanvas" ref={canvasRef} />
      </div>
    </section>
  );
});

export const StrengthsSection = memo(function StrengthsSection() {
  return (
    <section className="scroll-section section-strengths" id="section-strengths">
      <h2 className="ab-big-title" id="strengthsTitle"><span className="ab-title-white">CORE</span> <span className="ab-title-blue">STRENGTHS</span></h2>
      <div className="ab-underline" id="strengthsUnderline" />
      <div className="ab-strengths-grid">
        {STRENGTHS.map((s) => (
          <div className="ab-strength-card" key={s.name}>
            <div className="ab-strength-icon"><InlineSvg markup={s.icon} fill="none" stroke="currentColor" strokeWidth="2" /></div>
            <span className="ab-strength-name">{s.name}</span>
            <p className="ab-strength-desc">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
});

const SOCIALS = [
  ['Github', 'https://github.com/rixramos/main'],
  ['Linkedin', 'http://www.linkedin.com/in/ramos999/'],
  ['Discord', 'https://discord.com/users/416852234396106754'],
  ['Upwork', 'https://www.upwork.com/freelancers/rixramos'],
];

export const ContactSection = memo(function ContactSection() {
  return (
    <section className="scroll-section section-contact ab-section--contact" id="section-contact">
      <div className="ab-contact-grid">
        <div className="ab-contact-col ab-contact-left">
          <div className="ab-contact-name">
            <span className="ab-contact-name-blue">John Rick</span>
            <span className="ab-contact-name-white">Ramos</span>
          </div>
          <div className="ab-contact-info-group">
            <div className="ab-contact-label">Email</div>
            <a className="ab-contact-email" href={'mailto:' + EMAIL}>{EMAIL}</a>
            <span className="ab-contact-copied" id="abEmailCopied">Copied!</span>
          </div>
          <div className="ab-contact-info-group">
            <div className="ab-contact-label">Location</div>
            <div className="ab-contact-value">Philippines</div>
          </div>
        </div>
        <div className="ab-contact-col ab-contact-mid">
          <div className="ab-contact-label">Social</div>
          {SOCIALS.map(([label, url]) => (
            <a className="ab-contact-social" href={url} target="_blank" rel="noopener noreferrer" key={label}>
              <span className="ab-contact-social-row">{label} <span className="ab-social-arrow">&#8599;</span></span>
              <span className="ab-social-line" />
            </a>
          ))}
          <a className="ab-contact-social" href={CV_URL} target="_blank" rel="noopener noreferrer">
            <span className="ab-contact-social-row">Download CV <span className="ab-social-arrow">&#8599;</span></span>
            <span className="ab-social-line" />
          </a>
        </div>
        <div className="ab-contact-col ab-contact-right">
          <div className="ab-contact-footer">
            <div className="ab-contact-credit">Designed and Developed by <span className="ab-contact-name-blue">John Rick</span> <span className="ab-contact-name-white">Ramos</span></div>
            <div className="ab-contact-copy">&#169; 2026</div>
          </div>
        </div>
      </div>
    </section>
  );
});
