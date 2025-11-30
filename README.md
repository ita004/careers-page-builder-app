# Careers Page Builder

A multi-tenant SaaS application that enables companies to create beautiful, customized careers pages. Built with Next.js 14, TypeScript, Supabase, and Tailwind CSS.

## Features

### For Recruiters
- **Visual Page Builder**: Drag-and-drop sections to build your careers page
- **Brand Customization**: Upload logo, set colors, customize the look and feel
- **Section Types**: Hero, About, Culture, Benefits, Values, Team, Testimonials, Gallery, Video, Custom
- **Job Management**: Full CRUD operations for job listings
- **Preview Mode**: See changes before publishing
- **Publish Control**: Toggle between draft and published states

### For Candidates
- **Public Careers Pages**: Branded careers pages at `/{company-slug}/careers`
- **Job Search & Filters**: Search by title, filter by location, department, work policy, employment type, experience level
- **Responsive Design**: Works on desktop and mobile devices
- **SEO Optimized**: Meta tags, Open Graph, JSON-LD structured data

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **State Management**: Zustand
- **Drag & Drop**: @hello-pangea/dnd
- **Form Validation**: Zod + React Hook Form
- **Icons**: Lucide React

## Project Structure

```
src/
├── app/                          # Next.js App Router pages
│   ├── (auth)/                   # Auth route group
│   │   └── login/                # Login page
│   ├── [slug]/                   # Dynamic company routes
│   │   ├── careers/              # Public careers page
│   │   ├── edit/                 # Editor page (protected)
│   │   └── preview/              # Preview page
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Homepage
├── components/
│   ├── careers/                  # Public careers page components
│   │   ├── sections/             # Section renderers (hero, about, etc.)
│   │   ├── jobs-section.tsx      # Job listing with filters
│   │   └── section-renderer.tsx  # Section routing
│   ├── editor/                   # Editor components
│   │   ├── branding-editor.tsx   # Brand customization
│   │   ├── editor-header.tsx     # Save/publish controls
│   │   ├── editor-layout.tsx     # Main editor layout
│   │   ├── jobs-manager.tsx      # Job CRUD
│   │   ├── section-editor.tsx    # Section content editing
│   │   └── sections-list.tsx     # Drag-drop section list
│   └── ui/                       # shadcn/ui components
├── hooks/
│   └── use-editor-store.ts       # Zustand state management
├── lib/
│   ├── actions/                  # Server Actions
│   │   ├── auth.ts               # Authentication
│   │   └── company.ts            # Company updates
│   ├── supabase/                 # Supabase clients
│   │   ├── client.ts             # Browser client
│   │   ├── server.ts             # Server client
│   │   └── queries.ts            # Database queries
│   ├── icons.ts                  # Icon utilities
│   ├── utils.ts                  # Helper functions
│   └── validations.ts            # Zod schemas
├── types/
│   └── index.ts                  # TypeScript types
└── middleware.ts                 # Auth middleware
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd careers-page-builder
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env.local
```

Edit `.env.local` with your Supabase credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Set up the database:
   - Go to your Supabase dashboard
   - Run the SQL from `supabase/schema.sql` to create tables
   - Optionally run `supabase/seed.sql` for sample data

5. Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## Routes

| Route | Description |
|-------|-------------|
| `/` | Homepage - lists published companies |
| `/login` | Login/signup for recruiters |
| `/{slug}/edit` | Page builder (protected) |
| `/{slug}/preview` | Preview mode |
| `/{slug}/careers` | Public careers page |

## Database Schema

### Companies Table
- `id` - UUID primary key
- `slug` - Unique URL slug
- `name` - Company name
- `description` - Company description
- `logo_url` - Logo image URL
- `banner_url` - Banner image URL
- `video_url` - Optional video URL
- `primary_color` - Brand primary color
- `secondary_color` - Brand secondary color
- `sections` - JSONB array of page sections
- `is_published` - Publishing status
- `created_at`, `updated_at` - Timestamps

### Jobs Table
- `id` - UUID primary key
- `company_id` - Foreign key to companies
- `title` - Job title
- `slug` - URL slug
- `description` - Job description
- `requirements` - Job requirements
- `location` - Job location
- `department` - Department name
- `work_policy` - remote/hybrid/on-site
- `employment_type` - full-time/part-time/contract
- `experience_level` - junior/mid-level/senior
- `job_type` - permanent/temporary/internship
- `salary_range` - Optional salary range
- `is_active` - Active status
- `application_url` - External application link

### Users Table
- `id` - UUID (matches Supabase Auth)
- `email` - User email
- `company_id` - Foreign key to companies
- `role` - User role (admin/editor/viewer)
- `created_at` - Timestamp

## Key Features Explained

### Multi-tenant Architecture
Each company has its own namespace via URL slugs (`/{slug}/...`). Row-Level Security (RLS) in Supabase ensures data isolation.

### Section-based Page Builder
Pages are composed of sections stored as JSON. Each section has:
- `id` - Unique identifier
- `type` - Section type (hero, about, culture, etc.)
- `order` - Display order
- `isVisible` - Visibility toggle
- `data` - Type-specific content

### SEO Optimization
- Dynamic `<title>` and `<meta>` tags
- Open Graph tags for social sharing
- JSON-LD structured data for JobPosting
- Semantic HTML structure

## Development Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## License

MIT
