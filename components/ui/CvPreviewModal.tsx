'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ExternalLink, Maximize2, Minimize2, FileText } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';

interface CvPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type ModalPreset = 'compact' | 'standard' | 'wide';

const PRESET_CLASSES: Record<ModalPreset, string> = {
  compact: 'w-[92vw] max-w-2xl h-[76vh]',
  standard: 'w-[94vw] max-w-5xl h-[86vh]',
  wide: 'w-[96vw] max-w-7xl h-[92vh]',
};

export default function CvPreviewModal({ isOpen, onClose }: CvPreviewModalProps) {
  const [preset, setPreset] = useState<ModalPreset>('standard');
  const [isMaximized, setIsMaximized] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Resume preview"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 backdrop-blur-sm p-2 sm:p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{ resize: isMaximized ? 'none' : 'both', overflow: 'hidden' }}
            className={`relative flex flex-col bg-paper border border-line-light shadow-2xl min-w-[320px] min-h-[420px] transition-[width,height,max-width] duration-200 ${
              isMaximized
                ? 'w-full h-full max-w-none max-h-none'
                : PRESET_CLASSES[preset]
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-line-light bg-paper-soft shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <FileText className="w-4 h-4 text-ink-muted shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-ink truncate">
                    Roshan Gowda RM — Curriculum Vitae
                  </p>
                  <p className="text-[11px] font-mono text-ink-subtle truncate">
                    Roshan_Gowda_SDE_CV.pdf · Drag corner or use presets to resize
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                {!isMaximized && (
                  <div
                    className="hidden md:flex items-center border border-line-light bg-paper"
                    role="group"
                    aria-label="Preview size presets"
                  >
                    {(['compact', 'standard', 'wide'] as const).map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setPreset(size)}
                        className={`px-2.5 py-1.5 text-[11px] font-mono uppercase tracking-wide transition-colors ${
                          preset === size
                            ? 'bg-ink text-paper'
                            : 'text-ink-muted hover:text-ink hover:bg-paper-warm'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setIsMaximized((v) => !v)}
                  className="p-2 border border-line-light text-ink-muted hover:text-ink hover:bg-paper-warm transition-colors"
                  aria-label={isMaximized ? 'Restore preview window size' : 'Maximize preview window'}
                  title={isMaximized ? 'Restore' : 'Maximize'}
                >
                  {isMaximized ? (
                    <Minimize2 className="w-3.5 h-3.5" />
                  ) : (
                    <Maximize2 className="w-3.5 h-3.5" />
                  )}
                </button>

                <a
                  href={PERSONAL_INFO.resumeUrl}
                  download
                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-ink text-paper text-xs font-medium hover:bg-cobalt transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Download</span>
                </a>

                <a
                  href={PERSONAL_INFO.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 border border-line-light text-ink-muted hover:text-ink hover:bg-paper-warm transition-colors"
                  aria-label="Open resume PDF in a new tab"
                  title="Open in new tab"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 border border-line-light text-ink-muted hover:text-ink hover:bg-paper-warm transition-colors"
                  aria-label="Close resume preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* PDF Frame */}
            <div className="flex-1 bg-paper-warm p-2 sm:p-3 min-h-0">
              <iframe
                src={`${PERSONAL_INFO.resumeUrl}#toolbar=1&navpanes=0&view=FitH`}
                className="w-full h-full border border-line-light bg-white"
                title="Roshan Gowda RM Resume PDF"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
