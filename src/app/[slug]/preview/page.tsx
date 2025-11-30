// ============================================
// PREVIEW PAGE
// ============================================
// Preview the careers page before publishing.
// Similar to the public careers page but with a preview banner.

import { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { getCompanyBySlug, getJobsForCompany, getJobFilterOptions } from '@/lib/supabase/queries';
import { canAccessCompany } from '@/lib/actions/auth';
import { SectionRenderer } from '@/components/careers/section-renderer';
import { JobsSection } from '@/components/careers/jobs-section';
import { CareersFooter } from '@/components/careers/careers-footer';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Eye } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Preview | Careers Page Builder',
  robots: 'noindex, nofollow', // Don't index preview pages
};

interface PreviewPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{
    search?: string;
    location?: string;
    department?: string;
    workPolicy?: string;
    employmentType?: string;
    experienceLevel?: string;
    jobType?: string;
  }>;
}

export default async function PreviewPage({
  params,
  searchParams,
}: PreviewPageProps) {
  const { slug } = await params;
  const filters = await searchParams;

  // Check authentication
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/login?redirectTo=/${slug}/preview`);
  }

  // Check if user can access this company
  const hasAccess = await canAccessCompany(slug);
  if (!hasAccess) {
    redirect('/login');
  }

  // Fetch company (including unpublished)
  const company = await getCompanyBySlug(slug);

  if (!company) {
    notFound();
  }

  // Fetch all jobs (including inactive for preview)
  const jobs = await getJobsForCompany(company.id, {
    search: filters.search,
    location: filters.location,
    department: filters.department,
    workPolicy: filters.workPolicy as any,
    employmentType: filters.employmentType as any,
    experienceLevel: filters.experienceLevel as any,
    jobType: filters.jobType as any,
  }, false); // Include inactive jobs

  // Fetch filter options
  const filterOptions = await getJobFilterOptions(company.id);

  // Get visible sections
  const visibleSections = (company.sections || [])
    .filter((s) => s.isVisible)
    .sort((a, b) => a.order - b.order);

  return (
    <>
      {/* Preview Banner */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-yellow-500 text-yellow-900 px-4 py-2">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Eye className="h-4 w-4" />
            <span className="font-medium">Preview Mode</span>
            <span className="text-sm opacity-75">
              {company.is_published ? '(Published)' : '(Draft - Not visible to public)'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              asChild
              className="bg-white/80 hover:bg-white"
            >
              <Link href={`/${slug}/edit`}>
                <ArrowLeft className="h-4 w-4 mr-1" />
                Back to Editor
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Page Content (with top padding for banner) */}
      <main
        className="min-h-screen pt-10"
        style={
          {
            '--primary-color': company.primary_color,
            '--secondary-color': company.secondary_color,
          } as React.CSSProperties
        }
      >
        {/* Render page sections */}
        {visibleSections.map((section) => (
          <SectionRenderer
            key={section.id}
            section={section}
            company={company}
          />
        ))}

        {/* Jobs section */}
        <JobsSection
          jobs={jobs}
          company={company}
          filterOptions={filterOptions}
          currentFilters={filters}
        />

        {/* Footer */}
        <CareersFooter company={company} />
      </main>
    </>
  );
}
