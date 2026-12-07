// src/app/property/[slug]/page.tsx
export const dynamic = 'force-dynamic';
export const revalidate = 0;

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { PROPERTIES } from '@/lib/mockData';
import { buildWhatsAppUrl } from '@/lib/contact';
import { getSupabaseAdminClient } from '@/lib/supabase/admin';
import { getPropertyBySlug } from '@/app/actions/properties';
import MediaGallery from '@/components/ui/MediaGallery';
import FloorPlansSection from '@/components/property/FloorPlansSection';
import { PropertyFavoriteShare, PropertySidebarInquiry } from '@/components/property/PropertyActions';
import CompareToggleButton from '@/components/compare/CompareToggleButton';
import { PriceDisplay } from '@/components/ui/SaudiRiyal';
import {
  Bed,
  Bath,
  Maximize2,
  MapPin,
  Building2,
  Compass,
  Layers,
  Car,
  ChevronLeft,
  ShieldCheck,
  Eye,
  Info,
  Sparkles,
  Map,
  CheckCircle
} from 'lucide-react';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Generate metadata dynamically on the server for search engine optimization
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  return {
    title: property ? `${property.title} | شركة الغربية الذهبية` : 'وحدة عقارية فاخرة',
    description: property?.description || 'تصفح تفاصيل ومواصفات الوحدة العقارية المعروضة تملّكاً واستثماراً.',
  };
}

