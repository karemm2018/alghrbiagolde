// src/app/(website)/compare/page.tsx
import React from 'react';
import type { Metadata } from 'next';
import { PROPERTIES, PROJECTS } from '@/lib/mockData';
import { getPropertiesListAdmin, getProjectsListAdmin } from '@/app/actions/properties';
import { normalizeProperty, normalizeProject } from '@/lib/normalizers';
import CompareClient from '@/components/compare/CompareClient';
import type { CompareType } from '@/store/useCompareStore';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'المقارنة الذكية للوحدات والمشاريع | شركة الغربية الذهبية',
  description:
    'قارن بين الوحدات السكنية والمشاريع العقارية من شركة الغربية الذهبية في السعر والمساحة والمواصفات والمرافق بوضوح تام.',
};

interface ComparePageProps {
  searchParams: Promise<{ type?: string; items?: string }>;
}

export default async function ComparePage({ searchParams }: ComparePageProps) {
  const [resolvedParams, rawProperties, rawProjects] = await Promise.all([
    searchParams,
    getPropertiesListAdmin(),
    getProjectsListAdmin(),
  ]);

  const allProperties =
    rawProperties.length > 0 ? rawProperties.map(normalizeProperty) : PROPERTIES;
  const allProjects =
    rawProjects.length > 0 ? rawProjects.map(normalizeProject) : PROJECTS;

  const initialType: CompareType =
    resolvedParams.type === 'projects' ? 'projects' : 'properties';

  const hasUrlItems = typeof resolvedParams.items === 'string' && resolvedParams.items.trim().length > 0;
  const initialSlugs = hasUrlItems
    ? Array.from(
        new Set(
          resolvedParams.items!
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        )
      ).slice(0, 4)
    : [];

  return (
    <CompareClient
      allProperties={allProperties}
      allProjects={allProjects}
      initialType={initialType}
      initialSlugs={initialSlugs}
      hasUrlItems={hasUrlItems}
    />
  );
}
