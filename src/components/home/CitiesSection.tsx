'use client';

import React from 'react';
import Image from 'next/image';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { Property } from '@/lib/mockData';

interface CitiesSectionProps {
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  properties: Property[];
}

export default function CitiesSection({ selectedCity, setSelectedCity, properties }: CitiesSectionProps) {
  const getCityCount = (city: string) => {
    return properties.filter(p => p.location.city === city).length;
  };

  const CITIES = [
    {
      id: 'جدة',
      name: 'جدة',
      subtitle: 'عروس البحر الأحمر',
      image: '/cities/jeddah.webp',
      alt: 'واجهة مدينة جدة',
      count: getCityCount('جدة'),
      delay: 0,
    },
    {
      id: 'الرياض',
      name: 'الرياض',
      subtitle: 'عاصمة الحداثة والفرص',
      image: '/cities/riyadh.webp',
      alt: 'أبراج مدينة الرياض',
      count: getCityCount('الرياض'),
      delay: 0.1,
    },
    {
      id: 'مكه',
      name: 'مكة المكرمة',
      subtitle: 'قبلة العالم وبوابة الإيمان',
      image: '/cities/makkah.webp',
      alt: 'المسجد الحرام بمكة المكرمة',
      count: getCityCount('مكه'),
      delay: 0.2,
    },
  ];

  return (
    <div className="relative overflow-hidden w-full glass-section-ambient-dark border-t border-border-gold/15 pt-20 pb-16" data-pf-full-bleed>
      <section className="w-full px-6 sm:px-8 lg:px-0 lg:pt-8 lg:w-[var(--pf-framed-width)] mx-auto">
        <ScrollReveal stagger className="flex flex-col items-center text-center mb-8 sm:mb-12">
          <span data-pf-item className="inline-block py-2 px-4 text-xs sm:text-sm font-bold text-gold-primary bg-gold-primary/10 border border-gold-primary/30 rounded-full mb-4">
            وجهاتنا الرئيسية
          </span>
          <h2 data-pf-item className="pf-type-h2 font-bold text-text-primary mb-3 liquid-gold-heading">
            اختر وجهتك المفضلة
          </h2>
          <p data-pf-item className="pf-type-caption text-text-secondary max-w-[24rem] mx-auto">
            أرقى الأحياء السكنية في جدة والرياض ومكة
          </p>
        </ScrollReveal>

        {/* Responsive Grid: Single column on small mobile, 3 columns on sm+ */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {CITIES.map((city) => {
            const isSelected = selectedCity === city.id;
            return (
              <ScrollReveal
                key={city.id}
                delayMs={Math.round(city.delay * 1400)}
                className="h-full"
              >
                <div
                  className={`group relative h-44 sm:h-56 md:h-72 rounded-2xl overflow-hidden border cursor-pointer transition-all duration-500 ${
                    isSelected
                      ? 'ring-2 ring-gold-primary/70 border-gold-primary scale-[1.02] shadow-[0_0_20px_rgba(201,169,110,0.3)] z-20'
                      : selectedCity !== 'all'
                        ? 'opacity-40 scale-95 border-border-gold/10'
                        : 'border-border-gold/20 hover:border-gold-primary/50'
                  }`}
                  onClick={() => setSelectedCity(isSelected ? 'all' : city.id)}
                >
                {/* Selection Indicator Badge */}
                {isSelected && (
                  <span className="absolute top-3 end-3 z-30 bg-gold-primary text-bg-midnight p-2 rounded-full shadow-lg border border-gold-light/20 flex items-center justify-center">
                    <svg className="w-3.5 h-3.5 text-bg-midnight stroke-[3.5]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                )}

                {/* Golden luxury overlay */}
                <div className={`absolute inset-0 bg-gold-primary/5 transition-opacity duration-500 z-15 pointer-events-none ${isSelected ? 'opacity-100' : 'opacity-0'}`}></div>

                <div className="absolute inset-0 bg-gradient-to-t from-bg-midnight/95 via-bg-deep/45 to-transparent z-10 pointer-events-none"></div>
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-105 pointer-events-none">
                  <Image
                    src={city.image}
                    alt={city.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-brand-deep/20 to-bg-deep/40 pointer-events-none"></div>
                </div>

                <div className="absolute bottom-4 start-4 sm:bottom-6 sm:start-6 z-20 text-start">
                  <h3 className="pf-type-h3 font-bold text-white mb-1 font-el-messiri">{city.name}</h3>
                  <p className="text-base text-gold-light font-semibold">{city.subtitle}</p>
                  <p className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#081427]/55 backdrop-blur-md border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] text-sm text-white/95 font-medium mt-2 font-el-messiri tabular-nums">
                    <span className="text-gold-pale font-bold">{city.count}</span>
                    <span>عقار متاح</span>
                  </p>
                </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
