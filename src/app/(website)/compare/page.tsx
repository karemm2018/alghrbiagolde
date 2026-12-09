// src/app/(website)/compare/page.tsx
import React from 'react';
import type { Metadata } from 'next';
import { getPublishedCatalog } from '@/lib/catalog';
import { buildRouteMetadata } from '@/lib/seo';
import CompareClient from '@/components/compare/CompareClient';
import { MAX_COMPARE_ITEMS } from '@/lib/compareUtils';
import type { CompareType } from '@/store/useCompareStore';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return buildRouteMetadata({
    path: '/compare',
    fallbackTitle: 'المقارنة الذكية للوحدات والمشاريع',
    fallbackDescription:
      'قارن بين الوحدات السكنية والمشاريع العقارية من شركة الغربية الذهبية في السعر والمساحة والمواصفات والمرافق بوضوح تام.',
  });
}

interface ComparePageProps {
  searchParams: Promise<{
    type?: string;
    items?: string;
    props?: string;
    projects?: string;
  }>;
}

function parseSlugList(raw?: string): { slugs: string[]; wasClamped: boolean } {
  if (!raw || !raw.trim()) return { slugs: [], wasClamped: false };
  const unique = Array.from(
    new Set(
      raw
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    )
  );
  return {
    slugs: unique.slice(0, MAX_COMPARE_ITEMS),
    wasClamped: unique.length > MAX_COMPARE_ITEMS,
  };
}

export default async function ComparePage({ searchParams }: ComparePageProps) {
  const [resolvedParams, catalog] = await Promise.all([
    searchParams,
    getPublishedCatalog(),
  ]);

  const initialType: CompareType =
    resolvedParams.type === 'projects' ? 'projects' : 'properties';

  // T18: Support dual-mode query parameters (props & projects) plus backwards-compatible items param
  const parsedProps = parseSlugList(resolvedParams.props);
  const parsedProjects = parseSlugList(resolvedParams.projects);
  const parsedLegacy = parseSlugList(resolvedParams.items);

  let initialPropertySlugs = parsedProps.slugs;
  let initialProjectSlugs = parsedProjects.slugs;
  let initialClamped = parsedProps.wasClamped || parsedProjects.wasClamped;

  if (initialPropertySlugs.length === 0 && initialProjectSlugs.length === 0 && parsedLegacy.slugs.length > 0) {
    if (initialType === 'projects') {
      initialProjectSlugs = parsedLegacy.slugs;
    } else {
      initialPropertySlugs = parsedLegacy.slugs;
    }
    initialClamped = initialClamped || parsedLegacy.wasClamped;
  }

  const hasUrlItems =
    typeof resolvedParams.props === 'string' ||
    typeof resolvedParams.projects === 'string' ||
    (typeof resolvedParams.items === 'string' && resolvedParams.items.trim().length > 0);

  return (
    <CompareClient
      allProperties={catalog.properties}
      allProjects={catalog.projects}
      initialType={initialType}
      initialPropertySlugs={initialPropertySlugs}
      initialProjectSlugs={initialProjectSlugs}
      hasUrlItems={hasUrlItems}
      initialClamped={initialClamped}
    />
  );
}
