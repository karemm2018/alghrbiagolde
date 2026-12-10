// src/app/(website)/projects/[slug]/page.tsx
export const revalidate = 60;

import React from 'react';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import type { Metadata } from 'next';
import { buildWhatsAppUrl } from '@/lib/contact';
import { resolveProjectBrochure } from '@/lib/brochures';
import { getPublishedCatalog, getPublishedProjectBySlug } from '@/lib/catalog';
import { buildProjectDetailMetadata } from '@/lib/seo';
import { buildProjectListingSchema, buildBreadcrumbSchema } from '@/lib/schema';
import JsonLd from '@/components/seo/JsonLd';
import MediaGallery from '@/components/ui/MediaGallery';
import { ProjectSidebarInquiry } from '@/components/property/ProjectActions';
import CompareToggleButton from '@/components/compare/CompareToggleButton';
import UnitsCarousel from '@/components/property/UnitsCarousel';
import FloorPlansSection from '@/components/property/FloorPlansSection';
import LazyGoogleMap from '@/components/ui/LazyGoogleMap';
import { PriceDisplay } from '@/components/ui/SaudiRiyal';
import type { Project } from '@/lib/mockData';
import {
  Building2,
  MapPin,
  Calendar,
  LayoutGrid,
  Download,
  ChevronLeft,
  Award,
  ShieldCheck,
  Info,
  Tag,
  Map,
} from 'lucide-react';

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

const PROJECT_STATUS_MAP: Record<Project['status'], { label: string; className: string }> = {
  completed: {
    label: 'جاهز للتسليم',
    className: 'bg-status-available/20 text-emerald-300 border-emerald-400/35',
  },
  under_construction: {
    label: 'تحت الإنشاء',
    className: 'bg-status-reserved/20 text-amber-300 border-amber-400/35',
  },
  upcoming: {
    label: 'قريباً',
    className: 'bg-status-soon/20 text-sky-300 border-sky-400/35',
  },
};

/**
 * T32 (Group 7): Declared deterministic header chip specification for Project Detail pages.
 * Every chip reads strictly from its record field (never hardcoded), never includes project name or location,
 * and omits empty values cleanly so ordering is always identical.
 */
interface HeaderChipSpec {
  id: string;
  getChip: (project: Project) => { label: string; className: string } | null;
}

const PROJECT_HEADER_CHIPS: ReadonlyArray<HeaderChipSpec> = [
  {
    id: 'status',
    getChip: (project) => {
      const entry = PROJECT_STATUS_MAP[project.status];
      return entry ? { label: entry.label, className: entry.className } : null;
    },
  },
  {
    id: 'completionDate',
    getChip: (project) => {
      const dateVal = (project.specs.completionDate || '').trim();
      const statusLabel = PROJECT_STATUS_MAP[project.status]?.label;
      if (!dateVal || dateVal === statusLabel) return null;
      return {
        label: `التسليم: ${dateVal}`,
        className: 'bg-gold-primary/10 text-gold-light border-gold-primary/20',
      };
    },
  },
];

