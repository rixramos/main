import { asset } from './basePath';
export const EMAIL = 'johnrick.ramos999@gmail.com';
export const CV_URL = asset('/docs/John%20Rick%20Ramos%20Resume.pdf');

export const TECH_LINKS = {
  'Next.js': 'https://nextjs.org',
  'SQL Server': 'https://www.microsoft.com/sql-server',
  React: 'https://react.dev',
  CSS: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
  'Framer Motion': 'https://www.framer.com/motion/',
  'Lucide React': 'https://lucide.dev/',
  TBD: null,
};

export const PROJECTS = [
  {
    name: 'Simple Portfolio',
    category: 'Front-End',
    desc: 'This portfolio — A responsive personal portfolio built to highlight my skills, projects, and professional background. Features include animated sections, project showcases, downloadable CV support, social media integration, and a modern cyber-inspired user interface focused on performance and user experience.',
    stack: ['Next.js', 'TypeScript', 'JavaScript'],
    demo: 'https://rixramos.github.io/CMDPortfolio/',
    github: 'https://github.com/rixramos/CMDPortfolio',
    screenshot: asset('/images/projportfolio.png'),
  },
  ...Array.from({ length: 4 }, () => ({
    name: 'Private Project',
    category: 'Front-End',
    desc: 'In Development',
    stack: ['HTML', 'CSS', 'JavaScript'],
    demo: '#',
    github: '',
    screenshot: '',
  })),
];

export const FULL_QUOTE =
  "I’m a results-driven Technical Support Representative who enjoys solving problems and helping users navigate technology with ease. My background includes troubleshooting technical issues, handling customer support, and working in high-volume environments where clear communication and efficiency matter. Outside of work, I’m passionate about building my own websites as a hobby, where I explore UI and UX design and bring creative ideas to life. I enjoy editing photos and experimenting with visual styles, always aiming to create clean, engaging, and user-friendly designs. I’m also constantly exploring new technologies, especially AI, to push my creativity further and develop more unique and modern digital experiences. For me, it’s not just about fixing problems, but about continuously learning, improving, and creating things that make a real impact.";

// Which nav item is highlighted for each section.
export const SECTION_NAV_MAP = {
  'section-home': 'navHome',
  'section-whatido': 'navAbout',
  'section-about': 'navAbout',
  'section-career': 'navAbout',
  'section-techstack': 'navAbout',
  'section-strengths': 'navAbout',
  'section-projects': 'navProjects',
  'section-contact': 'navContact',
};

export const SCROLL_TARGETS = {
  home: 'section-home',
  about: 'section-whatido',
  techstack: 'section-techstack',
  projects: 'section-projects',
  contact: 'section-contact',
};

export const WHAT_I_DO = [
  {
    title: 'TECHNICAL SUPPORT',
    sub: 'Troubleshooting & user assistance',
    desc: 'I specialize in diagnosing and resolving hardware, software, and connectivity issues in high-volume environments. I assist users step-by-step, ensuring clear communication and fast resolution while maintaining high service quality across 40–60+ daily cases.',
    tags: ['Troubleshooting', 'Networking', 'Remote Support', 'System Setup'],
  },
  {
    title: 'CONTENT MODERATION',
    sub: 'Policy enforcement & analysis',
    desc: 'I review and analyze user-generated content to ensure compliance with platform policies. I identify trends, enforce guidelines, and make accurate decisions while handling sensitive content with professionalism and attention to detail.',
    tags: ['Content Review', 'Policy Enforcement', 'Data Analysis', 'Decision Making'],
  },
  {
    title: 'CUSTOMER SUPPORT',
    sub: 'Communication & Problem-solving',
    desc: 'I provide efficient and professional customer support by understanding user concerns, resolving issues quickly, and maintaining strong communication. I thrive in fast-paced environments where multitasking and accuracy are critical.',
    tags: ['Communication', 'Problem-Solving', 'Time Management', 'Conflict Resolution'],
  },
  {
    title: 'WEB DEVELOPMENT',
    sub: 'Creative projects & UI design',
    desc: 'I build modern websites as a personal passion, focusing on clean UI, smooth animations, and responsive design. I enjoy experimenting with new technologies and creating visually engaging digital experiences.',
    tags: ['HTML', 'CSS', 'JavaScript', 'UI/UX'],
  },
];

