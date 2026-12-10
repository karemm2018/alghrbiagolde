'use client';

import React, { useState, lazy, Suspense } from 'react';
import { NavSearchIcon, NavCloseIcon } from '@/components/ui/NavIcons';

const SearchBarFiltersPanel = lazy(() => import('@/components/home/SearchBarFiltersPanel'));

interface SearchBarSectionProps {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  selectedCity: string;
  setSelectedCity: (val: string) => void;
  selectedType: string;
  setSelectedType: (val: string) => void;
  selectedRooms: string;
  setSelectedRooms: (val: string) => void;
  maxPrice: string;
  setMaxPrice: (val: string) => void;
  handleSearch: (e: React.FormEvent) => void;
}

export default function SearchBarSection({
  searchQuery,
  setSearchQuery,
  selectedCity,
  setSelectedCity,
  selectedType,
  setSelectedType,
  selectedRooms,
  setSelectedRooms,
  maxPrice,
  setMaxPrice,
  handleSearch,
}: SearchBarSectionProps) {
  const [showMobileFilters, setShowMobileFilters] = useState<boolean>(false);

  return (
    <section id="search-filter-section" className="relative z-40 w-full px-4 sm:px-6 lg:px-0 lg:w-[var(--pf-framed-width)] mx-auto -mt-20">
      <form
        onSubmit={handleSearch}
        style={{ '--pf-delay': '320ms' } as React.CSSProperties}
        className="relative w-full max-w-[54rem] mx-auto pf-hero-rise"
      >
        <div className="w-full relative z-50">
          <div className="liquid-glass-search w-full rounded-2xl p-2 flex items-center justify-between gap-2">
            {/* Search Input */}
            <div className="flex-1 flex items-center gap-3 ps-4 pe-1 min-w-0">
              <NavSearchIcon className="w-4 h-4 sm:w-5 sm:h-5 text-gold-light shrink-0 drop-shadow-[0_1px_3px_rgba(6,13,26,0.65)]" />
              <input
                id="hero-search-input"
                type="text"
                placeholder="ابحث بالحي أو اسم المشروع..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent border-none outline-none text-sm sm:text-base font-medium text-white placeholder:text-white/85 font-el-messiri text-start min-w-0 [text-shadow:0_1px_4px_rgba(6,13,26,0.75)]"
              />
            </div>

            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-white/75 hover:text-white shrink-0 w-9 h-9 flex items-center justify-center rounded-full hover:bg-white/10 cursor-pointer transition-colors duration-200"
                title="مسح البحث"
                aria-label="مسح حقل البحث"
              >
                <NavCloseIcon className="w-4 h-4" />
              </button>
            )}

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="submit"
                className="h-10 sm:h-11 px-4 sm:px-6 text-sm font-bold btn-premium-gold shrink-0 flex items-center justify-center gap-2 cursor-pointer font-el-messiri rounded-xl whitespace-nowrap shadow-[0_6px_18px_rgba(201,169,110,0.26),inset_0_1px_1px_rgba(255,255,255,0.42)]"
              >
                <NavSearchIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>بحث</span>
              </button>

              <button
                type="button"
                onClick={() => setShowMobileFilters(!showMobileFilters)}
                className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center border transition-all duration-300 cursor-pointer shrink-0 ${
                  showMobileFilters
                    ? 'bg-gold-primary text-bg-midnight border-gold-primary shadow-[0_6px_16px_rgba(201,169,110,0.32),inset_0_1px_1px_rgba(255,255,255,0.4)] scale-95'
                    : 'glass-card-subtle text-white hover:border-gold-primary/65 hover:text-gold-light'
                }`}
                title="تصفية متقدمة"
                aria-label="تصفية متقدمة"
              >
                <svg className="w-4 h-4 sm:w-[1.125rem] sm:h-[1.125rem]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.25}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* T26: Lazy-loads CustomSelect & 5 filter icons strictly when filter toggle is opened */}
        {showMobileFilters && (
          <Suspense fallback={null}>
            <SearchBarFiltersPanel
              selectedCity={selectedCity}
              setSelectedCity={setSelectedCity}
              selectedType={selectedType}
              setSelectedType={setSelectedType}
              selectedRooms={selectedRooms}
              setSelectedRooms={setSelectedRooms}
              maxPrice={maxPrice}
              setMaxPrice={setMaxPrice}
            />
          </Suspense>
        )}
      </form>
    </section>
  );
}
