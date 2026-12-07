// src/components/property/PropertyActions.tsx
'use client';

import React, { useState } from 'react';
import { Share2, Check, Phone, Info } from 'lucide-react';
import { useInquiryStore } from '@/store/useInquiryStore';

interface FavoriteShareProps {
  title: string;
}

export function PropertyFavoriteShare({ title }: FavoriteShareProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    if (typeof window === 'undefined') return;
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // User cancelled or share unsupported — fall back to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label={copied ? 'تم نسخ رابط العقار' : `مشاركة ${title}`}
      title={copied ? 'تم نسخ الرابط' : 'مشاركة رابط العقار'}
      className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-all duration-300 cursor-pointer shadow-[0_6px_18px_rgba(0,0,0,0.35)] ${
        copied
          ? 'bg-[#137347] border-emerald-400/50 text-white'
          : 'bg-[#081427]/90 border-gold-primary/35 hover:border-gold-primary text-gold-light hover:bg-[#0D1E38]'
      }`}
    >
      {copied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
    </button>
  );
}

interface SidebarInquiryProps {
  whatsappLink: string;
}

export function PropertySidebarInquiry({ whatsappLink }: SidebarInquiryProps) {
  const openInquiry = useInquiryStore((state) => state.open);

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={openInquiry}
        className="w-full py-3 text-sm font-bold btn-premium-gold flex items-center justify-center gap-2 cursor-pointer font-el-messiri shadow-lg shadow-gold-primary/10"
      >
        <Phone className="w-4 h-4 shrink-0" />
        <span>حجز موعد للمعاينة</span>
      </button>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full py-3 text-sm font-bold bg-[#137347] hover:bg-[#0F5D39] text-white border border-emerald-400/35 hover:border-emerald-300/60 rounded-full flex items-center justify-center gap-2 transition-all duration-300 text-center font-el-messiri shadow-md"
      >
        <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.454 5.709 1.455h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
        <span>مراسلة عبر واتساب</span>
      </a>

      <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-text-muted">
        <Info className="w-4 h-4 text-gold-primary shrink-0" />
        <span>يرجى كتابة اسم العقار عند التواصل واتساب لتسهيل خدمتكم.</span>
      </div>
    </div>
  );
}
