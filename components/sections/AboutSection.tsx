'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Briefcase, 
  Trophy, 
  Terminal, 
  Sparkles, 
  Zap, 
  Server, 
  CheckCircle2, 
  ArrowUpRight 
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import TiltCard from '@/components/ui/TiltCard';
import { PERSONAL_INFO } from '@/data/portfolioData';

export default function AboutSection() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 -left-48 w-96 h-96 rounded-full bg-cyan-500/10 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 rounded-full bg-violet-600/10 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Engineering Profile"
          title="About"
          highlightText="Roshan"
          subtitle="Software Engineer focused on high-performance backend pipelines, reliable cloud DevOps, and real-time AI products."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Interactive Profile Card */}
          <div className="lg:col-span-5">
            <TiltCard glowColor="emerald" className="p-6 sm:p-8 bg-slate-900/60 border border-white/10">
              <div className="relative w-full max-w-[240px] mx-auto mb-6 flex flex-col items-center">
                <div className="relative p-1 rounded-full bg-white/[0.06] border border-white/15 shadow-lg group">
                  <div className="relative w-44 h-44 sm:w-48 sm:h-48 rounded-full overflow-hidden bg-slate-950 border border-white/10">
                    <Image
                      src={PERSONAL_INFO.avatarUrl}
                      alt={PERSONAL_INFO.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 192px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      priority
                    />
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono mt-4 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span>B.E. CSE • Class of 2027</span>
                </div>
              </div>

              <div className="text-center">
                <h3 className="text-2xl font-bold text-white">
                  {PERSONAL_INFO.name}
                </h3>
                <p className="text-sm font-medium text-slate-300 font-mono mt-1">
                  {PERSONAL_INFO.subtitle}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  📍 {PERSONAL_INFO.location}
                </p>
              </div>

              {/* Verified Engineering Highlights Grid */}
              <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] text-left">
                  <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                    <GraduationCap className="w-3.5 h-3.5 text-slate-300" /> Academic
                  </div>
                  <div className="text-xs font-semibold text-slate-200 mt-1">CGPA 8.37</div>
                  <div className="text-[10px] text-slate-500 font-mono">MCE Hassan</div>
                </div>

                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] text-left">
                  <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                    <Trophy className="w-3.5 h-3.5 text-slate-300" /> Hackathon
                  </div>
                  <div className="text-xs font-semibold text-slate-200 mt-1">1st Place</div>
                  <div className="text-[10px] text-slate-500 font-mono">NeuroNex 2026</div>
                </div>

                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] text-left">
                  <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5 text-slate-300" /> DevOps
                  </div>
                  <div className="text-xs font-semibold text-slate-200 mt-1">Internship</div>
                  <div className="text-[10px] text-slate-500 font-mono">Crystallize Tech</div>
                </div>

                <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.06] text-left">
                  <div className="text-[11px] text-slate-400 flex items-center gap-1.5">
                    <Server className="w-3.5 h-3.5 text-slate-300" /> Architecture
                  </div>
                  <div className="text-xs font-semibold text-slate-200 mt-1">FastAPI & RAG</div>
                  <div className="text-[10px] text-slate-500 font-mono">Docker & K8s</div>
                </div>
              </div>
            </TiltCard>
          </div>

          {/* Right: Bio & Key Focus Areas */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Detailed Bio Card */}
            <div className="p-6 sm:p-8 rounded-2xl hud-panel border border-white/10 bg-slate-900/50 relative overflow-hidden">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <Terminal className="w-5 h-5 text-emerald-400" />
                Full-Stack, Cloud & Applied AI
              </h3>

              <p className="text-slate-300 leading-relaxed text-base md:text-lg mb-4">
                {PERSONAL_INFO.bio}
              </p>

              <p className="text-slate-400 text-sm md:text-base leading-relaxed">
                I thrive on transforming complex, ambiguous requirements into reliable, production-grade applications. Whether optimizing database indexing, configuring Kubernetes clusters, or tuning FAISS vector retrieval pipelines with modern LLM inference, I focus on shipping high-impact software that scales seamlessly.
              </p>
            </div>

            {/* Education & Academic Excellence */}
            <div className="p-6 rounded-2xl hud-panel border border-white/10 bg-slate-900/50">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-slate-300 shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-lg font-bold text-white">
                      {PERSONAL_INFO.education.degree}
                    </h4>
                    <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-white/[0.05] text-slate-200 border border-white/10">
                      CGPA: {PERSONAL_INFO.education.cgpa}
                    </span>
                  </div>
                  <p className="text-sm text-slate-400 mt-1">
                    {PERSONAL_INFO.education.college} • Expected {PERSONAL_INFO.education.period.split('–')[1].trim()}
                  </p>
                  
                  {/* Relevant Coursework Chips */}
                  <div className="mt-4 pt-3 border-t border-white/5">
                    <span className="text-xs text-slate-400 block mb-2 font-medium">
                      Core Academic Coursework:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {PERSONAL_INFO.education.coursework.map((course) => (
                        <span
                          key={course}
                          className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/[0.03] text-slate-300 border border-white/[0.06]"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Engineering Principles */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl hud-panel border border-white/10 bg-slate-900/40">
                <Zap className="w-5 h-5 text-slate-300 mb-2" />
                <h5 className="text-sm font-semibold text-white">Rapid Execution</h5>
                <p className="text-xs text-slate-400 mt-1">
                  Built & deployed award-winning full-stack RAG tools in 24-hour hackathons.
                </p>
              </div>

              <div className="p-4 rounded-xl hud-panel border border-white/10 bg-slate-900/40">
                <Server className="w-5 h-5 text-slate-300 mb-2" />
                <h5 className="text-sm font-semibold text-white">DevOps Reliability</h5>
                <p className="text-xs text-slate-400 mt-1">
                  Docker, automated CI/CD pipelines, and Kubernetes container management.
                </p>
              </div>

              <div className="p-4 rounded-xl hud-panel border border-white/10 bg-slate-900/40">
                <Sparkles className="w-5 h-5 text-slate-300 mb-2" />
                <h5 className="text-sm font-semibold text-white">Applied AI Innovation</h5>
                <p className="text-xs text-slate-400 mt-1">
                  Semantic embeddings, FAISS vector indexing, and low-latency Groq LLMs.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
