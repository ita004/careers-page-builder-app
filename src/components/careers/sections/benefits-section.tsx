// ============================================
// BENEFITS SECTION
// ============================================

import { Company, BenefitsSection as BenefitsSectionType } from '@/types';
import { getIcon } from '@/lib/icons';

interface BenefitsSectionProps {
  section: BenefitsSectionType;
  company: Company;
}

export function BenefitsSection({ section, company }: BenefitsSectionProps) {
  const { data } = section;

  return (
    <section className="py-16 px-6 bg-white">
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

        {/* Benefits grid */}
        {data.benefits.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.benefits.map((benefit) => {
              const Icon = getIcon(benefit.icon);
              return (
                <div
                  key={benefit.id}
                  className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${company.primary_color}15` }}
                  >
                    <Icon
                      className="h-5 w-5"
                      style={{ color: company.primary_color }}
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{benefit.title}</h3>
                    <p className="text-gray-600 text-sm">{benefit.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
