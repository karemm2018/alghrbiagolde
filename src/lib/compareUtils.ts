// src/lib/compareUtils.ts
import type { Property, Project } from '@/lib/mockData';
import {
  CANONICAL_UNIT_TYPE_AR,
  PROPERTY_STATUS_LABELS,
  DIRECTION_LABELS,
  computeReconciledPricePerMeter,
  formatAreaWithUnit,
  type AmenityTriState,
} from '@/lib/propertyFormat';

export const MAX_COMPARE_ITEMS = 4;

// T15: Unified canonical unit-type vocabulary matching cards, detail pages, and filters exactly
export const PROPERTY_TYPE_AR: Record<Property['type'], string> = CANONICAL_UNIT_TYPE_AR;

export const PROPERTY_STATUS_AR: Record<Property['status'], string> = PROPERTY_STATUS_LABELS;

export const PROJECT_STATUS_AR: Record<Project['status'], string> = {
  completed: 'مكتمل وجاهز',
  under_construction: 'تحت الإنشاء',
  upcoming: 'قريباً',
};

export const DIRECTION_AR: Record<string, string> = {
  ...DIRECTION_LABELS,
  corner: 'زاوية (واجهتان)',
};

export { formatAreaWithUnit, computeReconciledPricePerMeter };

export function getPropertyFallbackImage(type: Property['type']): string {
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
}

export function formatNumberAr(value: number): string {
  return new Intl.NumberFormat('en-US').format(Math.round(value));
}

export function getUniqueMinSlug<T extends { slug: string }>(
  items: T[],
  extractor: (item: T) => number | undefined | null
): string | null {
  const valid = items
    .map((item) => ({ slug: item.slug, val: extractor(item) }))
    .filter(
      (entry): entry is { slug: string; val: number } =>
        typeof entry.val === 'number' && Number.isFinite(entry.val) && entry.val > 0
    );

  if (valid.length < 2) return null;
  const minVal = Math.min(...valid.map((v) => v.val));
  const winners = valid.filter((v) => v.val === minVal);
  return winners.length === 1 ? winners[0].slug : null;
}

export function getUniqueMaxSlug<T extends { slug: string }>(
  items: T[],
  extractor: (item: T) => number | undefined | null
): string | null {
  const valid = items
    .map((item) => ({ slug: item.slug, val: extractor(item) }))
    .filter(
      (entry): entry is { slug: string; val: number } =>
        typeof entry.val === 'number' && Number.isFinite(entry.val) && entry.val > 0
    );

  if (valid.length < 2) return null;
  const maxVal = Math.max(...valid.map((v) => v.val));
  const winners = valid.filter((v) => v.val === maxVal);
  return winners.length === 1 ? winners[0].slug : null;
}

export interface PropertyWinners {
  lowestPrice: string | null;
  lowestPerMeter: string | null;
  largestArea: string | null;
  mostBedrooms: string | null;
}

export function computePropertyWinners(items: Property[]): PropertyWinners {
  return {
    lowestPrice: getUniqueMinSlug(items, (p) => p.pricing.price),
    lowestPerMeter: getUniqueMinSlug(items, (p) =>
      computeReconciledPricePerMeter(p.pricing.price, p.specs.area)
    ),
    largestArea: getUniqueMaxSlug(items, (p) => p.specs.area),
    mostBedrooms: getUniqueMaxSlug(items, (p) => p.specs.bedrooms),
  };
}

export interface ProjectWinners {
  lowestStartPrice: string | null;
  mostAvailable: string | null;
  mostTotalUnits: string | null;
}

export function computeProjectWinners(items: Project[]): ProjectWinners {
  return {
    lowestStartPrice: getUniqueMinSlug(items, (p) => p.priceRange.min),
    mostAvailable: getUniqueMaxSlug(items, (p) => p.specs.availableUnits),
    mostTotalUnits: getUniqueMaxSlug(items, (p) => p.specs.totalUnits),
  };
}

export function valuesDiffer(
  values: Array<string | number | boolean | undefined | null>
): boolean {
  if (values.length < 2) return false;
  const normalized = values.map((v) =>
    v === undefined || v === null || v === '' ? '—' : String(v).trim()
  );
  return new Set(normalized).size > 1;
}

/**
 * T13: Tri-state difference evaluator.
 * A row where EVERY column is null (unknown) never counts as a difference and disappears under "الاختلافات فقط".
 */
export function triStateValuesDiffer(values: AmenityTriState[]): boolean {
  if (values.length < 2) return false;
  if (values.every((v) => v === null)) return false;
  return new Set(values.map((v) => (v === null ? 'unknown' : String(v)))).size > 1;
}
