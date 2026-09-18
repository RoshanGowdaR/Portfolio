'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { 
  Trophy, 
  Award, 
  FileText, 
  ExternalLink, 
  Eye, 
  Sparkles, 
  Cloud, 
  CheckCircle2, 
  Download 
} from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import TiltCard from '@/components/ui/TiltCard';
import CertificateModal from '@/components/ui/CertificateModal';
import { ACHIEVEMENTS, Achievement } from '@/data/portfolioData';

export default function AchievementsSection() {
  const [selectedDoc, setSelectedDoc] = useState<Achievement | null>(null);

  const triggerConfetti = (e: React.MouseEvent) => {
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;

    confetti({
      particleCount: 75,
      spread: 60,
      origin: { x, y },
      colors: ['#06b6d4', '#8b5cf6', '#f59e0b', '#10b981'],
    });
  };

  return (
    <section id="achievements" className="py-24 relative overflow-hidden">
      {/* Ambient background blur */}
      <div className="absolute top-1/2 left-1/3 w-96 h-96 rounded-full bg-violet-600/10 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Honors & Credentials"
          title="Achievements &"
          highlightText="Certifications"
          subtitle="Hackathon championships, AWS cloud certifications, and peer-reviewed computer science publications."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ACHIEVEMENTS.map((item, idx) => {
            const isHackathon = item.type === 'Hackathon';
            const isCloud = item.type === 'Certification';
            const isResearch = item.type === 'Research';

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <TiltCard
                  glowColor={isHackathon ? 'cyan' : isResearch ? 'violet' : 'emerald'}
                  className="h-full p-6 sm:p-8 bg-slate-900/60 border border-white/10 hover:border-cyan-500/30 flex flex-col justify-between"
                >
                  <div>
                    {/* Header with Type & Badge */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                            isHackathon
                              ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
                              : isResearch
                              ? 'bg-violet-500/15 text-violet-400 border border-violet-500/30'
                              : 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/30'
                          }`}
                        >
                          {isHackathon ? (
                            <Trophy className="w-5 h-5" />
                          ) : isResearch ? (
                            <FileText className="w-5 h-5" />
                          ) : (
                            <Cloud className="w-5 h-5" />
                          )}
                        </div>

                        <div>
                          <span
                            className={`text-xs font-mono px-2.5 py-0.5 rounded-full border ${
                              isHackathon
                                ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                                : isResearch
                                ? 'bg-violet-500/10 text-violet-300 border-violet-500/30'
                                : 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30'
                            }`}
                          >
                            {item.badge}
                          </span>
                        </div>
                      </div>

                      <span className="text-xs font-mono text-slate-400">{item.date}</span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-slate-100 mb-1 leading-snug">
                      {item.title}
                    </h3>

                    {/* Organization */}
                    <p className="text-xs font-semibold text-cyan-400 font-mono mb-4">
                      {item.organization}
                    </p>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                      {item.description}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {item.certificatePdf && (
                        <button
                          onClick={() => setSelectedDoc(item)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-white/5 hover:bg-white/10 text-cyan-300 border border-cyan-500/20 transition-all hover:border-cyan-500/40"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Certificate</span>
                        </button>
                      )}

                      {item.verificationLink && (
                        <a
                          href={item.verificationLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10 transition-all hover:text-white"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span>Publication</span>
                        </a>
                      )}
                    </div>

                    {isHackathon && (
                      <button
                        onClick={triggerConfetti}
                        className="p-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/20 text-xs font-mono transition-transform active:scale-95"
                        title="Celebrate 1st Place!"
                      >
                        🎉 Celebrate
                      </button>
                    )}
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Interactive Certificate / Paper Modal */}
      {selectedDoc && (
        <CertificateModal
          isOpen={Boolean(selectedDoc)}
          onClose={() => setSelectedDoc(null)}
          title={selectedDoc.title}
          pdfUrl={selectedDoc.certificatePdf}
          verificationLink={selectedDoc.verificationLink}
          organization={selectedDoc.organization || ''}
          date={selectedDoc.date}
        />
      )}
    </section>
  );
}
