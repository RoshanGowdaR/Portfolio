'use client';

import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import {
  PERSONAL_INFO,
  HONORS,
  CERTIFICATES,
  CertificateItem,
} from '@/data/portfolioData';
import CertificateViewerModal from '@/components/ui/CertificateViewerModal';
import { Reveal, ScrollHairline } from '@/components/ui/MotionPrimitives';

type CertFilter = 'All' | 'AWS' | 'Hackathons' | 'Internship & Workshops';

export default function CredentialsSection() {
  const [filter, setFilter] = useState<CertFilter>('All');
  const [showAllCerts, setShowAllCerts] = useState(true);
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);

  const filters: CertFilter[] = ['All', 'AWS', 'Hackathons', 'Internship & Workshops'];

  const filteredCerts =
    filter === 'All' ? CERTIFICATES : CERTIFICATES.filter((c) => c.category === filter);

  const displayedCerts = showAllCerts ? filteredCerts : filteredCerts.slice(0, 4);

  return (
    <section
      id="credentials"
      className="relative bg-paper-warm text-ink py-24 sm:py-32 border-t border-line-light overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 space-y-20">
        {/* Header */}
        <div>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12">
            <div>
              <Reveal variant="left" distance={36} duration={0.75}>
                <p className="text-xs sm:text-[13px] font-mono uppercase tracking-[0.16em] text-cobalt font-medium mb-4">
                  06 — Education & Recognition
                </p>
              </Reveal>
              <Reveal variant="mask" delay={0.1} duration={0.95} distance={42}>
                <h2 className="text-[clamp(2.25rem,4.6vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink">
                  Academic foundation &{' '}
                  <span className="font-serif italic font-normal text-cobalt">verified</span> records
                </h2>
              </Reveal>
            </div>
            <Reveal variant="right" delay={0.18} distance={36} duration={0.85}>
              <p className="max-w-sm text-base leading-relaxed text-ink-muted">
                Every certificate title, date, and issuer below matches the actual document stored in
                this repository.
              </p>
            </Reveal>
          </div>
          <ScrollHairline className="bg-line-light" />
        </div>

        {/* Education Band */}
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16">
            <Reveal variant="left" distance={40} duration={0.85} className="lg:col-span-4">
              <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-cobalt">
                Education
              </p>
              <p className="font-mono text-xs text-ink-subtle mt-2">
                {PERSONAL_INFO.education.period}
              </p>
              <p className="font-mono text-2xl text-ink font-medium mt-4">
                CGPA {PERSONAL_INFO.education.cgpa}
              </p>
            </Reveal>

            <div className="lg:col-span-8 space-y-5">
              <Reveal variant="right" delay={0.1} distance={38} duration={0.85}>
                <div>
                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
                    {PERSONAL_INFO.education.institution}
                  </h3>
                  <p className="text-base text-ink-muted mt-1">{PERSONAL_INFO.education.degree}</p>
                </div>
              </Reveal>

              <div className="pt-4 border-t border-line-light">
                <Reveal variant="up" delay={0.18} distance={24} duration={0.75}>
                  <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-ink-subtle mb-3">
                    Relevant Coursework
                  </p>
                </Reveal>
                <div className="flex flex-wrap gap-2">
                  {PERSONAL_INFO.education.coursework.map((course, idx) => (
                    <Reveal
                      key={course}
                      variant="up"
                      delay={0.22 + idx * 0.06}
                      distance={22}
                      duration={0.7}
                    >
                      <span className="inline-block text-xs font-mono px-2.5 py-1 border border-line-light bg-paper text-ink-muted">
                        {course}
                      </span>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <ScrollHairline className="bg-line-light" />
        </div>

        {/* Honors & Research */}
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-16">
            <Reveal variant="left" distance={40} duration={0.85} className="lg:col-span-4">
              <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-cobalt">
                Achievements & Research
              </p>
              <p className="text-sm text-ink-muted mt-2 max-w-xs leading-relaxed">
                Verified hackathon recognition and peer-reviewed academic publication.
              </p>
            </Reveal>

            <div className="lg:col-span-8 divide-y divide-line-light border-y border-line-light">
              {HONORS.map((honor, idx) => (
                <Reveal
                  key={honor.id}
                  variant="up"
                  delay={0.08 + idx * 0.14}
                  distance={40}
                  duration={0.85}
                >
                  <div className="py-6 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.12em] text-ink-subtle">
                      <span className="text-cobalt">{honor.label}</span>
                      <span>{honor.date}</span>
                    </div>
                    <h4 className="text-lg sm:text-xl font-semibold text-ink tracking-tight">
                      {honor.title}
                    </h4>
                    <p className="text-xs font-mono text-ink-muted">{honor.organization}</p>
                    <p className="text-sm leading-relaxed text-ink-muted pt-1">
                      {honor.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <ScrollHairline className="bg-line-light" />
        </div>

        {/* Verified Certificates Archive */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
            <Reveal variant="mask" duration={0.9} distance={38}>
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-cobalt mb-2">
                  Certificate Archive ({CERTIFICATES.length})
                </p>
                <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
                  Inspected & linked documents
                </h3>
              </div>
            </Reveal>

            {/* Filter tabs */}
            <Reveal variant="right" delay={0.14} distance={32} duration={0.8}>
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="tablist"
                aria-label="Filter certificates by category"
              >
                {filters.map((cat) => {
                  const count =
                    cat === 'All'
                      ? CERTIFICATES.length
                      : CERTIFICATES.filter((c) => c.category === cat).length;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={filter === cat}
                      onClick={() => setFilter(cat)}
                      className={`px-3 py-1.5 text-[11px] font-mono uppercase tracking-[0.1em] border transition-colors ${
                        filter === cat
                          ? 'bg-ink text-paper border-ink'
                          : 'bg-paper text-ink-muted border-line-light hover:border-ink hover:text-ink'
                      }`}
                    >
                      {cat} ({count})
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>

          <div className="divide-y divide-line-light border-y border-line-light">
            {displayedCerts.map((cert, idx) => (
              <Reveal
                key={cert.id}
                variant="up"
                delay={Math.min(idx * 0.06, 0.36)}
                distance={32}
                duration={0.78}
              >
                <div className="py-5 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-baseline group">
                  <div className="md:col-span-2 text-xs font-mono text-ink-subtle">
                    {cert.date}
                  </div>
                  <div className="md:col-span-5">
                    <button
                      type="button"
                      onClick={() => setActiveCert(cert)}
                      className="text-left text-base font-medium text-ink group-hover:text-cobalt transition-colors"
                    >
                      {cert.title}
                    </button>
                    <p className="text-xs sm:text-[13px] font-mono text-ink-subtle mt-1">{cert.issuer}</p>
                  </div>
                  <div className="md:col-span-3 text-xs sm:text-[13px] font-mono text-ink-muted">
                    {cert.category}
                    {cert.badge ? ` · ${cert.badge}` : ''}
                  </div>
                  <div className="md:col-span-2 md:text-right">
                    <button
                      type="button"
                      onClick={() => setActiveCert(cert)}
                      className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-[0.12em] text-ink hover:text-cobalt transition-colors link-underline"
                    >
                      <span>Preview</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {filteredCerts.length > 4 && (
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllCerts((v) => !v)}
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-line-light bg-paper text-xs font-mono uppercase tracking-[0.12em] text-ink hover:border-ink transition-colors"
              >
                {showAllCerts ? (
                  <>
                    <span>Collapse List</span>
                    <ChevronUp className="w-3.5 h-3.5" />
                  </>
                ) : (
                  <>
                    <span>Show All {filteredCerts.length} Certificates</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      <CertificateViewerModal certificate={activeCert} onClose={() => setActiveCert(null)} />
    </section>
  );
}
