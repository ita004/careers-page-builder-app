// ============================================
// 404 NOT FOUND PAGE
// ============================================

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Building2, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center">
        <Building2 className="h-16 w-16 mx-auto text-gray-300 mb-6" />
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Page Not Found</h1>
        <p className="text-lg text-gray-600 mb-8 max-w-md">
          The page you're looking for doesn't exist or the company hasn't
          published their careers page yet.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild>
            <Link href="/">
              <Home className="h-4 w-4 mr-2" />
              Go Home
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/login">Create Your Page</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
