import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { navigationLinks, personalInfo } from '../data/portfolio';

export default function Footer({ onNavigate }) {
  const quickLinks = navigationLinks.filter((l) =>
    ['home', 'about', 'skills', 'projects', 'resume', 'contact'].includes(l.id)
  );

  return (
    <footer className="border-t border-white/10 bg-[#08070D]/90 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="font-display text-2xl font-bold tracking-wider text-white"
            >
              MONISH<span className="text-[#9B5CFF]">.</span>
            </a>
            <p className="mt-2 text-xs text-[#A1A1AA]">
              Designed &amp; Built with Passion by Monish.
            </p>
          </div>

          <nav aria-label="Footer Quick Navigation" className="flex flex-wrap gap-5">
            {quickLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.id);
                }}
                className="text-xs font-medium text-[#A1A1AA] transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={personalInfo.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#A1A1AA] transition-colors hover:border-[#9B5CFF]/60 hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>

            <a
              href={personalInfo.linkedinUrl || '#contact'}
              target={personalInfo.linkedinUrl ? '_blank' : undefined}
              rel={personalInfo.linkedinUrl ? 'noreferrer' : undefined}
              onClick={(e) => {
                if (!personalInfo.linkedinUrl) {
                  e.preventDefault();
                  onNavigate('contact');
                }
              }}
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#A1A1AA] transition-colors hover:border-[#9B5CFF]/60 hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-[#A1A1AA] transition-colors hover:border-[#9B5CFF]/60 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="Back to top"
              className="ml-2 inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#9B5CFF]/40 bg-[#9B5CFF]/15 px-3 text-xs font-medium text-white transition-colors hover:bg-[#9B5CFF]/30"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-[#A1A1AA] sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.</p>
          <p>{personalInfo.college} • {personalInfo.location}</p>
        </div>
      </div>
    </footer>
  );
}
