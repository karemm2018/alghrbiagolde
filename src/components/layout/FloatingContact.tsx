// src/components/layout/FloatingContact.tsx
'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { Phone } from 'lucide-react';
import { CONTACT_INFO, buildWhatsAppUrl } from '@/lib/contact';

export default function FloatingContact() {
  const pathname = usePathname();
  const isComparePage = pathname === '/compare';
  const whatsappUrl = buildWhatsAppUrl('السلام عليكم، أرشدني للفرص العقارية المتاحة؟');
  const phoneUrl = CONTACT_INFO.unifiedTelHref;
  // On /compare mobile (<1024px), horizontal comparison cards & spec rows span edge-to-edge
  // and each column already has dedicated Call & WhatsApp CTAs, so keep floating medallions desktop-only there.
  const visibilityClass = isComparePage ? 'hidden lg:flex' : 'flex';

  return (
    <>
      {/* 1. Floating Phone Call Medallion — Smoked Midnight Glass + Recessed Champagne-Gold Double Bezel */}
      <a
        href={phoneUrl}
        data-pf-ignore
        className={`fixed bottom-[5.75rem] start-4 sm:bottom-[6rem] sm:start-6 lg:bottom-11 lg:start-6 z-45 w-11 h-11 sm:w-12 sm:h-12 rounded-2xl floating-concierge-btn ${visibilityClass} items-center justify-center group select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light`}
        title="اتصال هاتفي مباشر"
        aria-label="اتصال هاتفي مباشر"
      >
        <span aria-hidden="true" className="floating-concierge-shimmer pointer-events-none absolute inset-0 rounded-2xl overflow-hidden" />
        <span aria-hidden="true" className="pointer-events-none absolute inset-[3px] rounded-[0.75rem] border border-gold-primary/22 group-hover:border-white/35 transition-colors duration-300" />
        <Phone className="relative z-10 w-[1.15rem] h-[1.15rem] sm:w-5 sm:h-5 stroke-[1.85] transition-transform duration-300 group-hover:scale-105" aria-hidden="true" />
        <span
          aria-hidden="true"
          className="hidden lg:inline-flex items-center invisible group-hover:visible opacity-0 group-hover:opacity-100 translate-x-1.5 group-hover:translate-x-0 pointer-events-none absolute start-full ms-3 px-4 py-2 rounded-xl bg-[#081529]/92 backdrop-blur-xl border border-gold-primary/30 text-sm font-medium text-gold-pale font-el-messiri whitespace-nowrap shadow-[0_12px_28px_rgba(4,9,19,0.55)] transition-all duration-300"
        >
          اتصال مباشر
        </span>
      </a>

      {/* 2. Floating WhatsApp Medallion — Smoked Midnight Glass + Recessed Champagne-Gold Double Bezel */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-pf-ignore
        className={`fixed bottom-[5.75rem] end-4 sm:bottom-[6rem] sm:end-6 lg:bottom-11 lg:end-6 z-45 w-11 h-11 sm:w-12 sm:h-12 rounded-2xl floating-concierge-btn ${visibilityClass} items-center justify-center group select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light`}
        title="محادثة واتساب فورية"
        aria-label="محادثة واتساب فورية"
      >
        <span aria-hidden="true" className="floating-concierge-shimmer pointer-events-none absolute inset-0 rounded-2xl overflow-hidden" />
        <span aria-hidden="true" className="pointer-events-none absolute inset-[3px] rounded-[0.75rem] border border-gold-primary/22 group-hover:border-white/35 transition-colors duration-300" />
        <svg
          viewBox="0 0 24 24"
          className="relative z-10 w-[1.25rem] h-[1.25rem] sm:w-[1.375rem] sm:h-[1.375rem] fill-current transition-transform duration-300 group-hover:scale-105"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.454 5.709 1.455h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        <span
          aria-hidden="true"
          className="hidden lg:inline-flex items-center invisible group-hover:visible opacity-0 group-hover:opacity-100 -translate-x-1.5 group-hover:translate-x-0 pointer-events-none absolute end-full me-3 px-4 py-2 rounded-xl bg-[#081529]/92 backdrop-blur-xl border border-gold-primary/30 text-sm font-medium text-gold-pale font-el-messiri whitespace-nowrap shadow-[0_12px_28px_rgba(4,9,19,0.55)] transition-all duration-300"
        >
          واتساب فوري
        </span>
      </a>
    </>
  );
}
