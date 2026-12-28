'use client';

import React from 'react';
import { ABOUT_NARRATIVE, PERSONAL_INFO } from '@/data/portfolioData';
import { Reveal, ScrollHairline } from '@/components/ui/MotionPrimitives';

export default function AboutSection() {
  const quickFacts = [
    { label: 'Location', value: PERSONAL_INFO.location },
    { label: 'University', value: PERSONAL_INFO.education.institution },
    { label: 'Degree', value: 'B.E. Computer Science & Engineering' },
    { label: 'Graduation', value: 'Expected 2027' },
    { label: 'CGPA', value: PERSONAL_INFO.education.cgpa },
    { label: 'Languages', value: PERSONAL_INFO.spokenLanguages.join(' · ') },
  ];

  const pillars = [
    {
      title: 'Backend First',
      copy: 'Clear schemas, predictable REST APIs, and access control before visual polish.',
    },
    {
      title: 'Pragmatic AI',
      copy: 'Applying RAG, embeddings, and speech interfaces where they solve real usability gaps.',
    },
    {
      title: 'Deployment Aware',
      copy: 'Thinking about containers, CI checks, and environment separation as part of building.',
    },
  ];

  return (
    <section
      id="about"
      className="relative bg-paper text-ink py-24 sm:py-32 border-t border-line-light overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Kicker & Editorial Heading */}
          <div className="lg:col-span-5">
            <Reveal variant="left" distance={36} duration={0.75}>
              <p className="text-xs sm:text-[13px] font-mono uppercase tracking-[0.16em] text-cobalt font-medium mb-5">
                03 — About
              </p>
            </Reveal>
            <Reveal variant="mask" delay={0.1} duration={0.95} distance={42}>
              <h2 className="text-[clamp(2.2rem,4.4vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-ink">
                {ABOUT_NARRATIVE.headlineLead}{' '}
                <span className="font-serif italic font-normal text-cobalt">
                  {ABOUT_NARRATIVE.headlineAccent}
                </span>{' '}
                {ABOUT_NARRATIVE.headlineTail}
              </h2>
            </Reveal>

            {/* Hairline Fact Ledger */}
            <div className="mt-10">
              <ScrollHairline className="bg-line-light" />
              <dl className="divide-y divide-line-light border-b border-line-light">
                {quickFacts.map((fact, idx) => (
                  <Reveal
                    key={fact.label}
                    variant="left"
                    delay={0.08 + idx * 0.08}
                    distance={36}
                    duration={0.8}
                  >
                    <div className="py-3.5 grid grid-cols-12 gap-3 items-baseline">
                      <dt className="col-span-4 text-xs font-mono uppercase tracking-[0.12em] text-ink-subtle">
                        {fact.label}
                      </dt>
                      <dd className="col-span-8 text-[15px] text-ink font-medium">{fact.value}</dd>
                    </div>
                  </Reveal>
                ))}
              </dl>
            </div>
          </div>

          {/* Right Column: Authentic Narrative */}
          <div className="lg:col-span-7 lg:pt-10 space-y-6 max-w-2xl lg:max-w-none">
            {ABOUT_NARRATIVE.paragraphs.map((para, i) => (
              <Reveal key={i} variant="up" delay={0.12 + i * 0.14} distance={42} duration={0.88}>
                <p
                  className={
                    i === 0
                      ? 'text-lg sm:text-[1.35rem] leading-[1.65] text-ink font-normal'
                      : 'text-base sm:text-[17px] leading-[1.78] text-ink-muted'
                  }
                >
                  {para}
                </p>
              </Reveal>
            ))}

            {/* Approach Strip */}
            <div className="pt-8 mt-8">
              <ScrollHairline className="bg-line-light mb-8" />
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {pillars.map((pillar, i) => (
                  <Reveal
                    key={pillar.title}
                    variant="up"
                    delay={0.1 + i * 0.12}
                    distance={44}
                    duration={0.85}
                  >
                    <div>
                      <p className="text-xs font-mono uppercase tracking-[0.14em] text-cobalt font-medium mb-2">
                        {pillar.title}
                      </p>
                      <p className="text-[15px] leading-relaxed text-ink-muted">{pillar.copy}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
