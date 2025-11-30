// ============================================
// NEXT.JS MIDDLEWARE
// ============================================
// This file runs before every matched request.
// It's used for authentication and session management.
//
// 📚 Next.js Concept: Middleware
// - Runs on the Edge (very fast, globally distributed)
// - Can modify request/response
// - Can redirect, rewrite URLs
// - Can read/write cookies
// - Uses a special config to specify which routes it runs on

import { type NextRequest } from 'next/server';
import { updateSession } from '@/lib/supabase/middleware';

export async function middleware(request: NextRequest) {
  return await updateSession(request);
}

// Configure which routes middleware runs on
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico (favicon file)
     * - public files (images, etc.)
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
