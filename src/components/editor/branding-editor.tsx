// ============================================
// BRANDING EDITOR
// ============================================
// Editor for company branding (colors, logo, banner, etc.)

'use client';

import { useState, useEffect } from 'react';
import { Company } from '@/types';
import { useEditorStore } from '@/hooks/use-editor-store';
import { updateCompanyBranding } from '@/lib/actions/company';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Save } from 'lucide-react';
import { toast } from 'sonner';

const THEME_PRESETS = [
  { name: 'Ocean', primary: '#3B82F6', secondary: '#1E40AF' },
  { name: 'Forest', primary: '#10B981', secondary: '#047857' },
  { name: 'Berry', primary: '#EC4899', secondary: '#BE185D' },
  { name: 'Sunset', primary: '#F97316', secondary: '#C2410C' },
  { name: 'Midnight', primary: '#6366F1', secondary: '#4338CA' },
];

interface BrandingEditorProps {
  company: Company;
}

export function BrandingEditor({ company }: BrandingEditorProps) {
  const { updateCompany } = useEditorStore();
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: company.name,
    description: company.description || '',
    logo_url: company.logo_url || '',
    banner_url: company.banner_url || '',
    video_url: company.video_url || '',
    primary_color: company.primary_color,
    secondary_color: company.secondary_color,
  });

  // Update the store when form data changes (for live preview)
  useEffect(() => {
    updateCompany({
      name: formData.name,
      description: formData.description || null,
      logo_url: formData.logo_url || null,
      banner_url: formData.banner_url || null,
      video_url: formData.video_url || null,
      primary_color: formData.primary_color,
      secondary_color: formData.secondary_color,
    });
  }, [formData, updateCompany]);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const result = await updateCompanyBranding(company.id, {
        ...formData,
        description: formData.description || undefined,
        logo_url: formData.logo_url || undefined,
        banner_url: formData.banner_url || undefined,
        video_url: formData.video_url || undefined,
      });

      if (result.error) {
        toast.error('Failed to save branding', { description: result.error });
      } else {
        toast.success('Branding saved successfully');
      }
    } catch (error) {
      toast.error('Failed to save branding');
    } finally {
      setIsSaving(false);
    }
  };

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="space-y-6">
      {/* Company Info */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Company Information</CardTitle>
          <CardDescription>Basic details about your company</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="name">Company Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => updateField('name', e.target.value)}
              placeholder="Acme Corporation"
            />
          </div>
          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => updateField('description', e.target.value)}
              placeholder="A brief description of your company..."
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Brand Colors */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Brand Colors</CardTitle>
          <CardDescription>Customize your page colors</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label className="mb-2 block">Theme Presets</Label>
            <div className="flex flex-wrap gap-2">
              {THEME_PRESETS.map((preset) => (
                <Button
                  key={preset.name}
                  variant="outline"
                  size="sm"
                  className="gap-2"
                  onClick={() => {
                    setFormData((prev) => ({
                      ...prev,
                      primary_color: preset.primary,
                      secondary_color: preset.secondary,
                    }));
                  }}
                >
                  <div
                    className="w-4 h-4 rounded-full"
                    style={{ background: `linear-gradient(135deg, ${preset.primary} 50%, ${preset.secondary} 50%)` }}
                  />
                  {preset.name}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="primary_color">Primary Color</Label>
              <div className="flex gap-2">
                <Input
                  type="color"
                  id="primary_color"
                  value={formData.primary_color}
                  onChange={(e) => updateField('primary_color', e.target.value)}
                  className="w-12 h-10 p-1 cursor-pointer"
                />
                <Input
                  value={formData.primary_color}
                  onChange={(e) => updateField('primary_color', e.target.value)}
                  placeholder="#3B82F6"
                  className="flex-1"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="secondary_color">Secondary Color</Label>
              <div className="flex gap-2">
                <Input
                  type="color"
                  id="secondary_color"
                  value={formData.secondary_color}
                  onChange={(e) => updateField('secondary_color', e.target.value)}
                  className="w-12 h-10 p-1 cursor-pointer"
                />
                <Input
                  value={formData.secondary_color}
                  onChange={(e) => updateField('secondary_color', e.target.value)}
                  placeholder="#1E40AF"
                  className="flex-1"
                />
              </div>
            </div>
          </div>

          {/* Color preview */}
          <div>
            <Label className="mb-2 block">Preview</Label>
            <div className="flex gap-2">
              <div
                className="h-10 flex-1 rounded-md flex items-center justify-center text-white text-sm font-medium"
                style={{ backgroundColor: formData.primary_color }}
              >
                Primary
              </div>
              <div
                className="h-10 flex-1 rounded-md flex items-center justify-center text-white text-sm font-medium"
                style={{ backgroundColor: formData.secondary_color }}
              >
                Secondary
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Media */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Media</CardTitle>
          <CardDescription>Logo, banner, and video</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label htmlFor="logo_url">Logo URL</Label>
            <Input
              id="logo_url"
              value={formData.logo_url}
              onChange={(e) => updateField('logo_url', e.target.value)}
              placeholder="https://example.com/logo.png"
            />
            {formData.logo_url && (
              <div className="mt-2 p-2 border rounded-md bg-gray-50">
                <img
                  src={formData.logo_url}
                  alt="Logo preview"
                  className="h-12 object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              </div>
            )}
          </div>

          <div>
            <Label htmlFor="banner_url">Banner URL</Label>
            <Input
              id="banner_url"
              value={formData.banner_url}
              onChange={(e) => updateField('banner_url', e.target.value)}
              placeholder="https://example.com/banner.jpg"
            />
            {formData.banner_url && (
              <div className="mt-2 p-2 border rounded-md bg-gray-50">
                <img
                  src={formData.banner_url}
                  alt="Banner preview"
                  className="w-full h-24 object-cover rounded"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              </div>
            )}
          </div>

          <div>
            <Label htmlFor="video_url">Culture Video URL</Label>
            <Input
              id="video_url"
              value={formData.video_url}
              onChange={(e) => updateField('video_url', e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
            />
            <p className="text-xs text-gray-500 mt-1">
              YouTube or Vimeo URL
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <Button onClick={handleSave} disabled={isSaving} className="w-full gap-2">
        {isSaving ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <Save className="h-4 w-4" />
        )}
        Save Branding
      </Button>
    </div>
  );
}
