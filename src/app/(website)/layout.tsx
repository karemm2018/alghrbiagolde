// src/app/(website)/layout.tsx
import React from 'react';
import Navbar from '@/components/layout/Navbar';
import ServerImage from '@/components/ui/ServerImage';
import Footer from '@/components/layout/Footer';
import InquiryModal from '@/components/layout/InquiryModal';
import FloatingContact from '@/components/layout/FloatingContact';
import CompareFloatingDock from '@/components/compare/CompareFloatingDock';
import ScrollRevealObserver from '@/components/ui/ScrollRevealObserver';
import JsonLd from '@/components/seo/JsonLd';
import { buildOrganizationSchema } from '@/lib/schema';

export default function WebsiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* T10: Exactly ONE Organization structured-data node mounted site-wide */}
      <JsonLd data={buildOrganizationSchema()} />
      <ScrollRevealObserver />
      <Navbar
        logo={
          <ServerImage
            src="/logo-new.webp"
            alt="الغربية الذهبية"
            width={64}
            height={44}
            className="object-contain w-full h-full scale-[1.14]"
            preload
          />
        }
      />
      {children}
      <Footer />
      <InquiryModal />
      <FloatingContact />
      <CompareFloatingDock />
    </>
  );
}
