// src/lib/catalog.ts
// Single canonical cached data layer for ALL public pages, /compare, and /sitemap.xml (T2, T3, T4, T7, T22, T25).
// Enforces ONE publication rule (published === true) and derives project inventory & price ranges strictly from published units.

import { unstable_cache } from 'next/cache';
import { getSupabaseAdminClient } from './supabase/admin';
import { normalizeProperty, normalizeProject } from './normalizers';
import { computeReconciledPricePerMeter } from './propertyFormat';
import { LEGACY_PROJECT_SLUG_MAP, LEGACY_PROPERTY_SLUG_MAP } from './slugs';
import type { Property, Project } from './mockData';

export interface SiteSeoSettings {
  homeTitle: string;
  homeDescription: string;
  ogImage?: string;
}

export interface PublishedCatalog {
  projects: Project[];
  properties: Property[];
  seoSettings: SiteSeoSettings;
  fetchedAt: string;
}

function deriveProjectMetrics(project: Project, publishedProperties: Property[]): Project {
  const projectUnits = publishedProperties.filter(
    (u) => u.project.id && u.project.id === project.id
  );
  const availableUnits = projectUnits.filter((u) => u.status === 'available').length;
  const publishedPrices = projectUnits
    .map((u) => u.pricing.price)
    .filter((n) => typeof n === 'number' && n > 0);

  const derivedMin = publishedPrices.length > 0 ? Math.min(...publishedPrices) : 0;
  const derivedMax = publishedPrices.length > 0 ? Math.max(...publishedPrices) : 0;

  return {
    ...project,
    priceRange: {
      min: derivedMin,
      max: derivedMax,
      currency: 'SAR',
    },
    specs: {
      ...project.specs,
      publishedUnits: projectUnits.length,
      declaredTotalUnits: project.specs.totalUnits,
      declaredAvailableUnits: project.specs.availableUnits,
      totalUnits: projectUnits.length,
      availableUnits,
    },
  };
}

function reconcileProperty(prop: Property, publishedProjectMap: Map<string, Project>): Property {
  const linkedProject = prop.project.id ? publishedProjectMap.get(prop.project.id) : undefined;
  return {
    ...prop,
    project: linkedProject
      ? { id: linkedProject.id, name: linkedProject.name, slug: linkedProject.slug }
      : { id: '', name: 'وحدة مستقلة', slug: '' },
    pricing: {
      ...prop.pricing,
      pricePerMeter: computeReconciledPricePerMeter(prop.pricing.price, prop.specs.area),
    },
  };
}

async function fetchPublishedCatalogRaw(): Promise<PublishedCatalog> {
  const supabase = getSupabaseAdminClient() as any;

  const [projectsRes, propertiesRes, settingsRes] = await Promise.all([
    supabase
      .from('projects')
      .select('*')
      .eq('published', true)
      .order('featured', { ascending: false })
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false }),
    supabase
      .from('properties')
      .select('*, projects(id, name, slug)')
      .eq('published', true)
      .order('featured', { ascending: false })
      .order('created_at', { ascending: false }),
    supabase.from('site_settings').select('id, value').in('id', ['seo_home']),
  ]);

  if (projectsRes.error) {
    console.error('[catalog] Error loading published projects:', projectsRes.error.message);
  }
  if (propertiesRes.error) {
    console.error('[catalog] Error loading published properties:', propertiesRes.error.message);
  }

  const rawProjects: Project[] = (projectsRes.data || []).map(normalizeProject);
  const projectMap = new Map<string, Project>(rawProjects.map((p) => [p.id, p]));

  const properties: Property[] = (propertiesRes.data || [])
    .map(normalizeProperty)
    .map((prop: Property) => reconcileProperty(prop, projectMap));

  const projects: Project[] = rawProjects.map((proj) => deriveProjectMetrics(proj, properties));

  const seoHomeRow = (settingsRes.data || []).find((r: { id: string }) => r.id === 'seo_home');
  const seoVal = (seoHomeRow?.value || {}) as Record<string, unknown>;

  const seoSettings: SiteSeoSettings = {
    homeTitle: typeof seoVal.title === 'string' ? seoVal.title : '',
    homeDescription: typeof seoVal.description === 'string' ? seoVal.description : '',
    ogImage: typeof seoVal.ogImage === 'string' ? seoVal.ogImage : undefined,
  };

  return {
    projects,
    properties,
    seoSettings,
    fetchedAt: new Date().toISOString(),
  };
}

/**
 * Cached published catalog shared across all public routes & sitemap (T2, T3, T4, T22, T25).
 * Revalidates every 60s AND immediately on demand via revalidateTag('catalog') from dashboard writes.
 */
export const getPublishedCatalog = unstable_cache(
  fetchPublishedCatalogRaw,
  ['ugw-published-catalog-v1'],
  {
    revalidate: 60,
    tags: ['catalog', 'properties', 'projects', 'site-settings'],
  }
);

export async function getPublishedPropertyBySlug(
  rawSlug: string
): Promise<{ property: Property | null; redirectToSlug: string | null }> {
  let decoded = rawSlug;
  try {
    decoded = decodeURIComponent(rawSlug);
  } catch {
    decoded = rawSlug;
  }

  if (LEGACY_PROPERTY_SLUG_MAP[decoded]) {
    return { property: null, redirectToSlug: LEGACY_PROPERTY_SLUG_MAP[decoded] };
  }

  const { properties } = await getPublishedCatalog();
  const found = properties.find((p) => p.slug === decoded) || null;
  return { property: found, redirectToSlug: null };
}

export async function getPublishedProjectBySlug(
  rawSlug: string
): Promise<{ project: Project | null; units: Property[]; redirectToSlug: string | null }> {
  let decoded = rawSlug;
  try {
    decoded = decodeURIComponent(rawSlug);
  } catch {
    decoded = rawSlug;
  }

  if (LEGACY_PROJECT_SLUG_MAP[decoded]) {
    return { project: null, units: [], redirectToSlug: LEGACY_PROJECT_SLUG_MAP[decoded] };
  }

  const { projects, properties } = await getPublishedCatalog();
  const project = projects.find((p) => p.slug === decoded) || null;
  if (!project) {
    return { project: null, units: [], redirectToSlug: null };
  }

  // T22: Strictly filter related units by project.id (never leaks unrelated or independent units)
  const units = properties.filter((u) => u.project.id === project.id);
  return { project, units, redirectToSlug: null };
}
