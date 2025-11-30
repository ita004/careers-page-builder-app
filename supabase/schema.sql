-- ============================================
-- CAREERS PAGE BUILDER - DATABASE SCHEMA
-- ============================================
-- Run this SQL in your Supabase SQL Editor to create the database schema.
-- Go to: https://app.supabase.com/project/_/sql/new

-- ============================================
-- EXTENSIONS
-- ============================================
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- TABLES
-- ============================================

-- Companies table - stores company information and page configuration
CREATE TABLE IF NOT EXISTS companies (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    slug VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    logo_url TEXT,
    banner_url TEXT,
    video_url TEXT,
    primary_color VARCHAR(7) DEFAULT '#3B82F6',
    secondary_color VARCHAR(7) DEFAULT '#1E40AF',
    is_published BOOLEAN DEFAULT false,
    sections JSONB DEFAULT '[]'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),

    CONSTRAINT slug_format CHECK (slug ~ '^[a-z0-9-]+$'),
    CONSTRAINT valid_primary_color CHECK (primary_color ~ '^#[0-9A-Fa-f]{6}$'),
    CONSTRAINT valid_secondary_color CHECK (secondary_color ~ '^#[0-9A-Fa-f]{6}$')
);

-- Jobs table - stores job listings for each company
-- Schema matches the provided sample data
CREATE TABLE IF NOT EXISTS jobs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
    title VARCHAR(100) NOT NULL,
    slug VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    location VARCHAR(100) NOT NULL,
    department VARCHAR(100) NOT NULL,
    work_policy VARCHAR(20) NOT NULL DEFAULT 'on-site',
    employment_type VARCHAR(20) NOT NULL DEFAULT 'full-time',
    experience_level VARCHAR(20) NOT NULL DEFAULT 'mid-level',
    job_type VARCHAR(20) NOT NULL DEFAULT 'permanent',
    salary_range VARCHAR(100),
    requirements TEXT,
    benefits TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),

    CONSTRAINT valid_work_policy CHECK (work_policy IN ('remote', 'hybrid', 'on-site')),
    CONSTRAINT valid_employment_type CHECK (employment_type IN ('full-time', 'part-time', 'contract')),
    CONSTRAINT valid_experience_level CHECK (experience_level IN ('junior', 'mid-level', 'senior')),
    CONSTRAINT valid_job_type CHECK (job_type IN ('permanent', 'temporary', 'internship')),
    CONSTRAINT unique_job_slug_per_company UNIQUE (company_id, slug)
);

-- Users table - stores recruiter accounts (links to Supabase Auth)
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email VARCHAR(255) NOT NULL,
    company_id UUID REFERENCES companies(id) ON DELETE SET NULL,
    role VARCHAR(20) DEFAULT 'recruiter',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc', NOW()),

    CONSTRAINT valid_role CHECK (role IN ('admin', 'recruiter'))
);

-- ============================================
-- INDEXES
-- ============================================
CREATE INDEX IF NOT EXISTS idx_companies_slug ON companies(slug);
CREATE INDEX IF NOT EXISTS idx_companies_is_published ON companies(is_published);
CREATE INDEX IF NOT EXISTS idx_jobs_company_id ON jobs(company_id);
CREATE INDEX IF NOT EXISTS idx_jobs_slug ON jobs(slug);
CREATE INDEX IF NOT EXISTS idx_jobs_is_active ON jobs(is_active);
CREATE INDEX IF NOT EXISTS idx_jobs_location ON jobs(location);
CREATE INDEX IF NOT EXISTS idx_jobs_department ON jobs(department);
CREATE INDEX IF NOT EXISTS idx_jobs_work_policy ON jobs(work_policy);
CREATE INDEX IF NOT EXISTS idx_jobs_employment_type ON jobs(employment_type);
CREATE INDEX IF NOT EXISTS idx_jobs_experience_level ON jobs(experience_level);
CREATE INDEX IF NOT EXISTS idx_jobs_job_type ON jobs(job_type);
CREATE INDEX IF NOT EXISTS idx_users_company_id ON users(company_id);

-- Full-text search index for job search
CREATE INDEX IF NOT EXISTS idx_jobs_title_search ON jobs USING gin(to_tsvector('english', title));

-- ============================================
-- FUNCTIONS
-- ============================================

