// src/lib/contact.ts
export const CONTACT_INFO = {
  /** Official Saudi unified number (الرقم الموحد) */
  unifiedNumber: '920016581',
  unifiedTelHref: 'tel:920016581',
  /** Official WhatsApp Business number in international E.164 format without '+' */
  whatsappNumber: '966920016581',
  /** Secondary mobile phone number */
  mobileNumber: '0558837846',
  mobileTelHref: 'tel:0558837846',
  email: 'info@alghrbia.sa',
} as const;

/** Builds a clean WhatsApp click-to-chat URL pointing to the official unified number. */
export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${CONTACT_INFO.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
