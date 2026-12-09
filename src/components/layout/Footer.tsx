// src/components/layout/Footer.tsx
import React from 'react';
import ServerImage from '@/components/ui/ServerImage';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/siteConfig';
import { CONTACT_INFO, buildWhatsAppUrl } from '@/lib/contact';
import {
  NavPhoneIcon as Phone,
  NavMailIcon as Mail,
  NavMapPinIcon as MapPin,
  NavBuilding2Icon as Building2,
  NavHomeIcon as Home,
  NavBuildingIcon as Building,
  NavLayersIcon as Layers,
  NavInfoIcon as Info,
  NavPhoneCallIcon as PhoneCall,
  NavCompareIcon as ArrowLeftRight,
} from '@/components/ui/NavIcons';
import {
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
} from '@/components/ui/SocialIcons';

const QUICK_LINKS = [
  { href: '/', label: 'الرئيسية', Icon: Home },
  { href: '/properties', label: 'الوحدات العقارية', Icon: Building },
  { href: '/projects', label: 'مشاريعنا', Icon: Layers },
  { href: '/compare', label: 'المقارنة الذكية', Icon: ArrowLeftRight },
  { href: '/about', label: 'من نحن', Icon: Info },
  { href: '/contact', label: 'تواصل معنا', Icon: PhoneCall },
];

const FEATURED_PROJECTS = [
  { href: '/projects/abu-hail-avenue', label: 'مجمع أبو هايل أفينيو' },
  { href: '/property/saeed-plan-premium-villa', label: 'فيلا مخطط السعيد' },
  { href: '/projects/amal-stars', label: 'مشروع أمل ستارز' },
];

