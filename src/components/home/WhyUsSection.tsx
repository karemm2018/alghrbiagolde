'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Award, ShieldCheck, Clock, Wrench } from 'lucide-react';

export default function WhyUsSection() {
  const shouldReduceMotion = useReducedMotion();

  const fadeUpVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0.05 : 0.7, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const CARDS = [
    {
      icon: Award,
      highlight: 'ضمان شامل',
      title: 'جودة بناء وتشييد',
      desc: 'التزام تام بالكود السعودي مع ضمانات إنشائية وكهربائية وسباكة شاملة.',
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
      desc: 'أكثر من 25 مشروعاً ناجحاً و500 وحدة سكنية مسلّمة بأعلى المعايير.',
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
      className="relative w-full overflow-hidden py-20 sm:py-24 bg-gradient-to-br from-[#FAF8F5] via-[#FFFFFF] to-[#F5EFE4] border-y border-slate-200/50 z-10"
      data-pf-full-bleed
    >
      <div className="absolute top-0 start-1/4 w-[25rem] h-[25rem] bg-gradient-to-br from-gold-primary/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-0 end-1/4 w-[25rem] h-[25rem] bg-gradient-to-tr from-brand-primary/5 to-transparent rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="relative w-[min(calc(100%-2rem),78rem)] lg:w-[min(73vw,78rem)] mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } }
          }}
          className="flex flex-col items-center text-center mb-12 sm:mb-14"
        >
          <motion.span
            variants={fadeUpVariants}
            className="inline-block py-1.5 px-4 text-sm font-extrabold text-gold-deep bg-gold-primary/10 border border-gold-primary/30 rounded-full mb-3.5"
          >
            سر تميزنا
          </motion.span>
          <motion.h2
            variants={fadeUpVariants}
            className="text-xl sm:text-3xl font-extrabold text-[#060D1A] liquid-gold-heading leading-tight font-el-messiri"
          >
            لماذا يختار العملاء شركة الغربية الذهبية؟
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            visible: { transition: { staggerChildren: 0.08 } }
          }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 text-start"
        >
          {CARDS.map((card, idx) => {
            const IconComp = card.icon;
            return (
              <motion.article
                key={idx}
                variants={fadeUpVariants}
                className="group relative p-6 sm:p-7 bg-white border border-gold-primary/35 hover:border-gold-primary/70 rounded-2xl shadow-[0_14px_36px_rgba(6,13,26,0.06)] hover:shadow-[0_22px_50px_rgba(201,169,110,0.16)] hover:-translate-y-1 transition-all duration-300 flex flex-col items-start text-start h-full"
              >
                <div className="absolute top-0 inset-x-6 h-[2px] bg-gradient-to-r from-transparent via-gold-primary/70 to-transparent" />

                {/* Top Bar: Icon on Start + Smart Key Highlight Badge on End */}
                <div className="w-full flex items-center justify-between gap-3 mb-5">
                  <div className="w-12 h-12 rounded-xl bg-gold-primary/10 border border-gold-primary/30 flex items-center justify-center text-gold-deep shrink-0 group-hover:bg-gold-primary/15 transition-colors duration-300">
                    <IconComp className="w-6 h-6 text-gold-deep" aria-hidden="true" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold text-gold-deep bg-[#FAF6EE] border border-gold-primary/25 whitespace-nowrap">
                    {card.highlight}
                  </span>
                </div>

                <h3 className="text-lg font-extrabold text-[#060D1A] group-hover:text-gold-deep mb-2.5 transition-colors duration-250 font-el-messiri">
                  {card.title}
                </h3>

                <p className="text-[max(0.9375rem,15px)] text-slate-600 leading-relaxed font-el-messiri">
                  {card.desc}
                </p>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
