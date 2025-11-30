// ============================================
// COMPANY SERVER ACTIONS
// ============================================
// Server Actions for managing company data and settings.

'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import type { Section, Company } from '@/types';

/**
 * Update company branding settings
 */
export async function updateCompanyBranding(
  companyId: string,
  data: {
    name?: string;
    description?: string;
    logo_url?: string;
    banner_url?: string;
    video_url?: string;
    primary_color?: string;
    secondary_color?: string;
  }
) {
  const supabase = await createClient();

  // Verify user has access to this company
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return { error: 'Unauthorized' };
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: userData } = await (supabase as any)
    .from('users')
    .select('company_id')
    .eq('id', user.id)
    .single();

  if (userData?.company_id !== companyId) {
    return { error: 'Unauthorized' };
  }

  // Update company
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase as any)
    .from('companies')
    .update(data)
    .eq('id', companyId);

  if (error) {
    console.error('Error updating company:', error);
    return { error: error.message };
  }

  // Get company slug for revalidation
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: company } = await (supabase as any)
    .from('companies')
    .select('slug')
    .eq('id', companyId)
    .single();

  if (company?.slug) {
    revalidatePath(`/${company.slug}/edit`);
    revalidatePath(`/${company.slug}/preview`);
    revalidatePath(`/${company.slug}/careers`);
  }

  return { success: true };
}

/**
 * Update company sections (page content)
 */
export async function updateCompanySections(
  companyId: string,
  sections: Section[]
) {
  const supabase = await createClient();

  // Verify user has access
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return { error: 'Unauthorized' };
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: userData } = await (supabase as any)
    .from('users')
    .select('company_id')
    .eq('id', user.id)
    .single();

  if (userData?.company_id !== companyId) {
    return { error: 'Unauthorized' };
  }

  // Update sections
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase as any)
    .from('companies')
    .update({ sections })
    .eq('id', companyId);

  if (error) {
    console.error('Error updating sections:', error);
    return { error: error.message };
  }

  // Get company slug for revalidation
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: company } = await (supabase as any)
    .from('companies')
    .select('slug')
    .eq('id', companyId)
    .single();

  if (company?.slug) {
    revalidatePath(`/${company.slug}/edit`);
    revalidatePath(`/${company.slug}/preview`);
    revalidatePath(`/${company.slug}/careers`);
  }

  return { success: true };
}

/**
 * Toggle company publish status
 */
export async function toggleCompanyPublished(companyId: string, isPublished: boolean) {
  const supabase = await createClient();

  // Verify user has access
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return { error: 'Unauthorized' };
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: userData } = await (supabase as any)
    .from('users')
    .select('company_id')
    .eq('id', user.id)
    .single();

  if (userData?.company_id !== companyId) {
    return { error: 'Unauthorized' };
  }

  // Update publish status
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase as any)
    .from('companies')
    .update({ is_published: isPublished })
    .eq('id', companyId);

  if (error) {
    console.error('Error updating publish status:', error);
    return { error: error.message };
  }

  // Get company slug for revalidation
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: company } = await (supabase as any)
    .from('companies')
    .select('slug')
    .eq('id', companyId)
    .single();

  if (company?.slug) {
    revalidatePath(`/${company.slug}/edit`);
    revalidatePath(`/${company.slug}/preview`);
    revalidatePath(`/${company.slug}/careers`);
    revalidatePath('/'); // Revalidate homepage too
  }

  return { success: true };
}

/**
 * Get company with user verification
 */
export async function getCompanyForUser(): Promise<Company | null> {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: userData } = await (supabase as any)
    .from('users')
    .select('company_id')
    .eq('id', user.id)
    .single();

  if (!userData?.company_id) return null;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: company, error } = await (supabase as any)
    .from('companies')
    .select('*')
    .eq('id', userData.company_id)
    .single();

  if (error) {
    console.error('Error fetching company:', error);
    return null;
  }

  return company as Company;
}
