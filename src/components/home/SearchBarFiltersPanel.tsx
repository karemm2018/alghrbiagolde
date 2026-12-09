'use client';

import React from 'react';
import { Search, MapPin, Building, Layers, DollarSign } from 'lucide-react';
import CustomSelect from '@/components/ui/CustomSelect';
import { UNIT_TYPE_FILTER_OPTIONS } from '@/lib/propertyFormat';

const CITY_OPTIONS = [
  { value: 'all', label: 'كل المدن' },
  { value: 'جدة', label: 'جدة' },
  { value: 'الرياض', label: 'الرياض' },
  { value: 'مكه', label: 'مكة المكرمة' },
];

const TYPE_OPTIONS = [...UNIT_TYPE_FILTER_OPTIONS];

const ROOMS_OPTIONS = [
  { value: 'all', label: 'أي عدد' },
  { value: '4', label: '4 غرف' },
  { value: '5', label: '5 غرف' },
  { value: '6', label: '6 غرف' },
];

const PRICE_OPTIONS = [
  { value: 'all', label: 'أي سعر' },
  { value: '600000', label: 'حتى 600,000 ر.س' },
  { value: '800000', label: 'حتى 800,000 ر.س' },
  { value: '1000000', label: 'حتى 1,000,000 ر.س' },
  { value: '2000000', label: 'حتى 2,000,000 ر.س' },
  { value: '20000000', label: 'حتى 20,000,000 ر.س' },
];

interface SearchBarFiltersPanelProps {
  selectedCity: string;
  setSelectedCity: (val: string) => void;
  selectedType: string;
  setSelectedType: (val: string) => void;
  selectedRooms: string;
  setSelectedRooms: (val: string) => void;
  maxPrice: string;
  setMaxPrice: (val: string) => void;
}

export default function SearchBarFiltersPanel({
  selectedCity,
  setSelectedCity,
  selectedType,
  setSelectedType,
  selectedRooms,
  setSelectedRooms,
  maxPrice,
  setMaxPrice,
}: SearchBarFiltersPanelProps) {
  return (
    <div className="w-full mt-4 relative z-40 overflow-visible transition-all duration-300">
      <div className="p-4 sm:p-6 bg-[#071224]/92 backdrop-blur-2xl border border-gold-primary/30 rounded-2xl shadow-[0_24px_56px_rgba(6,13,26,0.72),inset_0_1px_1px_rgba(255,255,255,0.14)] flex flex-col gap-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4 items-end">
          <div className="space-y-2">
            <label htmlFor="filter-city" className="text-sm font-bold text-text-muted mb-2 flex items-center gap-1 font-el-messiri">
              <MapPin className="w-3.5 h-3.5 text-gold-primary" /> المدينة
            </label>
            <CustomSelect
              id="filter-city"
              title="تصفية بالمدينة"
              options={CITY_OPTIONS}
              value={selectedCity}
              onChange={setSelectedCity}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="filter-type" className="text-sm font-bold text-text-muted mb-2 flex items-center gap-1 font-el-messiri">
              <Building className="w-3.5 h-3.5 text-gold-primary" /> نوع العقار
            </label>
            <CustomSelect
              id="filter-type"
              title="تصفية بنوع العقار"
              options={TYPE_OPTIONS}
              value={selectedType}
              onChange={setSelectedType}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="filter-rooms" className="text-sm font-bold text-text-muted mb-2 flex items-center gap-1 font-el-messiri">
              <Layers className="w-3.5 h-3.5 text-gold-primary" /> عدد الغرف
            </label>
            <CustomSelect
              id="filter-rooms"
              title="تصفية بعدد الغرف"
              options={ROOMS_OPTIONS}
              value={selectedRooms}
              onChange={setSelectedRooms}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="filter-price" className="text-sm font-bold text-text-muted mb-2 flex items-center gap-1 font-el-messiri">
              <DollarSign className="w-3.5 h-3.5 text-gold-primary" /> السعر الأقصى
            </label>
            <CustomSelect
              id="filter-price"
              title="تصفية بالحد الأقصى للسعر"
              options={PRICE_OPTIONS}
              value={maxPrice}
              onChange={setMaxPrice}
            />
          </div>

          <div className="space-y-2">
            <span aria-hidden="true" className="text-sm font-bold invisible mb-2 hidden lg:block select-none pointer-events-none">&nbsp;</span>
            <button
              type="submit"
              className="w-full h-[2.875rem] text-sm font-bold btn-premium-gold flex items-center justify-center gap-2 cursor-pointer font-el-messiri rounded-xl sm:rounded-2xl whitespace-nowrap shadow-md"
            >
              <Search className="w-4 h-4 shrink-0" />
              <span>تطبيق الفلاتر</span>
            </button>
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
  );
}
