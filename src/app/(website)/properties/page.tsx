// src/app/(website)/properties/page.tsx
import type { Metadata } from 'next';
import PropertiesPageClient from '@/components/properties/PropertiesPageClient';
import JsonLd from '@/components/seo/JsonLd';
import { getPublishedCatalog } from '@/lib/catalog';
import { buildPropertiesListingMetadata } from '@/lib/seo';
import { buildItemListSchema } from '@/lib/schema';

// T25: ISR caching on Properties listing
export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const { properties } = await getPublishedCatalog();
  return buildPropertiesListingMetadata(properties);
}

export default async function PropertiesPage() {
  const { properties } = await getPublishedCatalog();

  const itemListSchema = buildItemListSchema(
    'الوحدات السكنية والعقارات المتاحة',
    '/properties',
    properties.map((p) => ({
      name: p.title,
      path: `/property/${p.slug}`,
      image: p.media.thumbnail,
    }))
  );

  return (
    <>
      <JsonLd data={itemListSchema} />
      <PropertiesPageClient initialProperties={properties} />
    </>
  );
}
