// ============================================
// HOMEPAGE
// ============================================
// Landing page showing featured companies and encouraging signups.

import Link from 'next/link';
import { getPublishedCompanies } from '@/lib/supabase/queries';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Briefcase,
  Palette,
  Smartphone,
  Search,
  ArrowRight,
  Building2,
} from 'lucide-react';

export default async function HomePage() {
  // Fetch published companies for the directory
  const companies = await getPublishedCompanies();

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
        <div className="max-w-6xl mx-auto px-6 py-20 md:py-32">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Build Beautiful Careers Pages That Convert
            </h1>
            <p className="text-xl md:text-2xl opacity-90 mb-8">
              Help candidates discover your company culture and find their dream
              role. No coding required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild className="bg-white text-blue-600 hover:bg-gray-100">
                <Link href="/login">
                  Get Started Free
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-white text-white hover:bg-white/10 bg-transparent"
              >
                <Link href="#companies">View Examples</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Everything You Need
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Create branded careers pages that showcase your company culture and
              make it easy for candidates to apply.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="p-6 text-center">
              <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Palette className="h-7 w-7 text-blue-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Brand Customization</h3>
              <p className="text-gray-600 text-sm">
                Match your careers page to your brand with custom colors, logos,
                and imagery.
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="w-14 h-14 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Briefcase className="h-7 w-7 text-green-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Job Management</h3>
              <p className="text-gray-600 text-sm">
                Easily create, edit, and manage job listings with rich details
                and filters.
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="w-14 h-14 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Smartphone className="h-7 w-7 text-purple-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Mobile Friendly</h3>
              <p className="text-gray-600 text-sm">
                Responsive design that looks great on any device, from desktop to
                mobile.
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="w-14 h-14 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Search className="h-7 w-7 text-orange-600" />
              </div>
              <h3 className="font-semibold text-lg mb-2">SEO Optimized</h3>
              <p className="text-gray-600 text-sm">
                Built-in SEO with meta tags and structured data to help
                candidates find you.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Companies Directory */}
      <section id="companies" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Companies Hiring Now
            </h2>
            <p className="text-lg text-gray-600">
              Explore careers pages built with our platform
            </p>
          </div>

          {companies.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {companies.map((company) => (
                <Link
                  key={company.id}
                  href={`/${company.slug}/careers`}
                  className="group"
                >
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow">
                    {/* Banner */}
                    <div
                      className="h-32 bg-gray-200"
                      style={{
                        backgroundColor: company.primary_color,
                        backgroundImage: company.banner_url
                          ? `url(${company.banner_url})`
                          : undefined,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                      }}
                    />
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        {company.logo_url ? (
                          <img
                            src={company.logo_url}
                            alt={company.name}
                            className="w-12 h-12 rounded-lg object-contain bg-white border"
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center">
                            <Building2 className="h-6 w-6 text-gray-400" />
                          </div>
                        )}
                        <div>
                          <h3 className="font-semibold group-hover:text-blue-600 transition-colors">
                            {company.name}
                          </h3>
                          <Badge variant="secondary" className="text-xs">
                            Hiring
                          </Badge>
                        </div>
                      </div>
                      {company.description && (
                        <p className="text-gray-600 text-sm line-clamp-2">
                          {company.description}
                        </p>
                      )}
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Building2 className="h-12 w-12 mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500">No companies yet. Be the first!</p>
              <Button asChild className="mt-4">
                <Link href="/login">Create Your Page</Link>
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Attract Top Talent?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Create your branded careers page in minutes. Free to get started.
          </p>
          <Button size="lg" asChild>
            <Link href="/login">
              Get Started Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-gray-950 text-gray-400">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="font-semibold text-white">Careers Page Builder</div>
          <p className="text-sm">
            &copy; {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
