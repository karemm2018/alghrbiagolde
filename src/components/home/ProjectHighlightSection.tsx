'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { MapPin, Download, ArrowLeft, Building2, Layers, Calendar, Tag, CheckCircle2, Compass } from 'lucide-react';
import { Project } from '@/lib/mockData';
import { PriceDisplay } from '@/components/ui/SaudiRiyal';
import { useSectionPreload } from '@/hooks/useSectionPreload';
import CompareToggleButton from '@/components/compare/CompareToggleButton';
import InteractiveMarqueeCarousel from '@/components/ui/InteractiveMarqueeCarousel';
import { resolveProjectBrochure } from '@/lib/brochures';

function formatProjectUnitsSummary(project: Project): string {
  const published = project.specs.publishedUnits ?? project.specs.availableUnits;
  const declared = project.specs.declaredAvailableUnits;
  if (declared && declared > published && published > 0) {
    return `${published} معروضة من ${declared}`;
  }
  return `${project.specs.availableUnits} وحدة`;
}

function FeaturedProjectCard({ project, preloadMedia }: { project: Project; preloadMedia: boolean }) {
  const brochure = resolveProjectBrochure(project);
  return (
    <div className="group relative w-full bg-[#081427]/88 backdrop-blur-xl rounded-2xl overflow-hidden border border-gold-primary/45 shadow-[0_18px_50px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.1)] hover:border-gold-primary/75 transition-all duration-500 mb-12">
      <div className="absolute top-0 start-0 w-full h-[3px] bg-gradient-to-r from-transparent via-gold-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20"></div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
        <div className="order-1 lg:order-2 lg:col-span-6 relative h-64 sm:h-80 md:h-[25rem] lg:h-auto min-h-[16.25rem] lg:min-h-[27.5rem] overflow-hidden bg-bg-deep">
          <div className="absolute inset-0 bg-gradient-to-t from-bg-deep/75 via-transparent to-transparent z-10 pointer-events-none"></div>

          <div className="absolute top-6 end-6 z-20 flex flex-wrap gap-2">
            <span className="px-4 py-2 text-xs font-bold text-bg-midnight bg-gold-primary border border-gold-primary rounded-full shadow-lg shadow-gold-primary/25 uppercase">
              مشروع مميز
            </span>
            <span className="px-4 py-2 text-xs font-bold text-white bg-slate-900/80 backdrop-blur-md border border-white/10 rounded-full">
              {project.status === 'completed' ? 'مشروع مكتمل' : project.status === 'under_construction' ? 'تحت الإنشاء' : 'قريباً'}
            </span>
          </div>

          {preloadMedia && (
            <Image
              src={project.media.hero || "/projects/amal-stars-showcase.webp"}
              alt={project.name}
              fill
              loading="eager"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-[8000ms] ease-luxury group-hover:scale-108"
            />
          )}
        </div>

        <div className="order-2 lg:order-1 lg:col-span-6 p-6 flex flex-col justify-between text-start">
          <div>
            <div className="flex items-center gap-2 mb-3 text-xs font-semibold text-gold-primary font-el-messiri">
              <Building2 className="w-4 h-4 text-gold-primary shrink-0" aria-hidden="true" />
              <span>{project.tagline}</span>
            </div>

            <Link href={`/projects/${project.slug}`}>
              <h3 className="pf-type-h3 font-bold text-text-primary mb-4 leading-snug font-el-messiri group-hover:text-gold-primary transition-colors duration-300">
                {project.name}
              </h3>
            </Link>

            <div className="flex items-center gap-2 text-xs sm:text-sm text-text-secondary mb-6">
              <MapPin className="w-4 h-4 text-gold-primary shrink-0" />
              <span>{project.location.district}، {project.location.city}</span>
            </div>

            <p className="pf-type-caption text-text-secondary leading-relaxed mb-6 max-w-[27rem] line-clamp-2 text-start">
              {project.description}
            </p>

            <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:gap-4 p-4 rounded-xl bg-white/[0.03] border border-white/10 mb-6 text-xs text-text-secondary">
              <div className="min-w-0">
                <span className="block text-text-muted mb-1 text-xs">تاريخ التسليم</span>
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-gold-primary shrink-0" aria-hidden="true" />
                  <span className="font-bold text-text-primary font-el-messiri tabular-nums text-xs sm:text-sm truncate">{project.specs.completionDate}</span>
                </div>
              </div>
              <div className="min-w-0">
                <span className="block text-text-muted mb-1 text-xs">إجمالي الوحدات المعروضة</span>
                <div className="flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-gold-primary shrink-0" aria-hidden="true" />
                  <span className="font-bold text-text-primary font-el-messiri tabular-nums text-xs sm:text-sm truncate">{project.specs.totalUnits} وحدة</span>
                </div>
              </div>
              <div className="min-w-0">
                <span className="block text-text-muted mb-1 text-xs">نطاق الأسعار</span>
                <div className="flex items-center gap-2">
                  <Tag className="w-3.5 h-3.5 text-gold-primary shrink-0" aria-hidden="true" />
                  <span className="font-bold text-gold-primary font-el-messiri tabular-nums text-xs sm:text-sm inline-flex items-center gap-1 flex-wrap">
                    {project.priceRange.min > 0 ? (
                      <>
                        <span>تبدأ من</span>
                        <PriceDisplay amount={project.priceRange.min} />
                      </>
                    ) : (
                      <span>عند التواصل</span>
                    )}
                  </span>
                </div>
              </div>
              <div className="min-w-0">
                <span className="block text-text-muted mb-1 text-xs">الوحدات المتاحة</span>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300 shrink-0" aria-hidden="true" />
                  <span className="font-bold text-emerald-300 font-el-messiri tabular-nums text-xs sm:text-sm truncate">{formatProjectUnitsSummary(project)}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col min-[720px]:flex-row min-[720px]:items-center gap-3 pt-2 w-full">
            <a
              href={brochure.href}
              target={brochure.external ? "_blank" : undefined}
              rel={brochure.external ? "noopener noreferrer" : undefined}
              download={brochure.isPdf && !brochure.external ? brochure.downloadName : undefined}
              className="w-full min-[720px]:w-auto min-[720px]:flex-1 h-11 pf-control text-sm font-bold btn-premium-gold flex items-center justify-center text-center gap-2 leading-tight cursor-pointer font-el-messiri rounded-full whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{brochure.isPdf ? 'تحميل البروفايل (PDF)' : 'اطلب البروفايل عبر واتساب'}</span>
            </a>

            <div className="flex items-center gap-3 w-full min-[720px]:w-auto min-[720px]:flex-1">
              <Link
                href={`/projects/${project.slug}`}
                prefetch={false}
                className="flex-1 h-11 pf-control text-sm font-bold btn-premium-glass flex items-center justify-center text-center gap-2 leading-tight cursor-pointer font-el-messiri rounded-full whitespace-nowrap"
              >
                <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>استعرض المشروع</span>
              </Link>
              <CompareToggleButton
                type="projects"
                variant="icon"
                item={{
                  slug: project.slug,
                  title: project.name,
                  thumbnail: project.media.hero || '/projects/amal-stars-showcase.webp',
                  subtitle: project.location.district,
                }}
                className="rounded-full shrink-0"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SimplifiedProjectCard({ project, preloadMedia }: { project: Project; preloadMedia: boolean }) {
  const brochure = resolveProjectBrochure(project);
  return (
    <div className="group relative flex flex-col h-full bg-[#081427]/85 backdrop-blur-md rounded-2xl overflow-hidden border border-gold-primary/25 shadow-[0_12px_32px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-500 hover:border-gold-primary/55 hover:bg-[#0B1B34]/90 hover:-translate-y-1 w-[17.5rem] sm:w-[17.8125rem] md:w-[19.375rem] shrink-0">
      <div className="absolute top-0 start-0 w-full h-[2px] bg-gradient-to-r from-transparent via-gold-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20"></div>

      <div className="relative aspect-[16/10] overflow-hidden bg-bg-deep">
        <div className="absolute inset-0 bg-gradient-to-t from-bg-deep/50 to-transparent z-10 pointer-events-none"></div>
        {preloadMedia && (
          <Image
            src={project.media.hero || "/projects/amal-stars-showcase.webp"}
            alt={project.name}
            fill
            loading="eager"
            sizes="(max-width: 768px) 280px, 310px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <div className="absolute top-3 end-3 z-20">
          <span className="px-3 py-1 text-xs font-bold text-bg-midnight bg-gold-primary rounded font-el-messiri">
            {project.status === 'completed' ? 'مكتمل' : project.status === 'under_construction' ? 'تحت الإنشاء' : 'قريباً'}
          </span>
        </div>
      </div>

      <div className="p-4 sm:p-6 flex flex-col flex-1 text-start">
        <div className="flex items-center justify-between gap-2 mb-2 min-w-0">
          <Link href={`/projects/${project.slug}`} prefetch={false} className="flex items-center gap-2 group/title min-w-0 flex-1">
            <Building2 className="w-4 h-4 text-gold-primary shrink-0" aria-hidden="true" />
            <h4 className="text-base font-bold text-text-primary line-clamp-1 group-hover:text-gold-light transition-colors duration-300 font-el-messiri">
              {project.name}
            </h4>
          </Link>
          <a
            href={brochure.href}
            target={brochure.external ? "_blank" : undefined}
            rel={brochure.external ? "noopener noreferrer" : undefined}
            download={brochure.isPdf && !brochure.external ? brochure.downloadName : undefined}
            title={brochure.isPdf ? 'تحميل البروفايل PDF' : 'اطلب البروفايل عبر واتساب'}
            aria-label={brochure.isPdf ? `تحميل بروفايل ${project.name} PDF` : `طلب بروفايل ${project.name} عبر واتساب`}
            className="w-9 h-9 rounded-full bg-white/5 hover:bg-gold-primary/10 border border-white/15 hover:border-gold-primary/50 text-text-secondary hover:text-gold-primary transition-all cursor-pointer flex items-center justify-center shrink-0"
          >
            <Download className="w-4 h-4" />
          </a>
        </div>

        <div className="flex items-center gap-2 text-base text-text-muted mb-3 font-el-messiri">
          <MapPin className="w-3.5 h-3.5 text-gold-primary shrink-0" />
          <span className="line-clamp-1">{project.location.district}، {project.location.city}</span>
        </div>

        <div className="grid grid-cols-2 items-center text-base text-text-secondary border-t border-white/5 pt-3 mb-4 font-el-messiri">
          <span className="flex items-center justify-center gap-2 font-semibold text-center px-1 min-w-0">
            <Layers className="w-3.5 h-3.5 text-gold-primary shrink-0" aria-hidden="true" />
            <span className="truncate">{project.specs.totalUnits} وحدة</span>
          </span>
          <span className="flex items-center justify-center gap-2 font-el-messiri tabular-nums text-center px-1 min-w-0 border-s border-white/15">
            <Calendar className="w-3.5 h-3.5 text-gold-primary shrink-0" aria-hidden="true" />
            <span className="truncate">{project.specs.completionDate}</span>
          </span>
        </div>

        <div className="mt-auto pt-2 border-t border-white/5 flex items-center justify-between gap-2 min-w-0">
          <div className="min-w-0">
            <p className="text-xs text-text-muted font-el-messiri whitespace-nowrap">يبدأ من</p>
            <p className="text-xs sm:text-sm font-bold text-gold-primary font-el-messiri tabular-nums whitespace-nowrap">
              {project.priceRange.min > 0 ? <PriceDisplay amount={project.priceRange.min} /> : 'عند التواصل'}
            </p>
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
              className="py-2 px-5 min-w-[5.75rem] h-10 text-sm font-bold btn-premium-gold flex items-center justify-center gap-2 cursor-pointer font-el-messiri text-center whitespace-nowrap"
            >
              <span>استعرض</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ProjectHighlightSectionProps {
  projects: Project[];
}

export default function ProjectHighlightSection({ projects }: ProjectHighlightSectionProps) {
  const { ref: preloadRef, shouldLoad: preloadMedia } = useSectionPreload<HTMLElement>();
  const [projectsViewMode, setProjectsViewMode] = useState<'grid' | 'table'>('grid');
  const projectsTableRef = useRef<HTMLDivElement>(null);

  const featuredProject = useMemo(() => {
    return projects.find(p => p.featured) || projects[0];
  }, [projects]);

  const carouselProjects = useMemo(() => {
    if (!featuredProject) return [];
    return projects.filter(p => p.id !== featuredProject.id);
  }, [projects, featuredProject]);

  const getProjectMarqueeSequence = (items: Project[]) => {
    if (items.length === 0) return [];
    let repeated = [...items];
    while (repeated.length < 12) {
      repeated = [...repeated, ...items];
    }
    return repeated;
  };

  useEffect(() => {
    if (projectsViewMode === 'table' && projectsTableRef.current) {
      const el = projectsTableRef.current;
      el.scrollLeft = el.scrollWidth;
      const timer = setTimeout(() => {
        el.scrollLeft = el.scrollWidth;
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [projectsViewMode]);

  return (
    <section ref={preloadRef} id="projects-section" data-pf-full-bleed className="bg-gradient-to-b from-bg-deep via-bg-navy to-bg-deep border-y border-border-gold/15 py-20">
      <div className="w-full px-6 sm:px-8 lg:px-0 lg:w-[var(--pf-framed-width)] mx-auto">
        <ScrollReveal className="text-center mb-12 sm:mb-16">
          <span className="block text-xs font-semibold text-gold-primary uppercase">مشاريعنا العقارية الكبرى</span>
          <h2 className="pf-type-h2 font-bold text-text-primary mt-1 liquid-gold-heading">مجتمعات سكنية متكاملة</h2>

          <div className="flex justify-center mt-6">
            <div className="flex items-center bg-bg-royal/40 border border-border-gold/15 rounded-lg p-1 shrink-0">
              <button
                type="button"
                onClick={() => setProjectsViewMode('grid')}
                className={`px-4 py-2 rounded-md transition-all duration-300 cursor-pointer text-sm font-semibold font-el-messiri min-h-[2.75rem] flex items-center ${
                  projectsViewMode === 'grid'
                    ? 'bg-gold-primary text-bg-midnight font-bold shadow-md shadow-gold-primary/10'
                    : 'text-text-muted hover:text-white'
                }`}
              >
                كروت العرض
              </button>
              <button
                type="button"
                onClick={() => setProjectsViewMode('table')}
                className={`px-4 py-2 rounded-md transition-all duration-300 cursor-pointer text-sm font-semibold font-el-messiri min-h-[2.75rem] flex items-center ${
                  projectsViewMode === 'table'
                    ? 'bg-gold-primary text-bg-midnight font-bold shadow-md shadow-gold-primary/10'
                    : 'text-text-muted hover:text-white'
                }`}
              >
                جدول التفاصيل
              </button>
            </div>
          </div>
        </ScrollReveal>

        {projectsViewMode === 'table' ? (
          <div ref={projectsTableRef} className="custom-table-wrapper w-full max-h-[60vh] overflow-auto rounded-2xl border-2 border-gold-primary/50 bg-[#0F2342]/90 backdrop-blur-xl shadow-2xl mb-12" dir="rtl">
            <table className="w-full min-w-[59.375rem] text-start text-xs sm:text-sm table-auto border-collapse" dir="rtl">
              <thead className="sticky top-0 z-20 shadow-md">
                <tr className="border-b border-border-gold/30 text-gold-primary font-el-messiri bg-[#18325C]">
                  <th className="py-4 px-4 font-bold whitespace-nowrap border-x border-border-gold/15 text-start bg-[#18325C]">الصورة</th>
                  <th className="py-4 px-4 font-bold whitespace-nowrap border-x border-border-gold/15 text-start bg-[#18325C]">اسم المشروع</th>
                  <th className="py-4 px-4 font-bold whitespace-nowrap border-x border-border-gold/15 text-start bg-[#18325C]">الموقع</th>
                  <th className="py-4 px-4 font-bold whitespace-nowrap border-x border-border-gold/15 text-start bg-[#18325C]">إجمالي الوحدات</th>
                  <th className="py-4 px-4 font-bold whitespace-nowrap border-x border-border-gold/15 text-start bg-[#18325C]">الوحدات المتاحة</th>
                  <th className="py-4 px-4 font-bold whitespace-nowrap border-x border-border-gold/15 text-start bg-[#18325C]">نطاق الأسعار</th>
                  <th className="py-4 px-4 font-bold whitespace-nowrap text-center border-x border-border-gold/15 bg-[#18325C]">التفاصيل</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-gold/15 text-white bg-[#0F2342]/40">
                {projects.map((project) => (
                  <tr key={project.id} className="odd:bg-[#0F2342]/40 even:bg-[#142B4E]/60 hover:bg-gold-primary/[0.08] transition-colors duration-150 border-b border-border-gold/10">
                    <td className="py-3 px-4 border-x border-border-gold/10 text-start">
                      <div className="relative w-14 h-10 rounded-lg overflow-hidden border border-border-gold/20 shadow-sm shrink-0">
                        <Image src={project.media.hero} alt={project.name} fill sizes="56px" className="object-cover" />
                      </div>
                    </td>
                    <td className="py-3 px-4 font-semibold border-x border-border-gold/10 text-start whitespace-nowrap">
                      <div className="flex flex-col gap-1 text-start">
                        <span className="font-bold text-white">{project.name}</span>
                        {project.tagline && <span className="text-xs text-text-muted">{project.tagline}</span>}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-text-secondary border-x border-border-gold/10 text-start whitespace-nowrap">
                      {project.location.city}، {project.location.district}
                    </td>
                    <td className="py-3 px-4 text-text-secondary border-x border-border-gold/10 text-start whitespace-nowrap">{project.specs.totalUnits} وحدة</td>
                    <td className="py-3 px-4 text-gold-primary font-bold border-x border-border-gold/10 text-start whitespace-nowrap">
                      <span className="inline-block py-1 px-3 text-xs font-bold text-gold-primary bg-gold-primary/10 border border-gold-primary/20 rounded-full">
                        {project.specs.availableUnits} متاح
                      </span>
                    </td>
                    <td className="py-3 px-4 font-bold text-gold-primary font-el-messiri tabular-nums border-x border-border-gold/10 text-start whitespace-nowrap">
                      <span className="inline-flex items-center gap-2">
                        <span>من</span>
                        <PriceDisplay amount={project.priceRange.min} />
                        <span>إلى</span>
                        <PriceDisplay amount={project.priceRange.max} />
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center border-x border-border-gold/10">
                      <div className="flex items-center justify-center gap-2">
                        {(() => {
                          const tableBrochure = resolveProjectBrochure(project);
                          return (
                            <a
                              href={tableBrochure.href}
                              target={tableBrochure.external ? "_blank" : undefined}
                              rel={tableBrochure.external ? "noopener noreferrer" : undefined}
                              download={tableBrochure.isPdf && !tableBrochure.external ? tableBrochure.downloadName : undefined}
                              title={tableBrochure.isPdf ? 'تحميل البروفايل PDF' : 'اطلب البروفايل عبر واتساب'}
                              aria-label={tableBrochure.isPdf ? 'تحميل البروفايل PDF' : 'اطلب البروفايل عبر واتساب'}
                              className="w-9 h-9 rounded-full bg-white/5 hover:bg-gold-primary/10 border border-white/10 text-text-secondary hover:text-gold-primary transition-all cursor-pointer flex items-center justify-center shrink-0"
                            >
                              <Download className="w-4 h-4" />
                            </a>
                          );
                        })()}
                        <Link
                          href={`/projects/${project.slug}`}
                          prefetch={false}
                          className="py-2 px-6 h-9 text-sm font-bold btn-premium-gold rounded-full font-el-messiri whitespace-nowrap min-w-[8.5rem] flex items-center justify-center"
                        >
                          عرض كامل التفاصيل
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <>
            {featuredProject && <FeaturedProjectCard project={featuredProject} preloadMedia={preloadMedia} />}
            {carouselProjects.length > 0 && (
              <InteractiveMarqueeCarousel
                ariaLabel="المزيد من المشاريع العقارية"
                renderSequence={(copyKey) =>
                  getProjectMarqueeSequence(carouselProjects).map((project, idx) => (
                    <div key={`${project.id}-marquee-${copyKey}-${idx}`} dir="rtl">
                      <SimplifiedProjectCard project={project} preloadMedia={preloadMedia} />
                    </div>
                  ))
                }
              />
            )}
          </>
        )}

        <div className="text-center mt-6">
          <Link
            href="/projects"
            className="py-4 px-8 text-sm font-bold btn-premium-gold inline-flex items-center gap-2 cursor-pointer font-el-messiri min-h-[2.75rem]"
          >
            <span>عرض جميع المشاريع العقارية</span>
            <ArrowLeft className="w-4 h-4 transition-transform duration-300 -translate-x-0.5 group-hover:-translate-x-1.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
