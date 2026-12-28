'use client';

import React, { useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { Camera, Expand } from 'lucide-react';
import { JOURNEY_MILESTONES, JourneyPhoto } from '@/data/journeyData';
import JourneyLightbox from '@/components/ui/JourneyLightbox';
import { Reveal, ScrollHairline } from '@/components/ui/MotionPrimitives';

export default function JourneySection() {
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();

  // Only real, verified photographs open in the lightbox
  const availablePhotos = useMemo(
    () =>
      JOURNEY_MILESTONES.flatMap((m) => m.photos).filter((photo) => photo.available),
    []
  );

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openPhoto = (photo: JourneyPhoto) => {
    const idx = availablePhotos.findIndex((p) => p.id === photo.id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  // Scroll-linked vertical cobalt progress rail inspired by SharathGR Timeline (without snap-y / nested scroll)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.78', 'end 0.52'],
  });
  const railScaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });
  const dotY = useTransform(railScaleY, [0, 1], ['0%', '100%']);

  return (
    <section
      id="journey"
      className="relative bg-paper text-ink py-24 sm:py-32 border-t border-line-light overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 sm:pb-16">
          <div className="max-w-3xl">
            <Reveal variant="left" distance={36} duration={0.75}>
              <p className="text-xs sm:text-[13px] font-mono uppercase tracking-[0.16em] text-cobalt font-medium mb-4">
                02 — My Journey
              </p>
            </Reveal>
            <Reveal variant="mask" delay={0.1} duration={0.95} distance={42}>
              <h2 className="text-[clamp(2.4rem,5vw,4rem)] font-semibold leading-[1.06] tracking-[-0.03em] text-ink">
                From learning the fundamentals to building systems that{' '}
                <span className="font-serif italic font-normal text-cobalt">
                  solve real problems.
                </span>
              </h2>
            </Reveal>
          </div>

          <Reveal variant="up" delay={0.2} distance={32} duration={0.85}>
            <p className="max-w-md text-base sm:text-[17px] leading-[1.7] text-ink-muted">
              Verified milestones across education, industry internship, hackathons, research, and
              ongoing engineering builds. Unfilled photo slots show exact filenames inside{' '}
              <code className="font-mono text-sm text-ink bg-paper-warm px-1.5 py-0.5 border border-line-light">
                public/images/journey/
              </code>
              .
            </p>
          </Reveal>
        </div>
        <ScrollHairline className="bg-line-light" />

        {/* Vertical Timeline with Sticky Dates & Scroll-Linked Cobalt Rail */}
        <div ref={timelineRef} className="relative pt-10 sm:pt-16 pb-8">
          {/* Background track rail */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-[24%] xl:left-[23%] top-10 bottom-8 w-px bg-line-light"
          />
          <div
            aria-hidden="true"
            className="lg:hidden absolute left-3 sm:left-4 top-10 bottom-8 w-px bg-line-light"
          />

          {/* Scroll-driven cobalt fill rail (Desktop) */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: prefersReduced ? 1 : railScaleY,
              transformOrigin: '50% 0%',
            }}
            className="hidden lg:block absolute left-[24%] xl:left-[23%] top-10 bottom-8 w-[2px] -ml-[0.5px] bg-cobalt"
          />
          {/* Travelling indicator bead (Desktop) */}
          {!prefersReduced && (
            <motion.div
              aria-hidden="true"
              style={{ top: dotY }}
              className="hidden lg:block absolute left-[24%] xl:left-[23%] w-3 h-3 -ml-[5.5px] bg-cobalt border-2 border-paper pointer-events-none"
            />
          )}

          {/* Scroll-driven cobalt fill rail (Mobile/Tablet) */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: prefersReduced ? 1 : railScaleY,
              transformOrigin: '50% 0%',
            }}
            className="lg:hidden absolute left-3 sm:left-4 top-10 bottom-8 w-[2px] -ml-[0.5px] bg-cobalt"
          />

          <div className="space-y-20 sm:space-y-28">
            {JOURNEY_MILESTONES.map((milestone, mIdx) => {
              const hasThreePhotos = milestone.photos.length >= 3;

              return (
                <article
                  key={milestone.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start pl-9 sm:pl-12 lg:pl-0 relative"
                >
                  {/* Mobile timeline marker */}
                  <span
                    aria-hidden="true"
                    className="lg:hidden absolute left-[7px] sm:left-[11px] top-2 w-2.5 h-2.5 bg-cobalt border-2 border-paper"
                  />

                  {/* Sticky Date & Category Label (Desktop) */}
                  <div className="lg:col-span-3 lg:sticky lg:top-28 lg:pr-8 self-start">
                    <Reveal variant="left" distance={32} duration={0.8}>
                      <p className="text-xs font-mono uppercase tracking-[0.14em] text-cobalt font-medium mb-2">
                        {String(mIdx + 1).padStart(2, '0')} · {milestone.periodLabel}
                      </p>
                      <h3 className="font-serif text-3xl sm:text-4xl lg:text-[2.35rem] leading-[1.08] text-ink">
                        {milestone.date}
                      </h3>
                    </Reveal>
                  </div>

                  {/* Milestone Content & Photo Grid */}
                  <div className="lg:col-span-9 lg:pl-8 space-y-7">
                    <Reveal variant="up" delay={0.08} distance={34} duration={0.85}>
                      <div className="space-y-3">
                        <h4 className="text-2xl sm:text-3xl lg:text-[2rem] font-semibold tracking-tight text-ink leading-[1.18]">
                          {milestone.title}
                        </h4>
                        <p className="text-sm sm:text-base font-mono text-ink-subtle">
                          {milestone.subtitle}
                        </p>
                        <p className="text-base sm:text-[18px] leading-[1.72] text-ink-muted max-w-3xl pt-1">
                          {milestone.description}
                        </p>
                      </div>
                    </Reveal>

                    <ul className="space-y-2.5 max-w-3xl">
                      {milestone.highlights.map((item, hIdx) => (
                        <Reveal
                          key={hIdx}
                          as="li"
                          variant="up"
                          delay={0.14 + hIdx * 0.08}
                          distance={24}
                          duration={0.75}
                          className="flex items-baseline gap-3.5 text-[15px] sm:text-base leading-relaxed text-ink-muted"
                        >
                          <span className="font-mono text-xs text-cobalt font-medium shrink-0">
                            0{hIdx + 1}
                          </span>
                          <span>{item}</span>
                        </Reveal>
                      ))}
                    </ul>

                    {/* Photo Gallery / Clean Editorial Upload Slots */}
                    <div
                      className={`grid gap-5 pt-2 ${
                        hasThreePhotos
                          ? 'grid-cols-1 sm:grid-cols-2'
                          : 'grid-cols-1 sm:grid-cols-2'
                      }`}
                    >
                      {milestone.photos.map((photo, pIdx) => {
                        const spanWide = hasThreePhotos && photo.aspect === 'wide';

                        return (
                          <Reveal
                            key={photo.id}
                            variant="plate"
                            delay={0.12 + pIdx * 0.1}
                            distance={36}
                            duration={0.85}
                            className={spanWide ? 'sm:col-span-2' : ''}
                          >
                            {photo.available ? (
                              <figure className="group border border-line-light bg-white p-3 h-full flex flex-col">
                                <button
                                  type="button"
                                  onClick={() => openPhoto(photo)}
                                  className={`relative block w-full overflow-hidden bg-paper-soft focus-visible:outline-2 focus-visible:outline-cobalt ${
                                    spanWide
                                      ? 'aspect-[3/2]'
                                      : photo.fit === 'contain'
                                      ? 'aspect-[1024/723] bg-white'
                                      : 'aspect-[4/3]'
                                  }`}
                                  aria-label={`View larger image: ${photo.alt}`}
                                >
                                  <Image
                                    src={photo.src}
                                    alt={photo.alt}
                                    fill
                                    sizes={
                                      spanWide
                                        ? '(max-width: 1024px) 100vw, 900px'
                                        : '(max-width: 640px) 100vw, 440px'
                                    }
                                    className={`transition-transform duration-500 ease-editorial group-hover:scale-[1.03] ${
                                      photo.fit === 'contain'
                                        ? 'object-contain'
                                        : 'object-cover object-top'
                                    }`}
                                  />
                                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-ink/85 text-paper text-xs font-mono opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                                    <Expand className="w-3.5 h-3.5" />
                                    <span>View</span>
                                  </span>
                                </button>
                                <figcaption className="mt-3 pt-3 border-t border-line-light flex flex-wrap items-center justify-between gap-2 text-xs sm:text-[13px] font-mono text-ink-subtle">
                                  <span>{photo.caption}</span>
                                  {photo.source && (
                                    photo.sourceUrl ? (
                                      <a
                                        href={photo.sourceUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-cobalt hover:underline underline-offset-2 shrink-0"
                                      >
                                        {photo.source}
                                      </a>
                                    ) : (
                                      <span className="shrink-0">{photo.source}</span>
                                    )
                                  )}
                                </figcaption>
                              </figure>
                            ) : (
                              <div
                                className={`border border-dashed border-line-light bg-paper-warm/70 p-6 flex flex-col items-center justify-center text-center ${
                                  spanWide ? 'aspect-[16/9]' : 'aspect-[4/3]'
                                }`}
                              >
                                <Camera
                                  className="w-6 h-6 text-ink-subtle mb-3"
                                  strokeWidth={1.5}
                                />
                                <p className="text-xs font-mono uppercase tracking-[0.14em] text-cobalt font-medium">
                                  Photo Slot Ready
                                </p>
                                <p className="text-sm text-ink font-medium mt-1.5">
                                  {photo.alt}
                                </p>
                                <p className="text-xs font-mono text-ink-subtle mt-2 break-all max-w-xs">
                                  public/images/journey/{photo.filename}
                                </p>
                              </div>
                            )}
                          </Reveal>
                        );
                      })}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox for real journey photographs */}
      <JourneyLightbox
        photos={availablePhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </section>
  );
}
