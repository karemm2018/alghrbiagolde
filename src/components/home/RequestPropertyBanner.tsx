'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { SECTION_VIEWPORT, LUXURY_EASE, createFadeUpVariants, createStaggerContainer } from '@/lib/motion';
import { useSectionPreload } from '@/hooks/useSectionPreload';

interface RequestPropertyBannerProps {
  onOpenInquiry: () => void;
}

export default function RequestPropertyBanner({ onOpenInquiry }: RequestPropertyBannerProps) {
  const shouldReduceMotion = useReducedMotion();
  const { ref: preloadRef, shouldLoad: preloadMedia } = useSectionPreload<HTMLElement>();
  const fadeUpVariants = createFadeUpVariants(shouldReduceMotion);

  return (
    <section ref={preloadRef} data-pf-full-bleed className="relative w-full overflow-hidden py-8 bg-bg-deep flex items-center">
      {/* Light Background Ribbon — ancestor paints solid #FAF8F5 for WCAG AA contrast resolution */}
      <div className="relative w-full bg-[#FAF8F5] bg-gradient-to-br from-[#FAF8F5] via-[#FFFFFF] to-[#F5EFE4] -skew-y-2 origin-top-right border-y border-border-gold/25 shadow-inner py-16 md:py-20">
        <div className="skew-y-2 relative w-full px-6 sm:px-8 lg:px-0 lg:w-[var(--pf-framed-width)] mx-auto z-10 grid grid-cols-1 md:grid-cols-12 items-center gap-8">

        {/* Text Column */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={SECTION_VIEWPORT}
          variants={createStaggerContainer(0.16, 0.08)}
          className="md:col-span-6 w-full text-center md:text-start space-y-6 z-10 flex flex-col items-center md:items-start"
        >
          <motion.span variants={fadeUpVariants} className="inline-block py-2 px-4 text-sm font-bold text-gold-deep bg-gold-primary/10 border border-gold-primary/30 rounded-full">
            خدمة اطلب عقارك المتميزة
          </motion.span>
          <motion.h2 variants={fadeUpVariants} className="pf-type-h2 font-bold text-bg-midnight mb-2 liquid-gold-heading">
            اطلب عقارك
          </motion.h2>

          {/* Calligraphy Brush stroke style decorative artwork */}
          <motion.div
            data-pf-decorative
            initial={{ scale: shouldReduceMotion ? 1 : 1.08, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={SECTION_VIEWPORT}
            transition={{
              duration: shouldReduceMotion ? 0.05 : 1.15,
              ease: LUXURY_EASE,
              delay: shouldReduceMotion ? 0 : 0.18
            }}
            className="relative inline-block"
          >
            <div className="absolute top-[52%] -translate-y-1/2 start-[-1rem] end-[-1.25rem] h-6 sm:h-7 md:h-8.5 bg-gradient-to-r from-[#9A7A40] via-[#C9A96E] to-[#9A7A40] border-y border-[#E8C98A]/40 z-0 rounded-[1px] shadow-sm"></div>

            <span className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white relative z-10 font-aref-ruqaa [-webkit-text-stroke:5px_#FAF8F5] sm:[-webkit-text-stroke:7px_#FAF8F5] md:[-webkit-text-stroke:8px_#FAF8F5] [text-shadow:0_8px_20px_rgba(6,13,26,0.14)] select-none">
              بخطوة
            </span>

            <span className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-bg-midnight absolute inset-0 z-[15] font-aref-ruqaa [-webkit-text-stroke:3px_#7A5E2A] select-none pointer-events-none">
              بخطوة
            </span>

            <span className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white absolute inset-0 z-20 font-aref-ruqaa pointer-events-none select-none">
              بخطوة
            </span>
          </motion.div>

          <motion.p variants={fadeUpVariants} className="pf-type-caption text-slate-600 max-w-[28.5rem] leading-relaxed mt-2 text-center md:text-start px-2 sm:px-0">
            لا داعي للبحث الطويل والمجهد. حدد مواصفات منزلك أو استثمارك العقاري وسيقوم مستشارونا الماليون والعقاريون بتوفير أفضل الفرص المتوافقة مع تطلعاتك.
          </motion.p>

          <motion.div variants={fadeUpVariants} className="pt-2">
            <button
              type="button"
              onClick={onOpenInquiry}
              className="py-3 px-12 h-11 text-sm sm:text-base font-bold bg-bg-midnight hover:bg-gold-primary text-white hover:text-bg-midnight border border-border-gold/30 rounded-full cursor-pointer hover:scale-[1.03] active:scale-[0.97] transition-all duration-300 shadow-md hover:shadow-xl shadow-bg-midnight/10 inline-flex items-center justify-center"
            >
              اطلب الآن
            </button>
          </motion.div>
        </motion.div>

        {/* Image Column — Compact, balanced architectural scale with lookahead preload */}
        <div className="md:col-span-6 w-full flex items-center justify-center md:justify-end">
          <motion.div
            initial={{ scale: shouldReduceMotion ? 1 : 0.96, opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
            whileInView={{ scale: 1, opacity: 1, y: 0 }}
            viewport={SECTION_VIEWPORT}
            transition={{
              duration: shouldReduceMotion ? 0.05 : 1.2,
              ease: LUXURY_EASE,
              delay: shouldReduceMotion ? 0 : 0.2
            }}
            className="w-full max-w-[18.5rem] sm:max-w-[21.5rem] md:max-w-[23rem] lg:max-w-[25.5rem] xl:max-w-[27.5rem] aspect-[594/362] relative z-10 group bg-transparent"
          >
            {preloadMedia && (
              <Image
                src="/projects/villa_3d_render.webp"
                alt="تصميم ثلاثي الأبعاد لفيلا فخمة"
                fill
                loading="eager"
                sizes="(max-width: 768px) 340px, 440px"
                className="object-contain object-center transition-transform duration-[6000ms] ease-luxury group-hover:-translate-y-2 group-hover:scale-104"
              />
            )}
          </motion.div>
        </div>
        </div>
      </div>
    </section>
  );
}
