// src/app/actions/submissions.ts
'use server';

import { z } from 'zod';
import { getSupabaseServerClient } from '../../lib/supabase/server';
import { revalidatePath } from 'next/cache';

const createSubmissionSchema = z.object({
  name: z.string().trim().min(2, 'الرجاء إدخال الاسم'),
  phone: z.string().trim().min(8, 'رقم الجوال يجب أن يكون 8 أرقام على الأقل'),
  email: z.string().trim().email('البريد الإلكتروني غير صحيح').optional().or(z.literal('')),
  subject: z.string().trim().max(240).optional(),
  message: z.string().trim().max(4000).optional(),
  type: z.enum(['contact', 'inquiry', 'property_inquiry']),
  resident_type: z.string().trim().max(60).optional(),
  notes: z.string().trim().max(4000).optional(),
  property_id: z.string().uuid().optional().or(z.literal('')),
  project_id: z.string().uuid().optional().or(z.literal('')),
});

export interface Submission {
  id: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  type: 'contact' | 'inquiry' | 'property_inquiry';
  resident_type: string;
  status: 'new' | 'reviewed' | 'closed';
  created_at: string;
  notes?: string;
  property_id?: string;
  project_id?: string;
}

// Fetch all submissions from the database (returns empty array if none exist)
export async function getSubmissionsList(): Promise<Submission[]> {
  try {
    const supabase = (await getSupabaseServerClient()) as any;
    const { data, error } = await supabase
      .from('submissions')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    if (data && data.length > 0) {
      return data.map((sub: any) => ({
        id: sub.id,
        name: sub.name,
        phone: sub.phone,
        email: sub.email || '',
        subject: sub.subject || '',
        message: sub.message || '',
        type: sub.type,
        resident_type: sub.resident_type || 'citizen',
        status: sub.status,
        created_at: sub.created_at,
        notes: sub.notes || '',
        property_id: sub.property_id,
        project_id: sub.project_id
      }));
    }

    return [];
  } catch (err: any) {
    console.error('Error fetching submissions list:', err);
    return [];
  }
}

// Create a new submission from the frontend forms (validated server-side with Zod, T26)
export async function createSubmission(payload: Omit<Submission, 'id' | 'created_at' | 'status' | 'email'> & { email?: string }): Promise<{ success: boolean; data?: any; error?: string }> {
  try {
    const parsed = createSubmissionSchema.safeParse(payload);
    if (!parsed.success) {
      return {
        success: false,
        error: parsed.error.issues[0]?.message || 'الرجاء التأكد من صحة البيانات المدخلة',
      };
    }

    const valid = parsed.data;
    const supabase = (await getSupabaseServerClient()) as any;
    const { error } = await supabase
      .from('submissions')
      .insert([
        {
          type: valid.type,
          resident_type: valid.resident_type || 'citizen',
          name: valid.name,
          phone: valid.phone,
          email: valid.email || null,
          subject: valid.subject || null,
          message: valid.message || null,
          property_id: valid.property_id || null,
          project_id: valid.project_id || null,
          status: 'new'
        }
      ]);

    if (error) throw error;
    
    revalidatePath('/algharbia-cp');
    revalidatePath('/algharbia-cp/submissions');
    return { success: true };
  } catch (err: any) {
    console.error('Error creating submission:', err);
    return { success: false, error: err.message || 'حدث خطأ أثناء إرسال طلبك' };
  }
}

// Update status of a submission
export async function updateSubmissionStatus(id: string, status: 'new' | 'reviewed' | 'closed'): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = (await getSupabaseServerClient()) as any;
    const { error } = await supabase
      .from('submissions')
      .update({ status })
      .eq('id', id);

    if (error) throw error;

    revalidatePath('/algharbia-cp');
    revalidatePath('/algharbia-cp/submissions');
    return { success: true };
  } catch (err: any) {
    console.error('Error updating submission status:', err);
    return { success: false, error: err.message || 'فشل تحديث حالة الاستفسار' };
  }
}

// Update admin notes of a submission
export async function updateSubmissionNotes(id: string, notes: string): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = (await getSupabaseServerClient()) as any;
    const { error } = await supabase
      .from('submissions')
      .update({ notes })
      .eq('id', id);

    if (error) throw error;

    revalidatePath('/algharbia-cp/submissions');
    return { success: true };
  } catch (err: any) {
    console.error('Error updating submission notes:', err);
    return { success: false, error: err.message || 'فشل تحديث الملاحظات الإدارية' };
  }
}

// Delete a submission
export async function deleteSubmissionAction(id: string): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = (await getSupabaseServerClient()) as any;
    const { error } = await supabase
      .from('submissions')
      .delete()
      .eq('id', id);

    if (error) throw error;

    revalidatePath('/algharbia-cp');
    revalidatePath('/algharbia-cp/submissions');
    return { success: true };
  } catch (err: any) {
    console.error('Error deleting submission:', err);
    return { success: false, error: err.message || 'فشل حذف الاستفسار' };
  }
}

// Fetch dashboard counts dynamically from database
export async function getDashboardStats(): Promise<{ properties: number; projects: number; newSubmissions: number }> {
  try {
    const supabase = (await getSupabaseServerClient()) as any;
    
    // Properties count
    const { count: propertiesCount } = await supabase
      .from('properties')
      .select('*', { count: 'exact', head: true });
      
    // Projects count
    const { count: projectsCount } = await supabase
      .from('projects')
      .select('*', { count: 'exact', head: true });
      
    // New submissions count
    const { count: submissionsCount } = await supabase
      .from('submissions')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'new');
      
    return {
      properties: propertiesCount || 0,
      projects: projectsCount || 0,
      newSubmissions: submissionsCount || 0
    };
  } catch (err) {
    console.error('Error fetching dashboard stats:', err);
    return {
      properties: 0,
      projects: 0,
      newSubmissions: 0
    };
  }
}
