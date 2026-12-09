// src/app/robots.ts
// Dynamic robots.txt allowing crawling of public pages, keeping admin & API out, and naming the absolute sitemap URL (T9).
import type { MetadataRoute } from 'next';
import { buildAbsoluteUrl } from '@/lib/siteConfig';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/algharbia-cp/', '/api/'],
      },
    ],
    sitemap: buildAbsoluteUrl('/sitemap.xml'),
  };
}
