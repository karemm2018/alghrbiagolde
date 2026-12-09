// src/app/(website)/about/page.tsx
import type { Metadata } from 'next';
import AboutPageClient from '@/components/about/AboutPageClient';
import { buildRouteMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/siteConfig';

export const revalidate = 3600;

export const metadata: Metadata = buildRouteMetadata({
  path: '/about',
  fallbackTitle: 'من نحن',
  fallbackDescription: `تعرف على ${SITE_CONFIG.legalName} — خبرتنا في التطوير العقاري وبناء المجمعات السكنية الفاخرة في جدة والرياض وفق الكود السعودي للبناء.`,
  images: ['/hero-bg-2.webp'],
});

export default function AboutPage() {
  return <AboutPageClient />;
}
