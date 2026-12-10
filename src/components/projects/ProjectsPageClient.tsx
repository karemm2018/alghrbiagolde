// src/components/projects/ProjectsPageClient.tsx
'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { SECTION_VIEWPORT, LUXURY_EASE } from '@/lib/motion';
import type { Project } from '@/lib/mockData';
import { buildWhatsAppUrl } from '@/lib/contact';
import { resolveProjectBrochure } from '@/lib/brochures';
import { useSectionPreload } from '@/hooks/useSectionPreload';
import CustomSelect from '@/components/ui/CustomSelect';
import { PriceDisplay } from '@/components/ui/SaudiRiyal';
import { useInquiryStore } from '@/store/useInquiryStore';
import CompareToggleButton from '@/components/compare/CompareToggleButton';
import {
  Search,
  MapPin,
  Building2,
  LayoutGrid,
  List,
  SlidersHorizontal,
  TableProperties,
  ChevronLeft,
  ChevronRight,
  Phone,
  MessageCircle,
  Building,
  RotateCcw,
  Filter,
  Calendar,
  Compass,
  Download
} from 'lucide-react';

function formatProjectAvailableSummary(project: Project): string {
  const published = project.specs.publishedUnits ?? project.specs.availableUnits;
  const declared = project.specs.declaredAvailableUnits;
  if (declared && declared > published && published > 0) {
    return `${published} معروضة من ${declared}`;
  }
  return `${project.specs.availableUnits} وحدة`;
}

