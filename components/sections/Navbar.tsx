'use client';

import React, { useState, useEffect } from 'react';
import { FileText, Menu, X, ArrowUpRight, Terminal } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';

interface NavbarProps {
  onOpenCvModal?: () => void;
}

const NAV_LINKS = [
  { name: 'Overview', href: '#hero' },
  { name: 'Case Studies', href: '#projects' },
  { name: 'Architecture', href: '#architecture' },
  { name: 'Stack', href: '#skills' },
  { name: 'Trajectory', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenCvModal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#05070c]/90 backdrop-blur-xl border-b border-white/10 shadow-xl shadow-black/50 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a href="#hero" className="flex items-center gap-2 group">
          <span className="text-base sm:text-lg font-bold text-white tracking-tight group-hover:text-emerald-400 transition-colors">
            Roshan Gowda RM
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-1 px-3 py-1.5 rounded-full bg-slate-900/60 border border-white/10 backdrop-blur-md">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-3.5 py-1 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-2.5">
          {onOpenCvModal ? (
            <button
              onClick={onOpenCvModal}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] hover:border-white/20 text-slate-200 hover:text-white transition-all"
            >
              <FileText className="w-3.5 h-3.5 text-slate-400" />
              <span>Resume / CV</span>
            </button>
          ) : (
            <a
              href={PERSONAL_INFO.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] hover:border-white/20 text-slate-200 hover:text-white transition-all"
            >
              <FileText className="w-3.5 h-3.5 text-slate-400" />
              <span>Resume / CV</span>
            </a>
          )}

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 shadow-sm transition-all transform hover:-translate-y-0.5"
          >
            <span>Hire Roshan</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="flex sm:hidden items-center gap-2">
          {onOpenCvModal && (
            <button
              onClick={onOpenCvModal}
              className="p-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono text-slate-200"
            >
              CV
            </button>
          )}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg hud-panel text-slate-300 hover:text-white"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden px-4 pt-3 pb-4 bg-[#05070c]/98 border-b border-white/10 backdrop-blur-2xl space-y-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm text-slate-300 hover:bg-white/5 hover:text-white"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2 border-t border-white/10 flex items-center justify-between">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-emerald-400"
            >
              Hire Roshan
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
