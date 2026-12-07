// src/components/layout/Footer.tsx
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CONTACT_INFO, buildWhatsAppUrl } from '@/lib/contact';
import {
  Phone,
  Mail,
  MapPin,
  Building2,
  ArrowUpLeft,
  Home,
  Building,
  Layers,
  Info,
  PhoneCall,
  Instagram,
  Linkedin,
  Facebook,
  Youtube,
} from 'lucide-react';

const QUICK_LINKS = [
  { href: '/', label: 'الرئيسية', Icon: Home },
  { href: '/properties', label: 'الوحدات العقارية المعروضة', Icon: Building },
  { href: '/projects', label: 'مشاريعنا المميزة', Icon: Layers },
  { href: '/about', label: 'لماذا الغربية الذهبية؟', Icon: Info },
  { href: '/contact', label: 'اتصل بنا', Icon: PhoneCall },
];

const FEATURED_PROJECTS = [
  { href: '/projects/abu-hail-avenue', label: 'مجمع أبو هايل أفينيو' },
  { href: '/property/saeed-plan-premium-villa', label: 'فيلا مخطط السعيد' },
  { href: '/projects/amal-stars', label: 'مشروع أمل ستارز' },
];

export default function Footer() {
  return (
    <footer
      className="relative bg-gradient-to-b from-[#060D1A] via-[#091426] to-[#050B16] pt-20 pb-0 overflow-hidden flex flex-col justify-between"
      dir="rtl"
    >
      {/* Architectural Champagne Gold Top Hairline */}
      <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-gold-primary/65 to-transparent z-20" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[38rem] h-[10rem] bg-gradient-to-r from-transparent via-gold-primary/[0.07] to-transparent rounded-full blur-3xl pointer-events-none z-0" />

      {/* Subtle Skyline Watermark */}
      <div className="absolute inset-0 select-none pointer-events-none z-0 footer-parallax-bg" />

      <div className="relative w-full px-4 sm:px-6 lg:px-0 lg:w-[var(--pf-framed-width)] mx-auto z-10">
        {/* Main 4-Column Architectural Grid (Strict 4 columns on desktop >= 1024px) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 mb-12 text-start">
          {/* Column 1: Brand Identity & Official Licenses */}
          <div className="flex flex-col space-y-6 min-w-0">
            <div className="inline-flex items-center gap-3 w-fit group">
              <Link
                href="/"
                aria-label="الغربية الذهبية - الرئيسية"
                className="relative w-12 h-12 flex items-center justify-center shrink-0"
              >
                <Image
                  src="/logo-new.webp"
                  alt="الغربية الذهبية"
                  width={48}
                  height={48}
                  className="object-contain"
                />
              </Link>
              <div>
                <Link
                  href="/"
                  className="block pf-type-h3 font-bold text-white group-hover:text-gold-light transition-colors leading-tight font-el-messiri"
                >
                  الغربية الذهبية
                </Link>
                <p className="text-xs text-gold-primary/85 tracking-[0.22em] font-serif uppercase font-medium mt-1">
                  GOLDEN WESTERN
                </p>
              </div>
            </div>

            <p className="text-base text-slate-300 leading-relaxed font-el-messiri text-start">
              نطوّر مجمعات سكنية وفللاً فاخرة بمعايير معمارية راقية.
            </p>

            {/* Official Accreditation Plaques */}
            <div className="space-y-3 pt-1 max-w-[18.5rem]">
              <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-white/[0.96] border border-gold-primary/30 shadow-sm">
                <div className="text-start min-w-0">
                  <span className="block text-xs text-slate-500 font-medium">الترخيص العقاري (فال)</span>
                  <span className="block text-sm font-bold text-slate-900 font-el-messiri tabular-nums mt-1">1200021665</span>
                </div>
                <div className="relative w-11 h-9 flex items-center justify-center shrink-0">
                  <Image
                    src="/fal.webp"
                    alt="ترخيص فال العقاري"
                    width={44}
                    height={36}
                    className="object-contain"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-white/[0.96] border border-gold-primary/30 shadow-sm">
                <div className="text-start min-w-0">
                  <span className="block text-xs text-slate-500 font-medium">الهيئة العامة للعقار</span>
                  <span className="block text-sm font-bold text-slate-900 font-el-messiri tabular-nums mt-1">1100018593</span>
                </div>
                <div className="relative w-16 h-9 flex items-center justify-center shrink-0">
                  <Image
                    src="/rega_logo.webp"
                    alt="الهيئة العامة للعقار"
                    width={64}
                    height={36}
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links — Clean Text + Icon + Arrow (No Cards, No Underlines) */}
          <div className="flex flex-col space-y-6 min-w-0">
            <h3 className="pf-type-h3 font-bold text-white border-s-2 border-gold-primary ps-3 leading-none font-el-messiri">
              روابط سريعة
            </h3>
            <ul className="space-y-3 text-base">
              {QUICK_LINKS.map(({ href, label, Icon }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group inline-flex items-center gap-2 py-1 text-slate-200 hover:text-gold-light transition-colors duration-250 font-el-messiri max-w-full"
                  >
                    <Icon
                      className="w-4 h-4 text-gold-primary/85 group-hover:text-gold-light transition-colors shrink-0"
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{label}</span>
                    <ArrowUpLeft
                      className="w-4 h-4 text-gold-primary/70 group-hover:text-gold-light group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-250 shrink-0"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Featured Projects — Clean Text + Icon + Arrow */}
          <div className="flex flex-col space-y-6 min-w-0">
            <h3 className="pf-type-h3 font-bold text-white border-s-2 border-gold-primary ps-3 leading-none font-el-messiri">
              مشاريعنا الفاخرة
            </h3>
            <ul className="space-y-3 text-base">
              {FEATURED_PROJECTS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group inline-flex items-center gap-2 py-1 text-slate-200 hover:text-gold-light transition-colors duration-250 font-el-messiri max-w-full"
                  >
                    <Building2
                      className="w-4 h-4 text-gold-primary/85 group-hover:text-gold-light transition-colors shrink-0"
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{label}</span>
                    <ArrowUpLeft
                      className="w-4 h-4 text-gold-primary/70 group-hover:text-gold-light group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-250 shrink-0"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Real-Estate Consultations — Contact Cards Preserved */}
          <div className="flex flex-col space-y-6 min-w-0">
            <h3 className="pf-type-h3 font-bold text-white border-s-2 border-gold-primary ps-3 leading-none font-el-messiri">
              الاستشارات العقارية
            </h3>
            <p className="text-base text-slate-300 leading-relaxed font-el-messiri text-start">
              تواصل مع مستشارك العقاري لحجز جولة ومعاينة خاصة.
            </p>

            <div className="space-y-3 text-base text-slate-300">
              <a
                href={CONTACT_INFO.unifiedTelHref}
                className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-gold-primary/40 hover:bg-white/10 transition-all duration-300 shadow-sm min-w-0"
              >
                <Phone className="w-4 h-4 text-gold-primary shrink-0" aria-hidden="true" />
                <span className="font-bold text-white font-el-messiri break-words min-w-0">
                  الرقم الموحد: <bdi dir="ltr" className="font-el-messiri tabular-nums">{CONTACT_INFO.unifiedNumber}</bdi>
                </span>
              </a>

              <a
                href="tel:0558837846"
                className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-gold-primary/40 hover:bg-white/10 transition-all duration-300 shadow-sm min-w-0"
              >
                <Phone className="w-4 h-4 text-gold-primary shrink-0" aria-hidden="true" />
                <span className="font-bold text-white font-el-messiri tabular-nums break-all" dir="ltr">
                  0558837846
                </span>
              </a>

              <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10 shadow-sm hover:border-gold-primary/30 transition-all duration-300 min-w-0">
                <MapPin className="w-4 h-4 text-gold-primary shrink-0" aria-hidden="true" />
                <span className="font-bold text-white font-el-messiri">جدة ، حي الصفا</span>
              </div>

              <a
                href="mailto:info@alghrbia.sa"
                className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-gold-primary/40 hover:bg-white/10 transition-all duration-300 shadow-sm min-w-0"
              >
                <Mail className="w-4 h-4 text-gold-primary shrink-0" aria-hidden="true" />
                <span className="font-el-messiri text-white break-all" dir="ltr">
                  info@alghrbia.sa
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Centered Social Row ABOVE Centered Single-Line Corporate Details */}
        <div className="pt-8 pb-12 flex flex-col items-center text-center gap-6 border-t border-gold-primary/15 relative z-10">
          {/* Social circle buttons (Centered above company info) */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full bg-bg-royal/50 border border-gold-primary/35 flex items-center justify-center hover:bg-gold-primary hover:border-gold-primary text-gold-primary hover:text-bg-midnight transition-all duration-300 shadow-sm"
              aria-label="WhatsApp"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.454 5.709 1.455h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </a>
            <a
              href="https://instagram.com/alghrbiagolden"
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full bg-bg-royal/50 border border-gold-primary/35 flex items-center justify-center hover:bg-gold-primary hover:border-gold-primary text-gold-primary hover:text-bg-midnight transition-all duration-300 shadow-sm"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://x.com/alghrbiagolden"
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full bg-bg-royal/50 border border-gold-primary/35 flex items-center justify-center hover:bg-gold-primary hover:border-gold-primary text-gold-primary hover:text-bg-midnight transition-all duration-300 shadow-sm"
              aria-label="X (Twitter)"
            >
              <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="https://linkedin.com/company/alghrbiagolden"
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full bg-bg-royal/50 border border-gold-primary/35 flex items-center justify-center hover:bg-gold-primary hover:border-gold-primary text-gold-primary hover:text-bg-midnight transition-all duration-300 shadow-sm"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-11 h-11 rounded-full bg-bg-royal/50 border border-gold-primary/35 flex items-center justify-center hover:bg-gold-primary hover:border-gold-primary text-gold-primary hover:text-bg-midnight transition-all duration-300 shadow-sm"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="https://youtube.com/@alghrbiagolden"
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 rounded-full bg-bg-royal/50 border border-gold-primary/35 flex items-center justify-center hover:bg-gold-primary hover:border-gold-primary text-gold-primary hover:text-bg-midnight transition-all duration-300 shadow-sm"
              aria-label="YouTube"
            >
              <Youtube className="w-5 h-5" />
            </a>
          </div>

          {/* Centered Corporate Details (Naturally single-line on desktop, wraps cleanly under 200% zoom) */}
          <div className="text-center text-base text-slate-300 leading-relaxed font-el-messiri space-y-2 max-w-full">
            <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-semibold text-slate-100 list-none p-0 m-0">
              <li>شركة الغربية الذهبية للتطوير العقاري</li>
              <li aria-hidden="true" className="text-gold-primary/60">|</li>
              <li>سجل تجاري: <bdi dir="ltr" className="font-el-messiri tabular-nums">4030489953</bdi></li>
              <li aria-hidden="true" className="text-gold-primary/60">|</li>
              <li>الرقم الموحد: <bdi dir="ltr" className="font-el-messiri tabular-nums">920016581</bdi></li>
            </ul>
            <ul className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-slate-400 list-none p-0 m-0">
              <li>جدة، حي السلامة، طريق الأمير سلطان</li>
              <li aria-hidden="true" className="text-gold-primary/60">|</li>
              <li><bdi dir="ltr">info@alghrbia.sa</bdi></li>
              <li aria-hidden="true" className="text-gold-primary/60">|</li>
              <li><bdi dir="ltr">Golden Western Real Estate Development</bdi></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Footer Bottom Copyright Bar — clears elevated mobile/tablet FloatingContact FABs cleanly on spacing ladder */}
      <div className="w-full relative z-10 border-t border-white/[0.06] bg-[#040913]/95 backdrop-blur-md pt-8 pb-20">
        <div className="w-full px-4 sm:px-6 lg:px-0 lg:w-[var(--pf-framed-width)] mx-auto text-center text-slate-300 text-base">
          <p className="font-el-messiri tabular-nums" dir="ltr">
            &copy; {new Date().getFullYear()} GOLDEN WESTERN. All Rights Reserved.
          </p>
          <p className="text-slate-400 font-el-messiri mt-2">
            صُمم بالفخامة الرقمية لتلبية تطلعات الكود السعودي للبناء.
          </p>
        </div>
        <div className="h-20 lg:hidden" aria-hidden="true" />
      </div>
    </footer>
  );
}
