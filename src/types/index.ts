// ============================================
// CAREERS PAGE BUILDER - TYPE DEFINITIONS
// ============================================
// This file contains all TypeScript types and interfaces
// for the entire application. Keeping types centralized
// makes the codebase easier to maintain and understand.

// ============================================
// DATABASE TYPES (match Supabase schema)
// ============================================

/**
 * Company - The core entity representing a company using our platform
 * Each company has their own branded careers page
 */
export interface Company {
  id: string;
  slug: string; // URL-friendly identifier, e.g., "acme-corp"
  name: string;
  description: string | null;
  logo_url: string | null;
  banner_url: string | null;
  video_url: string | null; // Culture/about video
  primary_color: string; // Brand color, e.g., "#3B82F6"
  secondary_color: string;
  is_published: boolean; // Whether the careers page is live
  sections: Section[]; // Page content sections (stored as JSONB)
  created_at: string;
  updated_at: string;
}

/**
 * Job - A job listing belonging to a company
 * Schema matches the sample data provided
 */
export interface Job {
  id: string;
  company_id: string;
  title: string;
  slug: string; // URL-friendly identifier, e.g., "full-stack-engineer-berlin"
  description: string;
  location: string; // e.g., "Berlin, Germany"
  department: string; // e.g., "Engineering", "Product", "Sales"
  work_policy: WorkPolicy; // Remote, Hybrid, On-site
  employment_type: EmploymentType; // Full time, Part time, Contract
  experience_level: ExperienceLevel; // Junior, Mid-level, Senior
  job_type: JobType; // Permanent, Temporary, Internship
  salary_range: string | null; // e.g., "USD 80K–120K / year"
  requirements: string | null;
  benefits: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

/**
 * User - A recruiter who manages a company's careers page
 */
export interface User {
  id: string;
  email: string;
  company_id: string;
  role: UserRole;
  created_at: string;
}

// ============================================
// ENUMS & CONSTANTS
// ============================================

// Work arrangement policy
export type WorkPolicy = 'remote' | 'hybrid' | 'on-site';

// Employment duration type
export type EmploymentType = 'full-time' | 'part-time' | 'contract';

// Job permanence type
export type JobType = 'permanent' | 'temporary' | 'internship';

// Experience level required
export type ExperienceLevel = 'junior' | 'mid-level' | 'senior';

// Common departments
export type Department =
  | 'Engineering'
  | 'Product'
  | 'Design'
  | 'Marketing'
  | 'Sales'
  | 'Operations'
  | 'Customer Success'
  | 'Analytics'
  | 'R&D'
  | 'IT Support'
  | 'Other';

export type UserRole = 'admin' | 'recruiter';

export type SectionType =
  | 'hero'
  | 'about'
  | 'culture'
  | 'benefits'
  | 'team'
  | 'testimonials'
  | 'values'
  | 'gallery'
  | 'video'
  | 'custom';

// ============================================
// SECTION TYPES (for page builder)
// ============================================

/**
 * Base section interface - all sections extend this
 */
export interface BaseSection {
  id: string;
  type: SectionType;
  order: number;
  isVisible: boolean;
}

/**
 * Hero Section - The main banner at the top of the page
 */
export interface HeroSection extends BaseSection {
  type: 'hero';
  data: {
    headline: string;
    subheadline: string;
    ctaText: string;
    ctaLink: string;
    backgroundImage: string | null;
  };
}

/**
 * About Section - Company description
 */
export interface AboutSection extends BaseSection {
  type: 'about';
  data: {
    title: string;
    content: string; // Rich text / markdown
    image: string | null;
  };
}

/**
 * Culture Section - Life at the company
 */
export interface CultureSection extends BaseSection {
  type: 'culture';
  data: {
    title: string;
    description: string;
    items: Array<{
      id: string;
      icon: string;
      title: string;
      description: string;
    }>;
  };
}

/**
 * Benefits Section - Perks and benefits
 */
export interface BenefitsSection extends BaseSection {
  type: 'benefits';
  data: {
    title: string;
    benefits: Array<{
      id: string;
      icon: string;
      title: string;
      description: string;
    }>;
  };
}

/**
 * Team Section - Meet the team
 */
export interface TeamSection extends BaseSection {
  type: 'team';
  data: {
    title: string;
    description: string;
    members: Array<{
      id: string;
      name: string;
      role: string;
      image: string | null;
      bio: string | null;
    }>;
  };
}

/**
 * Testimonials Section - Employee testimonials
 */
export interface TestimonialsSection extends BaseSection {
  type: 'testimonials';
  data: {
    title: string;
    testimonials: Array<{
      id: string;
      quote: string;
      author: string;
      role: string;
      image: string | null;
    }>;
  };
}

/**
 * Values Section - Company values
 */
export interface ValuesSection extends BaseSection {
  type: 'values';
  data: {
    title: string;
    values: Array<{
      id: string;
      icon: string;
      title: string;
      description: string;
    }>;
  };
}

/**
 * Gallery Section - Photo gallery
 */
export interface GallerySection extends BaseSection {
  type: 'gallery';
  data: {
    title: string;
    images: Array<{
      id: string;
      url: string;
      alt: string;
    }>;
  };
}

/**
 * Video Section - Embedded video
 */
export interface VideoSection extends BaseSection {
  type: 'video';
  data: {
    title: string;
    description: string;
    videoUrl: string; // YouTube/Vimeo URL
  };
}

/**
 * Custom Section - Freeform content
 */
export interface CustomSection extends BaseSection {
  type: 'custom';
  data: {
    title: string;
    content: string; // HTML or markdown
  };
}

/**
 * Union type of all possible sections
 */
export type Section =
  | HeroSection
  | AboutSection
  | CultureSection
  | BenefitsSection
  | TeamSection
  | TestimonialsSection
  | ValuesSection
  | GallerySection
  | VideoSection
  | CustomSection;

// ============================================
// API TYPES
// ============================================

/**
 * Standard API response wrapper
 */
export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  success: boolean;
}

