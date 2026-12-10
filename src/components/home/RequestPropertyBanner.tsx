// src/components/home/RequestPropertyBanner.tsx (Server Component + deferred Aref Ruqaa calligraphy for T26 & T28)
import React from 'react';
import ServerImage from '@/components/ui/ServerImage';
import OpenInquiryButton from '@/components/ui/OpenInquiryButton';
import DeferredCalligraphyWordmark from '@/components/home/DeferredCalligraphyWordmark';

export default function RequestPropertyBanner() {
  return (
    <section data-pf-full-bleed className="relative w-full overflow-hidden py-8 bg-bg-deep flex items-center">
      <div className="relative w-full bg-[#FAF8F5] bg-gradient-to-br from-[#FAF8F5] via-[#FFFFFF] to-[#F5EFE4] -skew-y-2 origin-top-right border-y border-border-gold/25 shadow-inner py-16 md:py-20">
        <div className="skew-y-2 relative w-full px-6 sm:px-8 lg:px-0 lg:w-[var(--pf-framed-width)] mx-auto z-10 flex flex-col md:flex-row items-center justify-center gap-8 lg:gap-12 xl:gap-16">
          {/* Text Column */}
          <div data-pf-stagger className="w-full md:w-auto shrink-0 text-center md:text-start space-y-6 z-10 flex flex-col items-center md:items-start">
            <span data-pf-item className="inline-block py-2 px-4 text-sm font-bold text-gold-deep bg-gold-primary/10 border border-gold-primary/30 rounded-full">
              خدمة اطلب عقارك المتميزة
            </span>
            <h2 data-pf-item className="pf-type-h2 font-bold text-bg-midnight mb-2 liquid-gold-heading">
              اطلب عقارك
            </h2>

            {/* T28: Applies Aref Ruqaa only once section approaches viewport, keeping cold-load woff2 < 45 KB */}
            <DeferredCalligraphyWordmark />

            <p data-pf-item className="pf-type-caption text-slate-600 max-w-[19rem] leading-relaxed mt-2 text-center md:text-start px-2 sm:px-0 [text-wrap:balance]">
              حدد مواصفات عقارك بكل سهولة،<br />
              ليرشح لك مستشارونا أفضل الفرص.
            </p>

            <div data-pf-item className="pt-2">
              <OpenInquiryButton className="py-3 px-12 h-11 text-sm sm:text-base font-bold bg-bg-midnight hover:bg-gold-primary text-white hover:text-bg-midnight border border-border-gold/30 rounded-full cursor-pointer hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 shadow-md hover:shadow-xl shadow-bg-midnight/10 inline-flex items-center justify-center">
                اطلب الآن
              </OpenInquiryButton>
            </div>
          </div>

          {/* Image Column */}
          <div className="w-full md:w-auto flex items-center justify-center">
            <div
              data-pf-reveal="scale-up"
              style={{ '--pf-delay': '200ms' } as React.CSSProperties}
              className="w-full max-w-[18.5rem] sm:max-w-[21.5rem] md:max-w-none md:w-[22rem] lg:w-[25rem] xl:w-[27.5rem] aspect-[594/362] relative z-10 group bg-transparent"
            >
              <ServerImage
                src="/projects/villa_3d_render.webp"
                alt="تصميم ثلاثي الأبعاد لفيلا فخمة"
                fill
                loading="lazy"
                sizes="(max-width: 768px) 340px, 440px"
                className="object-contain object-center transition-transform duration-[6000ms] ease-luxury group-hover:-translate-y-2 group-hover:scale-104"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
