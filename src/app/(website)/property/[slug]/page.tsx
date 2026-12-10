// src/app/(website)/property/[slug]/page.tsx
export const revalidate = 60;

import React from 'react';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import type { Metadata } from 'next';
import { buildWhatsAppUrl } from '@/lib/contact';
import { getPublishedCatalog, getPublishedPropertyBySlug } from '@/lib/catalog';
import { buildPropertyDetailMetadata } from '@/lib/seo';
import { buildUnitListingSchema, buildBreadcrumbSchema } from '@/lib/schema';
import {
  getUnitTypeLabel,
  PROPERTY_STATUS_LABELS,
  DIRECTION_LABELS,
  formatAreaWithUnit,
  computeReconciledPricePerMeter,
  getUnitDisplayAmenities,
  extractStandaloneUnitTitle,
} from '@/lib/propertyFormat';
import JsonLd from '@/components/seo/JsonLd';
import MediaGallery from '@/components/ui/MediaGallery';
import FloorPlansSection from '@/components/property/FloorPlansSection';
import { PropertyFavoriteShare, PropertySidebarInquiry } from '@/components/property/PropertyActions';
import CompareToggleButton from '@/components/compare/CompareToggleButton';
import LazyGoogleMap from '@/components/ui/LazyGoogleMap';
import { PriceDisplay } from '@/components/ui/SaudiRiyal';
import type { Property } from '@/lib/mockData';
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
  Map,
  CheckCircle,
} from 'lucide-react';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

const UNIT_STATUS_STYLE: Record<Property['status'], string> = {
  available: 'bg-status-available/20 text-emerald-300 border-emerald-400/35',
  reserved: 'bg-status-reserved/20 text-amber-300 border-amber-400/35',
  sold: 'bg-status-sold/20 text-rose-300 border-rose-400/35',
  coming_soon: 'bg-status-soon/20 text-sky-300 border-sky-400/35',
};

/**
 * T31 (Group 7): Declared deterministic header chip specification for Unit Detail pages.
 * Filterable attributes ONLY, always read from the record's own fields, never project name, never location.
 * Type chip is always present when the record has a type.
 */
interface UnitHeaderChipSpec {
  id: string;
  getChip: (property: Property) => { label: string; className: string } | null;
}

const UNIT_HEADER_CHIPS: ReadonlyArray<UnitHeaderChipSpec> = [
  {
    id: 'type',
    getChip: (property) => {
      if (!property.type) return null;
      return {
        label: getUnitTypeLabel(property.type),
        className: 'bg-gold-primary/10 text-gold-light border-gold-primary/20',
      };
    },
  },
  {
    id: 'status',
    getChip: (property) => {
      const label = PROPERTY_STATUS_LABELS[property.status];
      if (!label) return null;
      return {
        label,
        className: UNIT_STATUS_STYLE[property.status] || 'bg-white/10 text-white border-white/15',
      };
    },
  },
];

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { property, redirectToSlug } = await getPublishedPropertyBySlug(slug);
  if (redirectToSlug) {
    const redirected = await getPublishedPropertyBySlug(redirectToSlug);
    if (redirected.property) return buildPropertyDetailMetadata(redirected.property);
  }
  if (!property) {
    return {
      title: 'الوحدة غير موجودة',
    };
  }
  return buildPropertyDetailMetadata(property);
}

