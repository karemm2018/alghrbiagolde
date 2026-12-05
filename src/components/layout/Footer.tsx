// src/components/layout/Footer.tsx
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Phone, Mail, MapPin, Building2, ArrowUpLeft, Home, Building, Layers, Info, PhoneCall, Instagram, Linkedin, Facebook, Youtube } from 'lucide-react';
import { useInquiryStore } from '../../store/useInquiryStore';

export default function Footer() {
  const openInquiry = useInquiryStore((state) => state.open);

  return (
    <footer className="relative bg-gradient-to-b from-[#060D1A] via-[#0A1628] to-[#060D1A] pt-24 pb-0 overflow-hidden flex flex-col justify-between" dir="rtl">
      {/* Premium gradient top divider */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#C9A96E]/50 to-transparent z-20" />
      {/* Glow overlay */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[43.75rem] h-[12.5rem] bg-gradient-to-r from-brand-primary/10 via-gold-primary/10 to-brand-primary/10 rounded-full blur-3xl -z-10"></div>

      {/* Skyline Background - Parallax */}
      <div className="absolute inset-0 select-none pointer-events-none z-0 footer-parallax-bg" />

      <div className="relative w-[min(calc(100%-2rem),78rem)] lg:w-[min(73vw,78rem)] mx-auto px-4 sm:px-6 lg:px-8 z-10">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 mb-16 text-right">

          {/* Column 1: Brand & Credentials */}
          <div className="flex flex-col space-y-6">
            <div className="flex items-center gap-3 text-right">
              <div className="relative w-14 h-14 flex items-center justify-center">
                <Image
                  src="/logo-new.webp"
                  alt="الغربية الذهبية"
                  width={52}
                  height={52}
                  className="object-contain"
                />
              </div>
              <div>
                <h4 className="text-xl font-extrabold text-white leading-tight font-el-messiri">
                  الغربية الذهبية
                </h4>
                <p className="text-xs text-white/80 tracking-[0.2em] font-serif uppercase font-medium mt-1">
                  GOLDEN WESTERN
                </p>
              </div>
            </div>

            <p className="text-base text-slate-300 leading-relaxed font-el-messiri">
              أرقى المجمعات السكنية والفلل الفاخرة في المملكة العربية السعودية. نجسّد الفخامة في كل تفصيل إنشائي وتصميمي لنقدم تجربة عيش تليق بتطلعات عملائنا.
            </p>

            {/* License Cards */}
            <div className="space-y-3 pt-2">
              {/* License Row */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-slate-200 shadow-sm hover:border-gold-primary/50 transition-all duration-300">
                <div className="text-right">
                  <span className="block text-xs text-slate-500">الترخيص العقاري (فال)</span>
                  <span className="block text-sm font-bold text-slate-800 font-mono">1200021665</span>
                </div>
                <div className="relative w-11 h-11 flex items-center justify-center shrink-0">
                  <Image
                    src="/fal.webp"
                    alt="ترخيص فال العقاري"
                    width={44}
                    height={44}
                    className="object-contain"
                  />
                </div>
              </div>

              {/* Rega Card */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-slate-200 shadow-sm hover:border-gold-primary/50 transition-all duration-300">
                <div className="text-right">
                  <span className="block text-xs text-slate-500">الهيئة العامة للعقار</span>
                  <span className="block text-sm font-bold text-slate-800 font-mono">الترخيص: 1100018593</span>
                </div>
                <div className="relative w-18 h-10 flex items-center justify-center shrink-0">
                  <Image
                    src="/rega_logo.webp"
                    alt="الهيئة العامة للعقار"
                    width={72}
                    height={40}
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col space-y-5">
            <h3 className="text-lg font-bold text-white border-s-2 border-gold-primary ps-3 leading-none font-el-messiri">روابط سريعة</h3>
            <ul className="space-y-2.5 text-base text-slate-200">
              {[
                { href: '/', label: 'الرئيسية', Icon: Home },
                { href: '/properties', label: 'الوحدات العقارية المعروضة', Icon: Building },
                { href: '/projects', label: 'مشاريعنا المميزة', Icon: Layers },
                { href: '/about', label: 'لماذا الغربية الذهبية؟', Icon: Info },
                { href: '/contact', label: 'اتصل بنا', Icon: PhoneCall },
              ].map(({ href, label, Icon }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group flex items-center justify-between gap-1.5 px-2.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-gold-primary/50 hover:bg-gold-primary/[0.09] text-slate-100 hover:text-gold-light transition-all duration-300 font-el-messiri"
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <Icon className="w-4 h-4 text-gold-primary shrink-0" aria-hidden="true" />
                      <span className="leading-snug">{label}</span>
                    </span>
                    <ArrowUpLeft className="w-4 h-4 text-gold-primary/75 group-hover:text-gold-primary group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Featured Projects */}
          <div className="flex flex-col space-y-5">
            <h3 className="text-lg font-bold text-white border-s-2 border-gold-primary ps-3 leading-none font-el-messiri">مشاريعنا الفاخرة</h3>
            <ul className="space-y-2.5 text-base text-slate-200">
              {[
                { href: '/projects/abu-hail-avenue', label: 'مجمع أبو هايل أفينيو', badge: 'متاح' },
                { href: '/property/saeed-plan-premium-villa', label: 'فيلا مخطط السعيد', badge: 'متاح' },
                { href: '/projects/amal-stars', label: 'مشروع أمل ستارز', badge: 'متاح' },
              ].map(({ href, label, badge }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-gold-primary/50 hover:bg-gold-primary/[0.09] text-slate-100 hover:text-gold-light transition-all duration-300 font-el-messiri"
                  >
                    <span className="flex items-start gap-2.5 min-w-0">
                      <Building2 className="w-4 h-4 text-gold-primary shrink-0 mt-1" aria-hidden="true" />
                      <span className="flex flex-col min-w-0">
                        <span className="leading-snug font-medium">{label}</span>
                        <span className="inline-flex items-center gap-1.5 mt-1 text-xs font-semibold text-status-available">
                          <span className="w-1.5 h-1.5 rounded-full bg-status-available shrink-0" aria-hidden="true" />
                          {badge}
                        </span>
                      </span>
                    </span>
                    <ArrowUpLeft className="w-4 h-4 text-gold-primary/75 group-hover:text-gold-primary group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 shrink-0" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Private Consultation */}
          <div className="flex flex-col space-y-5">
            <h3 className="text-lg font-bold text-white border-s-2 border-gold-primary ps-3 leading-none font-el-messiri">الاستشارات العقارية</h3>
            <p className="text-base text-slate-300 leading-relaxed font-el-messiri">
              تواصل مباشر مع مستشارك العقاري لحجز جولات معاينة خاصة ومناقشة تفاصيل الحجز.
            </p>

            <div className="space-y-3 text-base text-slate-300">
              <a href="tel:920016581" className="flex items-center gap-2.5 px-3 py-3 rounded-xl bg-white/5 border border-white/10 hover:border-gold-primary/40 hover:bg-white/10 transition-all duration-300 shadow-sm">
                <Phone className="w-4 h-4 text-gold-primary shrink-0" aria-hidden="true" />
                <span className="font-bold text-white font-el-messiri whitespace-nowrap">الرقم الموحد: <bdi dir="ltr" className="font-mono">920016581</bdi></span>
              </a>

              <a href="tel:0558837846" className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-gold-primary/40 hover:bg-white/10 transition-all duration-300 shadow-sm">
                <Phone className="w-4 h-4 text-gold-primary shrink-0" />
                <span className="font-bold text-white font-mono" dir="ltr">0558837846</span>
              </a>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 shadow-sm hover:border-gold-primary/30 transition-all duration-300">
                <MapPin className="w-4 h-4 text-gold-primary shrink-0" />
                <span className="font-bold text-white">جدة ، حي الصفا</span>
              </div>

              <a href="mailto:info@alghrbia.sa" className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/10 hover:border-gold-primary/40 hover:bg-white/10 transition-all duration-300 shadow-sm">
                <Mail className="w-4 h-4 text-gold-primary shrink-0" />
                <span className="font-mono text-white">info@alghrbia.sa</span>
              </a>
            </div>

            <button
              type="button"
              onClick={openInquiry}
              className="w-full py-3 px-4 text-base btn-premium-gold cursor-pointer"
            >
              طلب جولة معاينة خاصة
            </button>
          </div>

        </div>

        {/* Social Row & Corporate details */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-6 mb-16 border-t border-white/5 relative z-10">
          {/* Social circle buttons */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-4 shrink-0">
            {/* WhatsApp */}
            <a href="https://api.whatsapp.com/send?phone=966558837846" target="_blank" rel="noopener noreferrer" className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-bg-royal/60 border border-gold-primary/35 flex items-center justify-center hover:bg-bg-royal hover:border-gold-primary text-gold-primary hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_rgba(201,169,110,0.4)] shadow-md" aria-label="WhatsApp">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.454 5.709 1.455h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
            </a>
            {/* Instagram */}
            <a href="https://instagram.com/alghrbiagolden" target="_blank" rel="noopener noreferrer" className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-bg-royal/60 border border-gold-primary/35 flex items-center justify-center hover:bg-bg-royal hover:border-gold-primary text-gold-primary hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_rgba(201,169,110,0.4)] shadow-md" aria-label="Instagram">
              <Instagram className="w-5 h-5" />
            </a>
            {/* X / Twitter */}
            <a href="https://x.com/alghrbiagolden" target="_blank" rel="noopener noreferrer" className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-bg-royal/60 border border-gold-primary/35 flex items-center justify-center hover:bg-bg-royal hover:border-gold-primary text-gold-primary hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_rgba(201,169,110,0.4)] shadow-md" aria-label="X (Twitter)">
              <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            {/* LinkedIn */}
            <a href="https://linkedin.com/company/alghrbiagolden" target="_blank" rel="noopener noreferrer" className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-bg-royal/60 border border-gold-primary/35 flex items-center justify-center hover:bg-bg-royal hover:border-gold-primary text-gold-primary hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_rgba(201,169,110,0.4)] shadow-md" aria-label="LinkedIn">
              <Linkedin className="w-5 h-5" />
            </a>
            {/* Facebook */}
            <a href="#" className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-bg-royal/60 border border-gold-primary/35 flex items-center justify-center hover:bg-bg-royal hover:border-gold-primary text-gold-primary hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_rgba(201,169,110,0.4)] shadow-md" aria-label="Facebook">
              <Facebook className="w-5 h-5" />
            </a>
            {/* YouTube */}
            <a href="https://youtube.com/@alghrbiagolden" target="_blank" rel="noopener noreferrer" className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-bg-royal/60 border border-gold-primary/35 flex items-center justify-center hover:bg-bg-royal hover:border-gold-primary text-gold-primary hover:text-white transition-all duration-300 hover:scale-110 hover:shadow-[0_0_15px_rgba(201,169,110,0.4)] shadow-md" aria-label="YouTube">
              <Youtube className="w-5 h-5" />
            </a>
          </div>

          {/* Corporate Registration Info */}
          <div className="text-center sm:text-right text-base text-slate-300 leading-relaxed font-el-messiri break-words max-w-full">
            <p className="font-semibold text-slate-200">شركة الغربية الذهبية للتطوير العقاري | سجل تجاري: 4030489953 | الرقم الموحد: <bdi dir="ltr">920016581</bdi></p>
            <p className="text-slate-400 break-all sm:break-normal mt-1">جدة، حي السلامة، طريق الأمير سلطان | البريد الإلكتروني: info@alghrbia.sa | Golden Western Real Estate Development</p>
          </div>
        </div>

      </div>

      {/* Skyline Footer Bottom Panel */}
      <div className="w-full relative z-10 border-t border-white/5 bg-[#060D1A]/90 backdrop-blur-md pt-8 pb-[clamp(4.5rem,8dvh,6rem)]">
        <div className="w-[min(calc(100%-2rem),78rem)] lg:w-[min(73vw,78rem)] mx-auto px-4 text-center text-slate-300 text-base">
          <p className="font-mono" dir="ltr">&copy; {new Date().getFullYear()} GOLDEN WESTERN. All Rights Reserved.</p>
          <p className="text-slate-400 font-el-messiri mt-1.5">
            صُمم بالفخامة الرقمية لتلبية تطلعات الكود السعودي للبناء.
          </p>
        </div>
      </div>
    </footer>
  );
}
