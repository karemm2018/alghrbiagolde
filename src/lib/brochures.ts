// src/lib/brochures.ts
// Single source of truth for shipped project PDF brochures under /public/brochures/ (T1).
// Any project without a shipped PDF falls back cleanly to a prefilled WhatsApp brochure request — never a 404.

import { buildWhatsAppUrl } from './contact';

/**
 * Map of canonical Latin project slugs to their verified ASCII PDF brochure paths in /public/brochures/.
 * Checked at build time by scripts/verify-build.mjs — any missing file fails the build.
 */
export const SHIPPED_PROJECT_BROCHURES: Record<string, string> = {
  'abu-hail-avenue': '/brochures/abu-hail-avenue.pdf',
  'amal-stars': '/brochures/amal-stars.pdf',
  'hattan-tayseer': '/brochures/hattan-tayseer.pdf',
  'renad-gallery': '/brochures/renad-gallery.pdf',
  'salama-114': '/brochures/salama-114.pdf',
  'hail-view-166': '/brochures/hail-view-166.pdf',
};

export interface ProjectBrochureLink {
  href: string;
  isPdf: boolean;
  external: boolean;
  downloadName?: string;
}

/**
 * Resolves a project's brochure action safely:
 * 1. Explicit remote https:// brochure URL uploaded via dashboard.
 * 2. Shipped static PDF in /public/brochures/<slug>.pdf.
 * 3. Prefilled WhatsApp brochure request (never a dead local .pdf link).
 */
export function resolveProjectBrochure(project: {
  slug: string;
  name: string;
  brochureUrl?: string | null;
}): ProjectBrochureLink {
  const customUrl = (project.brochureUrl || '').trim();
  if (customUrl.startsWith('https://')) {
    return {
      href: customUrl,
      isPdf: true,
      external: true,
    };
  }

  const shippedPath = SHIPPED_PROJECT_BROCHURES[project.slug];
  if (shippedPath) {
    return {
      href: shippedPath,
      isPdf: true,
      external: false,
      downloadName: `${project.slug}.pdf`,
    };
  }

  return {
    href: buildWhatsAppUrl(`السلام عليكم، أرغب في الحصول على بروفايل مشروع: ${project.name}`),
    isPdf: false,
    external: true,
  };
}
