'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Trophy, 
  Server, 
  Sparkles, 
  GraduationCap, 
  Briefcase, 
  CheckCircle2, 
  FileText, 
  ArrowRight,
  ShieldCheck,
  Zap,
  MapPin,
  Clock
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import TiltCard from '@/components/ui/TiltCard';
import { PERSONAL_INFO, RECRUITER_PILLARS } from '@/data/portfolioData';

const iconMap: Record<string, React.ReactNode> = {
  Trophy: <Trophy className="w-6 h-6 text-amber-400" />,
  Server: <Server className="w-6 h-6 text-cyan-400" />,
  Sparkles: <Sparkles className="w-6 h-6 text-violet-400" />,
  GraduationCap: <GraduationCap className="w-6 h-6 text-emerald-400" />,
};

interface RecruiterPillarsSectionProps {
  onOpenCvModal: () => void;
}

export default function RecruiterPillarsSection({ onOpenCvModal }: RecruiterPillarsSectionProps) {
  return (
    <section className="py-20 relative overflow-hidden bg-slate-950/60 border-y border-white/5">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-cyan-500/10 blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Recruiter & Hiring Manager Overview"
          title="Why Hire"
          highlightText="Roshan"
          subtitle="Engineering execution, verified production internships, and hackathon-proven velocity built for fast-moving engineering teams."
        />

        {/* 4 Core Value Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {RECRUITER_PILLARS.map((pillar, idx) => (
            <TiltCard
              key={pillar.title}
              glowColor={idx % 2 === 0 ? 'cyan' : 'violet'}
              className="p-6 bg-slate-900/60 border border-white/10 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                    {iconMap[pillar.icon]}
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-medium">
                    {pillar.metric}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-100 mb-1">
                  {pillar.title}
                </h3>
                <p className="text-xs font-mono text-cyan-400 mb-3">
                  {pillar.subtitle}
                </p>

                <p className="text-xs text-slate-300 leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-white/5 flex items-center gap-1.5 text-[11px] text-emerald-400 font-mono">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Verified in portfolio</span>
              </div>
            </TiltCard>
          ))}
        </div>

        {/* Recruiter Quick Snapshot Banner */}
        <div className="p-6 sm:p-8 rounded-2xl glass-panel border border-cyan-500/30 bg-gradient-to-r from-slate-950/90 via-slate-900/90 to-slate-950/90 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            {/* Left Info */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Available for Immediate Hiring & 2027 Full-Time Roles
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-mono bg-white/5 text-slate-300 border border-white/10">
                  📍 Bangalore • Remote • Relocation Ready
                </span>
              </div>

              <h4 className="text-xl sm:text-2xl font-bold text-slate-100">
                Ready to contribute on Day 1 to backend, full-stack & cloud infrastructure.
              </h4>

              {/* Target Roles Matrix */}
              <div className="space-y-1.5">
                <span className="text-xs font-mono text-slate-400 block">Target Engineering Roles:</span>
                <div className="flex flex-wrap gap-2">
                  {PERSONAL_INFO.recruiterSnapshot.targetRoles.map((role) => (
                    <span
                      key={role}
                      className="px-3 py-1 rounded-xl text-xs font-mono font-semibold bg-cyan-500/10 text-cyan-300 border border-cyan-500/30"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Action Box */}
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-stretch gap-3">
              <button
                onClick={onOpenCvModal}
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-cyan-500 via-sky-500 to-violet-600 shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 hover:brightness-110 active:scale-[0.98] transition-all"
              >
                <FileText className="w-4 h-4" />
                <span>Preview Resume In-Browser</span>
              </button>

              <a
                href={PERSONAL_INFO.resumeUrl}
                download
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-xs text-slate-200 glass-panel hover:bg-slate-800/80 hover:text-cyan-300 border border-white/10 hover:border-cyan-500/30 transition-all text-center"
              >
                <span>Download PDF ({PERSONAL_INFO.resumeUrl.replace('/', '')})</span>
              </a>

              <a
                href={`mailto:${PERSONAL_INFO.email}?subject=Interview%20Invitation%20for%20Roshan%20Gowda`}
                className="flex items-center justify-center gap-1.5 text-xs text-slate-400 hover:text-cyan-400 font-mono transition-colors pt-1"
              >
                <span>Schedule a conversation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
