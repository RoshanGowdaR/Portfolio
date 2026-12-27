'use client';

import React, { useState } from 'react';
import { ArrowUpRight, FileText } from 'lucide-react';
import { EXPERIENCES, CERTIFICATES, CertificateItem } from '@/data/portfolioData';
import CertificateViewerModal from '@/components/ui/CertificateViewerModal';
import { Reveal, ScrollHairline, ScrollTimelineRail } from '@/components/ui/MotionPrimitives';

export default function ExperienceSection() {
  const [viewerCert, setViewerCert] = useState<CertificateItem | null>(null);

  const openInternshipCert = () => {
    const match = CERTIFICATES.find((c) => c.id === 'crystallize-devops-internship');
    if (match) setViewerCert(match);
  };

  return (
    <section
      id="experience"
      className="relative bg-paper-warm text-ink py-24 sm:py-32 border-t border-line-light overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12">
          <div>
            <Reveal variant="left" distance={36} duration={0.75}>
              <p className="text-xs sm:text-[13px] font-mono uppercase tracking-[0.16em] text-cobalt font-medium mb-4">
                04 — Experience
              </p>
            </Reveal>
            <Reveal variant="mask" delay={0.1} duration={0.95} distance={42}>
              <h2 className="text-[clamp(2.25rem,4.6vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink">
                Work <span className="font-serif italic font-normal text-cobalt">history</span>
              </h2>
            </Reveal>
          </div>
          <Reveal variant="right" delay={0.18} distance={36} duration={0.85}>
            <p className="max-w-sm text-base leading-relaxed text-ink-muted">
              Verified internship experience sourced directly from resume and signed completion
              certificate.
            </p>
          </Reveal>
        </div>
        <ScrollHairline className="bg-line-light" />

        {/* Experience Ledger with scroll-driven vertical timeline rail */}
        <ScrollTimelineRail className="sm:pl-10 divide-y divide-line-light border-b border-line-light">
          {EXPERIENCES.map((exp) => (
            <article
              key={`${exp.company}-${exp.period}`}
              className="py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 relative"
            >
              {/* Timeline marker dot */}
              <span
                aria-hidden="true"
                className="hidden sm:block absolute -left-[45px] top-16 w-2.5 h-2.5 bg-cobalt"
              />

              {/* Date & Company Meta */}
              <Reveal
                variant="left"
                delay={0.08}
                distance={42}
                duration={0.88}
                className="lg:col-span-4 space-y-2"
              >
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-cobalt">
                  {exp.period}
                </p>
                <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
                  {exp.role}
                </h3>
                <p className="text-sm font-medium text-ink-muted">{exp.company}</p>
                <p className="text-xs font-mono text-ink-subtle">{exp.location}</p>

                {exp.certificateUrl && (
                  <div className="pt-4">
                    <button
                      type="button"
                      onClick={openInternshipCert}
                      className="inline-flex items-center gap-2 px-4 py-2 border border-line-light bg-paper text-xs font-mono uppercase tracking-[0.12em] text-ink hover:border-ink transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5 text-ink-muted" />
                      <span>View Certificate</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-ink-muted" />
                    </button>
                  </div>
                )}
              </Reveal>

              {/* Responsibilities */}
              <div className="lg:col-span-8 space-y-6">
                <Reveal variant="right" delay={0.14} distance={40} duration={0.85}>
                  <p className="text-base sm:text-lg leading-[1.65] text-ink">{exp.summary}</p>
                </Reveal>

                <ul className="divide-y divide-line-light border-y border-line-light">
                  {exp.responsibilities.map((item, idx) => (
                    <Reveal
                      key={idx}
                      as="li"
                      variant="up"
                      delay={0.12 + idx * 0.1}
                      distance={36}
                      duration={0.8}
                      className="py-4 flex items-baseline gap-4 text-[15px] sm:text-base leading-relaxed text-ink-muted"
                    >
                      <span className="font-mono text-xs text-cobalt font-medium shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </Reveal>
                  ))}
                </ul>

                <Reveal variant="up" delay={0.28} distance={28} duration={0.8}>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-ink-subtle mr-2">
                      Tools:
                    </span>
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono px-2.5 py-1 border border-line-light bg-paper text-ink-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </Reveal>
              </div>
            </article>
          ))}
        </ScrollTimelineRail>
      </div>

      <CertificateViewerModal certificate={viewerCert} onClose={() => setViewerCert(null)} />
    </section>
  );
}
