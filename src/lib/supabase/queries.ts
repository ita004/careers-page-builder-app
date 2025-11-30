// ============================================
// DATABASE QUERIES
// ============================================
// Centralized database queries for type-safe data fetching.
// These functions abstract away direct Supabase calls and
// provide a clean API for components to use.

import { createClient } from './server';
import type { Company, Job, JobFilters } from '@/types';

// ============================================
// COMPANY QUERIES
// ============================================

/**
 * Get a company by its slug
 * Used for both public careers pages and edit pages
 */
export async function getCompanyBySlug(slug: string): Promise<Company | null> {
  const supabase = await createClient();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error } = await (supabase as any)
    .from('companies')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error) {
    console.error('Error fetching company:', error);
    return null;
  }

  return data as Company;
}

/**
 * Get a published company by slug (for public pages)
 */
export async function getPublishedCompanyBySlug(slug: string): Promise<Company | null> {
  const supabase = await createClient();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error } = await (supabase as any)
    .from('companies')
    .select('*')
    .eq('slug', slug)
    .eq('is_published', true)
    .single();

  if (error) {
    console.error('Error fetching published company:', error);
    return null;
  }

  return data as Company;
}

/**
 * Get all published companies (for homepage/directory)
 */
export async function getPublishedCompanies(): Promise<Company[]> {
  const supabase = await createClient();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error } = await (supabase as any)
    .from('companies')
    .select('*')
    .eq('is_published', true)
    .order('name');

  if (error) {
    console.error('Error fetching companies:', error);
    return [];
  }

  return data as Company[];
}

/**
 * Update company settings
 */
export async function updateCompany(
  companyId: string,
  updates: Partial<Company>
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase as any)
    .from('companies')
    .update(updates)
    .eq('id', companyId);

  if (error) {
    console.error('Error updating company:', error);
    return { success: false, error: error.message };
  }

  return { success: true };
}

// ============================================
// JOB QUERIES
// ============================================

/**
 * Get jobs for a company with optional filters
 */
export async function getJobsForCompany(
  companyId: string,
  filters?: JobFilters,
  activeOnly: boolean = true
): Promise<Job[]> {
  const supabase = await createClient();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let query = (supabase as any)
    .from('jobs')
    .select('*')
    .eq('company_id', companyId);

  // Only show active jobs for public pages
  if (activeOnly) {
    query = query.eq('is_active', true);
  }

  // Apply filters
  if (filters?.search) {
    query = query.ilike('title', `%${filters.search}%`);
  }
  if (filters?.location) {
    query = query.ilike('location', `%${filters.location}%`);
  }
  if (filters?.department) {
    query = query.eq('department', filters.department);
  }
  if (filters?.workPolicy) {
    query = query.eq('work_policy', filters.workPolicy);
  }
  if (filters?.employmentType) {
    query = query.eq('employment_type', filters.employmentType);
  }
  if (filters?.experienceLevel) {
    query = query.eq('experience_level', filters.experienceLevel);
  }
  if (filters?.jobType) {
    query = query.eq('job_type', filters.jobType);
  }

  // Order by most recent
  query = query.order('created_at', { ascending: false });

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching jobs:', error);
    return [];
  }

  return data as Job[];
}

/**
 * Get a single job by company slug and job slug
 */
export async function getJobBySlug(
  companySlug: string,
  jobSlug: string
): Promise<{ company: Company; job: Job } | null> {
  const supabase = await createClient();

  // First get the company
  const company = await getPublishedCompanyBySlug(companySlug);
  if (!company) return null;

  // Then get the job
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: job, error } = await (supabase as any)
    .from('jobs')
    .select('*')
    .eq('company_id', company.id)
    .eq('slug', jobSlug)
    .eq('is_active', true)
    .single();

  if (error || !job) {
    console.error('Error fetching job:', error);
    return null;
  }

  return { company, job: job as Job };
}

/**
 * Get unique filter options for a company's jobs
 * Used to populate filter dropdowns
 */
export async function getJobFilterOptions(companyId: string): Promise<{
  locations: string[];
  departments: string[];
}> {
  const supabase = await createClient();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error } = await (supabase as any)
    .from('jobs')
    .select('location, department')
    .eq('company_id', companyId)
    .eq('is_active', true);

  if (error || !data) {
    console.error('Error fetching filter options:', error);
    return { locations: [], departments: [] };
  }

  // Extract unique values
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const locations = [...new Set(data.map((j: any) => j.location))].sort() as string[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const departments = [...new Set(data.map((j: any) => j.department))].sort() as string[];

  return { locations, departments };
}

/**
 * Create a new job
 */
export async function createJob(
  job: Omit<Job, 'id' | 'created_at' | 'updated_at'>
): Promise<{ success: boolean; data?: Job; error?: string }> {
  const supabase = await createClient();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error } = await (supabase as any)
    .from('jobs')
    .insert(job)
    .select()
    .single();

  if (error) {
    console.error('Error creating job:', error);
    return { success: false, error: error.message };
  }

  return { success: true, data: data as Job };
}

/**
 * Update an existing job
 */
export async function updateJob(
  jobId: string,
  updates: Partial<Job>
): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase as any)
    .from('jobs')
    .update(updates)
    .eq('id', jobId);

  if (error) {
    console.error('Error updating job:', error);
    return { success: false, error: error.message };
  }

  return { success: true };
}

/**
 * Delete a job
 */
export async function deleteJob(jobId: string): Promise<{ success: boolean; error?: string }> {
  const supabase = await createClient();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { error } = await (supabase as any)
    .from('jobs')
    .delete()
    .eq('id', jobId);

  if (error) {
    console.error('Error deleting job:', error);
    return { success: false, error: error.message };
  }

  return { success: true };
}

// ============================================
// USER QUERIES
// ============================================

/**
 * Get current user's company
 */
export async function getCurrentUserCompany(): Promise<Company | null> {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  // Get user's company_id from users table
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: userData, error: userError } = await (supabase as any)
    .from('users')
    .select('company_id')
    .eq('id', user.id)
    .single();

  if (userError || !userData?.company_id) {
    console.error('Error fetching user company:', userError);
    return null;
  }

  // Get the company
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: company, error: companyError } = await (supabase as any)
    .from('companies')
    .select('*')
    .eq('id', userData.company_id)
    .single();

  if (companyError) {
    console.error('Error fetching company:', companyError);
    return null;
  }

  return company as Company;
}
