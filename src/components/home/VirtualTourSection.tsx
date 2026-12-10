// src/components/home/VirtualTourSection.tsx (Zero-JS Server Component + lazy panorama island, T26)
import React from 'react';
import OpenInquiryButton from '@/components/ui/OpenInquiryButton';
import LazyPanoramaFrame from '@/components/home/LazyPanoramaFrame';

export default function VirtualTourSection() {
  return (
    <section
      className="relative w-full overflow-hidden py-20 bg-[#FAF8F5] bg-gradient-to-br from-[#FAF8F5] via-[#FFFFFF] to-[#F5EFE4] border-y border-slate-200/50 shadow-inner"
      data-pf-full-bleed
    >
      <div className="relative w-full px-6 sm:px-8 lg:px-0 lg:w-[var(--pf-framed-width)] mx-auto z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Info Details */}
        <div data-pf-stagger className="lg:col-span-5 xl:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-start space-y-4 lg:space-y-6 z-10">
          <span data-pf-item className="inline-block py-2 px-4 text-sm font-bold text-gold-deep bg-gold-primary/10 border border-gold-primary/30 rounded-full">
            تجربة غامرة فريدة
          </span>
          <h2 data-pf-item className="pf-type-h2 font-bold text-bg-midnight liquid-gold-heading">
            جولة افتراضية 360°
          </h2>
          <p data-pf-item className="pf-type-caption text-slate-600 leading-relaxed max-w-[19rem] text-center lg:text-start px-2 sm:px-0 [text-wrap:balance]">
            اسحب الصورة البانورامية لاستكشاف<br />
            التصميم والتشطيبات الفاخرة عن قرب.
          </p>
          <div data-pf-item className="flex flex-wrap gap-4 pt-2">
            <OpenInquiryButton className="py-3 px-6 text-base font-bold btn-premium-gold min-w-[12.5rem] min-h-[2.75rem] cursor-pointer">
              احجز جولة حضورية خاصة
            </OpenInquiryButton>
          </div>
        </div>

        {/* Interactive Panorama Canvas */}
        <LazyPanoramaFrame />
      </div>
    </section>
  );
}
