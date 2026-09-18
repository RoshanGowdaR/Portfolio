'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ExternalLink, Award, Maximize2, Minimize2 } from 'lucide-react';
import { CertificateItem } from '@/data/portfolioData';

interface CertificateViewerModalProps {
  certificate: CertificateItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function CertificateViewerModal({
  certificate,
  isOpen,
  onClose,
}: CertificateViewerModalProps) {
  const [isMaximized, setIsMaximized] = useState(false);

  if (!isOpen || !certificate) return null;

  const isImage = certificate.fileUrl.endsWith('.jpeg') || certificate.fileUrl.endsWith('.jpg') || certificate.fileUrl.endsWith('.png');

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          className={`relative flex flex-col rounded-2xl hud-panel border border-white/15 bg-slate-950/98 shadow-2xl transition-all duration-200 overflow-hidden ${
            isMaximized
              ? 'w-full h-full max-w-none max-h-none rounded-none'
              : 'w-[92vw] max-w-4xl h-[88vh]'
          }`}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/10 bg-slate-900/80 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-slate-300">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-bold text-white flex items-center gap-2">
                  <span>{certificate.title}</span>
                  <span className="hidden sm:inline-flex px-2 py-0.5 rounded text-[10px] font-mono bg-white/[0.05] text-slate-300 border border-white/10">
                    {certificate.category}
                  </span>
                </h3>
                <p className="text-[10px] text-slate-400 font-mono">
                  {certificate.issuer} • {certificate.date}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsMaximized(!isMaximized)}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors"
                title={isMaximized ? 'Restore' : 'Maximize'}
                aria-label="Toggle full screen"
              >
                {isMaximized ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              </button>

              <a
                href={certificate.fileUrl}
                download
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-400 hover:bg-emerald-300 text-slate-950 shadow-sm active:scale-95 transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Download</span>
              </a>

              <a
                href={certificate.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors"
                title="Open in new tab"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <button
                onClick={onClose}
                className="p-2 rounded-lg bg-white/5 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 border border-white/10 transition-colors"
                aria-label="Close viewer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Body Viewer */}
          <div className="flex-1 w-full bg-slate-900/60 p-2 sm:p-3 overflow-hidden flex items-center justify-center">
            {isImage ? (
              <div className="relative w-full h-full flex items-center justify-center p-2">
                <img
                  src={certificate.fileUrl}
                  alt={certificate.title}
                  className="max-w-full max-h-full object-contain rounded-xl border border-white/10 shadow-lg"
                />
              </div>
            ) : (
              <iframe
                src={`${certificate.fileUrl}#toolbar=1&navpanes=0&view=FitH`}
                className="w-full h-full rounded-xl border border-white/10 shadow-inner bg-slate-950"
                title={certificate.title}
              />
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
