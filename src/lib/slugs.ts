// src/lib/slugs.ts
// Stable Latin slug generator (^[a-z0-9-]+$) + canonical 301 redirect map for legacy Arabic URLs (T6).

const ARABIC_WORD_MAP: Record<string, string> = {
  شقة: 'apartment',
  شقه: 'apartment',
  فيلا: 'villa',
  فلة: 'villa',
  ملحق: 'annex',
  روف: 'roof',
  بنتهاوس: 'penthouse',
  دوبلكس: 'duplex',
  مشروع: 'project',
  مجمع: 'complex',
  غرفة: 'room',
  غرفه: 'room',
  غرفتين: '2-rooms',
  غرف: 'rooms',
  فاخرة: 'luxury',
  فاخره: 'luxury',
  فاخر: 'luxury',
  راقية: 'premium',
  راقيه: 'premium',
  راقي: 'premium',
  مميزة: 'featured',
  مميزه: 'featured',
  أمامية: 'front',
  امامية: 'front',
  خلفية: 'back',
  جدة: 'jeddah',
  جده: 'jeddah',
  الرياض: 'riyadh',
  مكة: 'makkah',
  مكه: 'makkah',
  الروضة: 'rowdah',
  السلامة: 'salama',
  السلام: 'salama',
  الصفا: 'safaa',
  النعيم: 'naeem',
  التيسير: 'tayseer',
  الربوة: 'rabwah',
  الربوه: 'rabwah',
  هايل: 'hail',
  فيو: 'view',
  أبو: 'abu',
  ابو: 'abu',
  أفينيو: 'avenue',
  افينيو: 'avenue',
  أمل: 'amal',
  امل: 'amal',
  ستارز: 'stars',
  ريناد: 'renad',
  غاليري: 'gallery',
  هتان: 'hattan',
  السعيد: 'saeed',
  مخطط: 'plan',
  حي: 'district',
};

const ARABIC_CHAR_MAP: Record<string, string> = {
  ا: 'a',
  أ: 'a',
  إ: 'i',
  آ: 'a',
  ب: 'b',
  ت: 't',
  ث: 'th',
  ج: 'j',
  ح: 'h',
  خ: 'kh',
  د: 'd',
  ذ: 'dh',
  ر: 'r',
  ز: 'z',
  س: 's',
  ش: 'sh',
  ص: 's',
  ض: 'd',
  ط: 't',
  ظ: 'z',
  ع: 'a',
  غ: 'gh',
  ف: 'f',
  ق: 'q',
  ك: 'k',
  ل: 'l',
  م: 'm',
  ن: 'n',
  ه: 'h',
  ة: 'a',
  و: 'w',
  ؤ: 'w',
  ي: 'y',
  ى: 'a',
  ئ: 'y',
  ء: '',
  '٠': '0',
  '١': '1',
  '٢': '2',
  '٣': '3',
  '٤': '4',
  '٥': '5',
  '٦': '6',
  '٧': '7',
  '٨': '8',
  '٩': '9',
};

const UNIT_TYPE_SLUG_PREFIX: Record<string, string> = {
  apartment: 'apartment',
  villa: 'villa',
  annex: 'annex',
  penthouse: 'penthouse',
  duplex: 'duplex',
};

/**
 * Generates a strict ASCII Latin slug matching ^[a-z0-9-]+$ from Arabic or English text.
 * Optionally prefixes the canonical unit type enum so slugs stay consistent with T15.
 */
export function generateLatinSlug(text: string, fallback = 'item', unitType?: string): string {
  const cleaned = (text || '')
    .normalize('NFKC')
    .replace(/[\u064B-\u065F\u0670]/g, '') // strip Arabic diacritics
    .trim();

  const tokens = cleaned
    .split(/[\s/_|،,.-]+/)
    .filter(Boolean)
    .map((token) => {
      const lower = token.toLowerCase();
      if (/^[a-z0-9]+$/.test(lower)) return lower;
      if (ARABIC_WORD_MAP[token]) return ARABIC_WORD_MAP[token];
      // Transliterate character by character
      let out = '';
      for (const ch of lower) {
        if (/[a-z0-9]/.test(ch)) {
          out += ch;
        } else if (ARABIC_CHAR_MAP[ch] !== undefined) {
          out += ARABIC_CHAR_MAP[ch];
        }
      }
      return out;
    })
    .filter(Boolean);

  if (unitType && UNIT_TYPE_SLUG_PREFIX[unitType]) {
    const prefix = UNIT_TYPE_SLUG_PREFIX[unitType];
    if (tokens[0] !== prefix) {
      tokens.unshift(prefix);
    }
  }

  const slug = tokens
    .join('-')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 72)
    .replace(/-$/g, '');

  return slug || fallback;
}

export function isValidLatinSlug(slug: string): boolean {
  return /^[a-z0-9-]+$/.test(slug);
}

/**
 * Canonical 301 redirect map for legacy Arabic URLs (and old brochure filenames).
 * Keys are decoded URL pathnames; values are canonical Latin URL pathnames.
 */
export const LEGACY_PATH_REDIRECTS: Record<string, string> = {
  // Legacy Arabic project URL -> Latin slug
  '/projects/هايل-فيو-166-1c1cf': '/projects/hail-view-166',
  // Legacy Arabic unit URLs -> Latin slugs
  '/property/شقه-راقيه-غرفتين-هايل-فيو-14msm': '/property/apartment-2-rooms-hail-view-14msm',
  '/property/شقه-فاخره-غرفتين-هايل-فيو-ofgm9': '/property/apartment-2-rooms-hail-view-ofgm9',
  // Legacy dead root brochure URLs -> canonical /brochures/<latin>.pdf
  '/brochure-abu-hail-avenue.pdf': '/brochures/abu-hail-avenue.pdf',
  '/brochure-amal-stars.pdf': '/brochures/amal-stars.pdf',
  '/brochure-hattan-tayseer.pdf': '/brochures/hattan-tayseer.pdf',
  '/brochure-renad-gallery.pdf': '/brochures/renad-gallery.pdf',
  '/brochure-salama-114.pdf': '/brochures/salama-114.pdf',
  '/brochure-هايل-فيو-166-1c1cf.pdf': '/brochures/hail-view-166.pdf',
  '/brochure-hail-view-166.pdf': '/brochures/hail-view-166.pdf',
};

/** Legacy slug aliases mapped to canonical Latin slugs for direct lookup/redirect inside dynamic routes. */
export const LEGACY_PROJECT_SLUG_MAP: Record<string, string> = {
  'هايل-فيو-166-1c1cf': 'hail-view-166',
};

export const LEGACY_PROPERTY_SLUG_MAP: Record<string, string> = {
  'شقه-راقيه-غرفتين-هايل-فيو-14msm': 'apartment-2-rooms-hail-view-14msm',
  'شقه-فاخره-غرفتين-هايل-فيو-ofgm9': 'apartment-2-rooms-hail-view-ofgm9',
};

export function resolveLegacyRedirectPath(pathname: string): string | null {
  let decoded = pathname;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    decoded = pathname;
  }
  const normalized = decoded.endsWith('/') && decoded.length > 1 ? decoded.slice(0, -1) : decoded;
  return LEGACY_PATH_REDIRECTS[normalized] || null;
}
