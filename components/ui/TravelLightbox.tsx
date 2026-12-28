'use client';

import React, { useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { TravelPhoto } from '@/data/travelData';

export interface TravelLightboxItem extends TravelPhoto {
  destinationName: string;
}

interface TravelLightboxProps {
  items: TravelLightboxItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export default function TravelLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: TravelLightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && items.length > 1) {
        onNavigate((activeIndex + 1) % items.length);
      }
      if (e.key === 'ArrowLeft' && items.length > 1) {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  const item = activeIndex !== null ? items[activeIndex] : null;

  return (
    <AnimatePresence>
      {isOpen && item && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-ink/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8"
        >
          <div
            className="flex items-center justify-between gap-4 max-w-6xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-xs font-mono uppercase tracking-[0.14em] text-chalk-soft truncate">
              {activeIndex + 1} / {items.length} · {item.destinationName}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="p-2.5 border border-line-dark text-chalk hover:bg-ink-soft transition-colors"
              aria-label="Close travel photo lightbox"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="relative flex-1 max-w-5xl w-full mx-auto my-6 flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {items.length > 1 && (
              <button
                type="button"
                onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
                className="absolute left-0 sm:-left-14 z-10 p-3 border border-line-dark bg-ink/80 text-chalk hover:border-chalk transition-colors"
                aria-label="Previous travel photograph"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full h-[62vh] sm:h-[70vh] bg-ink-soft border border-line-dark overflow-hidden"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 1200px) 95vw, 1024px"
                className="object-contain"
              />
            </motion.div>

            {items.length > 1 && (
              <button
                type="button"
                onClick={() => onNavigate((activeIndex + 1) % items.length)}
                className="absolute right-0 sm:-right-14 z-10 p-3 border border-line-dark bg-ink/80 text-chalk hover:border-chalk transition-colors"
                aria-label="Next travel photograph"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          <div
            className="max-w-3xl mx-auto text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-sm sm:text-base text-chalk">{item.caption}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
