// src/components/compare/CompareToggleButton.tsx
'use client';

import React from 'react';
import { ArrowLeftRight, Check } from 'lucide-react';
import { useCompareStore, type CompareType, type CompareItemPreview } from '@/store/useCompareStore';

interface CompareToggleButtonProps {
  type: CompareType;
  item: CompareItemPreview;
  variant?: 'icon' | 'pill';
  className?: string;
}

export default function CompareToggleButton({
  type,
  item,
  variant = 'icon',
  className = '',
}: CompareToggleButtonProps) {
  const slugs = useCompareStore((s) => (type === 'properties' ? s.propertySlugs : s.projectSlugs));
  const toggleItem = useCompareStore((s) => s.toggleItem);

  const isSelected = slugs.includes(item.slug);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(type, item);
  };

  if (variant === 'pill') {
    return (
      <button
        type="button"
        onClick={handleClick}
        aria-pressed={isSelected}
        aria-label={isSelected ? `إزالة ${item.title} من المقارنة` : `إضافة ${item.title} للمقارنة`}
        title={isSelected ? 'في قائمة المقارنة (اضغط للإزالة)' : 'إضافة للمقارنة'}
        className={`inline-flex items-center justify-center gap-2 h-11 pf-control text-sm font-bold rounded-full border transition-all duration-300 cursor-pointer font-el-messiri whitespace-nowrap shrink-0 ${
          isSelected
            ? 'bg-gold-primary text-bg-midnight border-gold-light shadow-[0_4px_16px_rgba(201,169,110,0.35)]'
            : 'bg-[#081427]/90 hover:bg-[#0D1E38] text-gold-light border-gold-primary/40 hover:border-gold-primary shadow-[0_4px_14px_rgba(0,0,0,0.35)]'
        } ${className}`}
      >
        {isSelected ? (
          <>
            <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>في المقارنة</span>
          </>
        ) : (
          <>
            <ArrowLeftRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>قارن</span>
          </>
        )}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={isSelected}
      aria-label={isSelected ? `إزالة ${item.title} من المقارنة` : `إضافة ${item.title} للمقارنة`}
      title={isSelected ? 'في المقارنة (اضغط للإزالة)' : 'إضافة للمقارنة'}
      className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 transition-all duration-300 cursor-pointer shadow-[0_6px_18px_rgba(0,0,0,0.4)] ${
        isSelected
          ? 'bg-gold-primary border-gold-light text-bg-midnight'
          : 'bg-[#081427]/90 border-gold-primary/35 hover:border-gold-primary text-gold-light hover:bg-[#0D1E38]'
      } ${className}`}
    >
      {isSelected ? (
        <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
      ) : (
        <ArrowLeftRight className="w-4 h-4 shrink-0" aria-hidden="true" />
      )}
    </button>
  );
}
