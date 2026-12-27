'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Github, Trophy, BookOpen } from 'lucide-react';
import {
  FEATURED_PROJECTS,
  ADDITIONAL_PROJECTS,
  ProjectCaseStudy,
} from '@/data/portfolioData';
import ProjectVisualPlate from '@/components/ui/ProjectVisualPlate';
import CaseStudyModal from '@/components/ui/CaseStudyModal';
import {
  ParallaxDrift,
  Reveal,
  ScrollHairline,
} from '@/components/ui/MotionPrimitives';

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  return (
    <section
      id="work"
      className="relative bg-ink text-paper py-24 sm:py-32 overflow-x-clip"
    >
      {/* Subtle architectural guide lines on dark */}
      <div
        className="pointer-events-none absolute inset-0 editorial-grid-dark max-w-[1360px] mx-auto"
        aria-hidden="true"
      />

      <div className="relative max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 sm:pb-16">
          <div className="max-w-3xl">
            <Reveal variant="left" distance={36} duration={0.75}>
              <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-paper/50 mb-4">
                01 — Selected Engineering Works
              </p>
            </Reveal>
            <Reveal variant="mask" delay={0.1} duration={0.95} distance={42}>
              <h2 className="text-[clamp(2.2rem,5vw,4.25rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-paper">
                Case studies built with{' '}
                <span className="font-serif italic font-normal text-cobalt-soft">
                  real architecture
                </span>
                , not mockups.
              </h2>
            </Reveal>
          </div>

          <Reveal variant="up" delay={0.22} distance={36} duration={0.85}>
            <p className="max-w-sm text-sm leading-relaxed text-paper/65">
              Every entry documents the actual problem, what has been implemented, key technical
              decisions, and current development status — without invented metrics.
            </p>
          </Reveal>
        </div>
        <ScrollHairline className="bg-line-dark" />

        {/* Featured Editorial Spreads (Distinct Compositions + Coordinated Scroll Motion) */}
        <div>
          {FEATURED_PROJECTS.map((project, idx) => {
            const isHeroSpread = idx < 2;
            const visualFirst = idx === 2;
            const numeralDrift: [number, number] = idx % 2 === 0 ? [72, -72] : [60, -64];

            return (
              <article key={project.id} className="py-16 sm:py-24">
                {/* Spread Header Row */}
                <div className="flex flex-wrap items-baseline justify-between gap-4 mb-10 sm:mb-12">
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <ParallaxDrift offsetY={numeralDrift} offsetX={[idx % 2 === 0 ? -12 : 12, 0]}>
                      <span
                        className="font-mono text-5xl sm:text-7xl font-normal leading-none outline-numeral block"
                        aria-hidden="true"
                      >
                        {project.index}
                      </span>
                    </ParallaxDrift>
                    <div>
                      <Reveal variant="up" delay={0.04} distance={28} duration={0.75}>
                        <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-mono uppercase tracking-[0.14em] text-paper/55 mb-2">
                          <span>{project.category}</span>
                          <span>/</span>
                          <span
                            className={
                              project.status === 'Ongoing'
                                ? 'text-cobalt-soft'
                                : project.status === 'Hackathon Winner'
                                ? 'text-paper'
                                : 'text-paper/75'
                            }
                          >
                            {project.status}
                          </span>
                        </div>
                      </Reveal>
                      <Reveal variant="mask" delay={0.12} duration={0.9} distance={38}>
                        <h3 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.025em] leading-[1.1] text-paper">
                          {project.title}
                        </h3>
                      </Reveal>
                      <Reveal variant="up" delay={0.2} distance={24} duration={0.8}>
                        <p className="text-sm sm:text-base text-paper/65 mt-2">{project.subtitle}</p>
                      </Reveal>
                    </div>
                  </div>

                  {project.award && (
                    <Reveal variant="right" delay={0.22} distance={36} duration={0.8}>
                      <span className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-line-dark text-xs font-mono text-paper">
                        <Trophy className="w-3.5 h-3.5 text-cobalt-soft" />
                        <span>{project.award}</span>
                      </span>
                    </Reveal>
                  )}
                </div>

                {/* Content Layout — intentionally varied by index */}
                {isHeroSpread ? (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    {/* Large Visual Plate with replayable scale+lift + continuous scroll parallax */}
                    <div className={idx === 1 ? 'lg:col-span-7' : 'lg:col-span-6'}>
                      <Reveal
                        variant="plate"
                        delay={0.08}
                        duration={0.9}
                        distance={48}
                        replay
                      >
                        <ParallaxDrift
                          offsetY={[52, -46]}
                          scaleRange={[0.94, 1.0, 0.97]}
                        >
                          <ProjectVisualPlate project={project} />
                        </ParallaxDrift>
                      </Reveal>
                    </div>

                    {/* Case Study Narrative */}
                    <div
                      className={`${
                        idx === 1 ? 'lg:col-span-5' : 'lg:col-span-6'
                      } flex flex-col justify-between h-full space-y-7`}
                    >
                      <div className="space-y-6">
                        <Reveal variant="right" delay={0.14} distance={40} duration={0.85}>
                          <div>
                            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-paper/45 mb-2">
                              Overview
                            </p>
                            <p className="text-[15px] leading-[1.7] text-paper/80">
                              {project.summary}
                            </p>
                          </div>
                        </Reveal>

                        <Reveal variant="right" delay={0.22} distance={36} duration={0.85}>
                          <div className="pt-5 border-t border-line-dark">
                            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-paper/45 mb-2">
                              Problem
                            </p>
                            <p className="text-sm leading-[1.68] text-paper/65">{project.problem}</p>
                          </div>
                        </Reveal>

                        <div className="pt-5 border-t border-line-dark">
                          <Reveal variant="up" delay={0.26} distance={24} duration={0.75}>
                            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-paper/45 mb-3">
                              Key Highlights
                            </p>
                          </Reveal>
                          <ul className="space-y-2.5 text-sm leading-relaxed text-paper/75">
                            {project.features.slice(0, idx === 1 ? 4 : 2).map((feat, i) => (
                              <Reveal
                                key={i}
                                as="li"
                                variant="up"
                                delay={0.3 + i * 0.08}
                                distance={28}
                                duration={0.75}
                                className="flex items-baseline gap-3"
                              >
                                <span className="font-mono text-[10px] text-cobalt-soft shrink-0">
                                  0{i + 1}
                                </span>
                                <span>{feat}</span>
                              </Reveal>
                            ))}
                          </ul>
                        </div>

                        {project.verificationNote && (
                          <Reveal variant="up" delay={0.34} distance={24} duration={0.8}>
                            <p className="text-xs font-mono text-paper/50 border-l-2 border-cobalt-soft pl-3.5 leading-relaxed">
                              {project.verificationNote}
                            </p>
                          </Reveal>
                        )}
                      </div>

                      {/* Stack + Actions */}
                      <Reveal variant="up" delay={0.24} distance={32} duration={0.85}>
                        <div className="pt-6 border-t border-line-dark space-y-5">
                          <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-[11px] font-mono text-paper/55">
                            {project.techStack.slice(0, 8).map((tech) => (
                              <span key={tech}>{tech}</span>
                            ))}
                            {project.techStack.length > 8 && (
                              <span className="text-paper/40">
                                +{project.techStack.length - 8} more
                              </span>
                            )}
                          </div>

                          <div className="flex flex-wrap items-center gap-3">
                            <button
                              type="button"
                              onClick={() => setSelectedProject(project)}
                              className="inline-flex items-center gap-2 px-5 py-2.5 bg-paper text-ink text-xs font-mono uppercase tracking-[0.12em] hover:bg-cobalt-soft hover:text-ink transition-colors"
                            >
                              <BookOpen className="w-3.5 h-3.5" />
                              <span>Read Case Study</span>
                            </button>

                            {project.demo && (
                              <a
                                href={project.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-line-dark text-paper text-xs font-mono uppercase tracking-[0.12em] hover:border-paper transition-colors"
                              >
                                <span>Live Demo</span>
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </a>
                            )}

                            {project.github && (
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 px-3 py-2.5 text-xs font-mono uppercase tracking-[0.12em] text-paper/75 hover:text-paper transition-colors link-underline"
                              >
                                <Github className="w-3.5 h-3.5" />
                                <span>Source</span>
                              </a>
                            )}
                          </div>
                        </div>
                      </Reveal>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    <div
                      className={`lg:col-span-6 space-y-6 ${
                        visualFirst ? 'lg:order-2' : 'lg:order-1'
                      }`}
                    >
                      <Reveal
                        variant={visualFirst ? 'right' : 'left'}
                        delay={0.12}
                        distance={40}
                        duration={0.85}
                      >
                        <p className="text-[15px] sm:text-base leading-[1.7] text-paper/80">
                          {project.summary}
                        </p>
                      </Reveal>

                      <Reveal
                        variant={visualFirst ? 'right' : 'left'}
                        delay={0.2}
                        distance={36}
                        duration={0.85}
                      >
                        <div className="pt-5 border-t border-line-dark">
                          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-paper/45 mb-2">
                            What Was Built
                          </p>
                          <p className="text-sm leading-[1.68] text-paper/65">
                            {project.whatWasBuilt}
                          </p>
                        </div>
                      </Reveal>

                      <Reveal variant="up" delay={0.26} distance={32} duration={0.8}>
                        <div className="pt-5 border-t border-line-dark">
                          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-paper/45 mb-3">
                            Stack
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {project.techStack.map((tech) => (
                              <span
                                key={tech}
                                className="text-[11px] font-mono px-2.5 py-1 border border-line-dark text-paper/75"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </Reveal>

                      <Reveal variant="up" delay={0.32} distance={28} duration={0.8}>
                        <div className="pt-4 flex flex-wrap items-center gap-4">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center gap-2 px-5 py-2.5 bg-paper text-ink text-xs font-mono uppercase tracking-[0.12em] hover:bg-cobalt-soft hover:text-ink transition-colors"
                          >
                            <span>Case Study</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.12em] text-paper/75 hover:text-paper transition-colors link-underline"
                            >
                              <Github className="w-3.5 h-3.5" />
                              <span>GitHub Repository</span>
                            </a>
                          )}
                        </div>
                      </Reveal>
                    </div>

                    <div
                      className={`lg:col-span-6 ${visualFirst ? 'lg:order-1' : 'lg:order-2'}`}
                    >
                      <Reveal
                        variant="plate"
                        delay={0.1}
                        duration={0.9}
                        distance={48}
                        replay
                      >
                        <ParallaxDrift
                          offsetY={[52, -46]}
                          scaleRange={[0.94, 1.0, 0.97]}
                        >
                          <ProjectVisualPlate project={project} />
                        </ParallaxDrift>
                      </Reveal>
                    </div>
                  </div>
                )}

                {idx < FEATURED_PROJECTS.length - 1 && (
                  <div className="mt-16 sm:mt-24">
                    <ScrollHairline className="bg-line-dark" />
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* Additional Verified Projects — Editorial Index Table */}
        <div className="pt-16 sm:pt-20">
          <ScrollHairline className="bg-line-dark" />
          <div className="pt-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <Reveal variant="mask" duration={0.9} distance={38}>
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-paper/50 mb-2">
                  Archive & Supporting Systems
                </p>
                <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-paper">
                  More engineering{' '}
                  <span className="font-serif italic font-normal text-cobalt-soft">projects</span>
                </h3>
              </div>
            </Reveal>
            <Reveal variant="right" delay={0.16} distance={32} duration={0.8}>
              <p className="text-xs font-mono text-paper/50">
                Select any row to read architecture & decisions
              </p>
            </Reveal>
          </div>

          <div className="divide-y divide-line-dark border-y border-line-dark">
            {ADDITIONAL_PROJECTS.map((project, idx) => (
              <Reveal
                key={project.id}
                variant="up"
                delay={idx * 0.09}
                distance={36}
                duration={0.8}
              >
                <div className="group py-6 sm:py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start lg:items-center hover:bg-ink-soft/60 transition-colors -mx-3 px-3 sm:-mx-4 sm:px-4">
                  <div className="lg:col-span-4 flex items-baseline gap-4">
                    <span className="font-mono text-xs text-paper/40">{project.index}</span>
                    <div>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-left text-lg font-medium text-paper group-hover:text-cobalt-soft transition-colors"
                      >
                        {project.title}
                      </button>
                      <p className="text-xs font-mono text-paper/50 mt-0.5">{project.category}</p>
                    </div>
                  </div>

                  <p className="lg:col-span-5 text-sm leading-relaxed text-paper/65">
                    {project.summary}
                  </p>

                  <div className="lg:col-span-3 flex flex-wrap lg:justify-end items-center gap-4 text-[11px] font-mono uppercase tracking-[0.12em]">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-paper hover:text-cobalt-soft transition-colors link-underline"
                    >
                      Details
                    </button>
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-paper/80 hover:text-paper transition-colors"
                      >
                        <span>Live</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-paper/65 hover:text-paper transition-colors"
                      >
                        <span>Repo</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Case Study Detail Modal */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
