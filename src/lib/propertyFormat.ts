// src/lib/propertyFormat.ts
// Unified real-estate formatting, canonical unit-type vocabulary (T15), reconciled price-per-m² (T12),
// single-source parking & tri-state amenities (T13, T14), and stated-basis instalment logic (T20).

import type { Property } from './mockData';

/**
 * T15: One canonical unit-type vocabulary used identically across chips, filters, cards, detail headers, and /compare.
 */
export const CANONICAL_UNIT_TYPE_AR: Record<Property['type'], string> = {
  apartment: 'شقة',
  annex: 'ملحق روف',
  penthouse: 'بنتهاوس',
  villa: 'فيلا',
  duplex: 'دوبلكس',
};

/** Ordered filter options matching the canonical enum exactly (T15). */
export const UNIT_TYPE_FILTER_OPTIONS: ReadonlyArray<{ value: 'all' | Property['type']; label: string }> = [
  { value: 'all', label: 'كل الأنواع' },
  { value: 'apartment', label: CANONICAL_UNIT_TYPE_AR.apartment },
  { value: 'annex', label: CANONICAL_UNIT_TYPE_AR.annex },
  { value: 'penthouse', label: CANONICAL_UNIT_TYPE_AR.penthouse },
  { value: 'villa', label: CANONICAL_UNIT_TYPE_AR.villa },
];

export function getUnitTypeLabel(type: Property['type'] | string): string {
  return CANONICAL_UNIT_TYPE_AR[type as Property['type']] || 'شقة';
}

export const PROPERTY_STATUS_LABELS: Record<Property['status'], string> = {
  available: 'متاح للبيع',
  reserved: 'محجوز',
  sold: 'مباع',
  coming_soon: 'قريباً',
};

export const PROJECT_STATUS_LABELS: Record<'completed' | 'under_construction' | 'upcoming', string> = {
  completed: 'مكتمل',
  under_construction: 'تحت الإنشاء',
  upcoming: 'قريباً',
};

export const DIRECTION_LABELS: Record<string, string> = {
  north: 'شمالية',
  south: 'جنوبية',
  east: 'شرقية',
  west: 'غربية',
  corner: 'على زاوية',
};

/**
 * T12: Shared area precision helper.
 * Preserves 1 decimal when the stored area has decimals (e.g. 127.2 -> 127.2), or integer when whole (150 -> 150).
 */
export function normalizeDisplayedArea(area: number): number {
  if (!Number.isFinite(area) || area <= 0) return 0;
  const roundedOneDecimal = Math.round(area * 10) / 10;
  return Number.isInteger(roundedOneDecimal) ? Math.round(roundedOneDecimal) : roundedOneDecimal;
}

export function formatAreaNumber(area: number): string {
  const displayVal = normalizeDisplayedArea(area);
  const hasDecimal = !Number.isInteger(displayVal);
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: hasDecimal ? 1 : 0,
    maximumFractionDigits: hasDecimal ? 1 : 0,
  }).format(displayVal);
}

export function formatAreaWithUnit(area: number): string {
  return `${formatAreaNumber(area)} م²`;
}

/**
 * T12: Reconciled price-per-m² calculation.
 * Always divides the displayed price by the exact displayed area and rounds once,
 * guaranteeing printedPrice / printedArea (rounded once) === printedPricePerMeter.
 */
export function computeReconciledPricePerMeter(price: number, area: number): number {
  const displayArea = normalizeDisplayedArea(area);
  if (!Number.isFinite(price) || price <= 0 || displayArea <= 0) return 0;
  return Math.round(price / displayArea);
}

/**
 * T14: Parking is decided by ONE field only (`specs.parking` count).
 * Any free-text amenity string duplicating parking is stripped and replaced by the derived chip.
 */
const PARKING_FEATURE_REGEX = /(موقف|مواقف|جراج|كراج|باركنج|parking|garage)/i;

const RAW_AMENITY_ID_TO_AR: Record<string, string> = {
  water_tank: 'خزان مياه مستقل',
  smart: 'أنظمة ذكية',
  security: 'أمن وحراسة 24/7',
  central_ac: 'تكييف مركزي',
  electricity_meter: 'عداد كهرباء مستقل',
  elevator: 'مصعد متطور',
  maid_room: 'غرفة خادمة',
  driver_room: 'غرفة سائق',
  pool: 'مسبح خاص',
  roof: 'سطح مستقل',
  garden: 'حديقة وفناء',
};

