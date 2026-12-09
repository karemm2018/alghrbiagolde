// src/lib/seo.ts
// Unified metadata generator for every route (T7, T8).
// Reads dashboard SEO fields when non-whitespace, computes record-grounded defaults when empty,
// emits absolute canonicals from the route path (never from a field), and guarantees the brand appears ONCE.

import type { Metadata } from 'next';
import { SITE_CONFIG, buildAbsoluteUrl } from './siteConfig';
import { formatAreaWithUnit, getUnitTypeLabel } from './propertyFormat';
import type { Property, Project } from './mockData';
import type { SiteSeoSettings } from './catalog';

/**
 * Strips whitespace; returns empty string when blank/whitespace-only or when UGW_FORCE_BLANK_SEO=1 (used by T11 check).
 */
export function cleanSeoField(value?: string | null): string {
  if (process.env.UGW_FORCE_BLANK_SEO === '1') return '';
  if (typeof value !== 'string') return '';
  return value.trim();
}

/**
 * Ensures route-level titles never duplicate the brand name appended by RootLayout's template (T8).
 * Handles brand strings at either the start or the end of a dashboard SEO title.
 */
export function stripBrandFromTitle(rawTitle: string): string {
  return rawTitle
    .replace(/^\s*(?:شركة\s+)?الغربية\s+الذهبية(?:\s+للتطوير\s+العقاري)?\s*(?:\||[-–—])\s*/u, '')
    .replace(/\s*(?:\||[-–—])\s*(?:شركة\s+)?الغربية\s+الذهبية(?:\s+للتطوير\s+العقاري)?\s*$/u, '')
    .replace(/\s*\|\s*شركة\s+الغربية\s+الذهبية(\s+للتطوير\s+العقاري)?/gu, '')
    .replace(/\s*\|\s*الغربية\s+الذهبية/gu, '')
    .trim();
}

export function resolveAbsoluteImageUrl(...candidates: Array<string | null | undefined>): string {
  for (const candidate of candidates) {
    const cleaned = typeof candidate === 'string' ? candidate.trim() : '';
    if (!cleaned) continue;
    if (cleaned.startsWith('https://') || cleaned.startsWith('http://')) {
      return cleaned;
    }
    if (cleaned.startsWith('/')) {
      return buildAbsoluteUrl(cleaned);
    }
  }
  return buildAbsoluteUrl(SITE_CONFIG.defaultShareImage);
}

interface BuildRouteMetadataInput {
  path: string;
  /** Optional SEO title from dashboard/record */
  seoTitle?: string | null;
  /** Computed subject title when seoTitle is empty (brand is appended automatically by RootLayout template) */
  fallbackTitle: string;
  /** Optional SEO description from dashboard/record */
  seoDescription?: string | null;
  /** Computed 1-sentence factual description from record/catalog */
  fallbackDescription: string;
  /** Ordered image candidates: record seo.ogImage -> first record photo -> defaultShareImage */
  images?: Array<string | null | undefined>;
  /** Set true ONLY for the home page when using an absolute title that already contains brandName once */
  isHome?: boolean;
}

export function buildRouteMetadata({
  path,
  seoTitle,
  fallbackTitle,
  seoDescription,
  fallbackDescription,
  images = [],
  isHome = false,
}: BuildRouteMetadataInput): Metadata {
  const customTitle = cleanSeoField(seoTitle);
  const subjectTitle = stripBrandFromTitle(customTitle || fallbackTitle) || fallbackTitle;
  const fullRenderedTitle = `${subjectTitle} | ${SITE_CONFIG.brandName}`;

  const customDesc = cleanSeoField(seoDescription);
  const description = (customDesc || fallbackDescription).trim();

  const canonical = buildAbsoluteUrl(path);
  const ogImage = resolveAbsoluteImageUrl(...images, SITE_CONFIG.defaultShareImage);

  return {
    title: isHome ? { absolute: fullRenderedTitle } : subjectTitle,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title: fullRenderedTitle,
      description,
      url: canonical,
      siteName: SITE_CONFIG.legalName,
      locale: 'ar_SA',
      type: 'website',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: fullRenderedTitle,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullRenderedTitle,
      description,
      images: [ogImage],
    },
  };
}

function formatSar(amount: number): string {
  return `${new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(Math.round(amount))} ر.س`;
}

