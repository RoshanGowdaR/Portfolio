'use client';

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowUpRight, Github, ArrowRight } from 'lucide-react';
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
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[92vh] sm:max-h-[88vh] flex flex-col bg-paper text-ink border border-line-light shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 px-6 sm:px-8 py-6 border-b border-line-light bg-paper-soft shrink-0">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono uppercase tracking-[0.12em] text-ink-subtle mb-2">
                  <span>Case Study {project.index}</span>
                  <span>/</span>
                  <span>{project.category}</span>
                  <span>/</span>
                  <span className="text-cobalt font-medium">{project.status}</span>
                  <span>/</span>
                  <span>{project.year}</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-semibold tracking-tight text-ink">
                  {project.title}
                </h2>
                <p className="text-base text-ink-muted mt-1.5">{project.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-2.5 border border-line-light text-ink-muted hover:text-ink hover:bg-paper-warm transition-colors shrink-0"
                aria-label="Close case study"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pb-8 border-b border-line-light">
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-cobalt font-medium mb-3">
                    01 — The Problem
                  </h3>
                  <p className="text-base leading-[1.7] text-ink-muted">{project.problem}</p>
                </div>
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-cobalt font-medium mb-3">
                    02 — What Was Built
                  </h3>
                  <p className="text-base leading-[1.7] text-ink-muted">{project.whatWasBuilt}</p>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-cobalt font-medium mb-4">
                  03 — System Flow (Schematic)
                </h3>
                <div className="flex flex-wrap items-center gap-2.5 p-5 border border-line-light bg-paper-soft">
                  {project.architectureFlow.map((step, i) => (
                    <React.Fragment key={step}>
                      <span className="text-sm font-mono px-3 py-1.5 bg-paper border border-line-light text-ink">
                        {step}
                      </span>
                      {i < project.architectureFlow.length - 1 && (
                        <ArrowRight className="w-4 h-4 text-ink-subtle shrink-0" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-cobalt font-medium mb-4">
                  04 — Key Implemented Capabilities
                </h3>
                <ul className="divide-y divide-line-light border-y border-line-light">
                  {project.features.map((feature, idx) => (
                    <li
                      key={idx}
                      className="py-4 flex items-baseline gap-4 text-base leading-relaxed text-ink-muted"
                    >
                      <span className="font-mono text-xs text-cobalt font-medium shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-cobalt font-medium mb-4">
                  05 — Engineering Decisions
                </h3>
                <div className="space-y-3">
                  {project.engineeringDecisions.map((decision, idx) => (
                    <p
                      key={idx}
                      className="pl-4 border-l-2 border-cobalt text-base leading-relaxed text-ink-muted"
                    >
                      {decision}
                    </p>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-mono uppercase tracking-[0.14em] text-cobalt font-medium mb-3">
                  06 — Technologies Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-sm font-mono px-3 py-1 border border-line-light text-ink bg-paper-soft"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 sm:px-8 py-4 border-t border-line-light bg-paper-soft shrink-0">
              <div className="flex flex-wrap items-center gap-3">
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-ink text-paper text-xs font-mono uppercase tracking-[0.12em] hover:bg-cobalt transition-colors"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 border border-line-light text-ink text-xs font-mono uppercase tracking-[0.12em] hover:border-ink transition-colors"
                >
                  <Github className="w-4 h-4" />
                  <span>Source Code</span>
                </a>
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
