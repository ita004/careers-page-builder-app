// ============================================
// VALUES SECTION
// ============================================

import { Company, ValuesSection as ValuesSectionType } from '@/types';
import { getIcon } from '@/lib/icons';

interface ValuesSectionProps {
  section: ValuesSectionType;
  company: Company;
}

export function ValuesSection({ section, company }: ValuesSectionProps) {
  const { data } = section;

  return (
    <section
      className="py-16 px-6"
      style={{ backgroundColor: `${company.primary_color}08` }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ color: company.primary_color }}
          >
            {data.title}
          </h2>
        </div>

        {/* Values grid */}
        {data.values.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {data.values.map((value) => {
              const Icon = getIcon(value.icon);
              return (
                <div
                  key={value.id}
                  className="text-center p-6 bg-white rounded-lg shadow-sm"
                >
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ backgroundColor: `${company.primary_color}15` }}
                  >
                    <Icon
                      className="h-7 w-7"
                      style={{ color: company.primary_color }}
                    />
                  </div>
                  <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                  <p className="text-gray-600 text-sm">{value.description}</p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
