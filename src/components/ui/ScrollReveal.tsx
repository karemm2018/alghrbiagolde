'use client';

import React, { useEffect, useRef, useState } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  initialScale?: number;
  as?: 'div' | 'article' | 'span';
  'data-pf-decorative'?: boolean;
}

/**
 * Lightweight zero-dependency scroll reveal matching AGENTS.md motion guidelines:
 * y: 16px -> 0, opacity: 0 -> 1, duration 1000ms, cubic-bezier(0.16, 1, 0.3, 1),
 * respecting prefers-reduced-motion without loading framer-motion on first paint (T26).
 */
export default function ScrollReveal({
  children,
  className = '',
  delayMs = 0,
  initialScale,
  as = 'div',
  'data-pf-decorative': dataPfDecorative,
}: ScrollRevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (visible) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [visible]);

  const hiddenTransform = initialScale
    ? `translateY(16px) scale(${initialScale})`
    : 'translateY(16px)';

  const style: React.CSSProperties = {
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0) scale(1)' : hiddenTransform,
    transitionProperty: 'opacity, transform',
    transitionDuration: '1000ms',
    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
    transitionDelay: delayMs > 0 ? `${delayMs}ms` : undefined,
  };

  const Tag = as;

  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      style={style}
      className={className}
      {...(dataPfDecorative ? { 'data-pf-decorative': '' } : {})}
    >
      {children}
    </Tag>
  );
}
