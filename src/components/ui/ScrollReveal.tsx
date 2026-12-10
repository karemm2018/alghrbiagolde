import React from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
  initialScale?: number;
  variant?: 'up' | 'scale-up' | 'scale-down';
  stagger?: boolean;
  as?: 'div' | 'article' | 'span';
  'data-pf-decorative'?: boolean;
}

/**
 * Zero-JS-overhead scroll reveal wrapper driven by site-wide ScrollRevealObserver + GPU CSS keyframes.
 * Never sets sticky inline `transform` or `transitionProperty`, so Tailwind hover lifts and
 * frosted-glass `backdrop-filter` work cleanly after reveal (T26).
 */
export default function ScrollReveal({
  children,
  className = '',
  delayMs = 0,
  initialScale,
  variant,
  stagger = false,
  as = 'div',
  'data-pf-decorative': dataPfDecorative,
}: ScrollRevealProps) {
  const resolvedVariant =
    variant ??
    (initialScale !== undefined
      ? initialScale > 1
        ? 'scale-down'
        : 'scale-up'
      : 'up');

  const style: React.CSSProperties | undefined =
    delayMs > 0
      ? ({ '--pf-delay': `${delayMs}ms` } as React.CSSProperties)
      : undefined;

  const Tag = as;

  return (
    <Tag
      style={style}
      className={className}
      {...(stagger ? { 'data-pf-stagger': '' } : { 'data-pf-reveal': resolvedVariant })}
      {...(dataPfDecorative ? { 'data-pf-decorative': '' } : {})}
    >
      {children}
    </Tag>
  );
}