// Sub-component for horizontal detailed project card view
const DetailedProjectCard = ({
  project,
  openInquiry,
  loadMedia,
}: {
  project: Project;
  openInquiry: () => void;
  loadMedia: boolean;
}) => {
  const shouldReduceMotion = useReducedMotion();
  let statusLabel = '';
  let statusClass = '';
  if (project.status === 'completed') {
    statusLabel = 'جاهز للتسليم';
    statusClass = 'bg-status-available border-status-available shadow-[0_4px_12px_rgba(34,169,110,0.3)]';
  } else if (project.status === 'under_construction') {
    statusLabel = 'تحت الإنشاء';
    statusClass = 'bg-status-reserved border-status-reserved shadow-[0_4px_12px_rgba(212,136,58,0.3)]';
  } else if (project.status === 'upcoming') {
    statusLabel = 'قريباً';
    statusClass = 'bg-status-soon border-status-soon shadow-[0_4px_12px_rgba(36,112,194,0.3)]';
  }

  const whatsappLink = buildWhatsAppUrl(`السلام عليكم، أرغب في الاستفسار عن تفاصيل ${project.name}`);
  const brochure = resolveProjectBrochure(project);

  return (
    <motion.div 
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={SECTION_VIEWPORT}
      transition={{ duration: shouldReduceMotion ? 0.05 : 1.0, ease: LUXURY_EASE }}
      className="group flex flex-col lg:flex-row glass-card glass-card-interactive rounded-2xl overflow-hidden transition-all duration-300"
    >
      {/* Image Block */}
      <div className="relative w-full lg:w-[35%] aspect-[16/10] lg:aspect-auto min-h-[15rem] overflow-hidden bg-bg-deep">
        {loadMedia && (
          <Image 
            src={project.media.hero || '/properties/apartment.webp'} 
            alt={project.name}
            fill
            loading="lazy"
            sizes="(max-width: 1024px) 92vw, 32vw"
            className="object-cover transition-transform duration-[6000ms] group-hover:scale-108 z-0"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-l from-slate-950/70 via-transparent to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-4 start-4 z-20">
          <span className={`px-3 py-1 text-xs font-bold text-white border rounded-full ${statusClass}`}>
            {statusLabel}
          </span>
        </div>
      </div>

      {/* Info Block */}
      <div className="flex-1 p-6 sm:p-8 flex flex-col text-start justify-between">
        <div>
          <div className="flex flex-wrap justify-between items-start gap-4 mb-3">
            <div>
              <div className="flex items-center gap-2 mb-2 text-sm text-text-muted">
                <MapPin className="w-3.5 h-3.5 text-gold-primary shrink-0" />
                <span>{project.location.city} • {project.location.district}</span>
              </div>
              <Link href={`/projects/${project.slug}`} prefetch={false} className="flex items-center gap-2 group/title">
                <Building2 className="w-4 h-4 text-gold-primary shrink-0" aria-hidden="true" />
                <h3 className="pf-type-h3 font-bold text-white leading-tight font-el-messiri group-hover:text-gold-primary transition-colors">
                  {project.name}
                </h3>
              </Link>
            </div>
            <div className="text-start lg:text-left">
              <span className="text-sm text-text-muted block mb-1">نطاق الأسعار</span>
              <span className="pf-type-lead font-bold text-gold-primary font-el-messiri inline-flex items-center gap-2 flex-wrap">
                {project.priceRange.min > 0 ? (
                  project.priceRange.min === project.priceRange.max ? (
                    <PriceDisplay amount={project.priceRange.min} />
                  ) : (
                    <>
                      <PriceDisplay amount={project.priceRange.min} />
                      <span>-</span>
                      <PriceDisplay amount={project.priceRange.max} />
                    </>
                  )
                ) : (
                  <span>عند التواصل</span>
                )}
              </span>
            </div>
          </div>

          <p className="pf-type-caption text-text-secondary leading-relaxed mb-6 max-w-[27rem] line-clamp-2 text-start">
            {project.description}
          </p>

          {/* Specifications Grid (2x2 on narrow mobile, 4 columns on sm+) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 p-3 rounded-2xl bg-white/[0.03] border border-white/5 mb-6 text-sm text-text-secondary text-center">
            <div className="flex flex-col items-center justify-center gap-1 min-w-0">
              <span className="text-xs text-text-muted">المنطقة</span>
              <span className="font-bold text-white text-base truncate">{project.location.district}</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-1 border-s border-white/5 min-w-0">
              <span className="text-xs text-text-muted">الوحدات المعروضة</span>
              <span className="font-bold text-white text-base">{project.specs.totalUnits} وحدة</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-1 border-s border-white/5 min-w-0">
              <span className="text-xs text-text-muted">الوحدات المتاحة</span>
              <span className="font-bold text-gold-light text-base">{formatProjectAvailableSummary(project)}</span>
            </div>
            <div className="flex flex-col items-center justify-center gap-1 border-s border-white/5 min-w-0">
              <span className="text-xs text-text-muted">تاريخ التسليم</span>
              <span className="font-bold text-white text-base">{project.specs.completionDate}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-end gap-3 border-t border-white/5 pt-6">
          <CompareToggleButton
            type="projects"
            variant="pill"
            item={{
              slug: project.slug,
              title: project.name,
              thumbnail: project.media.hero || '/projects/amal-stars-showcase.webp',
              subtitle: project.location.district,
            }}
            className="w-full sm:w-auto h-11 px-4 rounded-xl"
          />
          <Link
            href={`/properties?project=${project.slug}`}
            prefetch={false}
            className="w-full sm:w-auto py-3 px-6 text-sm font-bold bg-[#0B1930]/90 hover:bg-[#102444] text-white border border-gold-primary/35 hover:border-gold-primary/70 rounded-xl flex items-center justify-center gap-2 transition-all text-center shadow-md"
          >
            <span>استعراض وحدات المشروع</span>
            <ChevronLeft className="w-3.5 h-3.5" />
          </Link>

          <a
            href={brochure.href}
            target={brochure.external ? '_blank' : undefined}
            rel={brochure.external ? 'noopener noreferrer' : undefined}
            download={brochure.downloadName}
            className="w-full sm:w-auto py-3 px-6 text-sm font-bold bg-gold-primary/10 hover:bg-gold-primary/20 text-gold-primary border border-gold-primary/25 hover:border-gold-primary/50 rounded-xl flex items-center justify-center gap-2 transition-all text-center"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{brochure.isPdf ? 'تحميل البروفايل PDF' : 'طلب البروفايل عبر واتساب'}</span>
          </a>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto py-3 px-6 text-sm font-bold bg-gold-primary/10 hover:bg-gold-primary/20 text-gold-light border border-gold-primary/20 hover:border-gold-primary/40 rounded-xl flex items-center justify-center gap-2 transition-all text-center"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>استفسار واتساب</span>
          </a>

          <button
            type="button"
            onClick={openInquiry}
            className="w-full sm:w-auto py-3 px-6 text-sm font-bold btn-premium-gold rounded-xl flex items-center justify-center gap-2 cursor-pointer font-el-messiri transition-all hover:scale-102 active:scale-98"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>طلب تفاصيل المشروع</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// Sub-component for standard project card (grid/carousel)
const ProjectCard = ({
  project,
  loadMedia,
}: {
  project: Project;
  loadMedia: boolean;
}) => {
  const shouldReduceMotion = useReducedMotion();
  let statusLabel = '';
  let statusClass = '';
  if (project.status === 'completed') {
    statusLabel = 'جاهز للتسليم';
    statusClass = 'bg-status-available border-status-available shadow-[0_4px_12px_rgba(34,169,110,0.3)]';
  } else if (project.status === 'under_construction') {
    statusLabel = 'تحت الإنشاء';
    statusClass = 'bg-status-reserved border-status-reserved shadow-[0_4px_12px_rgba(212,136,58,0.3)]';
  } else if (project.status === 'upcoming') {
    statusLabel = 'قريباً';
    statusClass = 'bg-status-soon border-status-soon shadow-[0_4px_12px_rgba(36,112,194,0.3)]';
  }

  const brochure = resolveProjectBrochure(project);

  return (
    <motion.div 
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={SECTION_VIEWPORT}
      transition={{ duration: shouldReduceMotion ? 0.05 : 1.0, ease: LUXURY_EASE }}
      className="group relative glass-card glass-card-interactive rounded-2xl overflow-hidden transition-all duration-500 hover:-translate-y-1.5 flex flex-col h-full text-start"
    >
      {/* Image Block */}
      <div className="relative aspect-[16/10] rounded-t-3xl overflow-hidden bg-bg-deep shrink-0">
        {loadMedia && (
          <Image 
            src={project.media.hero || '/properties/apartment.webp'} 
            alt={project.name}
            fill
            loading="lazy"
            sizes="(max-width: 768px) 92vw, (max-width: 1200px) 46vw, 28vw"
            className="object-cover transition-transform duration-[6000ms] group-hover:scale-108 z-0"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-4 start-4 z-20">
          <span className={`px-3 py-1 text-xs font-bold text-white border rounded-full ${statusClass}`}>
            {statusLabel}
          </span>
        </div>
      </div>

      {/* Info Block */}
      <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between min-w-0">
        <div>
          <div className="flex items-center gap-2 mb-2 text-sm text-text-muted">
            <MapPin className="w-3.5 h-3.5 text-gold-primary shrink-0" />
            <span>{project.location.city} • {project.location.district}</span>
          </div>

          <div className="flex items-center justify-between gap-2 mb-2 min-w-0">
            <Link href={`/projects/${project.slug}`} prefetch={false} className="flex items-center gap-2 group/title min-w-0 flex-1">
              <Building2 className="w-4 h-4 text-gold-primary shrink-0" aria-hidden="true" />
              <h3 className="text-base font-bold text-white leading-tight font-el-messiri group-hover:text-gold-primary transition-colors line-clamp-1">
                {project.name}
              </h3>
            </Link>
            <a
              href={brochure.href}
              target={brochure.external ? '_blank' : undefined}
              rel={brochure.external ? 'noopener noreferrer' : undefined}
              download={brochure.downloadName}
              title={brochure.isPdf ? 'تحميل البروفايل PDF' : 'طلب البروفايل عبر واتساب'}
              aria-label={brochure.isPdf ? `تحميل بروفايل ${project.name} PDF` : `طلب بروفايل ${project.name} عبر واتساب`}
              className="w-9 h-9 rounded-full bg-white/5 hover:bg-gold-primary/10 border border-white/15 hover:border-gold-primary/40 text-text-secondary hover:text-gold-primary transition-all cursor-pointer flex items-center justify-center shrink-0"
            >
              <Download className="w-4 h-4" />
            </a>
          </div>

          <p className="pf-type-caption text-text-secondary leading-relaxed mb-4 line-clamp-2 text-start">
            {project.tagline || project.description}
          </p>

          <div className="grid grid-cols-2 gap-2 p-3 rounded-2xl bg-white/[0.02] border border-white/5 mb-4 text-sm text-text-secondary text-center">
            <div className="flex flex-col gap-1 min-w-0">
              <span className="text-xs text-text-muted">تاريخ التسليم</span>
              <span className="font-bold text-white text-base">{project.specs.completionDate}</span>
            </div>
            <div className="flex flex-col gap-1 flex-1 min-w-0 border-s border-white/5">
              <span className="text-xs text-text-muted">الوحدات المتاحة</span>
              <span className="font-bold text-gold-light text-base">{formatProjectAvailableSummary(project)}</span>
            </div>
          </div>
        </div>

        {/* Price & Action (Always row layout) */}
        <div>
          <div className="border-t border-white/5 pt-4 flex items-center justify-between gap-2 min-w-0">
            <div className="text-start min-w-0">
              <span className="text-xs text-text-muted block">تبدأ الأسعار من</span>
              <span className="text-base font-bold text-gold-primary font-el-messiri whitespace-nowrap">
                {project.priceRange.min > 0 ? <PriceDisplay amount={project.priceRange.min} /> : 'عند التواصل'}
              </span>
            </div>
            
            <div className="flex items-center gap-2 shrink-0">
              <CompareToggleButton
                type="projects"
                variant="icon"
                item={{
                  slug: project.slug,
                  title: project.name,
                  thumbnail: project.media.hero || '/projects/amal-stars-showcase.webp',
                  subtitle: project.location.district,
                }}
                className="rounded-xl"
              />
              <Link
                href={`/projects/${project.slug}`}
                prefetch={false}
                className="py-2 px-5 min-w-[5.75rem] h-10 text-sm font-bold btn-premium-gold rounded-full cursor-pointer font-el-messiri transition-all hover:scale-102 active:scale-98 shadow-md inline-flex items-center justify-center whitespace-nowrap"
              >
                تفاصيل
              </Link>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

interface ProjectsPageClientProps {
  initialProjects: Project[];
}

export default function ProjectsPageClient({ initialProjects }: ProjectsPageClientProps) {
  const dbProjects = initialProjects;
  const openInquiry = useInquiryStore((state) => state.open);
  const shouldReduceMotion = useReducedMotion();
  const { ref: listingsRef, shouldLoad: loadListingMedia } = useSectionPreload<HTMLDivElement>('0px 0px -40px 0px');

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [minPrice, setMinPrice] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<string>('all');
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);
  const [isAdvancedOpenComplete, setIsAdvancedOpenComplete] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'grid' | 'detailed' | 'carousel' | 'table'>('grid');

  // DOM Refs
  const carouselRef = useRef<HTMLDivElement>(null);
  const tableWrapperRef = useRef<HTMLDivElement>(null);

  // Extract unique cities dynamically
  const cityOptions = useMemo(() => {
    const citiesSet = new Set<string>();
    dbProjects.forEach(proj => citiesSet.add(proj.location.city));
    const citiesArray = Array.from(citiesSet);
    return [
      { value: 'all', label: 'كل المدن' },
      ...citiesArray.map(c => ({ value: c, label: c }))
    ];
  }, [dbProjects]);

  const statusOptions = [
    { value: 'all', label: 'كل الحالات' },
    { value: 'completed', label: 'جاهز للتسليم' },
    { value: 'under_construction', label: 'تحت الإنشاء' },
    { value: 'upcoming', label: 'قريباً' }
  ];

  // Dynamic districts options depending on selected city
  const districtOptions = useMemo(() => {
    const list = [{ value: 'all', label: 'كل الأحياء' }];
    const uniqueDistricts = new Set<string>();

    dbProjects.forEach(proj => {
      if (selectedCity === 'all' || proj.location.city === selectedCity) {
        uniqueDistricts.add(proj.location.district);
      }
    });

    uniqueDistricts.forEach(dist => {
      list.push({ value: dist, label: dist });
    });

    return list;
  }, [dbProjects, selectedCity]);

  // Dynamic filter visibility depending on options availability
  const showCityFilter = useMemo(() => cityOptions.length > 2, [cityOptions]);
  const showDistrictFilter = useMemo(() => districtOptions.length > 2, [districtOptions]);

  const gridColsClass = useMemo(() => {
    let cols = 2; // Search query takes col-span-2
    if (showCityFilter) cols += 1;
    if (showDistrictFilter) cols += 1;
    return `grid grid-cols-1 md:grid-cols-${cols} gap-4`;
  }, [showCityFilter, showDistrictFilter]);

  // Price select options
  const minPriceOptions = [
    { value: 'all', label: 'الحد الأدنى' },
    { value: '500000', label: '500 ألف ر.س' },
    { value: '700000', label: '700 ألف ر.س' },
    { value: '1000000', label: '1 مليون ر.س' }
  ];

  const maxPriceOptions = [
    { value: 'all', label: 'الحد الأقصى' },
    { value: '750000', label: '750 ألف ر.س' },
    { value: '1000000', label: '1 مليون ر.س' },
    { value: '2000000', label: '2 مليون ر.س' },
    { value: '15000000', label: '15 مليون ر.س' }
  ];

  // Filtering Logic
  const filteredProjects = useMemo(() => {
    return dbProjects.filter(proj => {
      // 1. Search Query
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const inName = proj.name.toLowerCase().includes(query);
        const inDistrict = proj.location.district.toLowerCase().includes(query);
        const inTagline = proj.tagline?.toLowerCase().includes(query) || false;
        const inDesc = proj.description.toLowerCase().includes(query);
        if (!inName && !inDistrict && !inTagline && !inDesc) return false;
      }

      // 2. City
      if (selectedCity !== 'all' && proj.location.city !== selectedCity) return false;

      // 3. District
      if (selectedDistrict !== 'all' && proj.location.district !== selectedDistrict) return false;

      // 4. Status
      if (selectedStatus !== 'all' && proj.status !== selectedStatus) return false;

      // 5. Price Min
      if (minPrice !== 'all' && proj.priceRange.min < parseInt(minPrice)) return false;

      // 6. Price Max
      if (maxPrice !== 'all' && proj.priceRange.max > parseInt(maxPrice)) return false;

      return true;
    });
  }, [
    dbProjects,
    searchQuery,
    selectedCity,
    selectedDistrict,
    selectedStatus,
    minPrice,
    maxPrice
  ]);

  // Active filters count
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (searchQuery.trim() !== '') count++;
    if (selectedCity !== 'all') count++;
    if (selectedDistrict !== 'all') count++;
    if (selectedStatus !== 'all') count++;
    if (minPrice !== 'all') count++;
    if (maxPrice !== 'all') count++;
    return count;
  }, [
    searchQuery,
    selectedCity,
    selectedDistrict,
    selectedStatus,
    minPrice,
    maxPrice
  ]);

  // Reset Filters Helper
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCity('all');
    setSelectedDistrict('all');
    setSelectedStatus('all');
    setMinPrice('all');
    setMaxPrice('all');
  };

  // Table and Carousel horizontal scroll adjustment effect (starting from the right in RTL)
  useEffect(() => {
    if (viewMode === 'table' && tableWrapperRef.current) {
      const el = tableWrapperRef.current;
      el.scrollLeft = 0;
      const timer = setTimeout(() => {
        el.scrollLeft = 0;
      }, 55);
      return () => clearTimeout(timer);
    }
    if (viewMode === 'carousel' && carouselRef.current) {
      const el = carouselRef.current;
      el.scrollLeft = 0;
      const timer = setTimeout(() => {
        el.scrollLeft = 0;
      }, 55);
      return () => clearTimeout(timer);
    }
  }, [viewMode, filteredProjects]);

  // Carousel navigation trigger helpers
  const handleCarouselNav = (direction: 'next' | 'prev') => {
    if (carouselRef.current) {
      const container = carouselRef.current;
      const amount = container.clientWidth * 0.8;
      const sign = direction === 'next' ? -1 : 1; // negative leftwards in RTL
      container.scrollBy({ left: amount * sign, behavior: 'smooth' });
    }
  };

  const formatPriceRange = (min: number, max: number) => {
    const minF = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(min);
    const maxF = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(max);
    return `${minF} - ${maxF} ر.س`;
  };

  return (
    <main className="min-h-screen bg-bg-midnight glass-section-ambient-dark relative overflow-x-clip" dir="rtl" data-pf-full-bleed>
      {/* ----------------------------------------------------
         1. Full-screen Hero Section (100vh & Full Width)
         ---------------------------------------------------- */}
      <section className="relative w-full min-h-[100svh] lg:min-h-[100dvh] flex items-center justify-center bg-bg-deep overflow-hidden py-20 lg:py-0" data-pf-full-bleed>
        {/* Background Image with Slow Zoom effect */}
        <div className="absolute inset-0 z-0 select-none">
          <Image 
            src="/hero-bg-projects.webp" 
            alt="Luxury projects background"
            fill
            priority
            sizes="(max-width: 640px) 640px, 100vw"
            className="object-cover scale-105"
          />
          {/* Lightened premium overlay + 12vh top midnight scrim for header brand consistency */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#060D1A]/90 via-[#060D1A]/55 to-[#060D1A]/15"></div>
          <div className="absolute top-0 inset-x-0 h-[12vh] min-h-[5.5rem] bg-gradient-to-b from-[#060D1A]/85 via-[#060D1A]/45 to-transparent pointer-events-none" aria-hidden="true" />
        </div>

        {/* Banner Contents (Centered vertically and horizontally with balanced padding) */}
        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-0 lg:w-[var(--pf-framed-width)] mx-auto text-center flex flex-col items-center justify-center pt-16 pb-8">
          <motion.span 
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.05 : 0.5 }}
            className="text-xs font-bold text-gold-primary tracking-widest uppercase block mb-4 font-serif text-center"
          >
            EXCLUSIVE DEVELOPMENTS
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.05 : 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="pf-type-h1 font-bold text-white font-el-messiri mb-4 drop-shadow-xl text-center"
          >
            مشاريعنا <span className="bg-gradient-to-r from-gold-light via-gold-primary to-gold-warm text-gold-gradient">المعمارية الفاخرة</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.05 : 0.7, delay: shouldReduceMotion ? 0 : 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-base text-text-secondary leading-relaxed mb-6 max-w-[24rem] sm:max-w-[28rem] drop-shadow-md text-center"
          >
            مجتمعات سكنية متكاملة بتصاميم عصرية ومواقع استراتيجية.
          </motion.p>

          {/* Call To Actions */}
          <motion.div 
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.05 : 0.8, delay: shouldReduceMotion ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 sm:flex sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-[23rem] sm:max-w-none"
          >
            <button
              type="button"
              onClick={openInquiry}
              className="w-full sm:w-auto h-11 px-3 sm:px-6 text-sm sm:text-base font-bold btn-premium-gold rounded-full flex items-center justify-center gap-1 sm:gap-2 cursor-pointer font-el-messiri transition-all hover:scale-102 active:scale-98 shadow-lg shadow-gold-primary/10 whitespace-nowrap"
            >
              <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>تواصل للاستفسار</span>
            </button>

            <Link
              href="/properties"
              className="w-full sm:w-auto h-11 px-3 sm:px-6 text-sm sm:text-base font-bold btn-premium-glass rounded-full flex items-center justify-center gap-1 sm:gap-2 transition-all duration-300 font-el-messiri hover:scale-102 active:scale-98 text-center whitespace-nowrap"
            >
              <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-gold-primary" />
              <span>تصفح الوحدات</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Background ambient light effects */}
      <div className="absolute top-[80vh] start-0 w-[45vw] h-[45vw] bg-gradient-to-br from-gold-primary/22 to-transparent rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute bottom-[20%] end-0 w-[35vw] h-[35vw] bg-gradient-to-tr from-brand-primary/18 to-transparent rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* 2. Listings Wrapper */}
      <div id="projects-listings-section" className="w-full px-4 sm:px-6 lg:px-0 lg:w-[var(--pf-framed-width)] mx-auto py-20 relative z-10">

        {/* Filter panel card */}
        <section className="glass-card-elevated rounded-2xl p-6 sm:p-8 mb-8 transition-all duration-300">
          <div className="flex flex-col gap-6">
            
            {/* Primary filter row */}
            <div className={gridColsClass}>
              {/* Search input */}
              <div className="relative w-full text-start md:col-span-2">
                <label htmlFor="proj-search" className="sr-only m-0">البحث عن مشروع</label>
                <div className="relative">
                  <input 
                    id="proj-search"
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="ابحث باسم المشروع، الحي، أو المدينة..."
                    className="w-full bg-[#0E2040]/55 backdrop-blur-md border border-border-gold/35 hover:border-gold-primary/55 focus:border-gold-primary rounded-xl ps-12 pe-4 py-3 text-sm text-text-primary placeholder:text-text-muted shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] focus:outline-none focus:ring-1 focus:ring-gold-primary transition-all duration-300"
                  />
                  <Search className="w-5 h-5 text-text-muted absolute top-1/2 start-4 -translate-y-1/2" />
                </div>
              </div>

              {/* City selector */}
              {showCityFilter && (
                <CustomSelect 
                  id="city-select"
                  title="المدينة"
                  options={cityOptions}
                  value={selectedCity}
                  onChange={(val) => {
                    setSelectedCity(val);
                    setSelectedDistrict('all'); // reset district on city switch
                  }}
                />
              )}

              {/* District selector */}
              {showDistrictFilter && (
                <CustomSelect 
                  id="district-select"
                  title="الحي"
                  options={districtOptions}
                  value={selectedDistrict}
                  onChange={setSelectedDistrict}
                />
              )}
            </div>

            {/* Collapsible advanced filters panel */}
            <AnimatePresence>
              {showAdvanced && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  onAnimationStart={() => setIsAdvancedOpenComplete(false)}
                  onAnimationComplete={() => {
                    if (showAdvanced) setIsAdvancedOpenComplete(true);
                  }}
                  className={`w-full ${isAdvancedOpenComplete ? 'overflow-visible' : 'overflow-hidden'}`}
                >
                  <div className="border-t border-white/10 pt-6 flex flex-col gap-6">
                    
                    {/* Advanced parameters */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {/* Project Status */}
                      <CustomSelect 
                        id="status-select"
                        title="حالة المشروع"
                        options={statusOptions}
                        value={selectedStatus}
                        onChange={setSelectedStatus}
                      />
                      
                      {/* Min Price */}
                      <CustomSelect 
                        id="min-price-select"
                        title="الحد الأدنى للسعر"
                        options={minPriceOptions}
                        value={minPrice}
                        onChange={setMinPrice}
                      />

                      {/* Max Price */}
                      <CustomSelect 
                        id="max-price-select"
                        title="الحد الأقصى للسعر"
                        options={maxPriceOptions}
                        value={maxPrice}
                        onChange={setMaxPrice}
                      />
                    </div>

                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Actions and active filter state indicators */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 mt-2">
              <div className="flex items-center gap-3">
                {/* Advanced filter toggle button */}
                <button
                  type="button"
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className={`px-4 py-3 rounded-xl border text-sm font-bold flex items-center gap-2 cursor-pointer transition-all duration-300 ${
 showAdvanced 
 ? 'bg-gold-primary/15 border-gold-primary/55 text-gold-light' 
 : 'glass-card-subtle text-text-secondary hover:border-gold-primary/45 hover:text-white'
 }`}
                >
                  <Filter className="w-4 h-4" />
                  <span>{showAdvanced ? 'إخفاء الفلاتر المتقدمة' : 'المزيد من الفلاتر'}</span>
                </button>

                {/* Reset button if any filter active */}
                {activeFiltersCount > 0 && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="px-4 py-3 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 hover:border-red-500/40 text-red-400 text-sm font-bold flex items-center gap-2 cursor-pointer transition-colors duration-300"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>إعادة تعيين ({activeFiltersCount})</span>
                  </button>
                )}
              </div>

              {/* Status Results Count */}
              <div className="text-sm text-text-secondary">
                تم العثور على <strong className="text-gold-primary font-el-messiri tabular-nums text-base">{filteredProjects.length}</strong> مشروع مطروح
              </div>
            </div>

          </div>
        </section>

        {/* Display modes switcher row */}
        <div className="flex items-center justify-between gap-2 sm:gap-4 mb-6 sm:mb-8">
          <h2 className="text-base min-[360px]:pf-type-lead sm:pf-type-h3 font-bold text-white font-el-messiri border-s-2 border-gold-primary ps-3 min-w-0 truncate">
            مشاريعنا العقارية
          </h2>

          <div className="flex items-center gap-1 sm:gap-2 glass-card-subtle p-1 rounded-xl sm:rounded-2xl shrink-0">
            {/* Grid view button */}
            <button
              type="button"
              title="عرض الشبكة"
              aria-label="عرض الشبكة"
              aria-pressed={viewMode === 'grid'}
              onClick={() => setViewMode('grid')}
              className={`p-2 sm:p-3 rounded-lg sm:rounded-xl cursor-pointer transition-all ${
                viewMode === 'grid'
                  ? 'bg-gold-primary/10 border border-gold-primary/30 text-gold-primary'
                  : 'text-text-secondary hover:text-white'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>

            {/* Detailed row view button */}
            <button
              type="button"
              title="العرض التفصيلي"
              aria-label="العرض التفصيلي"
              aria-pressed={viewMode === 'detailed'}
              onClick={() => setViewMode('detailed')}
              className={`p-2 sm:p-3 rounded-lg sm:rounded-xl cursor-pointer transition-all ${
                viewMode === 'detailed'
                  ? 'bg-gold-primary/10 border border-gold-primary/30 text-gold-primary'
                  : 'text-text-secondary hover:text-white'
              }`}
            >
              <List className="w-4 h-4" />
            </button>

            {/* Carousel view button */}
            <button
              type="button"
              title="العرض الدائري"
              aria-label="العرض الدائري"
              aria-pressed={viewMode === 'carousel'}
              onClick={() => setViewMode('carousel')}
              className={`p-2 sm:p-3 rounded-lg sm:rounded-xl cursor-pointer transition-all ${
                viewMode === 'carousel'
                  ? 'bg-gold-primary/10 border border-gold-primary/30 text-gold-primary'
                  : 'text-text-secondary hover:text-white'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>

            {/* Table view button */}
            <button
              type="button"
              title="عرض الجدول"
              aria-label="عرض الجدول"
              aria-pressed={viewMode === 'table'}
              onClick={() => setViewMode('table')}
              className={`p-2 sm:p-3 rounded-lg sm:rounded-xl cursor-pointer transition-all ${
                viewMode === 'table'
                  ? 'bg-gold-primary/10 border border-gold-primary/30 text-gold-primary'
                  : 'text-text-secondary hover:text-white'
              }`}
            >
              <TableProperties className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* ----------------------------------------------------
           3. Display Modes Render Block
           ---------------------------------------------------- */}
        <div ref={listingsRef} className="relative">
          <AnimatePresence mode="wait">
            
            {/* Grid View Mode */}
            {viewMode === 'grid' && (
              <motion.div
                key="grid-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {filteredProjects.map((project) => (
                  <ProjectCard 
                    key={project.id} 
                    project={project}
                    loadMedia={loadListingMedia}
                  />
                ))}
              </motion.div>
            )}

            {/* Detailed Row View Mode */}
            {viewMode === 'detailed' && (
              <motion.div
                key="detailed-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="flex flex-col gap-6"
              >
                {filteredProjects.map((project) => (
                  <DetailedProjectCard 
                    key={project.id} 
                    project={project} 
                    openInquiry={openInquiry}
                    loadMedia={loadListingMedia}
                  />
                ))}
              </motion.div>
            )}

            {/* Carousel Mode */}
            {viewMode === 'carousel' && (
              <motion.div
                key="carousel-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="relative group/carousel"
              >
                {/* Sliding container with Snap scrolling */}
                <div 
                  ref={carouselRef}
                  className="w-full flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-none pb-6 scroll-smooth"
                  dir="rtl"
                >
                  {filteredProjects.map((project) => (
                    <div 
                      key={project.id} 
                      className="w-[18.125rem] sm:w-[21.875rem] shrink-0 snap-center"
                    >
                      <ProjectCard project={project} loadMedia={loadListingMedia} />
                    </div>
                  ))}
                </div>

                {/* Carousel navigation overlay arrows (desktop only) */}
                <button
                  type="button"
                  onClick={() => handleCarouselNav('prev')}
                  aria-label="السابق"
                  title="الرجوع للخلف"
                  className="absolute top-1/2 -start-4 -translate-y-1/2 z-20 p-3 rounded-full glass-card-subtle hover:border-gold-primary text-gold-primary hover:scale-105 active:scale-95 transition-all duration-300 hidden sm:flex cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={() => handleCarouselNav('next')}
                  aria-label="التالي"
                  title="التمرير للأمام"
                  className="absolute top-1/2 -end-4 -translate-y-1/2 z-20 p-3 rounded-full glass-card-subtle hover:border-gold-primary text-gold-primary hover:scale-105 active:scale-95 transition-all duration-300 hidden sm:flex cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
              </motion.div>
            )}

            {/* Table Mode */}
            {viewMode === 'table' && (
              <motion.div
                key="table-view"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35 }}
                className="w-full overflow-hidden"
              >
                {/* Scrollable table container */}
                <div 
                  ref={tableWrapperRef} 
                  className="custom-table-wrapper w-full max-h-[60vh] overflow-auto rounded-2xl glass-card-elevated border-gold-primary/45"
                  dir="rtl"
                >
                  <table className="w-full min-w-[59.375rem] text-start text-xs sm:text-sm table-auto border-collapse">
                    <thead className="sticky top-0 z-20 shadow-md">
                      <tr className="border-b border-border-gold/30 text-gold-primary font-el-messiri bg-[#18325C]">
                        <th className="py-4 px-4 font-bold whitespace-nowrap border-x border-border-gold/15 first:border-s-0 last:border-e-0 text-start bg-[#18325C]">اسم المشروع</th>
                        <th className="py-4 px-4 font-bold whitespace-nowrap border-x border-border-gold/15 first:border-s-0 last:border-e-0 text-start bg-[#18325C]">المدينة</th>
                        <th className="py-4 px-4 font-bold whitespace-nowrap border-x border-border-gold/15 first:border-s-0 last:border-e-0 text-start bg-[#18325C]">الحي</th>
                        <th className="py-4 px-4 font-bold whitespace-nowrap border-x border-border-gold/15 first:border-s-0 last:border-e-0 text-start bg-[#18325C]">تاريخ التسليم</th>
                        <th className="py-4 px-4 font-bold whitespace-nowrap border-x border-border-gold/15 first:border-s-0 last:border-e-0 text-start bg-[#18325C]">الوحدات المتاحة</th>
                        <th className="py-4 px-4 font-bold whitespace-nowrap border-x border-border-gold/15 first:border-s-0 last:border-e-0 text-start bg-[#18325C]">نطاق الأسعار</th>
                        <th className="py-4 px-4 font-bold whitespace-nowrap text-center border-x border-border-gold/15 first:border-s-0 last:border-e-0 bg-[#18325C]">الإجراءات</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-gold/15 text-white bg-[#0F2342]/40">
                      {filteredProjects.map((project) => {
                        let statusText = '';
                        if (project.status === 'completed') statusText = 'جاهز للتسليم';
                        else if (project.status === 'under_construction') statusText = 'تحت الإنشاء';
                        else if (project.status === 'upcoming') statusText = 'قريباً';
                        const tableBrochure = resolveProjectBrochure(project);

                        return (
                          <tr 
                            key={project.id} 
                            className="odd:bg-[#0F2342]/40 even:bg-[#142B4E]/60 hover:bg-gold-primary/[0.08] transition-colors duration-150 border-b border-border-gold/10 last:border-b-0"
                          >
                            {/* Project Name & Thumbnail */}
                            <td className="py-3 px-4 border-x border-border-gold/10 first:border-s-0 last:border-e-0 text-start">
                              <div className="flex items-center gap-3">
                                <div className="relative w-14 h-10 rounded-lg overflow-hidden bg-bg-deep shrink-0 border border-white/10">
                                  <Image 
                                    src={project.media.hero || '/properties/apartment.webp'} 
                                    alt={project.name}
                                    fill
                                    sizes="56px"
                                    className="object-cover"
                                  />
                                </div>
                                <div className="text-start">
                                  <span className="block font-bold text-white text-xs sm:text-sm">{project.name}</span>
                                  <span className="block text-xs text-text-muted mt-1">{statusText}</span>
                                </div>
                              </div>
                            </td>

                            {/* Location */}
                            <td className="py-3 px-4 text-xs sm:text-sm border-x border-border-gold/10 first:border-s-0 last:border-e-0 text-start whitespace-nowrap">{project.location.city}</td>
                            <td className="py-3 px-4 text-xs sm:text-sm border-x border-border-gold/10 first:border-s-0 last:border-e-0 text-start whitespace-nowrap">{project.location.district}</td>

                            {/* Specs */}
                            <td className="py-3 px-4 text-xs sm:text-sm border-x border-border-gold/10 first:border-s-0 last:border-e-0 text-start whitespace-nowrap">{project.specs.completionDate}</td>
                            <td className="py-3 px-4 font-el-messiri tabular-nums text-xs sm:text-sm text-gold-light border-x border-border-gold/10 first:border-s-0 last:border-e-0 text-start whitespace-nowrap">
                              {formatProjectAvailableSummary(project)}
                            </td>

                            {/* Price */}
                            <td className="py-3 px-4 font-bold text-gold-primary text-xs sm:text-sm font-el-messiri border-x border-border-gold/10 first:border-s-0 last:border-e-0 text-start whitespace-nowrap">
                              <span className="inline-flex items-center gap-2">
                                {project.priceRange.min > 0 ? (
                                  project.priceRange.min === project.priceRange.max ? (
                                    <PriceDisplay amount={project.priceRange.min} />
                                  ) : (
                                    <>
                                      <PriceDisplay amount={project.priceRange.min} />
                                      <span>-</span>
                                      <PriceDisplay amount={project.priceRange.max} />
                                    </>
                                  )
                                ) : (
                                  <span>عند التواصل</span>
                                )}
                              </span>
                            </td>

                            {/* Actions */}
                            <td className="py-3 px-4 text-center border-x border-border-gold/10 first:border-s-0 last:border-e-0">
                              <div className="inline-flex items-center gap-2 justify-center">
                                <a
                                  href={tableBrochure.href}
                                  target={tableBrochure.external ? '_blank' : undefined}
                                  rel={tableBrochure.external ? 'noopener noreferrer' : undefined}
                                  download={tableBrochure.downloadName}
                                  title={tableBrochure.isPdf ? 'تحميل البروفايل PDF' : 'طلب البروفايل عبر واتساب'}
                                  className="p-2 rounded-lg bg-white/5 hover:bg-gold-primary/10 border border-white/10 text-text-secondary hover:text-gold-primary transition-all cursor-pointer"
                                >
                                  <Download className="w-3.5 h-3.5" />
                                </a>
                                <Link
                                  href={`/properties?project=${project.slug}`}
                                  prefetch={false}
                                  className="py-2 px-3 rounded-lg bg-white/5 hover:bg-white/10 text-white border border-white/10 text-sm font-bold transition-all text-center"
                                >
                                  استعراض الوحدات
                                </Link>
                                <Link
                                  href={`/projects/${project.slug}`}
                                  prefetch={false}
                                  className="py-2 px-3 rounded-lg btn-premium-gold text-sm font-bold transition-all"
                                >
                                  تفاصيل
                                </Link>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* Empty view indicator if list is empty */}
            {filteredProjects.length === 0 && (
              <motion.div
                key="empty-view"
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                transition={{ duration: shouldReduceMotion ? 0.05 : 0.35 }}
                className="text-center py-20 glass-card rounded-2xl"
              >
                <Building className="w-12 h-12 text-gold-primary/40 mx-auto mb-4" />
                <h3 className="pf-type-h3 font-bold text-white mb-2 font-el-messiri">لم نجد مشاريع مطابقة</h3>
                <p className="text-xs text-text-secondary mb-6 max-w-sm mx-auto leading-relaxed">
                  جرب تعديل خيارات التصفية أو تغيير كلمات البحث للعثور على النتائج المتاحة.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="py-2 px-6 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 text-sm font-bold transition-all"
                >
                  إعادة تعيين كافة الفلاتر
                </button>
              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>
    </main>
  );
}
