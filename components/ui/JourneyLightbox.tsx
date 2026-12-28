'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { JourneyPhoto } from '@/data/journeyData';

interface JourneyLightboxProps {
  photos: JourneyPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export default function JourneyLightbox({
  photos,
  activeIndex,
  onClose,
  onNavigate,
}: JourneyLightboxProps) {
  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && photos.length > 1) {
        onNavigate((activeIndex + 1) % photos.length);
      }
      if (e.key === 'ArrowLeft' && photos.length > 1) {
        onNavigate((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, photos.length, onClose, onNavigate]);

  const photo = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <AnimatePresence>
      {isOpen && photo && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={photo.alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-ink/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8"
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-chalk-soft">
              {activeIndex + 1} / {photos.length} · {photo.filename}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="p-2.5 border border-line-dark text-chalk hover:bg-ink-soft transition-colors"
              aria-label="Close image lightbox"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main Image */}
          <div
            className="relative flex-1 max-w-5xl w-full mx-auto my-6 flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {photos.length > 1 && (
              <button
                type="button"
                onClick={() => onNavigate((activeIndex - 1 + photos.length) % photos.length)}
                className="absolute left-0 sm:-left-14 z-10 p-3 border border-line-dark bg-ink/80 text-chalk hover:border-chalk transition-colors"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full h-[62vh] sm:h-[70vh] bg-ink-soft border border-line-dark overflow-hidden"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 1200px) 95vw, 1024px"
                className="object-contain"
              />
            </motion.div>

            {photos.length > 1 && (
              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % photos.length)}
                className="absolute right-0 sm:-right-14 z-10 p-3 border border-line-dark bg-ink/80 text-chalk hover:border-chalk transition-colors"
                aria-label="Next photo"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Caption */}
          <div
            className="max-w-3xl mx-auto text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-sm sm:text-base text-chalk">{photo.caption}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
