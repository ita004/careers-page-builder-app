// ============================================
// SECTIONS LIST
// ============================================
// Drag-and-drop list of sections with add/edit/delete controls.

'use client';

import { useState } from 'react';
import { Company, Section, SectionType } from '@/types';
import { useEditorStore } from '@/hooks/use-editor-store';
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from '@hello-pangea/dnd';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  GripVertical,
  Plus,
  Eye,
  EyeOff,
  Trash2,
  Edit,
  LayoutTemplate,
  FileText,
  Heart,
  Gift,
  Users,
  Quote,
  Star,
  Image,
  Video,
  Code,
} from 'lucide-react';
import { SectionEditor } from './section-editor';

interface SectionsListProps {
  company: Company;
}

// Section type configuration
const sectionTypes: {
  type: SectionType;
  label: string;
  icon: typeof LayoutTemplate;
  description: string;
}[] = [
  { type: 'hero', label: 'Hero', icon: LayoutTemplate, description: 'Main banner section' },
  { type: 'about', label: 'About', icon: FileText, description: 'Company description' },
  { type: 'culture', label: 'Culture', icon: Heart, description: 'Life at the company' },
  { type: 'benefits', label: 'Benefits', icon: Gift, description: 'Perks and benefits' },
  { type: 'team', label: 'Team', icon: Users, description: 'Meet the team' },
  { type: 'testimonials', label: 'Testimonials', icon: Quote, description: 'Employee quotes' },
  { type: 'values', label: 'Values', icon: Star, description: 'Company values' },
  { type: 'gallery', label: 'Gallery', icon: Image, description: 'Photo gallery' },
  { type: 'video', label: 'Video', icon: Video, description: 'Video section' },
  { type: 'custom', label: 'Custom', icon: Code, description: 'Custom content' },
];

// Get icon for section type
function getSectionIcon(type: SectionType) {
  const config = sectionTypes.find((s) => s.type === type);
  return config?.icon || LayoutTemplate;
}

// Generate default data for a section type
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function getDefaultSectionData(type: SectionType, companyName: string): any {
  switch (type) {
    case 'hero':
      return {
        headline: `Join ${companyName}`,
        subheadline: 'Help us build something amazing',
        ctaText: 'View Open Positions',
        ctaLink: '#jobs',
        backgroundImage: null,
      };
    case 'about':
      return {
        title: `About ${companyName}`,
        content: 'Tell your story here...',
        image: null,
      };
    case 'culture':
      return {
        title: 'Our Culture',
        description: 'What makes us unique',
        items: [],
      };
    case 'benefits':
      return {
        title: 'Benefits & Perks',
        benefits: [],
      };
    case 'team':
      return {
        title: 'Meet the Team',
        description: 'The people behind our success',
        members: [],
      };
    case 'testimonials':
      return {
        title: 'What Our Team Says',
        testimonials: [],
      };
    case 'values':
      return {
        title: 'Our Values',
        values: [],
      };
    case 'gallery':
      return {
        title: 'Life at Our Company',
        images: [],
      };
    case 'video':
      return {
        title: 'Watch Our Story',
        description: '',
        videoUrl: '',
      };
    case 'custom':
      return {
        title: 'Custom Section',
        content: '',
      };
    default:
      return {};
  }
}

export function SectionsList({ company }: SectionsListProps) {
  const {
    sections,
    selectedSectionId,
    setSelectedSectionId,
    addSection,
    removeSection,
    reorderSections,
    toggleSectionVisibility,
  } = useEditorStore();

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingSection, setEditingSection] = useState<Section | null>(null);

  // Handle drag end
  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    reorderSections(result.source.index, result.destination.index);
  };

  // Add new section
  const handleAddSection = (type: SectionType) => {
    const newSection: Section = {
      id: `${type}-${Date.now()}`,
      type,
      order: sections.length,
      isVisible: true,
      data: getDefaultSectionData(type, company.name),
    } as Section;

    addSection(newSection);
    setIsAddDialogOpen(false);
    setEditingSection(newSection);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold">Page Sections</h3>
          <p className="text-sm text-gray-500">Drag to reorder</p>
        </div>

        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm" className="gap-2">
              <Plus className="h-4 w-4" />
              Add Section
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Section</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-2 gap-3 mt-4">
              {sectionTypes.map(({ type, label, icon: Icon, description }) => (
                <button
                  key={type}
                  onClick={() => handleAddSection(type)}
                  className="flex items-start gap-3 p-4 border rounded-lg hover:bg-gray-50 hover:border-blue-300 transition-colors text-left"
                >
                  <Icon className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium">{label}</p>
                    <p className="text-sm text-gray-500">{description}</p>
                  </div>
                </button>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Sections list */}
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="sections">
          {(provided) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className="space-y-2"
            >
              {sections
                .sort((a, b) => a.order - b.order)
                .map((section, index) => {
                  const Icon = getSectionIcon(section.type);
                  const config = sectionTypes.find((s) => s.type === section.type);

                  return (
                    <Draggable
                      key={section.id}
                      draggableId={section.id}
                      index={index}
                    >
                      {(provided, snapshot) => (
                        <Card
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          className={`p-3 ${
                            snapshot.isDragging ? 'shadow-lg' : ''
                          } ${
                            selectedSectionId === section.id
                              ? 'ring-2 ring-blue-500'
                              : ''
                          } ${!section.isVisible ? 'opacity-50' : ''}`}
                        >
                          <div className="flex items-center gap-2">
                            {/* Drag handle */}
                            <div
                              {...provided.dragHandleProps}
                              className="cursor-grab hover:text-gray-600"
                            >
                              <GripVertical className="h-5 w-5 text-gray-400" />
                            </div>

                            {/* Section icon & name */}
                            <Icon className="h-4 w-4 text-blue-600" />
                            <span className="flex-1 font-medium text-sm">
                              {config?.label || section.type}
                            </span>

                            {/* Actions */}
                            <div className="flex items-center gap-1">
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => toggleSectionVisibility(section.id)}
                                title={section.isVisible ? 'Hide' : 'Show'}
                              >
                                {section.isVisible ? (
                                  <Eye className="h-4 w-4" />
                                ) : (
                                  <EyeOff className="h-4 w-4" />
                                )}
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8"
                                onClick={() => setEditingSection(section)}
                                title="Edit"
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50"
                                onClick={() => removeSection(section.id)}
                                title="Delete"
                              >
                                <Trash2 className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </Card>
                      )}
                    </Draggable>
                  );
                })}
              {provided.placeholder}
            </div>
          )}
        </Droppable>
      </DragDropContext>

      {/* Empty state */}
      {sections.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <LayoutTemplate className="h-12 w-12 mx-auto mb-3 text-gray-300" />
          <p>No sections yet</p>
          <p className="text-sm">Click "Add Section" to get started</p>
        </div>
      )}

      {/* Section editor dialog */}
      {editingSection && (
        <SectionEditor
          section={editingSection}
          onClose={() => setEditingSection(null)}
        />
      )}
    </div>
  );
}
