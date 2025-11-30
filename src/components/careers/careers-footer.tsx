// ============================================
// CAREERS FOOTER
// ============================================

import { Company } from '@/types';

interface CareersFooterProps {
  company: Company;
}

export function CareersFooter({ company }: CareersFooterProps) {
  return (
    <footer className="py-8 px-6 bg-gray-900 text-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {company.logo_url && (
              <img
                src={company.logo_url}
                alt={company.name}
                className="h-8 object-contain brightness-0 invert"
              />
            )}
            <span className="font-semibold">{company.name}</span>
          </div>

          <p className="text-sm text-gray-400">
            &copy; {new Date().getFullYear()} {company.name}. All rights reserved.
          </p>

          <div className="text-sm text-gray-400">
            Powered by{' '}
            <a
              href="/"
              className="text-white hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Careers Page Builder
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
