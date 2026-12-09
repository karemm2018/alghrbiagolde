'use client';

import React, { useEffect, useRef } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface InteractiveMarqueeCarouselProps {
  /** Render function for one logical loop sequence; invoked twice with copy keys 'a' and 'b' for seamless infinite wrapping. */
  renderSequence: (copyKey: 'a' | 'b') => React.ReactNode;
  /** Accessible label describing the carousel content */
  ariaLabel: string;
  /** Calm auto-drift speed in pixels per second (default: 42px/s) */
  speedPxPerSec?: number;
  /** Optional extra classes on the outer scroll viewport */
  className?: string;
}

/**
 * Luxury infinite horizontal carousel that supports:
 * - Seamless gentle auto-drift (respecting prefers-reduced-motion & viewport visibility)
 * - Instant pause on desktop hover AND on mobile touch/tap
 * - Native finger swiping left & right on mobile with kinetic inertia + seamless infinite looping
 * - Smooth click-and-drag on desktop without interfering with card links/buttons
 */
export default function InteractiveMarqueeCarousel({
  renderSequence,
  ariaLabel,
  speedPxPerSec = 42,
  className = '',
}: InteractiveMarqueeCarouselProps) {
  const shouldReduceMotion = usePrefersReducedMotion();

  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const copyARef = useRef<HTMLDivElement | null>(null);
  const copyBRef = useRef<HTMLDivElement | null>(null);

  const isHoveredRef = useRef(false);
  const isTouchingRef = useRef(false);
  const isFocusedRef = useRef(false);
  const isInViewRef = useRef(true);
  const lastAutoScrollLeftRef = useRef(-999999);
  const resumeAtRef = useRef(0);
  const remainderRef = useRef(0);

  // Desktop mouse drag state
  const dragRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    moved: false,
  });
  const suppressClickUntilRef = useRef(0);

  const getLoopSpan = () => {
    const a = copyARef.current;
    const b = copyBRef.current;
    if (!a || !b) return 0;
    const span = b.offsetLeft - a.offsetLeft;
    return span > 0 ? span : 0;
  };

  // Seamless infinite wrap helper (in dir="ltr", scrollLeft runs 0 -> maxScroll)
  const wrapIfNeeded = (el: HTMLDivElement) => {
    const span = getLoopSpan();
    if (span <= 0) return;
    const current = el.scrollLeft;
    if (current <= 2) {
      const wrapped = current + span;
      lastAutoScrollLeftRef.current = wrapped;
      el.scrollLeft = wrapped;
    } else if (current >= span + 2) {
      const wrapped = current - span;
      lastAutoScrollLeftRef.current = wrapped;
      el.scrollLeft = wrapped;
    }
  };

  // Initialize scroll position at the midpoint of the first loop so users can swipe
  // immediately in BOTH left and right directions without hitting an edge.
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const initPosition = () => {
      const span = getLoopSpan();
      if (span > 0 && el.scrollLeft < 4) {
        const startPos = Math.round(span * 0.5);
        lastAutoScrollLeftRef.current = startPos;
        el.scrollLeft = startPos;
      }
    };

    initPosition();
    const rafId = requestAnimationFrame(initPosition);
    const timerId = setTimeout(initPosition, 180);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
    };
  }, []);

  // Track viewport visibility so off-screen carousels consume zero CPU/battery
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        isInViewRef.current = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: '120px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Smooth 60/120fps sub-pixel auto-drift loop
  useEffect(() => {
    if (shouldReduceMotion) return;

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      const el = scrollerRef.current;
      const isPaused =
        isHoveredRef.current ||
        isTouchingRef.current ||
        isFocusedRef.current ||
        dragRef.current.active ||
        !isInViewRef.current ||
        now < resumeAtRef.current;

      if (el && !isPaused && dt > 0) {
        const span = getLoopSpan();
        if (span > 0) {
          remainderRef.current += speedPxPerSec * dt;
          const wholePx = Math.trunc(remainderRef.current);
          if (wholePx >= 1) {
            remainderRef.current -= wholePx;
            // Decrease scrollLeft in dir="ltr" to drift cards smoothly left-to-right (matching marquee-ltr)
            let next = el.scrollLeft - wholePx;
            if (next <= 2) {
              next += span;
            }
            lastAutoScrollLeftRef.current = next;
            el.scrollLeft = next;
          }
        }
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [shouldReduceMotion, speedPxPerSec]);

  // Desktop mouse drag listeners on window so dragging smoothly continues even if cursor leaves row
  useEffect(() => {
    const handleWindowMouseMove = (e: MouseEvent) => {
      if (!dragRef.current.active) return;
      const el = scrollerRef.current;
      if (!el) return;
      const dx = e.clientX - dragRef.current.startX;
      if (Math.abs(dx) > 6) {
        dragRef.current.moved = true;
      }
      if (dragRef.current.moved) {
        el.scrollLeft = dragRef.current.startScrollLeft - dx;
        wrapIfNeeded(el);
      }
    };

    const handleWindowMouseUp = () => {
      if (!dragRef.current.active) return;
      if (dragRef.current.moved) {
        suppressClickUntilRef.current = performance.now() + 180;
        resumeAtRef.current = performance.now() + 2000;
      }
      dragRef.current.active = false;
      dragRef.current.moved = false;
    };

    window.addEventListener('mousemove', handleWindowMouseMove);
    window.addEventListener('mouseup', handleWindowMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleWindowMouseMove);
      window.removeEventListener('mouseup', handleWindowMouseUp);
    };
  }, []);

  const handleTouchStart = () => {
    isTouchingRef.current = true;
    lastAutoScrollLeftRef.current = -999999;
    resumeAtRef.current = performance.now() + 3000;
  };

  const handleTouchEnd = () => {
    isTouchingRef.current = false;
    resumeAtRef.current = performance.now() + 2600;
    const el = scrollerRef.current;
    if (el) wrapIfNeeded(el);
  };

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    // Ignore async scroll events caused by our own programmatic auto-drift ticks
    if (Math.abs(el.scrollLeft - lastAutoScrollLeftRef.current) <= 1.5) {
      return;
    }
    // User genuinely swiped, wheel-scrolled, or kinetic inertia is gliding: hold paused until settled
    lastAutoScrollLeftRef.current = el.scrollLeft;
    resumeAtRef.current = performance.now() + 2400;
    if (!isTouchingRef.current) {
      wrapIfNeeded(el);
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const el = scrollerRef.current;
    if (!el) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (performance.now() < suppressClickUntilRef.current) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return (
    <div
      ref={scrollerRef}
      data-pf-carousel
      dir="ltr"
      role="region"
      aria-label={ariaLabel}
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      onMouseDown={handleMouseDown}
      onClickCapture={handleClickCapture}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
      onScroll={handleScroll}
      onFocusCapture={() => {
        isFocusedRef.current = true;
      }}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          isFocusedRef.current = false;
        }
      }}
      className={`w-full relative overflow-x-auto scrollbar-none py-4 select-none cursor-grab active:cursor-grabbing ${className}`}
    >
      <div className="flex flex-row flex-nowrap gap-4 sm:gap-6 w-max">
        <div ref={copyARef} className="flex flex-row flex-nowrap gap-4 sm:gap-6 shrink-0">
          {renderSequence('a')}
        </div>
        <div ref={copyBRef} className="flex flex-row flex-nowrap gap-4 sm:gap-6 shrink-0">
          {renderSequence('b')}
        </div>
      </div>
    </div>
  );
}
