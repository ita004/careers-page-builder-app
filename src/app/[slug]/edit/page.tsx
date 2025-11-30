// ============================================
// COMPANY EDIT PAGE
// ============================================
// This is where recruiters customize their careers page.
// It's a protected route (requires authentication).
//
// 📚 Next.js Concept: Dynamic Routes
// The [slug] folder creates a dynamic route segment.
// Whatever value is in the URL becomes available as params.slug
// Example: /acme-corp/edit → params.slug = "acme-corp"

import { Metadata } from 'next';
import { notFound, redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { getCompanyBySlug } from '@/lib/supabase/queries';
import { canAccessCompany } from '@/lib/actions/auth';
import { EditorLayout } from '@/components/editor/editor-layout';

// Dynamic metadata based on company
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const company = await getCompanyBySlug(slug);

  if (!company) {
    return { title: 'Company Not Found' };
  }

  return {
    title: `Edit ${company.name} | Careers Page Builder`,
    description: `Customize the careers page for ${company.name}`,
    // Prevent search engines from indexing edit pages
    robots: 'noindex, nofollow',
  };
}

interface EditPageProps {
  params: Promise<{ slug: string }>;
}

export default async function EditPage({ params }: EditPageProps) {
  const { slug } = await params;

  // Check authentication
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/login?redirectTo=/${slug}/edit`);
  }

  // Check if user can access this company
  const hasAccess = await canAccessCompany(slug);
  if (!hasAccess) {
    // User is logged in but doesn't own this company
    redirect('/login');
  }

  // Get company data
  const company = await getCompanyBySlug(slug);

  if (!company) {
    notFound();
  }

  return <EditorLayout company={company} />;
}
