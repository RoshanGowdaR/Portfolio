'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Download, 
  ExternalLink, 
  FileText, 
  CheckCircle2, 
  Maximize2, 
  Minimize2,
  ZoomIn,
  Move
} from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';

interface CvPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CvPreviewModal({ isOpen, onClose }: CvPreviewModalProps) {
  const [isMaximized, setIsMaximized] = useState(false);
  const [modalSize, setModalSize] = useState<'standard' | 'wide' | 'compact'>('standard');

  if (!isOpen) return null;

  const sizeClasses = {
    compact: 'w-[90vw] max-w-2xl h-[75vh]',
    standard: 'w-[92vw] max-w-5xl h-[88vh]',
    wide: 'w-[98vw] max-w-7xl h-[95vh]',
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          style={{ resize: isMaximized ? 'none' : 'both', overflow: 'hidden' }}
          className={`relative flex flex-col rounded-2xl hud-panel border border-emerald-500/30 bg-slate-950/98 shadow-2xl transition-all duration-200 min-w-[340px] min-h-[460px] ${
            isMaximized
              ? 'w-full h-full max-w-none max-h-none rounded-none'
              : sizeClasses[modalSize]
          }`}
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/10 bg-slate-900/80 shrink-0 select-none">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                <FileText className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-white flex items-center gap-2">
                  <span>Roshan Gowda RM — Resume / CV</span>
                  <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[10px] text-emerald-400 font-mono">
                    <CheckCircle2 className="w-3 h-3" /> Updated 2026
                  </span>
                </h3>
                <p className="text-[10px] text-slate-400 font-mono">
                  Software Engineer • Resizable Preview Window
                </p>
              </div>
            </div>

            {/* Action & Resize Controls */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              {/* Preset Size Toggles */}
              {!isMaximized && (
                <div className="hidden md:flex items-center gap-1 p-1 rounded-lg bg-white/5 border border-white/10 text-[10px] font-mono">
                  <button
                    onClick={() => setModalSize('compact')}
                    className={`px-2 py-0.5 rounded ${
                      modalSize === 'compact' ? 'bg-emerald-500/20 text-emerald-300' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Compact
                  </button>
                  <button
                    onClick={() => setModalSize('standard')}
                    className={`px-2 py-0.5 rounded ${
                      modalSize === 'standard' ? 'bg-emerald-500/20 text-emerald-300' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Standard
                  </button>
                  <button
                    onClick={() => setModalSize('wide')}
                    className={`px-2 py-0.5 rounded ${
                      modalSize === 'wide' ? 'bg-emerald-500/20 text-emerald-300' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Wide
                  </button>
                </div>
              )}

              {/* Fullscreen Maximize / Restore Toggle */}
              <button
                onClick={() => setIsMaximized(!isMaximized)}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors"
                title={isMaximized ? 'Restore window size' : 'Maximize window'}
                aria-label="Toggle full screen"
              >
                {isMaximized ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              </button>

              {/* Download Action */}
              <a
                href={PERSONAL_INFO.resumeUrl}
                download
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 shadow-sm hover:brightness-110 active:scale-95 transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Download</span>
              </a>

              {/* Open in New Tab */}
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors"
                title="Open PDF in new tab"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              {/* Close Button */}
              <button
                onClick={onClose}
                className="p-2 rounded-lg bg-white/5 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 border border-white/10 transition-colors"
                aria-label="Close CV preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Embedded PDF Viewer */}
          <div className="flex-1 w-full bg-slate-900/60 p-2 sm:p-3 relative">
            <iframe
              src={`${PERSONAL_INFO.resumeUrl}#toolbar=1&navpanes=0&view=FitH`}
              className="w-full h-full rounded-xl border border-white/10 shadow-inner bg-slate-950"
              title="Roshan Gowda RM Resume PDF"
            />

            {/* Resize Indicator Hint in Bottom Right */}
            {!isMaximized && (
              <div 
                className="absolute bottom-1 right-1 pointer-events-none p-1 text-slate-500 opacity-60"
                title="Drag to resize window"
              >
                <Move className="w-3.5 h-3.5 rotate-45" />
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
