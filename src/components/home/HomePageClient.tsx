'use client';

import React, { useState, useMemo, lazy, Suspense } from 'react';
import type { Property } from '@/lib/mockData';
import { useSectionPreload } from '@/hooks/useSectionPreload';
import HeroSection from '@/components/home/HeroSection';
import SearchBarSection from '@/components/home/SearchBarSection';

const CitiesSection = lazy(() => import('@/components/home/CitiesSection'));
const PropertyListingsSection = lazy(() => import('@/components/home/PropertyListingsSection'));

interface HomePageClientProps {
  properties: Property[];
  heroSlides: React.ReactNode[];
}

export default function HomePageClient({ properties: dbProperties, heroSlides }: HomePageClientProps) {
  const [selectedCity, setSelectedCity] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedRooms, setSelectedRooms] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [userInteracted, setUserInteracted] = useState<boolean>(false);

  const { ref: citiesGateRef, shouldLoad: citiesInRange } = useSectionPreload<HTMLDivElement>('0px 0px -40px 0px');
  const { ref: listingsGateRef, shouldLoad: listingsInRange } = useSectionPreload<HTMLDivElement>('120px 0px 120px 0px');
  const shouldMountCities = citiesInRange || userInteracted;
  const shouldMountListings = listingsInRange || userInteracted;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setUserInteracted(true);
    const listingsSection = document.getElementById('listings-section');
    listingsSection?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCitySelect = (city: string) => {
    setSelectedCity(city);
    setUserInteracted(true);
  };

  const filteredProperties = useMemo(() => {
    return dbProperties.filter((property) => {
      const cityMatch = selectedCity === 'all' || property.location.city === selectedCity;

      let typeMatch = true;
      if (selectedType !== 'all') {
        if (selectedType === 'flat' || selectedType === 'apartment') typeMatch = property.type === 'apartment';
        else if (selectedType === 'villa') typeMatch = property.type === 'villa';
        else if (selectedType === 'annex') typeMatch = property.type === 'annex';
        else if (selectedType === 'penthouse') typeMatch = property.type === 'penthouse';
        else if (selectedType === 'roof') typeMatch = property.type === 'annex' || property.type === 'penthouse';
        else if (selectedType === 'investment') typeMatch = property.featured;
        else typeMatch = property.type === selectedType;
      }

      const roomsMatch = selectedRooms === 'all' || property.specs.bedrooms.toString() === selectedRooms;
      const priceMatch = maxPrice === 'all' || property.pricing.price <= Number(maxPrice);

      const queryNormalized = searchQuery.trim().toLowerCase();
      const textMatch =
        queryNormalized === '' ||
        property.title.toLowerCase().includes(queryNormalized) ||
        property.location.district.toLowerCase().includes(queryNormalized) ||
        property.location.city.toLowerCase().includes(queryNormalized) ||
        property.project.name.toLowerCase().includes(queryNormalized);

      return cityMatch && typeMatch && roomsMatch && priceMatch && textMatch;
    });
  }, [dbProperties, selectedCity, selectedType, selectedRooms, maxPrice, searchQuery]);

  return (
    <>
      {/* 1. Hero Section */}
      <HeroSection slides={heroSlides} />

      {/* 2. Advanced Search Bar Section */}
      <SearchBarSection
        searchQuery={searchQuery}
        setSearchQuery={(v) => {
          setSearchQuery(v);
          if (v) setUserInteracted(true);
        }}
        selectedCity={selectedCity}
        setSelectedCity={handleCitySelect}
        selectedType={selectedType}
        setSelectedType={(v) => {
          setSelectedType(v);
          setUserInteracted(true);
        }}
        selectedRooms={selectedRooms}
        setSelectedRooms={(v) => {
          setSelectedRooms(v);
          setUserInteracted(true);
        }}
        maxPrice={maxPrice}
        setMaxPrice={(v) => {
          setMaxPrice(v);
          setUserInteracted(true);
        }}
        handleSearch={handleSearch}
      />

      {/* 3. Cities Destinations Grid (viewport-deferred off first paint, T26) */}
      <div ref={citiesGateRef} className="min-h-[28rem]">
        {shouldMountCities ? (
          <Suspense
            fallback={
              <div
                className="w-full bg-gradient-to-b from-bg-deep via-bg-navy to-bg-deep border-t border-border-gold/15 pt-20 pb-16 min-h-[28rem]"
                data-pf-full-bleed
              />
            }
          >
            <CitiesSection
              selectedCity={selectedCity}
              setSelectedCity={handleCitySelect}
              properties={dbProperties}
            />
          </Suspense>
        ) : (
          <div
            className="w-full bg-gradient-to-b from-bg-deep via-bg-navy to-bg-deep border-t border-border-gold/15 pt-20 pb-16 min-h-[28rem]"
            data-pf-full-bleed
          />
        )}
      </div>

      {/* 4. Latest Offers & Property Listings (deferred off first paint, T26) */}
      <div ref={listingsGateRef} id="listings-section" className="min-h-[40rem] scroll-mt-28">
        {shouldMountListings ? (
          <Suspense
            fallback={
              <div
                className="w-full bg-gradient-to-b from-bg-deep via-bg-navy to-bg-deep border-b border-border-gold/15 pb-16 min-h-[40rem]"
                data-pf-full-bleed
              />
            }
          >
            <PropertyListingsSection
              properties={filteredProperties}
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
        ) : (
          <div
            className="w-full bg-gradient-to-b from-bg-deep via-bg-navy to-bg-deep border-b border-border-gold/15 pb-16 min-h-[40rem]"
            data-pf-full-bleed
          />
        )}
      </div>
    </>
  );
}
