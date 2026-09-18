'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  ExternalLink, 
  Github, 
  Layers, 
  Cpu, 
  CheckCircle2, 
  ArrowRight, 
  Radio, 
  Terminal, 
  Trophy,
  Workflow
} from 'lucide-react';
import { Project } from '@/data/portfolioData';

interface ProjectDetailModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectDetailModal({
  project,
  isOpen,
  onClose,
}: ProjectDetailModalProps) {
  if (!isOpen || !project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className="relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl glass-panel border border-white/15 bg-slate-950/98 shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-slate-900/60">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-slate-300">
                <Workflow className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                  <span>{project.title}</span>
                  {project.award && (
                    <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 text-[10px] font-mono">
                      <Trophy className="w-3 h-3 text-amber-400" />
                      1st Place
                    </span>
                  )}
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  {project.subtitle}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors"
                  title="GitHub Repository"
                >
                  <Github className="w-4 h-4" />
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-400 hover:bg-emerald-300 text-slate-950 transition-colors"
                >
                  <Radio className="w-3.5 h-3.5 text-slate-950 animate-pulse" />
                  <span>Live App</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-white/5 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 border border-white/10 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            
            {/* The Engineering Problem */}
            <div className="p-4 rounded-xl bg-slate-900/50 border border-white/5">
              <h4 className="text-xs font-mono text-slate-200 uppercase tracking-wider mb-2 flex items-center gap-1.5 font-semibold">
                <Terminal className="w-3.5 h-3.5 text-slate-400" /> Problem Statement & Motivation
              </h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                {project.problemStatement}
              </p>
            </div>

            {/* Architecture Flow Pipeline */}
            {project.architectureFlow && project.architectureFlow.length > 0 && (
              <div>
                <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5 font-semibold">
                  <Layers className="w-3.5 h-3.5 text-slate-400" /> End-to-End System Architecture
                </h4>
                <div className="flex flex-wrap items-center gap-2 p-4 rounded-xl bg-black/40 border border-white/[0.08]">
                  {project.architectureFlow.map((step, idx) => (
                    <React.Fragment key={step}>
                      <div className="px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-white/[0.04] text-slate-200 border border-white/10 shadow-sm">
                        {step}
                      </div>
                      {idx < project.architectureFlow.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            )}

            {/* Key Technical Execution Points */}
            <div>
              <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1.5 font-semibold">
                <Cpu className="w-3.5 h-3.5 text-slate-400" /> Core Engineering Highlights
              </h4>
              <div className="space-y-2.5">
                {project.points.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300 leading-relaxed p-2.5 rounded-lg bg-white/5 border border-white/5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Engineering Decisions & Tradeoffs */}
            {project.engineeringDecisions && project.engineeringDecisions.length > 0 && (
              <div>
                <h4 className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5 font-semibold">
                  <span>💡 Architecture Tradeoffs & Design Decisions</span>
                </h4>
                <div className="space-y-2">
                  {project.engineeringDecisions.map((decision, idx) => (
                    <div key={idx} className="text-xs text-slate-400 pl-4 border-l-2 border-white/20 py-1 leading-relaxed">
                      {decision}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Performance Metrics Grid */}
            {project.stats && (
              <div className="grid grid-cols-3 gap-3 p-3.5 rounded-xl bg-white/[0.02] border border-white/10 text-center font-mono">
                {project.stats.map((s, idx) => (
                  <div key={idx}>
                    <div className="text-[10px] text-slate-400 uppercase">{s.label}</div>
                    <div className="text-sm font-bold text-white mt-0.5">{s.value}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Full Tech Stack */}
            <div>
              <span className="text-[11px] font-mono text-slate-500 block mb-2">Technologies & Libraries Used:</span>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md text-xs font-mono bg-white/5 text-slate-300 border border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
