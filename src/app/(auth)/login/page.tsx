// ============================================
// LOGIN PAGE
// ============================================
// This page handles both login and signup for recruiters.
// It uses Server Actions for form handling.
//
// 📚 Next.js Concept: Route Groups
// The (auth) folder is a "route group" - the parentheses mean
// this folder doesn't affect the URL. So this page renders at /login
// not /(auth)/login. Route groups help organize related pages.

import { Metadata } from 'next';
import { LoginForm } from './login-form';

export const metadata: Metadata = {
  title: 'Login | Careers Page Builder',
  description: 'Sign in to manage your company careers page',
};

// Get redirectTo from search params
interface LoginPageProps {
  searchParams: Promise<{ redirectTo?: string }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { redirectTo } = await searchParams;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Careers Page Builder
          </h1>
          <p className="mt-2 text-gray-600">
            Create beautiful, branded careers pages for your company
          </p>
        </div>

        {/* Login Form */}
        <LoginForm redirectTo={redirectTo} />

        {/* Footer */}
        <p className="text-center text-sm text-gray-500">
          By signing in, you agree to our Terms of Service and Privacy Policy
        </p>
      </div>
    </div>
  );
}
