// src/app/layout.tsx
import type { Metadata } from 'next';
import { Aref_Ruqaa, El_Messiri } from 'next/font/google';
import '../styles/globals.css';

const elMessiri = El_Messiri({
  subsets: ['arabic', 'latin'],
  variable: '--font-el-messiri',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
});

const arefRuqaa = Aref_Ruqaa({
  subsets: ['arabic', 'latin'],
  variable: '--font-aref-ruqaa',
  display: 'swap',
  weight: ['400', '700'],
});

export const metadata: Metadata = {
  title: {
    default: 'شركة الغربية الذهبية | عقارات فاخرة بالسعودية',
    template: '%s | الغربية الذهبية',
  },
  description: 'حرفية تشييد وتميّز عقاري — نعتمد أحدث التقنيات لربط عملائنا بأفضل الفرص السكنية والاستثمارية في جدة والرياض ومكة.',
  icons: {
    icon: '/icon.png',
    apple: '/icon.png',
  },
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
