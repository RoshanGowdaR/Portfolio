'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Mail, Phone, Linkedin, Download, Sparkles, ChevronUp, ChevronDown } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';

interface RecruiterQuickBarProps {
  onOpenCvModal: () => void;
}

export default function RecruiterQuickBar({ onOpenCvModal }: RecruiterQuickBarProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      // Reveal dock once user scrolls past hero section (~350px)
      setIsVisible(window.scrollY > 350);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[95vw] sm:max-w-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 30 }}
        className="flex items-center gap-2 p-1.5 sm:p-2 rounded-2xl glass-panel border border-cyan-500/30 bg-slate-950/90 shadow-[0_10px_35px_rgba(0,0,0,0.6)] backdrop-blur-2xl"
      >
        {/* Recruiter Badge */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cyan-950/60 border border-cyan-500/20 text-xs font-mono text-cyan-300">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-semibold text-white">Recruiter Dock</span>
          <span className="text-slate-400">|</span>
          <span className="text-slate-300">Open for SDE Roles</span>
        </div>

        {/* View CV Button (triggers interactive modal) */}
        <button
          onClick={onOpenCvModal}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyan-500 to-violet-600 text-white shadow-md shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:brightness-110 active:scale-95 transition-all"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Preview CV</span>
        </button>

        {/* Direct Download Button */}
        <a
          href={PERSONAL_INFO.resumeUrl}
          download
          className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-cyan-300 border border-white/10 transition-colors"
          title="Download PDF Resume"
        >
          <Download className="w-4 h-4" />
        </a>

        {/* Email Direct */}
        <a
          href={`mailto:${PERSONAL_INFO.email}?subject=Software%20Engineering%20Opportunity`}
          className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-medium glass-panel hover:bg-cyan-500/15 text-slate-300 hover:text-cyan-300 border border-white/10 transition-colors"
        >
          <Mail className="w-3.5 h-3.5 text-cyan-400" />
          <span className="hidden sm:inline">Email</span>
        </a>

        {/* Phone / WhatsApp */}
        <a
          href={`https://wa.me/916362943649?text=Hi%20Roshan,%20I%20reviewed%20your%20portfolio`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-medium glass-panel hover:bg-emerald-500/15 text-slate-300 hover:text-emerald-300 border border-white/10 transition-colors"
        >
          <Phone className="w-3.5 h-3.5 text-emerald-400" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>

        {/* LinkedIn */}
        <a
          href={PERSONAL_INFO.socials.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-xl bg-white/5 hover:bg-violet-500/20 text-slate-300 hover:text-violet-300 border border-white/10 transition-colors"
          title="Connect on LinkedIn"
        >
          <Linkedin className="w-4 h-4" />
        </a>
      </motion.div>
    </div>
  );
}