const SOCIAL_ICON_MAP = {
  instagram: <InstagramIcon className="w-4 h-4" />,
  x: (
    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
  linkedin: <LinkedinIcon className="w-4 h-4" />,
  youtube: <YoutubeIcon className="w-4 h-4" />,
} as const;

const SOCIAL_LINKS = [
  {
    href: buildWhatsAppUrl(),
    label: 'WhatsApp',
    external: true,
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.454 5.709 1.455h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
  },
  ...SITE_CONFIG.socials.map((s) => ({
    href: s.href,
    label: s.label,
    external: s.external,
    icon: SOCIAL_ICON_MAP[s.id],
  })),
];

export default function Footer() {
  return (
    <footer
      className="relative bg-[#060D1A] bg-gradient-to-b from-[#060D1A] via-[#091426] to-[#050B16] pt-16 pb-0 overflow-hidden flex flex-col justify-between"
      dir="rtl"
    >
      {/* Architectural Champagne Gold Top Hairline */}
      <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-gold-primary/60 to-transparent z-20" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[38rem] h-[10rem] bg-gradient-to-r from-transparent via-gold-primary/[0.06] to-transparent rounded-full blur-3xl pointer-events-none z-0" />

      {/* Subtle Skyline Watermark */}
      <div className="absolute inset-0 select-none pointer-events-none z-0 footer-parallax-bg" />

      <div className="relative w-full px-6 sm:px-8 lg:px-0 lg:w-[var(--pf-framed-width)] mx-auto z-10">
        {/* Main 4-Column Architectural Grid (Strict 4 columns on desktop >= 1024px) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[minmax(0,3.4fr)_minmax(0,1.9fr)_minmax(0,2.1fr)_minmax(0,3.6fr)] gap-8 lg:gap-4 xl:gap-8 pb-12 text-start">
          {/* Column 1: Brand Identity & Official Accreditations */}
          <div className="flex flex-col space-y-4 min-w-0">
            <div className="inline-flex items-center gap-3 w-fit group">
              <Link
                href="/"
                aria-label={`${SITE_CONFIG.brandName} - الرئيسية`}
                className="relative w-11 h-11 flex items-center justify-center shrink-0"
              >
                <ServerImage
                  src={SITE_CONFIG.logoPath}
                  alt={SITE_CONFIG.brandName}
                  width={44}
                  height={44}
                  className="object-contain"
                />
              </Link>
              <div>
                <Link
                  href="/"
                  className="block text-base font-bold text-white group-hover:text-gold-light transition-colors leading-tight font-el-messiri"
                >
                  {SITE_CONFIG.brandName}
                </Link>
                <p className="text-xs text-gold-primary/85 tracking-[0.2em] font-serif uppercase font-medium mt-1">
                  {SITE_CONFIG.brandNameEn}
                </p>
              </div>
            </div>

            <p className="text-base text-slate-300 leading-relaxed font-el-messiri max-w-[22rem]">
              نطوّر مجتمعات سكنية وفللاً فاخرة بمعايير معمارية راقية.
            </p>

            {/* Sleek Smoked-Glass Official Accreditation Plaques — Equal Width & Height, Subtle Radius */}
            <div className="grid grid-cols-2 gap-3 pt-2 w-full max-w-[24rem]">
              <div className="min-h-[8.5rem] h-full flex flex-col justify-between gap-3 p-4 rounded-lg bg-[#081427]/92 border border-gold-primary/40 shadow-[0_10px_28px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.1)]">
                <div className="w-full h-12 bg-white rounded-md px-3 py-2 flex items-center justify-center shadow-sm">
                  <ServerImage
                    src="/fal.webp"
                    alt="ترخيص فال العقاري"
                    width={96}
                    height={32}
                    className="object-contain h-8 w-auto max-w-full"
                  />
                </div>
                <div className="min-w-0 text-center">
                  <span className="block text-xs text-slate-300 leading-snug">الترخيص العقاري (فال)</span>
                  <span className="block text-sm font-bold text-gold-light font-el-messiri tabular-nums mt-1">
                    {SITE_CONFIG.licences.fal}
                  </span>
                </div>
              </div>

              <div className="min-h-[8.5rem] h-full flex flex-col justify-between gap-3 p-4 rounded-lg bg-[#081427]/92 border border-gold-primary/40 shadow-[0_10px_28px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.1)]">
                <div className="w-full h-12 bg-white rounded-md px-3 py-2 flex items-center justify-center shadow-sm">
                  <ServerImage
                    src="/rega_logo.webp"
                    alt="الهيئة العامة للعقار"
                    width={112}
                    height={32}
                    className="object-contain h-8 w-auto max-w-full"
                  />
                </div>
                <div className="min-w-0 text-center">
                  <span className="block text-xs text-slate-300 leading-snug">الهيئة العامة للعقار</span>
                  <span className="block text-sm font-bold text-gold-light font-el-messiri tabular-nums mt-1">
                    {SITE_CONFIG.licences.rega}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col space-y-4 min-w-0">
            <h3 className="flex items-center gap-2 text-base font-bold text-white font-el-messiri">
              <span className="w-1.5 h-4 rounded-full bg-gold-primary shrink-0" aria-hidden="true" />
              <span>روابط سريعة</span>
            </h3>
            <ul className="space-y-3 text-base">
              {QUICK_LINKS.map(({ href, label, Icon }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group inline-flex items-center gap-2 text-slate-300 hover:text-gold-light transition-colors duration-200 font-el-messiri max-w-full"
                  >
                    <Icon
                      className="w-4 h-4 text-gold-primary/80 group-hover:text-gold-light transition-colors shrink-0"
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Featured Projects */}
          <div className="flex flex-col space-y-4 min-w-0">
            <h3 className="flex items-center gap-2 text-base font-bold text-white font-el-messiri">
              <span className="w-1.5 h-4 rounded-full bg-gold-primary shrink-0" aria-hidden="true" />
              <span>مشاريعنا الفاخرة</span>
            </h3>
            <ul className="space-y-3 text-base">
              {FEATURED_PROJECTS.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group inline-flex items-center gap-2 text-slate-300 hover:text-gold-light transition-colors duration-200 font-el-messiri max-w-full"
                  >
                    <Building2
                      className="w-4 h-4 text-gold-primary/80 group-hover:text-gold-light transition-colors shrink-0"
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Unified Direct Contact (Single source of truth — uniform right icon alignment) */}
          <div className="flex flex-col space-y-4 min-w-0">
            <h3 className="flex items-center gap-2 text-base font-bold text-white font-el-messiri">
              <span className="w-1.5 h-4 rounded-full bg-gold-primary shrink-0" aria-hidden="true" />
              <span>التواصل المباشر</span>
            </h3>

            <div className="space-y-2 text-sm xl:text-base text-slate-200">
              <a
                href={CONTACT_INFO.unifiedTelHref}
                className="flex items-center justify-start gap-2 xl:gap-3 h-12 px-3 xl:px-4 rounded-xl bg-[#081427]/90 border border-gold-primary/30 hover:border-gold-primary/65 hover:bg-[#0D1E38] transition-all duration-250 shadow-[0_6px_18px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)] min-w-0"
              >
                <span className="w-8 h-8 rounded-lg bg-gold-primary/15 border border-gold-primary/35 flex items-center justify-center text-gold-primary shrink-0">
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span className="font-normal text-white font-el-messiri whitespace-nowrap">
                  الرقم الموحد:{' '}
                  <bdi dir="ltr" className="font-semibold tabular-nums text-gold-light">
                    {CONTACT_INFO.unifiedNumber}
                  </bdi>
                </span>
              </a>

              <a
                href={CONTACT_INFO.mobileTelHref}
                className="flex items-center justify-start gap-2 xl:gap-3 h-12 px-3 xl:px-4 rounded-xl bg-[#081427]/90 border border-gold-primary/30 hover:border-gold-primary/65 hover:bg-[#0D1E38] transition-all duration-250 shadow-[0_6px_18px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)] min-w-0"
              >
                <span className="w-8 h-8 rounded-lg bg-gold-primary/15 border border-gold-primary/35 flex items-center justify-center text-gold-primary shrink-0">
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span className="font-normal text-white font-el-messiri tabular-nums whitespace-nowrap" dir="ltr">
                  {CONTACT_INFO.mobileNumber}
                </span>
              </a>

              <div className="flex items-center justify-start gap-2 xl:gap-3 h-12 px-3 xl:px-4 rounded-xl bg-[#081427]/90 border border-gold-primary/30 shadow-[0_6px_18px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)] min-w-0">
                <span className="w-8 h-8 rounded-lg bg-gold-primary/15 border border-gold-primary/35 flex items-center justify-center text-gold-primary shrink-0">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span className="text-slate-200 font-el-messiri leading-snug whitespace-nowrap">
                  {SITE_CONFIG.address.full}
                </span>
              </div>

              <a
                href={CONTACT_INFO.emailHref}
                className="flex items-center justify-start gap-2 xl:gap-3 h-12 px-3 xl:px-4 rounded-xl bg-[#081427]/90 border border-gold-primary/30 hover:border-gold-primary/65 hover:bg-[#0D1E38] transition-all duration-250 shadow-[0_6px_18px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.08)] min-w-0"
              >
                <span className="w-8 h-8 rounded-lg bg-gold-primary/15 border border-gold-primary/35 flex items-center justify-center text-gold-primary shrink-0">
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <span className="text-slate-200 font-el-messiri whitespace-nowrap truncate" dir="ltr">
                  {CONTACT_INFO.email}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Social Strip — Social icons ABOVE company copyright on mobile, side-by-side on desktop */}
      <div className="w-full relative z-10 border-t border-white/10 bg-[#040913] pt-6 pb-20 lg:pb-8">
        <div className="w-full px-6 sm:px-8 lg:px-0 lg:w-[var(--pf-framed-width)] mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-6 text-center md:text-start">
          <div className="space-y-1 font-el-messiri">
            <ul className="flex flex-wrap items-center justify-center md:justify-start gap-x-3 gap-y-1 text-base text-slate-200 list-none p-0 m-0">
              <li className="font-semibold text-white">{SITE_CONFIG.legalName}</li>
              <li aria-hidden="true" className="text-gold-primary/60">•</li>
              <li className="text-slate-300">
                سجل تجاري: <bdi dir="ltr" className="tabular-nums text-gold-light">{SITE_CONFIG.licences.commercialRegister}</bdi>
              </li>
            </ul>
            <p className="text-xs text-slate-400">
              &copy; {new Date().getFullYear()} {SITE_CONFIG.brandName}. جميع الحقوق محفوظة.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {SOCIAL_LINKS.map(({ href, label, external, icon }) => (
              <a
                key={label}
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="w-11 h-11 rounded-xl bg-[#081427]/90 border border-gold-primary/35 flex items-center justify-center text-gold-primary hover:bg-gold-primary hover:border-gold-primary hover:text-bg-midnight transition-all duration-250 shadow-[0_6px_16px_rgba(0,0,0,0.35)]"
                aria-label={label}
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
        <div className="h-20 lg:hidden" aria-hidden="true" />
      </div>
    </footer>
  );
}