export const CAREER = [
  { role: 'Learning & Growing', type: 'Self-Development', year: 'NOW', desc: 'Driven by curiosity, I continuously explore new technologies and challenge myself through personal projects. I learn independently through the internet and use AI as a creative and technical companion to discover new ideas, solve problems faster, and expand my knowledge every day.' },
  { role: 'Content Moderator', type: 'Transcom Asia PH — Pinterest Account', year: '2024', desc: 'Ensured platform integrity by reviewing and analyzing user-generated content in high-volume environments, maintaining accuracy, consistency, and compliance with platform policies.' },
  { role: 'Technical Support Representative', type: 'Sykes Asia Inc. — Sonos Account', year: '2022', desc: ' Delivered high-quality technical support by diagnosing and resolving hardware, software, and connectivity issues in a fast-paced environment. Handled 40–60+ customer concerns daily while maintaining strong customer satisfaction and performance standards.' },
  { role: 'Isabela State University', type: 'Learning', year: '2015', desc: 'Started learning web development during college and continuously built personal projects focused on UI/UX, animation, and responsive design. At the same time, I worked on repairing computers, laptops, and mobile phones as a side hustle, gaining practical experience in hardware troubleshooting and system diagnostics. This combination of technical and creative skills strengthened my ability to solve problems and build engaging digital experiences through web design, photo editing, and video editing.' },
  { role: 'Creative Exploration & First Web Experience', type: 'Self-Development', year: '2010', desc: 'Inspired by social media content, I developed an interest in video editing and began learning independently. This creative exploration led me to become curious about how websites are built, motivating me to create my first web pages and start my journey in web development.' },
];

// SVG child markup (inside <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">)
export const STRENGTHS = [
  { name: 'Technical Troubleshooting', desc: 'Experienced in diagnosing and resolving hardware, software, and connectivity issues. Hands-on experience repairing computers, laptops, and mobile devices, combined with real-world technical support in high-volume environments.',
    icon: '<rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6.01 18H6"/><path d="M10.01 18H10"/><path d="M15 10v4"/><path d="M17.84 7.17a4 4 0 0 0-5.66 0"/><path d="M20.66 4.34a8 8 0 0 0-11.31 0"/>' },
  { name: 'Content Analysis', desc: 'Skilled in reviewing and analyzing user-generated content, identifying patterns and policy violations, and making accurate decisions in fast-paced, high-volume environments.',
    icon: '<path d="M4 12V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="m10 17.843 3.033-1.755a.64.64 0 0 1 .967.56v4.704a.65.65 0 0 1-.967.56L10 20.157"/><rect width="7" height="6" x="3" y="16" rx="1"/>' },
  { name: 'Customer Support', desc: 'Strong communication skills with the ability to guide users through technical solutions clearly and efficiently. Proven ability to handle 40–60+ cases daily while maintaining quality and customer satisfaction.',
    icon: '<path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z"/><path d="M21 16v2a4 4 0 0 1-4 4h-5"/>' },
  { name: 'Web Development', desc: ' Building responsive and interactive web interfaces using HTML, CSS, and JavaScript. Focused on UI/UX, animations, and creating visually engaging user experiences.',
    icon: '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>' },
  { name: 'Creative Design', desc: '  Experience in video and photo editing, creating digital content, and applying creative thinking to both visual design and technical projects.',
    icon: '<path d="m12.296 3.464 3.02 3.956"/><path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z"/><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="m6.18 5.276 3.1 3.899"/>' },
  { name: 'Continuous Learning', desc: '  Continuously learning through online resources and hands-on projects. Actively using AI tools to enhance problem-solving, explore new technologies, and improve development and workflow efficiency.',
    icon: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/>' },
];

// Fallback icons (inner markup of a 24x24 svg) for the "all projects" grid cards.
export const GRID_FALLBACK_ICONS = [
  '<path d="M10 10.5 8 13l2 2.5"/><path d="m14 10.5 2 2.5-2 2.5"/><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2z"/>',
  '<rect x="1" y="3" width="15" height="13" rx="2"/><path d="M16 8h4l3 4v3h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
  '<circle cx="12" cy="12" r="10"/><path d="M8 12l2.5 2.5L16 9"/>',
  '<path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  '<path d="M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z"/>',
];
