// ============================================
// EDITOR LAYOUT
// ============================================
// Main layout for the page editor with sidebar and preview area.

'use client';

import { useEffect, useState } from 'react';
import { Company } from '@/types';
import { useEditorStore } from '@/hooks/use-editor-store';
import { EditorHeader } from './editor-header';
import { EditorSidebar } from './editor-sidebar';
import { EditorPreview } from './editor-preview';
import { Toaster } from '@/components/ui/sonner';

interface EditorLayoutProps {
  company: Company;
}

export function EditorLayout({ company }: EditorLayoutProps) {
  const { setCompany, sections } = useEditorStore();
  const [isMobilePreview, setIsMobilePreview] = useState(false);

  // Initialize store with company data
  useEffect(() => {
    setCompany(company);
  }, [company, setCompany]);

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <EditorHeader
        company={company}
        isMobilePreview={isMobilePreview}
        onToggleMobilePreview={() => setIsMobilePreview(!isMobilePreview)}
      />

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar - Editor Controls */}
        <EditorSidebar company={company} />

        {/* Preview Area */}
        <div className="flex-1 overflow-auto p-4 lg:p-8">
          <div
            className={`mx-auto transition-all duration-300 ${
              isMobilePreview
                ? 'max-w-[375px] shadow-2xl rounded-[40px] border-8 border-gray-800 overflow-hidden'
                : 'max-w-4xl'
            }`}
          >
            <EditorPreview sections={sections} company={company} />
          </div>
        </div>
      </div>

      {/* Toast notifications */}
      <Toaster position="bottom-right" />
    </div>
  );
}
