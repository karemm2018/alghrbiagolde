/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Media is prepared before upload; serve the stored image directly.
    unoptimized: true,
    minimumCacheTTL: 2678400, // 31 days — eliminates max-age=0 revalidation on repeat visits (T27)
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'zrbwtxufgtwtrkjvlwwi.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        port: '',
        pathname: '/**',
      },
    ],
  },

  // T6 & T1: Permanent 301 redirects from legacy Arabic URLs & legacy root brochure paths to canonical Latin URLs
  async redirects() {
    return [
      {
        source: '/projects/%D9%87%D8%A7%D9%8A%D9%84-%D9%81%D9%8A%D9%88-166-1c1cf',
        destination: '/projects/hail-view-166',
        statusCode: 301,
      },
      {
        source: '/property/%D8%B4%D9%82%D9%87-%D8%B1%D8%A7%D9%82%D9%8A%D9%87-%D8%BA%D8%B1%D9%81%D8%AA%D9%8A%D9%86-%D9%87%D8%A7%D9%8A%D9%84-%D9%81%D9%8A%D9%88-14msm',
        destination: '/property/apartment-2-rooms-hail-view-14msm',
        statusCode: 301,
      },
      {
        source: '/property/%D8%B4%D9%82%D9%87-%D9%81%D8%A7%D8%AE%D8%B1%D9%87-%D8%BA%D8%B1%D9%81%D8%AA%D9%8A%D9%86-%D9%87%D8%A7%D9%8A%D9%84-%D9%81%D9%8A%D9%88-ofgm9',
        destination: '/property/apartment-2-rooms-hail-view-ofgm9',
        statusCode: 301,
      },
      {
        source: '/brochure-abu-hail-avenue.pdf',
        destination: '/brochures/abu-hail-avenue.pdf',
        statusCode: 301,
      },
      {
        source: '/brochure-amal-stars.pdf',
        destination: '/brochures/amal-stars.pdf',
        statusCode: 301,
      },
      {
        source: '/brochure-hattan-tayseer.pdf',
        destination: '/brochures/hattan-tayseer.pdf',
        statusCode: 301,
      },
      {
        source: '/brochure-renad-gallery.pdf',
        destination: '/brochures/renad-gallery.pdf',
        statusCode: 301,
      },
      {
        source: '/brochure-salama-114.pdf',
        destination: '/brochures/salama-114.pdf',
        statusCode: 301,
      },
      {
        source: '/brochure-%D9%87%D8%A7%D9%8A%D9%84-%D9%81%D9%8A%D9%88-166-1c1cf.pdf',
        destination: '/brochures/hail-view-166.pdf',
        statusCode: 301,
      },
    ];
  },

  // Security Headers to pass Google Safe Browsing checks
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com data:",
              "img-src 'self' data: blob: https://zrbwtxufgtwtrkjvlwwi.supabase.co https://res.cloudinary.com https://*.tile.openstreetmap.org https://unpkg.com",
              "media-src 'self' blob: https://res.cloudinary.com",
              "connect-src 'self' https://zrbwtxufgtwtrkjvlwwi.supabase.co https://api.cloudinary.com https://res.cloudinary.com https://nominatim.openstreetmap.org",
              "frame-src 'self' https://maps.google.com https://www.google.com https://my.matterport.com",
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join('; '),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
