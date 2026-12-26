'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';

export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Top hairline scroll progress bar driven continuously by page scroll position.
 */
export function ScrollProgressBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none bg-transparent"
      aria-hidden="true"
    >
      <motion.div
        style={{ scaleX: prefersReduced ? scrollYProgress : scaleX, transformOrigin: '0% 50%' }}
        className="h-full w-full bg-cobalt"
      />
    </div>
  );
}

/**
 * Hook that triggers reveal when an element enters the viewport OR has already
 * been scrolled past (prevents elements staying stuck invisible on fast jumps
 * or anchor navigation).
 */
function useRevealOnScroll(ref: React.RefObject<HTMLElement | null>, threshold = 0.08) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (revealed) return;
    const node = ref.current;
    if (!node) return;

    const checkPosition = () => {
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      // Reveal when entering viewport or already scrolled past above fold
      if (rect.top <= vh * 0.96) {
        setRevealed(true);
        return true;
      }
      return false;
    };

    if (checkPosition()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight * 0.96) {
            setRevealed(true);
            observer.disconnect();
            return;
          }
        }
      },
      { threshold, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(node);

    const onScrollOrResize = () => {
      if (checkPosition()) {
        observer.disconnect();
      }
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [ref, revealed, threshold]);

  return revealed;
}

type RevealVariant = 'up' | 'left' | 'right' | 'plate';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  variant?: RevealVariant;
  as?: 'div' | 'article' | 'header' | 'p' | 'h2' | 'h3' | 'li' | 'figure';
  distance?: number;
}

/**
 * Editorial scroll-triggered reveal with guaranteed fast-scroll safety and
 * reduced-motion support (never leaves content hidden).
 */
export function Reveal({
  children,
  className,
  delay = 0,
  duration = 0.65,
  variant = 'up',
  as = 'div',
  distance = 28,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const revealed = useRevealOnScroll(ref);
  const prefersReduced = useReducedMotion();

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
        return { opacity: 0, x: 0, y: distance + 6, scale: 0.975 };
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
      animate={revealed || prefersReduced ? visibleState : hiddenState}
      transition={{
        duration: prefersReduced ? 0 : duration,
        delay: prefersReduced ? 0 : delay,
        ease: EDITORIAL_EASE,
        opacity: {
          duration: prefersReduced ? 0 : Math.min(duration * 0.72, 0.48),
          delay: prefersReduced ? 0 : delay,
          ease: 'easeOut',
        },
      }}
      style={{ willChange: revealed ? 'auto' : 'transform, opacity' }}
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
}

/**
 * Subtle continuous scroll-linked vertical parallax tied to an element's
 * progress through the viewport. Disabled cleanly under prefers-reduced-motion.
 */
export function ParallaxDrift({
  children,
  className,
  offsetY = [22, -22],
}: ParallaxDriftProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], offsetY);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y: prefersReduced ? 0 : y }}>{children}</motion.div>
    </div>
  );
}

/**
 * Animated horizontal hairline rule that draws cleanly from left to right
 * when scrolled into view.
 */
export function HairlineRule({
  className = 'bg-line-light',
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const revealed = useRevealOnScroll(ref, 0.01);
  const prefersReduced = useReducedMotion();

  return (
    <div ref={ref} className="overflow-hidden w-full h-px" aria-hidden="true">
      <motion.div
        initial={prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
        animate={revealed || prefersReduced ? { scaleX: 1 } : { scaleX: 0 }}
        transition={{ duration: prefersReduced ? 0 : 0.85, delay, ease: EDITORIAL_EASE }}
        style={{ transformOrigin: '0% 50%' }}
        className={`w-full h-full ${className}`}
      />
    </div>
  );
}
