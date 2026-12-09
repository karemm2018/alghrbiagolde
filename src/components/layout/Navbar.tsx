// src/components/layout/Navbar.tsx
'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  NavHomeIcon,
  NavBuilding2Icon,
  NavBriefcaseIcon,
  NavCompareIcon,
  NavInfoIcon,
  NavPhoneIcon,
  NavCloseIcon,
} from '@/components/ui/NavIcons';
import { useInquiryStore } from '../../store/useInquiryStore';

interface NavbarProps {
  logo: React.ReactNode;
}

export default function Navbar({ logo }: NavbarProps) {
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

  // T21: Include /compare in primary header navigation
  const navLinks = [
    { href: '/', label: 'الرئيسية', icon: NavHomeIcon },
    { href: '/properties', label: 'العقارات', icon: NavBuilding2Icon },
    { href: '/projects', label: 'مشاريعنا', icon: NavBriefcaseIcon },
    { href: '/compare', label: 'المقارنة', icon: NavCompareIcon },
    { href: '/about', label: 'من نحن', icon: NavInfoIcon },
    { href: '/contact', label: 'التواصل', icon: NavPhoneIcon },
  ];

  return (
    <header
      className={`site-header-pill fixed top-2.5 sm:top-3 left-1/2 -translate-x-1/2 w-[calc(100%-1.5rem)] lg:w-[var(--pf-framed-width)] z-45 rounded-[2rem] sm:rounded-full transition-all duration-500 ${
        isScrolled ? 'liquid-glass-header-scrolled' : 'liquid-glass-header'
      }`}
    >
      <div className="site-header-inner px-3 sm:px-4 lg:px-3 xl:px-6 h-[3.5rem] sm:h-[3.75rem] lg:h-[3.875rem] flex items-center justify-between gap-2 overflow-hidden">
        {/* Logo (Right side in RTL) */}
        <div className="flex items-center gap-2 sm:gap-3 group/logo shrink-0">
          <Link
            href="/"
            prefetch={pathname === '/' ? false : undefined}
            aria-label="الغربية الذهبية - الرئيسية"
            className="relative w-12 h-11 sm:w-14 sm:h-11 lg:w-14 lg:h-11 xl:w-16 xl:h-12 flex items-center justify-center transition-transform duration-300 group-hover/logo:scale-105 shrink-0 drop-shadow-[0_2px_8px_rgba(6,13,26,0.6)] cursor-pointer"
          >
            {logo}
          </Link>
          <div className="text-start flex flex-col justify-center">
            <Link
              href="/"
              prefetch={pathname === '/' ? false : undefined}
              className="block pf-type-lead font-bold text-white leading-tight font-el-messiri transition-colors duration-300 group-hover/logo:text-gold-pale whitespace-nowrap [text-shadow:0_1px_4px_rgba(6,13,26,0.75)] cursor-pointer"
            >
              الغربية الذهبية
            </Link>
            <span className="block text-xs text-white/60 tracking-[0.04em] xl:tracking-[0.09em] font-el-messiri uppercase font-normal mt-1 whitespace-nowrap leading-none [text-shadow:0_1px_2px_rgba(6,13,26,0.65)]">
              GOLDEN WESTERN
            </span>
          </div>
        </div>

        {/* Navigation links (Center - Compact recessed smoked glass tray with softly curved tabs) */}
        <nav className="hidden lg:flex items-center gap-1 text-sm font-normal relative liquid-glass-nav-tray rounded-2xl p-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                prefetch={isActive || link.href === '/compare' ? false : undefined}
                className={`relative h-11 px-2 xl:px-3 transition-all duration-300 flex items-center gap-1 xl:gap-2 rounded-xl group ${
                  isActive
                    ? 'text-gold-pale font-semibold [text-shadow:0_1px_3px_rgba(6,13,26,0.8)]'
                    : 'text-white/80 font-normal hover:text-white hover:bg-white/[0.08] hover:shadow-[inset_0_1px_1px_rgba(255,255,255,0.16),0_4px_10px_rgba(0,0,0,0.22)] [text-shadow:0_1px_2px_rgba(6,13,26,0.65)]'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 liquid-glass-nav-pill rounded-xl transition-all duration-300"
                  />
                )}
                <Icon
                  className={`w-3.5 h-3.5 stroke-[1.75] transition-transform duration-300 group-hover:scale-110 z-10 ${
                    isActive
                      ? 'text-gold-light drop-shadow-[0_1px_2px_rgba(6,13,26,0.75)]'
                      : 'text-white/65 group-hover:text-gold-light'
                  }`}
                />
                <span className="relative z-10 whitespace-nowrap">{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* CTA Button & Mobile Trigger (Left side in RTL) */}
        <div className="flex items-center gap-1 lg:gap-2 shrink-0">
          <button
            type="button"
            className="site-header-cta h-11 p-0 bg-transparent border-0 items-center justify-center shrink-0 cursor-pointer group/cta"
            onClick={openInquiry}
          >
            <span className="h-9 lg:h-10 px-3 lg:px-4 text-sm font-semibold btn-premium-gold inline-flex items-center justify-center font-el-messiri whitespace-nowrap shadow-[0_6px_16px_rgba(201,169,110,0.32),inset_0_1.5px_1px_rgba(255,255,255,0.55),inset_0_-1.5px_2px_rgba(122,94,42,0.35)]">
              <span>
                احجز جولتك <span className="site-header-cta-extra">الخاصة</span>
              </span>
            </span>
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="lg:hidden w-11 h-11 p-0 bg-transparent border-0 flex items-center justify-center cursor-pointer shrink-0 group/menu"
            title="القائمة"
            aria-label="القائمة"
            aria-expanded={showMobileMenu}
          >
            <span className="w-9 h-9 rounded-full flex items-center justify-center bg-white/[0.12] border border-white/25 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_4px_12px_rgba(0,0,0,0.3)] group-hover/menu:bg-white/[0.20] group-hover/menu:border-gold-primary/60 group-hover/menu:text-gold-light transition-all duration-300">
              {showMobileMenu ? (
                <NavCloseIcon className="w-4 h-4 text-gold-light" />
              ) : (
                <svg className="w-4 h-4 text-gold-light" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer Dropdown (Pure CSS transition — keeps framer-motion off initial bundle, T26) */}
      {showMobileMenu && (
        <div className="lg:hidden absolute top-full left-0 right-0 w-full mt-3 z-40 max-h-[75dvh] overflow-y-auto rounded-2xl animate-fade-in">
          <div className="p-6 bg-[#071326]/92 backdrop-blur-2xl border border-gold-primary/30 rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.82),inset_0_1px_1px_rgba(255,255,255,0.18)] flex flex-col gap-3">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  prefetch={isActive || link.href === '/compare' ? false : undefined}
                  onClick={() => setShowMobileMenu(false)}
                  className={`pf-control h-11 text-sm transition-all flex items-center gap-3 rounded-xl border ${
                    isActive
                      ? 'text-gold-primary font-bold bg-gold-primary/10 border-gold-primary/30 shadow-[inset_0_1px_10px_rgba(201,169,110,0.05)]'
                      : 'text-slate-300 hover:text-white border-transparent hover:bg-white/5'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-gold-primary' : 'text-slate-400'}`} />
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="ms-auto w-1.5 h-1.5 rounded-full bg-gold-primary shadow-[0_0_8px_#C9A96E]" />
                  )}
                </Link>
              );
            })}

            <button
              type="button"
              onClick={() => {
                setShowMobileMenu(false);
                openInquiry();
              }}
              className="w-full mt-2 h-11 pf-control rounded-xl btn-premium-gold text-sm font-bold font-el-messiri flex items-center justify-center gap-2"
            >
              احجز جولتك الخاصة
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
