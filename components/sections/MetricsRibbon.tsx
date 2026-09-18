'use client';

import React from 'react';
import { Trophy, Zap, Cpu, GraduationCap } from 'lucide-react';

export default function MetricsRibbon() {
  const metrics = [
    {
      icon: <Trophy className="w-4 h-4 text-emerald-400" />,
      number: '1st Place',
      label: 'NeuroNex Hackathon Champion',
      subtext: 'Built & shipped StudyBuddy in 24h',
    },
    {
      icon: <Zap className="w-4 h-4 text-slate-300" />,
      number: '~64s CPU',
      label: 'Vector Screening Pipeline',
      subtext: 'Scored top 100 candidates on CPU',
    },
    {
      icon: <Cpu className="w-4 h-4 text-slate-300" />,
      number: '30%+ Cut',
      label: 'CI/CD Build Time Reduction',
      subtext: 'Docker layer caching & Jenkins',
    },
    {
      icon: <GraduationCap className="w-4 h-4 text-slate-300" />,
      number: '8.37',
      label: 'B.E. Computer Science CGPA',
      subtext: 'Malnad College of Engineering',
    },
  ];

  return (
    <section className="py-10 relative z-10 border-y border-white/5 bg-[#080b12]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {metrics.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col items-start p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors"
            >
              <div className="flex items-center gap-2.5 mb-2">
                <div className="p-2 rounded-lg bg-white/5">
                  {item.icon}
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold font-mono tracking-tight text-white">
                  {item.number}
                </div>
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-200">
                {item.label}
              </div>
              <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                {item.subtext}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
