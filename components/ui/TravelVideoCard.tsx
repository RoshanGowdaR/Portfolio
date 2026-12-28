'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Film, Play, ExternalLink } from 'lucide-react';
import { TravelVideo } from '@/data/travelData';

function toEmbedUrl(sourceType: 'youtube' | 'vimeo', rawUrl: string): string | null {
  try {
    const url = new URL(rawUrl);
    if (sourceType === 'youtube') {
      if (url.hostname.includes('youtu.be')) {
        const id = url.pathname.replace('/', '');
        return id ? `https://www.youtube-nocookie.com/embed/${id}?rel=0` : null;
      }
      const v = url.searchParams.get('v');
      if (v) return `https://www.youtube-nocookie.com/embed/${v}?rel=0`;
      if (url.pathname.includes('/embed/')) return rawUrl;
    }
    if (sourceType === 'vimeo') {
      const id = url.pathname.split('/').filter(Boolean).pop();
      if (id && /^\d+$/.test(id)) return `https://player.vimeo.com/video/${id}`;
    }
  } catch {
    return null;
  }
  return null;
}

export default function TravelVideoCard({ video }: { video: TravelVideo }) {
  const [embedActive, setEmbedActive] = useState(false);

  const aspectClass =
    video.aspect === 'vertical' ? 'aspect-[9/16] max-w-sm mx-auto' : 'aspect-video';

  if (!video.available || !video.src) {
    return (
      <div className="border border-dashed border-line-light bg-paper-warm/70 p-6 sm:p-8 flex flex-col justify-between">
        <div className={`w-full ${aspectClass} border border-line-light bg-paper flex flex-col items-center justify-center text-center p-6`}>
          <Film className="w-7 h-7 text-ink-subtle mb-3" strokeWidth={1.5} />
          <p className="text-xs font-mono uppercase tracking-[0.14em] text-cobalt font-medium">
            {video.sourceType === 'local'
              ? 'Local Video Slot Ready (MP4 / WebM)'
              : `External Video Slot Ready (${video.sourceType.toUpperCase()})`}
          </p>
          <p className="text-base font-medium text-ink mt-2">{video.title}</p>
          <p className="text-xs font-mono text-ink-subtle mt-2 max-w-md leading-relaxed">
            {video.sourceType === 'local' && video.filename
              ? `public/videos/travel/${video.filename}`
              : 'Configure YouTube or Vimeo URL in data/travelData.ts'}
          </p>
        </div>
        <p className="text-sm leading-relaxed text-ink-muted mt-4">{video.description}</p>
      </div>
    );
  }

  if (video.sourceType === 'local') {
    return (
      <figure className="border border-line-light bg-white p-3 sm:p-4">
        <div className={`relative w-full ${aspectClass} bg-ink overflow-hidden`}>
          <video
            controls
            preload="none"
            playsInline
            poster={video.posterAvailable ? video.poster : undefined}
            className="w-full h-full object-cover"
            aria-label={video.title}
          >
            <source
              src={video.src}
              type={video.src.endsWith('.webm') ? 'video/webm' : 'video/mp4'}
            />
            Your browser does not support HTML5 video playback.
          </video>
        </div>
        <figcaption className="mt-3 pt-3 border-t border-line-light">
          <p className="text-base font-medium text-ink">{video.title}</p>
          <p className="text-sm text-ink-muted mt-1 leading-relaxed">{video.description}</p>
        </figcaption>
      </figure>
    );
  }

  const embedUrl = toEmbedUrl(video.sourceType, video.src);

  return (
    <figure className="border border-line-light bg-white p-3 sm:p-4">
      <div className={`relative w-full ${aspectClass} bg-ink overflow-hidden`}>
        {embedActive && embedUrl ? (
          <iframe
            src={embedUrl}
            title={video.title}
            allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
            loading="lazy"
            className="w-full h-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setEmbedActive(true)}
            className="group relative w-full h-full flex items-center justify-center bg-ink text-chalk focus-visible:outline-2 focus-visible:outline-cobalt"
            aria-label={`Load and play ${video.title}`}
          >
            {video.posterAvailable && video.poster && (
              <Image
                src={video.poster}
                alt={video.title}
                fill
                sizes="(max-width: 1024px) 100vw, 720px"
                className="object-cover opacity-80 group-hover:scale-[1.03] transition-transform duration-500"
              />
            )}
            <span className="relative z-10 inline-flex items-center gap-2.5 px-5 py-3 bg-paper text-ink text-xs font-mono uppercase tracking-[0.12em] font-medium group-hover:bg-cobalt group-hover:text-paper transition-colors">
              <Play className="w-4 h-4 fill-current" />
              <span>Play Video</span>
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 pt-3 border-t border-line-light flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-base font-medium text-ink">{video.title}</p>
          <p className="text-sm text-ink-muted mt-1 leading-relaxed">{video.description}</p>
        </div>
        <a
          href={video.src}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-[0.12em] text-cobalt hover:underline shrink-0"
        >
          <span>Open</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </figcaption>
    </figure>
  );
}
