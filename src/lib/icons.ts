// ============================================
// ICON UTILITIES
// ============================================
// Helper function to get Lucide icons by name

import {
  Star,
  Gift,
  Heart,
  Users,
  Rocket,
  Globe,
  Laptop,
  GraduationCap,
  Plane,
  Baby,
  Coins,
  Lightbulb,
  Handshake,
  Shield,
  Sparkles,
  Palette,
  Award,
  Briefcase,
  type LucideIcon,
} from 'lucide-react';

// Map of icon names to components
const iconMap: Record<string, LucideIcon> = {
  Star,
  Gift,
  Heart,
  Users,
  Rocket,
  Globe,
  Laptop,
  GraduationCap,
  Plane,
  Baby,
  Coins,
  Lightbulb,
  Handshake,
  Shield,
  Sparkles,
  Palette,
  Award,
  Briefcase,
};

/**
 * Get a Lucide icon component by name
 * Falls back to Star if not found
 */
export function getIcon(iconName: string): LucideIcon {
  return iconMap[iconName] || Star;
}

/**
 * List of available icon names for the editor
 */
export const availableIcons = Object.keys(iconMap);
