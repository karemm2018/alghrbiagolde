// src/lib/schema.ts
// Single shared JSON-LD structured data serializer (T10).
// Produces valid Schema.org graphs for Organization, RealEstateListing, ItemList, and BreadcrumbList.

import { SITE_CONFIG, buildAbsoluteUrl } from './siteConfig';
import { normalizeDisplayedArea } from './propertyFormat';
import { resolveAbsoluteImageUrl } from './seo';
import type { Property, Project } from './mockData';

export type JsonLdNode = Record<string, unknown>;

const AVAILABILITY_MAP: Record<Property['status'], string> = {
  available: 'https://schema.org/InStock',
  reserved: 'https://schema.org/LimitedAvailability',
  sold: 'https://schema.org/SoldOut',
  coming_soon: 'https://schema.org/PreOrder',
};

/**
 * Exactly ONE Organization node mounted from the website layout (T10).
 */
export function buildOrganizationSchema(): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_CONFIG.siteUrl}/#organization`,
    name: SITE_CONFIG.legalName,
    alternateName: [SITE_CONFIG.brandName, SITE_CONFIG.brandNameEn],
    url: SITE_CONFIG.siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: buildAbsoluteUrl(SITE_CONFIG.logoPath),
    },
    telephone: SITE_CONFIG.contact.unifiedNumber,
    email: SITE_CONFIG.contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE_CONFIG.address.street || SITE_CONFIG.address.district,
      addressLocality: SITE_CONFIG.address.city,
      addressRegion: SITE_CONFIG.address.district,
      addressCountry: SITE_CONFIG.address.countryCode,
    },
    sameAs: SITE_CONFIG.socials.filter((s) => s.includeInSchema).map((s) => s.href),
    identifier: [
      {
        '@type': 'PropertyValue',
        name: 'السجل التجاري',
        value: SITE_CONFIG.licences.commercialRegister,
      },
      {
        '@type': 'PropertyValue',
        name: 'ترخيص فال العقاري',
        value: SITE_CONFIG.licences.fal,
      },
      {
        '@type': 'PropertyValue',
        name: 'الهيئة العامة للعقار',
        value: SITE_CONFIG.licences.rega,
      },
    ],
  };
}

/**
 * RealEstateListing node for a single published unit page (T10).
 */
export function buildUnitListingSchema(property: Property): JsonLdNode {
  const url = buildAbsoluteUrl(`/property/${property.slug}`);
  const images = [property.media.thumbnail, ...(property.media.images || [])]
    .filter(Boolean)
    .map((img) => resolveAbsoluteImageUrl(img));
  const uniqueImages = Array.from(new Set(images.length > 0 ? images : [resolveAbsoluteImageUrl()]));
  const displayArea = normalizeDisplayedArea(property.specs.area);

  const node: JsonLdNode = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    '@id': `${url}#listing`,
    name: property.title,
    description: property.description || property.title,
    url,
    image: uniqueImages,
    datePosted: property.publishedAt || undefined,
    offers: {
      '@type': 'Offer',
      price: property.pricing.price,
      priceCurrency: 'SAR',
      availability: AVAILABILITY_MAP[property.status] || 'https://schema.org/InStock',
      url,
      seller: { '@id': `${SITE_CONFIG.siteUrl}/#organization` },
    },
    floorSize: {
      '@type': 'QuantitativeValue',
      value: displayArea,
      unitCode: 'MTK',
    },
    numberOfRooms: property.specs.bedrooms,
    numberOfBedrooms: property.specs.bedrooms,
    numberOfBathroomsTotal: property.specs.bathrooms,
    address: {
      '@type': 'PostalAddress',
      streetAddress: property.location.address || `${property.location.district}، ${property.location.city}`,
      addressLocality: property.location.city,
      addressRegion: property.location.district,
      addressCountry: SITE_CONFIG.address.countryCode,
    },
  };

  if (property.location.coordinates?.lat && property.location.coordinates?.lng) {
    node.geo = {
      '@type': 'GeoCoordinates',
      latitude: property.location.coordinates.lat,
      longitude: property.location.coordinates.lng,
    };
  }

  return node;
}

/**
 * Structured data for a project detail page (T10).
 */
export function buildProjectListingSchema(project: Project, units: Property[]): JsonLdNode {
  const url = buildAbsoluteUrl(`/projects/${project.slug}`);
  const images = [project.media.hero, ...(project.media.gallery || [])]
    .filter(Boolean)
    .map((img) => resolveAbsoluteImageUrl(img));
  const uniqueImages = Array.from(new Set(images.length > 0 ? images : [resolveAbsoluteImageUrl()]));

  const node: JsonLdNode = {
    '@context': 'https://schema.org',
    '@type': 'Residence',
    '@id': `${url}#project`,
    name: project.name,
    description: project.description || project.name,
    url,
    image: uniqueImages,
    address: {
      '@type': 'PostalAddress',
      streetAddress: project.location.address || `${project.location.district}، ${project.location.city}`,
      addressLocality: project.location.city,
      addressRegion: project.location.district,
      addressCountry: SITE_CONFIG.address.countryCode,
    },
  };

  if (project.priceRange.min > 0) {
    node.offers = {
      '@type': 'AggregateOffer',
      lowPrice: project.priceRange.min,
      highPrice: project.priceRange.max >= project.priceRange.min ? project.priceRange.max : project.priceRange.min,
      priceCurrency: 'SAR',
      offerCount: units.length,
    };
  }

  return node;
}

/**
 * ItemList node for the /properties and /projects listing pages (T10).
 */
export function buildItemListSchema(
  name: string,
  path: string,
  items: Array<{ name: string; path: string; image?: string }>
): JsonLdNode {
  const url = buildAbsoluteUrl(path);
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${url}#itemlist`,
    name,
    url,
    numberOfItems: items.length,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      url: buildAbsoluteUrl(item.path),
      ...(item.image ? { image: resolveAbsoluteImageUrl(item.image) } : {}),
    })),
  };
}

/**
 * BreadcrumbList node for unit and project detail pages (T10).
 */
export function buildBreadcrumbSchema(
  crumbs: Array<{ name: string; path: string }>
): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: crumb.name,
      item: buildAbsoluteUrl(crumb.path),
    })),
  };
}
