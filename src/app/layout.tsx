// ============================================
// ROOT LAYOUT
// ============================================
// The root layout wraps all pages. It sets up:
// - Global styles
// - Fonts
// - Metadata defaults
//
// 📚 Next.js Concept: Layouts
// - Layouts are shared UI that wrap pages
// - They persist across route changes (no re-render)
// - Nested layouts are possible (e.g., dashboard layout)

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

// Load Inter font from Google Fonts
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

// Default metadata for SEO
export const metadata: Metadata = {
  title: {
    default: 'Careers Page Builder | Create Beautiful Careers Pages',
    template: '%s | Careers Page Builder',
  },
  description:
    'Build branded careers pages for your company. Showcase your culture, list jobs, and attract top talent.',
  keywords: [
    'careers page',
    'job listings',
    'recruitment',
    'hiring',
    'employer branding',
    'ATS',
  ],
  authors: [{ name: 'Careers Page Builder' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Careers Page Builder',
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
