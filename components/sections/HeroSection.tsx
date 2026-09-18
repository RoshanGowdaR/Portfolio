'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  ArrowUpRight, 
  FileText, 
  Github, 
  Linkedin, 
  Mail, 
  Download, 
  Terminal,
  Cpu,
  Trophy,
  Server,
  Layers
} from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';

interface HeroSectionProps {
  onOpenCvModal?: () => void;
}

const ROTATING_TITLES = [
  'High-Throughput Backends',
  'Cloud DevOps & CI/CD',
  'Applied AI & Vector RAG',
  'Full-Stack Architecture',
  'Distributed Microservices',
];

export default function HeroSection({ onOpenCvModal }: HeroSectionProps) {
  const [titleIndex, setTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  // Character-by-character typewriter and delete loop
  useEffect(() => {
    const fullText = ROTATING_TITLES[titleIndex];
    const speed = isDeleting ? 25 : 60;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText.length + 1 === fullText.length) {
          // Pause when word is completely typed
          setTimeout(() => setIsDeleting(true), 2000);
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText.length === 0) {
          // Move to next title when fully deleted
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % ROTATING_TITLES.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, titleIndex]);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-16 overflow-hidden" id="hero">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          
          {/* Left Column: Command & Dynamic Rotating Headline */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            
            {/* Live Availability Beacon */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-medium backdrop-blur-md mb-6 shadow-sm">
              <span className="live-beacon" />
              <span>Available for Software Engineering Roles • Immediate Joining</span>
            </div>

            {/* Main Headline with Character-by-Character Type & Delete Animation */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12] min-h-[130px] sm:min-h-[145px] lg:min-h-[160px]">
              Engineering <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-emerald-300 via-teal-200 to-emerald-400 bg-clip-text text-transparent">
                {currentText}
              </span>
              <span className="inline-block w-1 h-8 sm:h-11 lg:h-12 bg-emerald-400 ml-1.5 animate-pulse align-middle" />
            </h1>

            {/* Executive Subheadline (no stray dollar sign) */}
            <p className="mt-4 text-base sm:text-lg text-slate-300 font-medium max-w-2xl leading-relaxed">
              Architecting resilient full-stack systems, cloud CI/CD pipelines, and real-time AI retrieval ecosystems.
            </p>

            {/* Bio Paragraph: Professional high-contrast highlights instead of rainbow colors */}
            <p className="mt-3 text-sm sm:text-base text-slate-400 max-w-2xl leading-relaxed">
              Final-year Computer Science Engineer at <span className="text-white font-medium">Malnad College of Engineering</span> (CGPA: 8.37). Proven track record building asynchronous <span className="text-white font-medium">FastAPI</span> microservices, automated <span className="text-white font-medium">Docker & Kubernetes CI/CD</span> pipelines from an industry internship, and a <span className="text-white font-medium">1st-Place finish at NeuroNex hackathon</span> for a production RAG system.
            </p>

            {/* Target Discipline Badges: Sleek monochromatic chips */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider mr-1">Disciplines:</span>
              {[
                'Backend Architecture',
                'Cloud DevOps (CI/CD)',
                'RAG & Vector Search',
                'Full-Stack Systems',
              ].map((label) => (
                <span
                  key={label}
                  className="px-2.5 py-1 rounded-md text-xs font-mono font-medium text-slate-300 bg-white/[0.04] border border-white/10 hover:border-emerald-500/40 hover:text-white transition-colors"
                >
                  {label}
                </span>
              ))}
            </div>

            {/* Call to Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-950 bg-emerald-400 hover:bg-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.25)] transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Explore Flagship Work</span>
                <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
              </a>

              {onOpenCvModal ? (
                <button
                  onClick={onOpenCvModal}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm text-slate-200 bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] hover:border-white/20 hover:text-white transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <FileText className="w-4 h-4 text-slate-400" />
                  <span>Preview CV</span>
                </button>
              ) : (
                <a
                  href={PERSONAL_INFO.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-semibold text-sm text-slate-200 bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] hover:border-white/20 hover:text-white transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <FileText className="w-4 h-4 text-slate-400" />
                  <span>Preview CV</span>
                </a>
              )}

              <a
                href={PERSONAL_INFO.resumeUrl}
                download
                className="p-3.5 rounded-xl text-slate-400 hover:text-white bg-white/[0.04] border border-white/10 hover:bg-white/[0.08] hover:border-white/20 transition-colors"
                title="Direct Download PDF Resume"
              >
                <Download className="w-4 h-4" />
              </a>
            </div>

            {/* Quick Connect Channels */}
            <div className="mt-8 flex items-center gap-3">
              <a
                href={PERSONAL_INFO.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/20 hover:bg-white/[0.06] transition-all transform hover:scale-105"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PERSONAL_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/20 hover:bg-white/[0.06] transition-all transform hover:scale-105"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Email Roshan"
                className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/20 hover:bg-white/[0.06] transition-all transform hover:scale-105"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* Right Column: Mission Control / System HUD Dossier */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="w-full max-w-md bg-slate-900/60 backdrop-blur-xl p-6 sm:p-7 rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden">
              
              {/* HUD Header Bar */}
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/[0.08] text-xs font-mono">
                <div className="flex items-center gap-2 text-slate-300">
                  <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="font-semibold tracking-wider">ENGINEERING DOSSIER</span>
                </div>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  CI PASSING
                </span>
              </div>

              {/* Portrait & Profile Info */}
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-20 h-20 sm:w-22 sm:h-22 rounded-2xl overflow-hidden bg-slate-950 border border-white/15 shadow-md shrink-0">
                  <Image
                    src={PERSONAL_INFO.avatarUrl}
                    alt={PERSONAL_INFO.name}
                    fill
                    sizes="96px"
                    className="object-cover"
                    priority
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white leading-tight">
                    {PERSONAL_INFO.name}
                  </h3>
                  <div className="text-xs font-mono text-slate-300 mt-1">
                    B.E. Computer Science & Engineering
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    Malnad College of Engineering, Hassan
                  </div>
                  <div className="inline-flex items-center gap-2 mt-2 text-[11px] font-mono text-slate-300">
                    <span className="px-2 py-0.5 rounded bg-white/[0.05] border border-white/10">CGPA: 8.37</span>
                    <span className="text-slate-500">•</span>
                    <span>Class of 2027</span>
                  </div>
                </div>
              </div>

              {/* Verified Telemetry Matrix */}
              <div className="space-y-2 font-mono text-xs pt-1">
                <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between hover:bg-white/[0.04] transition-colors">
                  <span className="text-slate-400 flex items-center gap-2">
                    <Trophy className="w-3.5 h-3.5 text-slate-300" />
                    <span>NeuroNex Hackathon</span>
                  </span>
                  <span className="text-emerald-400 font-semibold">1st Place Winner</span>
                </div>

                <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between hover:bg-white/[0.04] transition-colors">
                  <span className="text-slate-400 flex items-center gap-2">
                    <Server className="w-3.5 h-3.5 text-slate-300" />
                    <span>DevOps Internship</span>
                  </span>
                  <span className="text-slate-200 font-semibold">Crystallize Tech</span>
                </div>

                <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between hover:bg-white/[0.04] transition-colors">
                  <span className="text-slate-400 flex items-center gap-2">
                    <Cpu className="w-3.5 h-3.5 text-slate-300" />
                    <span>Core Stack</span>
                  </span>
                  <span className="text-slate-200 font-semibold">FastAPI • Docker • K8s</span>
                </div>

                <div className="p-2.5 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between hover:bg-white/[0.04] transition-colors">
                  <span className="text-slate-400 flex items-center gap-2">
                    <Layers className="w-3.5 h-3.5 text-slate-300" />
                    <span>Applied AI</span>
                  </span>
                  <span className="text-slate-200 font-semibold">RAG • FAISS • Groq LPU</span>
                </div>
              </div>

              {/* HUD Footer Status */}
              <div className="mt-5 pt-4 border-t border-white/[0.08] flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>LOCATION: HASSAN / BLR</span>
                <span className="text-emerald-400 flex items-center gap-1.5 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  READY TO SHIP
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
