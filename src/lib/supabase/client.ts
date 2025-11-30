// ============================================
// SUPABASE CLIENT (Browser)
// ============================================
// This client is used in client-side components (React components
// that run in the browser). It's created once and reused.
//
// 📚 Next.js Concept: Client vs Server Components
// - Client components run in the browser (use 'use client' directive)
// - Server components run on the server (default in App Router)
// - We need different Supabase clients for each environment

import { createBrowserClient } from '@supabase/ssr';
import type { Database } from '@/types';

/**
 * Creates a Supabase client for use in browser/client components.
 * This client handles authentication cookies automatically.
 */
export function createClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
