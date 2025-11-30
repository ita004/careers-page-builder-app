// ============================================
// EDITOR HEADER
// ============================================
// Top bar with save/publish controls and navigation.

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Company } from '@/types';
import { useEditorStore } from '@/hooks/use-editor-store';
import { updateCompanySections, toggleCompanyPublished } from '@/lib/actions/company';
import { signOut } from '@/lib/actions/auth';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Eye,
  Save,
  Smartphone,
  Monitor,
  ExternalLink,
  LogOut,
  ChevronDown,
  Loader2,
} from 'lucide-react';
import { toast } from 'sonner';

interface EditorHeaderProps {
  company: Company;
  isMobilePreview: boolean;
  onToggleMobilePreview: () => void;
}

export function EditorHeader({
  company,
  isMobilePreview,
  onToggleMobilePreview,
}: EditorHeaderProps) {
  const { sections, isDirty, setIsDirty, isSaving, setIsSaving } = useEditorStore();
  const [isPublished, setIsPublished] = useState(company.is_published);
  const [isTogglingPublish, setIsTogglingPublish] = useState(false);

  // Save sections
  const handleSave = async () => {
    if (!isDirty) return;

    setIsSaving(true);
    try {
      const result = await updateCompanySections(company.id, sections);

      if (result.error) {
        toast.error('Failed to save changes', {
          description: result.error,
        });
      } else {
        toast.success('Changes saved successfully');
        setIsDirty(false);
      }
    } catch (error) {
      toast.error('Failed to save changes');
    } finally {
      setIsSaving(false);
    }
  };

  // Toggle publish status
  const handleTogglePublish = async () => {
    setIsTogglingPublish(true);
    try {
      const newStatus = !isPublished;
      const result = await toggleCompanyPublished(company.id, newStatus);

      if (result.error) {
        toast.error('Failed to update publish status', {
          description: result.error,
        });
      } else {
        setIsPublished(newStatus);
        toast.success(
          newStatus
            ? 'Page published! Your careers page is now live.'
            : 'Page unpublished. Your careers page is now private.'
        );
      }
    } catch (error) {
      toast.error('Failed to update publish status');
    } finally {
      setIsTogglingPublish(false);
    }
  };

  return (
    <header className="bg-white border-b px-4 py-3 flex items-center justify-between">
      {/* Left side - Logo & Company name */}
      <div className="flex items-center gap-4">
        <Link href="/" className="font-bold text-xl text-blue-600">
          CPB
        </Link>
        <div className="h-6 w-px bg-gray-200" />
        <div className="flex items-center gap-2">
          <span className="font-medium">{company.name}</span>
          <Badge variant={isPublished ? 'default' : 'secondary'}>
            {isPublished ? 'Published' : 'Draft'}
          </Badge>
          {isDirty && (
            <Badge variant="outline" className="text-orange-600 border-orange-300">
              Unsaved changes
            </Badge>
          )}
        </div>
      </div>

      {/* Center - Preview toggles */}
      <div className="hidden md:flex items-center gap-2 bg-gray-100 rounded-lg p-1">
        <Button
          variant={!isMobilePreview ? 'secondary' : 'ghost'}
          size="sm"
          onClick={() => isMobilePreview && onToggleMobilePreview()}
          className="gap-2"
        >
          <Monitor className="h-4 w-4" />
          Desktop
        </Button>
        <Button
          variant={isMobilePreview ? 'secondary' : 'ghost'}
          size="sm"
          onClick={() => !isMobilePreview && onToggleMobilePreview()}
          className="gap-2"
        >
          <Smartphone className="h-4 w-4" />
          Mobile
        </Button>
      </div>

      {/* Right side - Actions */}
      <div className="flex items-center gap-3">
        {/* Publish toggle */}
        <div className="hidden sm:flex items-center gap-2">
          <span className="text-sm text-gray-600">
            {isPublished ? 'Live' : 'Draft'}
          </span>
          <Switch
            checked={isPublished}
            onCheckedChange={handleTogglePublish}
            disabled={isTogglingPublish}
          />
        </div>

        {/* Save button */}
        <Button
          onClick={handleSave}
          disabled={!isDirty || isSaving}
          className="gap-2"
        >
          {isSaving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          Save
        </Button>

        {/* Preview link */}
        <Button variant="outline" asChild className="gap-2">
          <Link href={`/${company.slug}/preview`} target="_blank">
            <Eye className="h-4 w-4" />
            Preview
          </Link>
        </Button>

        {/* View live */}
        {isPublished && (
          <Button variant="outline" asChild className="gap-2">
            <Link href={`/${company.slug}/careers`} target="_blank">
              <ExternalLink className="h-4 w-4" />
              View Live
            </Link>
          </Button>
        )}

        {/* User menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="gap-1">
              Menu
              <ChevronDown className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link href={`/${company.slug}/preview`} target="_blank">
                <Eye className="h-4 w-4 mr-2" />
                Preview Page
              </Link>
            </DropdownMenuItem>
            {isPublished && (
              <DropdownMenuItem asChild>
                <Link href={`/${company.slug}/careers`} target="_blank">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  View Live Page
                </Link>
              </DropdownMenuItem>
            )}
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => signOut()}
              className="text-red-600"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
