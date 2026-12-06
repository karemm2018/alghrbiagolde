// src/components/layout/Navbar.tsx
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Building2, Briefcase, Info, Phone, X } from 'lucide-react';
import { useInquiryStore } from '../../store/useInquiryStore';

export default function Navbar() {
  const pathname = usePathname();
  const [showMobileMenu, setShowMobileMenu] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const openInquiry = useInquiryStore((state) => state.open);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'الرئيسية', icon: Home },
    { href: '/properties', label: 'العقارات', icon: Building2 },
    { href: '/projects', label: 'مشاريعنا', icon: Briefcase },
    { href: '/about', label: 'من نحن', icon: Info },
    { href: '/contact', label: 'التواصل', icon: Phone },
  ];

  return (
    <header
      className={`site-header-pill fixed top-2.5 sm:top-3 left-1/2 -translate-x-1/2 w-[calc(100%-1.5rem)] lg:w-[var(--pf-framed-width)] z-45 rounded-[2rem] sm:rounded-full transition-all duration-500 ${
        isScrolled ? 'liquid-glass-header-scrolled' : 'liquid-glass-header'
      }`}
    >
      <div className="site-header-inner px-2.5 sm:px-4 lg:px-3.5 xl:px-5 h-[3.125rem] sm:h-[3.625rem] lg:h-[3.75rem] flex items-center justify-between gap-2 overflow-hidden">
        {/* Logo (Right side in RTL) */}
        <Link href="/" className="flex items-center gap-2 sm:gap-2.5 cursor-pointer group/logo shrink-0">
          <div className="relative w-7 h-7 sm:w-8 sm:h-8 xl:w-9 xl:h-9 flex items-center justify-center transition-transform duration-300 group-hover/logo:scale-105 shrink-0 drop-shadow-[0_2px_6px_rgba(6,13,26,0.55)]">
            <Image
              src="/logo-new.webp"
              alt="الغربية الذهبية"
              width={40}
              height={40}
              className="object-contain w-full h-full"
              priority
            />
          </div>
          <div className="text-start flex flex-col justify-center">
            <span className="block text-sm font-bold text-white leading-tight font-el-messiri transition-colors duration-300 group-hover/logo:text-gold-pale whitespace-nowrap [text-shadow:0_1px_4px_rgba(6,13,26,0.75)]">
              الغربية الذهبية
            </span>
            <span className="block text-xs text-white/85 tracking-[0.06em] xl:tracking-[0.12em] font-serif uppercase font-medium mt-0.5 whitespace-nowrap leading-none [text-shadow:0_1px_3px_rgba(6,13,26,0.7)]">
              GOLDEN WESTERN
            </span>
          </div>
        </Link>

        {/* Navigation links (Center - Compact recessed smoked glass tray with sculpted depth tabs) */}
        <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 text-xs xl:text-sm font-semibold relative liquid-glass-nav-tray rounded-full p-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-2.5 xl:px-3.5 py-1.5 transition-all duration-300 flex items-center gap-1.5 rounded-full group ${
                  isActive
                    ? 'text-gold-pale font-bold [text-shadow:0_1px_4px_rgba(6,13,26,0.85)]'
                    : 'text-white/90 hover:text-white hover:bg-white/[0.11] hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.28),0_4px_12px_rgba(0,0,0,0.28)] [text-shadow:0_1px_3px_rgba(6,13,26,0.7)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    className="absolute inset-0 liquid-glass-nav-pill rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <Icon className={`w-3.5 h-3.5 xl:w-4 xl:h-4 transition-transform duration-300 group-hover:scale-110 z-10 ${isActive ? 'text-gold-light drop-shadow-[0_1px_2px_rgba(6,13,26,0.75)]' : 'text-white/75 group-hover:text-gold-light'}`} />
                <span className="relative z-10 whitespace-nowrap">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* CTA Button & Mobile Trigger (Left side in RTL) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            className="site-header-cta h-8 sm:h-9 px-4 lg:px-4 xl:px-6 text-xs xl:text-sm font-bold btn-premium-gold shrink-0 font-el-messiri whitespace-nowrap shadow-[0_6px_16px_rgba(201,169,110,0.32),inset_0_1.5px_1px_rgba(255,255,255,0.55),inset_0_-1.5px_2px_rgba(122,94,42,0.35)]"
            onClick={openInquiry}
          >
            <span>احجز جولتك <span className="site-header-cta-extra">الخاصة</span></span>
          </button>

          {/* Mobile Menu Toggle Button (Hidden on desktop >= 1024px) */}
          <button
            type="button"
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="lg:hidden w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center bg-white/[0.12] border border-white/25 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_4px_12px_rgba(0,0,0,0.3)] hover:bg-white/[0.20] hover:border-gold-primary/60 hover:text-gold-light transition-all duration-300 cursor-pointer shrink-0"
            title="القائمة"
            aria-label="القائمة"
          >
            {showMobileMenu ? (
              <X className="w-4 h-4 text-gold-light" />
            ) : (
              <svg className="w-4 h-4 text-gold-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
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
            className="lg:hidden absolute top-full left-0 right-0 w-full mt-3 z-40 max-h-[75dvh] overflow-y-auto rounded-[2rem]"
          >
            <div className="p-5 bg-[#08172D]/82 backdrop-blur-2xl border border-white/25 rounded-[2rem] shadow-[0_24px_60px_rgba(0,0,0,0.75),inset_0_1.5px_1px_rgba(255,255,255,0.28)] flex flex-col gap-2.5">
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
