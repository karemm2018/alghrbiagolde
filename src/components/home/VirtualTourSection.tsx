'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { motion, useReducedMotion } from 'framer-motion';
import { SECTION_VIEWPORT, createFadeUpVariants, createStaggerContainer } from '@/lib/motion';
import { useSectionPreload } from '@/hooks/useSectionPreload';

const PanoramaViewer = dynamic(() => import('@/components/ui/PanoramaViewer'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[25rem] sm:h-[28.125rem] bg-bg-midnight/20 rounded-2xl flex items-center justify-center text-text-muted text-xs">
      جاري تحميل العرض البانورامي...
    </div>
  )
});

interface VirtualTourSectionProps {
  onOpenInquiry: () => void;
}

export default function VirtualTourSection({ onOpenInquiry }: VirtualTourSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const { ref: preloadRef, shouldLoad: preloadViewer } = useSectionPreload<HTMLElement>();
  const fadeUpVariants = createFadeUpVariants(shouldReduceMotion);

  return (
    <section ref={preloadRef} className="relative w-full overflow-hidden py-20 sm:py-24 bg-bg-deep" data-pf-full-bleed>
      <div className="absolute inset-0 bg-gradient-to-br from-[#FAF8F5] via-[#FFFFFF] to-[#F5EFE4] border-y border-slate-200/50 z-0 shadow-inner"></div>

      <div className="relative w-full px-6 sm:px-8 lg:px-0 lg:w-[var(--pf-framed-width)] mx-auto z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Info Details */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={SECTION_VIEWPORT}
          variants={createStaggerContainer(0.16, 0.08)}
          className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-start space-y-4 lg:space-y-6 z-10"
        >
          <motion.span variants={fadeUpVariants} className="inline-block py-1.5 px-4 text-sm font-bold text-gold-deep bg-gold-primary/10 border border-gold-primary/30 rounded-full">
            تجربة غامرة فريدة
          </motion.span>
          <motion.h2 variants={fadeUpVariants} className="text-xl sm:text-2xl xl:text-3xl font-bold text-bg-midnight liquid-gold-heading lg:whitespace-nowrap">
            جولة افتراضية تفاعلية 360°
          </motion.h2>
          <motion.p variants={fadeUpVariants} className="text-base text-slate-600 leading-relaxed max-w-md text-center lg:text-start px-2 sm:px-0">
            عش تجربة التواجد الفعلي داخل أرقى مشاريعنا السكنية. اسحب الصورة البانورامية للمشاهدة حولك واكتشف التفاصيل الهندسية والتشطيبات الفاخرة للغرف المزدوجة والصالات الواسعة.
          </motion.p>
          <motion.div variants={fadeUpVariants} className="flex flex-wrap gap-4 pt-2">
            <button
              type="button"
              className="py-3 px-6 text-base font-bold btn-premium-gold min-w-[12.5rem] min-h-[2.75rem]"
              onClick={onOpenInquiry}
            >
              احجز جولة حضورية خاصة
            </button>
          </motion.div>
        </motion.div>

        {/* Interactive Panorama Canvas — deferred until lookahead zone so WebGL & 360 texture never contend with Hero */}
        <div className="lg:col-span-7 w-full z-10 rounded-3xl overflow-hidden border border-gold-primary/30 shadow-[0_25px_60px_rgba(0,0,0,0.5)] bg-bg-royal/20 p-1 hover:border-gold-primary/50 transition-all duration-500">
          {preloadViewer ? (
            <PanoramaViewer
              imageSrc="/projects/panorama-penthouse.webp"
              heightClass="h-[25rem] sm:h-[28.125rem]"
            />
          ) : (
            <div className="w-full h-[25rem] sm:h-[28.125rem] bg-bg-midnight/85 rounded-2xl flex items-center justify-center text-text-muted text-sm font-el-messiri">
              جولة افتراضية تفاعلية 360°
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
