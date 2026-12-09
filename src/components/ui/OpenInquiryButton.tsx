'use client';

import React from 'react';
import { useInquiryStore } from '@/store/useInquiryStore';

interface OpenInquiryButtonProps {
  className?: string;
  children: React.ReactNode;
}

export default function OpenInquiryButton({ className = '', children }: OpenInquiryButtonProps) {
  const open = useInquiryStore((s) => s.open);
  return (
    <button type="button" onClick={open} className={className}>
      {children}
    </button>
  );
}
