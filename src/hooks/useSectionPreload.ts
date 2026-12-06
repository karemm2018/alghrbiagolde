// src/hooks/useSectionPreload.ts
'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Progressive Lookahead Section Loader.
 * Keeps below-the-fold media and heavy dynamic chunks dormant on initial load so
 * they never compete with above-the-fold Hero LCP bandwidth, then activates loading
 * ~55% of a viewport ahead of the section — right before the user leaves the previous section.
 */
export function useSectionPreload<T extends HTMLElement = HTMLElement>(
  rootMargin = '50% 0px 50% 0px'
) {
  const ref = useRef<T | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (shouldLoad) return;
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold: 0 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [rootMargin, shouldLoad]);

  return { ref, shouldLoad };
}
