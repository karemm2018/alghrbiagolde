// src/components/compare/CompareFloatingDock.tsx
'use client';

import React, { useState, useEffect, lazy, Suspense } from 'react';
import { usePathname } from 'next/navigation';

const CompareFloatingDockBar = lazy(() => import('./CompareFloatingDockBar'));

function hasSavedCompareItems(): boolean {
  try {
    const raw = window.localStorage.getItem('alghrbia-compare-v1');
    if (!raw) return false;
    const parsed = JSON.parse(raw);
    const s = parsed?.state;
    return Boolean(
      (Array.isArray(s?.propertySlugs) && s.propertySlugs.length > 0) ||
      (Array.isArray(s?.projectSlugs) && s.projectSlugs.length > 0)
    );
  } catch {
    return false;
  }
}

/**
 * T21 & T26: Zero-zustand host on cold load — activates and downloads CompareFloatingDockBar
 * immediately on the first added item (or when persisted compare items exist in localStorage).
 */
export default function CompareFloatingDock() {
  const pathname = usePathname();
  const [activated, setActivated] = useState(false);

  useEffect(() => {
    if (hasSavedCompareItems()) {
      setActivated(true);
      return;
    }
    const onActivate = () => setActivated(true);
    window.addEventListener('ugw-compare-active', onActivate);
    window.addEventListener('storage', onActivate);
    return () => {
      window.removeEventListener('ugw-compare-active', onActivate);
      window.removeEventListener('storage', onActivate);
    };
  }, []);

  if (!activated || pathname === '/compare') return null;

  return (
    <Suspense fallback={null}>
      <CompareFloatingDockBar />
    </Suspense>
  );
}
