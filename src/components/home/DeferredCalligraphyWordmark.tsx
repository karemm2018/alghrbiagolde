'use client';

import React from 'react';
import { useSectionPreload } from '@/hooks/useSectionPreload';

/**
 * T28: Applies the decorative `font-aref-ruqaa` face only when Section 5 approaches the viewport,
 * so the 44.9 KB Aref Ruqaa woff2 never loads on cold first paint while still rendering identically on scroll.
 */
export default function DeferredCalligraphyWordmark() {
  const { ref, shouldLoad } = useSectionPreload<HTMLDivElement>('300px 0px 300px 0px');
  const fontClass = shouldLoad ? 'font-aref-ruqaa' : 'font-el-messiri';

  return (
    <div
      ref={ref}
      data-pf-decorative
      data-pf-item
      data-pf-reveal="scale-down"
      className="relative inline-block"
    >
      <div className="absolute top-[52%] -translate-y-1/2 start-[-1rem] end-[-1.25rem] h-6 sm:h-7 md:h-8.5 bg-gradient-to-r from-[#9A7A40] via-[#C9A96E] to-[#9A7A40] border-y border-[#E8C98A]/40 z-0 rounded-[1px] shadow-sm"></div>

      <span className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white relative z-10 ${fontClass} [-webkit-text-stroke:5px_#FAF8F5] sm:[-webkit-text-stroke:7px_#FAF8F5] md:[-webkit-text-stroke:8px_#FAF8F5] [text-shadow:0_8px_20px_rgba(6,13,26,0.14)] select-none`}>
        بخطوة
      </span>

      <span className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-bg-midnight absolute inset-0 z-[15] ${fontClass} [-webkit-text-stroke:3px_#7A5E2A] select-none pointer-events-none`}>
        بخطوة
      </span>

      <span className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white absolute inset-0 z-20 ${fontClass} pointer-events-none select-none`}>
        بخطوة
      </span>
    </div>
  );
}
