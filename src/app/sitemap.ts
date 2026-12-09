// src/app/sitemap.ts
// Dynamically generated sitemap built strictly from published records (T9).
import type { MetadataRoute } from 'next';
import { getPublishedCatalog } from '@/lib/catalog';
import { buildAbsoluteUrl } from '@/lib/siteConfig';

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { projects, properties, fetchedAt } = await getPublishedCatalog();
  const fallbackDate = new Date(fetchedAt);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: buildAbsoluteUrl('/'), lastModified: fallbackDate, changeFrequency: 'daily', priority: 1.0 },
    { url: buildAbsoluteUrl('/properties'), lastModified: fallbackDate, changeFrequency: 'daily', priority: 0.9 },
    { url: buildAbsoluteUrl('/projects'), lastModified: fallbackDate, changeFrequency: 'daily', priority: 0.9 },
    { url: buildAbsoluteUrl('/compare'), lastModified: fallbackDate, changeFrequency: 'weekly', priority: 0.7 },
    { url: buildAbsoluteUrl('/about'), lastModified: fallbackDate, changeFrequency: 'monthly', priority: 0.6 },
    { url: buildAbsoluteUrl('/contact'), lastModified: fallbackDate, changeFrequency: 'monthly', priority: 0.7 },
  ];

  const projectRoutes: MetadataRoute.Sitemap = projects.map((proj) => ({
    url: buildAbsoluteUrl(`/projects/${proj.slug}`),
    lastModified: proj.updatedAt ? new Date(proj.updatedAt) : fallbackDate,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const propertyRoutes: MetadataRoute.Sitemap = properties.map((prop) => ({
    url: buildAbsoluteUrl(`/property/${prop.slug}`),
    lastModified: prop.updatedAt ? new Date(prop.updatedAt) : fallbackDate,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  return [...staticRoutes, ...projectRoutes, ...propertyRoutes];
}
