import { CV_URL } from '@/lib/data';
import { GithubIcon, LinkedinIcon, DiscordIcon } from './icons';

export default function Sidebar() {
  return (
    <div className="sidebar">
      <a className="social-item" href="https://github.com/rixramos/main" target="_blank" rel="noopener noreferrer">
        <span className="social-icon"><GithubIcon /></span>
      </a>
      <a className="social-item" href="http://www.linkedin.com/in/ramos999/" target="_blank" rel="noopener noreferrer">
        <span className="social-icon"><LinkedinIcon /></span>
      </a>
      <a className="social-item" href="https://discord.com/users/416852234396106754" target="_blank" rel="noopener noreferrer">
        <span className="social-icon"><DiscordIcon /></span>
      </a>
      <a className="cv-side" href={CV_URL} target="_blank" rel="noopener noreferrer">
        <span className="cv-side-label">CV</span>
      </a>
    </div>
  );
}
