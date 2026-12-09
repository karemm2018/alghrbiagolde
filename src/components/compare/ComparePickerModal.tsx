// src/components/compare/ComparePickerModal.tsx
'use client';

import React, { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import { X, Search, Plus, Check, MapPin, Bed, Ruler, Layers } from 'lucide-react';
import type { Property, Project } from '@/lib/mockData';
import type { CompareType } from '@/store/useCompareStore';
import { MAX_COMPARE_ITEMS } from '@/store/useCompareStore';
import { getPropertyFallbackImage, formatAreaWithUnit } from '@/lib/compareUtils';
import { PriceDisplay } from '@/components/ui/SaudiRiyal';

interface ComparePickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: CompareType;
  allProperties: Property[];
  allProjects: Project[];
  selectedSlugs: string[];
  onToggleProperty: (property: Property) => void;
  onToggleProject: (project: Project) => void;
}

export default function ComparePickerModal({
  isOpen,
  onClose,
  type,
  allProperties,
  allProjects,
  selectedSlugs,
  onToggleProperty,
  onToggleProject,
}: ComparePickerModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const filteredProperties = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allProperties;
    return allProperties.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.location.district.toLowerCase().includes(q) ||
        p.location.city.toLowerCase().includes(q) ||
        p.project.name.toLowerCase().includes(q)
    );
  }, [allProperties, query]);

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allProjects;
    return allProjects.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.location.district.toLowerCase().includes(q) ||
        p.location.city.toLowerCase().includes(q)
    );
  }, [allProjects, query]);

  if (!isOpen) return null;

  const isFull = selectedSlugs.length >= MAX_COMPARE_ITEMS;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-picker-title"
      dir="rtl"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#030710]/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[84dvh] flex flex-col bg-[#081427] border border-gold-primary/45 rounded-2xl shadow-[0_32px_80px_rgba(0,0,0,0.85)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-white/10 flex items-center justify-between gap-4">
          <div>
            <h2 id="compare-picker-title" className="pf-type-h3 font-bold text-white font-el-messiri">
              {type === 'properties' ? 'إضافة وحدة للمقارنة' : 'إضافة مشروع للمقارنة'}
            </h2>
            <p className="text-xs text-slate-300 mt-1 font-el-messiri">
              تم اختيار {selectedSlugs.length} من أصل {MAX_COMPARE_ITEMS} كحد أقصى
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق النافذة"
            className="w-11 h-11 rounded-xl bg-white/[0.06] hover:bg-white/15 border border-white/15 text-white flex items-center justify-center cursor-pointer transition-colors shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Search Input */}
        <div className="p-4 border-b border-white/10 bg-[#060D1A]">
          <div className="relative">
            <Search className="w-4 h-4 text-gold-primary absolute start-4 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={type === 'properties' ? 'ابحث باسم الوحدة أو الحي أو المشروع...' : 'ابحث باسم المشروع أو الحي...'}
              aria-label="البحث في القائمة"
              className="w-full bg-[#0A182F] border border-gold-primary/30 focus:border-gold-light rounded-xl ps-12 pe-4 py-3 text-base text-white placeholder:text-slate-400 focus:outline-none font-el-messiri"
            />
          </div>
        </div>

        {/* Scrollable List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {type === 'properties' ? (
            filteredProperties.length === 0 ? (
              <p className="text-center text-base text-slate-300 py-8 font-el-messiri">
                لا توجد وحدات مطابقة للبحث.
              </p>
            ) : (
              filteredProperties.map((prop) => {
                const selected = selectedSlugs.includes(prop.slug);
                const disabled = !selected && isFull;
                return (
                  <div
                    key={prop.id}
                    className={`flex items-center justify-between gap-3 p-3 rounded-xl border transition-all ${
                      selected
                        ? 'bg-gold-primary/10 border-gold-primary/60'
                        : 'bg-white/[0.03] border-white/10 hover:border-gold-primary/35'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="relative w-16 h-14 rounded-lg overflow-hidden shrink-0 bg-bg-deep border border-white/10">
                        <Image
                          src={prop.media.thumbnail || prop.media.images?.[0] || getPropertyFallbackImage(prop.type)}
                          alt={prop.title}
                          fill
                          sizes="64px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 text-start">
                        <h3 className="text-base font-bold text-white font-el-messiri truncate">
                          {prop.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300 mt-1 font-el-messiri">
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-gold-primary shrink-0" aria-hidden="true" />
                            <span>{prop.location.district}</span>
                          </span>
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Bed className="w-3.5 h-3.5 text-gold-primary shrink-0" aria-hidden="true" />
                            <span>{prop.specs.bedrooms} غرف</span>
                          </span>
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Ruler className="w-3.5 h-3.5 text-gold-primary shrink-0" aria-hidden="true" />
                            <span>{formatAreaWithUnit(prop.specs.area)}</span>
                          </span>
                        </div>
                        <span className="block text-sm font-bold text-gold-light mt-1 font-el-messiri tabular-nums">
                          {prop.pricing.price > 0 ? <PriceDisplay amount={prop.pricing.price} /> : 'السعر عند التواصل'}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => onToggleProperty(prop)}
                      className={`h-11 pf-control rounded-xl text-sm font-bold flex items-center gap-2 shrink-0 cursor-pointer transition-all font-el-messiri ${
                        selected
                          ? 'bg-gold-primary text-bg-midnight'
                          : disabled
                            ? 'bg-white/5 text-slate-400 border border-white/10 cursor-not-allowed'
                            : 'btn-premium-glass'
                      }`}
                    >
                      {selected ? (
                        <>
                          <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>مضاف</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>إضافة</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })
            )
          ) : filteredProjects.length === 0 ? (
            <p className="text-center text-base text-slate-300 py-8 font-el-messiri">
              لا توجد مشاريع مطابقة للبحث.
            </p>
          ) : (
            filteredProjects.map((proj) => {
              const selected = selectedSlugs.includes(proj.slug);
              const disabled = !selected && isFull;
              return (
                <div
                  key={proj.id}
                  className={`flex items-center justify-between gap-3 p-3 rounded-xl border transition-all ${
                    selected
                      ? 'bg-gold-primary/10 border-gold-primary/60'
                      : 'bg-white/[0.03] border-white/10 hover:border-gold-primary/35'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative w-16 h-14 rounded-lg overflow-hidden shrink-0 bg-bg-deep border border-white/10">
                      <Image
                        src={proj.media.hero || '/projects/amal-stars-showcase.webp'}
                        alt={proj.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 text-start">
                      <h3 className="text-base font-bold text-white font-el-messiri truncate">
                        {proj.name}
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300 mt-1 font-el-messiri">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-gold-primary shrink-0" aria-hidden="true" />
                          <span>{proj.location.district}، {proj.location.city}</span>
                        </span>
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Layers className="w-3.5 h-3.5 text-gold-primary shrink-0" aria-hidden="true" />
                          <span>{proj.specs.totalUnits} وحدة</span>
                        </span>
                      </div>
                      <span className="block text-sm font-bold text-gold-light mt-1 font-el-messiri tabular-nums">
                        {proj.priceRange.min > 0 ? (
                          <>يبدأ من <PriceDisplay amount={proj.priceRange.min} /></>
                        ) : (
                          'الأسعار عند التواصل'
                        )}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={disabled}
                    onClick={() => onToggleProject(proj)}
                    className={`h-11 pf-control rounded-xl text-sm font-bold flex items-center gap-2 shrink-0 cursor-pointer transition-all font-el-messiri ${
                      selected
                        ? 'bg-gold-primary text-bg-midnight'
                        : disabled
                          ? 'bg-white/5 text-slate-400 border border-white/10 cursor-not-allowed'
                          : 'btn-premium-glass'
                    }`}
                  >
                    {selected ? (
                      <>
                        <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>مضاف</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>إضافة</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 bg-[#060D1A] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="h-11 pf-control text-sm font-bold btn-premium-gold rounded-full cursor-pointer font-el-messiri"
          >
            تم
          </button>
        </div>
      </div>
    </div>
  );
}
