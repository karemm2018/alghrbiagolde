// src/app/(website)/projects/page.tsx
import type { Metadata } from 'next';
import ProjectsPageClient from '@/components/projects/ProjectsPageClient';
import JsonLd from '@/components/seo/JsonLd';
import { getPublishedCatalog } from '@/lib/catalog';
import { buildProjectsListingMetadata } from '@/lib/seo';
import { buildItemListSchema } from '@/lib/schema';

// T25: ISR caching on Projects listing
export const revalidate = 60;

export async function generateMetadata(): Promise<Metadata> {
  const { projects, properties } = await getPublishedCatalog();
  return buildProjectsListingMetadata(projects, properties);
}

export default async function ProjectsPage() {
  const { projects } = await getPublishedCatalog();

  const itemListSchema = buildItemListSchema(
    'المشاريع والمجمعات السكنية',
    '/projects',
    projects.map((p) => ({
      name: p.name,
      path: `/projects/${p.slug}`,
      image: p.media.hero,
    }))
  );

  return (
    <>
      <JsonLd data={itemListSchema} />
      <ProjectsPageClient initialProjects={projects} />
    </>
  );
}
