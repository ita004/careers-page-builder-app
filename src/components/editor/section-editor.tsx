// ============================================
// SECTION EDITOR
// ============================================
// Dialog for editing individual section content.

'use client';

import { useState } from 'react';
import { Section, HeroSection, AboutSection, CultureSection, BenefitsSection, ValuesSection } from '@/types';
import { useEditorStore } from '@/hooks/use-editor-store';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Plus, Trash2 } from 'lucide-react';

interface SectionEditorProps {
  section: Section;
  onClose: () => void;
}

export function SectionEditor({ section, onClose }: SectionEditorProps) {
  const { updateSection } = useEditorStore();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [localData, setLocalData] = useState<any>(section.data);

  const handleSave = () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    updateSection(section.id, { data: localData } as any);
    onClose();
  };

  const updateField = (field: string, value: unknown) => {
    setLocalData((prev: Record<string, unknown>) => ({ ...prev, [field]: value }));
  };

  // Render editor based on section type
  const renderEditor = () => {
    switch (section.type) {
      case 'hero':
        return <HeroEditor data={localData as HeroSection['data']} onChange={updateField} />;
      case 'about':
        return <AboutEditor data={localData as AboutSection['data']} onChange={updateField} />;
      case 'culture':
        return <CultureEditor data={localData as CultureSection['data']} onChange={setLocalData} />;
      case 'benefits':
        return <BenefitsEditor data={localData as BenefitsSection['data']} onChange={setLocalData} />;
      case 'values':
        return <ValuesEditor data={localData as ValuesSection['data']} onChange={setLocalData} />;
      case 'video':
        return <VideoEditor data={localData as { title: string; description: string; videoUrl: string }} onChange={updateField} />;
      case 'custom':
        return <CustomEditor data={localData as { title: string; content: string }} onChange={updateField} />;
      default:
        return <GenericEditor data={localData} onChange={updateField} />;
    }
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit {section.type.charAt(0).toUpperCase() + section.type.slice(1)} Section</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">{renderEditor()}</div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// Hero section editor
function HeroEditor({
  data,
  onChange,
}: {
  data: HeroSection['data'];
  onChange: (field: string, value: unknown) => void;
}) {
  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="headline">Headline</Label>
        <Input
          id="headline"
          value={data.headline}
          onChange={(e) => onChange('headline', e.target.value)}
          placeholder="Join Our Team"
        />
      </div>
      <div>
        <Label htmlFor="subheadline">Subheadline</Label>
        <Input
          id="subheadline"
          value={data.subheadline}
          onChange={(e) => onChange('subheadline', e.target.value)}
          placeholder="Help us build something amazing"
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="ctaText">Button Text</Label>
          <Input
            id="ctaText"
            value={data.ctaText}
            onChange={(e) => onChange('ctaText', e.target.value)}
            placeholder="View Open Positions"
          />
        </div>
        <div>
          <Label htmlFor="ctaLink">Button Link</Label>
          <Input
            id="ctaLink"
            value={data.ctaLink}
            onChange={(e) => onChange('ctaLink', e.target.value)}
            placeholder="#jobs"
          />
        </div>
      </div>
      <div>
        <Label htmlFor="backgroundImage">Background Image URL</Label>
        <Input
          id="backgroundImage"
          value={data.backgroundImage || ''}
          onChange={(e) => onChange('backgroundImage', e.target.value || null)}
          placeholder="https://example.com/image.jpg"
        />
      </div>
    </div>
  );
}

// About section editor
function AboutEditor({
  data,
  onChange,
}: {
  data: AboutSection['data'];
  onChange: (field: string, value: unknown) => void;
}) {
  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          value={data.title}
          onChange={(e) => onChange('title', e.target.value)}
          placeholder="About Our Company"
        />
      </div>
      <div>
        <Label htmlFor="content">Content</Label>
        <Textarea
          id="content"
          value={data.content}
          onChange={(e) => onChange('content', e.target.value)}
          placeholder="Tell your company's story..."
          rows={6}
        />
      </div>
      <div>
        <Label htmlFor="image">Image URL</Label>
        <Input
          id="image"
          value={data.image || ''}
          onChange={(e) => onChange('image', e.target.value || null)}
          placeholder="https://example.com/image.jpg"
        />
      </div>
    </div>
  );
}

