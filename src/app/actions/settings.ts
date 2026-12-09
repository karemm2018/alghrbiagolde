// src/app/actions/settings.ts
'use server';

import { revalidatePath, revalidateTag } from 'next/cache';
import { getSupabaseServerClient } from '@/lib/supabase/server';
import { getSupabaseAdminClient } from '@/lib/supabase/admin';

export interface SiteSettingsPayload {
  heroTitle: string;
  heroSubtitle: string;
  sliderImages: string[];
  stats: { projects: number; units: number; clients: number; years: number };
  contactInfo: { unified_number: string; mobile: string; email: string; address: string };
  seoHome: { title: string; description: string; ogImage?: string };
}

export async function getSiteSettingsAdmin(): Promise<Record<string, Record<string, unknown>>> {
  try {
    const supabase = getSupabaseAdminClient() as any;
    const { data, error } = await supabase.from('site_settings').select('id, value');
    if (error) throw error;
    const map: Record<string, Record<string, unknown>> = {};
    for (const row of data || []) {
      map[row.id] = row.value || {};
    }
    return map;
  } catch (err) {
    console.error('[settings] Failed to fetch site_settings:', err);
    return {};
  }
}

export async function saveSiteSettingsAdmin(payload: SiteSettingsPayload) {
  try {
    const supabase = (await getSupabaseServerClient()) as any;
    const { data: authData } = await supabase.auth.getUser();
    if (!authData?.user) {
      return { success: false, error: 'يجب تسجيل الدخول لحفظ الإعدادات' };
    }

    const admin = getSupabaseAdminClient() as any;
    const now = new Date().toISOString();

    const rows = [
      { id: 'hero_title', value: { ar: payload.heroTitle.trim() }, updated_at: now, updated_by: authData.user.id },
      { id: 'hero_subtitle', value: { ar: payload.heroSubtitle.trim() }, updated_at: now, updated_by: authData.user.id },
      { id: 'hero_images', value: { images: payload.sliderImages }, updated_at: now, updated_by: authData.user.id },
      { id: 'stats', value: payload.stats, updated_at: now, updated_by: authData.user.id },
      { id: 'contact_info', value: payload.contactInfo, updated_at: now, updated_by: authData.user.id },
      {
        id: 'seo_home',
        value: {
          title: payload.seoHome.title.trim(),
          description: payload.seoHome.description.trim(),
          ...(payload.seoHome.ogImage?.trim() ? { ogImage: payload.seoHome.ogImage.trim() } : {}),
        },
        updated_at: now,
        updated_by: authData.user.id,
      },
    ];

    const { error } = await admin.from('site_settings').upsert(rows, { onConflict: 'id' });
    if (error) throw error;

    revalidateTag('site-settings', { expire: 0 });
    revalidateTag('catalog', { expire: 0 });
    revalidatePath('/', 'layout');

    return { success: true };
  } catch (err: any) {
    console.error('[settings] Failed to save site_settings:', err);
    return { success: false, error: err?.message || 'فشل حفظ الإعدادات' };
  }
}
