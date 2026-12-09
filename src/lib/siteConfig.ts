// src/lib/siteConfig.ts
// Single source of truth for all company facts, URLs, brand strings, licences, branches, and social handles (T5, T8, T10).
// Note: Values currently reflect today's site strings until the client confirms B1–B6; changing a value here updates every page.

export interface BranchInfo {
  id: 'jeddah' | 'riyadh';
  tabLabel: string;
  title: string;
  address: string;
  phone: string;
  telHref: string;
  email: string;
  hours: string;
  mapsUrl: string;
  whatsappGreeting: string;
}

export interface SocialProfile {
  id: 'whatsapp' | 'instagram' | 'x' | 'linkedin' | 'youtube' | 'facebook';
  label: string;
  labelAr: string;
  handle: string;
  href: string;
  external: boolean;
  includeInSchema: boolean;
}

const PRIMARY_CONTACT = {
  unifiedNumber: '920016581',
  unifiedTelHref: 'tel:920016581',
  whatsappNumber: '966920016581',
  mobileNumber: '0558837846',
  mobileTelHref: 'tel:0558837846',
  /** Primary official email — used identically in Footer and Contact page (T5) */
  email: 'info@alghrbia.sa',
  emailHref: 'mailto:info@alghrbia.sa',
} as const;

const PRIMARY_ADDRESS = {
  full: 'جدة، حي السلامة، طريق الأمير سلطان',
  city: 'جدة',
  district: 'حي السلامة',
  street: 'طريق الأمير سلطان',
  country: 'المملكة العربية السعودية',
  countryCode: 'SA',
  mapsUrl: 'https://maps.google.com/?q=Al+Ghrbia+Golden+Jeddah',
} as const;

export const SITE_CONFIG = {
  /** Canonical public website origin (no trailing slash) */
  siteUrl: 'https://ugw.sa',

  /** Canonical short brand name appended ONCE by the root layout title template (T8) */
  brandName: 'الغربية الذهبية',
  /** Full legal company name */
  legalName: 'شركة الغربية الذهبية للتطوير العقاري',
  /** English brand mark printed beneath Arabic wordmark */
  brandNameEn: 'GOLDEN WESTERN',

  /** Default share image fallback (B6 — used only when record has no SEO image and no gallery photo) */
  defaultShareImage: '/hero-bg-luxury.webp',
  /** Official logo path for Organization JSON-LD */
  logoPath: '/logo-new.webp',

  /** Official contact numbers */
  contact: PRIMARY_CONTACT,

  /** Primary official legal address — used identically in Footer and Contact page (T5; B1 awaiting client decision) */
  address: PRIMARY_ADDRESS,

  /** Official Saudi real-estate & commercial licences */
  licences: {
    commercialRegister: '4030489953',
    fal: '1200021665',
    rega: '1100018593',
  },

  /** Corporate branches rendered in the Contact page branches block (T5) */
  branches: {
    jeddah: {
      id: 'jeddah',
      tabLabel: 'المركز الرئيسي (جدة)',
      title: 'المركز الرئيسي - جدة',
      address: PRIMARY_ADDRESS.full,
      phone: PRIMARY_CONTACT.unifiedNumber,
      telHref: PRIMARY_CONTACT.unifiedTelHref,
      email: PRIMARY_CONTACT.email,
      hours: 'الأحد - الخميس: 9:00 صباحاً - 6:00 مساءً',
      mapsUrl: PRIMARY_ADDRESS.mapsUrl,
      whatsappGreeting: 'السلام عليكم، أرغب في التواصل مع مكتب فرع جدة.',
    },
    riyadh: {
      id: 'riyadh',
      tabLabel: 'فرع نجد (الرياض)',
      title: 'مكتب فرع الرياض',
      address: 'برج الفيصلية، الطابق 18، طريق الملك فهد، العليا، الرياض',
      phone: PRIMARY_CONTACT.unifiedNumber,
      telHref: PRIMARY_CONTACT.unifiedTelHref,
      email: PRIMARY_CONTACT.email,
      hours: 'الأحد - الخميس: 9:00 صباحاً - 5:00 مساءً',
      mapsUrl: 'https://maps.google.com/?q=Al+Faisaliah+Tower+Riyadh',
      whatsappGreeting: 'السلام عليكم، أرغب في التواصل مع مكتب فرع الرياض.',
    },
  } satisfies Record<'jeddah' | 'riyadh', BranchInfo>,

  /** Official social profiles — single source for Footer, Contact page, and Organization sameAs JSON-LD */
  socials: [
    {
      id: 'instagram',
      label: 'Instagram',
      labelAr: 'إنستغرام',
      handle: '@alghrbiagolden',
      href: 'https://instagram.com/alghrbiagolden',
      external: true,
      includeInSchema: true,
    },
    {
      id: 'x',
      label: 'X (Twitter)',
      labelAr: 'منصة إكس',
      handle: '@alghrbiagolden',
      href: 'https://x.com/alghrbiagolden',
      external: true,
      includeInSchema: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      labelAr: 'لينكد إن',
      handle: 'company/alghrbiagolden',
      href: 'https://linkedin.com/company/alghrbiagolden',
      external: true,
      includeInSchema: true,
    },
    {
      id: 'youtube',
      label: 'YouTube',
      labelAr: 'يوتيوب',
      handle: 'Golden Western',
      href: 'https://youtube.com/@alghrbiagolden',
      external: true,
      includeInSchema: true,
    },
  ] satisfies SocialProfile[],
} as const;

export function buildAbsoluteUrl(pathname: string): string {
  const clean = pathname.startsWith('/') ? pathname : `/${pathname}`;
  return clean === '/' ? `${SITE_CONFIG.siteUrl}/` : `${SITE_CONFIG.siteUrl}${clean}`;
}
