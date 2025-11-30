// ============================================
// ABOUT SECTION
// ============================================

import { Company, AboutSection as AboutSectionType } from '@/types';

interface AboutSectionProps {
  section: AboutSectionType;
  company: Company;
}

export function AboutSection({ section, company }: AboutSectionProps) {
  const { data } = section;

  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className={`grid ${data.image ? 'md:grid-cols-2' : ''} gap-12 items-center`}>
          {/* Content */}
          <div>
            <h2
              className="text-3xl md:text-4xl font-bold mb-6"
              style={{ color: company.primary_color }}
            >
              {data.title}
            </h2>
            <div className="prose prose-lg max-w-none text-gray-600">
              {data.content.split('\n').map((paragraph, index) => (
                <p key={index} className="mb-4">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Image */}
          {data.image && (
            <div className="relative">
              <img
                src={data.image}
                alt={data.title}
                className="rounded-lg shadow-lg w-full h-auto object-cover"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
