// src/app/manifest.ts
import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/siteConfig';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_CONFIG.legalName,
    short_name: SITE_CONFIG.brandName,
    start_url: '/',
    display: 'standalone',
    background_color: '#060D1A',
    theme_color: '#060D1A',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
