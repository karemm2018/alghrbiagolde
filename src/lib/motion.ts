// src/lib/motion.ts
// Unified deliberate luxury scroll-reveal presets.
// Every below-the-fold reveal waits until the element enters >= 18% into the viewport
// so animations are clearly visible when entering a section — never firing prematurely off-screen.

export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export const SECTION_VIEWPORT = {
  once: true,
  amount: 'some' as const,
  margin: '0px 0px -18% 0px',
};

export const REVEAL_DURATION = 1.1;
export const CARD_DURATION = 1.0;
export const STAGGER_SLOW = 0.16;

export function createFadeUpVariants(
  shouldReduceMotion: boolean | null,
  distance = 16,
  duration = REVEAL_DURATION
) {
  return {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : distance },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.05 : duration,
        ease: LUXURY_EASE,
      },
    },
  };
}

export function createScaleInVariants(
  shouldReduceMotion: boolean | null,
  fromScale = 0.96,
  duration = 1.15
) {
  return {
    hidden: { opacity: 0, scale: shouldReduceMotion ? 1 : fromScale },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: shouldReduceMotion ? 0.05 : duration,
        ease: LUXURY_EASE,
      },
    },
  };
}

export function createStaggerContainer(stagger = STAGGER_SLOW, delayChildren = 0.1) {
  return {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren,
      },
    },
  };
}
