import { TECH_LINKS } from '@/lib/data';

// "Simple Portfolio" -> Simple <blue>Portfolio</blue>
export function ProjectName({ name }) {
  const w = name.split(' ');
  if (w.length < 2) return <>{name}</>;
  return <>{w[0]} <span style={{ color: 'var(--blue)' }}>{w.slice(1).join(' ')}</span></>;
}

export function StackTags({ stack }) {
  return stack.map((t) => {
    const url = TECH_LINKS[t];
    return url
      ? <a className="pd-stack-tag" href={url} target="_blank" rel="noopener noreferrer" key={t}>{t}</a>
      : <span className="pd-stack-tag" key={t}>{t}</span>;
  });
}
