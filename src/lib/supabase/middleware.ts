// ============================================
// SUPABASE MIDDLEWARE CLIENT
// ============================================
// This client is specifically for Next.js middleware, which runs
// on the Edge (before every request reaches your pages).
//
// 📚 Next.js Concept: Middleware
// Middleware runs before every request. It's perfect for:
// - Authentication checks (redirect if not logged in)
// - Redirects based on user role
// - A/B testing
// - Geolocation-based routing

import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

/**
 * Updates the Supabase auth session in middleware.
 * This ensures the session stays fresh and handles cookie management.
 */
export async function updateSession(request: NextRequest) {
  // Create an unmodified response
  let supabaseResponse = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // IMPORTANT: DO NOT add code between createServerClient and
  // supabase.auth.getUser(). A simple mistake could make your
  // application very slow or have hard to debug issues.

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Protected routes - redirect to login if not authenticated
  const isProtectedRoute =
    request.nextUrl.pathname.includes('/edit') ||
    request.nextUrl.pathname.includes('/preview');

  if (isProtectedRoute && !user) {
    const url = request.nextUrl.clone();
    url.pathname = '/login';
    url.searchParams.set('redirectTo', request.nextUrl.pathname);
    return NextResponse.redirect(url);
  }

  // If user is logged in and trying to access login page, redirect to their company
  if (request.nextUrl.pathname === '/login' && user) {
    // We'll handle the redirect to the company page in the login component
    // after fetching the user's company
  }

  return supabaseResponse;
}