/**
 * Pagination metadata
 */
export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

/**
 * Paginated response
 */
export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  meta: PaginationMeta;
}

// ============================================
// FILTER & SEARCH TYPES
// ============================================

/**
 * Job filters for candidate search
 * Matches the sample data filter dimensions
 */
export interface JobFilters {
  search?: string; // Search by job title
  location?: string; // Filter by city/country
  department?: string; // Filter by department
  workPolicy?: WorkPolicy; // Remote, Hybrid, On-site
  employmentType?: EmploymentType; // Full time, Part time, Contract
  experienceLevel?: ExperienceLevel; // Junior, Mid-level, Senior
  jobType?: JobType; // Permanent, Temporary, Internship
}

// ============================================
// FORM TYPES
// ============================================

/**
 * Company settings form data
 */
export interface CompanyFormData {
  name: string;
  description: string;
  logo_url: string;
  banner_url: string;
  video_url: string;
  primary_color: string;
  secondary_color: string;
}

/**
 * Job form data - for creating/editing jobs
 */
export interface JobFormData {
  title: string;
  description: string;
  location: string;
  department: string;
  work_policy: WorkPolicy;
  employment_type: EmploymentType;
  experience_level: ExperienceLevel;
  job_type: JobType;
  salary_range: string;
  requirements: string;
  benefits: string;
}

/**
 * Login form data
 */
export interface LoginFormData {
  email: string;
  password: string;
}

// ============================================
// EDITOR STATE TYPES
// ============================================

/**
 * Editor state for the page builder
 */
export interface EditorState {
  company: Company | null;
  sections: Section[];
  selectedSectionId: string | null;
  isDirty: boolean; // Has unsaved changes
  isSaving: boolean;
  isPreviewMode: boolean;
}

// ============================================
// COMPONENT PROP TYPES
// ============================================

/**
 * Section renderer props
 */
export interface SectionRendererProps {
  section: Section;
  isEditing?: boolean;
  onUpdate?: (section: Section) => void;
}

/**
 * Job card props
 */
export interface JobCardProps {
  job: Job;
  companySlug: string;
}

/**
 * Filter sidebar props
 */
export interface FilterSidebarProps {
  filters: JobFilters;
  onFilterChange: (filters: JobFilters) => void;
  locations: string[];
  departments: string[];
}

// ============================================
// SUPABASE DATABASE TYPES (for type safety)
// ============================================

/**
 * Database schema types for Supabase
 * These match exactly what's in the database
 */
export interface Database {
  public: {
    Tables: {
      companies: {
        Row: Company;
        Insert: Omit<Company, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Company, 'id' | 'created_at' | 'updated_at'>>;
      };
      jobs: {
        Row: Job;
        Insert: Omit<Job, 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Omit<Job, 'id' | 'created_at' | 'updated_at'>>;
      };
      users: {
        Row: User;
        Insert: Omit<User, 'id' | 'created_at'>;
        Update: Partial<Omit<User, 'id' | 'created_at'>>;
      };
    };
  };
}

// ============================================
// UTILITY TYPES
// ============================================

/**
 * Make certain properties required
 */
export type RequireFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

/**
 * Make all properties optional except for specified keys
 */
export type PartialExcept<T, K extends keyof T> = Partial<Omit<T, K>> & Pick<T, K>;

/**
 * Extract the data type from a section
 */
export type SectionData<T extends Section> = T['data'];
