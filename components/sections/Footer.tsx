'use client';

import React from 'react';
import { PERSONAL_INFO } from '@/data/portfolioData';

export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 bg-[#030508] relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Brand */}
        <div>
          <div className="text-sm font-bold text-white">Roshan Gowda RM</div>
          <p className="text-xs text-slate-500 font-mono mt-0.5">
            © {new Date().getFullYear()} Software Engineer • Backend, Cloud DevOps & AI
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center gap-5 text-xs font-mono text-slate-400">
          <a href="#hero" className="hover:text-emerald-400 transition-colors">
            Back to Top ↑
          </a>
          <a
            href={PERSONAL_INFO.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href={PERSONAL_INFO.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={PERSONAL_INFO.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-emerald-400 transition-colors"
          >
            Resume PDF
          </a>
        </div>

      </div>
    </footer>
  );
}
