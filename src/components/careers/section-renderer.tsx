// ============================================
// SECTION RENDERER
// ============================================
// Renders different section types for the careers page.

import { Company, Section } from '@/types';
import { HeroSection } from './sections/hero-section';
import { AboutSection } from './sections/about-section';
import { CultureSection } from './sections/culture-section';
import { BenefitsSection } from './sections/benefits-section';
import { ValuesSection } from './sections/values-section';
import { VideoSection } from './sections/video-section';
import { CustomSection } from './sections/custom-section';

interface SectionRendererProps {
  section: Section;
  company: Company;
}

export function SectionRenderer({ section, company }: SectionRendererProps) {
  switch (section.type) {
    case 'hero':
      return <HeroSection section={section} company={company} />;
    case 'about':
      return <AboutSection section={section} company={company} />;
    case 'culture':
      return <CultureSection section={section} company={company} />;
    case 'benefits':
      return <BenefitsSection section={section} company={company} />;
    case 'values':
      return <ValuesSection section={section} company={company} />;
    case 'video':
      return <VideoSection section={section} company={company} />;
    case 'custom':
      return <CustomSection section={section} company={company} />;
    // Team, testimonials, gallery can be added similarly
    default:
      return null;
  }
}
