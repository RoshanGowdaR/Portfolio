'use client';

import React from 'react';
import { SKILL_GROUPS } from '@/data/portfolioData';
import { HairlineRule, Reveal } from '@/components/ui/MotionPrimitives';

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative bg-paper text-ink py-24 sm:py-32 border-t border-line-light overflow-x-clip"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12">
          <div>
            <Reveal variant="up" distance={16}>
              <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-ink-subtle mb-4">
                04 — Technical Stack
              </p>
            </Reveal>
            <Reveal variant="up" delay={0.08} distance={26}>
              <h2 className="text-[clamp(2rem,4.4vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink">
                Tools &{' '}
                <span className="font-serif italic font-normal text-cobalt">disciplines</span>
              </h2>
            </Reveal>
          </div>
          <Reveal variant="up" delay={0.14} distance={18}>
            <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
              Grouped strictly from technologies verified across my resumes, internship, and
              documented project implementations.
            </p>
          </Reveal>
        </div>
        <HairlineRule className="bg-line-light" />

        {/* Editorial Index Rows */}
        <div>
          {SKILL_GROUPS.map((group) => (
            <div key={group.category}>
              <Reveal variant="up" distance={22}>
                <div className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-10 items-start">
                  <div className="lg:col-span-4 flex items-baseline gap-4">
                    <span className="font-mono text-xs text-ink-subtle shrink-0">
                      {group.index}
                    </span>
                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-ink">
                        {group.category}
                      </h3>
                      <p className="text-xs leading-relaxed text-ink-subtle mt-1.5 max-w-xs">
                        {group.summary}
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-4">
                    {group.items.map((skill, sIdx) => (
                      <Reveal
                        key={skill.name}
                        variant="up"
                        delay={sIdx * 0.035}
                        distance={14}
                      >
                        <div className="pb-3 border-b border-line-light/70">
                          <p className="text-sm font-medium text-ink">{skill.name}</p>
                          {skill.context && (
                            <p className="text-[11px] font-mono text-ink-subtle mt-0.5">
                              {skill.context}
                            </p>
                          )}
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </Reveal>
              <HairlineRule className="bg-line-light" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
