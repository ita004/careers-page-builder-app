// ============================================
// CUSTOM SECTION
// ============================================

import { Company, CustomSection as CustomSectionType } from '@/types';

interface CustomSectionProps {
  section: CustomSectionType;
  company: Company;
}

export function CustomSection({ section, company }: CustomSectionProps) {
  const { data } = section;

  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        {data.title && (
          <h2
            className="text-3xl md:text-4xl font-bold mb-8 text-center"
            style={{ color: company.primary_color }}
          >
            {data.title}
          </h2>
        )}

        {/* Content */}
        <div
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: data.content }}
        />
      </div>
    </section>
  );
}
