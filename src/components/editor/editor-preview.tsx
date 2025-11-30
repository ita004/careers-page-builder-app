// ============================================
// EDITOR PREVIEW
// ============================================
// Live preview of the careers page as the user edits.

'use client';

import { Company, Section } from '@/types';
import { useEditorStore } from '@/hooks/use-editor-store';
import { SectionRenderer } from '@/components/careers/section-renderer';

interface EditorPreviewProps {
  sections: Section[];
  company: Company;
}

export function EditorPreview({ sections, company: initialCompany }: EditorPreviewProps) {
  // Use company from store for live updates, fallback to initial prop
  const storeCompany = useEditorStore((state) => state.company);
  const company = storeCompany || initialCompany;

  const visibleSections = sections
    .filter((s) => s.isVisible)
    .sort((a, b) => a.order - b.order);

  return (
    <div
      className="bg-white rounded-lg shadow-sm overflow-hidden min-h-[600px]"
      style={
        {
          '--primary-color': company.primary_color,
          '--secondary-color': company.secondary_color,
        } as React.CSSProperties
      }
    >
      {/* Preview content */}
      {visibleSections.length > 0 ? (
        <div>
          {visibleSections.map((section) => (
            <SectionRenderer
              key={section.id}
              section={section}
              company={company}
            />
          ))}

          {/* Jobs section placeholder */}
          <div id="jobs" className="py-16 px-6 bg-gray-50">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center mb-8">Open Positions</h2>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="bg-white p-6 rounded-lg border animate-pulse"
                  >
                    <div className="h-6 bg-gray-200 rounded w-1/3 mb-3" />
                    <div className="h-4 bg-gray-100 rounded w-1/4 mb-2" />
                    <div className="flex gap-2">
                      <div className="h-6 bg-gray-100 rounded-full w-20" />
                      <div className="h-6 bg-gray-100 rounded-full w-24" />
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-center text-gray-500 mt-4 text-sm">
                Jobs will appear here on your live page
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center h-[600px] text-gray-400">
          <div className="text-center">
            <p className="text-lg font-medium">No visible sections</p>
            <p className="text-sm">Add or enable sections to see a preview</p>
          </div>
        </div>
      )}
    </div>
  );
}
