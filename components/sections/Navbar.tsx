'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';

interface NavbarProps {
  onOpenCvModal: () => void;
}

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Journey', href: '#journey' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Hobbies', href: '#hobbies' },
];

export default function Navbar({ onOpenCvModal }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace('#', ''));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const updateActive = () => {
      const marker = window.innerHeight * 0.35;
      let current = '';
      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= marker && rect.bottom > marker) {
          current = `#${el.id}`;
          break;
        }
      }
      setActiveSection(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    return () => window.removeEventListener('scroll', updateActive);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'bg-paper/95 backdrop-blur-md border-b border-line-light shadow-[0_1px_0_rgba(20,20,19,0.06)]'
            : 'bg-paper/90 backdrop-blur-sm border-b border-transparent'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 h-16 sm:h-[74px] flex items-center justify-between gap-4">
          {/* Wordmark */}
          <a
            href="#top"
            className="text-[15px] sm:text-base font-semibold tracking-tight text-ink whitespace-nowrap hover:text-cobalt transition-colors"
          >
            {PERSONAL_INFO.name}
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6 xl:gap-7">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`text-xs font-mono uppercase tracking-[0.12em] transition-colors link-underline ${
                    isActive
                      ? 'text-cobalt font-medium after:scale-x-100 after:bg-cobalt'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Controls (Desktop + Tablet + Mobile) */}
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={onOpenCvModal}
              className="hidden sm:inline-flex text-xs font-mono uppercase tracking-[0.12em] text-ink-muted hover:text-ink transition-colors link-underline"
            >
              Resume
            </button>
            <button
              type="button"
              onClick={onOpenCvModal}
              className="sm:hidden text-xs font-mono uppercase tracking-[0.12em] text-ink-muted hover:text-ink px-2 py-1"
            >
              CV
            </button>
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 bg-ink text-paper text-xs font-mono uppercase tracking-[0.12em] hover:bg-cobalt transition-colors"
            >
              <span>Contact</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="lg:hidden p-2 border border-line-light bg-paper text-ink hover:bg-paper-warm transition-colors"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Editorial Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-ink text-paper flex flex-col justify-between p-6 sm:p-10"
          >
            <div className="flex items-center justify-between pb-6 border-b border-line-dark">
              <span className="text-sm font-semibold tracking-tight">{PERSONAL_INFO.name}</span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="p-2 border border-line-dark text-paper hover:bg-ink-soft transition-colors"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Mobile menu links" className="flex flex-col divide-y divide-line-dark my-auto">
              {[...NAV_LINKS, { label: 'Contact', href: '#contact' }].map((item, idx) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-5 flex items-baseline justify-between group"
                >
                  <span className="font-serif text-4xl sm:text-5xl text-paper group-hover:italic group-hover:text-cobalt-soft transition-all">
                    {item.label}
                  </span>
                  <span className="font-mono text-xs text-paper/45">0{idx + 1}</span>
                </a>
              ))}
            </nav>

            <div className="pt-6 border-t border-line-dark flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenCvModal();
                }}
                className="text-xs font-mono uppercase tracking-[0.14em] text-paper hover:text-cobalt-soft transition-colors"
              >
                Preview Resume (PDF) ↗
              </button>
              <div className="flex items-center gap-5 text-xs font-mono uppercase tracking-[0.12em] text-paper/65">
                <a href={PERSONAL_INFO.socials.github} target="_blank" rel="noopener noreferrer">
                  GitHub ↗
                </a>
                <a href={PERSONAL_INFO.socials.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
