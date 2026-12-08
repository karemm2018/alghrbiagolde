'use client';

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { MapPin, Building, Building2, DollarSign, Layers, Bed, Bath, Ruler, ArrowLeft, Car, ShieldCheck, Waves, Trees, Wind, CheckCircle2 } from 'lucide-react';
import type { Property } from '@/lib/mockData';
import CustomSelect from '@/components/ui/CustomSelect';
import { PriceDisplay } from '@/components/ui/SaudiRiyal';
import { SECTION_VIEWPORT, LUXURY_EASE } from '@/lib/motion';
import { useSectionPreload } from '@/hooks/useSectionPreload';
import CompareToggleButton from '@/components/compare/CompareToggleButton';
import InteractiveMarqueeCarousel from '@/components/ui/InteractiveMarqueeCarousel';

const CITY_OPTIONS = [
  { value: 'all', label: 'كل المدن' },
  { value: 'جدة', label: 'جدة' },
  { value: 'الرياض', label: 'الرياض' },
  { value: 'مكه', label: 'مكة المكرمة' }
];

const TYPE_OPTIONS = [
  { value: 'all', label: 'كل الفئات' },
  { value: 'flat', label: 'شقة سكينة' },
  { value: 'villa', label: 'فيلا مستقلة' },
  { value: 'roof', label: 'ملحق روف / بنتهاوس' },
  { value: 'investment', label: 'فرص استثمارية' }
];

const ROOMS_OPTIONS = [
  { value: 'all', label: 'أي عدد' },
  { value: '4', label: '4 غرف' },
  { value: '5', label: '5 غرف' },
  { value: '6', label: '6 غرف' }
];

const PRICE_OPTIONS = [
  { value: 'all', label: 'أي سعر' },
  { value: '600000', label: 'حتى 600,000 ر.س' },
  { value: '800000', label: 'حتى 800,000 ر.س' },
  { value: '1000000', label: 'حتى 1,000,000 ر.س' },
  { value: '2000000', label: 'حتى 2,000,000 ر.س' },
  { value: '20000000', label: 'حتى 20,000,000 ر.س' }
];

const formatArea = (area: number) => {
  return `${new Intl.NumberFormat('en-US').format(area)} م²`;
};

const getPropertyImage = (type: Property['type']) => {
  switch (type) {
    case 'villa':
      return '/properties/villa.webp';
    case 'penthouse':
    case 'annex':
    case 'duplex':
      return '/properties/penthouse.webp';
    default:
      return '/properties/apartment.webp';
  }
};

const renderFeatureIcon = (feature: string) => {
  const f = feature.trim();
  if (/موقف|جراج|سيارة|باركنج/i.test(f)) {
    return <Car className="w-4 h-4 sm:w-[1.125rem] sm:h-[1.125rem] text-gold-primary shrink-0" aria-hidden="true" />;
  }
  if (/مصعد/i.test(f)) {
    return (
      <svg
        className="w-4 h-4 sm:w-[1.125rem] sm:h-[1.125rem] text-gold-primary shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="4" y="3" width="16" height="18" rx="2.5" />
        <path d="M12 7v10" />
        <path d="M8.5 10.5 10 8.5l1.5 2" />
        <path d="M12.5 13.5 14 15.5l1.5-2" />
      </svg>
    );
  }
  if (/تشطيب|فاخر|ديكور|سوبر|تصميم/i.test(f)) {
    return (
      <svg
        className="w-4 h-4 sm:w-[1.125rem] sm:h-[1.125rem] text-gold-primary shrink-0"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="14" height="6" rx="2" />
        <path d="M17 6h2a1 1 0 0 1 1 1v2.5a2 2 0 0 1-2 2h-6a2 2 0 0 0-2 2V15" />
        <rect x="8" y="15" width="4" height="6" rx="1.5" />
      </svg>
    );
  }
  if (/مسبح|بسين/i.test(f)) {
    return <Waves className="w-4 h-4 sm:w-[1.125rem] sm:h-[1.125rem] text-gold-primary shrink-0" aria-hidden="true" />;
  }
  if (/أمن|حراسة|كاميرا|دخول|ضمان/i.test(f)) {
    return <ShieldCheck className="w-4 h-4 sm:w-[1.125rem] sm:h-[1.125rem] text-gold-primary shrink-0" aria-hidden="true" />;
  }
  if (/حديقة|تراس|إطلالة|سطح|روف/i.test(f)) {
    return <Trees className="w-4 h-4 sm:w-[1.125rem] sm:h-[1.125rem] text-gold-primary shrink-0" aria-hidden="true" />;
  }
  if (/تكييف|مركزي|تهوية/i.test(f)) {
    return <Wind className="w-4 h-4 sm:w-[1.125rem] sm:h-[1.125rem] text-gold-primary shrink-0" aria-hidden="true" />;
  }
  return <CheckCircle2 className="w-4 h-4 sm:w-[1.125rem] sm:h-[1.125rem] text-gold-primary shrink-0" aria-hidden="true" />;
};