export function normalizeAmenityLabel(raw: string): string | null {
  const trimmed = (raw || '').trim();
  if (!trimmed) return null;
  if (PARKING_FEATURE_REGEX.test(trimmed)) return null; // Derived strictly from specs.parking (T14)
  const lower = trimmed.toLowerCase();
  return RAW_AMENITY_ID_TO_AR[lower] || trimmed;
}

/**
 * Returns non-parking normalized amenity labels for display (preserving unique order).
 */
export function getNormalizedNonParkingAmenities(features?: string[]): string[] {
  if (!Array.isArray(features)) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of features) {
    const label = normalizeAmenityLabel(raw);
    if (label && !seen.has(label)) {
      seen.add(label);
      out.push(label);
    }
  }
  return out;
}

/**
 * Returns display features for unit cards & detail checklists with parking derived strictly from `parking` count (T14).
 */
export function getUnitDisplayAmenities(features?: string[], parkingCount?: number | null): string[] {
  const base = getNormalizedNonParkingAmenities(features);
  if (typeof parkingCount === 'number' && parkingCount > 0) {
    return [`${parkingCount > 1 ? `${parkingCount} مواقف خاصة` : 'موقف خاص'}`, ...base];
  }
  return base;
}

/**
 * T13: Tri-state amenity model (true = متوفر, false = غير متوفر, null = غير محدد).
 */
export type AmenityTriState = true | false | null;

export function getAmenityTriState(
  property: Property,
  amenityLabel: string
): AmenityTriState {
  // Explicit tri-state map if stored on the record
  if (property.specs.amenitiesMap && Object.prototype.hasOwnProperty.call(property.specs.amenitiesMap, amenityLabel)) {
    return property.specs.amenitiesMap[amenityLabel];
  }
  const normalized = getNormalizedNonParkingAmenities(property.specs.features);
  if (normalized.includes(amenityLabel)) return true;
  // When features array is empty or unrecorded, return null (غير محدد) rather than assuming false
  return null;
}

/**
 * T20: Stated financing basis for monthly instalment.
 * Only renders an instalment row when a real financing basis (down payment %) is recorded on the unit.
 * Never fabricates an unrecorded term or interest rate.
 */
export function getInstallmentBasisLabel(pricing: Property['pricing']): string | null {
  if (!pricing.monthlyInstallment || pricing.monthlyInstallment <= 0) return null;
  if (!pricing.downPaymentPct || pricing.downPaymentPct <= 0) return null;
  const termPart =
    pricing.financingTermYears && pricing.financingTermYears > 0
      ? ` • ${pricing.financingTermYears} سنة`
      : '';
  return `القسط الشهري التقديري (دفعة أولى ${pricing.downPaymentPct}%${termPart})`;
}

/**
 * T31 / Group 7 Rule 3: Extracts the unit's own standalone heading name for H1
 * without repeating an appended project name that already appears in the breadcrumb.
 */
export function extractStandaloneUnitTitle(title: string, projectName?: string | null): string {
  const cleanTitle = (title || '').trim();
  const cleanProj = (projectName || '').trim();
  if (!cleanProj || cleanProj === 'وحدة مستقلة') return cleanTitle;

  const sepIndex = cleanTitle.lastIndexOf(' - ');
  if (sepIndex > 0) {
    const basePart = cleanTitle.slice(0, sepIndex).trim();
    const suffixPart = cleanTitle.slice(sepIndex + 3).trim();
    const normProj = cleanProj
      .replace(/^(مشروع|مجمع)\s+/u, '')
      .replace(/\s+/g, ' ')
      .trim();
    const normSuffix = suffixPart
      .replace(/^(مشروع|مجمع)\s+/u, '')
      .replace(/\s+/g, ' ')
      .trim();

    if (
      basePart.length >= 4 &&
      normSuffix.length >= 3 &&
      (normProj === normSuffix ||
        normProj.includes(normSuffix) ||
        normSuffix.includes(normProj))
    ) {
      return basePart;
    }
  }

  return cleanTitle;
}