// Culture section editor with items
function CultureEditor({
  data,
  onChange,
}: {
  data: CultureSection['data'];
  onChange: (data: CultureSection['data']) => void;
}) {
  const addItem = () => {
    onChange({
      ...data,
      items: [
        ...data.items,
        { id: `item-${Date.now()}`, icon: 'Star', title: '', description: '' },
      ],
    });
  };

  const updateItem = (index: number, field: string, value: string) => {
    const items = [...data.items];
    items[index] = { ...items[index], [field]: value };
    onChange({ ...data, items });
  };

  const removeItem = (index: number) => {
    onChange({ ...data, items: data.items.filter((_, i) => i !== index) });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          value={data.title}
          onChange={(e) => onChange({ ...data, title: e.target.value })}
          placeholder="Our Culture"
        />
      </div>
      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={data.description}
          onChange={(e) => onChange({ ...data, description: e.target.value })}
          placeholder="What makes our culture unique..."
          rows={2}
        />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Culture Items</Label>
          <Button type="button" variant="outline" size="sm" onClick={addItem}>
            <Plus className="h-4 w-4 mr-1" /> Add Item
          </Button>
        </div>

        {data.items.map((item, index) => (
          <div key={item.id} className="flex gap-2 p-3 border rounded-lg">
            <div className="flex-1 space-y-2">
              <Input
                value={item.title}
                onChange={(e) => updateItem(index, 'title', e.target.value)}
                placeholder="Title"
              />
              <Input
                value={item.description}
                onChange={(e) => updateItem(index, 'description', e.target.value)}
                placeholder="Description"
              />
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => removeItem(index)}
              className="text-red-600"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Benefits section editor
function BenefitsEditor({
  data,
  onChange,
}: {
  data: BenefitsSection['data'];
  onChange: (data: BenefitsSection['data']) => void;
}) {
  const addBenefit = () => {
    onChange({
      ...data,
      benefits: [
        ...data.benefits,
        { id: `benefit-${Date.now()}`, icon: 'Gift', title: '', description: '' },
      ],
    });
  };

  const updateBenefit = (index: number, field: string, value: string) => {
    const benefits = [...data.benefits];
    benefits[index] = { ...benefits[index], [field]: value };
    onChange({ ...data, benefits });
  };

  const removeBenefit = (index: number) => {
    onChange({ ...data, benefits: data.benefits.filter((_, i) => i !== index) });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          value={data.title}
          onChange={(e) => onChange({ ...data, title: e.target.value })}
          placeholder="Benefits & Perks"
        />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Benefits</Label>
          <Button type="button" variant="outline" size="sm" onClick={addBenefit}>
            <Plus className="h-4 w-4 mr-1" /> Add Benefit
          </Button>
        </div>

        {data.benefits.map((benefit, index) => (
          <div key={benefit.id} className="flex gap-2 p-3 border rounded-lg">
            <div className="flex-1 space-y-2">
              <Input
                value={benefit.title}
                onChange={(e) => updateBenefit(index, 'title', e.target.value)}
                placeholder="Benefit title"
              />
              <Input
                value={benefit.description}
                onChange={(e) => updateBenefit(index, 'description', e.target.value)}
                placeholder="Description"
              />
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => removeBenefit(index)}
              className="text-red-600"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Values section editor
function ValuesEditor({
  data,
  onChange,
}: {
  data: ValuesSection['data'];
  onChange: (data: ValuesSection['data']) => void;
}) {
  const addValue = () => {
    onChange({
      ...data,
      values: [
        ...data.values,
        { id: `value-${Date.now()}`, icon: 'Star', title: '', description: '' },
      ],
    });
  };

  const updateValue = (index: number, field: string, value: string) => {
    const values = [...data.values];
    values[index] = { ...values[index], [field]: value };
    onChange({ ...data, values });
  };

  const removeValue = (index: number) => {
    onChange({ ...data, values: data.values.filter((_, i) => i !== index) });
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          value={data.title}
          onChange={(e) => onChange({ ...data, title: e.target.value })}
          placeholder="Our Values"
        />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Values</Label>
          <Button type="button" variant="outline" size="sm" onClick={addValue}>
            <Plus className="h-4 w-4 mr-1" /> Add Value
          </Button>
        </div>

        {data.values.map((value, index) => (
          <div key={value.id} className="flex gap-2 p-3 border rounded-lg">
            <div className="flex-1 space-y-2">
              <Input
                value={value.title}
                onChange={(e) => updateValue(index, 'title', e.target.value)}
                placeholder="Value title"
              />
              <Input
                value={value.description}
                onChange={(e) => updateValue(index, 'description', e.target.value)}
                placeholder="Description"
              />
            </div>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => removeValue(index)}
              className="text-red-600"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Video section editor
function VideoEditor({
  data,
  onChange,
}: {
  data: { title: string; description: string; videoUrl: string };
  onChange: (field: string, value: unknown) => void;
}) {
  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          value={data.title}
          onChange={(e) => onChange('title', e.target.value)}
          placeholder="Watch Our Story"
        />
      </div>
      <div>
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          value={data.description}
          onChange={(e) => onChange('description', e.target.value)}
          placeholder="A brief description..."
          rows={2}
        />
      </div>
      <div>
        <Label htmlFor="videoUrl">Video URL (YouTube/Vimeo)</Label>
        <Input
          id="videoUrl"
          value={data.videoUrl}
          onChange={(e) => onChange('videoUrl', e.target.value)}
          placeholder="https://www.youtube.com/watch?v=..."
        />
      </div>
    </div>
  );
}

// Custom section editor
function CustomEditor({
  data,
  onChange,
}: {
  data: { title: string; content: string };
  onChange: (field: string, value: unknown) => void;
}) {
  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          value={data.title}
          onChange={(e) => onChange('title', e.target.value)}
          placeholder="Section Title"
        />
      </div>
      <div>
        <Label htmlFor="content">Content (HTML supported)</Label>
        <Textarea
          id="content"
          value={data.content}
          onChange={(e) => onChange('content', e.target.value)}
          placeholder="<p>Your custom content here...</p>"
          rows={8}
        />
      </div>
    </div>
  );
}

// Generic editor for any section
function GenericEditor({
  data,
  onChange,
}: {
  data: Record<string, unknown>;
  onChange: (field: string, value: unknown) => void;
}) {
  return (
    <div className="space-y-4">
      {Object.entries(data).map(([key, value]) => (
        <div key={key}>
          <Label htmlFor={key}>{key.charAt(0).toUpperCase() + key.slice(1)}</Label>
          {typeof value === 'string' && value.length > 100 ? (
            <Textarea
              id={key}
              value={value}
              onChange={(e) => onChange(key, e.target.value)}
              rows={4}
            />
          ) : (
            <Input
              id={key}
              value={String(value || '')}
              onChange={(e) => onChange(key, e.target.value)}
            />
          )}
        </div>
      ))}
    </div>
  );
}
