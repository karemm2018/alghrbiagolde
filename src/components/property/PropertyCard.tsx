// src/components/property/PropertyCard.tsx
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Property } from '@/lib/mockData';
import { Bed, Bath, Ruler, MapPin, ArrowLeft, Building2 } from 'lucide-react';
import { PriceDisplay } from '@/components/ui/SaudiRiyal';
import { SECTION_VIEWPORT, LUXURY_EASE } from '@/lib/motion';
import CompareToggleButton from '@/components/compare/CompareToggleButton';

interface PropertyCardProps {
  property: Property;
}

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.0,
      ease: LUXURY_EASE,
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: LUXURY_EASE }
  }
};

export default function PropertyCard({ property }: PropertyCardProps) {
  // Format area with English numerals
  const formatArea = (area: number) => {
    return `${new Intl.NumberFormat('en-US').format(area)} م²`;
  };

  // Get realistic property image based on type
  const getPropertyImage = (type: Property['type']) => {
    switch (type) {
      case 'villa':
        return '/properties/villa.webp';
      case 'penthouse':
      case 'annex':
      case 'duplex':
        return '/properties/penthouse.webp';
      default:
        return '/properties/apartment.webp';
    }
  };

  // Translate status badge
  const renderStatusBadge = (status: Property['status']) => {
    switch (status) {
      case 'available':
        return (
          <span className="px-3 py-1 text-xs font-bold text-white bg-status-available border border-status-available rounded-full shadow-[0_4px_12px_rgba(34,169,110,0.3)] shrink-0">
            متاح للبيع
          </span>
        );
      case 'reserved':
        return (
          <span className="px-3 py-1 text-xs font-bold text-white bg-status-reserved border border-status-reserved rounded-full shadow-[0_4px_12px_rgba(212,136,58,0.3)] shrink-0">
            محجوز
          </span>
        );
      case 'sold':
        return (
          <span className="px-3 py-1 text-xs font-bold text-white bg-status-sold border border-status-sold rounded-full shadow-[0_4px_12px_rgba(192,57,43,0.3)] shrink-0">
            مباع
          </span>
        );
      case 'coming_soon':
        return (
          <span className="px-3 py-1 text-xs font-bold text-white bg-status-soon border border-status-soon rounded-full shadow-[0_4px_12px_rgba(36,112,194,0.3)] shrink-0">
            قريباً
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div 
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={SECTION_VIEWPORT}
      className="group relative flex flex-col h-full bg-[#081427]/88 backdrop-blur-xl rounded-2xl overflow-hidden border border-gold-primary/30 transition-all duration-500 shadow-[0_14px_38px_rgba(0,0,0,0.48),inset_0_1px_0_rgba(255,255,255,0.1)] hover:-translate-y-2 hover:border-gold-primary/60 hover:bg-[#0B1B34]/92 hover:shadow-[0_24px_50px_rgba(0,0,0,0.6),0_0_20px_rgba(201,169,110,0.12)]"
    >
      {/* Top Gold Shimmer Bar */}
      <div className="absolute top-0 start-0 w-full h-[2.5px] bg-gradient-to-r from-transparent via-gold-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20"></div>

      {/* Thumbnail Image Container (Cinematic 16/10 ratio to optimize card height) */}
      <div className="relative aspect-[16/10] min-h-[12rem] rounded-t-2xl overflow-hidden bg-bg-deep shrink-0">
        {/* Subtle overlay for text contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent z-10 pointer-events-none"></div>
        
        {/* Unified Image Overlay Badges (Flex-col justify-between prevents top/bottom overlap at 200% zoom) */}
        <div className="absolute inset-0 p-3 z-20 flex flex-col justify-between gap-2 pointer-events-none">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1 px-3 py-1 text-sm font-semibold text-white bg-slate-900/85 backdrop-blur-md border border-white/15 rounded-full shadow-md max-w-[65%] min-w-0">
              <MapPin className="w-3 h-3 text-gold-primary shrink-0" />
              <span className="truncate">{property.location.district}، {property.location.city}</span>
            </div>
            {renderStatusBadge(property.status)}
          </div>

          <div className="flex items-center justify-between gap-2">
            <span className="px-3 py-1 text-xs font-bold text-white bg-slate-900/85 backdrop-blur-md border border-white/10 rounded-md uppercase">
              {property.type === 'annex' ? 'ملحق روف' : property.type === 'villa' ? 'فيلا مستقلة' : property.type === 'penthouse' ? 'بنتهاوس' : 'شقة سكنية'}
            </span>
            <div className="pointer-events-auto">
              <CompareToggleButton
                type="properties"
                variant="icon"
                item={{
                  slug: property.slug,
                  title: property.title,
                  thumbnail: property.media.thumbnail || getPropertyImage(property.type),
                  subtitle: property.location.district,
                }}
                className="w-9 h-9 rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Premium Image with slow pan/scale effect on hover */}
        <Image 
          src={property.media.thumbnail || getPropertyImage(property.type)} 
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-[6000ms] ease-luxury group-hover:scale-112 z-0"
        />
      </div>

      {/* Card Body */}
      <div className="flex flex-col flex-1 p-4 text-start justify-between min-w-0">
        <div>
          {/* Project Name */}
          <motion.div variants={itemVariants} className="flex items-center gap-2 mb-2 text-base font-semibold text-text-muted">
            <Building2 className="w-3.5 h-3.5 text-gold-primary shrink-0" aria-hidden="true" />
            <span className="line-clamp-1">{property.project.name}</span>
          </motion.div>

          {/* Title */}
          <motion.h3 variants={itemVariants} className="text-base font-bold text-text-primary mb-3 line-clamp-1 leading-snug group-hover:text-gold-light transition-colors">
            {property.title}
          </motion.h3>

          {/* Key Specs Icons (Always 3 columns in a single compact row) */}
          <motion.div variants={itemVariants} className="grid grid-cols-3 gap-1 py-2 px-1 sm:px-2 rounded-xl bg-white/[0.04] border border-white/10 mb-3 text-sm text-text-secondary">
            <div className="flex flex-col items-center justify-center gap-1 text-center min-w-0">
              <span className="text-xs text-text-muted uppercase">الغرف</span>
              <div className="flex items-center gap-1">
                <Bed className="w-3.5 h-3.5 text-gold-primary shrink-0" />
                <span className="font-bold text-text-primary font-el-messiri tabular-nums text-base">{property.specs.bedrooms}</span>
              </div>
            </div>
            <div className="flex flex-col items-center justify-center gap-1 text-center border-x border-white/10 min-w-0">
              <span className="text-xs text-text-muted uppercase">الحمامات</span>
              <div className="flex items-center gap-1">
                <Bath className="w-3.5 h-3.5 text-gold-primary shrink-0" />
                <span className="font-bold text-text-primary font-el-messiri tabular-nums text-base">{property.specs.bathrooms}</span>
              </div>
            </div>
            <div className="flex flex-col items-center justify-center gap-1 text-center min-w-0">
              <span className="text-xs text-text-muted uppercase">المساحة</span>
              <div className="flex items-center gap-1">
                <Ruler className="w-3.5 h-3.5 text-gold-primary shrink-0" />
                <span className="font-bold text-text-primary font-el-messiri tabular-nums text-base">{formatArea(property.specs.area)}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Row: Price and Button (Wraps cleanly on ultra-narrow screens) */}
        <motion.div variants={itemVariants} className="border-t border-white/10 pt-3 mt-auto flex flex-wrap items-center justify-between gap-2 min-w-0">
          <div className="text-start min-w-0">
            <span className="text-sm text-text-muted block leading-none mb-1">السعر الإجمالي</span>
            <span className="text-base font-bold text-gold-primary font-el-messiri whitespace-nowrap leading-none block">
              <PriceDisplay amount={property.pricing.price} />
            </span>
          </div>
          <Link
            href={`/property/${property.slug}`}
            className="shrink-0 flex items-center justify-center gap-2 py-2 px-6 h-9 text-base font-bold btn-premium-gold rounded-full cursor-pointer font-el-messiri transition-all hover:scale-102 active:scale-98 shadow-md whitespace-nowrap"
          >
            <span>عرض التفاصيل</span>
            <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-300" />
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
}
