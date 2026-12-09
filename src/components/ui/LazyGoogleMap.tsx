'use client';

import React, { useEffect, useRef, useState } from 'react';
import { MapPin, ShieldCheck } from 'lucide-react';

interface LazyGoogleMapProps {
  src: string;
  title: string;
  badgeText: string;
  fallbackLabel?: string;
}

/**
 * T24: Mounts the Google Maps embed strictly when its container enters the viewport,
 * keeping exact reserved dimensions from first paint (CLS = 0) and zero map network
 * requests on cold page load until the visitor scrolls to the map section.
 */
export default function LazyGoogleMap({
  src,
  title,
  badgeText,
  fallbackLabel,
}: LazyGoogleMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldMount, setShouldMount] = useState(false);

  useEffect(() => {
    if (shouldMount) return;
    const node = containerRef.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setShouldMount(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px', threshold: 0.05 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldMount]);

  return (
    <div
      ref={containerRef}
      className="relative w-full flex-1 rounded-2xl overflow-hidden border border-gold-primary/30 shadow-lg bg-[#0B1A30] group/map min-h-[13.75rem]"
    >
      {shouldMount ? (
        <iframe
          src={src}
          className="w-full h-full min-h-[13.75rem] border-0 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={title}
        />
      ) : (
        <div
          className="w-full h-full min-h-[13.75rem] flex flex-col items-center justify-center gap-2 bg-[#0B1A30] text-text-muted px-4 text-center"
          aria-label={`خريطة الموقع: ${title}`}
        >
          <MapPin className="w-6 h-6 text-gold-primary/70" aria-hidden="true" />
          <span className="text-xs font-el-messiri text-text-secondary">
            {fallbackLabel || title}
          </span>
        </div>
      )}

      {/* Overlay Badge */}
      <div className="absolute bottom-3 end-3 bg-bg-midnight/90 backdrop-blur-md px-3 py-2 rounded-lg border border-white/15 text-xs text-gold-light flex items-center gap-2 pointer-events-none group-hover/map:border-gold-primary/45 transition-colors duration-300">
        <ShieldCheck className="w-3.5 h-3.5 text-gold-primary" />
        <span className="font-bold">{badgeText}</span>
      </div>
    </div>
  );
}