function formatProjectInventoryDisplay(project: Project): {
  totalLabel: string;
  availableLabel: string;
} {
  const published = project.specs.publishedUnits ?? project.specs.totalUnits;
  const available = project.specs.availableUnits;
  const declaredTotal = project.specs.declaredTotalUnits;
  const declaredAvail = project.specs.declaredAvailableUnits;

  const totalLabel =
    declaredTotal && declaredTotal > published && published > 0
      ? `${published} معروضة من ${declaredTotal}`
      : `${published} وحدة`;

  const availableLabel =
    declaredAvail && declaredAvail > available && available > 0
      ? `${available} معروضة من ${declaredAvail}`
      : `${available} وحدة`;

  return { totalLabel, availableLabel };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { project, redirectToSlug } = await getPublishedProjectBySlug(slug);
  if (redirectToSlug) {
    const redirected = await getPublishedProjectBySlug(redirectToSlug);
    if (redirected.project) return buildProjectDetailMetadata(redirected.project);
  }
  if (!project) {
    return {
      title: 'المشروع غير موجود',
    };
  }
  return buildProjectDetailMetadata(project);
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const { project, units: associatedProperties, redirectToSlug } = await getPublishedProjectBySlug(slug);

  if (redirectToSlug) {
    permanentRedirect(`/projects/${redirectToSlug}`);
  }

  if (!project) {
    notFound();
  }

  const galleryImages =
    project.media.gallery && project.media.gallery.length > 0
      ? [project.media.hero, ...project.media.gallery]
      : [
          project.media.hero || '/properties/apartment.webp',
          '/properties/villa.webp',
          '/properties/penthouse.webp',
          '/properties/apartment.webp',
        ];

  const brochure = resolveProjectBrochure(project);
  const { totalLabel, availableLabel } = formatProjectInventoryDisplay(project);

  const renderedHeaderChips = PROJECT_HEADER_CHIPS.map((spec) => ({
    id: spec.id,
    chip: spec.getChip(project),
  })).filter((item): item is { id: string; chip: { label: string; className: string } } => Boolean(item.chip));

  const locationLine = [
    project.location.district ? `حي ${project.location.district}` : '',
    project.location.city,
    'المملكة العربية السعودية',
  ]
    .filter(Boolean)
    .join('، ');

  const whatsappLink = buildWhatsAppUrl(
    `السلام عليكم، أرغب في الاستفسار عن تفاصيل مشروع: ${project.name}`
  );

  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(
    `${project.name}، حي ${project.location.district}، ${project.location.city}`
  )}&z=15&output=embed`;

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'الرئيسية', path: '/' },
    { name: 'مشاريعنا', path: '/projects' },
    { name: project.name, path: `/projects/${project.slug}` },
  ]);

  const projectSchema = buildProjectListingSchema(project, associatedProperties);

  return (
    <main
      className="min-h-screen bg-gradient-to-b from-[#0A1628] via-[#0E203D] to-[#0A1628] glass-section-ambient-dark pt-20 pb-20 relative overflow-x-clip text-start"
      dir="rtl"
      data-pf-full-bleed
    >
      <JsonLd data={[projectSchema, breadcrumbSchema]} />

      {/* Background Ambience */}
      <div className="absolute top-[-5%] start-[-10%] w-[50vw] h-[50vw] bg-gradient-to-br from-gold-primary/20 via-[#102A4E]/30 to-transparent rounded-full blur-[140px] pointer-events-none -z-10 opacity-90" />
      <div className="absolute top-[20%] end-[-10%] w-[45vw] h-[45vw] bg-gradient-to-tl from-gold-primary/12 via-[#102A4E]/25 to-transparent rounded-full blur-[130px] pointer-events-none -z-10 opacity-80" />
      <div className="absolute bottom-[10%] start-[10%] w-[40vw] h-[40vw] bg-gradient-to-tr from-[#0F2342]/40 via-gold-primary/5 to-transparent rounded-full blur-[150px] pointer-events-none -z-10 opacity-70" />

      <div className="w-full px-4 sm:px-6 lg:px-0 pt-16 lg:pt-20 lg:w-[var(--pf-framed-width)] mx-auto space-y-8">
        {/* 1. Breadcrumbs (Hierarchy only: Home -> Projects; H1 carries the project name once) */}
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-text-muted justify-start">
            <li>
              <Link href="/" className="hover:text-gold-primary transition-colors">
                الرئيسية
              </Link>
            </li>
            <ChevronLeft className="w-3.5 h-3.5 text-text-subtle shrink-0" />
            <li>
              <Link href="/projects" className="hover:text-gold-primary transition-colors">
                مشاريعنا
              </Link>
            </li>
          </ol>
        </nav>

        {/* 2. Title & Declared Attribute Chips Row (T32) */}
        <section className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/10 pb-6">
          <div>
            {renderedHeaderChips.length > 0 && (
              <div style={{ '--pf-delay': '0ms' } as React.CSSProperties} className="pf-hero-rise flex flex-wrap items-center gap-2 mb-3">
                {renderedHeaderChips.map(({ id, chip }) => (
                  <span
                    key={id}
                    className={`inline-flex items-center justify-center h-8 px-4 text-xs font-bold leading-none border rounded-full font-el-messiri whitespace-nowrap ${chip.className}`}
                  >
                    {chip.label}
                  </span>
                ))}
              </div>
            )}
            <h1 style={{ '--pf-delay': '120ms' } as React.CSSProperties} className="pf-hero-rise pf-type-h1 font-bold text-white font-el-messiri">
              {project.name}
            </h1>
            {locationLine && (
              <div style={{ '--pf-delay': '200ms' } as React.CSSProperties} className="pf-hero-rise flex items-center gap-2 mt-2 text-base text-text-muted">
                <MapPin className="w-4 h-4 text-gold-primary shrink-0" />
                <span>{locationLine}</span>
              </div>
            )}
          </div>

          <div style={{ '--pf-delay': '240ms' } as React.CSSProperties} className="pf-hero-rise flex flex-wrap items-center gap-3">
            <CompareToggleButton
              type="projects"
              variant="pill"
              item={{
                slug: project.slug,
                title: project.name,
                thumbnail: project.media.hero || '/projects/amal-stars-showcase.webp',
                subtitle: project.location.district,
              }}
              className="h-11 px-4"
            />
            <a
              href={brochure.href}
              target={brochure.external ? '_blank' : undefined}
              rel={brochure.external ? 'noopener noreferrer' : undefined}
              download={brochure.downloadName}
              className="py-3 px-6 text-sm font-bold btn-premium-gold flex items-center justify-center gap-2 cursor-pointer font-el-messiri"
            >
              <Download className="w-4 h-4" />
              <span>{brochure.isPdf ? 'تحميل البروفايل (PDF)' : 'طلب البروفايل عبر واتساب'}</span>
            </a>
          </div>
        </section>

        {/* 3. Media Gallery (Full Width) */}
        <div data-pf-reveal="scale-up" className="w-full">
          <MediaGallery images={galleryImages} videos={project.media.videos} title={project.name} />
        </div>

        <FloorPlansSection plans={project.media.floorPlans || []} title="مخططات المشروع" name={project.name} />

        {/* 4. Split Layout Section: Pricing & Inquiry (Right) vs Map (Left) - Equal Height */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Right side: Price Range and Inquiry stacked */}
          <div className="flex flex-col gap-6 justify-between h-full">
            {/* Price Range Panel (T2, T3 — derived strictly from published units) */}
            <section data-pf-reveal="up" className="glass-card-elevated rounded-2xl p-6 sm:p-8 relative overflow-hidden flex-1 flex flex-col justify-center">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-gold-deep via-gold-primary to-gold-deep"></div>

              <span className="text-xs text-text-muted block mb-1">نطاق أسعار وحدات المشروع السكنية</span>
              <h2 className="pf-type-h2 font-bold text-gold-primary font-el-messiri leading-tight">
                {project.priceRange.min > 0 ? (
                  <>
                    <span className="font-el-messiri text-xs block text-text-secondary font-normal mb-1">تبدأ من:</span>
                    <span className="font-el-messiri pf-type-h2 font-bold">
                      <PriceDisplay amount={project.priceRange.min} />
                    </span>
                    {project.priceRange.max > project.priceRange.min && (
                      <>
                        <span className="mx-2 text-text-muted text-sm font-normal">إلى</span>
                        <span className="font-el-messiri pf-type-h2 font-bold block mt-1">
                          <PriceDisplay amount={project.priceRange.max} />
                        </span>
                      </>
                    )}
                  </>
                ) : (
                  <span className="font-el-messiri pf-type-h2 font-bold">عند التواصل</span>
                )}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-white/10 pt-6 mt-4 text-xs text-text-secondary">
                <div>
                  <span className="text-xs text-text-muted block mb-1">نوع الاستثمار</span>
                  <span className="font-bold text-white">تملك سكني فاخر</span>
                </div>
                <div>
                  <span className="text-xs text-text-muted block mb-1">الدفعة الأولى</span>
                  <span className="font-bold text-emerald-300">متاحة وميسرة</span>
                </div>
              </div>
            </section>

            {/* Quick Contact Box */}
            <section data-pf-reveal="up" style={{ '--pf-delay': '100ms' } as React.CSSProperties} className="glass-card rounded-2xl p-6 sm:p-8 flex-1 flex flex-col justify-center">
              <h3 className="text-sm sm:text-base font-bold text-white mb-4 font-el-messiri">استفسر عن المشروع</h3>
              <ProjectSidebarInquiry whatsappLink={whatsappLink} />
            </section>
          </div>

          {/* Left side: Lazy-loaded Google Map (T24) */}
          <section data-pf-reveal="up" style={{ '--pf-delay': '160ms' } as React.CSSProperties} className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between h-full min-h-[21.875rem]">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <h2 className="pf-type-h3 font-bold text-white font-el-messiri flex items-center gap-2">
                  <Map className="w-5 h-5 text-gold-primary" />
                  <span>موقع المشروع</span>
                </h2>
                <p className="text-base text-text-muted mt-1">
                  المملكة العربية السعودية، مدينة {project.location.city}، حي {project.location.district}
                </p>
              </div>
            </div>

            <LazyGoogleMap
              src={mapSrc}
              title={project.name}
              badgeText="ضمانات تشطيب كاملة متوافقة كلياً"
              fallbackLabel={`حي ${project.location.district}، ${project.location.city}`}
            />
          </section>
        </div>

        {/* 5. Project Highlights / Specifications Panel (Full Width — T3 honest inventory) */}
        <section data-pf-reveal="up" className="glass-card rounded-2xl p-6 sm:p-8">
          <h2 className="pf-type-h3 font-bold text-white mb-6 font-el-messiri flex items-center gap-2">
            <Award className="w-5 h-5 text-gold-primary" />
            <span>مميزات ومواصفات المجمع السكني</span>
          </h2>

          <div data-pf-stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-center">
            <div data-pf-item style={{ '--pf-i': 0 } as React.CSSProperties} className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col items-center hover:border-gold-primary/40 transition-colors">
              <Building2 className="w-6 h-6 text-gold-primary mb-2" />
              <span className="text-xs text-text-muted mb-1">الوحدات المعروضة</span>
              <span className="text-base font-bold text-white font-el-messiri">{totalLabel}</span>
            </div>
            <div data-pf-item style={{ '--pf-i': 1 } as React.CSSProperties} className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col items-center hover:border-gold-primary/40 transition-colors">
              <LayoutGrid className="w-6 h-6 text-gold-primary mb-2" />
              <span className="text-xs text-text-muted mb-1">الوحدات المتاحة</span>
              <span className="text-base font-bold text-gold-light font-el-messiri">{availableLabel}</span>
            </div>
            <div data-pf-item style={{ '--pf-i': 2 } as React.CSSProperties} className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col items-center hover:border-gold-primary/40 transition-colors">
              <Calendar className="w-6 h-6 text-gold-primary mb-2" />
              <span className="text-xs text-text-muted mb-1">تاريخ الاستلام</span>
              <span className="text-base font-bold text-white">{project.specs.completionDate || 'قريباً'}</span>
            </div>
            <div data-pf-item style={{ '--pf-i': 3 } as React.CSSProperties} className="p-4 rounded-xl bg-white/[0.03] border border-white/10 flex flex-col items-center hover:border-gold-primary/40 transition-colors">
              <Tag className="w-6 h-6 text-gold-primary mb-2" />
              <span className="text-xs text-text-muted mb-1">الحد الأدنى للسعر</span>
              <span className="text-base font-bold text-gold-light font-el-messiri">
                {project.priceRange.min > 0 ? <PriceDisplay amount={project.priceRange.min} /> : 'عند التواصل'}
              </span>
            </div>
          </div>
        </section>

        {/* 6. Description & Amenities Split Grid */}
        <div data-pf-stagger className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          <div data-pf-item style={{ '--pf-i': 0 } as React.CSSProperties} className="lg:col-span-2 h-full">
            <section className="glass-card rounded-2xl p-6 sm:p-8 h-full">
              <h2 className="pf-type-h3 font-bold text-white mb-4 font-el-messiri">عن المشروع</h2>
              <p className="text-base text-text-secondary leading-relaxed max-w-[28rem] font-el-messiri text-start whitespace-pre-line">
                {project.description}
              </p>
            </section>
          </div>

          <section data-pf-item style={{ '--pf-i': 1 } as React.CSSProperties} className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col justify-between h-full">
            <div>
              <h3 className="text-base font-bold text-white font-el-messiri flex items-center gap-2 mb-6">
                <ShieldCheck className="w-5 h-5 text-gold-primary shrink-0" />
                <span>امتيازات وضمانات المطور</span>
              </h3>
              <ul className="space-y-4 text-base text-text-secondary list-disc list-inside ps-2 leading-relaxed">
                <li>هيكل إنشائي خرساني بضمانات تصل إلى 15 سنة.</li>
                <li>كود أمني ذكي للمجمع بالكامل على مدار 24 ساعة.</li>
                <li>توزيع حدائق ومسطحات خضراء داخلية بالمشروع.</li>
                <li>مواقف سيارات خاصة وسفلية آمنة ومظللة.</li>
              </ul>
            </div>
          </section>
        </div>

        {/* 7. Associated Properties List (T4, T22 — strictly units where project_id === project.id) */}
        <section className="border-t border-white/10 pt-16">
          <div data-pf-reveal="up" className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h2 className="pf-type-h2 font-bold text-white font-el-messiri">
                وحدات سكنية متاحة في <span className="text-gold-primary">{project.name}</span>
              </h2>
              <p className="text-base text-text-muted mt-1">
                تصفح الشقق والملحقات المتوفرة للبيع الفوري في هذا المجمع
              </p>
            </div>

            <Link
              href={`/properties?project=${project.slug}`}
              prefetch={false}
              className="px-6 py-3 text-sm font-bold btn-premium-glass rounded-xl transition-all text-center self-start sm:self-center"
            >
              عرض كافة الوحدات
            </Link>
          </div>

          {associatedProperties.length > 0 ? (
            <UnitsCarousel properties={associatedProperties} />
          ) : (
            <div data-pf-reveal="up" className="p-12 rounded-2xl glass-card text-center flex flex-col items-center justify-center max-w-2xl mx-auto">
              <Info className="w-10 h-10 text-gold-primary mb-3" />
              <h3 className="text-base font-bold text-white mb-1">لا توجد وحدات سكنية معروضة حالياً</h3>
              <p className="text-xs text-text-muted">
                تم بيع كافة وحدات هذا المشروع بالكامل أو يرجى التواصل معنا للاستعلام عن توافر وحدات غير معلنة.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export async function generateStaticParams() {
  try {
    const { projects } = await getPublishedCatalog();
    return projects.map((p) => ({ slug: p.slug }));
  } catch (e) {
    console.error('Error generating static params for projects:', e);
    return [];
  }
}
