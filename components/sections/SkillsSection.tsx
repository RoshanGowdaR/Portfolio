'use client';

import React from 'react';
import { SKILL_GROUPS } from '@/data/portfolioData';
import { Reveal, ScrollHairline } from '@/components/ui/MotionPrimitives';

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative bg-paper text-ink py-24 sm:py-32 border-t border-line-light overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12">
          <div>
            <Reveal variant="left" distance={36} duration={0.75}>
              <p className="text-xs sm:text-[13px] font-mono uppercase tracking-[0.16em] text-cobalt font-medium mb-4">
                05 — Technical Stack
              </p>
            </Reveal>
            <Reveal variant="mask" delay={0.1} duration={0.95} distance={42}>
              <h2 className="text-[clamp(2.25rem,4.6vw,3.9rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink">
                Tools &{' '}
                <span className="font-serif italic font-normal text-cobalt">disciplines</span>
              </h2>
            </Reveal>
          </div>
          <Reveal variant="right" delay={0.18} distance={36} duration={0.85}>
            <p className="max-w-sm text-base leading-relaxed text-ink-muted">
              Grouped strictly from technologies verified across my resumes, internship, and
              documented project implementations.
            </p>
          </Reveal>
        </div>
        <ScrollHairline className="bg-line-light" />

        {/* Editorial Index Rows */}
        <div>
          {SKILL_GROUPS.map((group) => (
            <div key={group.category}>
              <div className="py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                <Reveal
                  variant="left"
                  distance={38}
                  duration={0.85}
                  className="lg:col-span-4 flex items-baseline gap-4"
                >
                  <span className="font-mono text-xs text-cobalt font-medium shrink-0">{group.index}</span>
                  <div>
                    <h3 className="text-xl sm:text-[1.4rem] font-semibold tracking-tight text-ink">
                      {group.category}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-muted mt-1.5 max-w-xs">
                      {group.summary}
                    </p>
                  </div>
                </Reveal>

                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-5">
                  {group.items.map((skill, sIdx) => (
                    <Reveal
                      key={skill.name}
                      variant="up"
                      delay={0.06 + sIdx * 0.065}
                      distance={34}
                      duration={0.78}
                    >
                      <div className="pb-3 border-b border-line-light/70">
                        <p className="text-[15px] font-medium text-ink">{skill.name}</p>
                        {skill.context && (
                          <p className="text-xs font-mono text-ink-subtle mt-1">
                            {skill.context}
                          </p>
                        )}
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
              <ScrollHairline className="bg-line-light" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