export function buildHomeMetadata(
  seoSettings: SiteSeoSettings,
  properties: Property[],
  projects: Project[]
): Metadata {
  const prices = properties.map((p) => p.pricing.price).filter((n) => n > 0);
  const minPrice = prices.length ? Math.min(...prices) : 0;
  const fallbackDescription =
    properties.length > 0 && minPrice > 0
      ? `اكتشف ${properties.length} وحدة سكنية ضمن ${projects.length} مشاريع عقارية من ${SITE_CONFIG.legalName} بأسعار تبدأ من ${formatSar(minPrice)}.`
      : `${SITE_CONFIG.legalName} — مشاريع سكنية ووحدات تمليك فاخرة في جدة والرياض ومكة المكرمة.`;

  return buildRouteMetadata({
    path: '/',
    seoTitle: seoSettings.homeTitle,
    fallbackTitle: 'عقارات ومشاريع سكنية فاخرة في السعودية',
    seoDescription: seoSettings.homeDescription,
    fallbackDescription,
    images: [cleanSeoField(seoSettings.ogImage), SITE_CONFIG.defaultShareImage],
    isHome: true,
  });
}

export function buildPropertiesListingMetadata(properties: Property[]): Metadata {
  const prices = properties.map((p) => p.pricing.price).filter((n) => n > 0);
  const minPrice = prices.length ? Math.min(...prices) : 0;
  const maxPrice = prices.length ? Math.max(...prices) : 0;

  const fallbackDescription =
    properties.length > 0 && minPrice > 0
      ? `تصفح ${properties.length} وحدة سكنية معروضة للبيع بأسعار تتراوح بين ${formatSar(minPrice)} و${formatSar(maxPrice)} في أرقى أحياء جدة والرياض.`
      : 'تصفح أحدث الشقق والملحقات والفلل السكنية المعروضة للبيع في المملكة العربية السعودية.';

  return buildRouteMetadata({
    path: '/properties',
    fallbackTitle: 'الوحدات السكنية والعقارات المتاحة',
    fallbackDescription,
    images: [properties[0]?.media.thumbnail, SITE_CONFIG.defaultShareImage],
  });
}

export function buildProjectsListingMetadata(projects: Project[], properties: Property[]): Metadata {
  const prices = properties.map((p) => p.pricing.price).filter((n) => n > 0);
  const minPrice = prices.length ? Math.min(...prices) : 0;

  const fallbackDescription =
    projects.length > 0 && minPrice > 0
      ? `استعرض ${projects.length} مشاريع عقارية ومجمعات سكنية متكاملة تضم ${properties.length} وحدة معروضة بأسعار تبدأ من ${formatSar(minPrice)}.`
      : 'استعرض المجمعات والمشاريع السكنية المتكاملة الجاهزة وتحت الإنشاء في المملكة العربية السعودية.';

  return buildRouteMetadata({
    path: '/projects',
    fallbackTitle: 'المشاريع والمجمعات السكنية',
    fallbackDescription,
    images: [projects[0]?.media.hero, SITE_CONFIG.defaultShareImage],
  });
}

export function buildPropertyDetailMetadata(property: Property): Metadata {
  const typeLabel = getUnitTypeLabel(property.type);
  const areaText = formatAreaWithUnit(property.specs.area);
  const priceText = property.pricing.price > 0 ? formatSar(property.pricing.price) : 'عند التواصل';
  const locText = [property.location.district, property.location.city].filter(Boolean).join('، ');

  const fallbackDescription = `${property.title} (${typeLabel}) في ${locText || 'جدة'} بمساحة ${areaText} و${property.specs.bedrooms} غرف نوم بسعر ${priceText}.`;

  return buildRouteMetadata({
    path: `/property/${property.slug}`,
    seoTitle: property.seo?.title,
    fallbackTitle: property.title,
    seoDescription: property.seo?.description,
    fallbackDescription,
    images: [cleanSeoField(property.seo?.ogImage), property.media.thumbnail, property.media.images?.[0]],
  });
}

export function buildProjectDetailMetadata(project: Project): Metadata {
  const locText = [project.location.district, project.location.city].filter(Boolean).join('، ');
  const pricePhrase =
    project.priceRange.min > 0
      ? ` بأسعار تبدأ من ${formatSar(project.priceRange.min)}`
      : '';
  const unitsPhrase =
    project.specs.availableUnits > 0
      ? ` ويضم ${project.specs.availableUnits} وحدة متاحة حالياً`
      : '';

  const fallbackDescription = `${project.name} في حي ${locText || 'جدة'}${unitsPhrase}${pricePhrase}.`;

  return buildRouteMetadata({
    path: `/projects/${project.slug}`,
    seoTitle: project.seo?.title,
    fallbackTitle: project.name,
    seoDescription: project.seo?.description,
    fallbackDescription,
    images: [cleanSeoField(project.seo?.ogImage), project.media.hero, project.media.gallery?.[0]],
  });
}
