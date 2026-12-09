// src/components/compare/CompareFloatingDockBar.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeftRight, X, Trash2, ChevronUp, ChevronDown, ArrowLeft } from 'lucide-react';
import { useCompareStore, MAX_COMPARE_ITEMS } from '@/store/useCompareStore';

export default function CompareFloatingDockBar() {
  const [expanded, setExpanded] = useState(false);

  const propertySlugs = useCompareStore((s) => s.propertySlugs);
  const projectSlugs = useCompareStore((s) => s.projectSlugs);
  const previews = useCompareStore((s) => s.previews);
  const activeType = useCompareStore((s) => s.activeType);
  const notice = useCompareStore((s) => s.notice);
  const setActiveType = useCompareStore((s) => s.setActiveType);
  const removeItem = useCompareStore((s) => s.removeItem);
  const clearType = useCompareStore((s) => s.clearType);

  const totalCount = propertySlugs.length + projectSlugs.length;
  if (totalCount === 0 && !notice) return null;

  const effectiveType =
    activeType === 'properties' && propertySlugs.length > 0
      ? 'properties'
      : activeType === 'projects' && projectSlugs.length > 0
        ? 'projects'
        : propertySlugs.length > 0
          ? 'properties'
          : 'projects';

  const activeSlugs = effectiveType === 'properties' ? propertySlugs : projectSlugs;

  const params = new URLSearchParams();
  params.set('type', effectiveType);
  if (propertySlugs.length > 0) params.set('props', propertySlugs.join(','));
  if (projectSlugs.length > 0) params.set('projects', projectSlugs.join(','));
  const compareHref = `/compare?${params.toString()}`;

  return (
    <div
      dir="rtl"
      className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-auto max-w-[calc(100%-2rem)] sm:max-w-[36rem] pointer-events-none flex flex-col items-center gap-2"
    >
      {notice && (
        <div
          role="status"
          className="pointer-events-auto px-4 py-2 rounded-xl bg-[#060D1A] border border-gold-primary/50 text-gold-light text-xs font-bold font-el-messiri shadow-xl text-center transition-opacity duration-200"
        >
          {notice}
        </div>
      )}

      {totalCount > 0 && (
        <div className="pointer-events-auto w-full bg-[#071326] border border-gold-primary/45 rounded-2xl shadow-[0_18px_48px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.14)] overflow-hidden">
          {expanded && (
            <div className="overflow-hidden border-b border-white/10">
              <div className="p-3 space-y-3">
                {propertySlugs.length > 0 && projectSlugs.length > 0 && (
                  <div className="grid grid-cols-2 gap-2 p-1 bg-white/[0.04] rounded-xl border border-white/10">
                    <button
                      type="button"
                      onClick={() => setActiveType('properties')}
                      className={`h-11 pf-control rounded-lg text-sm font-bold font-el-messiri cursor-pointer transition-colors ${
                        effectiveType === 'properties'
                          ? 'bg-gold-primary text-bg-midnight'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      الوحدات ({propertySlugs.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveType('projects')}
                      className={`h-11 pf-control rounded-lg text-sm font-bold font-el-messiri cursor-pointer transition-colors ${
                        effectiveType === 'projects'
                          ? 'bg-gold-primary text-bg-midnight'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      المشاريع ({projectSlugs.length})
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[12rem] overflow-y-auto">
                  {activeSlugs.map((slug) => {
                    const item = previews[`${effectiveType}:${slug}`];
                    return (
                      <div
                        key={slug}
                        className="flex items-center justify-between gap-2 p-2 rounded-xl bg-white/[0.04] border border-white/10 min-w-0"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          {item?.thumbnail && (
                            <div className="relative w-9 h-9 rounded-lg overflow-hidden shrink-0 bg-bg-deep">
                              <Image
                                src={item.thumbnail}
                                alt={item.title}
                                fill
                                sizes="36px"
                                className="object-cover"
                              />
                            </div>
                          )}
                          <span className="text-xs font-bold text-white font-el-messiri truncate">
                            {item?.title || slug}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(effectiveType, slug)}
                          aria-label={`إزالة ${item?.title || slug}`}
                          className="w-11 h-11 rounded-lg bg-white/5 hover:bg-red-500/20 text-slate-300 hover:text-red-300 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                        >
                          <X className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <span className="text-xs text-slate-400 font-el-messiri">
                    {activeSlugs.length} من {MAX_COMPARE_ITEMS} كحد أقصى
                  </span>
                  <button
                    type="button"
                    onClick={() => clearType(effectiveType)}
                    className="inline-flex items-center gap-1 h-11 pf-control rounded-lg text-sm font-semibold text-rose-300 hover:bg-rose-500/15 transition-colors cursor-pointer font-el-messiri"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>مسح</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="p-2 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="flex items-center gap-2 h-11 pf-control rounded-xl hover:bg-white/[0.06] text-white transition-colors cursor-pointer min-w-0 font-el-messiri"
            >
              <ArrowLeftRight className="w-4 h-4 text-gold-primary shrink-0" aria-hidden="true" />
              <span className="text-sm font-bold whitespace-nowrap">
                <span className="hidden sm:inline">
                  {effectiveType === 'properties' ? 'مقارنة الوحدات' : 'مقارنة المشاريع'}
                </span>
                <span className="sm:hidden">مقارنة</span>
              </span>
              <span className="px-2 py-1 rounded-full bg-gold-primary/20 border border-gold-primary/40 text-sm font-bold text-gold-light tabular-nums shrink-0 leading-none">
                {activeSlugs.length}/{MAX_COMPARE_ITEMS}
              </span>
              {expanded ? (
                <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
              ) : (
                <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
              )}
            </button>

            <Link
              href={compareHref}
              prefetch={false}
              className="h-11 pf-control text-sm font-bold btn-premium-gold rounded-xl flex items-center justify-center gap-2 shrink-0 whitespace-nowrap font-el-messiri"
            >
              <span>قارن الآن</span>
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
