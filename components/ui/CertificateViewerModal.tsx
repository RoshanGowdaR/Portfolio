'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ExternalLink, Maximize2, Minimize2, Award } from 'lucide-react';
import { CertificateItem } from '@/data/portfolioData';

interface CertificateViewerModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export default function CertificateViewerModal({
  certificate,
  onClose,
}: CertificateViewerModalProps) {
  const [isMaximized, setIsMaximized] = useState(false);

  useEffect(() => {
    if (!certificate) return;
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
  }, [certificate, onClose]);

  const isImage = certificate
    ? /\.(jpe?g|png|webp)$/i.test(certificate.fileUrl)
    : false;

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={certificate.title}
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
            className={`relative flex flex-col bg-paper border border-line-light shadow-2xl overflow-hidden transition-all duration-200 ${
              isMaximized
                ? 'w-full h-full max-w-none max-h-none'
                : 'w-[94vw] max-w-4xl h-[86vh]'
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-line-light bg-paper-soft shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <Award className="w-4 h-4 text-cobalt shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-ink truncate">{certificate.title}</p>
                  <p className="text-[11px] font-mono text-ink-subtle truncate">
                    {certificate.issuer} · {certificate.date}
                    {certificate.certificateId ? ` · ID ${certificate.certificateId}` : ''}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsMaximized((v) => !v)}
                  className="p-2 border border-line-light text-ink-muted hover:text-ink hover:bg-paper-warm transition-colors"
                  aria-label={isMaximized ? 'Restore window size' : 'Maximize window'}
                >
                  {isMaximized ? (
                    <Minimize2 className="w-3.5 h-3.5" />
                  ) : (
                    <Maximize2 className="w-3.5 h-3.5" />
                  )}
                </button>

                <a
                  href={certificate.fileUrl}
                  download
                  className="inline-flex items-center gap-1.5 px-3 py-2 bg-ink text-paper text-xs font-medium hover:bg-cobalt transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Download</span>
                </a>

                <a
                  href={certificate.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 border border-line-light text-ink-muted hover:text-ink hover:bg-paper-warm transition-colors"
                  aria-label="Open certificate in new tab"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 border border-line-light text-ink-muted hover:text-ink hover:bg-paper-warm transition-colors"
                  aria-label="Close certificate preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 bg-paper-warm p-2 sm:p-4 min-h-0 flex items-center justify-center">
              {isImage ? (
                <img
                  src={certificate.fileUrl}
                  alt={certificate.title}
                  className="max-w-full max-h-full object-contain border border-line-light bg-white"
                />
              ) : (
                <iframe
                  src={`${certificate.fileUrl}#toolbar=1&navpanes=0&view=FitH`}
                  className="w-full h-full border border-line-light bg-white"
                  title={certificate.title}
                />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
