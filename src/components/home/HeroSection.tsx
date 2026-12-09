'use client';

import React, { useState, useEffect } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface HeroSectionProps {
  slides: React.ReactNode[];
}

export default function HeroSection({ slides }: HeroSectionProps) {
  const shouldReduceMotion = usePrefersReducedMotion();
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);
  const [animateZoom, setAnimateZoom] = useState(false);
  const [mounted, setMounted] = useState(false);
  // Load only the primary Hero LCP image immediately; mount subsequent slideshow frames progressively before each transition
  const [loadedSlidesCount, setLoadedSlidesCount] = useState(1);
  const slideCount = Math.max(slides.length, 1);

  useEffect(() => {
    setMounted(true);
    const t2 = setTimeout(() => setLoadedSlidesCount((c) => Math.max(c, 2)), 2800);
    const t3 = setTimeout(() => setLoadedSlidesCount((c) => Math.max(c, 3)), 8800);
    return () => {
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroIndex((prevIndex) => (prevIndex + 1) % slideCount);
    }, 6000);
    return () => clearInterval(timer);
  }, [slideCount]);

  useEffect(() => {
    setAnimateZoom(false);
    const zoomTimeout = setTimeout(() => {
      setAnimateZoom(true);
    }, 100);
    return () => clearTimeout(zoomTimeout);
  }, [currentHeroIndex]);

  return (
    <section data-pf-full-bleed className="relative min-h-[100svh] lg:min-h-[100dvh] w-full flex items-center justify-center bg-bg-deep overflow-hidden">
      {/* Dark luxury fallback background & radial overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-deep/15 via-bg-midnight/70 to-bg-midnight/90 z-0"></div>

      {/* Slideshow background images — progressive mounting prevents initial LCP bandwidth contention */}
      {slides.slice(0, loadedSlidesCount).map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out z-0 ${
            index === currentHeroIndex ? 'opacity-75' : 'opacity-0'
          }`}
        >
          <div
            className={`relative w-full h-full transition-transform duration-[6500ms] ease-luxury ${
              index === currentHeroIndex && animateZoom && !shouldReduceMotion ? 'scale-[1.08]' : 'scale-100'
            }`}
          >
            {slide}
          </div>
        </div>
      ))}

      {/* Top header-anchoring midnight scrim (~12vh) + bottom gradient overlay */}
      <div className="absolute top-0 inset-x-0 h-[12vh] min-h-[5.5rem] bg-gradient-to-b from-[#060D1A]/85 via-[#060D1A]/45 to-transparent z-10 pointer-events-none" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-t from-bg-midnight/85 via-transparent to-transparent z-10"></div>

      {/* Hero Content - Fluid Clamp Typography with pure CSS entrance (zero framer-motion on first paint, T26) */}
      <div className="relative w-full px-4 sm:px-6 lg:px-0 lg:w-[var(--pf-framed-width)] mx-auto text-center z-20 flex flex-col items-center justify-center pb-16 sm:pb-20 pt-12">
        <h1
          className={`font-el-messiri leading-[1.2] drop-shadow-[0_6px_30px_rgba(0,0,0,0.6)] cursor-default select-none group transition-all duration-1000 ease-luxury hover:scale-[1.015] ${
            mounted || shouldReduceMotion ? 'opacity-100 translate-y-0' : 'opacity-100 translate-y-0'
          }`}
        >
          <span className="block text-[#F5E6C8] font-bold mb-2 tracking-tight sm:tracking-normal [text-shadow:0_2px_20px_rgba(245,230,200,0.25)] transition-all duration-500 group-hover:text-white pf-type-h1">
            نعتمد أحدث التقنيات
          </span>
          <span className="block text-white font-semibold [text-shadow:0_4px_20px_rgba(0,0,0,0.5)] transition-all duration-500 group-hover:text-gold-light pf-type-h2">
            لنربطكم بأفضل الفرص السكنية والاستثمارية
          </span>
        </h1>
      </div>
    </section>
  );
}