export default async function PropertyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const { property, redirectToSlug } = await getPublishedPropertyBySlug(slug);

  if (redirectToSlug) {
    permanentRedirect(`/property/${redirectToSlug}`);
  }

  if (!property) {
    notFound();
  }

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

  const hasLinkedProject = Boolean(property.project.slug && property.project.slug !== 'independent');
  const standaloneHeading = extractStandaloneUnitTitle(
    property.title,
    hasLinkedProject ? property.project.name : null
  );

  const renderedHeaderChips = UNIT_HEADER_CHIPS.map((spec) => ({
    id: spec.id,
    chip: spec.getChip(property),
  })).filter((item): item is { id: string; chip: { label: string; className: string } } => Boolean(item.chip));

  const locationLine =
    property.location.address ||
    [property.location.district ? `حي ${property.location.district}` : '', property.location.city]
      .filter(Boolean)
      .join('، ');

  const reconciledPricePerMeter = computeReconciledPricePerMeter(
    property.pricing.price,
    property.specs.area
  );

  // T16: Direction renders ONLY when a real value exists (never "غير محدد")
  const rawDirection = (property.specs.direction || '').trim();
  const directionLabel = rawDirection ? DIRECTION_LABELS[rawDirection] || rawDirection : null;

  // T14: Parking derived strictly from specs.parking count; free-text parking duplicates stripped
  const displayAmenities = getUnitDisplayAmenities(property.specs.features, property.specs.parking);

  const whatsappLink = buildWhatsAppUrl(
    `السلام عليكم، أرغب في الاستفسار عن تفاصيل: ${property.title} (${property.pricing.price} ر.س)`
  );

  const mapSrc = `https://maps.google.com/maps?q=${property.location.coordinates.lat},${property.location.coordinates.lng}&z=15&output=embed`;

  const breadcrumbItems = [
    { name: 'الرئيسية', path: '/' },
    { name: 'الوحدات السكنية', path: '/properties' },
    ...(hasLinkedProject
      ? [{ name: property.project.name, path: `/projects/${property.project.slug}` }]
      : []),
    { name: standaloneHeading, path: `/property/${property.slug}` },
  ];

  const unitSchema = buildUnitListingSchema(property);
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbItems);

  return (
    <main
      className="min-h-screen bg-gradient-to-b from-[#0A1628] via-[#0E203D] to-[#0A1628] glass-section-ambient-dark pt-20 pb-20 relative overflow-x-clip text-start"
      dir="rtl"
      data-pf-full-bleed
    >
      <JsonLd data={[unitSchema, breadcrumbSchema]} />

      {/* Background Ambience */}
      <div className="absolute top-[-5%] start-[-10%] w-[50vw] h-[50vw] bg-gradient-to-br from-gold-primary/20 via-[#102A4E]/30 to-transparent rounded-full blur-[140px] pointer-events-none -z-10 opacity-90" />
      <div className="absolute top-[20%] end-[-10%] w-[45vw] h-[45vw] bg-gradient-to-tl from-gold-primary/12 via-[#102A4E]/25 to-transparent rounded-full blur-[130px] pointer-events-none -z-10 opacity-80" />
      <div className="absolute bottom-[10%] start-[10%] w-[40vw] h-[40vw] bg-gradient-to-tr from-[#0F2342]/40 via-gold-primary/5 to-transparent rounded-full blur-[150px] pointer-events-none -z-10 opacity-70" />

      <div className="w-full px-4 sm:px-6 lg:px-0 pt-8 sm:pt-16 lg:pt-20 lg:w-[var(--pf-framed-width)] mx-auto space-y-8">
        {/* 1. Breadcrumbs (T31: Home -> Listing -> Project; never repeats the unit name) */}
        <nav aria-label="Breadcrumb" className="min-w-0">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-text-muted justify-start">
            <li className="shrink-0">
              <Link href="/" className="hover:text-gold-primary transition-colors">
                الرئيسية
              </Link>
            </li>
            <ChevronLeft className="w-3.5 h-3.5 text-text-subtle shrink-0" />
            <li className="shrink-0">
              <Link href="/properties" className="hover:text-gold-primary transition-colors">
                الوحدات السكنية
              </Link>
            </li>
            {hasLinkedProject && (
              <>
                <ChevronLeft className="w-3.5 h-3.5 text-text-subtle shrink-0" />
                <li className="text-text-secondary truncate max-w-[min(14rem,52vw)] sm:max-w-none">
                  <Link
                    href={`/projects/${property.project.slug}`}
                    prefetch={false}
                    className="hover:text-gold-primary transition-colors"
                  >
                    {property.project.name}
                  </Link>
                </li>
              </>
            )}
          </ol>
        </nav>

        {/* 2. Title & Declared Filterable Attribute Chips Row (T31) */}
        <section className="border-b border-white/10 pb-6">
          <div style={{ '--pf-delay': '0ms' } as React.CSSProperties} className="pf-hero-rise flex items-center justify-between gap-3 mb-3">
            <div className="flex flex-wrap items-center gap-2 min-w-0">
              {renderedHeaderChips.map(({ id, chip }) => (
                <span
                  key={id}
                  className={`inline-flex items-center justify-center h-8 px-4 text-xs font-bold leading-none border rounded-full font-el-messiri whitespace-nowrap ${chip.className}`}
                >
                  {chip.label}
                </span>
              ))}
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
              <PropertyFavoriteShare title={standaloneHeading} />
            </div>
          </div>
          <h1 style={{ '--pf-delay': '120ms' } as React.CSSProperties} className="pf-hero-rise pf-type-h1 font-bold text-white font-el-messiri">
            {standaloneHeading}
          </h1>
          <div style={{ '--pf-delay': '220ms' } as React.CSSProperties} className="pf-hero-rise flex items-center gap-2 mt-3 text-sm sm:text-base text-text-muted min-w-0">
            <MapPin className="w-4 h-4 text-gold-primary shrink-0" />
            <span className="leading-snug">{locationLine}</span>
          </div>
        </section>

        {/* 3. Reusable Client Photo Gallery & Video Player (Full Width) */}
        <div data-pf-reveal="scale-up" className="w-full">
          <MediaGallery
            images={galleryImages}
            videos={property.media.videos}
            virtualTour={property.media.virtualTour}
            title={standaloneHeading}
          />
        </div>

        {/* 4. Split Layout Section: Pricing & Inquiry (Right) vs Map (Left) - Equal Height */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <div className="flex flex-col gap-6 justify-between h-full">
            {/* Pricing Card (T12: reconciled price-per-m²) */}
            <section data-pf-reveal="up" className="glass-card-elevated rounded-2xl p-6 sm:p-8 relative overflow-hidden flex-1 flex flex-col justify-center">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-gold-deep via-gold-primary to-gold-deep"></div>

              <span className="text-xs text-text-muted block mb-1">قيمة العقار الإجمالية</span>
              <h2 className="pf-type-h2 font-bold text-gold-primary font-el-messiri leading-none mb-6">
                <PriceDisplay amount={property.pricing.price} />
              </h2>

              <div className="grid grid-cols-2 items-center border-t border-white/10 pt-6">
                <div className="min-w-0 text-center pe-3">
                  <span className="text-xs text-text-muted block mb-1">سعر المتر المربع</span>
                  <span className="font-bold text-white font-el-messiri text-sm sm:text-base inline-flex items-center justify-center gap-1 whitespace-nowrap">
                    <PriceDisplay amount={reconciledPricePerMeter} />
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
            <section data-pf-reveal="up" style={{ '--pf-delay': '100ms' } as React.CSSProperties} className="glass-card rounded-2xl p-6 sm:p-8 flex-1 flex flex-col justify-center">
              <h3 className="text-sm sm:text-base font-bold text-white mb-4 font-el-messiri">استفسر عن العقار</h3>
              <PropertySidebarInquiry whatsappLink={whatsappLink} />
            </section>
          </div>

          {/* Left side: Lazy-loaded Google Map (T24) */}
          <section data-pf-reveal="up" style={{ '--pf-delay': '160ms' } as React.CSSProperties} className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between h-full min-h-[21.875rem]">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h2 className="pf-type-h3 font-bold text-white font-el-messiri flex items-center gap-2">
                  <Map className="w-5 h-5 text-gold-primary" />
                  <span>الموقع الجغرافي</span>
                </h2>
                <p className="text-base text-text-muted mt-1">
                  يقع العقار في حي {property.location.district} بمدينة {property.location.city}
                </p>
              </div>
            </div>

            <LazyGoogleMap
              src={mapSrc}
              title={standaloneHeading}
              badgeText="متوافق مع الكود السعودي للبناء"
              fallbackLabel={`حي ${property.location.district}، ${property.location.city}`}
            />
          </section>
        </div>

        {/* 5. Specifications Grid Panel (Full Width — T12, T14, T16) */}
        <section data-pf-reveal="up" className="glass-card rounded-2xl p-6 sm:p-8">
          <h2 className="pf-type-h3 font-bold text-white mb-6 font-el-messiri flex items-center gap-2">
            <Layers className="w-5 h-5 text-gold-primary" />
            <span>مواصفات وتفاصيل الوحدة</span>
          </h2>

          <div data-pf-stagger className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4">
            {/* Spec 1: Area (T12 shared precision formatter) */}
            <div data-pf-item style={{ '--pf-i': 0 } as React.CSSProperties} className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col items-center justify-center text-center group hover:border-gold-primary/40 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-gold-primary/10 border border-gold-primary/20 flex items-center justify-center text-gold-primary mb-3 shadow-[0_4px_10px_rgba(201,169,110,0.15)] group-hover:scale-105 transition-transform duration-300">
                <Maximize2 className="w-5 h-5" />
              </div>
              <span className="text-xs text-text-muted mb-1">المساحة الإجمالية</span>
              <span className="text-sm font-bold text-white font-el-messiri">
                {formatAreaWithUnit(property.specs.area)}
              </span>
            </div>

            {/* Spec 2: Bedrooms */}
            <div data-pf-item style={{ '--pf-i': 1 } as React.CSSProperties} className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col items-center justify-center text-center group hover:border-gold-primary/40 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-gold-primary/10 border border-gold-primary/20 flex items-center justify-center text-gold-primary mb-3 shadow-[0_4px_10px_rgba(201,169,110,0.15)] group-hover:scale-105 transition-transform duration-300">
                <Bed className="w-5 h-5" />
              </div>
              <span className="text-xs text-text-muted mb-1">غرف النوم</span>
              <span className="text-sm font-bold text-white">{property.specs.bedrooms} غرف</span>
            </div>

            {/* Spec 3: Bathrooms */}
            <div data-pf-item style={{ '--pf-i': 2 } as React.CSSProperties} className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col items-center justify-center text-center group hover:border-gold-primary/40 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-gold-primary/10 border border-gold-primary/20 flex items-center justify-center text-gold-primary mb-3 shadow-[0_4px_10px_rgba(201,169,110,0.15)] group-hover:scale-105 transition-transform duration-300">
                <Bath className="w-5 h-5" />
              </div>
              <span className="text-xs text-text-muted mb-1">دورات المياه</span>
              <span className="text-sm font-bold text-white">{property.specs.bathrooms} حمامات</span>
            </div>

            {/* Spec 4: Parking (T14 single source) */}
            <div data-pf-item style={{ '--pf-i': 3 } as React.CSSProperties} className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col items-center justify-center text-center group hover:border-gold-primary/40 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-gold-primary/10 border border-gold-primary/20 flex items-center justify-center text-gold-primary mb-3 shadow-[0_4px_10px_rgba(201,169,110,0.15)] group-hover:scale-105 transition-transform duration-300">
                <Car className="w-5 h-5" />
              </div>
              <span className="text-xs text-text-muted mb-1">موقف سيارات</span>
              <span className="text-sm font-bold text-white">
                {property.specs.parking && property.specs.parking > 0
                  ? `${property.specs.parking} موقف خاص`
                  : 'غير متاح'}
              </span>
            </div>

            {/* Spec 5: Floor (only when recorded) */}
            {property.specs.floor !== undefined && property.specs.floor !== null && (
              <div data-pf-item style={{ '--pf-i': 4 } as React.CSSProperties} className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col items-center justify-center text-center group hover:border-gold-primary/40 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-gold-primary/10 border border-gold-primary/20 flex items-center justify-center text-gold-primary mb-3 shadow-[0_4px_10px_rgba(201,169,110,0.15)] group-hover:scale-105 transition-transform duration-300">
                  <Layers className="w-5 h-5" />
                </div>
                <span className="text-xs text-text-muted mb-1">الطابق / الدور</span>
                <span className="text-sm font-bold text-white">
                  {property.specs.floor === 0 ? 'الأرضي' : `${property.specs.floor}`}
                </span>
              </div>
            )}

            {/* Spec 6: Direction (T16: omitted completely when unrecorded) */}
            {directionLabel && (
              <div data-pf-item style={{ '--pf-i': 5 } as React.CSSProperties} className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col items-center justify-center text-center group hover:border-gold-primary/40 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-gold-primary/10 border border-gold-primary/20 flex items-center justify-center text-gold-primary mb-3 shadow-[0_4px_10px_rgba(201,169,110,0.15)] group-hover:scale-105 transition-transform duration-300">
                  <Compass className="w-5 h-5" />
                </div>
                <span className="text-xs text-text-muted mb-1">اتجاه الواجهة</span>
                <span className="text-sm font-bold text-white">{directionLabel}</span>
              </div>
            )}

            {/* Spec 7: View (only when recorded) */}
            {property.specs.view && (
              <div data-pf-item style={{ '--pf-i': 6 } as React.CSSProperties} className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col items-center justify-center text-center group hover:border-gold-primary/40 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-gold-primary/10 border border-gold-primary/20 flex items-center justify-center text-gold-primary mb-3 shadow-[0_4px_10px_rgba(201,169,110,0.15)] group-hover:scale-105 transition-transform duration-300">
                  <Eye className="w-5 h-5" />
                </div>
                <span className="text-xs text-text-muted mb-1">الإطلالة</span>
                <span className="text-sm font-bold text-white truncate max-w-[6.875rem]">{property.specs.view}</span>
              </div>
            )}

            {/* Spec 8: Kitchen */}
            <div data-pf-item style={{ '--pf-i': 7 } as React.CSSProperties} className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col items-center justify-center text-center group hover:border-gold-primary/40 transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-gold-primary/10 border border-gold-primary/20 flex items-center justify-center text-gold-primary mb-3 shadow-[0_4px_10px_rgba(201,169,110,0.15)] group-hover:scale-105 transition-transform duration-300">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="text-xs text-text-muted mb-1">المطبخ</span>
              <span className="text-sm font-bold text-white">
                {property.specs.kitchen ? 'مستقل وجاهز' : 'غير مجهز'}
              </span>
            </div>
          </div>
        </section>

        {/* 6. Description (Full Width) */}
        <section data-pf-reveal="up" className="glass-card rounded-2xl p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute top-0 start-0 w-24 h-24 bg-gold-primary/8 rounded-full blur-2xl pointer-events-none" />
          <h2 className="pf-type-h3 font-bold text-white mb-4 font-el-messiri">الوصف التفصيلي</h2>
          <p className="text-base text-text-secondary leading-relaxed max-w-[28rem] font-el-messiri text-start whitespace-pre-line">
            {property.description}
          </p>
        </section>

        {/* 6.5. Floor Plan (if available) */}
        <FloorPlansSection
          plans={property.media.floorPlan ? [property.media.floorPlan] : []}
          title="مخطط الطابق الهندسي"
          name={standaloneHeading}
        />

        {/* 7. Amenities, Project Banner & Safety summary Cards Grid */}
        <div
          data-pf-stagger
          className={`grid grid-cols-1 ${hasLinkedProject ? 'md:grid-cols-3' : 'md:grid-cols-2'} gap-8 items-stretch`}
        >
          {/* Amenities Checklist (T14: single-source parking & normalized labels) */}
          {displayAmenities.length > 0 && (
            <section data-pf-item style={{ '--pf-i': 0 } as React.CSSProperties} className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h2 className="pf-type-h3 font-bold text-white mb-6 font-el-messiri flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-gold-primary" />
                  <span>الضمانات والتجهيزات</span>
                </h2>

                <div className="grid grid-cols-1 gap-3">
                  {displayAmenities.map((feat, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-gold-primary/30 transition-colors"
                    >
                      <CheckCircle className="w-4 h-4 text-gold-primary shrink-0" />
                      <span className="text-base font-bold text-slate-100">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Project Banner link (if associated) */}
          {hasLinkedProject && (
            <section data-pf-item style={{ '--pf-i': 1 } as React.CSSProperties} className="glass-card-elevated rounded-2xl p-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-gold-primary">
                  <Building2 className="w-5 h-5 shrink-0" />
                  <span className="text-xs font-bold">مشروع عقاري متكامل</span>
                </div>

                <div>
                  <h4 className="pf-type-h3 font-bold text-white font-el-messiri">{property.project.name}</h4>
                  <p className="text-base text-text-muted mt-2 leading-relaxed text-start">
                    ضمن مجمعنا السكني المكتمل الخدمات في {property.location.city}.
                  </p>
                </div>
              </div>

              <Link
                href={`/projects/${property.project.slug}`}
                prefetch={false}
                className="w-full mt-6 py-3 text-base font-bold btn-premium-glass rounded-xl flex items-center justify-center gap-2 transition-all text-center"
              >
                <span>عرض تفاصيل المشروع الكامل</span>
                <ChevronLeft className="w-4 h-4" />
              </Link>
            </section>
          )}

          {/* Safety & Warranties summary Card */}
          <section data-pf-item style={{ '--pf-i': 2 } as React.CSSProperties} className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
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

export async function generateStaticParams() {
  try {
    const { properties } = await getPublishedCatalog();
    return properties.map((p) => ({ slug: p.slug }));
  } catch (e) {
    console.error('Error generating static params for properties:', e);
    return [];
  }
}
