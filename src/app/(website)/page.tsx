// src/app/(website)/page.tsx
import type { Metadata } from 'next';
import HomePageClient from '@/components/home/HomePageClient';
import RequestPropertyBanner from '@/components/home/RequestPropertyBanner';
import VirtualTourSection from '@/components/home/VirtualTourSection';
import WhyUsSection from '@/components/home/WhyUsSection';
import PartnersMarquee from '@/components/home/PartnersMarquee';
import ServerImage from '@/components/ui/ServerImage';
import {
  LazyProjectHighlightSection,
  LazyContactFormSection,
  LazyTestimonialsSection,
} from '@/components/home/BelowFoldHomeIslands';
import { getPublishedCatalog } from '@/lib/catalog';
import { buildHomeMetadata } from '@/lib/seo';

// T25: ISR caching on Home route (revalidates every 60s + on-demand via revalidateTag('catalog'))
export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const { properties, projects, seoSettings } = await getPublishedCatalog();
  return buildHomeMetadata(seoSettings, properties, projects);
}

export default async function HomePage() {
  const { properties, projects } = await getPublishedCatalog();
  const heroSlides = [
    '/hero-bg-3.webp',
    '/hero-bg-luxury.webp',
    '/hero-bg-2.webp',
  ].map((imgSrc, index) => (
    <ServerImage
      key={imgSrc}
      src={imgSrc}
      alt={`خلفية الهيكل الفخم ${index + 1}`}
      fill
      preload={index === 0}
      loading={index === 0 ? undefined : 'lazy'}
      sizes="100vw"
      className="object-cover"
    />
  ));

  return (
    <div
      className="relative min-h-screen bg-bg-midnight text-text-primary overflow-x-clip font-el-messiri"
      dir="rtl"
    >
      {/* Sections 1–4: Hero, Search Bar, Cities, and Deferred Property Listings */}
      <HomePageClient properties={properties} heroSlides={heroSlides} />

      {/* Section 5: Request Property Banner (Zero-JS Server Component + deferred calligraphy font) */}
      <RequestPropertyBanner />

      {/* Section 6: Major Real-Estate Projects Showcase (Viewport-deferred chunk) */}
      <LazyProjectHighlightSection projects={projects} />

      {/* Section 7: Interactive 360° Virtual Tour (Server Component + lazy PanoramaViewer) */}
      <VirtualTourSection />

      {/* Section 8: Contact Form Section (Viewport-deferred chunk, zero Zod on client) */}
      <LazyContactFormSection />

      {/* Section 9: Why Us Section (Zero-JS Server Component) */}
      <WhyUsSection />

      {/* Section 10: Testimonials Carousel (Viewport-deferred chunk) */}
      <LazyTestimonialsSection />

      {/* Section 11: Success Partners Marquee (Zero-JS Server Component) */}
      <PartnersMarquee />
    </div>
  );
}
