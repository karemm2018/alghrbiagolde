// src/components/layout/Navbar.tsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Building2, Briefcase, Info, Phone, X } from 'lucide-react';
import { useInquiryStore } from '../../store/useInquiryStore';

export default function Navbar() {
  const pathname = usePathname();
  const [showMobileMenu, setShowMobileMenu] = useState<boolean>(false);
  const openInquiry = useInquiryStore((state) => state.open);

  const navLinks = [
    { href: '/', label: 'الرئيسية', icon: Home },
    { href: '/properties', label: 'العقارات', icon: Building2 },
    { href: '/projects', label: 'مشاريعنا', icon: Briefcase },
    { href: '/about', label: 'من نحن', icon: Info },
    { href: '/contact', label: 'التواصل', icon: Phone },
  ];

  return (
    <header className="site-header-pill fixed top-3 sm:top-4 left-1/2 -translate-x-1/2 w-[min(calc(100%-1.5rem),84rem)] lg:w-[min(80%,84rem)] z-45 bg-gradient-to-b from-[#0D213F]/90 to-[#08172D]/95 backdrop-blur-2xl border border-gold-primary/25 rounded-[2.2rem] sm:rounded-full transition-all duration-500 shadow-[0_20px_50px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.15)] hover:border-gold-primary/45 hover:shadow-[0_20px_60px_rgba(201,169,110,0.1),inset_0_1px_1px_rgba(255,255,255,0.2)]">
      <div className="site-header-inner px-3 sm:px-8 lg:px-10 h-14 sm:h-20 flex items-center justify-between overflow-hidden">
        {/* Logo (Right side in RTL) */}
        <Link href="/" className="flex items-center gap-2 sm:gap-3 cursor-pointer group/logo shrink-0">
          <div className="relative w-8 h-8 sm:w-12 sm:h-12 flex items-center justify-center transition-transform duration-300 group-hover/logo:scale-105">
            <Image
              src="/logo-new.webp"
              alt="الغربية الذهبية"
              width={48}
              height={48}
              className="object-contain w-full h-full"
              priority
            />
          </div>
          <div className="text-start flex flex-col justify-center">
            <span className="block text-xs sm:text-sm font-bold text-white leading-tight font-el-messiri transition-colors duration-300 group-hover/logo:text-white whitespace-nowrap">
              الغربية الذهبية
            </span>
            <span className="block text-[0.5rem] sm:text-[0.5625rem] text-white/80 tracking-[0.28em] sm:tracking-[0.36em] font-serif uppercase font-medium mt-0.5 sm:mt-1 whitespace-nowrap">
              GOLDEN WESTERN
            </span>
          </div>
        </Link>

        {/* Navigation links (Center - Displays when header container >= 54rem) */}
        <nav className="site-nav-desktop items-center gap-1 xl:gap-1.5 text-xs xl:text-sm font-semibold relative bg-[#060D1A]/40 border border-white/5 rounded-full p-1 xl:p-1.5 shadow-[inset_0_1px_1px_rgba(0,0,0,0.3)]">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3 xl:px-4 py-1.5 xl:py-2 transition-all duration-300 flex items-center gap-1.5 xl:gap-2 rounded-full group ${
                  isActive
                    ? 'text-gold-primary font-bold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    className="absolute inset-0 bg-gold-primary/10 border border-gold-primary/30 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon className={`w-3.5 h-3.5 xl:w-4 xl:h-4 transition-transform duration-300 group-hover:scale-110 z-10 ${isActive ? 'text-gold-primary' : 'text-slate-400 group-hover:text-gold-primary/85'}`} />
                <span className="relative z-10 whitespace-nowrap">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* CTA Button & Mobile Trigger (Left side in RTL) */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <button
            type="button"
            className="site-header-cta py-1.5 px-3 sm:py-2.5 sm:px-5 text-xs font-bold btn-premium-gold shrink-0 font-el-messiri"
            onClick={openInquiry}
          >
            <span>احجز جولتك <span className="site-header-cta-extra">الخاصة</span></span>
          </button>

          {/* Mobile Menu Toggle Button (Displays when header container < 54rem) */}
          <button
            type="button"
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="site-nav-mobile-btn w-10 h-10 rounded-full flex items-center justify-center border border-white/10 text-slate-300 hover:text-gold-primary transition-colors cursor-pointer shrink-0"
            title="القائمة"
            aria-label="القائمة"
          >
            {showMobileMenu ? (
              <X className="w-4 h-4 sm:w-5 sm:h-5 text-gold-primary" />
            ) : (
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gold-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer Dropdown */}
      <AnimatePresence>
        {showMobileMenu && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="site-nav-mobile-drawer absolute top-full left-0 right-0 w-full mt-3 z-40 max-h-[75dvh] overflow-y-auto rounded-[2rem]"
          >
            <div className="p-5 bg-gradient-to-b from-[#0D213F]/95 to-[#08172D]/98 backdrop-blur-2xl border border-gold-primary/20 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.1)] flex flex-col gap-2.5">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                const Icon = link.icon;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setShowMobileMenu(false)}
                    className={`px-4 py-3 text-xs sm:text-sm transition-all flex items-center gap-3 rounded-xl border ${
                      isActive
                        ? 'text-gold-primary font-bold bg-gold-primary/10 border-gold-primary/30 shadow-[inset_0_1px_10px_rgba(201,169,110,0.05)]'
                        : 'text-slate-300 hover:text-white border-transparent hover:bg-white/5'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-gold-primary' : 'text-slate-400'}`} />
                    <span>{link.label}</span>
                    {isActive && <span className="ms-auto w-1.5 h-1.5 rounded-full bg-gold-primary shadow-[0_0_8px_#C9A96E]"></span>}
                  </Link>
                );
              })}

              <button
                type="button"
                onClick={() => { setShowMobileMenu(false); openInquiry(); }}
                className="w-full mt-2 py-3 px-4 rounded-xl btn-premium-gold text-xs font-bold font-el-messiri flex items-center justify-center gap-2"
              >
                احجز جولتك الخاصة
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
