// ============================================
// PUBLIC CAREERS PAGE
// ============================================
// The public-facing careers page for candidates.
// This page is SEO-optimized with proper meta tags and structured data.
//
// 📚 Next.js Concept: Server Components for SEO
// This is a Server Component (no 'use client'), which means:
// - HTML is rendered on the server
// - Search engines can crawl the content
// - Fast initial load (no JS needed to see content)
// - We can fetch data directly without API calls

import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPublishedCompanyBySlug, getJobsForCompany, getJobFilterOptions } from '@/lib/supabase/queries';
import { SectionRenderer } from '@/components/careers/section-renderer';
import { JobsSection } from '@/components/careers/jobs-section';
import { CareersFooter } from '@/components/careers/careers-footer';

// Generate dynamic metadata for SEO
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const company = await getPublishedCompanyBySlug(slug);

  if (!company) {
    return {
      title: 'Company Not Found',
      description: 'The company you are looking for does not exist.',
    };
  }

  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
  const pageUrl = `${baseUrl}/${company.slug}/careers`;

  return {
    title: `Careers at ${company.name} | Join Our Team`,
    description:
      company.description ||
      `Explore career opportunities at ${company.name}. Find your next role and join our team.`,
    keywords: [
      company.name,
      'careers',
      'jobs',
      'hiring',
      'job openings',
      'employment',
    ],
    authors: [{ name: company.name }],
    openGraph: {
      title: `Careers at ${company.name}`,
      description:
        company.description ||
        `Explore career opportunities at ${company.name}`,
      url: pageUrl,
      siteName: company.name,
      images: company.banner_url
        ? [
            {
              url: company.banner_url,
              width: 1200,
              height: 630,
              alt: `${company.name} careers`,
            },
          ]
        : [],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `Careers at ${company.name}`,
      description:
        company.description ||
        `Explore career opportunities at ${company.name}`,
      images: company.banner_url ? [company.banner_url] : [],
    },
    alternates: {
      canonical: pageUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

interface CareersPageProps {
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

export default async function CareersPage({
  params,
  searchParams,
}: CareersPageProps) {
  const { slug } = await params;
  const filters = await searchParams;

  // Fetch company data
  const company = await getPublishedCompanyBySlug(slug);

  if (!company) {
    notFound();
  }

  // Fetch jobs with filters
  const jobs = await getJobsForCompany(company.id, {
    search: filters.search,
    location: filters.location,
    department: filters.department,
    workPolicy: filters.workPolicy as any,
    employmentType: filters.employmentType as any,
    experienceLevel: filters.experienceLevel as any,
    jobType: filters.jobType as any,
  });

  // Fetch filter options
  const filterOptions = await getJobFilterOptions(company.id);

  // Get visible sections
  const visibleSections = (company.sections || [])
    .filter((s) => s.isVisible)
    .sort((a, b) => a.order - b.order);

  // Generate JSON-LD structured data for SEO
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: company.name,
    description: company.description,
    url: `${process.env.NEXT_PUBLIC_APP_URL}/${company.slug}/careers`,
    logo: company.logo_url,
    sameAs: [],
    jobPosting: jobs.map((job) => ({
      '@type': 'JobPosting',
      title: job.title,
      description: job.description,
      datePosted: job.created_at,
      employmentType: job.employment_type.toUpperCase().replace('-', '_'),
      jobLocation: {
        '@type': 'Place',
        address: {
          '@type': 'PostalAddress',
          addressLocality: job.location.split(',')[0],
          addressCountry: job.location.split(',').pop()?.trim(),
        },
      },
      hiringOrganization: {
        '@type': 'Organization',
        name: company.name,
        logo: company.logo_url,
      },
      baseSalary: job.salary_range
        ? {
            '@type': 'MonetaryAmount',
            currency: job.salary_range.match(/USD|AED|SAR|INR/)?.[0] || 'USD',
            value: {
              '@type': 'QuantitativeValue',
              value: job.salary_range,
            },
          }
        : undefined,
    })),
  };

  return (
    <>
      {/* JSON-LD Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main
        className="min-h-screen"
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
