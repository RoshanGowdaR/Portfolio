'use client';

import React, { useState } from 'react';
import { Calendar, CheckCircle2, Award, Briefcase, GraduationCap, ExternalLink, FileText, Cloud, Trophy, BookOpen } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import CertificateViewerModal from '@/components/ui/CertificateViewerModal';
import { CERTIFICATES, EXPERIENCES, CertificateItem } from '@/data/portfolioData';

export default function ExperienceSection() {
  const exp = EXPERIENCES[0];
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'AWS' | 'Hackathons' | 'Research'>('All');
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);

  const filteredCerts = selectedCategory === 'All'
    ? CERTIFICATES
    : CERTIFICATES.filter((c) => c.category === selectedCategory);

  const categoryIcons = {
    AWS: <Cloud className="w-3.5 h-3.5 text-slate-300" />,
    Hackathons: <Trophy className="w-3.5 h-3.5 text-slate-300" />,
    Research: <BookOpen className="w-3.5 h-3.5 text-slate-300" />,
  };

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Engineering Trajectory"
          title="Industry, Academia &"
          highlightText="Certifications"
          subtitle="Hands-on DevOps internship containerizing microservices, combined with strong academic performance in Computer Science."
        />

        {/* Vertical Trajectory Timeline */}
        <div className="max-w-4xl mx-auto mt-14 space-y-8 relative before:absolute before:inset-0 before:left-3.5 sm:before:left-6 before:w-0.5 before:bg-gradient-to-b before:from-emerald-500/60 before:via-white/10 before:to-transparent">
          
          {/* Timeline Node 1: Industry DevOps Internship */}
          <div className="relative pl-10 sm:pl-16">
            <div className="absolute left-1.5 sm:left-4 top-1.5 w-4 h-4 rounded-full bg-emerald-400 border-4 border-[#05070c] shadow-[0_0_10px_rgba(16,185,129,0.5)] z-10" />

            <div className="hud-panel p-6 sm:p-8 rounded-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-white/[0.04] text-slate-300 border border-white/10">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    {exp.role}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 font-medium">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" /> {exp.period}
                </span>
              </div>

              <div className="text-sm font-mono text-slate-400 mb-4">
                {exp.company} • {exp.location}
              </div>

              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                {exp.description}
              </p>

              {/* Impact Bullets */}
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                {exp.bullets.map((b, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              {/* Verified Impact Metrics */}
              {exp.keyMetrics && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-3 rounded-xl bg-white/[0.02] border border-white/[0.08] text-center font-mono">
                  {exp.keyMetrics.map((m, idx) => (
                    <div key={idx} className="text-xs text-slate-200 font-medium py-1.5 px-2 rounded-lg bg-white/[0.03]">
                      ⚡ {m}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Timeline Node 2: University Education */}
          <div className="relative pl-10 sm:pl-16">
            <div className="absolute left-1.5 sm:left-4 top-1.5 w-4 h-4 rounded-full bg-slate-300 border-4 border-[#05070c] shadow-[0_0_10px_rgba(255,255,255,0.3)] z-10" />

            <div className="hud-panel p-6 sm:p-8 rounded-2xl">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-white/[0.04] text-slate-300 border border-white/10">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    B.E. in Computer Science & Engineering
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 font-medium">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" /> 2023 – Expected 2027
                </span>
              </div>

              <div className="text-sm font-mono text-slate-300 mb-4 flex flex-wrap items-center gap-2">
                <span>Malnad College of Engineering, Hassan</span>
                <span className="text-slate-600">•</span>
                <span className="px-2 py-0.5 rounded bg-white/[0.05] border border-white/10 text-white font-semibold">CGPA: 8.37</span>
              </div>

              <ul className="space-y-2 text-xs sm:text-sm text-slate-400 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong className="text-slate-200">Core Coursework:</strong> Data Structures & Algorithms, Operating Systems, Computer Networks, Database Management Systems, Cloud Computing.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong className="text-slate-200">Hackathon Champion:</strong> Built StudyBuddy within 24h, winning 1st Place at NeuroNex 2026.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong className="text-slate-200">Peer-Reviewed Author:</strong> Published research paper on ML placement matching algorithms in IJSREM journal.</span>
                </li>
              </ul>
            </div>
          </div>

        </div>

        {/* Separated Credentials Section */}
        <div className="max-w-5xl mx-auto mt-20 pt-10 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-slate-400 font-semibold flex items-center gap-2">
                <Award className="w-4 h-4 text-emerald-400" />
                <span>Verified Credentials & Honors</span>
              </div>
              <h4 className="text-xl sm:text-2xl font-bold text-white mt-1">
                Certifications & Achievements
              </h4>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {(['All', 'AWS', 'Hackathons', 'Research'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-mono transition-all ${
                    selectedCategory === cat
                      ? 'bg-white/15 text-white border border-white/25 font-medium shadow-sm'
                      : 'bg-white/[0.03] text-slate-400 hover:text-white border border-white/[0.06]'
                  }`}
                >
                  {cat === 'All' ? 'All (9)' : cat === 'AWS' ? 'AWS Cloud (4)' : cat === 'Hackathons' ? 'Hackathons (4)' : 'Research (1)'}
                </button>
              ))}
            </div>
          </div>

          {/* Certificates Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredCerts.map((cert) => (
              <div
                key={cert.id}
                className="hud-panel p-5 rounded-2xl flex flex-col justify-between hover:border-white/20 transition-all duration-200 group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono px-2.5 py-0.5 rounded-full border border-white/10 bg-white/[0.04] text-slate-300">
                      {categoryIcons[cert.category]}
                      <span>{cert.badge}</span>
                    </span>
                    <span className="text-[11px] font-mono text-slate-500">{cert.date}</span>
                  </div>

                  <h5 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors line-clamp-2 mb-1.5">
                    {cert.title}
                  </h5>

                  <p className="text-[11px] text-slate-400 font-mono mb-2">
                    {cert.issuer}
                  </p>

                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-3 mb-4">
                    {cert.description}
                  </p>
                </div>

                {/* Inspect Certificate Action Button */}
                <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                  <button
                    onClick={() => setActiveCert(cert)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300 hover:text-emerald-400 transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>View Certificate</span>
                  </button>

                  <a
                    href={cert.fileUrl}
                    download
                    className="text-slate-500 hover:text-slate-300 transition-colors"
                    title="Download"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* In-Browser Certificate Viewer Modal */}
      <CertificateViewerModal
        certificate={activeCert}
        isOpen={Boolean(activeCert)}
        onClose={() => setActiveCert(null)}
      />
    </section>
  );
}
