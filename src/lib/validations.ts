// ============================================
// ZOD VALIDATION SCHEMAS
// ============================================
// Zod provides runtime validation that complements TypeScript's
// compile-time type checking. Use these schemas to validate
// user input, API requests, and form data.

import { z } from 'zod';

// ============================================
// ENUMS
// ============================================

// Work arrangement policy
export const workPolicySchema = z.enum(['remote', 'hybrid', 'on-site']);

// Employment duration type
export const employmentTypeSchema = z.enum(['full-time', 'part-time', 'contract']);

// Job permanence type
export const jobTypeSchema = z.enum(['permanent', 'temporary', 'internship']);

// Experience level required
export const experienceLevelSchema = z.enum(['junior', 'mid-level', 'senior']);

// Departments
export const departmentSchema = z.enum([
  'Engineering',
  'Product',
  'Design',
  'Marketing',
  'Sales',
  'Operations',
  'Customer Success',
  'Analytics',
  'R&D',
  'IT Support',
  'Other',
]);

export const userRoleSchema = z.enum(['admin', 'recruiter']);

export const sectionTypeSchema = z.enum([
  'hero',
  'about',
  'culture',
  'benefits',
  'team',
  'testimonials',
  'values',
  'gallery',
  'video',
  'custom',
]);

// ============================================
// SECTION SCHEMAS
// ============================================

const baseSectionSchema = z.object({
  id: z.string().uuid(),
  type: sectionTypeSchema,
  order: z.number().int().min(0),
  isVisible: z.boolean(),
});

export const heroSectionSchema = baseSectionSchema.extend({
  type: z.literal('hero'),
  data: z.object({
    headline: z.string().min(1, 'Headline is required').max(100),
    subheadline: z.string().max(200),
    ctaText: z.string().max(50),
    ctaLink: z.string().url().or(z.literal('')),
    backgroundImage: z.string().url().nullable(),
  }),
});

export const aboutSectionSchema = baseSectionSchema.extend({
  type: z.literal('about'),
  data: z.object({
    title: z.string().min(1, 'Title is required').max(100),
    content: z.string().min(1, 'Content is required').max(5000),
    image: z.string().url().nullable(),
  }),
});

export const cultureSectionSchema = baseSectionSchema.extend({
  type: z.literal('culture'),
  data: z.object({
    title: z.string().min(1).max(100),
    description: z.string().max(500),
    items: z.array(
      z.object({
        id: z.string(),
        icon: z.string(),
        title: z.string().min(1).max(100),
        description: z.string().max(300),
      })
    ),
  }),
});

export const benefitsSectionSchema = baseSectionSchema.extend({
  type: z.literal('benefits'),
  data: z.object({
    title: z.string().min(1).max(100),
    benefits: z.array(
      z.object({
        id: z.string(),
        icon: z.string(),
        title: z.string().min(1).max(100),
        description: z.string().max(300),
      })
    ),
  }),
});

export const teamSectionSchema = baseSectionSchema.extend({
  type: z.literal('team'),
  data: z.object({
    title: z.string().min(1).max(100),
    description: z.string().max(500),
    members: z.array(
      z.object({
        id: z.string(),
        name: z.string().min(1).max(100),
        role: z.string().min(1).max(100),
        image: z.string().url().nullable(),
        bio: z.string().max(500).nullable(),
      })
    ),
  }),
});

export const testimonialsSectionSchema = baseSectionSchema.extend({
  type: z.literal('testimonials'),
  data: z.object({
    title: z.string().min(1).max(100),
    testimonials: z.array(
      z.object({
        id: z.string(),
        quote: z.string().min(1).max(500),
        author: z.string().min(1).max(100),
        role: z.string().max(100),
        image: z.string().url().nullable(),
      })
    ),
  }),
});

export const valuesSectionSchema = baseSectionSchema.extend({
  type: z.literal('values'),
  data: z.object({
    title: z.string().min(1).max(100),
    values: z.array(
      z.object({
        id: z.string(),
        icon: z.string(),
        title: z.string().min(1).max(100),
        description: z.string().max(300),
      })
    ),
  }),
});

export const gallerySectionSchema = baseSectionSchema.extend({
  type: z.literal('gallery'),
  data: z.object({
    title: z.string().min(1).max(100),
    images: z.array(
      z.object({
        id: z.string(),
        url: z.string().url(),
        alt: z.string().max(200),
      })
    ),
  }),
});

export const videoSectionSchema = baseSectionSchema.extend({
  type: z.literal('video'),
  data: z.object({
    title: z.string().min(1).max(100),
    description: z.string().max(500),
    videoUrl: z.string().url(),
  }),
});

