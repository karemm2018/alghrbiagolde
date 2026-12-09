// src/app/(website)/contact/page.tsx
import type { Metadata } from 'next';
import ContactPageClient from '@/components/contact/ContactPageClient';
import { buildRouteMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/lib/siteConfig';

export const revalidate = 3600;

export const metadata: Metadata = buildRouteMetadata({
  path: '/contact',
  fallbackTitle: 'تواصل معنا',
  fallbackDescription: `تواصل مع مستشاري ${SITE_CONFIG.legalName} عبر الرقم الموحد ${SITE_CONFIG.contact.unifiedNumber} أو الواتساب لحجز معاينة ميدانية في جدة والرياض.`,
  images: ['/hero-bg-3.webp'],
});

export default function ContactPage() {
  return <ContactPageClient />;
}
