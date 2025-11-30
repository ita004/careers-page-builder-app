// ============================================
// SUPABASE SERVER CLIENT
// ============================================
// This client is used in Server Components, API routes, and
// Server Actions. It handles cookies differently than the browser client.
//
// 📚 Next.js Concept: Server Components
// Server Components are the default in App Router. They:
// - Run only on the server (never sent to browser)
// - Can directly access databases, file systems
// - Can't use hooks like useState, useEffect
// - Are great for SEO (HTML is pre-rendered)

import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import type { Database } from '@/types';

/**
 * Creates a Supabase client for use in Server Components.
 * This handles reading/writing auth cookies on the server.
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // The `setAll` method was called from a Server Component.
            // This can be ignored if you have middleware refreshing
            // user sessions.
          }
        },
      },
    }
  );
}