export default async function PropertyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  // Combine thumbnail and gallery images, ensuring thumbnail is the first image and no duplicates
  const galleryImages: string[] = [];
  if (property.media.thumbnail) {
    galleryImages.push(property.media.thumbnail);
  }
  if (Array.isArray(property.media.images)) {
    property.media.images.forEach((img: string) => {
      if (img && !galleryImages.includes(img)) {
        galleryImages.push(img);
      }
    });
  }
  if (galleryImages.length === 0) {
    galleryImages.push('/properties/apartment.webp');
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(price) + ' ر.س';
  };

  const propertyTypeLabel = (() => {
    switch (property.type) {
      case 'apartment': return 'شقة سكنية';
      case 'villa': return 'فيلا فاخرة';
      case 'annex': return 'ملحق روف';
      case 'penthouse': return 'بنتهاوس فاخر';
      case 'duplex': return 'دوبلكس راقي';
      default: return 'وحدة عقارية';
    }
  })();

  const propertyStatusLabel = (() => {
    switch (property.status) {
      case 'available': return 'متاحة للبيع';
      case 'reserved': return 'محجوزة';
      case 'sold': return 'تم البيع';
      case 'coming_soon': return 'قريباً';
      default: return 'نشط';
    }
  })();

  const statusColorClass = (() => {
    switch (property.status) {
      case 'available': return 'bg-status-available/20 text-emerald-300 border-emerald-400/35';
      case 'reserved': return 'bg-status-reserved/20 text-amber-300 border-amber-400/35';
      case 'sold': return 'bg-status-sold/20 text-rose-300 border-rose-400/35';
      case 'coming_soon': return 'bg-status-soon/20 text-sky-300 border-sky-400/35';
      default: return 'bg-white/10 text-white';
    }
  })();

  const directionLabel = (() => {
    if (!property.specs.direction) return 'غير محدد';
    switch (property.specs.direction) {
      case 'north': return 'شمالية';
      case 'south': return 'جنوبية';
      case 'east': return 'شرقية';
      case 'west': return 'غربية';
      case 'corner': return 'على زاوية';
      default: return property.specs.direction;
    }
  })();

  const whatsappLink = buildWhatsAppUrl(
    `السلام عليكم، أرغب في الاستفسار عن تفاصيل: ${property.title} (${property.pricing.price} ر.س)`
  );

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#0A1628] via-[#0E203D] to-[#0A1628] pt-20 pb-20 relative overflow-x-clip text-start" dir="rtl" data-pf-full-bleed>
      {/* Background Ambience */}
      <div className="absolute top-[-5%] start-[-10%] w-[50vw] h-[50vw] bg-gradient-to-br from-gold-primary/20 via-[#102A4E]/30 to-transparent rounded-full blur-[140px] pointer-events-none -z-10 opacity-90" />
      <div className="absolute top-[20%] end-[-10%] w-[45vw] h-[45vw] bg-gradient-to-tl from-gold-primary/12 via-[#102A4E]/25 to-transparent rounded-full blur-[130px] pointer-events-none -z-10 opacity-80" />
      <div className="absolute bottom-[10%] start-[10%] w-[40vw] h-[40vw] bg-gradient-to-tr from-[#0F2342]/40 via-gold-primary/5 to-transparent rounded-full blur-[150px] pointer-events-none -z-10 opacity-70" />

      <div className="w-full px-4 sm:px-6 lg:px-0 pt-8 sm:pt-16 lg:pt-20 lg:w-[var(--pf-framed-width)] mx-auto space-y-8">
        
        {/* 1. Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="min-w-0">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-text-muted justify-start">
            <li className="shrink-0">
              <Link href="/" className="hover:text-gold-primary transition-colors">الرئيسية</Link>
            </li>
            <ChevronLeft className="w-3.5 h-3.5 text-text-subtle shrink-0" />
            <li className="shrink-0">
              <Link href="/properties" className="hover:text-gold-primary transition-colors">الوحدات السكنية</Link>
            </li>
            <ChevronLeft className="w-3.5 h-3.5 text-text-subtle shrink-0" />
            <li className="text-text-secondary truncate max-w-[min(12.5rem,42vw)] sm:max-w-none" aria-current="page">
              {property.title}
            </li>
          </ol>
        </nav>

        {/* 2. Title & Inline Share Row */}
        <section className="border-b border-white/10 pb-6">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="px-4 py-1 text-xs font-bold border rounded-full bg-gold-primary/10 text-gold-light border-gold-primary/20 font-el-messiri">
              {propertyTypeLabel}
            </span>
            <span className={`px-4 py-1 text-xs font-bold border rounded-full font-el-messiri ${statusColorClass}`}>
              {propertyStatusLabel}
            </span>
            {property.project.slug !== 'independent' && property.project.slug && (
              <Link
                href={`/projects/${property.project.slug}`}
                className="inline-flex items-center gap-2 px-4 py-1 text-sm font-bold border rounded-full bg-brand-primary/10 text-brand-light border-brand-primary/20 hover:border-gold-primary/40 hover:text-gold-light transition-all font-el-messiri"
              >
                <Building2 className="w-3.5 h-3.5 text-gold-primary shrink-0" aria-hidden="true" />
                <span>{property.project.name}</span>
              </Link>
            )}
          </div>
          <h1 className="pf-type-h1 font-bold text-white font-el-messiri">
            {property.title}
          </h1>
          <div className="flex items-center justify-between gap-4 mt-3">
            <div className="flex items-center gap-2 text-base text-text-muted min-w-0">
              <MapPin className="w-4 h-4 text-gold-primary shrink-0" />
              <span className="leading-snug">{property.location.address}</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <CompareToggleButton
                type="properties"
                variant="icon"
                item={{
                  slug: property.slug,
                  title: property.title,
                  thumbnail: property.media.thumbnail || '/properties/apartment.webp',
                  subtitle: property.location.district,
                }}
              />
              <PropertyFavoriteShare title={property.title} />
            </div>
          </div>
        </section>

        {/* 3. Reusable Client Photo Gallery & Video Player (Full Width) */}
        <div className="w-full">
          <MediaGallery images={galleryImages} videos={property.media.videos} virtualTour={property.media.virtualTour} title={property.title} />
        </div>

        {/* 4. Split Layout Section: Pricing & Inquiry (Right) vs Map (Left) - Equal Height */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Right side: stacked pricing and inquiry cards */}
          <div className="flex flex-col gap-6 justify-between h-full">
            
            {/* Pricing Card */}
            <section className="bg-[#081427]/90 backdrop-blur-xl border border-gold-primary/45 rounded-2xl p-6 sm:p-8 shadow-[0_18px_48px_rgba(0,0,0,0.52),inset_0_1px_0_rgba(255,255,255,0.1)] relative overflow-hidden flex-1 flex flex-col justify-center">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-gold-deep via-gold-primary to-gold-deep"></div>
              
              <span className="text-xs text-text-muted block mb-1">قيمة العقار الإجمالية</span>
              <h2 className="pf-type-h2 font-bold text-gold-primary font-el-messiri leading-none mb-6">
                <PriceDisplay amount={property.pricing.price} />
              </h2>

              <div className="grid grid-cols-2 items-center border-t border-white/10 pt-6">
                <div className="min-w-0 text-center pe-3">
                  <span className="text-xs text-text-muted block mb-1">سعر المتر المربع</span>
                  <span className="font-bold text-white font-el-messiri text-sm sm:text-base inline-flex items-center justify-center gap-1 whitespace-nowrap">
                    <PriceDisplay amount={property.pricing.pricePerMeter} />
                    <span>/ م²</span>
                  </span>
                </div>
                <div className="min-w-0 text-center border-s border-gold-primary/25 ps-3">
                  <span className="text-xs text-text-muted block mb-1">قابلية التفاوض</span>
                  <span className="font-bold text-white font-el-messiri text-sm sm:text-base block">
                    {property.pricing.isNegotiable ? 'قابل للتفاوض' : 'السعر نهائي'}
                  </span>
                </div>
              </div>
            </section>

            {/* Inquiry Card */}
            <section className="bg-[#081427]/88 backdrop-blur-xl border border-gold-primary/35 rounded-2xl p-6 sm:p-8 shadow-[0_18px_48px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)] flex-1 flex flex-col justify-center">
              <h3 className="text-sm sm:text-base font-bold text-white mb-4 font-el-messiri">استفسر عن العقار</h3>
              <PropertySidebarInquiry whatsappLink={whatsappLink} />
            </section>

          </div>

          {/* Left side: Map Stretching to match height of stacked cards */}
          <section className="bg-[#081427]/88 backdrop-blur-xl border border-gold-primary/35 rounded-2xl p-6 sm:p-8 shadow-[0_18px_48px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)] flex flex-col justify-between h-full min-h-[21.875rem]">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h2 className="pf-type-h3 font-bold text-white font-el-messiri flex items-center gap-2">
                  <Map className="w-5 h-5 text-gold-primary" />
                  <span>الموقع الجغرافي</span>
                </h2>
                <p className="text-base text-text-muted mt-1">يقع العقار في حي {property.location.district} بمدينة {property.location.city}</p>
              </div>
            </div>

            {/* Real Google Maps Container */}
            <div className="relative w-full flex-1 rounded-2xl overflow-hidden border border-gold-primary/30 shadow-lg bg-[#0B1A30] group/map min-h-[13.75rem]">
              <iframe
                src={`https://maps.google.com/maps?q=${property.location.coordinates.lat},${property.location.coordinates.lng}&z=15&output=embed`}
                className="w-full h-full border-0 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
                allowFullScreen
                loading="lazy"
                title={property.title}
              ></iframe>
              
              {/* Overlay Badge */}
              <div className="absolute bottom-3 end-3 bg-bg-midnight/90 backdrop-blur-md px-3 py-2 rounded-lg border border-white/15 text-xs text-gold-light flex items-center gap-2 pointer-events-none group-hover/map:border-gold-primary/45 transition-colors duration-300">
                <ShieldCheck className="w-3.5 h-3.5 text-gold-primary" />
                <span className="font-bold">متوافق مع الكود السعودي للبناء</span>
              </div>
            </div>
          </section>

        </div>

        {/* 5. Specifications Grid Panel (Full Width) */}
        <section className="bg-[#081427]/88 backdrop-blur-xl border border-gold-primary/35 rounded-2xl p-6 sm:p-8 shadow-[0_18px_48px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.08)]">
          <h2 className="pf-type-h3 font-bold text-white mb-6 font-el-messiri flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-gold-primary" />
            <span>مواصفات وتفاصيل الوحدة</span>
          </h2>

          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            
            {/* Spec item 1: Area */}
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col items-center justify-center text-center group hover:border-gold-primary/30 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-gold-primary/10 border border-gold-primary/20 flex items-center justify-center text-gold-primary mb-3 shadow-[0_4px_10px_rgba(201,169,110,0.15)] group-hover:scale-105 transition-transform duration-300">
                <Maximize2 className="w-5 h-5" />
              </div>
              <span className="text-xs text-text-muted mb-1">المساحة الإجمالية</span>
              <span className="text-sm font-bold text-white font-el-messiri">{property.specs.area} م²</span>
            </div>

            {/* Spec item 2: Bedrooms */}
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col items-center justify-center text-center group hover:border-gold-primary/30 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-gold-primary/10 border border-gold-primary/20 flex items-center justify-center text-gold-primary mb-3 shadow-[0_4px_10px_rgba(201,169,110,0.15)] group-hover:scale-105 transition-transform duration-300">
                <Bed className="w-5 h-5" />
              </div>
              <span className="text-xs text-text-muted mb-1">غرف النوم</span>
              <span className="text-sm font-bold text-white">{property.specs.bedrooms} غرف</span>
            </div>

            {/* Spec item 3: Bathrooms */}
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col items-center justify-center text-center group hover:border-gold-primary/30 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-gold-primary/10 border border-gold-primary/20 flex items-center justify-center text-gold-primary mb-3 shadow-[0_4px_10px_rgba(201,169,110,0.15)] group-hover:scale-105 transition-transform duration-300">
                <Bath className="w-5 h-5" />
              </div>
              <span className="text-xs text-text-muted mb-1">دورات المياه</span>
              <span className="text-sm font-bold text-white">{property.specs.bathrooms} حمامات</span>
            </div>

            {/* Spec item 4: Parking */}
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col items-center justify-center text-center group hover:border-gold-primary/30 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-gold-primary/10 border border-gold-primary/20 flex items-center justify-center text-gold-primary mb-3 shadow-[0_4px_10px_rgba(201,169,110,0.15)] group-hover:scale-105 transition-transform duration-300">
                <Car className="w-5 h-5" />
              </div>
              <span className="text-xs text-text-muted mb-1">موقف سيارات</span>
              <span className="text-sm font-bold text-white">
                {property.specs.parking ? `${property.specs.parking} موقف` : 'غير متاح'}
              </span>
            </div>

            {/* Spec item 5: Floor */}
            {property.specs.floor !== undefined && (
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col items-center justify-center text-center group hover:border-gold-primary/30 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-gold-primary/10 border border-gold-primary/20 flex items-center justify-center text-gold-primary mb-3 shadow-[0_4px_10px_rgba(201,169,110,0.15)] group-hover:scale-105 transition-transform duration-300">
                  <Layers className="w-5 h-5" />
                </div>
                <span className="text-xs text-text-muted mb-1">الطابق / الدور</span>
                <span className="text-sm font-bold text-white">
                  {property.specs.floor === 0 ? 'الأرضي' : `${property.specs.floor}`}
                </span>
              </div>
            )}

            {/* Spec item 6: Direction */}
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col items-center justify-center text-center group hover:border-gold-primary/30 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-gold-primary/10 border border-gold-primary/20 flex items-center justify-center text-gold-primary mb-3 shadow-[0_4px_10px_rgba(201,169,110,0.15)] group-hover:scale-105 transition-transform duration-300">
                <Compass className="w-5 h-5" />
              </div>
              <span className="text-xs text-text-muted mb-1">اتجاه الواجهة</span>
              <span className="text-sm font-bold text-white">{directionLabel}</span>
            </div>

            {/* Spec item 7: View */}
            {property.specs.view && (
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col items-center justify-center text-center group hover:border-gold-primary/30 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-gold-primary/10 border border-gold-primary/20 flex items-center justify-center text-gold-primary mb-3 shadow-[0_4px_10px_rgba(201,169,110,0.15)] group-hover:scale-105 transition-transform duration-300">
                  <Eye className="w-5 h-5" />
                </div>
                <span className="text-xs text-text-muted mb-1">الإطلالة</span>
                <span className="text-sm font-bold text-white truncate max-w-[6.875rem]">{property.specs.view}</span>
              </div>
            )}

            {/* Spec item 8: Kitchen */}
            <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 flex flex-col items-center justify-center text-center group hover:border-gold-primary/30 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-gold-primary/10 border border-gold-primary/20 flex items-center justify-center text-gold-primary mb-3 shadow-[0_4px_10px_rgba(201,169,110,0.15)] group-hover:scale-105 transition-transform duration-300">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="text-xs text-text-muted mb-1">المطبخ</span>
              <span className="text-sm font-bold text-white">{property.specs.kitchen ? 'مستقل وجاهز' : 'غير مجهز'}</span>
            </div>

          </div>
        </section>

        {/* 6. Description (Full Width) */}
        <section className="bg-[#0E203D]/50 backdrop-blur-xl border border-gold-primary/35 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 start-0 w-24 h-24 bg-gold-primary/5 rounded-full blur-2xl pointer-events-none" />
          <h2 className="pf-type-h3 font-bold text-white mb-4 font-el-messiri">الوصف التفصيلي</h2>
          <p className="text-base text-text-secondary leading-relaxed max-w-[28rem] font-el-messiri text-start whitespace-pre-line">
            {property.description}
          </p>
        </section>

        {/* 6.5. Floor Plan (if available) */}
        <FloorPlansSection plans={property.media.floorPlan ? [property.media.floorPlan] : []} title="مخطط الطابق الهندسي" name={property.title} />

        {/* 7. Amenities, Project Banner & Safety summary Cards Grid */}
        <div className={`grid grid-cols-1 ${property.project.slug !== 'independent' ? 'md:grid-cols-3' : 'md:grid-cols-2'} gap-8 items-stretch`}>
          
          {/* Amenities Checklist */}
          {property.specs.features && property.specs.features.length > 0 && (
            <section className="bg-[#0E203D]/50 backdrop-blur-xl border border-gold-primary/35 rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col justify-between">
              <div>
                <h2 className="pf-type-h3 font-bold text-white mb-6 font-el-messiri flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-gold-primary" />
                  <span>الضمانات والتجهيزات</span>
                </h2>

                <div className="grid grid-cols-1 gap-3">
                  {property.specs.features.map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.01] border border-white/5 hover:border-gold-primary/20 transition-colors">
                      <CheckCircle className="w-4 h-4 text-gold-primary shrink-0" />
                      <span className="text-base font-bold text-slate-100">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Project Banner link (if associated) */}
          {property.project.slug !== 'independent' && (
            <section className="bg-gradient-to-br from-[#0F2342] to-[#0A1628] border border-gold-primary/40 rounded-3xl p-6 shadow-2xl flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-gold-primary">
                  <Building2 className="w-5 h-5 shrink-0" />
                  <span className="text-xs font-bold">مشروع عقاري متكامل</span>
                </div>
                
                <div>
                  <h4 className="pf-type-h3 font-bold text-white font-el-messiri">{property.project.name}</h4>
                  <p className="text-base text-text-muted mt-2 leading-relaxed text-start">ضمن مجمعنا السكني المكتمل الخدمات بجدة.</p>
                </div>
              </div>

              <Link
                href={`/projects/${property.project.slug}`}
                className="w-full mt-6 py-3 text-base font-bold bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-gold-primary/30 rounded-xl flex items-center justify-center gap-2 transition-all text-center"
              >
                <span>عرض تفاصيل المشروع الكامل</span>
                <ChevronLeft className="w-4 h-4" />
              </Link>
            </section>
          )}

          {/* Safety & Warranties summary Card */}
          <section className="bg-[#0E203D]/50 backdrop-blur-xl border border-gold-primary/35 rounded-3xl p-6 shadow-2xl flex flex-col justify-between">
            <div>
              <h3 className="text-base font-bold text-white font-el-messiri flex items-center gap-2 mb-6">
                <ShieldCheck className="w-5 h-5 text-gold-primary shrink-0" />
                <span>ضمانات الغربية الذهبية</span>
              </h3>
              <ul className="space-y-4 text-base text-text-secondary list-disc list-inside ps-2 leading-relaxed">
                <li>ضمان 15 سنة على الهيكل الإنشائي والخرسانات.</li>
                <li>ضمان 5 سنوات على أعمال السباكة والكهرباء والدهانات.</li>
                <li>ضمان 2 سنتين على الأنظمة الذكية والمصاعد والمضخات.</li>
                <li>توافر خزان أرضي وعلوي مستقل لكل وحدة سكنية.</li>
              </ul>
            </div>
          </section>

        </div>

      </div>
    </main>
  );
}

// Generate static params for prerendering dynamic page routes
export async function generateStaticParams() {
  try {
    const supabase = getSupabaseAdminClient();
    const { data } = await supabase.from('properties').select('slug');
    return ((data || []) as any[]).map((p) => ({
      slug: p.slug,
    }));
  } catch (e) {
    console.error("Error generating static params for properties:", e);
    return [];
  }
}
