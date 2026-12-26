import React from 'react';
import { PERSONAL_INFO } from '@/data/portfolioData';

export default function Footer() {
  return (
    <footer className="bg-ink text-paper border-t border-line-dark py-10">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="text-sm font-medium text-paper">{PERSONAL_INFO.name}</p>
          <p className="text-[11px] font-mono text-paper/45">
            © {new Date().getFullYear()} · {PERSONAL_INFO.location}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] font-mono uppercase tracking-[0.14em] text-paper/60"
        >
          <a href="#top" className="hover:text-paper transition-colors">
            Back to Top ↑
          </a>
          <a href="#work" className="hover:text-paper transition-colors">
            Work
          </a>
          <a
            href={PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-paper transition-colors"
          >
            Resume PDF
          </a>
          <a
            href={PERSONAL_INFO.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-paper transition-colors"
          >
            GitHub
          </a>
          <a
            href={PERSONAL_INFO.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-paper transition-colors"
          >
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}
