'use client';

import React, { lazy, Suspense } from 'react';
import type { Project } from '@/lib/mockData';
import { useSectionPreload } from '@/hooks/useSectionPreload';

const ProjectHighlightSection = lazy(() => import('@/components/home/ProjectHighlightSection'));
const ContactFormSection = lazy(() => import('@/components/home/ContactFormSection'));
const TestimonialsSection = lazy(() => import('@/components/home/TestimonialsSection'));

/**
 * T26: Viewport-deferred below-the-fold Home islands using native React.lazy (0 KB extra runtime)
 * with exact reserved min-height shells (CLS = 0, full interactive & visual fidelity on scroll).
 */
export function LazyProjectHighlightSection({ projects }: { projects: Project[] }) {
  const { ref, shouldLoad } = useSectionPreload<HTMLDivElement>('250px 0px 250px 0px');
  const shell = (
    <section
      id="projects-section"
      data-pf-full-bleed
      className="bg-gradient-to-b from-bg-deep via-bg-navy to-bg-deep border-y border-border-gold/15 py-20 min-h-[42rem]"
      aria-label="مشاريعنا العقارية الكبرى"
    />
  );
  return (
    <div ref={ref} className="min-h-[42rem]">
      {shouldLoad ? <Suspense fallback={shell}><ProjectHighlightSection projects={projects} /></Suspense> : shell}
    </div>
  );
}

export function LazyContactFormSection() {
  const { ref, shouldLoad } = useSectionPreload<HTMLDivElement>('250px 0px 250px 0px');
  const shell = (
    <section
      id="contact-section"
      data-pf-full-bleed
      className="relative w-full py-16 sm:py-20 bg-gradient-to-b from-bg-deep via-bg-navy to-bg-deep border-y border-border-gold/15 min-h-[38rem]"
      aria-label="اتصل بنا"
    />
  );
  return (
    <div ref={ref} className="min-h-[38rem]">
      {shouldLoad ? <Suspense fallback={shell}><ContactFormSection /></Suspense> : shell}
    </div>
  );
}

export function LazyTestimonialsSection() {
  const { ref, shouldLoad } = useSectionPreload<HTMLDivElement>('250px 0px 250px 0px');
  const shell = (
    <section
      data-pf-full-bleed
      className="relative w-full py-20 bg-gradient-to-b from-bg-deep via-bg-navy to-bg-deep border-y border-border-gold/15 min-h-[32rem]"
      aria-label="آراء عملائنا"
    />
  );
  return (
    <div ref={ref} className="min-h-[32rem]">
      {shouldLoad ? <Suspense fallback={shell}><TestimonialsSection /></Suspense> : shell}
    </div>
  );
}
