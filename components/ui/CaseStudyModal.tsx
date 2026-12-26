'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Github, ArrowRight, Info } from 'lucide-react';
import { ProjectCaseStudy } from '@/data/portfolioData';

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export default function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-ink/85 backdrop-blur-sm p-0 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[92vh] sm:max-h-[88vh] flex flex-col bg-paper text-ink border border-line-light shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 px-6 sm:px-8 py-5 border-b border-line-light bg-paper-soft shrink-0">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono uppercase tracking-[0.14em] text-ink-subtle mb-2">
                  <span>Case Study {project.index}</span>
                  <span>/</span>
                  <span>{project.category}</span>
                  <span>/</span>
                  <span className={project.status === 'Ongoing' ? 'text-cobalt font-medium' : ''}>
                    {project.status}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
                  {project.title}
                </h2>
                <p className="text-sm text-ink-muted mt-1">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-2 border border-line-light text-ink-muted hover:text-ink hover:bg-paper-warm transition-colors shrink-0"
                aria-label="Close case study"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-8 space-y-8">
              {project.verificationNote && (
                <div className="flex items-start gap-3 p-4 border border-line-light bg-paper-warm text-xs leading-relaxed text-ink-muted">
                  <Info className="w-4 h-4 text-cobalt shrink-0 mt-0.5" />
                  <p>{project.verificationNote}</p>
                </div>
              )}

              {/* Problem & What Was Built */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-8 border-b border-line-light">
                <div>
                  <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-ink-subtle mb-2.5">
                    01 — The Problem
                  </h3>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-ink-muted">
                    {project.problem}
                  </p>
                </div>
                <div>
                  <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-ink-subtle mb-2.5">
                    02 — What Was Built
                  </h3>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-ink-muted">
                    {project.whatWasBuilt}
                  </p>
                </div>
              </div>

              {/* Architecture Flow */}
              <div>
                <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-ink-subtle mb-4">
                  03 — System Flow
                </h3>
                <div className="flex flex-wrap items-center gap-2 p-5 border border-line-light bg-paper-soft">
                  {project.architectureFlow.map((step, i) => (
                    <React.Fragment key={step}>
                      <span className="text-xs font-mono px-3 py-1.5 bg-paper border border-line-light text-ink">
                        {step}
                      </span>
                      {i < project.architectureFlow.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-ink-subtle shrink-0" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Implemented Functionality */}
              <div>
                <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-ink-subtle mb-4">
                  04 — Implemented Capabilities
                </h3>
                <ul className="divide-y divide-line-light border-y border-line-light">
                  {project.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="py-3.5 flex items-baseline gap-4 text-sm leading-relaxed text-ink-muted"
                    >
                      <span className="font-mono text-[11px] text-ink-subtle shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Engineering Decisions */}
              <div>
                <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-ink-subtle mb-4">
                  05 — Engineering Decisions
                </h3>
                <div className="space-y-3">
                  {project.engineeringDecisions.map((decision, idx) => (
                    <p
                      key={idx}
                      className="pl-4 border-l-2 border-cobalt text-sm leading-relaxed text-ink-muted"
                    >
                      {decision}
                    </p>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div>
                <h3 className="text-[11px] font-mono uppercase tracking-[0.14em] text-ink-subtle mb-3">
                  06 — Technologies Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-2.5 py-1 border border-line-light text-ink-muted bg-paper-soft"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 sm:px-8 py-4 border-t border-line-light bg-paper-soft shrink-0">
              <div className="flex flex-wrap items-center gap-3">
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-ink text-paper text-xs font-medium uppercase tracking-[0.12em] hover:bg-cobalt transition-colors"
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
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-line-light text-ink text-xs font-medium uppercase tracking-[0.12em] hover:border-ink transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Source Code</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="text-xs font-mono uppercase tracking-[0.12em] text-ink-subtle hover:text-ink transition-colors"
              >
                Close [Esc]
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