function FeaturedPropertyCard({ property, preloadMedia }: { property: Property; preloadMedia: boolean }) {
  const topFeatures = (property.specs.features || []).slice(0, 3);
  const featureGridCols =
    topFeatures.length === 1 ? 'grid-cols-1' : topFeatures.length === 2 ? 'grid-cols-2' : 'grid-cols-3';

  return (
    <div className="group relative w-full bg-[#081427]/88 backdrop-blur-xl rounded-2xl overflow-hidden border border-gold-primary/45 shadow-[0_18px_50px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.1)] hover:border-gold-primary/75 transition-all duration-500 mb-8 sm:mb-12">
      <div className="absolute top-0 start-0 w-full h-[3px] bg-gradient-to-r from-transparent via-gold-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20"></div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
        {/* Left side: Image */}
        <div className="order-1 lg:order-2 lg:col-span-6 relative h-64 sm:h-80 md:h-96 lg:h-auto min-h-[16.5rem] lg:min-h-[26.5rem] overflow-hidden bg-bg-deep">
          <div className="absolute inset-0 bg-gradient-to-t from-bg-deep/75 via-transparent to-transparent z-10 pointer-events-none"></div>

          {/* Top Image Badges Row (Single flex-wrap row prevents collision at 240px–320px & 150%/200% font zoom) */}
          <div className="absolute top-3.5 inset-x-3.5 sm:top-5 sm:inset-x-5 z-20 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
            <span className="inline-flex items-center gap-2 px-3 py-2 text-xs font-bold text-white bg-slate-900/85 backdrop-blur-md border border-white/15 rounded-full shadow-lg max-w-full min-w-0">
              <MapPin className="w-3.5 h-3.5 text-gold-primary shrink-0" />
              <span className="truncate">{property.location.district}، {property.location.city}</span>
            </span>

            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 sm:px-4 py-1 sm:py-2 text-xs font-bold text-bg-midnight bg-gold-primary border border-gold-primary rounded-full shadow-lg shadow-gold-primary/25 uppercase">
                عقار مميز جداً
              </span>
              <span className="px-3 sm:px-4 py-1 sm:py-2 text-xs font-bold text-white bg-slate-900/80 backdrop-blur-md border border-white/10 rounded-full">
                {property.status === 'available' ? 'متاح للبيع' : property.status === 'reserved' ? 'محجوز' : 'مباع'}
              </span>
            </div>
          </div>

          {/* Property type badge on bottom left (end in RTL) */}
          <div className="absolute bottom-3.5 end-3.5 sm:bottom-5 sm:end-5 z-20">
            <span className="px-3 py-1 sm:px-4 sm:py-2 text-xs font-bold text-gold-light bg-bg-deep/80 backdrop-blur-md border border-border-gold/20 rounded-md">
              {property.type === 'annex' ? 'ملحق روف' : property.type === 'villa' ? 'فيلا مستقلة' : property.type === 'penthouse' ? 'بنتهاوس' : 'شقة سكنية'}
            </span>
          </div>

          {preloadMedia && (
            <Image
              src={property.media.thumbnail || getPropertyImage(property.type)}
              alt={property.title}
              fill
              loading="eager"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-[8000ms] ease-luxury group-hover:scale-108"
            />
          )}
        </div>

        {/* Right side: Content */}
        <div className="order-2 lg:order-1 lg:col-span-6 p-4 sm:p-6 flex flex-col justify-between text-start">
          <div>
            <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-text-muted font-el-messiri">
              <Building2 className="w-4 h-4 text-gold-primary shrink-0" aria-hidden="true" />
              <span>{property.project.name}</span>
            </div>

            <h3 className="pf-type-h3 font-bold text-text-primary mb-3 leading-snug font-el-messiri group-hover:text-gold-primary transition-colors duration-300">
              {property.title}
            </h3>

            <p className="pf-type-caption text-text-secondary leading-relaxed mb-4 sm:mb-6 max-w-[29.375rem] line-clamp-2 text-start">
              {property.description}
            </p>

            {topFeatures.length > 0 && (
              <div className={`grid ${featureGridCols} gap-2 sm:gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5 mb-4 text-xs text-text-secondary`}>
                {topFeatures.map((feat, i) => (
                  <div
                    key={i}
                    className={`flex flex-col items-center justify-center gap-2 py-1 text-center min-w-0 ${
 topFeatures.length === 3 && i === 1
 ? 'border-x border-white/10 px-1'
 : topFeatures.length === 2 && i === 1
 ? 'border-s border-white/10 ps-1'
 : ''
 }`}
                  >
                    {renderFeatureIcon(feat)}
                    <span className="font-bold text-text-primary text-xs sm:text-sm leading-snug font-el-messiri line-clamp-1">
                      {feat}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="grid grid-cols-3 gap-2 sm:gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5 mb-6 text-xs text-text-secondary">
              <div className="flex flex-col items-center justify-center gap-1 py-1 text-center min-w-0">
                <span className="text-xs text-text-muted font-el-messiri">الغرف</span>
                <div className="flex items-center gap-1">
                  <Bed className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold-primary shrink-0" />
                  <span className="font-bold text-text-primary font-el-messiri tabular-nums text-xs sm:text-sm">{property.specs.bedrooms}</span>
                </div>
              </div>
              <div className="flex flex-col items-center justify-center gap-1 py-1 text-center border-x border-white/10 min-w-0">
                <span className="text-xs text-text-muted font-el-messiri">الحمامات</span>
                <div className="flex items-center gap-1">
                  <Bath className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold-primary shrink-0" />
                  <span className="font-bold text-text-primary font-el-messiri tabular-nums text-xs sm:text-sm">{property.specs.bathrooms}</span>
                </div>
              </div>
              <div className="flex flex-col items-center justify-center gap-1 py-1 text-center min-w-0">
                <span className="text-xs text-text-muted font-el-messiri">المساحة</span>
                <div className="flex items-center gap-1">
                  <Ruler className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gold-primary shrink-0" />
                  <span className="font-bold text-text-primary font-el-messiri tabular-nums text-xs sm:text-sm">{formatArea(property.specs.area)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Price & Action Buttons */}
          <div className="pt-4 sm:pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3 sm:gap-4 min-w-0">
            {/* Mobile (<640px): Clean 2-Row Key-Value Pricing (Row 1: السعر الإجمالي <-> السعر، Row 2: القسط الشهري <-> القسط) */}
            <div className="w-full sm:hidden rounded-xl bg-white/[0.02] border border-white/10 px-4 py-3 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-text-muted font-el-messiri">السعر الإجمالي</span>
                <span className="pf-type-lead font-bold text-gold-primary font-el-messiri tabular-nums whitespace-nowrap">
                  <PriceDisplay amount={property.pricing.price} />
                </span>
              </div>
              {property.pricing.monthlyInstallment && (
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10">
                  <span className="text-xs font-semibold text-text-muted font-el-messiri">القسط الشهري</span>
                  <strong className="text-sm font-bold text-white font-el-messiri tabular-nums whitespace-nowrap">
                    <PriceDisplay amount={property.pricing.monthlyInstallment} />
                  </strong>
                </div>
              )}
            </div>

            {/* Tablet/Desktop (>=640px): Compact Pricing Column */}
            <div className="hidden sm:block min-w-0">
              <p className="text-xs text-text-muted uppercase mb-1 font-el-messiri">السعر الإجمالي</p>
              <p className="pf-type-lead font-bold text-gold-primary font-el-messiri whitespace-nowrap tabular-nums">
                <PriceDisplay amount={property.pricing.price} />
              </p>
              {property.pricing.monthlyInstallment && (
                <p className="text-xs text-text-muted mt-1 font-el-messiri whitespace-nowrap">
                  قسط: <strong className="text-white font-el-messiri tabular-nums"><PriceDisplay amount={property.pricing.monthlyInstallment} /></strong>
                </p>
              )}
            </div>

            {/* Equal-Height Action Buttons: 40% Compare / 60% Details on Mobile, Inline Pill Pair on Desktop */}
            <div className="grid grid-cols-[2fr_3fr] sm:flex sm:items-center gap-2 w-full sm:w-auto shrink-0">
              <CompareToggleButton
                type="properties"
                variant="pill"
                item={{
                  slug: property.slug,
                  title: property.title,
                  thumbnail: property.media.thumbnail || getPropertyImage(property.type),
                  subtitle: property.location.district,
                }}
                className="w-full sm:w-auto h-11"
              />
              <Link
                href={`/property/${property.slug}`}
                className="w-full sm:w-auto h-11 pf-control text-sm font-bold btn-premium-gold flex items-center justify-center gap-2 group/btn cursor-pointer font-el-messiri shrink-0 whitespace-nowrap rounded-full shadow-md"
              >
                <span>
                  عرض <span className="hidden min-[360px]:inline">كامل </span>التفاصيل
                </span>
                <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover/btn:-translate-x-1 shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SimplifiedPropertyCard({ property, preloadMedia }: { property: Property; preloadMedia: boolean }) {
  return (
    <div className="group relative flex flex-col h-full bg-[#081427]/85 backdrop-blur-md rounded-2xl overflow-hidden border border-gold-primary/25 shadow-[0_12px_32px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors duration-300 hover:border-gold-primary/55 hover:bg-[#0B1B34]/90 md:hover:-translate-y-1 w-[17.5rem] sm:w-[17.8125rem] md:w-[19.375rem] shrink-0">
      <div className="absolute top-0 start-0 w-full h-[2px] bg-gradient-to-r from-transparent via-gold-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"></div>

      <div className="relative aspect-[16/10] overflow-hidden bg-bg-deep">
        <div className="absolute inset-0 bg-gradient-to-t from-bg-deep/50 to-transparent z-10 pointer-events-none"></div>
        {preloadMedia && (
          <Image
            src={property.media.thumbnail || getPropertyImage(property.type)}
            alt={property.title}
            fill
            loading="eager"
            sizes="(max-width: 768px) 280px, 310px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <div className="absolute top-3 end-3 z-20">
          <span className="px-3 py-1 text-xs font-bold text-bg-midnight bg-gold-primary rounded font-el-messiri">
            {property.type === 'annex' ? 'ملحق' : property.type === 'villa' ? 'فيلا' : property.type === 'penthouse' ? 'روف' : 'شقة'}
          </span>
        </div>
      </div>

      <div className="p-4 sm:p-6 flex flex-col flex-1 text-start">
        {property.project?.name && property.project.name !== 'عقار منفصل' && (
          <div className="flex items-center gap-2 text-xs font-semibold text-gold-light/90 mb-2 font-el-messiri">
            <Building2 className="w-3.5 h-3.5 text-gold-primary shrink-0" aria-hidden="true" />
            <span className="line-clamp-1">{property.project.name}</span>
          </div>
        )}

        <h4 className="text-base font-bold text-text-primary line-clamp-1 mb-2 group-hover:text-gold-light transition-colors duration-300 font-el-messiri">
          {property.title}
        </h4>

        <div className="flex items-center gap-2 text-base text-text-muted mb-3 font-el-messiri">
          <MapPin className="w-3.5 h-3.5 text-gold-primary shrink-0" />
          <span className="line-clamp-1">{property.location.district}</span>
        </div>

        <div className="grid grid-cols-2 items-center text-base text-text-secondary border-t border-white/5 pt-3 mb-4 font-el-messiri">
          <span className="flex items-center justify-center gap-2 font-semibold text-center px-1 min-w-0">
            <Bed className="w-3.5 h-3.5 text-gold-primary shrink-0" aria-hidden="true" />
            <span className="truncate">{property.specs.bedrooms} غرف</span>
          </span>
          <span className="flex items-center justify-center gap-2 font-el-messiri tabular-nums text-center px-1 min-w-0 border-s border-white/15">
            <Ruler className="w-3.5 h-3.5 text-gold-primary shrink-0" aria-hidden="true" />
            <span className="truncate">{formatArea(property.specs.area)}</span>
          </span>
        </div>

        <div className="mt-auto pt-2 border-t border-white/5 flex items-center justify-between gap-2">
          <div>
            <p className="text-xs text-text-muted font-el-messiri">السعر</p>
            <p className="text-xs sm:text-sm font-bold text-gold-primary font-el-messiri">
              <PriceDisplay amount={property.pricing.price} />
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <CompareToggleButton
              type="properties"
              variant="icon"
              item={{
                slug: property.slug,
                title: property.title,
                thumbnail: property.media.thumbnail || getPropertyImage(property.type),
                subtitle: property.location.district,
              }}
              className="w-9 h-9 rounded-full"
            />
            <Link
              href={`/property/${property.slug}`}
              className="py-2 px-6 min-w-[6.75rem] h-9 text-sm font-bold btn-premium-gold flex items-center justify-center gap-2 cursor-pointer font-el-messiri whitespace-nowrap"
            >
              <span>عرض</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

interface PropertyListingsSectionProps {
  properties: Property[];
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  selectedType: string;
  setSelectedType: (type: string) => void;
  selectedRooms: string;
  setSelectedRooms: (rooms: string) => void;
  maxPrice: string;
  setMaxPrice: (price: string) => void;
}

export default function PropertyListingsSection({
  properties,
  selectedCity,
  setSelectedCity,
  selectedType,
  setSelectedType,
  selectedRooms,
  setSelectedRooms,
  maxPrice,
  setMaxPrice,
}: PropertyListingsSectionProps) {
  const shouldReduceMotion = useReducedMotion();
  const { ref: preloadRef, shouldLoad: preloadMedia } = useSectionPreload<HTMLDivElement>();
  const [showLocalFilters, setShowLocalFilters] = useState<boolean>(false);
  const [propertiesViewMode, setPropertiesViewMode] = useState<'grid' | 'table'>('grid');

  const featuredProperty = useMemo(() => {
    if (properties.length === 0) return null;
    const featuredApartment = properties.find(p => p.featured && p.type === 'apartment');
    if (featuredApartment) return featuredApartment;
    const anyFeatured = properties.find(p => p.featured);
    if (anyFeatured) return anyFeatured;
    return properties[0];
  }, [properties]);

  const carouselProperties = useMemo(() => {
    if (!featuredProperty) return [];
    return properties.filter(p => p.id !== featuredProperty.id);
  }, [properties, featuredProperty]);

  const getMarqueeSequence = (items: Property[]) => {
    if (items.length === 0) return [];
    let repeated = [...items];
    while (repeated.length < 12) {
      repeated = [...repeated, ...items];
    }
    return repeated;
  };

  return (
    <div ref={preloadRef} className="w-full bg-gradient-to-b from-bg-deep via-bg-navy to-bg-deep border-b border-border-gold/15 pb-16" data-pf-full-bleed>
      {/* Category Tabs */}
      <section className="w-full px-6 sm:px-8 lg:px-0 lg:w-[var(--pf-framed-width)] mx-auto pb-6 pt-4 sm:pb-8 sm:pt-8">
        <div role="group" aria-label="تصفية حسب نوع العقار" className="grid w-full grid-cols-6 gap-2 rounded-2xl border border-border-gold/15 bg-bg-royal/20 p-2 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-3 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0">
          {[
            { id: 'all', label: 'الكل' },
            { id: 'flat', label: 'شقق سكنية' },
            { id: 'villa', label: 'فلل فخمة' },
            { id: 'roof', label: 'أروف / بنتهاوس' },
            { id: 'investment', label: 'عروض الاستثمار' },
          ].map((tab, index) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={selectedType === tab.id}
              aria-controls="property-results"
              className={`${index < 3 ? 'col-span-2' : 'col-span-3'} min-w-0 py-3 px-2 sm:px-6 rounded-xl sm:rounded-full text-center text-sm leading-snug font-bold transition-all duration-200 border cursor-pointer min-h-[2.5rem] flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-primary ${
 selectedType === tab.id
 ? 'bg-gold-primary text-bg-midnight border-gold-primary shadow-lg shadow-gold-primary/10'
 : 'bg-bg-royal/40 hover:bg-bg-royal/70 text-text-secondary border-border-gold/20 hover:border-gold-primary hover:text-white'
 }`}
              onClick={() => setSelectedType(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Main Listings Section */}
      <section id="listings-section" className="w-full px-6 sm:px-8 lg:px-0 lg:w-[var(--pf-framed-width)] mx-auto scroll-mt-28">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-6 mb-6 sm:mb-8">
          <div className="w-full md:w-auto text-center md:text-start">
            <span className="block text-xs font-semibold text-gold-primary uppercase">قائمتنا المحدثة</span>
            <h2 className="pf-type-h2 font-bold text-text-primary mt-1 font-el-messiri">
              آخر العروض
            </h2>
          </div>
          <div className="w-full md:w-auto text-xs sm:text-sm text-text-muted">
            <div role="group" aria-label="أدوات عرض العقارات" className="flex flex-col w-full gap-3 md:flex-row md:items-center md:gap-3 md:w-auto">
              {/* Row 1 on mobile (1 item): Local Filter Toggle */}
              <button
                type="button"
                aria-label="تصفية العقارات"
                aria-expanded={showLocalFilters}
                aria-controls="property-local-filters"
                onClick={() => setShowLocalFilters(open => !open)}
                className={`w-full md:w-auto flex items-center justify-center gap-2 py-2 px-4 rounded-xl border transition-all duration-300 cursor-pointer min-h-[2.5rem] text-sm font-bold font-el-messiri ${
 showLocalFilters
 ? 'bg-gold-primary text-bg-midnight border-gold-primary shadow-lg shadow-gold-primary/20'
 : 'bg-bg-royal/30 text-gold-primary border border-border-gold/25 hover:border-gold-primary hover:bg-gold-primary/10'
 }`}
                title="تصفية العقارات"
              >
                <svg aria-hidden="true" className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
                </svg>
                <span>الفلاتر المتقدمة</span>
              </button>

              {/* Row 2 on mobile (2 items): View Switcher (Always 2 columns side-by-side) */}
              <div className="grid grid-cols-2 w-full md:w-auto items-stretch bg-bg-royal/40 border border-border-gold/20 rounded-xl p-1 gap-1">
                <button
                  type="button"
                  aria-pressed={propertiesViewMode === 'grid'}
                  aria-controls="property-results"
                  onClick={() => setPropertiesViewMode('grid')}
                  className={`px-3 py-2 rounded-lg transition-colors duration-200 cursor-pointer whitespace-nowrap text-sm font-bold font-el-messiri min-h-[2.25rem] flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-primary ${
 propertiesViewMode === 'grid'
 ? 'bg-gold-primary text-bg-midnight font-bold shadow-md shadow-gold-primary/15'
 : 'text-text-muted hover:text-white'
 }`}
                >
                  كروت العرض
                </button>
                <button
                  type="button"
                  aria-pressed={propertiesViewMode === 'table'}
                  aria-controls="property-results"
                  onClick={() => setPropertiesViewMode('table')}
                  className={`px-3 py-2 rounded-lg transition-colors duration-200 cursor-pointer whitespace-nowrap text-sm font-bold font-el-messiri min-h-[2.25rem] flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-primary ${
 propertiesViewMode === 'table'
 ? 'bg-gold-primary text-bg-midnight font-bold shadow-md shadow-gold-primary/15'
 : 'text-text-muted hover:text-white'
 }`}
                >
                  جدول التفاصيل
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Local Filter Card */}
        <div id="property-local-filters" hidden={!showLocalFilters} className="w-full mb-8 relative z-30">
          <div className="p-6 bg-[#081427]/90 backdrop-blur-xl border border-gold-primary/35 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.1)] flex flex-col gap-4">
            <div className="grid grid-cols-1 min-[360px]:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
              <div className="space-y-2 text-start">
                <label htmlFor="local-filter-city" className="text-sm font-bold text-text-muted mb-2 flex items-center gap-1 font-el-messiri">
                  <MapPin className="w-3.5 h-3.5 text-gold-primary" /> المدينة
                </label>
                <CustomSelect
                  id="local-filter-city"
                  title="تصفية بالمدينة"
                  options={CITY_OPTIONS}
                  value={selectedCity}
                  onChange={setSelectedCity}
                />
              </div>

              <div className="space-y-2 text-start">
                <label htmlFor="local-filter-type" className="text-sm font-bold text-text-muted mb-2 flex items-center gap-1 font-el-messiri">
                  <Building className="w-3.5 h-3.5 text-gold-primary" /> نوع العقار
                </label>
                <CustomSelect
                  id="local-filter-type"
                  title="تصفية بنوع العقار"
                  options={TYPE_OPTIONS}
                  value={selectedType}
                  onChange={setSelectedType}
                />
              </div>

              <div className="space-y-2 text-start">
                <label htmlFor="local-filter-rooms" className="text-sm font-bold text-text-muted mb-2 flex items-center gap-1 font-el-messiri">
                  <Layers className="w-3.5 h-3.5 text-gold-primary" /> عدد الغرف
                </label>
                <CustomSelect
                  id="local-filter-rooms"
                  title="تصفية بعدد الغرف"
                  options={ROOMS_OPTIONS}
                  value={selectedRooms}
                  onChange={setSelectedRooms}
                />
              </div>

              <div className="space-y-2 text-start">
                <label htmlFor="local-filter-price" className="text-sm font-bold text-text-muted mb-2 flex items-center gap-1 font-el-messiri">
                  <DollarSign className="w-3.5 h-3.5 text-gold-primary" /> السعر الأقصى
                </label>
                <CustomSelect
                  id="local-filter-price"
                  title="تصفية بالحد الأقصى للسعر"
                  options={PRICE_OPTIONS}
                  value={maxPrice}
                  onChange={setMaxPrice}
                />
              </div>
            </div>

            {(selectedCity !== 'all' || selectedType !== 'all' || selectedRooms !== 'all' || maxPrice !== 'all') && (
              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCity('all');
                    setSelectedType('all');
                    setSelectedRooms('all');
                    setMaxPrice('all');
                  }}
                  className="text-sm text-text-muted hover:text-white transition-colors duration-200 underline cursor-pointer font-el-messiri min-h-[2.75rem] px-2 flex items-center"
                >
                  إعادة تعيين الفلاتر
                </button>
              </div>
            )}
          </div>
        </div>

        {properties.length > 0 ? (
          <div id="property-results" className="space-y-8 sm:space-y-12">
            {propertiesViewMode === 'table' ? (
              <div className="custom-table-wrapper w-full max-h-[60vh] overflow-auto rounded-2xl border-2 border-gold-primary/50 bg-[#0F2342]/90 backdrop-blur-xl shadow-2xl" dir="rtl">
                <table className="w-full min-w-[59.375rem] text-start text-xs sm:text-sm table-auto border-collapse" dir="rtl">
                  <thead className="sticky top-0 z-20 shadow-md">
                    <tr className="border-b border-border-gold/30 text-gold-primary font-el-messiri bg-[#18325C]">
                      <th className="py-4 px-4 font-bold whitespace-nowrap border-x border-border-gold/15 text-start bg-[#18325C]">الصورة</th>
                      <th className="py-4 px-4 font-bold whitespace-nowrap border-x border-border-gold/15 text-start bg-[#18325C]">اسم الوحدة</th>
                      <th className="py-4 px-4 font-bold whitespace-nowrap border-x border-border-gold/15 text-start bg-[#18325C]">النوع</th>
                      <th className="py-4 px-4 font-bold whitespace-nowrap border-x border-border-gold/15 text-start bg-[#18325C]">الموقع</th>
                      <th className="py-4 px-4 font-bold whitespace-nowrap border-x border-border-gold/15 text-start bg-[#18325C]">المساحة</th>
                      <th className="py-4 px-4 font-bold whitespace-nowrap border-x border-border-gold/15 text-start bg-[#18325C]">الغرف / الحمامات</th>
                      <th className="py-4 px-4 font-bold whitespace-nowrap border-x border-border-gold/15 text-start bg-[#18325C]">السعر</th>
                      <th className="py-4 px-4 font-bold whitespace-nowrap text-center border-x border-border-gold/15 bg-[#18325C]">التفاصيل</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-gold/15 text-white bg-[#0F2342]/40">
                    {properties.map((property) => {
                      let typeLabel = 'شقة';
                      if (property.type === 'villa') typeLabel = 'فيلا';
                      else if (property.type === 'annex') typeLabel = 'ملحق';
                      else if (property.type === 'penthouse') typeLabel = 'بنتهاوس';
                      else if (property.type === 'duplex') typeLabel = 'دوبلكس';

                      return (
                        <tr key={property.id} className="odd:bg-[#0F2342]/40 even:bg-[#142B4E]/60 hover:bg-gold-primary/[0.08] transition-colors duration-150 border-b border-border-gold/10">
                          <td className="py-3 px-4 border-x border-border-gold/10 text-start">
                            <div className="relative w-14 h-10 rounded-lg overflow-hidden border border-border-gold/20 shadow-sm shrink-0">
                              <Image src={property.media.thumbnail} alt={property.title} fill sizes="56px" className="object-cover" />
                            </div>
                          </td>
                          <td className="py-3 px-4 font-semibold text-white border-x border-border-gold/10 text-start whitespace-nowrap">{property.title}</td>
                          <td className="py-3 px-4 text-text-secondary border-x border-border-gold/10 text-start">
                            <span className="inline-block py-1 px-3 text-xs font-medium text-gold-primary bg-gold-primary/10 border border-gold-primary/20 rounded-full whitespace-nowrap">
                              {typeLabel}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-text-secondary border-x border-border-gold/10 text-start whitespace-nowrap">
                            {property.location.city}، {property.location.district}
                          </td>
                          <td className="py-3 px-4 font-el-messiri tabular-nums text-gold-primary border-x border-border-gold/10 font-semibold text-start whitespace-nowrap">
                            {property.specs.area} م²
                          </td>
                          <td className="py-3 px-4 text-text-secondary border-x border-border-gold/10 text-start whitespace-nowrap">
                            {property.specs.bedrooms} غرف / {property.specs.bathrooms} حمام
                          </td>
                          <td className="py-3 px-4 font-bold text-gold-primary font-el-messiri tabular-nums border-x border-border-gold/10 text-start whitespace-nowrap">
                            <PriceDisplay amount={property.pricing.price} />
                          </td>
                          <td className="py-3 px-4 text-center border-x border-border-gold/10">
                            <Link href={`/property/${property.slug}`} className="py-2 px-6 h-9 text-sm font-bold btn-premium-gold rounded-full font-el-messiri whitespace-nowrap min-w-[8.5rem] flex items-center justify-center">
                              عرض كامل التفاصيل
                            </Link>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <>
                {featuredProperty && (
                  <motion.div
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={SECTION_VIEWPORT}
                    transition={{ duration: shouldReduceMotion ? 0.05 : 1.05, ease: LUXURY_EASE }}
                  >
                    <FeaturedPropertyCard property={featuredProperty} preloadMedia={preloadMedia} />
                  </motion.div>
                )}
                {carouselProperties.length > 0 && (
                  <InteractiveMarqueeCarousel
                    ariaLabel="المزيد من الوحدات العقارية"
                    renderSequence={(copyKey) =>
                      getMarqueeSequence(carouselProperties).map((property, idx) => (
                        <div key={`${property.id}-marquee-${copyKey}-${idx}`} dir="rtl">
                          <SimplifiedPropertyCard property={property} preloadMedia={preloadMedia} />
                        </div>
                      ))
                    }
                  />
                )}
              </>
            )}

            <div className="text-center mt-6">
              <Link
                href="/properties"
                className="py-4 px-8 text-sm font-bold btn-premium-gold inline-flex items-center gap-2 cursor-pointer font-el-messiri min-h-[2.75rem]"
              >
                <span>عرض جميع الوحدات العقارية</span>
                <ArrowLeft className="w-4 h-4 transition-transform duration-300 -translate-x-0.5 group-hover:-translate-x-1.5" />
              </Link>
            </div>
          </div>
        ) : (
          <div id="property-results" className="text-center py-16 bg-bg-royal/20 border border-border-gold/20 rounded-2xl max-w-md mx-auto shadow-xl p-6">
            <Building className="w-12 h-12 text-text-muted mx-auto mb-3" />
            <p className="text-sm font-semibold text-text-secondary">عذراً، لم نجد أي عروض تطابق فلاتر البحث الحالية.</p>
            <button
              type="button"
              className="mt-4 text-sm font-bold text-gold-primary underline hover:text-gold-light cursor-pointer min-h-[2.75rem] px-4"
              onClick={() => {
                setSelectedCity('all');
                setSelectedType('all');
                setSelectedRooms('all');
                setMaxPrice('all');
              }}
            >
              إعادة تهيئة الفلاتر
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
