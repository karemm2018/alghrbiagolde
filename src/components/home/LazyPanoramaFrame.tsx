'use client';

import React, { lazy, Suspense } from 'react';
import { useSectionPreload } from '@/hooks/useSectionPreload';

const PanoramaViewer = lazy(() => import('@/components/ui/PanoramaViewer'));

const FallbackBox = (
  <div className="w-full h-[25rem] sm:h-[28.125rem] bg-bg-midnight rounded-2xl flex items-center justify-center text-text-muted text-sm font-el-messiri">
    جولة افتراضية تفاعلية 360°
  </div>
);

export default function LazyPanoramaFrame() {
  const { ref, shouldLoad } = useSectionPreload<HTMLDivElement>('300px 0px 300px 0px');

  return (
    <div
      ref={ref}
      data-pf-reveal="scale-up"
      style={{ '--pf-delay': '160ms' } as React.CSSProperties}
      className="lg:col-span-7 xl:col-span-8 w-full z-10 rounded-2xl overflow-hidden border border-gold-primary/40 shadow-[0_25px_60px_rgba(0,0,0,0.5)] bg-bg-royal/20 p-1 hover:border-gold-primary/65 transition-all duration-500"
    >
      {shouldLoad ? (
        <Suspense fallback={FallbackBox}>
          <PanoramaViewer
            imageSrc="/projects/panorama-penthouse.webp"
            heightClass="h-[25rem] sm:h-[28.125rem]"
          />
        </Suspense>
      ) : (
        FallbackBox
      )}
    </div>
  );
}
