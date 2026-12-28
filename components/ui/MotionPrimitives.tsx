'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

/** Smooth, expressive editorial deceleration curve (clearly readable glide). */
export const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

const SCROLL_SPRING = { stiffness: 120, damping: 24, restDelta: 0.001 } as const;

/**
 * Top hairline scroll progress bar driven continuously by page scroll position.
 */
export function ScrollProgressBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[3px] z-50 pointer-events-none bg-transparent"
      aria-hidden="true"
    >
      <motion.div
        style={{
          scaleX: prefersReduced ? scrollYProgress : scaleX,
          transformOrigin: '0% 50%',
        }}
        className="h-full w-full bg-cobalt"
      />
    </div>
  );
}

/**
 * Tracks viewport entry clearly inside the visible screen (86% down viewport)
 * so visitors actually see the animation unfold rather than finishing off-screen.
 * Also safely guarantees any element scrolled past (rect.bottom < 0) is revealed.
 * When `replay` is true, elements gracefully reset when scrolled well below the fold.
 */
function useScrollVisibility(
  ref: React.RefObject<HTMLElement | null>,
  {
    triggerRatio = 0.86,
    replay = false,
  }: { triggerRatio?: number; replay?: boolean } = {}
) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const evaluate = () => {
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      // Already scrolled past or clearly inside visible viewport zone
      if (rect.top <= vh * triggerRatio || rect.bottom <= 0) {
        setVisible(true);
      } else if (replay && rect.top > vh * 1.08) {
        setVisible(false);
      }
    };

    evaluate();

    window.addEventListener('scroll', evaluate, { passive: true });
    window.addEventListener('resize', evaluate, { passive: true });
    return () => {
      window.removeEventListener('scroll', evaluate);
      window.removeEventListener('resize', evaluate);
    };
  }, [ref, triggerRatio, replay]);

  return visible;
}

type RevealVariant = 'up' | 'left' | 'right' | 'plate' | 'mask';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  variant?: RevealVariant;
  as?: 'div' | 'article' | 'header' | 'p' | 'h2' | 'h3' | 'li' | 'figure';
  distance?: number;
  replay?: boolean;
  triggerRatio?: number;
}

/**
 * Noticeable editorial scroll reveal with distinct directions, scale plates,
 * and optional masked text rise. Fully respects prefers-reduced-motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.85,
  variant = 'up',
  as = 'div',
  distance = 44,
  replay = false,
  triggerRatio = 0.86,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const visible = useScrollVisibility(ref, { triggerRatio, replay });
  const prefersReduced = useReducedMotion();

  if (variant === 'mask') {
    const hiddenMask = prefersReduced
      ? { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }
      : { opacity: 0, y: Math.min(distance, 42), clipPath: 'inset(0% 0% 100% 0%)' };
    const shownMask = { opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' };

    return (
      <div ref={ref} className={className}>
        <motion.div
          initial={hiddenMask}
          animate={visible || prefersReduced ? shownMask : hiddenMask}
          transition={{
            duration: prefersReduced ? 0 : duration,
            delay: prefersReduced ? 0 : delay,
            ease: EDITORIAL_EASE,
          }}
          style={{ willChange: visible ? 'auto' : 'transform, opacity, clip-path' }}
        >
          {children}
        </motion.div>
      </div>
    );
  }

  const hiddenState = (() => {
    if (prefersReduced) {
      return { opacity: 1, x: 0, y: 0, scale: 1 };
    }
    switch (variant) {
      case 'left':
        return { opacity: 0, x: -distance, y: 0, scale: 1 };
      case 'right':
        return { opacity: 0, x: distance, y: 0, scale: 1 };
      case 'plate':
        return { opacity: 0, x: 0, y: distance + 12, scale: 0.93 };
      case 'up':
      default:
        return { opacity: 0, x: 0, y: distance, scale: 1 };
    }
  })();

  const visibleState = { opacity: 1, x: 0, y: 0, scale: 1 };
  const MotionTag = motion[as] as typeof motion.div;

  return (
    <MotionTag
      ref={ref}
      initial={hiddenState}
      animate={visible || prefersReduced ? visibleState : hiddenState}
      transition={{
        duration: prefersReduced ? 0 : duration,
        delay: prefersReduced ? 0 : delay,
        ease: EDITORIAL_EASE,
        opacity: {
          duration: prefersReduced ? 0 : duration * 0.85,
          delay: prefersReduced ? 0 : delay,
          ease: [0.25, 0.1, 0.25, 1],
        },
      }}
      style={{ willChange: visible ? 'auto' : 'transform, opacity' }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

interface ParallaxDriftProps {
  children: React.ReactNode;
  className?: string;
  offsetY?: [number, number];
  offsetX?: [number, number];
  scaleRange?: [number, number, number];
}

/**
 * Noticeable spring-smoothed scroll-linked parallax + optional scale tied
 * continuously to the element's progress through the viewport.
 */
export function ParallaxDrift({
  children,
  className,
  offsetY = [56, -56],
  offsetX,
  scaleRange,
}: ParallaxDriftProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, SCROLL_SPRING);
  const y = useTransform(smoothProgress, [0, 1], offsetY);
  const x = useTransform(smoothProgress, [0, 1], offsetX ?? [0, 0]);
  const scale = useTransform(
    smoothProgress,
    [0, 0.45, 1],
    scaleRange ?? [1, 1, 1]
  );

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={{
          y: prefersReduced ? 0 : y,
          x: prefersReduced ? 0 : offsetX ? x : 0,
          scale: prefersReduced ? 1 : scaleRange ? scale : 1,
          willChange: prefersReduced ? 'auto' : 'transform',
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Continuous scroll-driven horizontal hairline rule whose scaleX tracks actual
 * scroll progress as the divider crosses the viewport.
 */
export function ScrollHairline({
  className = 'bg-line-light',
}: {
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.95', 'end 0.35'],
  });
  const scaleX = useSpring(scrollYProgress, SCROLL_SPRING);

  return (
    <div
      ref={ref}
      className="overflow-hidden w-full h-px bg-transparent relative"
      aria-hidden="true"
    >
      <motion.div
        style={{
          scaleX: prefersReduced ? 1 : scaleX,
          transformOrigin: '0% 50%',
        }}
        className={`w-full h-full ${className}`}
      />
    </div>
  );
}

/**
 * Scroll-driven vertical timeline rail used in the Experience section.
 */
export function ScrollTimelineRail({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.82', 'end 0.55'],
  });
  const scaleY = useSpring(scrollYProgress, SCROLL_SPRING);

  return (
    <div ref={ref} className={`relative ${className}`}>
      <div
        className="hidden sm:block absolute left-0 top-0 bottom-0 w-px bg-line-light"
        aria-hidden="true"
      />
      <motion.div
        aria-hidden="true"
        style={{
          scaleY: prefersReduced ? 1 : scaleY,
          transformOrigin: '50% 0%',
        }}
        className="hidden sm:block absolute left-0 top-0 bottom-0 w-[2px] -ml-[0.5px] bg-cobalt"
      />
      {children}
    </div>
  );
}

/** Keep legacy alias for convenience */
export const HairlineRule = ScrollHairline;
