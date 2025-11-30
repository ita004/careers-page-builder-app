// ============================================
// LOGIN FORM COMPONENT
// ============================================
// Client component that handles login/signup form interactions.
//
// 📚 Next.js Concept: Client Components
// This file starts with 'use client' because it needs:
// - useState for form state
// - Event handlers (onClick, onChange)
// - Browser APIs
// Server Components can't use these - they only run on the server.

'use client';

import { useState } from 'react';
import { useFormStatus } from 'react-dom';
import { signIn, signUp } from '@/lib/actions/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

interface LoginFormProps {
  redirectTo?: string;
}

// Submit button with loading state
function SubmitButton({ children }: { children: React.ReactNode }) {
  // 📚 useFormStatus hook gives us the pending state of the form
  // It automatically knows when the Server Action is running
  const { pending } = useFormStatus();

  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? 'Please wait...' : children}
    </Button>
  );
}

export function LoginForm({ redirectTo }: LoginFormProps) {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [slugPreview, setSlugPreview] = useState('');

  // Generate slug from company name
  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  // Handle login form submission
  async function handleLogin(formData: FormData) {
    setError(null);
    if (redirectTo) {
      formData.append('redirectTo', redirectTo);
    }
    const result = await signIn(formData);
    if (result?.error) {
      setError(result.error);
    }
  }

  // Handle signup form submission
  async function handleSignUp(formData: FormData) {
    setError(null);
    setSuccess(null);
    const result = await signUp(formData);
    if (result?.error) {
      setError(result.error);
    } else if (result?.success) {
      setSuccess(result.message);
    }
  }

  return (
    <Card>
      <Tabs defaultValue="login" className="w-full">
        <CardHeader>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Sign In</TabsTrigger>
            <TabsTrigger value="signup">Create Account</TabsTrigger>
          </TabsList>
        </CardHeader>

        <CardContent>
          {/* Success Message */}
          {success && (
            <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-md">
              <p className="text-sm text-green-600">{success}</p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {/* Login Tab */}
          <TabsContent value="login">
            <CardTitle className="text-xl mb-2">Welcome back</CardTitle>
            <CardDescription className="mb-6">
              Sign in to your account to manage your careers page
            </CardDescription>

            <form action={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="login-email">Email</Label>
                <Input
                  id="login-email"
                  name="email"
                  type="email"
                  placeholder="you@company.com"
                  required
                  autoComplete="email"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="login-password">Password</Label>
                <Input
                  id="login-password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  required
                  autoComplete="current-password"
                />
              </div>

              <SubmitButton>Sign In</SubmitButton>
            </form>
          </TabsContent>

          {/* Signup Tab */}
          <TabsContent value="signup">
            <CardTitle className="text-xl mb-2">Create your account</CardTitle>
            <CardDescription className="mb-6">
              Start building your branded careers page today
            </CardDescription>

            <form action={handleSignUp} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="signup-email">Email</Label>
                <Input
                  id="signup-email"
                  name="email"
                  type="email"
                  placeholder="you@company.com"
                  required
                  autoComplete="email"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="signup-password">Password</Label>
                <Input
                  id="signup-password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  required
                  minLength={6}
                  autoComplete="new-password"
                />
                <p className="text-xs text-gray-500">
                  Must be at least 6 characters
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="company-name">Company Name</Label>
                <Input
                  id="company-name"
                  name="companyName"
                  type="text"
                  placeholder="Acme Corporation"
                  required
                  onChange={(e) => setSlugPreview(generateSlug(e.target.value))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="company-slug">Company URL</Label>
                <div className="flex items-center">
                  <span className="text-sm text-gray-500 mr-1">
                    yoursite.com/
                  </span>
                  <Input
                    id="company-slug"
                    name="companySlug"
                    type="text"
                    placeholder="acme-corp"
                    required
                    pattern="[a-z0-9][a-z0-9\-]*[a-z0-9]"
                    value={slugPreview}
                    onChange={(e) => setSlugPreview(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                    className="flex-1"
                  />
                  <span className="text-sm text-gray-500 ml-1">/careers</span>
                </div>
                <p className="text-xs text-gray-500">
                  Only lowercase letters, numbers, and hyphens
                </p>
              </div>

              <SubmitButton>Create Account</SubmitButton>
            </form>
          </TabsContent>
        </CardContent>
      </Tabs>
    </Card>
  );
}
