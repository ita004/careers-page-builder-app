// ============================================
// HERO SECTION
// ============================================

import { Company, HeroSection as HeroSectionType } from '@/types';
import { Button } from '@/components/ui/button';

interface HeroSectionProps {
  section: HeroSectionType;
  company: Company;
}

export function HeroSection({ section, company }: HeroSectionProps) {
  const { data } = section;

  return (
    <section
      className="relative py-24 px-6 text-center text-white"
      style={{
        backgroundColor: company.primary_color,
        backgroundImage: data.backgroundImage
          ? `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${data.backgroundImage})`
          : company.banner_url
          ? `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${company.banner_url})`
          : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Logo */}
        {company.logo_url && (
          <img
            src={company.logo_url}
            alt={`${company.name} logo`}
            className="h-16 mx-auto mb-8 object-contain"
          />
        )}

        {/* Headline */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
          {data.headline}
        </h1>

        {/* Subheadline */}
        {data.subheadline && (
          <p className="text-xl md:text-2xl opacity-90 mb-8 max-w-2xl mx-auto">
            {data.subheadline}
          </p>
        )}

        {/* CTA Button */}
        {data.ctaText && (
          <Button
            asChild
            size="lg"
            className="bg-white hover:bg-gray-100 text-gray-900"
          >
            <a href={data.ctaLink || '#jobs'}>{data.ctaText}</a>
          </Button>
        )}
      </div>
    </section>
  );
}
