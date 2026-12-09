// src/components/layout/InquiryModal.tsx
'use client';

import React, { lazy, Suspense } from 'react';
import { useInquiryStore } from '../../store/useInquiryStore';

const InquiryModalDialog = lazy(() => import('./InquiryModalDialog'));

/**
 * T26: Tiny 0-dependency host using native React.lazy — downloads the modal form chunk ONLY when opened.
 */
export default function InquiryModal() {
  const isOpen = useInquiryStore((state) => state.isOpen);
  if (!isOpen) return null;
  return (
    <Suspense fallback={null}>
      <InquiryModalDialog />
    </Suspense>
  );
}
