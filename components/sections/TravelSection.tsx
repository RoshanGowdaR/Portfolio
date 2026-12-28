'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import { Camera, Compass, Expand, MapPin } from 'lucide-react';
import {
  TRAVEL_DESTINATIONS,
  STANDALONE_TRAVEL_VIDEOS,
  TravelPhoto,
} from '@/data/travelData';
import TravelLightbox, { TravelLightboxItem } from '@/components/ui/TravelLightbox';
import TravelVideoCard from '@/components/ui/TravelVideoCard';
import { ParallaxDrift, Reveal, ScrollHairline } from '@/components/ui/MotionPrimitives';

export default function TravelSection() {
  const availablePhotos = useMemo<TravelLightboxItem[]>(
    () =>
      TRAVEL_DESTINATIONS.flatMap((dest) =>
        dest.photos
          .filter((photo) => photo.available)
          .map((photo) => ({ ...photo, destinationName: dest.name }))
      ),
    []
  );

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openPhoto = (photo: TravelPhoto) => {
    const idx = availablePhotos.findIndex((item) => item.id === photo.id);
    if (idx !== -1) setLightboxIndex(idx);
  };

  return (
    <section
      id="hobbies"
      className="relative bg-paper text-ink py-24 sm:py-32 border-t border-line-light overflow-x-clip"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 sm:pb-16">
          <div className="max-w-3xl">
            <Reveal variant="left" distance={36} duration={0.75}>
              <p className="text-xs sm:text-[13px] font-mono uppercase tracking-[0.16em] text-cobalt font-medium mb-4 inline-flex items-center gap-2">
                <Compass className="w-4 h-4" />
                <span>07 — Hobbies & Travel</span>
              </p>
            </Reveal>
            <Reveal variant="mask" delay={0.1} duration={0.95} distance={42}>
              <h2 className="text-[clamp(2.4rem,5vw,4.1rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">
                Beyond the Build
              </h2>
            </Reveal>
            <Reveal variant="up" delay={0.18} distance={26} duration={0.8}>
              <p className="font-serif italic text-3xl sm:text-4xl text-cobalt mt-2 leading-tight">
                Places, people &amp; experiences.
              </p>
            </Reveal>
          </div>

          <Reveal variant="up" delay={0.22} distance={30} duration={0.85}>
            <p className="max-w-md text-base sm:text-[17px] leading-[1.7] text-ink-muted">
              Outside engineering, I enjoy exploring new places, discovering different
              environments, and capturing moments along the way. Personal travel photos and
              videos will be added inside{' '}
              <code className="font-mono text-sm text-ink bg-paper-warm px-1.5 py-0.5 border border-line-light">
                public/images/travel/
              </code>{' '}
              and{' '}
              <code className="font-mono text-sm text-ink bg-paper-warm px-1.5 py-0.5 border border-line-light">
                public/videos/travel/
              </code>
              .
            </p>
          </Reveal>
        </div>
        <ScrollHairline className="bg-line-light" />

        {/* Editorial Destination Spreads */}
        <div className="divide-y divide-line-light">
          {TRAVEL_DESTINATIONS.map((dest, dIdx) => {
            const isAsymmetric = dest.photos.length >= 3;

            return (
              <article key={dest.id} className="py-16 sm:py-24">
                {/* Destination Header */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-10 sm:mb-12">
                  <div className="lg:col-span-7 flex items-baseline gap-5">
                    <ParallaxDrift offsetY={[30, -30]}>
                      <span
                        className="font-mono text-5xl sm:text-6xl font-normal text-line-light select-none block"
                        aria-hidden="true"
                      >
                        {dest.index}
                      </span>
                    </ParallaxDrift>
                    <div>
                      <Reveal variant="up" delay={0.05} distance={24} duration={0.75}>
                        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-[13px] font-mono uppercase tracking-[0.12em] text-ink-subtle mb-2">
                          <span className="inline-flex items-center gap-1.5 text-cobalt font-medium">
                            <MapPin className="w-3.5 h-3.5" />
                            <span>
                              {dest.location} · {dest.country}
                            </span>
                          </span>
                          <span>/</span>
                          <span>{dest.date}</span>
                        </div>
                      </Reveal>
                      <Reveal variant="mask" delay={0.12} duration={0.85} distance={36}>
                        <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-ink leading-[1.12]">
                          {dest.name}
                        </h3>
                      </Reveal>
                    </div>
                  </div>

                  <Reveal variant="up" delay={0.18} distance={26} duration={0.8} className="lg:col-span-5">
                    <p className="text-base leading-[1.7] text-ink-muted">{dest.description}</p>
                  </Reveal>
                </div>

                {/* Asymmetric Travel Photo Grid */}
                <div
                  className={`grid gap-6 ${
                    isAsymmetric
                      ? 'grid-cols-1 md:grid-cols-12'
                      : 'grid-cols-1 sm:grid-cols-2'
                  }`}
                >
                  {dest.photos.map((photo, pIdx) => {
                    const isWideLead = isAsymmetric && pIdx === 0;
                    const aspectClass =
                      photo.aspect === 'portrait'
                        ? 'aspect-[3/4]'
                        : isWideLead
                        ? 'aspect-[16/10]'
                        : 'aspect-[4/3]';

                    return (
                      <Reveal
                        key={photo.id}
                        variant="plate"
                        delay={0.08 + pIdx * 0.09}
                        distance={36}
                        duration={0.85}
                        className={
                          isAsymmetric
                            ? isWideLead
                              ? 'md:col-span-7'
                              : 'md:col-span-5'
                            : ''
                        }
                      >
                        <ParallaxDrift
                          offsetY={dIdx % 2 === 0 ? [18, -18] : [14, -14]}
                        >
                          {photo.available ? (
                            <figure className="group border border-line-light bg-white p-3">
                              <button
                                type="button"
                                onClick={() => openPhoto(photo)}
                                className={`relative block w-full overflow-hidden bg-paper-soft focus-visible:outline-2 focus-visible:outline-cobalt ${aspectClass}`}
                                aria-label={`View larger photo: ${photo.alt}`}
                              >
                                <Image
                                  src={photo.src}
                                  alt={photo.alt}
                                  fill
                                  sizes={
                                    isWideLead
                                      ? '(max-width: 768px) 100vw, 760px'
                                      : '(max-width: 768px) 100vw, 540px'
                                  }
                                  className="object-cover transition-transform duration-700 ease-editorial group-hover:scale-[1.04]"
                                />
                                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-ink/85 text-paper text-xs font-mono opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity">
                                  <Expand className="w-3.5 h-3.5" />
                                  <span>View</span>
                                </span>
                              </button>
                              <figcaption className="mt-3 pt-3 border-t border-line-light text-xs sm:text-[13px] font-mono text-ink-subtle">
                                {photo.caption}
                              </figcaption>
                            </figure>
                          ) : (
                            <div
                              className={`border border-dashed border-line-light bg-paper-warm/70 p-6 sm:p-8 flex flex-col items-center justify-center text-center ${aspectClass}`}
                            >
                              <Camera
                                className="w-6 h-6 text-ink-subtle mb-3"
                                strokeWidth={1.5}
                              />
                              <p className="text-xs font-mono uppercase tracking-[0.14em] text-cobalt font-medium">
                                Travel Photo Slot Ready
                              </p>
                              <p className="text-sm sm:text-base text-ink font-medium mt-1.5 max-w-sm">
                                {photo.alt}
                              </p>
                              <p className="text-xs font-mono text-ink-subtle mt-2 break-all max-w-xs">
                                public/images/travel/{photo.filename}
                              </p>
                            </div>
                          )}
                        </ParallaxDrift>
                      </Reveal>
                    );
                  })}
                </div>

                {/* Destination Videos */}
                {dest.videos.length > 0 && (
                  <div className="mt-10 pt-8 border-t border-line-light space-y-5">
                    <p className="text-xs font-mono uppercase tracking-[0.14em] text-cobalt font-medium">
                      Travel Clips &amp; Videos
                    </p>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {dest.videos.map((video) => (
                        <Reveal key={video.id} variant="up" delay={0.1} distance={28} duration={0.8}>
                          <TravelVideoCard video={video} />
                        </Reveal>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        {/* External Travel Highlight Reel Slot */}
        {STANDALONE_TRAVEL_VIDEOS.length > 0 && (
          <div className="pt-14 sm:pt-16">
            <ScrollHairline className="bg-line-light mb-12" />
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <Reveal variant="up" distance={22}>
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.14em] text-cobalt font-medium mb-2">
                    Video Journal
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-ink">
                    Long-form &amp; hosted reels
                  </h3>
                </div>
              </Reveal>
              <Reveal variant="up" delay={0.1} distance={18}>
                <p className="text-sm font-mono text-ink-subtle max-w-md">
                  Supports local MP4/WebM clips plus click-to-load YouTube and Vimeo links.
                </p>
              </Reveal>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {STANDALONE_TRAVEL_VIDEOS.map((video) => (
                <Reveal key={video.id} variant="up" delay={0.12} distance={30} duration={0.85}>
                  <TravelVideoCard video={video} />
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox for real travel photographs */}
      <TravelLightbox
        items={availablePhotos}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(next) => setLightboxIndex(next)}
      />
    </section>
  );
}