-- Function to update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = TIMEZONE('utc', NOW());
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Function to generate job slug from title and location
CREATE OR REPLACE FUNCTION generate_job_slug(title TEXT, location TEXT)
RETURNS TEXT AS $$
BEGIN
    RETURN LOWER(
        REGEXP_REPLACE(
            REGEXP_REPLACE(
                title || '-' || SPLIT_PART(location, ',', 1),
                '[^a-zA-Z0-9\s-]', '', 'g'
            ),
            '\s+', '-', 'g'
        )
    );
END;
$$ language 'plpgsql';

-- ============================================
-- TRIGGERS
-- ============================================

-- Drop existing triggers if they exist
DROP TRIGGER IF EXISTS update_companies_updated_at ON companies;
DROP TRIGGER IF EXISTS update_jobs_updated_at ON jobs;

-- Auto-update updated_at for companies
CREATE TRIGGER update_companies_updated_at
    BEFORE UPDATE ON companies
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Auto-update updated_at for jobs
CREATE TRIGGER update_jobs_updated_at
    BEFORE UPDATE ON jobs
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

-- Enable RLS on all tables
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE jobs ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Drop existing policies
DROP POLICY IF EXISTS "Public can view published companies" ON companies;
DROP POLICY IF EXISTS "Users can view own company" ON companies;
DROP POLICY IF EXISTS "Users can update own company" ON companies;
DROP POLICY IF EXISTS "Public can view active jobs from published companies" ON jobs;
DROP POLICY IF EXISTS "Users can view all jobs from own company" ON jobs;
DROP POLICY IF EXISTS "Users can insert jobs for own company" ON jobs;
DROP POLICY IF EXISTS "Users can update jobs from own company" ON jobs;
DROP POLICY IF EXISTS "Users can delete jobs from own company" ON jobs;
DROP POLICY IF EXISTS "Users can view own profile" ON users;
DROP POLICY IF EXISTS "Users can update own profile" ON users;

-- ============================================
-- RLS POLICIES - Companies
-- ============================================

-- Anyone can read published companies (for public careers pages)
CREATE POLICY "Public can view published companies"
    ON companies FOR SELECT
    USING (is_published = true);

-- Authenticated users can view their own company (even if unpublished)
CREATE POLICY "Users can view own company"
    ON companies FOR SELECT
    USING (
        id IN (
            SELECT company_id FROM users WHERE id = auth.uid()
        )
    );

-- Users can update their own company
CREATE POLICY "Users can update own company"
    ON companies FOR UPDATE
    USING (
        id IN (
            SELECT company_id FROM users WHERE id = auth.uid()
        )
    )
    WITH CHECK (
        id IN (
            SELECT company_id FROM users WHERE id = auth.uid()
        )
    );

-- ============================================
-- RLS POLICIES - Jobs
-- ============================================

-- Anyone can view active jobs from published companies
CREATE POLICY "Public can view active jobs from published companies"
    ON jobs FOR SELECT
    USING (
        is_active = true
        AND company_id IN (
            SELECT id FROM companies WHERE is_published = true
        )
    );

-- Users can view all jobs from their company
CREATE POLICY "Users can view all jobs from own company"
    ON jobs FOR SELECT
    USING (
        company_id IN (
            SELECT company_id FROM users WHERE id = auth.uid()
        )
    );

-- Users can insert jobs for their company
CREATE POLICY "Users can insert jobs for own company"
    ON jobs FOR INSERT
    WITH CHECK (
        company_id IN (
            SELECT company_id FROM users WHERE id = auth.uid()
        )
    );

-- Users can update jobs from their company
CREATE POLICY "Users can update jobs from own company"
    ON jobs FOR UPDATE
    USING (
        company_id IN (
            SELECT company_id FROM users WHERE id = auth.uid()
        )
    )
    WITH CHECK (
        company_id IN (
            SELECT company_id FROM users WHERE id = auth.uid()
        )
    );

-- Users can delete jobs from their company
CREATE POLICY "Users can delete jobs from own company"
    ON jobs FOR DELETE
    USING (
        company_id IN (
            SELECT company_id FROM users WHERE id = auth.uid()
        )
    );

-- ============================================
-- RLS POLICIES - Users
-- ============================================

-- Users can view their own profile
CREATE POLICY "Users can view own profile"
    ON users FOR SELECT
    USING (id = auth.uid());

-- Users can update their own profile
CREATE POLICY "Users can update own profile"
    ON users FOR UPDATE
    USING (id = auth.uid())
    WITH CHECK (id = auth.uid());
