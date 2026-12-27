'use client';

import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Github, Trophy, BookOpen, Search, X } from 'lucide-react';
import {
  FEATURED_PROJECTS,
  ARCHIVE_PROJECTS,
  ProjectCaseStudy,
  ProjectCategory,
} from '@/data/portfolioData';
import ProjectVisualPlate from '@/components/ui/ProjectVisualPlate';
import CaseStudyModal from '@/components/ui/CaseStudyModal';
import {
  ParallaxDrift,
  Reveal,
  ScrollHairline,
} from '@/components/ui/MotionPrimitives';

const ARCHIVE_CATEGORIES: ('All' | ProjectCategory)[] = [
  'All',
  'AI / Generative AI',
  'C++ / Systems',
  'Full-Stack Development',
  'Backend Engineering',
  'Cloud & DevOps',
  'Academic & Experimental',
];

export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');
  const [includeFeaturedInArchive, setIncludeFeaturedInArchive] = useState(false);

  const archivePool = useMemo(
    () =>
      includeFeaturedInArchive
        ? [...FEATURED_PROJECTS, ...ARCHIVE_PROJECTS]
        : ARCHIVE_PROJECTS,
    [includeFeaturedInArchive]
  );

  const filteredArchive = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return archivePool.filter((project) => {
      const matchesCat = activeCategory === 'All' || project.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.subtitle.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.repoName.toLowerCase().includes(q) ||
        project.techStack.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [archivePool, activeCategory, searchQuery]);

  return (
    <section
      id="work"
      className="relative bg-ink text-chalk py-24 sm:py-32 overflow-x-clip"
    >
      {/* Subtle architectural guide lines on dark */}
      <div
        className="pointer-events-none absolute inset-0 editorial-grid-dark max-w-[1440px] mx-auto"
        aria-hidden="true"
      />

      <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 sm:pb-16">
          <div className="max-w-3xl">
            <Reveal variant="left" distance={36} duration={0.75}>
              <p className="text-xs sm:text-[13px] font-mono uppercase tracking-[0.16em] text-cobalt-soft font-medium mb-4">
                01 — Selected Engineering Works (19 Verified Repositories)
              </p>
            </Reveal>
            <Reveal variant="mask" delay={0.1} duration={0.95} distance={42}>
              <h2 className="text-[clamp(2.4rem,5vw,4.1rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-chalk">
                Case studies built with{' '}
                <span className="font-serif italic font-normal text-cobalt-soft">
                  real architecture
                </span>
                , not mockups.
              </h2>
            </Reveal>
          </div>

          <Reveal variant="up" delay={0.22} distance={36} duration={0.85}>
            <p className="max-w-md text-base sm:text-[17px] leading-[1.7] text-chalk-soft">
              Every project below was audited directly against its GitHub repository — documenting
              its real purpose, stack, verification status, and engineering trade-offs.
            </p>
          </Reveal>
        </div>
        <ScrollHairline className="bg-line-dark" />

        {/* A. Featured Editorial Case Studies (6 Substantial Systems) */}
        <div>
          {FEATURED_PROJECTS.map((project, idx) => {
            const visualFirst = idx % 2 === 1;
            const numeralDrift: [number, number] = idx % 2 === 0 ? [70, -70] : [58, -62];

            return (
              <article key={project.id} className="py-16 sm:py-24">
                {/* Spread Header Row */}
                <div className="flex flex-wrap items-baseline justify-between gap-5 mb-10 sm:mb-12">
                  <div className="flex items-baseline gap-4 sm:gap-7">
                    <ParallaxDrift offsetY={numeralDrift} offsetX={[idx % 2 === 0 ? -10 : 10, 0]}>
                      <span
                        className="font-mono text-5xl sm:text-7xl font-normal leading-none outline-numeral block"
                        aria-hidden="true"
                      >
                        {project.index}
                      </span>
                    </ParallaxDrift>
                    <div>
                      <Reveal variant="up" delay={0.04} distance={28} duration={0.75}>
                        <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-[13px] font-mono uppercase tracking-[0.12em] text-chalk-muted mb-2.5">
                          <span className="text-chalk-soft">{project.category}</span>
                          <span>/</span>
                          <span
                            className={
                              project.status === 'Ongoing' || project.status === 'Hackathon Winner'
                                ? 'text-cobalt-soft font-medium'
                                : 'text-chalk-soft'
                            }
                          >
                            {project.status}
                          </span>
                          <span>/</span>
                          <span>{project.year}</span>
                        </div>
                      </Reveal>
                      <Reveal variant="mask" delay={0.12} duration={0.9} distance={38}>
                        <h3 className="text-[clamp(1.9rem,3.4vw,2.75rem)] font-semibold tracking-[-0.025em] leading-[1.12] text-chalk">
                          {project.title}
                        </h3>
                      </Reveal>
                      <Reveal variant="up" delay={0.2} distance={24} duration={0.8}>
                        <p className="text-base sm:text-lg text-chalk-soft mt-2.5 max-w-3xl leading-relaxed">
                          {project.subtitle}
                        </p>
                      </Reveal>
                    </div>
                  </div>

                  {project.award && (
                    <Reveal variant="right" delay={0.22} distance={36} duration={0.8}>
                      <span className="inline-flex items-center gap-2 px-4 py-2 border border-line-dark bg-ink-soft text-xs sm:text-[13px] font-mono text-chalk">
                        <Trophy className="w-4 h-4 text-cobalt-soft shrink-0" />
                        <span>{project.award}</span>
                      </span>
                    </Reveal>
                  )}
                </div>

                {/* Alternating Spacious Case Study Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                  {/* Visual Architecture Schematic Plate */}
                  <div
                    className={`lg:col-span-6 ${visualFirst ? 'lg:order-1' : 'lg:order-2'}`}
                  >
                    <Reveal variant="plate" delay={0.08} duration={0.9} distance={48} replay>
                      <ParallaxDrift offsetY={[46, -40]} scaleRange={[0.95, 1.0, 0.98]}>
                        <ProjectVisualPlate project={project} />
                      </ParallaxDrift>
                    </Reveal>
                  </div>

                  {/* Readable Narrative Column */}
                  <div
                    className={`lg:col-span-6 space-y-7 ${
                      visualFirst ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    <Reveal
                      variant={visualFirst ? 'right' : 'left'}
                      delay={0.12}
                      distance={38}
                      duration={0.85}
                    >
                      <div>
                        <p className="text-xs font-mono uppercase tracking-[0.14em] text-cobalt-soft font-medium mb-2.5">
                          Overview
                        </p>
                        <p className="text-base sm:text-[18px] leading-[1.7] text-chalk">
                          {project.summary}
                        </p>
                      </div>
                    </Reveal>

                    <Reveal
                      variant={visualFirst ? 'right' : 'left'}
                      delay={0.2}
                      distance={34}
                      duration={0.85}
                    >
                      <div className="pt-6 border-t border-line-dark">
                        <p className="text-xs font-mono uppercase tracking-[0.14em] text-cobalt-soft font-medium mb-2.5">
                          Problem Solved
                        </p>
                        <p className="text-[15px] sm:text-base leading-[1.72] text-chalk-soft">
                          {project.problem}
                        </p>
                      </div>
                    </Reveal>

                    <div className="pt-6 border-t border-line-dark">
                      <Reveal variant="up" delay={0.24} distance={24} duration={0.75}>
                        <p className="text-xs font-mono uppercase tracking-[0.14em] text-cobalt-soft font-medium mb-3.5">
                          Technical Highlights
                        </p>
                      </Reveal>
                      <ul className="space-y-3 text-[15px] sm:text-base leading-[1.65] text-chalk-soft">
                        {project.features.slice(0, 4).map((feat, i) => (
                          <Reveal
                            key={i}
                            as="li"
                            variant="up"
                            delay={0.26 + i * 0.08}
                            distance={24}
                            duration={0.75}
                            className="flex items-baseline gap-3.5"
                          >
                            <span className="font-mono text-xs text-cobalt-soft font-medium shrink-0">
                              0{i + 1}
                            </span>
                            <span>{feat}</span>
                          </Reveal>
                        ))}
                      </ul>
                    </div>

                    <Reveal variant="up" delay={0.26} distance={28} duration={0.8}>
                      <div className="pt-6 border-t border-line-dark space-y-5">
                        <div className="flex flex-wrap gap-2">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="text-xs sm:text-[13px] font-mono px-3 py-1 border border-line-dark bg-ink-soft text-chalk-soft"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-3.5 pt-1">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex items-center gap-2 px-6 py-3 bg-chalk text-ink text-xs sm:text-[13px] font-mono uppercase tracking-[0.12em] font-medium hover:bg-cobalt-soft hover:text-ink transition-colors"
                          >
                            <BookOpen className="w-4 h-4" />
                            <span>Read Case Study</span>
                          </button>

                          {project.demo && (
                            <a
                              href={project.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-5 py-3 border border-line-dark text-chalk text-xs sm:text-[13px] font-mono uppercase tracking-[0.12em] hover:border-chalk transition-colors"
                            >
                              <span>Live Demo</span>
                              <ArrowUpRight className="w-4 h-4" />
                            </a>
                          )}

                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-3 text-xs sm:text-[13px] font-mono uppercase tracking-[0.12em] text-chalk-soft hover:text-chalk transition-colors link-underline"
                          >
                            <Github className="w-4 h-4" />
                            <span>Source Code</span>
                          </a>
                        </div>
                      </div>
                    </Reveal>
                  </div>
                </div>

                {idx < FEATURED_PROJECTS.length - 1 && (
                  <div className="mt-16 sm:mt-24">
                    <ScrollHairline className="bg-line-dark" />
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* B. Complete Searchable & Filterable Project Archive */}
        <div id="project-archive" className="pt-16 sm:pt-24">
          <ScrollHairline className="bg-line-dark" />

          <div className="pt-14 flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <Reveal variant="mask" duration={0.9} distance={38}>
              <div>
                <p className="text-xs sm:text-[13px] font-mono uppercase tracking-[0.16em] text-cobalt-soft font-medium mb-3">
                  Complete Repository Archive
                </p>
                <h3 className="text-[clamp(1.85rem,3.6vw,3rem)] font-semibold tracking-tight text-chalk">
                  All engineering{' '}
                  <span className="font-serif italic font-normal text-cobalt-soft">projects</span>
                </h3>
                <p className="text-base text-chalk-soft mt-2 max-w-2xl leading-relaxed">
                  Browse every additional completed, academic, team, and experimental repository
                  — search by name or stack, or filter by engineering discipline.
                </p>
              </div>
            </Reveal>

            <Reveal variant="right" delay={0.14} distance={28} duration={0.8}>
              <label className="inline-flex items-center gap-2.5 text-xs sm:text-[13px] font-mono text-chalk-soft cursor-pointer select-none border border-line-dark px-4 py-2.5 bg-ink-soft">
                <input
                  type="checkbox"
                  checked={includeFeaturedInArchive}
                  onChange={(e) => setIncludeFeaturedInArchive(e.target.checked)}
                  className="accent-cobalt-soft w-4 h-4"
                />
                <span>Include 6 featured ({ARCHIVE_PROJECTS.length + FEATURED_PROJECTS.length} total)</span>
              </label>
            </Reveal>
          </div>

          {/* Search + Category Filters */}
          <div className="space-y-5 mb-10">
            <div className="relative max-w-xl">
              <Search
                className="w-4 h-4 text-chalk-muted absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects by name, tech (e.g., FastAPI, C++, Supabase)..."
                aria-label="Search projects"
                className="w-full pl-11 pr-10 py-3.5 bg-ink-soft border border-line-dark text-sm sm:text-base text-chalk placeholder:text-chalk-muted focus:outline-none focus:border-cobalt-soft transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-chalk-muted hover:text-chalk"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {ARCHIVE_CATEGORIES.map((category) => {
                const count =
                  category === 'All'
                    ? archivePool.length
                    : archivePool.filter((p) => p.category === category).length;
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 py-2 text-xs font-mono uppercase tracking-[0.08em] border transition-colors ${
                      active
                        ? 'bg-chalk text-ink border-chalk font-medium'
                        : 'bg-ink-soft text-chalk-soft border-line-dark hover:border-chalk hover:text-chalk'
                    }`}
                  >
                    {category} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Archive Cards Grid (Spacious & Readable) */}
          {filteredArchive.length === 0 ? (
            <div className="py-16 text-center border border-line-dark bg-ink-soft">
              <p className="text-base text-chalk-soft">
                No projects match &ldquo;{searchQuery}&rdquo; in {activeCategory}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All');
                }}
                className="mt-4 px-5 py-2.5 border border-line-dark text-xs font-mono uppercase tracking-[0.12em] text-chalk hover:border-chalk transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredArchive.map((project, idx) => (
                <Reveal
                  key={project.id}
                  variant="up"
                  delay={Math.min(idx * 0.05, 0.3)}
                  distance={28}
                  duration={0.75}
                >
                  <article className="h-full border border-line-dark bg-ink-soft p-6 sm:p-8 flex flex-col justify-between hover:border-chalk/40 transition-colors group">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono uppercase tracking-[0.1em] text-chalk-muted mb-4">
                        <span>
                          {project.index} · {project.category}
                        </span>
                        <span
                          className={
                            project.status === 'Experimental'
                              ? 'text-chalk-muted'
                              : 'text-cobalt-soft font-medium'
                          }
                        >
                          {project.status} · {project.year}
                        </span>
                      </div>

                      <h4 className="text-xl sm:text-2xl font-semibold text-chalk tracking-tight group-hover:text-cobalt-soft transition-colors">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="text-left"
                        >
                          {project.title}
                        </button>
                      </h4>
                      <p className="text-sm font-mono text-chalk-muted mt-1.5">
                        {project.subtitle}
                      </p>

                      <p className="text-[15px] sm:text-base leading-[1.68] text-chalk-soft mt-4">
                        {project.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.techStack.slice(0, 6).map((tech) => (
                          <span
                            key={tech}
                            className="text-xs font-mono px-2.5 py-1 border border-line-dark bg-ink text-chalk-soft"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.techStack.length > 6 && (
                          <span className="text-xs font-mono px-2 py-1 text-chalk-muted">
                            +{project.techStack.length - 6}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-7 pt-5 border-t border-line-dark flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-xs sm:text-[13px] font-mono uppercase tracking-[0.12em] text-chalk hover:text-cobalt-soft transition-colors link-underline"
                      >
                        Architecture Details
                      </button>

                      <div className="flex items-center gap-4 text-xs sm:text-[13px] font-mono uppercase tracking-[0.1em]">
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-chalk hover:text-cobalt-soft transition-colors"
                          >
                            <span>Live</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-chalk-soft hover:text-chalk transition-colors"
                        >
                          <Github className="w-3.5 h-3.5" />
                          <span>Repo</span>
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}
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
