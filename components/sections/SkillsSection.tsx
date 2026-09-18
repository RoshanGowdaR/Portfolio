'use client';

import React from 'react';
import SectionHeading from '@/components/ui/SectionHeading';
import { SKILL_CATEGORIES } from '@/data/portfolioData';

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Technical Competencies"
          title="Production"
          highlightText="Stack"
          subtitle="Engineering toolsets tested across production Docker microservices, RAG retrieval pipelines, and hackathon deadlines."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {SKILL_CATEGORIES.map((cat) => (
            <div
              key={cat.title}
              className="hud-panel p-6 rounded-2xl flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    {cat.title}
                  </h3>
                  <span className="text-xs font-mono text-emerald-400">
                    {cat.skills.length} Skills
                  </span>
                </div>

                <p className="text-xs text-slate-400 mb-5 leading-relaxed">
                  {cat.description}
                </p>

                {/* Skills List */}
                <div className="space-y-3">
                  {cat.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="p-2.5 rounded-xl bg-black/40 border border-white/5 hover:border-white/10 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs sm:text-sm font-semibold text-slate-200">
                          {skill.name}
                        </span>
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                          skill.tier === 'Core Stack'
                            ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-semibold'
                            : 'bg-white/5 text-slate-400 border border-white/10'
                        }`}>
                          {skill.tier}
                        </span>
                      </div>
                      {skill.note && (
                        <div className="text-[11px] text-slate-400 font-mono mt-1">
                          {skill.note}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
