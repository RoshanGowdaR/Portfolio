'use client';

import React, { useState } from 'react';
import { 
  ArrowUpRight, 
  Github, 
  CheckCircle2, 
  Workflow, 
  Radio, 
  Trophy,
  Layers,
  ArrowRight
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import ProjectDetailModal from '@/components/ui/ProjectDetailModal';
import { PROJECTS, Project } from '@/data/portfolioData';

const SYSTEM_CODES: Record<string, { code: string }> = {
  'intelligent-placement': { code: 'SYS // SECURE-AI' },
  'ophelia-ai': { code: 'SYS // ARTISAN-AI' },
  'buildflow-erp': { code: 'SYS // ERP-3D' },
  studybuddy: { code: 'SYS // RAG-01' },
  redrob: { code: 'SYS // ML-02' },
  krishimitra: { code: 'SYS // VOICE-03' },
  'notification-prioritizer': { code: 'SYS // DEVOPS-04' },
};

export default function ProjectsSection() {
  const [activeDetailProject, setActiveDetailProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Featured Engineering Case Studies"
          title="Production"
          highlightText="Architectures"
          subtitle="Real-world full-stack systems, vector retrieval pipelines, and DevOps automation engineered to perform under strict deadlines."
        />

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-12">
          {PROJECTS.map((project) => {
            const sys = SYSTEM_CODES[project.id] || { code: 'SYS // PROD' };

            return (
              <div
                key={project.id}
                className="hud-panel p-6 sm:p-8 rounded-2xl flex flex-col justify-between transition-all duration-300 relative group"
              >
                <div>
                  {/* Top Bar: System Code + Category + Award */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded text-[11px] font-mono font-medium border border-white/10 text-slate-300 bg-white/[0.04]">
                        {sys.code}
                      </span>
                      <span className="px-2.5 py-0.5 rounded text-[11px] font-mono text-slate-400 bg-white/[0.02] border border-white/[0.06]">
                        {project.category}
                      </span>
                    </div>

                    {project.award && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-mono font-medium bg-amber-500/10 text-amber-300 border border-amber-500/20">
                        <Trophy className="w-3.5 h-3.5 text-amber-400" />
                        <span>1st Place Champion</span>
                      </span>
                    )}
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="text-2xl font-bold text-white group-hover:text-emerald-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-mono text-slate-400 mt-1 mb-4">
                    {project.subtitle}
                  </p>

                  {/* Visual Architecture Flow Bar */}
                  {project.architectureFlow && (
                    <div className="mb-5 p-3 rounded-xl bg-white/[0.02] border border-white/[0.06]">
                      <div className="text-[10px] font-mono uppercase text-slate-500 mb-1.5 flex items-center gap-1.5">
                        <Layers className="w-3 h-3 text-slate-400" />
                        <span>Data Flow:</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {project.architectureFlow.map((step, sIdx) => (
                          <React.Fragment key={step}>
                            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.06] text-slate-300">
                              {step}
                            </span>
                            {sIdx < project.architectureFlow.length - 1 && (
                              <ArrowRight className="w-3 h-3 text-slate-600 shrink-0" />
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Description */}
                  <p className="text-slate-300 text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Key Technical Execution Points */}
                  <div className="space-y-2.5 mb-6">
                    {project.points.map((point, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-400 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>

                  {/* Stats Metrics Ribbon */}
                  {project.stats && (
                    <div className="grid grid-cols-3 gap-2 mb-6 p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] font-mono text-center">
                      {project.stats.map((s, idx) => (
                        <div key={idx}>
                          <div className="text-[10px] text-slate-500 uppercase">{s.label}</div>
                          <div className="text-xs sm:text-sm font-bold text-white mt-0.5">{s.value}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/[0.03] text-slate-300 border border-white/[0.06] hover:border-white/20 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Actions */}
                <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-3 mt-auto">
                  <div className="flex items-center gap-2">
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 shadow-sm transition-all transform hover:-translate-y-0.5"
                      >
                        <Radio className="w-3.5 h-3.5 text-slate-950 animate-pulse" />
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3 h-3 stroke-[2.5]" />
                      </a>
                    )}

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] hover:border-white/20 hover:text-white transition-all"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Source</span>
                      </a>
                    )}
                  </div>

                  <button
                    onClick={() => setActiveDetailProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300 hover:text-emerald-400 transition-colors py-1"
                  >
                    <Workflow className="w-3.5 h-3.5" />
                    <span>Architecture Deep-Dive</span>
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      </div>

      {/* Architecture Detail Modal */}
      <ProjectDetailModal
        project={activeDetailProject}
        isOpen={Boolean(activeDetailProject)}
        onClose={() => setActiveDetailProject(null)}
      />
    </section>
  );
}
