// src/components/compare/CompareClient.tsx
'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeftRight,
  Plus,
  Share2,
  Check,
  Trash2,
  X,
  Building2,
  Home,
  Sparkles,
  Phone,
  Download,
  ExternalLink,
  SlidersHorizontal,
  CheckCircle2,
  Minus,
  MapPin,
  Bed,
  Bath,
  Ruler,
  Layers,
} from 'lucide-react';
import type { Property, Project } from '@/lib/mockData';
import {
  useCompareStore,
  MAX_COMPARE_ITEMS,
  type CompareType,
} from '@/store/useCompareStore';
import { useInquiryStore } from '@/store/useInquiryStore';
import { buildWhatsAppUrl } from '@/lib/contact';
import { PriceDisplay } from '@/components/ui/SaudiRiyal';
import ComparePickerModal from '@/components/compare/ComparePickerModal';
import {
  PROPERTY_TYPE_AR,
  PROPERTY_STATUS_AR,
  PROJECT_STATUS_AR,
  DIRECTION_AR,
  getPropertyFallbackImage,
  formatNumberAr,
  computePropertyWinners,
  computeProjectWinners,
  valuesDiffer,
} from '@/lib/compareUtils';

interface CompareClientProps {
  allProperties: Property[];
  allProjects: Project[];
  initialType: CompareType;
  initialSlugs: string[];
  hasUrlItems: boolean;
}

interface CompareRowDef {
  id: string;
  label: string;
  differs: boolean;
  cells: Array<{
    slug: string;
    content: React.ReactNode;
    badge?: string | null;
  }>;
}

interface CompareSectionDef {
  id: string;
  title: string;
  rows: CompareRowDef[];
}

function WhatsAppIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg className={`${className} fill-current shrink-0`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.454 5.709 1.455h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function CompareClient({
  allProperties,
  allProjects,
  initialType,
  initialSlugs,
  hasUrlItems,
}: CompareClientProps) {
  const openInquiry = useInquiryStore((s) => s.open);

  const storePropertySlugs = useCompareStore((s) => s.propertySlugs);
  const storeProjectSlugs = useCompareStore((s) => s.projectSlugs);
  const setSlugsInStore = useCompareStore((s) => s.setSlugs);
  const toggleItemInStore = useCompareStore((s) => s.toggleItem);
  const removeItemInStore = useCompareStore((s) => s.removeItem);
  const clearTypeInStore = useCompareStore((s) => s.clearType);

  // SSR-safe local state initialized strictly from server props to prevent hydration mismatches
  const [activeTab, setActiveTab] = useState<CompareType>(initialType);
  const [propertySlugs, setPropertySlugs] = useState<string[]>(
    initialType === 'properties' ? initialSlugs : []
  );
  const [projectSlugs, setProjectSlugs] = useState<string[]>(
    initialType === 'projects' ? initialSlugs : []
  );
  const [syncedFromClient, setSyncedFromClient] = useState(false);

  const [onlyDifferences, setOnlyDifferences] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  // Mobile 2-up active slot indices (when 3 or 4 items are selected)
  const [mobilePair, setMobilePair] = useState<[number, number]>([0, 1]);

  // Smart scroll observer for sleek compact desktop summary ribbon
  const desktopShowcaseRef = useRef<HTMLDivElement | null>(null);
  const desktopMatrixRef = useRef<HTMLDivElement | null>(null);
  const [showCompactDesktopBar, setShowCompactDesktopBar] = useState(false);

  // Synchronize with persisted Zustand store once mounted on client
  useEffect(() => {
    if (syncedFromClient) return;
    if (hasUrlItems) {
      if (initialType === 'properties') {
        const valid = initialSlugs.filter((s) => allProperties.some((p) => p.slug === s));
        const previews = valid
          .map((slug) => allProperties.find((p) => p.slug === slug))
          .filter((p): p is Property => Boolean(p))
          .map((p) => ({
            slug: p.slug,
            title: p.title,
            thumbnail: p.media.thumbnail || getPropertyFallbackImage(p.type),
            subtitle: p.location.district,
          }));
        setPropertySlugs(valid);
        setSlugsInStore('properties', valid, previews);
        setProjectSlugs(storeProjectSlugs);
      } else {
        const valid = initialSlugs.filter((s) => allProjects.some((p) => p.slug === s));
        const previews = valid
          .map((slug) => allProjects.find((p) => p.slug === slug))
          .filter((p): p is Project => Boolean(p))
          .map((p) => ({
            slug: p.slug,
            title: p.name,
            thumbnail: p.media.hero || '/projects/amal-stars-showcase.webp',
            subtitle: p.location.district,
          }));
        setProjectSlugs(valid);
        setSlugsInStore('projects', valid, previews);
        setPropertySlugs(storePropertySlugs);
      }
    } else {
      const validProps = storePropertySlugs.filter((s) => allProperties.some((p) => p.slug === s));
      const validProjs = storeProjectSlugs.filter((s) => allProjects.some((p) => p.slug === s));
      setPropertySlugs(validProps);
      setProjectSlugs(validProjs);
      if (initialType === 'properties' && validProps.length === 0 && validProjs.length > 0) {
        setActiveTab('projects');
      }
    }
    setSyncedFromClient(true);
  }, [
    syncedFromClient,
    hasUrlItems,
    initialType,
    initialSlugs,
    allProperties,
    allProjects,
    storePropertySlugs,
    storeProjectSlugs,
    setSlugsInStore,
  ]);

  // Keep browser URL cleanly synced & directly shareable
  useEffect(() => {
    if (!syncedFromClient || typeof window === 'undefined') return;
    const currentSlugs = activeTab === 'properties' ? propertySlugs : projectSlugs;
    const params = new URLSearchParams();
    params.set('type', activeTab);
    if (currentSlugs.length > 0) {
      params.set('items', currentSlugs.join(','));
    }
    const nextUrl = `/compare?${params.toString()}`;
    window.history.replaceState(null, '', nextUrl);
  }, [syncedFromClient, activeTab, propertySlugs, projectSlugs]);

  const selectedProperties = useMemo(
    () =>
      propertySlugs
        .map((slug) => allProperties.find((p) => p.slug === slug))
        .filter((p): p is Property => Boolean(p)),
    [propertySlugs, allProperties]
  );

  const selectedProjects = useMemo(
    () =>
      projectSlugs
        .map((slug) => allProjects.find((p) => p.slug === slug))
        .filter((p): p is Project => Boolean(p)),
    [projectSlugs, allProjects]
  );

  const activeItemsCount =
    activeTab === 'properties' ? selectedProperties.length : selectedProjects.length;

  // Keep mobile 2-up indices in bounds whenever item count changes
  useEffect(() => {
    setMobilePair(([a, b]) => {
      if (activeItemsCount <= 1) return [0, 0];
      const safeA = Math.min(a, activeItemsCount - 1);
      let safeB = Math.min(b, activeItemsCount - 1);
      if (safeB === safeA) {
        safeB = safeA === 0 ? 1 : 0;
      }
      return [safeA, safeB];
    });
  }, [activeItemsCount, activeTab]);

  // Reveal slim column-aligned desktop ribbon ONLY after scrolling past the wide showcase cards
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const updateRibbon = () => {
      const showEl = desktopShowcaseRef.current;
      const matEl = desktopMatrixRef.current;
      if (!showEl || !matEl || activeItemsCount === 0) {
        setShowCompactDesktopBar(false);
        return;
      }
      const showRect = showEl.getBoundingClientRect();
      const matRect = matEl.getBoundingClientRect();
      setShowCompactDesktopBar(showRect.bottom < 120 && matRect.bottom > 220);
    };
    updateRibbon();
    window.addEventListener('scroll', updateRibbon, { passive: true });
    window.addEventListener('resize', updateRibbon, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateRibbon);
      window.removeEventListener('resize', updateRibbon);
    };
  }, [activeItemsCount, activeTab]);

  const handleToggleProperty = (prop: Property) => {
    const preview = {
      slug: prop.slug,
      title: prop.title,
      thumbnail: prop.media.thumbnail || getPropertyFallbackImage(prop.type),
      subtitle: prop.location.district,
    };
    toggleItemInStore('properties', preview);
    setPropertySlugs((prev) => {
      if (prev.includes(prop.slug)) return prev.filter((s) => s !== prop.slug);
      if (prev.length >= MAX_COMPARE_ITEMS) return prev;
      return [...prev, prop.slug];
    });
  };

  const handleToggleProject = (proj: Project) => {
    const preview = {
      slug: proj.slug,
      title: proj.name,
      thumbnail: proj.media.hero || '/projects/amal-stars-showcase.webp',
      subtitle: proj.location.district,
    };
    toggleItemInStore('projects', preview);
    setProjectSlugs((prev) => {
      if (prev.includes(proj.slug)) return prev.filter((s) => s !== proj.slug);
      if (prev.length >= MAX_COMPARE_ITEMS) return prev;
      return [...prev, proj.slug];
    });
  };

  const handleRemove = (type: CompareType, slug: string) => {
    removeItemInStore(type, slug);
    if (type === 'properties') {
      setPropertySlugs((prev) => prev.filter((s) => s !== slug));
    } else {
      setProjectSlugs((prev) => prev.filter((s) => s !== slug));
    }
  };

  const handleClearActive = () => {
    clearTypeInStore(activeTab);
    if (activeTab === 'properties') {
      setPropertySlugs([]);
    } else {
      setProjectSlugs([]);
    }
    setOnlyDifferences(false);
  };

  const handleQuickCompareDefaults = () => {
    if (activeTab === 'properties') {
      const picks = allProperties.slice(0, 2);
      const slugs = picks.map((p) => p.slug);
      setPropertySlugs(slugs);
      setSlugsInStore(
        'properties',
        slugs,
        picks.map((p) => ({
          slug: p.slug,
          title: p.title,
          thumbnail: p.media.thumbnail || getPropertyFallbackImage(p.type),
          subtitle: p.location.district,
        }))
      );
    } else {
      const picks = allProjects.slice(0, 2);
      const slugs = picks.map((p) => p.slug);
      setProjectSlugs(slugs);
      setSlugsInStore(
        'projects',
        slugs,
        picks.map((p) => ({
          slug: p.slug,
          title: p.name,
          thumbnail: p.media.hero || '/projects/amal-stars-showcase.webp',
          subtitle: p.location.district,
        }))
      );
    }
  };

  const handleShareCompare = async () => {
    if (typeof window === 'undefined') return;
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'مقارنة عقارات شركة الغربية الذهبية',
          url,
        });
        return;
      } catch {
        // Fall back to clipboard copy
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2400);
    } catch {
      // Ignore clipboard failure
    }
  };

  // Build structured comparison sections for Properties
  const propertySections = useMemo<CompareSectionDef[]>(() => {
    if (selectedProperties.length === 0) return [];
    const winners = computePropertyWinners(selectedProperties);

    const allFeatures = Array.from(
      new Set(selectedProperties.flatMap((p) => p.specs.features || []))
    );

    const sections: CompareSectionDef[] = [
      {
        id: 'pricing',
        title: 'الأسعار والتمويل',
        rows: [
          {
            id: 'price',
            label: 'السعر الإجمالي',
            differs: valuesDiffer(selectedProperties.map((p) => p.pricing.price)),
            cells: selectedProperties.map((p) => ({
              slug: p.slug,
              badge: winners.lowestPrice === p.slug ? 'أقل سعر' : null,
              content:
                p.pricing.price > 0 ? (
                  <span className="font-bold text-gold-light font-el-messiri tabular-nums">
                    <PriceDisplay amount={p.pricing.price} />
                  </span>
                ) : (
                  <span className="font-semibold text-slate-300 font-el-messiri">عند التواصل</span>
                ),
            })),
          },
          {
            id: 'pricePerMeter',
            label: 'سعر المتر المربع',
            differs: valuesDiffer(selectedProperties.map((p) => p.pricing.pricePerMeter)),
            cells: selectedProperties.map((p) => ({
              slug: p.slug,
              badge: winners.lowestPerMeter === p.slug ? 'أفضل سعر للمتر' : null,
              content:
                p.pricing.pricePerMeter > 0 ? (
                  <span className="font-bold text-white font-el-messiri tabular-nums inline-flex items-center gap-1 flex-wrap justify-center">
                    <PriceDisplay amount={p.pricing.pricePerMeter} />
                    <span className="text-slate-300">/ م²</span>
                  </span>
                ) : (
                  <span className="text-slate-400">—</span>
                ),
            })),
          },
          {
            id: 'installment',
            label: 'القسط الشهري التقديري',
            differs: valuesDiffer(selectedProperties.map((p) => p.pricing.monthlyInstallment || 0)),
            cells: selectedProperties.map((p) => ({
              slug: p.slug,
              content: p.pricing.monthlyInstallment ? (
                <span className="font-semibold text-white font-el-messiri tabular-nums">
                  <PriceDisplay amount={p.pricing.monthlyInstallment} />
                </span>
              ) : (
                <span className="text-slate-400">عند الطلب</span>
              ),
            })),
          },
          {
            id: 'negotiable',
            label: 'قابلية التفاوض',
            differs: valuesDiffer(selectedProperties.map((p) => p.pricing.isNegotiable)),
            cells: selectedProperties.map((p) => ({
              slug: p.slug,
              content: (
                <span className={p.pricing.isNegotiable ? 'text-emerald-300 font-bold' : 'text-white font-semibold'}>
                  {p.pricing.isNegotiable ? 'قابل للتفاوض' : 'السعر نهائي'}
                </span>
              ),
            })),
          },
          {
            id: 'status',
            label: 'حالة التوفر',
            differs: valuesDiffer(selectedProperties.map((p) => p.status)),
            cells: selectedProperties.map((p) => ({
              slug: p.slug,
              content: (
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white ${
                    p.status === 'available'
                      ? 'bg-status-available'
                      : p.status === 'reserved'
                        ? 'bg-status-reserved'
                        : p.status === 'sold'
                          ? 'bg-status-sold'
                          : 'bg-status-soon'
                  }`}
                >
                  {PROPERTY_STATUS_AR[p.status]}
                </span>
              ),
            })),
          },
        ],
      },
      {
        id: 'location',
        title: 'الموقع والتصنيف',
        rows: [
          {
            id: 'type',
            label: 'نوع الوحدة',
            differs: valuesDiffer(selectedProperties.map((p) => p.type)),
            cells: selectedProperties.map((p) => ({
              slug: p.slug,
              content: <span className="font-semibold text-white">{PROPERTY_TYPE_AR[p.type]}</span>,
            })),
          },
          {
            id: 'cityDistrict',
            label: 'المدينة والحي',
            differs: valuesDiffer(selectedProperties.map((p) => `${p.location.city}-${p.location.district}`)),
            cells: selectedProperties.map((p) => ({
              slug: p.slug,
              content: (
                <span className="text-slate-200 font-medium">
                  {p.location.district}، {p.location.city}
                </span>
              ),
            })),
          },
          {
            id: 'project',
            label: 'المشروع التابع له',
            differs: valuesDiffer(selectedProperties.map((p) => p.project.name)),
            cells: selectedProperties.map((p) => ({
              slug: p.slug,
              content: <span className="text-gold-light font-semibold">{p.project.name}</span>,
            })),
          },
        ],
      },
      {
        id: 'specs',
        title: 'المساحة والتوزيع الداخلي',
        rows: [
          {
            id: 'area',
            label: 'المساحة الإجمالية',
            differs: valuesDiffer(selectedProperties.map((p) => p.specs.area)),
            cells: selectedProperties.map((p) => ({
              slug: p.slug,
              badge: winners.largestArea === p.slug ? 'أكبر مساحة' : null,
              content: (
                <span className="font-bold text-white tabular-nums">
                  {formatNumberAr(p.specs.area)} م²
                </span>
              ),
            })),
          },
          {
            id: 'bedrooms',
            label: 'غرف النوم',
            differs: valuesDiffer(selectedProperties.map((p) => p.specs.bedrooms)),
            cells: selectedProperties.map((p) => ({
              slug: p.slug,
              badge: winners.mostBedrooms === p.slug ? 'الأكثر غرفاً' : null,
              content: <span className="font-bold text-white tabular-nums">{p.specs.bedrooms} غرف</span>,
            })),
          },
          {
            id: 'bathrooms',
            label: 'دورات المياه',
            differs: valuesDiffer(selectedProperties.map((p) => p.specs.bathrooms)),
            cells: selectedProperties.map((p) => ({
              slug: p.slug,
              content: <span className="font-semibold text-white tabular-nums">{p.specs.bathrooms} حمامات</span>,
            })),
          },
          {
            id: 'livingRooms',
            label: 'الصالات',
            differs: valuesDiffer(selectedProperties.map((p) => p.specs.livingRooms || 0)),
            cells: selectedProperties.map((p) => ({
              slug: p.slug,
              content: p.specs.livingRooms ? (
                <span className="font-semibold text-white tabular-nums">{p.specs.livingRooms} صالة</span>
              ) : (
                <span className="text-slate-400">—</span>
              ),
            })),
          },
          {
            id: 'floor',
            label: 'الدور',
            differs: valuesDiffer(selectedProperties.map((p) => p.specs.floor ?? '')),
            cells: selectedProperties.map((p) => ({
              slug: p.slug,
              content:
                p.specs.floor !== undefined && p.specs.floor !== null ? (
                  <span className="font-semibold text-white tabular-nums">الدور {p.specs.floor}</span>
                ) : (
                  <span className="text-slate-400">—</span>
                ),
            })),
          },
          {
            id: 'parking',
            label: 'مواقف السيارات',
            differs: valuesDiffer(selectedProperties.map((p) => p.specs.parking || 0)),
            cells: selectedProperties.map((p) => ({
              slug: p.slug,
              content: p.specs.parking ? (
                <span className="font-semibold text-emerald-300 tabular-nums">{p.specs.parking} موقف خاص</span>
              ) : (
                <span className="text-slate-400">غير محدد</span>
              ),
            })),
          },
          {
            id: 'direction',
            label: 'الواجهة',
            differs: valuesDiffer(selectedProperties.map((p) => p.specs.direction || '')),
            cells: selectedProperties.map((p) => ({
              slug: p.slug,
              content: p.specs.direction ? (
                <span className="font-semibold text-white">
                  {DIRECTION_AR[p.specs.direction] || p.specs.direction}
                </span>
              ) : (
                <span className="text-slate-400">—</span>
              ),
            })),
          },
        ],
      },
      {
        id: 'features',
        title: 'المرافق والوسائط التفاعلية',
        rows: [
          ...allFeatures.map((feat) => ({
            id: `feat-${feat}`,
            label: feat,
            differs: valuesDiffer(
              selectedProperties.map((p) => Boolean(p.specs.features?.includes(feat)))
            ),
            cells: selectedProperties.map((p) => {
              const has = Boolean(p.specs.features?.includes(feat));
              return {
                slug: p.slug,
                content: has ? (
                  <span className="inline-flex items-center gap-1 text-emerald-300 font-bold">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>متوفر</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-slate-400">
                    <Minus className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>غير مدرج</span>
                  </span>
                ),
              };
            }),
          })),
          {
            id: 'virtualTour',
            label: 'جولة افتراضية 360°',
            differs: valuesDiffer(selectedProperties.map((p) => Boolean(p.media.virtualTour))),
            cells: selectedProperties.map((p) => ({
              slug: p.slug,
              content: p.media.virtualTour ? (
                <span className="inline-flex items-center gap-1 text-emerald-300 font-bold">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>متوفرة</span>
                </span>
              ) : (
                <span className="text-slate-400">—</span>
              ),
            })),
          },
          {
            id: 'floorPlan',
            label: 'مخطط هندسي للوحدة',
            differs: valuesDiffer(selectedProperties.map((p) => Boolean(p.media.floorPlan))),
            cells: selectedProperties.map((p) => ({
              slug: p.slug,
              content: p.media.floorPlan ? (
                <span className="inline-flex items-center gap-1 text-emerald-300 font-bold">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>متوفر</span>
                </span>
              ) : (
                <span className="text-slate-400">—</span>
              ),
            })),
          },
        ],
      },
    ];

    return sections;
  }, [selectedProperties]);

  // Build structured comparison sections for Projects
  const projectSections = useMemo<CompareSectionDef[]>(() => {
    if (selectedProjects.length === 0) return [];
    const winners = computeProjectWinners(selectedProjects);

    return [
      {
        id: 'proj-pricing',
        title: 'الأسعار وحالة المشروع',
        rows: [
          {
            id: 'minPrice',
            label: 'الأسعار تبدأ من',
            differs: valuesDiffer(selectedProjects.map((p) => p.priceRange.min)),
            cells: selectedProjects.map((p) => ({
              slug: p.slug,
              badge: winners.lowestStartPrice === p.slug ? 'أفضل بداية سعر' : null,
              content:
                p.priceRange.min > 0 ? (
                  <span className="font-bold text-gold-light font-el-messiri tabular-nums">
                    <PriceDisplay amount={p.priceRange.min} />
                  </span>
                ) : (
                  <span className="font-semibold text-slate-300 font-el-messiri">عند التواصل</span>
                ),
            })),
          },
          {
            id: 'maxPrice',
            label: 'أعلى سعر للوحدات',
            differs: valuesDiffer(selectedProjects.map((p) => p.priceRange.max)),
            cells: selectedProjects.map((p) => ({
              slug: p.slug,
              content:
                p.priceRange.max > 0 ? (
                  <span className="font-semibold text-white font-el-messiri tabular-nums">
                    <PriceDisplay amount={p.priceRange.max} />
                  </span>
                ) : (
                  <span className="text-slate-400">—</span>
                ),
            })),
          },
          {
            id: 'projStatus',
            label: 'حالة المشروع',
            differs: valuesDiffer(selectedProjects.map((p) => p.status)),
            cells: selectedProjects.map((p) => ({
              slug: p.slug,
              content: (
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white ${
                    p.status === 'completed'
                      ? 'bg-status-available'
                      : p.status === 'under_construction'
                        ? 'bg-status-reserved'
                        : 'bg-status-soon'
                  }`}
                >
                  {PROJECT_STATUS_AR[p.status]}
                </span>
              ),
            })),
          },
          {
            id: 'completion',
            label: 'تاريخ التسليم',
            differs: valuesDiffer(selectedProjects.map((p) => p.specs.completionDate)),
            cells: selectedProjects.map((p) => ({
              slug: p.slug,
              content: <span className="font-semibold text-white tabular-nums">{p.specs.completionDate}</span>,
            })),
          },
        ],
      },
      {
        id: 'proj-location',
        title: 'الموقع وحجم المشروع',
        rows: [
          {
            id: 'projCity',
            label: 'المدينة والحي',
            differs: valuesDiffer(selectedProjects.map((p) => `${p.location.city}-${p.location.district}`)),
            cells: selectedProjects.map((p) => ({
              slug: p.slug,
              content: (
                <span className="text-slate-200 font-medium">
                  {p.location.district}، {p.location.city}
                </span>
              ),
            })),
          },
          {
            id: 'totalUnits',
            label: 'إجمالي الوحدات',
            differs: valuesDiffer(selectedProjects.map((p) => p.specs.totalUnits)),
            cells: selectedProjects.map((p) => ({
              slug: p.slug,
              badge: winners.mostTotalUnits === p.slug ? 'الأكبر عدداً' : null,
              content: <span className="font-bold text-white tabular-nums">{p.specs.totalUnits} وحدة</span>,
            })),
          },
          {
            id: 'availableUnits',
            label: 'الوحدات المتاحة الآن',
            differs: valuesDiffer(selectedProjects.map((p) => p.specs.availableUnits)),
            cells: selectedProjects.map((p) => ({
              slug: p.slug,
              badge: winners.mostAvailable === p.slug ? 'الأكثر توفراً' : null,
              content: (
                <span className="font-bold text-emerald-300 tabular-nums">
                  {p.specs.availableUnits} وحدة
                </span>
              ),
            })),
          },
        ],
      },
      {
        id: 'proj-files',
        title: 'الملفات والمخططات',
        rows: [
          {
            id: 'brochure',
            label: 'بروشور المشروع (PDF)',
            differs: valuesDiffer(selectedProjects.map((p) => Boolean(p.brochureUrl))),
            cells: selectedProjects.map((p) => ({
              slug: p.slug,
              content: p.brochureUrl ? (
                <a
                  href={p.brochureUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-gold-light hover:text-white transition-colors"
                >
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>تحميل البروشور</span>
                </a>
              ) : (
                <span className="text-slate-400">عند الطلب</span>
              ),
            })),
          },
          {
            id: 'plansCount',
            label: 'المخططات الهندسية',
            differs: valuesDiffer(selectedProjects.map((p) => p.media.floorPlans?.length || 0)),
            cells: selectedProjects.map((p) => ({
              slug: p.slug,
              content:
                p.media.floorPlans && p.media.floorPlans.length > 0 ? (
                  <span className="font-semibold text-emerald-300 tabular-nums">
                    {p.media.floorPlans.length} مخططات
                  </span>
                ) : (
                  <span className="text-slate-400">—</span>
                ),
            })),
          },
        ],
      },
    ];
  }, [selectedProjects]);

  const activeSections = activeTab === 'properties' ? propertySections : projectSections;

  const filteredSections = useMemo(() => {
    if (!onlyDifferences) return activeSections;
    return activeSections
      .map((sec) => ({
        ...sec,
        rows: sec.rows.filter((r) => r.differs),
      }))
      .filter((sec) => sec.rows.length > 0);
  }, [activeSections, onlyDifferences]);

  const diffCount = useMemo(
    () => activeSections.reduce((acc, s) => acc + s.rows.filter((r) => r.differs).length, 0),
    [activeSections]
  );

  // Desktop matrix columns dedicate 100% width to the selected items (no wasted empty slot)
  const desktopGridClass =
    activeItemsCount <= 1
      ? 'grid-cols-[12rem_minmax(0,1fr)]'
      : activeItemsCount === 2
        ? 'grid-cols-[12rem_repeat(2,minmax(0,1fr))]'
        : activeItemsCount === 3
          ? 'grid-cols-[11rem_repeat(3,minmax(0,1fr))]'
          : 'grid-cols-[10rem_repeat(4,minmax(0,1fr))]';

  // Wide luxury showcase card grid (full framed width)
  const desktopShowcaseGridClass =
    activeItemsCount <= 2
      ? 'grid-cols-2 gap-6'
      : activeItemsCount === 3
        ? 'grid-cols-3 gap-6'
        : 'grid-cols-4 gap-4';

  // Mobile 2-up active items
  const mobileSlotIndices =
    activeItemsCount <= 1 ? [0] : [mobilePair[0], mobilePair[1]];

  return (
    <main className="min-h-screen bg-[#060D1A] text-white relative overflow-x-clip" dir="rtl">
      {/* 1. Cinematic Full-Bleed Architectural Hero */}
      <section className="relative w-full bg-[#060D1A] pt-20 pb-16 sm:pb-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none select-none">
          <Image
            src="/hero-bg-compare.webp"
            alt="مقارنة الوحدات والمشاريع العقارية الفاخرة — شركة الغربية الذهبية"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#060D1A]/80 via-[#060D1A]/45 to-[#060D1A]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,13,26,0.58)_0%,rgba(6,13,26,0.18)_55%,rgba(6,13,26,0.88)_100%)]" />
        </div>

        <div className="relative z-10 w-full px-4 sm:px-6 lg:px-0 lg:w-[var(--pf-framed-width)] mx-auto pt-12 pb-6 text-center flex flex-col items-center">
          <span className="inline-flex items-center gap-2 py-2 px-4 text-xs font-bold text-gold-light bg-[#060D1A]/85 backdrop-blur-md border border-gold-primary/45 rounded-full mb-4 font-el-messiri shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
            <ArrowLeftRight className="w-3.5 h-3.5 text-gold-primary shrink-0" aria-hidden="true" />
            <span>أداة القرار العقاري</span>
          </span>
          <h1 className="pf-type-h1 font-bold text-white font-el-messiri drop-shadow-[0_6px_24px_rgba(0,0,0,0.7)]">
            المقارنة <span className="bg-gradient-to-r from-gold-light via-gold-primary to-gold-warm text-gold-gradient">الذكية</span>
          </h1>
          <p className="text-base text-slate-200 mt-3 max-w-[26rem] leading-relaxed font-el-messiri drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
            قارن بين الوحدات والمشاريع في السعر والمساحة والمواصفات لاختيار الأنسب لك بثقة.
          </p>
        </div>

        <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-gold-primary/40 to-transparent pointer-events-none" />
      </section>

      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-0 lg:w-[var(--pf-framed-width)] mx-auto -mt-8 pb-20">
        {/* 2. Unified Smoked-Glass Toolbar */}
        <section className="relative z-30 bg-[#081427]/95 backdrop-blur-xl border border-gold-primary/40 rounded-2xl p-4 sm:p-6 shadow-[0_20px_54px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.1)] mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Mode Switcher Tabs */}
            <div className="grid grid-cols-2 sm:inline-grid sm:grid-cols-2 gap-2 p-1 bg-[#060D1A] border border-white/10 rounded-xl">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('properties');
                  setOnlyDifferences(false);
                }}
                className={`h-11 pf-control rounded-lg text-sm font-bold flex items-center justify-center gap-2 cursor-pointer transition-all font-el-messiri whitespace-nowrap ${
                  activeTab === 'properties'
                    ? 'btn-premium-gold shadow-md'
                    : 'text-slate-300 hover:text-white bg-transparent'
                }`}
              >
                <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>الوحدات ({selectedProperties.length})</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('projects');
                  setOnlyDifferences(false);
                }}
                className={`h-11 pf-control rounded-lg text-sm font-bold flex items-center justify-center gap-2 cursor-pointer transition-all font-el-messiri whitespace-nowrap ${
                  activeTab === 'projects'
                    ? 'btn-premium-gold shadow-md'
                    : 'text-slate-300 hover:text-white bg-transparent'
                }`}
              >
                <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>المشاريع ({selectedProjects.length})</span>
              </button>
            </div>

            {/* Action Controls */}
            <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2 sm:gap-3">
              {activeItemsCount >= 2 && (
                <button
                  type="button"
                  onClick={() => setOnlyDifferences((v) => !v)}
                  aria-pressed={onlyDifferences}
                  className={`h-11 pf-control rounded-xl text-sm font-bold border flex items-center gap-2 cursor-pointer transition-all font-el-messiri ${
                    onlyDifferences
                      ? 'bg-gold-primary/20 border-gold-primary text-gold-light'
                      : 'bg-[#060D1A] border-white/15 text-slate-200 hover:border-gold-primary/50'
                  }`}
                >
                  <SlidersHorizontal className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>الاختلافات فقط ({diffCount})</span>
                </button>
              )}

              {activeItemsCount < MAX_COMPARE_ITEMS && (
                <button
                  type="button"
                  onClick={() => setPickerOpen(true)}
                  className="h-11 pf-control rounded-xl text-sm font-bold btn-premium-glass flex items-center gap-2 cursor-pointer font-el-messiri"
                >
                  <Plus className="w-4 h-4 text-gold-primary shrink-0" aria-hidden="true" />
                  <span>{activeTab === 'properties' ? 'إضافة وحدة' : 'إضافة مشروع'}</span>
                </button>
              )}

              {activeItemsCount > 0 && (
                <>
                  <button
                    type="button"
                    onClick={handleShareCompare}
                    className={`h-11 pf-control rounded-xl text-sm font-bold border flex items-center gap-2 cursor-pointer transition-all font-el-messiri ${
                      copiedShare
                        ? 'bg-[#137347] border-emerald-400/50 text-white'
                        : 'bg-[#060D1A] border-white/15 text-slate-200 hover:border-gold-primary/50'
                    }`}
                  >
                    {copiedShare ? (
                      <>
                        <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>تم النسخ</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-4 h-4 text-gold-primary shrink-0" aria-hidden="true" />
                        <span>مشاركة</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleClearActive}
                    className="h-11 pf-control rounded-xl text-sm font-bold bg-[#060D1A] border border-rose-400/35 text-rose-300 hover:bg-rose-500/15 flex items-center gap-2 cursor-pointer transition-all font-el-messiri"
                  >
                    <Trash2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>مسح</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </section>

        {/* 3. Empty State (Helpful 1-click starter) */}
        {activeItemsCount === 0 ? (
          <section className="bg-[#081427] border border-gold-primary/35 rounded-2xl p-8 sm:p-12 text-center flex flex-col items-center justify-center space-y-6 shadow-2xl">
            <div className="w-16 h-16 rounded-2xl bg-gold-primary/15 border border-gold-primary/40 flex items-center justify-center text-gold-light">
              <ArrowLeftRight className="w-8 h-8" aria-hidden="true" />
            </div>
            <div className="space-y-2 max-w-[26rem]">
              <h2 className="pf-type-h3 font-bold text-white font-el-messiri">
                {activeTab === 'properties'
                  ? 'لم تختر وحدات للمقارنة بعد'
                  : 'لم تختر مشاريع للمقارنة بعد'}
              </h2>
              <p className="text-base text-slate-300 leading-relaxed font-el-messiri">
                اختر حتى 4 {activeTab === 'properties' ? 'وحدات سكنية' : 'مشاريع عقارية'} لمقارنة الأسعار والمساحات والمواصفات جنباً إلى جنب.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setPickerOpen(true)}
                className="h-11 pf-control text-sm sm:text-base font-bold btn-premium-gold rounded-full flex items-center gap-2 cursor-pointer font-el-messiri"
              >
                <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{activeTab === 'properties' ? 'اختر وحدات للمقارنة' : 'اختر مشاريع للمقارنة'}</span>
              </button>
              <button
                type="button"
                onClick={handleQuickCompareDefaults}
                className="h-11 pf-control text-sm sm:text-base font-bold btn-premium-glass rounded-full flex items-center gap-2 cursor-pointer font-el-messiri"
              >
                <Sparkles className="w-4 h-4 text-gold-primary shrink-0" aria-hidden="true" />
                <span>مقارنة سريعة لأبرز الخيارات</span>
              </button>
            </div>
          </section>
        ) : (
          <>
            {/* =====================================================
                4A. DESKTOP WIDE LUXURY SHOWCASE + COMPARISON MATRIX (>= 1024px)
               ===================================================== */}
            <div className="hidden lg:block space-y-8">
              {/* Wide Architectural Showcase Cards (Full Framed Width, Large 16:9 Photos, Text Below) */}
              <div ref={desktopShowcaseRef} className={`grid ${desktopShowcaseGridClass} items-stretch`}>
                {activeTab === 'properties'
                  ? selectedProperties.map((prop, index) => (
                      <article
                        key={prop.slug}
                        className="group relative bg-[#081427] border border-gold-primary/40 hover:border-gold-primary/70 rounded-2xl overflow-hidden shadow-[0_22px_56px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.1)] transition-all duration-300 flex flex-col min-w-0"
                      >
                        {/* Large Wide Property Photograph */}
                        <div className="relative w-full aspect-[16/9] bg-bg-deep overflow-hidden shrink-0">
                          <Image
                            src={prop.media.thumbnail || prop.media.images?.[0] || getPropertyFallbackImage(prop.type)}
                            alt={prop.title}
                            fill
                            sizes="(max-width: 1280px) 45vw, 38vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#060D1A]/85 via-transparent to-[#060D1A]/35 pointer-events-none" />

                          {/* Top Start Badges */}
                          <div className="absolute top-3 start-3 z-10 flex items-center gap-2">
                            <span className="px-3 py-1 rounded-full bg-[#060D1A]/90 border border-gold-primary/50 text-xs font-bold text-gold-light font-el-messiri tabular-nums">
                              #{index + 1}
                            </span>
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-bold text-white font-el-messiri ${
                                prop.status === 'available'
                                  ? 'bg-status-available'
                                  : prop.status === 'reserved'
                                    ? 'bg-status-reserved'
                                    : prop.status === 'sold'
                                      ? 'bg-status-sold'
                                      : 'bg-status-soon'
                              }`}
                            >
                              {PROPERTY_STATUS_AR[prop.status]}
                            </span>
                          </div>

                          {/* Top End Remove Control */}
                          <button
                            type="button"
                            onClick={() => handleRemove('properties', prop.slug)}
                            aria-label={`إزالة ${prop.title}`}
                            className="absolute top-3 end-3 z-10 w-11 h-11 rounded-xl bg-[#060D1A]/90 hover:bg-rose-600 border border-white/25 text-white flex items-center justify-center cursor-pointer transition-colors shadow-lg"
                          >
                            <X className="w-4 h-4" aria-hidden="true" />
                          </button>

                          {/* Bottom Start District Pill */}
                          <div className="absolute bottom-3 start-3 z-10">
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#060D1A]/90 border border-gold-primary/35 text-xs font-semibold text-gold-pale font-el-messiri">
                              <MapPin className="w-3.5 h-3.5 text-gold-primary shrink-0" aria-hidden="true" />
                              <span>{prop.location.district}، {prop.location.city}</span>
                            </span>
                          </div>
                        </div>

                        {/* Spacious Info Body Below Image */}
                        <div className="p-6 flex-1 flex flex-col justify-between gap-4 text-start">
                          <div className="space-y-3">
                            <Link
                              href={`/property/${prop.slug}`}
                              className="block pf-type-h3 font-bold text-white hover:text-gold-light transition-colors leading-snug font-el-messiri"
                            >
                              {prop.title}
                            </Link>

                            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-200 font-el-messiri">
                              <span className="inline-flex items-center gap-1 tabular-nums">
                                <Ruler className="w-4 h-4 text-gold-primary shrink-0" aria-hidden="true" />
                                <span>{formatNumberAr(prop.specs.area)} م²</span>
                              </span>
                              <span className="inline-flex items-center gap-1 tabular-nums">
                                <Bed className="w-4 h-4 text-gold-primary shrink-0" aria-hidden="true" />
                                <span>{prop.specs.bedrooms} غرف</span>
                              </span>
                              <span className="inline-flex items-center gap-1 tabular-nums">
                                <Bath className="w-4 h-4 text-gold-primary shrink-0" aria-hidden="true" />
                                <span>{prop.specs.bathrooms} حمامات</span>
                              </span>
                            </div>
                          </div>

                          <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                            <div>
                              <span className="block text-xs text-slate-300 font-el-messiri">السعر الإجمالي</span>
                              <span className="block pf-type-lead font-bold text-gold-light font-el-messiri tabular-nums mt-1">
                                {prop.pricing.price > 0 ? <PriceDisplay amount={prop.pricing.price} /> : 'عند التواصل'}
                              </span>
                            </div>
                            <Link
                              href={`/property/${prop.slug}`}
                              className="h-11 pf-control rounded-xl btn-premium-glass text-sm font-bold inline-flex items-center justify-center gap-2 shrink-0 whitespace-nowrap font-el-messiri"
                            >
                              <span>التفاصيل</span>
                              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      </article>
                    ))
                  : selectedProjects.map((proj, index) => (
                      <article
                        key={proj.slug}
                        className="group relative bg-[#081427] border border-gold-primary/40 hover:border-gold-primary/70 rounded-2xl overflow-hidden shadow-[0_22px_56px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.1)] transition-all duration-300 flex flex-col min-w-0"
                      >
                        {/* Large Wide Project Photograph */}
                        <div className="relative w-full aspect-[16/9] bg-bg-deep overflow-hidden shrink-0">
                          <Image
                            src={proj.media.hero || '/projects/amal-stars-showcase.webp'}
                            alt={proj.name}
                            fill
                            sizes="(max-width: 1280px) 45vw, 38vw"
                            className="object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#060D1A]/85 via-transparent to-[#060D1A]/35 pointer-events-none" />

                          {/* Top Start Badges */}
                          <div className="absolute top-3 start-3 z-10 flex items-center gap-2">
                            <span className="px-3 py-1 rounded-full bg-[#060D1A]/90 border border-gold-primary/50 text-xs font-bold text-gold-light font-el-messiri tabular-nums">
                              #{index + 1}
                            </span>
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-bold text-white font-el-messiri ${
                                proj.status === 'completed'
                                  ? 'bg-status-available'
                                  : proj.status === 'under_construction'
                                    ? 'bg-status-reserved'
                                    : 'bg-status-soon'
                              }`}
                            >
                              {PROJECT_STATUS_AR[proj.status]}
                            </span>
                          </div>

                          {/* Top End Remove Control */}
                          <button
                            type="button"
                            onClick={() => handleRemove('projects', proj.slug)}
                            aria-label={`إزالة ${proj.name}`}
                            className="absolute top-3 end-3 z-10 w-11 h-11 rounded-xl bg-[#060D1A]/90 hover:bg-rose-600 border border-white/25 text-white flex items-center justify-center cursor-pointer transition-colors shadow-lg"
                          >
                            <X className="w-4 h-4" aria-hidden="true" />
                          </button>

                          {/* Bottom Start District Pill */}
                          <div className="absolute bottom-3 start-3 z-10">
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#060D1A]/90 border border-gold-primary/35 text-xs font-semibold text-gold-pale font-el-messiri">
                              <MapPin className="w-3.5 h-3.5 text-gold-primary shrink-0" aria-hidden="true" />
                              <span>{proj.location.district}، {proj.location.city}</span>
                            </span>
                          </div>
                        </div>

                        {/* Spacious Info Body Below Image */}
                        <div className="p-6 flex-1 flex flex-col justify-between gap-4 text-start">
                          <div className="space-y-3">
                            <Link
                              href={`/projects/${proj.slug}`}
                              className="block pf-type-h3 font-bold text-white hover:text-gold-light transition-colors leading-snug font-el-messiri"
                            >
                              {proj.name}
                            </Link>

                            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-200 font-el-messiri">
                              <span className="inline-flex items-center gap-1 tabular-nums">
                                <Layers className="w-4 h-4 text-gold-primary shrink-0" aria-hidden="true" />
                                <span>{proj.specs.totalUnits} وحدة</span>
                              </span>
                              <span className="inline-flex items-center gap-1 tabular-nums text-emerald-300 font-semibold">
                                <span>{proj.specs.availableUnits} متاحة</span>
                              </span>
                            </div>
                          </div>

                          <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                            <div>
                              <span className="block text-xs text-slate-300 font-el-messiri">الأسعار تبدأ من</span>
                              <span className="block pf-type-lead font-bold text-gold-light font-el-messiri tabular-nums mt-1">
                                {proj.priceRange.min > 0 ? <PriceDisplay amount={proj.priceRange.min} /> : 'عند التواصل'}
                              </span>
                            </div>
                            <Link
                              href={`/projects/${proj.slug}`}
                              className="h-11 pf-control rounded-xl btn-premium-glass text-sm font-bold inline-flex items-center justify-center gap-2 shrink-0 whitespace-nowrap font-el-messiri"
                            >
                              <span>المشروع</span>
                              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      </article>
                    ))}

                {/* If only 1 item is selected on desktop, show an inviting wide Add-2nd card beside it */}
                {activeItemsCount === 1 && (
                  <div className="bg-[#081427]/75 border-2 border-dashed border-gold-primary/40 rounded-2xl p-8 flex flex-col items-center justify-center text-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gold-primary/15 border border-gold-primary/40 flex items-center justify-center text-gold-light">
                      <Plus className="w-7 h-7" aria-hidden="true" />
                    </div>
                    <div className="space-y-1">
                      <span className="block pf-type-h3 font-bold text-white font-el-messiri">
                        {activeTab === 'properties' ? 'أضف وحدة ثانية للمقارنة' : 'أضف مشروعاً ثانياً للمقارنة'}
                      </span>
                      <span className="block text-sm text-slate-300 font-el-messiri">
                        قارن حتى {MAX_COMPARE_ITEMS} خيارات جنباً إلى جنب
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPickerOpen(true)}
                      className="h-11 pf-control rounded-full btn-premium-gold text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer font-el-messiri"
                    >
                      <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{activeTab === 'properties' ? 'اختيار وحدة' : 'اختيار مشروع'}</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Scroll-Triggered Slim Column-Aligned Header Ribbon (Strictly inside top 25% header band) */}
              {showCompactDesktopBar && (
                <div className="fixed top-[4.5rem] left-1/2 -translate-x-1/2 w-[var(--pf-framed-width)] z-20 bg-[#060D1A] py-1 border-b border-gold-primary/30 shadow-[0_-96px_0_#060D1A,0_12px_28px_rgba(6,13,26,0.92)]">
                  <div className={`grid ${desktopGridClass} gap-3 items-stretch`}>
                    <div className="h-16 bg-[#081427] border border-gold-primary/30 rounded-2xl px-4 flex flex-col justify-center text-start">
                      <span className="text-xs font-bold text-gold-light uppercase font-el-messiri leading-tight">
                        المقارنة الجارية
                      </span>
                      <span className="text-base font-bold text-white font-el-messiri leading-tight mt-1">
                        {activeItemsCount} من {MAX_COMPARE_ITEMS}
                      </span>
                    </div>

                    {activeTab === 'properties'
                      ? selectedProperties.map((prop) => (
                          <div
                            key={prop.slug}
                            className="h-16 bg-[#081427] border border-gold-primary/40 rounded-2xl px-2 flex items-center justify-between gap-2 shadow-lg min-w-0"
                          >
                            <div className="flex items-center gap-2 min-w-0 flex-1">
                              <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-bg-deep shrink-0 border border-white/10">
                                <Image
                                  src={prop.media.thumbnail || prop.media.images?.[0] || getPropertyFallbackImage(prop.type)}
                                  alt={prop.title}
                                  fill
                                  sizes="48px"
                                  className="object-cover"
                                />
                              </div>
                              <div className="min-w-0 flex-1 text-start">
                                <Link
                                  href={`/property/${prop.slug}`}
                                  className="block text-sm font-bold text-white hover:text-gold-light transition-colors truncate font-el-messiri leading-snug"
                                >
                                  {prop.title}
                                </Link>
                                <span className="block text-sm font-bold text-gold-light font-el-messiri tabular-nums whitespace-nowrap leading-snug">
                                  {prop.pricing.price > 0 ? <PriceDisplay amount={prop.pricing.price} /> : 'عند التواصل'}
                                </span>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleRemove('properties', prop.slug)}
                              aria-label={`إزالة ${prop.title}`}
                              className="w-11 h-11 rounded-xl bg-[#060D1A] hover:bg-rose-600 border border-white/20 text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                            >
                              <X className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </div>
                        ))
                      : selectedProjects.map((proj) => (
                          <div
                            key={proj.slug}
                            className="h-16 bg-[#081427] border border-gold-primary/40 rounded-2xl px-2 flex items-center justify-between gap-2 shadow-lg min-w-0"
                          >
                            <div className="flex items-center gap-2 min-w-0 flex-1">
                              <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-bg-deep shrink-0 border border-white/10">
                                <Image
                                  src={proj.media.hero || '/projects/amal-stars-showcase.webp'}
                                  alt={proj.name}
                                  fill
                                  sizes="48px"
                                  className="object-cover"
                                />
                              </div>
                              <div className="min-w-0 flex-1 text-start">
                                <Link
                                  href={`/projects/${proj.slug}`}
                                  className="block text-sm font-bold text-white hover:text-gold-light transition-colors truncate font-el-messiri leading-snug"
                                >
                                  {proj.name}
                                </Link>
                                <span className="block text-sm font-bold text-gold-light font-el-messiri tabular-nums whitespace-nowrap leading-snug">
                                  {proj.priceRange.min > 0 ? <PriceDisplay amount={proj.priceRange.min} /> : 'عند التواصل'}
                                </span>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => handleRemove('projects', proj.slug)}
                              aria-label={`إزالة ${proj.name}`}
                              className="w-11 h-11 rounded-xl bg-[#060D1A] hover:bg-rose-600 border border-white/20 text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                            >
                              <X className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </div>
                        ))}
                  </div>
                </div>
              )}

              {/* Desktop Matrix Wrapper (observed for scroll ribbon lifecycle) */}
              <div ref={desktopMatrixRef} className="space-y-6">

              {/* Differences Empty Filter Hint */}
              {onlyDifferences && filteredSections.length === 0 && (
                <div className="bg-[#081427] border border-gold-primary/30 rounded-2xl p-8 text-center">
                  <p className="text-base font-bold text-white font-el-messiri">
                    جميع المواصفات المقارنة متطابقة بين العناصر المختارة.
                  </p>
                </div>
              )}

              {/* Section Tables */}
              {filteredSections.map((section) => (
                <section
                  key={section.id}
                  className="bg-[#081427] border border-gold-primary/35 rounded-2xl overflow-hidden shadow-[0_18px_48px_rgba(0,0,0,0.45)]"
                >
                  <div className="px-6 py-4 bg-[#0B1A33] border-b border-gold-primary/25 flex items-center gap-2">
                    <span className="w-1.5 h-4 rounded-full bg-gold-primary shrink-0" aria-hidden="true" />
                    <h2 className="pf-type-h3 font-bold text-white font-el-messiri">{section.title}</h2>
                  </div>

                  <div className="divide-y divide-white/10">
                    {section.rows.map((row) => (
                      <div
                        key={row.id}
                        className={`grid ${desktopGridClass} gap-4 items-center px-4 py-4 transition-colors ${
                          row.differs ? 'bg-gold-primary/[0.04]' : ''
                        }`}
                      >
                        {/* Row Label */}
                        <div className="text-start pe-2 font-el-messiri flex items-center gap-2 min-w-0">
                          {row.differs && (
                            <span className="w-1.5 h-1.5 rounded-full bg-gold-primary shrink-0" aria-hidden="true" />
                          )}
                          <span className="text-sm font-bold text-slate-200">{row.label}</span>
                        </div>

                        {/* Item Values */}
                        {row.cells.map((cell) => (
                          <div
                            key={cell.slug}
                            className="flex flex-col items-center justify-center text-center gap-1 text-base font-el-messiri min-w-0 px-2"
                          >
                            {cell.badge && (
                              <span className="inline-block px-3 py-1 rounded-full bg-[#137347] text-white text-xs font-bold leading-none">
                                {cell.badge}
                              </span>
                            )}
                            <div className="min-w-0 break-words">{cell.content}</div>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </section>
              ))}

              {/* Desktop Conversion CTA Row */}
              <section className="bg-[#081427] border border-gold-primary/40 rounded-2xl p-6 shadow-xl">
                <div className={`grid ${desktopGridClass} gap-4 items-center`}>
                  <div className="text-start font-el-messiri">
                    <span className="text-xs font-bold text-gold-light uppercase block">الخطوة التالية</span>
                    <h2 className="pf-type-h3 font-bold text-white mt-1">اتخاذ القرار</h2>
                  </div>

                  {activeTab === 'properties'
                    ? selectedProperties.map((prop) => {
                        const waUrl = buildWhatsAppUrl(
                          `السلام عليكم، قارنت عبر الموقع وأرغب في الاستفسار عن: ${prop.title} (${formatNumberAr(prop.pricing.price)} ر.س - ${prop.location.district}).`
                        );
                        return (
                          <div key={prop.slug} className="flex flex-col gap-2 min-w-0">
                            <Link
                              href={`/property/${prop.slug}`}
                              className="w-full h-11 pf-control text-sm font-bold btn-premium-gold rounded-full flex items-center justify-center gap-2 font-el-messiri"
                            >
                              <span>عرض التفاصيل</span>
                              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            </Link>
                            <button
                              type="button"
                              onClick={openInquiry}
                              className="w-full h-11 pf-control text-sm font-bold btn-premium-glass rounded-full flex items-center justify-center gap-2 cursor-pointer font-el-messiri"
                            >
                              <Phone className="w-3.5 h-3.5 text-gold-primary shrink-0" aria-hidden="true" />
                              <span>حجز معاينة</span>
                            </button>
                            <a
                              href={waUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full h-11 pf-control text-sm font-bold bg-[#137347] hover:bg-[#0F5D39] text-white rounded-full flex items-center justify-center gap-2 transition-colors font-el-messiri"
                            >
                              <WhatsAppIcon className="w-4 h-4" />
                              <span>استفسر واتساب</span>
                            </a>
                          </div>
                        );
                      })
                    : selectedProjects.map((proj) => {
                        const waUrl = buildWhatsAppUrl(
                          `السلام عليكم، قارنت عبر الموقع وأرغب في الاستفسار عن مشروع: ${proj.name} (${proj.location.district}).`
                        );
                        return (
                          <div key={proj.slug} className="flex flex-col gap-2 min-w-0">
                            <Link
                              href={`/projects/${proj.slug}`}
                              className="w-full h-11 pf-control text-sm font-bold btn-premium-gold rounded-full flex items-center justify-center gap-2 font-el-messiri"
                            >
                              <span>استعرض المشروع</span>
                              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            </Link>
                            <button
                              type="button"
                              onClick={openInquiry}
                              className="w-full h-11 pf-control text-sm font-bold btn-premium-glass rounded-full flex items-center justify-center gap-2 cursor-pointer font-el-messiri"
                            >
                              <Phone className="w-3.5 h-3.5 text-gold-primary shrink-0" aria-hidden="true" />
                              <span>حجز معاينة</span>
                            </button>
                            <a
                              href={waUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full h-11 pf-control text-sm font-bold bg-[#137347] hover:bg-[#0F5D39] text-white rounded-full flex items-center justify-center gap-2 transition-colors font-el-messiri"
                            >
                              <WhatsAppIcon className="w-4 h-4" />
                              <span>استفسر واتساب</span>
                            </a>
                          </div>
                        );
                      })}
                </div>
              </section>
              </div>
            </div>

            {/* =====================================================
                4B. MOBILE 2-UP SIDE-BY-SIDE COMPARISON (< 1024px)
                Zero horizontal clipping, zero sticky overlap!
               ===================================================== */}
            <div className="lg:hidden space-y-6">
              {/* Mobile Pair Selector (only when 3 or 4 items are selected) */}
              {activeItemsCount > 2 && (
                <div className="bg-[#081427] border border-gold-primary/35 rounded-2xl p-4 space-y-3">
                  <span className="block text-xs font-bold text-gold-light font-el-messiri">
                    اختر العنصرين المعروضين جنباً إلى جنب (من أصل {activeItemsCount})
                  </span>
                  <div className="grid grid-cols-2 gap-3">
                    {([0, 1] as const).map((slotPos) => (
                      <div key={slotPos} className="space-y-2">
                        <span className="block text-xs text-slate-300 font-el-messiri">
                          {slotPos === 0 ? 'العمود الأول' : 'العمود الثاني'}
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {Array.from({ length: activeItemsCount }).map((_, idx) => {
                            const isCurrent = mobilePair[slotPos] === idx;
                            const isOther = mobilePair[slotPos === 0 ? 1 : 0] === idx;
                            return (
                              <button
                                key={idx}
                                type="button"
                                disabled={isOther}
                                onClick={() =>
                                  setMobilePair((prev) =>
                                    slotPos === 0 ? [idx, prev[1]] : [prev[0], idx]
                                  )
                                }
                                className={`w-11 h-11 rounded-xl text-sm font-bold tabular-nums cursor-pointer transition-all font-el-messiri ${
                                  isCurrent
                                    ? 'bg-gold-primary text-bg-midnight'
                                    : isOther
                                      ? 'bg-white/5 text-slate-400 border border-white/10 cursor-not-allowed'
                                      : 'bg-[#060D1A] text-white border border-white/20 hover:border-gold-primary'
                                }`}
                              >
                                {idx + 1}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Mobile Wide Luxury Showcase Cards (Large 16:9 Photos, Full Title Below, Zero Truncation) */}
              <div className="relative z-30 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {mobileSlotIndices.map((idx, pos) => {
                  if (activeTab === 'properties') {
                    const prop = selectedProperties[idx];
                    if (!prop) return null;
                    return (
                      <article
                        key={`showcase-${prop.slug}`}
                        className="relative bg-[#081427] border border-gold-primary/40 rounded-2xl overflow-hidden shadow-[0_16px_42px_rgba(0,0,0,0.5)] flex flex-col min-w-0"
                      >
                        <div className="relative w-full aspect-[16/9] bg-bg-deep overflow-hidden shrink-0">
                          <Image
                            src={prop.media.thumbnail || prop.media.images?.[0] || getPropertyFallbackImage(prop.type)}
                            alt={prop.title}
                            fill
                            sizes="(max-width: 640px) 100vw, 50vw"
                            className="object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#060D1A]/85 via-transparent to-[#060D1A]/30 pointer-events-none" />

                          <div className="absolute top-3 start-3 z-10 flex items-center gap-2">
                            <span className="px-3 py-1 rounded-full bg-[#060D1A]/90 border border-gold-primary/50 text-xs font-bold text-gold-light font-el-messiri tabular-nums">
                              #{pos + 1}
                            </span>
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-bold text-white font-el-messiri ${
                                prop.status === 'available'
                                  ? 'bg-status-available'
                                  : prop.status === 'reserved'
                                    ? 'bg-status-reserved'
                                    : prop.status === 'sold'
                                      ? 'bg-status-sold'
                                      : 'bg-status-soon'
                              }`}
                            >
                              {PROPERTY_STATUS_AR[prop.status]}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleRemove('properties', prop.slug)}
                            aria-label={`إزالة ${prop.title}`}
                            className="absolute top-2 end-2 z-10 w-11 h-11 rounded-xl bg-[#060D1A]/90 border border-white/25 text-white flex items-center justify-center cursor-pointer"
                          >
                            <X className="w-4 h-4" aria-hidden="true" />
                          </button>

                          <div className="absolute bottom-3 start-3 z-10">
                            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#060D1A]/90 border border-gold-primary/35 text-xs font-semibold text-gold-pale font-el-messiri">
                              <MapPin className="w-3.5 h-3.5 text-gold-primary shrink-0" aria-hidden="true" />
                              <span>{prop.location.district}، {prop.location.city}</span>
                            </span>
                          </div>
                        </div>

                        <div className="p-4 flex-1 flex flex-col justify-between gap-3 text-start">
                          <div className="space-y-2">
                            <Link
                              href={`/property/${prop.slug}`}
                              className="block pf-type-lead font-bold text-white hover:text-gold-light transition-colors leading-snug font-el-messiri"
                            >
                              {prop.title}
                            </Link>
                            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-200 font-el-messiri">
                              <span className="inline-flex items-center gap-1 tabular-nums">
                                <Ruler className="w-3.5 h-3.5 text-gold-primary shrink-0" aria-hidden="true" />
                                <span>{formatNumberAr(prop.specs.area)} م²</span>
                              </span>
                              <span className="inline-flex items-center gap-1 tabular-nums">
                                <Bed className="w-3.5 h-3.5 text-gold-primary shrink-0" aria-hidden="true" />
                                <span>{prop.specs.bedrooms} غرف</span>
                              </span>
                              <span className="inline-flex items-center gap-1 tabular-nums">
                                <Bath className="w-3.5 h-3.5 text-gold-primary shrink-0" aria-hidden="true" />
                                <span>{prop.specs.bathrooms} حمامات</span>
                              </span>
                            </div>
                          </div>

                          <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                            <span className="pf-type-lead font-bold text-gold-light font-el-messiri tabular-nums">
                              {prop.pricing.price > 0 ? <PriceDisplay amount={prop.pricing.price} /> : 'عند التواصل'}
                            </span>
                            <Link
                              href={`/property/${prop.slug}`}
                              className="h-11 pf-control rounded-xl btn-premium-glass text-sm font-bold inline-flex items-center gap-1 shrink-0 whitespace-nowrap font-el-messiri"
                            >
                              <span>التفاصيل</span>
                              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            </Link>
                          </div>
                        </div>
                      </article>
                    );
                  }

                  const proj = selectedProjects[idx];
                  if (!proj) return null;
                  return (
                    <article
                      key={`showcase-${proj.slug}`}
                      className="relative bg-[#081427] border border-gold-primary/40 rounded-2xl overflow-hidden shadow-[0_16px_42px_rgba(0,0,0,0.5)] flex flex-col min-w-0"
                    >
                      <div className="relative w-full aspect-[16/9] bg-bg-deep overflow-hidden shrink-0">
                        <Image
                          src={proj.media.hero || '/projects/amal-stars-showcase.webp'}
                          alt={proj.name}
                          fill
                          sizes="(max-width: 640px) 100vw, 50vw"
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#060D1A]/85 via-transparent to-[#060D1A]/30 pointer-events-none" />

                        <div className="absolute top-3 start-3 z-10 flex items-center gap-2">
                          <span className="px-3 py-1 rounded-full bg-[#060D1A]/90 border border-gold-primary/50 text-xs font-bold text-gold-light font-el-messiri tabular-nums">
                            #{pos + 1}
                          </span>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-bold text-white font-el-messiri ${
                              proj.status === 'completed'
                                ? 'bg-status-available'
                                : proj.status === 'under_construction'
                                  ? 'bg-status-reserved'
                                  : 'bg-status-soon'
                            }`}
                          >
                            {PROJECT_STATUS_AR[proj.status]}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleRemove('projects', proj.slug)}
                          aria-label={`إزالة ${proj.name}`}
                          className="absolute top-2 end-2 z-10 w-11 h-11 rounded-xl bg-[#060D1A]/90 border border-white/25 text-white flex items-center justify-center cursor-pointer"
                        >
                          <X className="w-4 h-4" aria-hidden="true" />
                        </button>

                        <div className="absolute bottom-3 start-3 z-10">
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#060D1A]/90 border border-gold-primary/35 text-xs font-semibold text-gold-pale font-el-messiri">
                            <MapPin className="w-3.5 h-3.5 text-gold-primary shrink-0" aria-hidden="true" />
                            <span>{proj.location.district}، {proj.location.city}</span>
                          </span>
                        </div>
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between gap-3 text-start">
                        <div className="space-y-2">
                          <Link
                            href={`/projects/${proj.slug}`}
                            className="block pf-type-lead font-bold text-white hover:text-gold-light transition-colors leading-snug font-el-messiri"
                          >
                            {proj.name}
                          </Link>
                          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-200 font-el-messiri">
                            <span className="inline-flex items-center gap-1 tabular-nums">
                              <Layers className="w-3.5 h-3.5 text-gold-primary shrink-0" aria-hidden="true" />
                              <span>{proj.specs.totalUnits} وحدة</span>
                            </span>
                            <span className="inline-flex items-center gap-1 tabular-nums text-emerald-300 font-semibold">
                              <span>{proj.specs.availableUnits} متاحة</span>
                            </span>
                          </div>
                        </div>

                        <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                          <span className="pf-type-lead font-bold text-gold-light font-el-messiri tabular-nums">
                            {proj.priceRange.min > 0 ? <PriceDisplay amount={proj.priceRange.min} /> : 'عند التواصل'}
                          </span>
                          <Link
                            href={`/projects/${proj.slug}`}
                            className="h-11 pf-control rounded-xl btn-premium-glass text-sm font-bold inline-flex items-center gap-1 shrink-0 whitespace-nowrap font-el-messiri"
                          >
                            <span>المشروع</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}

                {activeItemsCount === 1 && (
                  <div className="bg-[#081427] border-2 border-dashed border-gold-primary/40 rounded-2xl p-6 flex flex-col items-center justify-center gap-3 text-center">
                    <span className="text-sm font-bold text-white font-el-messiri">
                      {activeTab === 'properties' ? 'أضف وحدة ثانية للمقارنة' : 'أضف مشروعاً ثانياً للمقارنة'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPickerOpen(true)}
                      className="h-11 pf-control rounded-full btn-premium-gold text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer font-el-messiri whitespace-nowrap"
                    >
                      <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>إضافة للمقارنة</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Razor-Slim Sticky 2-Up Column Reference Ribbon (stays inside top 25% header band) */}
              {mobileSlotIndices.length === 2 && (
                <div className="sticky top-[4.25rem] z-20 bg-[#060D1A] py-2 border-b border-gold-primary/25 shadow-[0_-96px_0_#060D1A,0_10px_24px_rgba(6,13,26,0.9)]">
                  <div className="grid grid-cols-2 gap-2 items-stretch">
                    {mobileSlotIndices.map((idx, pos) => {
                      const isProp = activeTab === 'properties';
                      const prop = isProp ? selectedProperties[idx] : null;
                      const proj = !isProp ? selectedProjects[idx] : null;
                      if (!prop && !proj) return null;
                      const title = prop ? prop.title : proj!.name;
                      const price = prop ? prop.pricing.price : proj!.priceRange.min;
                      const thumb = prop
                        ? prop.media.thumbnail || prop.media.images?.[0] || getPropertyFallbackImage(prop.type)
                        : proj!.media.hero || '/projects/amal-stars-showcase.webp';
                      return (
                        <div
                          key={`pin-${prop ? prop.slug : proj!.slug}`}
                          className="h-14 bg-[#081427] border border-gold-primary/40 rounded-xl px-2 flex items-center gap-2 min-w-0"
                        >
                          <div className="relative w-10 h-10 rounded-lg overflow-hidden bg-bg-deep shrink-0 border border-white/10">
                            <Image src={thumb} alt={title} fill sizes="40px" className="object-cover" />
                          </div>
                          <div className="min-w-0 flex-1 text-start">
                            <span className="block text-xs font-bold text-white truncate font-el-messiri leading-tight">
                              #{pos + 1} {title}
                            </span>
                            <span className="block text-xs font-bold text-gold-light font-el-messiri tabular-nums whitespace-nowrap leading-tight mt-1">
                              {price > 0 ? <PriceDisplay amount={price} /> : 'عند التواصل'}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Differences Empty Filter Hint on Mobile */}
              {onlyDifferences && filteredSections.length === 0 && (
                <div className="bg-[#081427] border border-gold-primary/30 rounded-2xl p-6 text-center">
                  <p className="text-base font-bold text-white font-el-messiri">
                    جميع المواصفات المقارنة متطابقة بين العناصر المختارة.
                  </p>
                </div>
              )}

              {/* Mobile Stacked Section Cards (Full-Width Label + 50/50 Split Values) */}
              {filteredSections.map((section) => (
                <section key={section.id} className="space-y-3">
                  <div className="flex items-center gap-2 px-1">
                    <span className="w-1.5 h-4 rounded-full bg-gold-primary shrink-0" aria-hidden="true" />
                    <h2 className="pf-type-h3 font-bold text-white font-el-messiri">{section.title}</h2>
                  </div>

                  <div className="space-y-3">
                    {section.rows.map((row) => (
                      <div
                        key={row.id}
                        className={`bg-[#081427] border rounded-2xl p-4 shadow-md ${
                          row.differs ? 'border-gold-primary/45' : 'border-white/15'
                        }`}
                      >
                        <div className="flex items-center justify-center gap-2 pb-3 mb-3 border-b border-white/10">
                          {row.differs && (
                            <span className="w-1.5 h-1.5 rounded-full bg-gold-primary shrink-0" aria-hidden="true" />
                          )}
                          <span className="text-xs font-bold text-gold-light font-el-messiri">
                            {row.label}
                          </span>
                        </div>

                        <div className={`grid ${mobileSlotIndices.length === 2 ? 'grid-cols-2' : 'grid-cols-1'} items-center`}>
                          {mobileSlotIndices.map((slotIdx, renderPos) => {
                            const cell = row.cells[slotIdx];
                            if (!cell) return null;
                            return (
                              <div
                                key={cell.slug}
                                className={`flex flex-col items-center justify-center text-center gap-1 text-base font-el-messiri min-w-0 px-2 ${
                                  renderPos === 1 ? 'border-s border-gold-primary/25' : ''
                                }`}
                              >
                                {cell.badge && (
                                  <span className="inline-block px-2 py-1 rounded-full bg-[#137347] text-white text-xs font-bold leading-none">
                                    {cell.badge}
                                  </span>
                                )}
                                <div className="min-w-0 break-words">{cell.content}</div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              ))}

              {/* Mobile Decision & Conversion CTAs (50/50 Side-by-Side, Zero Clipping) */}
              <section className="space-y-3 pt-2">
                <div className="flex items-center gap-2 px-1">
                  <span className="w-1.5 h-4 rounded-full bg-gold-primary shrink-0" aria-hidden="true" />
                  <h2 className="pf-type-h3 font-bold text-white font-el-messiri">اتخاذ القرار</h2>
                </div>

                <div className={`grid ${mobileSlotIndices.length === 2 ? 'grid-cols-2' : 'grid-cols-1'} gap-3`}>
                  {mobileSlotIndices.map((slotIdx) => {
                    if (activeTab === 'properties') {
                      const prop = selectedProperties[slotIdx];
                      if (!prop) return null;
                      const waUrl = buildWhatsAppUrl(
                        `السلام عليكم، قارنت عبر الموقع وأرغب في الاستفسار عن: ${prop.title} (${formatNumberAr(prop.pricing.price)} ر.س).`
                      );
                      return (
                        <div
                          key={prop.slug}
                          className="bg-[#081427] border border-gold-primary/35 rounded-2xl p-3 flex flex-col gap-2 min-w-0"
                        >
                          <span className="block text-xs font-bold text-gold-light text-center line-clamp-1 font-el-messiri mb-1">
                            {prop.title}
                          </span>
                          <Link
                            href={`/property/${prop.slug}`}
                            className="w-full h-11 pf-control text-sm font-bold btn-premium-gold rounded-xl flex items-center justify-center gap-1 font-el-messiri whitespace-nowrap"
                          >
                            <span>التفاصيل</span>
                            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          </Link>
                          <button
                            type="button"
                            onClick={openInquiry}
                            className="w-full h-11 pf-control text-sm font-bold btn-premium-glass rounded-xl flex items-center justify-center gap-1 cursor-pointer font-el-messiri whitespace-nowrap"
                          >
                            <Phone className="w-3.5 h-3.5 text-gold-primary shrink-0" aria-hidden="true" />
                            <span>معاينة</span>
                          </button>
                          <a
                            href={waUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full h-11 pf-control text-sm font-bold bg-[#137347] hover:bg-[#0F5D39] text-white rounded-xl flex items-center justify-center gap-1 transition-colors font-el-messiri whitespace-nowrap"
                          >
                            <WhatsAppIcon className="w-3.5 h-3.5" />
                            <span>واتساب</span>
                          </a>
                        </div>
                      );
                    }

                    const proj = selectedProjects[slotIdx];
                    if (!proj) return null;
                    const waUrl = buildWhatsAppUrl(
                      `السلام عليكم، قارنت عبر الموقع وأرغب في الاستفسار عن مشروع: ${proj.name}.`
                    );
                    return (
                      <div
                        key={proj.slug}
                        className="bg-[#081427] border border-gold-primary/35 rounded-2xl p-3 flex flex-col gap-2 min-w-0"
                      >
                        <span className="block text-xs font-bold text-gold-light text-center line-clamp-1 font-el-messiri mb-1">
                          {proj.name}
                        </span>
                        <Link
                          href={`/projects/${proj.slug}`}
                          className="w-full h-11 pf-control text-sm font-bold btn-premium-gold rounded-xl flex items-center justify-center gap-1 font-el-messiri whitespace-nowrap"
                        >
                          <span>المشروع</span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </Link>
                        <button
                          type="button"
                          onClick={openInquiry}
                          className="w-full h-11 pf-control text-sm font-bold btn-premium-glass rounded-xl flex items-center justify-center gap-1 cursor-pointer font-el-messiri whitespace-nowrap"
                        >
                          <Phone className="w-3.5 h-3.5 text-gold-primary shrink-0" aria-hidden="true" />
                          <span>معاينة</span>
                        </button>
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full h-11 pf-control text-sm font-bold bg-[#137347] hover:bg-[#0F5D39] text-white rounded-xl flex items-center justify-center gap-1 transition-colors font-el-messiri whitespace-nowrap"
                        >
                          <WhatsAppIcon className="w-3.5 h-3.5" />
                          <span>واتساب</span>
                        </a>
                      </div>
                    );
                  })}
                </div>
              </section>
            </div>
          </>
        )}
      </div>

      {/* Searchable Item Picker Modal */}
      <ComparePickerModal
        isOpen={pickerOpen}
        onClose={() => setPickerOpen(false)}
        type={activeTab}
        allProperties={allProperties}
        allProjects={allProjects}
        selectedSlugs={activeTab === 'properties' ? propertySlugs : projectSlugs}
        onToggleProperty={handleToggleProperty}
        onToggleProject={handleToggleProject}
      />
    </main>
  );
}
