// src/lib/contact.ts
// Re-exports unified contact facts from the single siteConfig module (T5).

import { SITE_CONFIG } from './siteConfig';

export const CONTACT_INFO = SITE_CONFIG.contact;

/** Builds a clean WhatsApp click-to-chat URL pointing to the official unified number. */
export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
