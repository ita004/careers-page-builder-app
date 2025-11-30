// ============================================
// EDITOR SIDEBAR
// ============================================
// Left sidebar with tabs for editing sections, branding, and jobs.

'use client';

import { Company } from '@/types';
import { useEditorStore } from '@/hooks/use-editor-store';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SectionsList } from './sections-list';
import { BrandingEditor } from './branding-editor';
import { JobsManager } from './jobs-manager';
import { LayoutGrid, Palette, Briefcase } from 'lucide-react';

interface EditorSidebarProps {
  company: Company;
}

export function EditorSidebar({ company }: EditorSidebarProps) {
  const { activeTab, setActiveTab } = useEditorStore();

  return (
    <div className="w-80 lg:w-96 bg-white border-r flex flex-col h-full overflow-hidden">
      <Tabs
        value={activeTab}
        onValueChange={(value) => setActiveTab(value as typeof activeTab)}
        className="flex flex-col h-full overflow-hidden"
      >
        <TabsList className="grid w-full grid-cols-3 rounded-none border-b h-12 flex-shrink-0">
          <TabsTrigger value="sections" className="gap-2 data-[state=active]:bg-blue-50">
            <LayoutGrid className="h-4 w-4" />
            <span className="hidden lg:inline">Sections</span>
          </TabsTrigger>
          <TabsTrigger value="branding" className="gap-2 data-[state=active]:bg-blue-50">
            <Palette className="h-4 w-4" />
            <span className="hidden lg:inline">Branding</span>
          </TabsTrigger>
          <TabsTrigger value="jobs" className="gap-2 data-[state=active]:bg-blue-50">
            <Briefcase className="h-4 w-4" />
            <span className="hidden lg:inline">Jobs</span>
          </TabsTrigger>
        </TabsList>

        <div className="flex-1 overflow-y-auto">
          <TabsContent value="sections" className="m-0 p-4">
            <SectionsList company={company} />
          </TabsContent>

          <TabsContent value="branding" className="m-0 p-4">
            <BrandingEditor company={company} />
          </TabsContent>

          <TabsContent value="jobs" className="m-0 p-4">
            <JobsManager company={company} />
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
