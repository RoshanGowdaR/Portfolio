'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Download, FileText } from 'lucide-react';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  pdfUrl?: string;
  verificationLink?: string;
  organization: string;
  date: string;
}

export default function CertificateModal({
  isOpen,
  onClose,
  title,
  pdfUrl,
  verificationLink,
  organization,
  date,
}: CertificateModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl glass-panel border border-cyan-500/20 shadow-2xl bg-slate-950/90 overflow-hidden"
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between p-4 md:p-6 border-b border-white/10 bg-slate-900/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-semibold text-slate-100">{title}</h3>
                <p className="text-xs md:text-sm text-slate-400">
                  {organization} • {date}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {pdfUrl && (
                <a
                  href={pdfUrl}
                  download
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors border border-white/10"
                  title="Download Document"
                >
                  <Download className="w-4 h-4" />
                </a>
              )}
              {verificationLink && (
                <a
                  href={verificationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 transition-colors border border-cyan-500/20"
                  title="Verify Online"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
              <button
                onClick={onClose}
                className="p-2 rounded-lg bg-white/5 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition-colors border border-white/10"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Body / PDF or Preview */}
          <div className="flex-1 overflow-auto p-4 bg-slate-950/60 min-h-[450px] flex items-center justify-center">
            {pdfUrl ? (
              <iframe
                src={`${pdfUrl}#toolbar=0&view=FitH`}
                className="w-full h-full min-h-[550px] rounded-xl border border-white/5"
                title={title}
              />
            ) : (
              <div className="text-center p-8 text-slate-400">
                <p className="mb-4">Verification available through external publication link.</p>
                {verificationLink && (
                  <a
                    href={verificationLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/30"
                  >
                    Open Publication <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
