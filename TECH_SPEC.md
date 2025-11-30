# Technical Specification: Careers Page Builder

## 1. Overview

The Careers Page Builder is a multi-tenant SaaS application enabling companies to create customized careers pages. The system serves two primary user types: recruiters who build and manage career pages, and candidates who view public careers pages and browse job listings.

## 2. System Architecture

### 2.1 Technology Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| Frontend | Next.js 14 | React framework with App Router |
| Language | TypeScript | Type safety and developer experience |
| Database | Supabase (PostgreSQL) | Data persistence and authentication |
| Styling | Tailwind CSS | Utility-first CSS framework |
| UI Library | shadcn/ui | Accessible component primitives |
| State | Zustand | Client-side state management |
| DnD | @hello-pangea/dnd | Drag-and-drop functionality |

### 2.2 Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         Client Browser                           │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐  │
│  │   Login Page    │  │   Editor Page   │  │  Careers Page   │  │
│  │   (Recruiter)   │  │   (Recruiter)   │  │   (Candidate)   │  │
│  └────────┬────────┘  └────────┬────────┘  └────────┬────────┘  │
└───────────┼────────────────────┼────────────────────┼───────────┘
            │                    │                    │
            ▼                    ▼                    ▼
┌───────────────────────────────────────────────────────────────────┐
│                      Next.js 14 App Router                        │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐   │
│  │ Server Actions  │  │ API Routes      │  │ Middleware      │   │
│  │ (auth, company) │  │ (if needed)     │  │ (auth check)    │   │
│  └────────┬────────┘  └────────┬────────┘  └────────┬────────┘   │
└───────────┼────────────────────┼────────────────────┼────────────┘
            │                    │                    │
            ▼                    ▼                    ▼
┌───────────────────────────────────────────────────────────────────┐
│                        Supabase                                    │
│  ┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐   │
│  │   Auth          │  │   Database      │  │   Storage       │   │
│  │   (JWT tokens)  │  │   (PostgreSQL)  │  │   (images)      │   │
│  └─────────────────┘  └─────────────────┘  └─────────────────┘   │
└───────────────────────────────────────────────────────────────────┘
```

## 3. Database Schema

### 3.1 Entity Relationship Diagram

```
┌─────────────────┐       ┌─────────────────┐
│     users       │       │   companies     │
├─────────────────┤       ├─────────────────┤
│ id (PK, UUID)   │───────│ id (PK, UUID)   │
│ email           │       │ slug (unique)   │
│ company_id (FK) │       │ name            │
│ role            │       │ description     │
│ created_at      │       │ logo_url        │
└─────────────────┘       │ banner_url      │
                          │ video_url       │
                          │ primary_color   │
                          │ secondary_color │
                          │ sections (JSONB)│
                          │ is_published    │
                          │ created_at      │
                          │ updated_at      │
                          └────────┬────────┘
                                   │
                                   │ 1:N
                                   ▼
                          ┌─────────────────┐
                          │      jobs       │
                          ├─────────────────┤
                          │ id (PK, UUID)   │
                          │ company_id (FK) │
                          │ title           │
                          │ slug (unique)   │
                          │ description     │
                          │ requirements    │
                          │ location        │
                          │ department      │
                          │ work_policy     │
                          │ employment_type │
                          │ experience_level│
                          │ job_type        │
                          │ salary_range    │
                          │ is_active       │
                          │ application_url │
                          │ created_at      │
                          │ updated_at      │
                          └─────────────────┘
```

### 3.2 Section Data Structure (JSONB)

```typescript
type Section = {
  id: string;           // Unique identifier (e.g., "hero-1704067200000")
  type: SectionType;    // "hero" | "about" | "culture" | etc.
  order: number;        // Display order (0-based)
  isVisible: boolean;   // Visibility toggle
  data: SectionData;    // Type-specific content
};

// Example: Hero Section
type HeroSectionData = {
  headline: string;
  subheadline: string;
  ctaText: string;
  ctaLink: string;
  backgroundImage: string | null;
};
```

## 4. Authentication & Authorization

### 4.1 Authentication Flow

```
┌──────────┐     ┌──────────────┐     ┌──────────┐
│  Client  │────▶│ Login Form   │────▶│ Supabase │
│          │     │ (email/pass) │     │   Auth   │
└──────────┘     └──────────────┘     └────┬─────┘
                                           │
                                           ▼
                                    ┌──────────────┐
                                    │  JWT Token   │
                                    │  (httpOnly   │
                                    │   cookie)    │
                                    └──────┬───────┘
                                           │
                                           ▼
                                    ┌──────────────┐
                                    │  Middleware  │
                                    │  validates   │
                                    │  on requests │
                                    └──────────────┘
```

### 4.2 Authorization (Row-Level Security)

```sql
-- Example RLS Policy for jobs table
CREATE POLICY "Users can manage their company's jobs" ON jobs
  FOR ALL USING (
    company_id IN (
      SELECT company_id FROM users WHERE id = auth.uid()
    )
  );

-- Public access for published companies' jobs
CREATE POLICY "Anyone can view active jobs of published companies" ON jobs
  FOR SELECT USING (
    is_active = true AND
    company_id IN (
      SELECT id FROM companies WHERE is_published = true
    )
  );
