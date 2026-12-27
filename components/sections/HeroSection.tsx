'use client';

import React, { useRef } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, FileText } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';

interface HeroSectionProps {
  onOpenCvModal: () => void;
}

const EASE = [0.16, 1, 0.36, 1] as const;

export default function HeroSection({ onOpenCvModal }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  // Noticeable continuous scroll-linked motion exiting the hero
  const headlineY = useTransform(smooth, [0, 1], [0, -56]);
  const portraitY = useTransform(smooth, [0, 1], [0, 108]);
  const portraitScale = useTransform(smooth, [0, 1], [1, 0.92]);
  const focusStripY = useTransform(smooth, [0, 1], [0, 28]);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative bg-paper text-ink pt-24 sm:pt-28 lg:pt-32 pb-14 sm:pb-20 overflow-x-clip"
    >
      {/* Subtle architectural vertical guide lines */}
      <div
        className="pointer-events-none absolute inset-0 editorial-grid-light max-w-[1440px] mx-auto"
        aria-hidden="true"
      />

      <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Top Metadata Ledger */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-line-light text-xs sm:text-[13px] font-mono uppercase tracking-[0.13em] text-ink-subtle"
        >
          <span>{PERSONAL_INFO.roleLine}</span>
          <span>Malnad College of Engineering · Class of 2027 · CGPA 8.37/10</span>
        </motion.div>

        {/* Main Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-10 sm:pt-14 pb-12 sm:pb-16 items-end">
          {/* Left Column: Headline + Narrative + CTAs */}
          <motion.div
            style={{ y: prefersReduced ? 0 : headlineY }}
            className="lg:col-span-8 flex flex-col"
          >
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: EASE }}
              className="text-[clamp(2.65rem,5.4vw,4.75rem)] font-semibold leading-[1.04] tracking-[-0.035em] text-ink"
            >
              {PERSONAL_INFO.headlineLead}{' '}
              <span className="font-serif italic font-normal text-cobalt tracking-[-0.015em]">
                {PERSONAL_INFO.headlineAccent}
              </span>{' '}
              {PERSONAL_INFO.headlineTail}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
              className="mt-7 sm:mt-9 max-w-2xl text-base sm:text-[18px] leading-[1.7] text-ink-muted"
            >
              {PERSONAL_INFO.heroIntro}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: EASE }}
              className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <a
                href="#work"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-ink text-paper text-xs sm:text-[13px] font-mono uppercase tracking-[0.12em] hover:bg-cobalt transition-colors"
              >
                <span>Explore Projects</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={onOpenCvModal}
                className="inline-flex items-center gap-2 px-5 py-3.5 border border-line-light bg-paper-soft text-ink text-xs sm:text-[13px] font-mono uppercase tracking-[0.12em] hover:border-ink transition-colors"
              >
                <FileText className="w-4 h-4 text-ink-muted" />
                <span>View Resume</span>
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-3 py-3 text-xs sm:text-[13px] font-mono uppercase tracking-[0.12em] text-ink hover:text-cobalt transition-colors link-underline"
              >
                <span>Get in Touch</span>
              </a>
            </motion.div>

            {/* External Profile Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.24, ease: EASE }}
              className="mt-8 pt-6 border-t border-line-light flex flex-wrap items-center gap-6 text-xs sm:text-[13px] font-mono uppercase tracking-[0.12em] text-ink-subtle"
            >
              <a
                href={PERSONAL_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink-muted hover:text-ink transition-colors link-underline"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <a
                href={PERSONAL_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-ink-muted hover:text-ink transition-colors link-underline"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3 h-3" />
              </a>
              <a
                href={PERSONAL_INFO.socials.email}
                className="inline-flex items-center gap-1 text-ink-muted hover:text-ink transition-colors link-underline"
              >
                <span>{PERSONAL_INFO.email}</span>
              </a>
            </motion.div>
          </motion.div>

          {/* Right Column: Archival Portrait Frame with noticeable scroll-linked parallax + scale */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.14, ease: EASE }}
            style={{
              y: prefersReduced ? 0 : portraitY,
              scale: prefersReduced ? 1 : portraitScale,
              willChange: prefersReduced ? 'auto' : 'transform',
            }}
            className="lg:col-span-4 flex lg:justify-end"
          >
            <figure className="w-full max-w-[300px] sm:max-w-[340px] border border-line-light bg-white p-3">
              <div className="relative aspect-[4/4.3] w-full bg-white overflow-hidden">
                <Image
                  src={PERSONAL_INFO.avatarUrl}
                  alt="Portrait of Roshan Gowda RM"
                  fill
                  priority
                  sizes="(max-width: 1024px) 340px, 320px"
                  className="object-cover object-top"
                />
              </div>
              <figcaption className="mt-3 pt-3 border-t border-line-light flex items-center justify-between gap-2 text-[11px] font-mono text-ink-subtle">
                <span className="text-ink font-medium">{PERSONAL_INFO.shortName}</span>
                <span>Hassan, IN</span>
              </figcaption>
            </figure>
          </motion.div>
        </div>

        {/* Bottom 4-Column Engineering Focus Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.26, ease: EASE }}
          style={{ y: prefersReduced ? 0 : focusStripY }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-line-light divide-y sm:divide-y-0 sm:gap-y-6 lg:gap-y-0 sm:grid-rows-2 lg:grid-rows-1 pt-6 sm:pt-8"
        >
          {PERSONAL_INFO.focusAreas.map((area, idx) => (
            <div
              key={area.index}
              className={`py-4 sm:py-0 sm:pr-6 ${
                idx > 0 ? 'lg:border-l lg:border-line-light lg:pl-6' : ''
              } ${idx === 1 || idx === 3 ? 'sm:border-l sm:border-line-light sm:pl-6' : ''}`}
            >
              <span className="text-xs font-mono text-ink-subtle">{area.index}</span>
              <h2 className="text-[15px] font-semibold text-ink mt-1.5">{area.label}</h2>
              <p className="text-[13px] font-mono text-ink-muted mt-1">{area.detail}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
