'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const REVEAL_SELECTOR = '[data-pf-reveal], [data-pf-stagger]';

function assignStaggerIndices(el: Element) {
  if (!el.hasAttribute('data-pf-stagger')) return;
  const items = el.querySelectorAll<HTMLElement>('[data-pf-item]');
  items.forEach((item, idx) => {
    if (!item.style.getPropertyValue('--pf-i')) {
      item.style.setProperty('--pf-i', String(idx));
    }
  });
}

function showElement(el: Element) {
  assignStaggerIndices(el);
  el.setAttribute('data-pf-shown', '1');
}

/**
 * Single site-wide ~0.6 KB scroll-reveal observer powering both Zero-JS Server Components
 * and lazy-loaded Client islands without framer-motion (T26).
 * Uses CSS keyframes with `animation-fill-mode: backwards` so `transform` releases to `none`
 * upon completion (preserving Tailwind hover lifts and glass backdrop-filter sampling).
 */
export default function ScrollRevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      document.documentElement.classList.remove('pf-motion-ready');
      document.querySelectorAll(REVEAL_SELECTOR).forEach(showElement);
      return;
    }

    document.documentElement.classList.add('pf-motion-ready');

    const observed = new WeakSet<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            showElement(entry.target);
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.04, rootMargin: '0px 0px -10% 0px' }
    );

    const register = (root: ParentNode) => {
      const candidates: Element[] = [];
      if (root instanceof Element && root.matches(REVEAL_SELECTOR)) {
        candidates.push(root);
      }
      root.querySelectorAll(REVEAL_SELECTOR).forEach((el) => candidates.push(el));

      for (const el of candidates) {
        if (observed.has(el) || el.hasAttribute('data-pf-shown')) continue;
        // Skip items managed by an ancestor [data-pf-stagger] container
        if (el.hasAttribute('data-pf-item') && el.closest('[data-pf-stagger]') !== el) continue;

        observed.add(el);
        assignStaggerIndices(el);

        const rect = el.getBoundingClientRect();
        // Already scrolled past above viewport (e.g. hash jump or back navigation) -> reveal immediately
        if (rect.height > 0 && rect.bottom < 0) {
          showElement(el);
          continue;
        }
        io.observe(el);
      }
    };

    register(document);

    // Watch for React.lazy Home islands & client view switches adding new reveal nodes
    const mo = new MutationObserver((mutations) => {
      for (const m of mutations) {
        for (const node of m.addedNodes) {
          if (node instanceof Element) {
            register(node);
          }
        }
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, [pathname]);

  return null;
}