```

## 5. Routing Architecture

### 5.1 Route Map

| Route | Type | Auth | Purpose |
|-------|------|------|---------|
| `/` | Page | Public | Homepage, company directory |
| `/login` | Page | Public | Authentication |
| `/[slug]/edit` | Page | Protected | Page builder for recruiters |
| `/[slug]/preview` | Page | Protected | Preview mode |
| `/[slug]/careers` | Page | Public | Public careers page |

### 5.2 Middleware Protection

```typescript
// middleware.ts
export async function middleware(request: NextRequest) {
  // Check for edit routes
  if (request.nextUrl.pathname.includes('/edit')) {
    const supabase = createMiddlewareClient();
    const { data: { session } } = await supabase.auth.getSession();

    if (!session) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }
  return NextResponse.next();
}
```

## 6. Component Architecture

### 6.1 Editor Components Hierarchy

```
EditorLayout
├── EditorHeader
│   ├── Save Button
│   ├── Publish Toggle
│   ├── Preview Link
│   └── User Menu
├── EditorSidebar
│   ├── TabsList (Sections | Branding | Jobs)
│   ├── SectionsList (when tab = sections)
│   │   ├── DragDropContext
│   │   ├── Droppable
│   │   └── Draggable (per section)
│   ├── BrandingEditor (when tab = branding)
│   └── JobsManager (when tab = jobs)
└── EditorPreview (iframe or component)
    └── SectionRenderer
        ├── HeroSection
        ├── AboutSection
        ├── CultureSection
        └── ... (other sections)
```

### 6.2 State Management (Zustand)

```typescript
interface EditorState {
  // Data
  company: Company | null;
  sections: Section[];
  selectedSectionId: string | null;

  // UI State
  isDirty: boolean;
  isSaving: boolean;
  activeTab: 'sections' | 'branding' | 'jobs';

  // Actions
  setCompany: (company: Company) => void;
  addSection: (section: Section) => void;
  updateSection: (id: string, updates: Partial<Section>) => void;
  removeSection: (id: string) => void;
  reorderSections: (startIndex: number, endIndex: number) => void;
}
```

## 7. Data Flow

### 7.1 Save Operation

```
User clicks "Save"
        │
        ▼
EditorHeader.handleSave()
        │
        ▼
Server Action: updateCompanySections()
        │
        ├── Verify user authentication
        ├── Verify user owns company
        │
        ▼
Supabase: UPDATE companies SET sections = ...
        │
        ▼
revalidatePath() for all related routes
        │
        ▼
Return success/error to client
```

### 7.2 Page Load (Public Careers Page)

```
Request: GET /{slug}/careers
        │
        ▼
Next.js: Dynamic route [slug]/careers/page.tsx
        │
        ▼
Server Component: Fetch company + jobs
        │
        ├── getPublishedCompanyBySlug(slug)
        └── getJobsForCompany(companyId)
        │
        ▼
Generate Metadata (SEO)
        │
        ▼
Render Page with sections + jobs
```

## 8. SEO Implementation

### 8.1 Meta Tags Strategy

```typescript
// Dynamic metadata generation
export async function generateMetadata({ params }): Promise<Metadata> {
  const company = await getPublishedCompanyBySlug(params.slug);

  return {
    title: `Careers at ${company.name}`,
    description: company.description,
    openGraph: {
      title: `Join ${company.name}`,
      images: [company.banner_url],
    },
  };
}
```

### 8.2 Structured Data (JSON-LD)

```json
{
  "@context": "https://schema.org",
  "@type": "JobPosting",
  "title": "Software Engineer",
  "hiringOrganization": {
    "@type": "Organization",
    "name": "TechCorp Inc"
  },
  "jobLocation": {
    "@type": "Place",
    "address": "San Francisco, CA"
  },
  "employmentType": "FULL_TIME"
}
```

## 9. Performance Considerations

### 9.1 Server Components vs Client Components

| Component | Type | Reason |
|-----------|------|--------|
| CareersPage | Server | SEO, initial data fetch |
| JobsSection | Client | Interactive filters |
| EditorLayout | Client | Rich interactivity |
| SectionRenderer | Server | Static rendering |

### 9.2 Caching Strategy

```typescript
// Using Next.js cache with revalidation
export const revalidate = 60; // Revalidate every 60 seconds

// Or manual revalidation on save
revalidatePath(`/${slug}/careers`);
```

## 10. Security Measures

### 10.1 Input Validation (Zod)

```typescript
const jobSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().min(10),
  location: z.string().min(1),
  work_policy: z.enum(['remote', 'hybrid', 'on-site']),
  // ... more fields
});
```

### 10.2 SQL Injection Prevention

- Using Supabase client with parameterized queries
- No raw SQL execution from user input

### 10.3 XSS Prevention

- React's automatic escaping
- No `dangerouslySetInnerHTML` without sanitization
- CSP headers (can be added)

## 11. Future Enhancements

1. **Image Upload**: Supabase Storage integration for logo/banner uploads
2. **Analytics Dashboard**: Track page views, applications
3. **ATS Integration**: Connect with Applicant Tracking Systems
4. **Custom Domains**: Allow companies to use their own domains
5. **Email Notifications**: Alert on new applications
6. **A/B Testing**: Test different page layouts
7. **Internationalization**: Multi-language support