export const customSectionSchema = baseSectionSchema.extend({
  type: z.literal('custom'),
  data: z.object({
    title: z.string().min(1).max(100),
    content: z.string().max(10000),
  }),
});

// Union of all section schemas
export const sectionSchema = z.discriminatedUnion('type', [
  heroSectionSchema,
  aboutSectionSchema,
  cultureSectionSchema,
  benefitsSectionSchema,
  teamSectionSchema,
  testimonialsSectionSchema,
  valuesSectionSchema,
  gallerySectionSchema,
  videoSectionSchema,
  customSectionSchema,
]);

// ============================================
// ENTITY SCHEMAS
// ============================================

export const companySchema = z.object({
  id: z.string().uuid(),
  slug: z
    .string()
    .min(3, 'Slug must be at least 3 characters')
    .max(50)
    .regex(/^[a-z0-9-]+$/, 'Slug can only contain lowercase letters, numbers, and hyphens'),
  name: z.string().min(1, 'Company name is required').max(100),
  description: z.string().max(1000).nullable(),
  logo_url: z.string().url().nullable(),
  banner_url: z.string().url().nullable(),
  video_url: z.string().url().nullable(),
  primary_color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Invalid color format'),
  secondary_color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Invalid color format'),
  is_published: z.boolean(),
  sections: z.array(sectionSchema),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
});

export const jobSchema = z.object({
  id: z.string().uuid(),
  company_id: z.string().uuid(),
  title: z.string().min(1, 'Job title is required').max(100),
  slug: z.string().min(1).max(150),
  description: z.string().min(1, 'Job description is required').max(10000),
  location: z.string().min(1, 'Location is required').max(100),
  department: z.string().min(1, 'Department is required').max(100),
  work_policy: workPolicySchema,
  employment_type: employmentTypeSchema,
  experience_level: experienceLevelSchema,
  job_type: jobTypeSchema,
  salary_range: z.string().max(100).nullable(),
  requirements: z.string().max(5000).nullable(),
  benefits: z.string().max(5000).nullable(),
  is_active: z.boolean(),
  created_at: z.string().datetime(),
  updated_at: z.string().datetime(),
});

// ============================================
// FORM SCHEMAS (for validation)
// ============================================

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const signUpSchema = loginSchema.extend({
  companyName: z.string().min(1, 'Company name is required').max(100),
  companySlug: z
    .string()
    .min(3, 'Slug must be at least 3 characters')
    .max(50)
    .regex(/^[a-z0-9-]+$/, 'Slug can only contain lowercase letters, numbers, and hyphens'),
});

export const companySettingsSchema = z.object({
  name: z.string().min(1, 'Company name is required').max(100),
  description: z.string().max(1000),
  logo_url: z.string().url('Invalid URL').or(z.literal('')),
  banner_url: z.string().url('Invalid URL').or(z.literal('')),
  video_url: z.string().url('Invalid URL').or(z.literal('')),
  primary_color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Invalid color format'),
  secondary_color: z.string().regex(/^#[0-9A-Fa-f]{6}$/, 'Invalid color format'),
});

export const jobFormSchema = z.object({
  title: z.string().min(1, 'Job title is required').max(100),
  description: z.string().min(1, 'Job description is required').max(10000),
  location: z.string().min(1, 'Location is required').max(100),
  department: z.string().min(1, 'Department is required').max(100),
  work_policy: workPolicySchema,
  employment_type: employmentTypeSchema,
  experience_level: experienceLevelSchema,
  job_type: jobTypeSchema,
  salary_range: z.string().max(100),
  requirements: z.string().max(5000),
  benefits: z.string().max(5000),
});

// ============================================
// API REQUEST SCHEMAS
// ============================================

export const jobFiltersSchema = z.object({
  search: z.string().optional(),
  location: z.string().optional(),
  department: z.string().optional(),
  workPolicy: workPolicySchema.optional(),
  employmentType: employmentTypeSchema.optional(),
  experienceLevel: experienceLevelSchema.optional(),
  jobType: jobTypeSchema.optional(),
  page: z.number().int().min(1).default(1),
  limit: z.number().int().min(1).max(100).default(10),
});

// ============================================
// TYPE INFERENCE
// ============================================
// These types are inferred from the schemas, ensuring
// runtime validation and compile-time types stay in sync

export type LoginInput = z.infer<typeof loginSchema>;
export type SignUpInput = z.infer<typeof signUpSchema>;
export type CompanySettingsInput = z.infer<typeof companySettingsSchema>;
export type JobFormInput = z.infer<typeof jobFormSchema>;
export type JobFiltersInput = z.infer<typeof jobFiltersSchema>;
