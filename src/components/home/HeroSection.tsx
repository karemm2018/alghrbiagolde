'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { LUXURY_EASE } from '@/lib/motion';

const HERO_IMAGES = [
  '/hero-bg-3.webp',
  '/hero-bg-luxury.webp',
  '/hero-bg-2.webp',
];

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);
  const [animateZoom, setAnimateZoom] = useState(false);
  // Load only the primary Hero LCP image immediately; mount subsequent slideshow frames progressively before each transition
  const [loadedSlidesCount, setLoadedSlidesCount] = useState(1);

  useEffect(() => {
    const t2 = setTimeout(() => setLoadedSlidesCount((c) => Math.max(c, 2)), 2800);
    const t3 = setTimeout(() => setLoadedSlidesCount((c) => Math.max(c, 3)), 8800);
    return () => {
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroIndex((prevIndex) => (prevIndex + 1) % HERO_IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setAnimateZoom(false);
    const zoomTimeout = setTimeout(() => {
      setAnimateZoom(true);
    }, 100);
    return () => clearTimeout(zoomTimeout);
  }, [currentHeroIndex]);

  const fadeUpVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0.05 : 1.0, ease: LUXURY_EASE }
    }
  };

  return (
    <section data-pf-full-bleed className="relative min-h-[100svh] lg:min-h-[100dvh] w-full flex items-center justify-center bg-bg-deep overflow-hidden">
      {/* Dark luxury fallback background & radial overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-deep/15 via-bg-midnight/70 to-bg-midnight/90 z-0"></div>

      {/* Slideshow background images — progressive mounting prevents initial LCP bandwidth contention */}
      {HERO_IMAGES.slice(0, loadedSlidesCount).map((imgSrc, index) => (
        <div
          key={imgSrc}
          className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out z-0 ${
            index === currentHeroIndex ? 'opacity-75' : 'opacity-0'
          }`}
        >
          <Image
            src={imgSrc}
            alt={`خلفية الهيكل الفخم ${index + 1}`}
            fill
            priority={index === 0}
            sizes="100vw"
            className={`object-cover transition-transform duration-[6500ms] ease-luxury ${
              index === currentHeroIndex && animateZoom && !shouldReduceMotion ? 'scale-[1.08]' : 'scale-100'
            }`}
          />
        </div>
      ))}

      {/* Top header-anchoring midnight scrim (~12vh) + bottom gradient overlay */}
      <div className="absolute top-0 inset-x-0 h-[12vh] min-h-[5.5rem] bg-gradient-to-b from-[#060D1A]/85 via-[#060D1A]/45 to-transparent z-10 pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg-midnight/85 via-transparent to-transparent z-10"></div>

      {/* Hero Content - Fluid Clamp Typography with padding for elevated search bar */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          visible: { transition: { staggerChildren: 0.25 } }
        }}
        className="relative w-full px-6 sm:px-8 lg:px-0 lg:w-[var(--pf-framed-width)] mx-auto text-center z-20 flex flex-col items-center justify-center pb-16 sm:pb-24 pt-12"
      >
        <motion.h1
          variants={fadeUpVariants}
          whileHover={shouldReduceMotion ? {} : { scale: 1.015 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="font-el-messiri leading-[1.2] drop-shadow-[0_6px_30px_rgba(0,0,0,0.6)] cursor-default select-none group"
        >
          <span className="block text-[#F5E6C8] font-bold leading-[1.2] mb-1.5 sm:mb-2.5 [text-shadow:0_2px_20px_rgba(245,230,200,0.25)] transition-all duration-500 group-hover:text-white text-[clamp(2rem,1.25rem+3.2vw,4.25rem)]">
            نعتمد أحدث التقنيات
          </span>
          <span className="block text-white font-semibold leading-[1.35] [text-shadow:0_4px_20px_rgba(0,0,0,0.5)] transition-all duration-500 group-hover:text-gold-light text-[clamp(1.125rem,0.9rem+1.1vw,2.125rem)]">
            لنربطكم بأفضل الفرص السكنية والاستثمارية
          </span>
        </motion.h1>
      </motion.div>
    </section>
  );
}
