// src/components/home/WhyUsSection.tsx (Zero-JS Server Component, T26)
import React from 'react';
import {
  NavAwardIcon as Award,
  NavShieldCheckIcon as ShieldCheck,
  NavClockIcon as Clock,
  NavWrenchIcon as Wrench,
} from '@/components/ui/NavIcons';

export default function WhyUsSection() {
  const CARDS = [
    {
      icon: Award,
      highlight: 'ضمان شامل',
      title: 'جودة بناء وتشييد',
      desc: 'التزام تام بالكود السعودي مع ضمانات إنشائية وشاملة.',
    },
    {
      icon: ShieldCheck,
      highlight: 'عقود موثقة',
      title: 'الشفافية المطلقة',
      desc: 'عقود نظامية واضحة بلا رسوم خفية أو أي بنود غير معلنة.',
    },
    {
      icon: Clock,
      highlight: '+500 وحدة',
      title: 'خبرة 15 عاماً',
      desc: 'أكثر من 25 مشروعاً ناجحاً و500 وحدة سكنية مسلّمة.',
    },
    {
      icon: Wrench,
      highlight: 'صيانة مستمرة',
      title: 'دعم ما بعد البيع',
      desc: 'فريق صيانة ودعم فني متاح لخدمتك حتى بعد استلام المفاتيح.',
    },
  ];

  return (
    <section
      id="about-section"
      className="relative w-full overflow-hidden py-20 bg-[#FAF8F5] bg-gradient-to-br from-[#FAF8F5] via-[#FFFFFF] to-[#F5EFE4] border-y border-slate-200/50 z-10"
      data-pf-full-bleed
    >
      <div className="absolute top-0 start-1/4 w-[25rem] h-[25rem] bg-gradient-to-br from-gold-primary/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-0 end-1/4 w-[25rem] h-[25rem] bg-gradient-to-tr from-brand-primary/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="relative w-full px-6 sm:px-8 lg:px-0 lg:w-[var(--pf-framed-width)] mx-auto z-10">
        <div className="flex flex-col items-center text-center mb-12">
          <span className="inline-block py-2 px-4 text-sm font-bold text-gold-deep bg-gold-primary/10 border border-gold-primary/30 rounded-full mb-4">
            سر تميزنا
          </span>
          <h2 className="pf-type-h2 font-bold text-[#060D1A] liquid-gold-heading leading-tight font-el-messiri">
            لماذا الغربية الذهبية؟
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-start">
          {CARDS.map((card, idx) => {
            const IconComp = card.icon;
            return (
              <article
                key={idx}
                className="group relative p-6 bg-white border border-gold-primary/35 hover:border-gold-primary/70 rounded-2xl shadow-[0_14px_36px_rgba(6,13,26,0.06)] hover:shadow-[0_22px_50px_rgba(201,169,110,0.16)] hover:-translate-y-1 transition-all duration-300 flex flex-col items-start text-start h-full"
              >
                <div className="absolute top-0 inset-x-6 h-[2px] bg-gradient-to-r from-transparent via-gold-primary/70 to-transparent" />

                <div className="w-full flex items-center justify-between gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gold-primary/10 border border-gold-primary/30 flex items-center justify-center text-gold-deep shrink-0 group-hover:bg-gold-primary/15 transition-colors duration-300">
                    <IconComp className="w-6 h-6 text-gold-deep" aria-hidden="true" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold text-gold-deep bg-[#FAF6EE] border border-gold-primary/25 whitespace-nowrap">
                    {card.highlight}
                  </span>
                </div>

                <h3 className="pf-type-h3 font-bold text-[#060D1A] group-hover:text-gold-deep mb-3 transition-colors duration-250 font-el-messiri">
                  {card.title}
                </h3>

                <p className="pf-type-caption text-slate-600 leading-relaxed font-el-messiri">
                  {card.desc}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
