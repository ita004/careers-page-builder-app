// ============================================
// CULTURE SECTION
// ============================================

import { Company, CultureSection as CultureSectionType } from '@/types';
import { getIcon } from '@/lib/icons';

interface CultureSectionProps {
  section: CultureSectionType;
  company: Company;
}

export function CultureSection({ section, company }: CultureSectionProps) {
  const { data } = section;

  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: company.primary_color }}
          >
            {data.title}
          </h2>
          {data.description && (
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {data.description}
            </p>
          )}
        </div>

        {/* Items grid */}
        {data.items.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {data.items.map((item) => {
              const Icon = getIcon(item.icon);
              return (
                <div
                  key={item.id}
                  className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow"
                >
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${company.primary_color}15` }}
                  >
                    <Icon
                      className="h-6 w-6"
                      style={{ color: company.primary_color }}
                    />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
