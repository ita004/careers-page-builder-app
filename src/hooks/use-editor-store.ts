// ============================================
// EDITOR STATE MANAGEMENT (Zustand)
// ============================================
// Zustand is a lightweight state management library.
// It's simpler than Redux but powerful enough for our needs.
//
// 📚 Zustand Concept:
// - Create a store with `create()`
// - Store is a hook that components can use
// - State updates are immutable (use spread operator)
// - No providers needed (unlike Context)

import { create } from 'zustand';
import type { Company, Section } from '@/types';

interface EditorState {
  // Company data
  company: Company | null;

  // Section editing
  sections: Section[];
  selectedSectionId: string | null;

  // UI state
  isDirty: boolean;
  isSaving: boolean;
  activeTab: 'sections' | 'branding' | 'jobs';

  // Actions
  setCompany: (company: Company) => void;
  updateCompany: (updates: Partial<Company>) => void;
  setSections: (sections: Section[]) => void;
  setSelectedSectionId: (id: string | null) => void;
  setActiveTab: (tab: 'sections' | 'branding' | 'jobs') => void;
  setIsDirty: (isDirty: boolean) => void;
  setIsSaving: (isSaving: boolean) => void;

  // Section operations
  addSection: (section: Section) => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  updateSection: (id: string, updates: any) => void;
  removeSection: (id: string) => void;
  reorderSections: (startIndex: number, endIndex: number) => void;
  toggleSectionVisibility: (id: string) => void;

  // Reset
  reset: () => void;
}

const initialState = {
  company: null,
  sections: [],
  selectedSectionId: null,
  isDirty: false,
  isSaving: false,
  activeTab: 'sections' as const,
};

export const useEditorStore = create<EditorState>((set, get) => ({
  ...initialState,

  setCompany: (company) => {
    set({
      company,
      sections: company.sections || [],
      isDirty: false
    });
  },

  updateCompany: (updates) => {
    const currentCompany = get().company;
    if (currentCompany) {
      set({
        company: { ...currentCompany, ...updates },
        isDirty: true
      });
    }
  },

  setSections: (sections) => {
    set({ sections, isDirty: true });
  },

  setSelectedSectionId: (id) => {
    set({ selectedSectionId: id });
  },

  setActiveTab: (tab) => {
    set({ activeTab: tab });
  },

  setIsDirty: (isDirty) => {
    set({ isDirty });
  },

  setIsSaving: (isSaving) => {
    set({ isSaving });
  },

  addSection: (section) => {
    const sections = get().sections;
    // Add section at the end with correct order
    const newSection = {
      ...section,
      order: sections.length,
    };
    set({
      sections: [...sections, newSection],
      selectedSectionId: section.id,
      isDirty: true
    });
  },

  updateSection: (id, updates) => {
    const sections = get().sections.map((section) =>
      section.id === id ? { ...section, ...updates } : section
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ) as any;
    set({ sections, isDirty: true });
  },

  removeSection: (id) => {
    const sections = get().sections
      .filter((section) => section.id !== id)
      .map((section, index) => ({ ...section, order: index }));

    set({
      sections,
      selectedSectionId: null,
      isDirty: true
    });
  },

  reorderSections: (startIndex, endIndex) => {
    const sections = Array.from(get().sections);
    const [removed] = sections.splice(startIndex, 1);
    sections.splice(endIndex, 0, removed);

    // Update order values
    const reorderedSections = sections.map((section, index) => ({
      ...section,
      order: index,
    }));

    set({ sections: reorderedSections, isDirty: true });
  },

  toggleSectionVisibility: (id) => {
    const sections = get().sections.map((section) =>
      section.id === id
        ? { ...section, isVisible: !section.isVisible }
        : section
    );
    set({ sections, isDirty: true });
  },

  reset: () => {
    set(initialState);
  },
}));
