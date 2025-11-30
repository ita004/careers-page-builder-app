// ============================================
// AUTHENTICATION SERVER ACTIONS
// ============================================
// Server Actions are functions that run on the server and can be
// called directly from Client Components. They're perfect for
// form submissions and mutations.
//
// 📚 Next.js Concept: Server Actions
// - Defined with 'use server' directive
// - Run only on the server (secure for DB operations)
// - Can be called from Client Components like regular functions
// - Automatically handle loading states with useFormStatus

'use server';

import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

/**
 * Sign in with email and password
 */
export async function signIn(formData: FormData) {
  const supabase = await createClient();

  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const redirectTo = formData.get('redirectTo') as string | null;

  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { error: error.message };
  }

  // Get user's company slug for redirect
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: userData } = await (supabase as any)
    .from('users')
    .select('company_id')
    .eq('id', data.user.id)
    .single();

  if (userData?.company_id) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { data: company } = await (supabase as any)
      .from('companies')
      .select('slug')
      .eq('id', userData.company_id)
      .single();

    if (company?.slug) {
      // Redirect to the specified URL or company edit page
      redirect(redirectTo || `/${company.slug}/edit`);
    }
  }

  // Fallback redirect
  redirect(redirectTo || '/');
}

/**
 * Sign up a new user and create their company
 */
export async function signUp(formData: FormData) {
  const supabase = await createClient();

  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const companyName = formData.get('companyName') as string;
  const companySlug = formData.get('companySlug') as string;

  // Validate slug format
  const slugRegex = /^[a-z0-9-]+$/;
  if (!slugRegex.test(companySlug)) {
    return { error: 'Slug can only contain lowercase letters, numbers, and hyphens' };
  }

  // Check if slug is already taken
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: existingCompany } = await (supabase as any)
    .from('companies')
    .select('id')
    .eq('slug', companySlug)
    .single();

  if (existingCompany) {
    return { error: 'This company URL is already taken. Please choose another.' };
  }

  // Create the company first (with default sections)
  const defaultSections = [
    {
      id: 'hero-1',
      type: 'hero',
      order: 0,
      isVisible: true,
      data: {
        headline: `Join ${companyName}`,
        subheadline: 'Help us build something amazing',
        ctaText: 'View Open Positions',
        ctaLink: '#jobs',
        backgroundImage: null,
      },
    },
    {
      id: 'about-1',
      type: 'about',
      order: 1,
      isVisible: true,
      data: {
        title: `About ${companyName}`,
        content: 'Tell your story here. What makes your company unique? What is your mission?',
        image: null,
      },
    },
  ];

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: company, error: companyError } = await (supabase as any)
    .from('companies')
    .insert({
      slug: companySlug,
      name: companyName,
      description: null,
      sections: defaultSections,
      is_published: false,
    })
    .select()
    .single();

  if (companyError) {
    console.error('Error creating company:', companyError);
    return { error: `Failed to create company: ${companyError.message}` };
  }

  // Sign up the user with company_id in metadata
  // The database trigger will create the user profile when email is confirmed
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        company_id: company.id,
        role: 'admin',
      },
      emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/${companySlug}/edit`,
    },
  });

  if (authError) {
    // Clean up company if auth fails
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await (supabase as any).from('companies').delete().eq('id', company.id);
    return { error: authError.message };
  }

  if (!authData.user) {
    // Clean up company if no user created
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    await (supabase as any).from('companies').delete().eq('id', company.id);
    return { error: 'Failed to create user account' };
  }

  // Return success message - user needs to confirm email
  return {
    success: true,
    message: 'Please check your email to confirm your account. Once confirmed, you can sign in to manage your careers page.',
    companySlug
  };
}

/**
 * Sign out the current user
 */
export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect('/login');
}

/**
 * Get the current authenticated user
 */
export async function getCurrentUser() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

/**
 * Check if the current user can access a company
 */
export async function canAccessCompany(companySlug: string): Promise<boolean> {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return false;

  // Get user's company
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: userData } = await (supabase as any)
    .from('users')
    .select('company_id')
    .eq('id', user.id)
    .single();

  if (!userData?.company_id) return false;

  // Check if the company slug matches
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data: company } = await (supabase as any)
    .from('companies')
    .select('slug')
    .eq('id', userData.company_id)
    .single();

  return company?.slug === companySlug;
}
