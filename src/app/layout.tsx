// src/app/layout.tsx
import type { Metadata } from 'next';
import { Aref_Ruqaa, El_Messiri } from 'next/font/google';
import { SITE_CONFIG } from '@/lib/siteConfig';
import '../styles/globals.css';

// T28: Single variable font for El Messiri (covers weights 400–700 + Arabic + Latin digits & «» punctuation)
const elMessiri = El_Messiri({
  subsets: ['arabic'],
  variable: '--font-el-messiri',
  display: 'swap',
  preload: true,
});

// T28: Decorative calligraphy wordmark used only below the fold in RequestPropertyBanner — do NOT preload on first paint
const arefRuqaa = Aref_Ruqaa({
  subsets: ['arabic'],
  variable: '--font-aref-ruqaa',
  display: 'swap',
  weight: ['400', '700'],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    // T8: Brand lives in ONE place (SITE_CONFIG.brandName) and is appended ONCE by this template
    default: `الصفحة غير موجودة | ${SITE_CONFIG.brandName}`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  // T7: Only the 404 page inherits this default description verbatim; every real route emits its own computed/dashboard description
  description: 'الصفحة المطلوبة غير متوفرة حالياً — تصفح المشاريع والوحدات السكنية المتاحة من شركة الغربية الذهبية للتطوير العقاري.',
  icons: {
    icon: [
      { url: '/icons/icon-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/icons/icon-32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/manifest.webmanifest',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${elMessiri.variable} ${arefRuqaa.variable} font-el-messiri bg-bg-deep antialiased text-text-primary`}>
        {children}
      </body>
    </html>
  );
}
