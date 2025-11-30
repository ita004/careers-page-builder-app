-- ============================================
-- CAREERS PAGE BUILDER - SEED DATA
-- ============================================
-- Run this after schema.sql to populate sample data
-- Based on the provided Sample Jobs Data

-- ============================================
-- SAMPLE COMPANIES
-- ============================================

INSERT INTO companies (slug, name, description, logo_url, banner_url, primary_color, secondary_color, is_published, sections) VALUES
(
    'techcorp-global',
    'TechCorp Global',
    'A leading technology company building innovative solutions for the modern world. We operate across 12 countries and are passionate about creating technology that makes a difference.',
    'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=200&h=200&fit=crop',
    'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&h=600&fit=crop',
    '#3B82F6',
    '#1E40AF',
    true,
    '[
        {
            "id": "hero-1",
            "type": "hero",
            "order": 0,
            "isVisible": true,
            "data": {
                "headline": "Build the Future With Us",
                "subheadline": "Join a global team of innovators, dreamers, and doers",
                "ctaText": "View Open Positions",
                "ctaLink": "#jobs",
                "backgroundImage": null
            }
        },
        {
            "id": "about-1",
            "type": "about",
            "order": 1,
            "isVisible": true,
            "data": {
                "title": "About TechCorp Global",
                "content": "Founded in 2015, TechCorp Global has grown from a small startup in Berlin to a multinational technology powerhouse. We specialize in AI, cloud computing, and enterprise solutions that help businesses thrive in the digital age.\n\nOur diverse team of 500+ employees spans across Europe, Middle East, Asia, and North America. We believe that the best solutions come from diverse perspectives, and we are committed to building an inclusive workplace where everyone can do their best work.",
                "image": "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
            }
        },
        {
            "id": "culture-1",
            "type": "culture",
            "order": 2,
            "isVisible": true,
            "data": {
                "title": "Life at TechCorp",
                "description": "We foster an environment where innovation thrives and every voice matters.",
                "items": [
                    {
                        "id": "c1",
                        "icon": "Globe",
                        "title": "Global & Remote-First",
                        "description": "Work from anywhere with teams across 12 countries"
                    },
                    {
                        "id": "c2",
                        "icon": "Rocket",
                        "title": "Innovation Driven",
                        "description": "20% time for personal projects and experimentation"
                    },
                    {
                        "id": "c3",
                        "icon": "Users",
                        "title": "Diverse & Inclusive",
                        "description": "45% women in tech roles, 30+ nationalities"
                    },
                    {
                        "id": "c4",
                        "icon": "Heart",
                        "title": "Work-Life Balance",
                        "description": "Flexible hours and unlimited PTO policy"
                    }
                ]
            }
        },
        {
            "id": "benefits-1",
            "type": "benefits",
            "order": 3,
            "isVisible": true,
            "data": {
                "title": "Benefits & Perks",
                "benefits": [
                    {
                        "id": "b1",
                        "icon": "Laptop",
                        "title": "Remote Work Setup",
                        "description": "$2,000 home office budget"
                    },
                    {
                        "id": "b2",
                        "icon": "GraduationCap",
                        "title": "Learning & Growth",
                        "description": "$5,000 annual learning budget"
                    },
                    {
                        "id": "b3",
                        "icon": "Heart",
                        "title": "Health & Wellness",
                        "description": "Comprehensive health, dental, and mental health coverage"
                    },
                    {
                        "id": "b4",
                        "icon": "Plane",
                        "title": "Travel & Retreats",
                        "description": "Annual company retreat and travel allowance"
                    },
                    {
                        "id": "b5",
                        "icon": "Baby",
                        "title": "Parental Leave",
                        "description": "16 weeks paid parental leave for all parents"
                    },
                    {
                        "id": "b6",
                        "icon": "Coins",
                        "title": "Equity & Bonus",
                        "description": "Stock options and performance bonuses"
                    }
                ]
            }
        },
        {
            "id": "values-1",
            "type": "values",
            "order": 4,
            "isVisible": true,
            "data": {
                "title": "Our Values",
                "values": [
                    {
                        "id": "v1",
                        "icon": "Lightbulb",
                        "title": "Think Big",
                        "description": "We tackle ambitious problems and dream without limits"
                    },
                    {
                        "id": "v2",
                        "icon": "Handshake",
                        "title": "Customer First",
                        "description": "Every decision starts with our customers needs"
                    },
                    {
                        "id": "v3",
                        "icon": "Shield",
                        "title": "Own It",
                        "description": "We take responsibility and see things through"
                    },
                    {
                        "id": "v4",
                        "icon": "Sparkles",
                        "title": "Stay Curious",
                        "description": "We never stop learning and questioning"
                    }
                ]
            }
        }
    ]'::jsonb
),
(
    'innovate-design',
    'Innovate Design Studio',
    'Award-winning design agency creating beautiful digital experiences for ambitious brands worldwide.',
    'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=200&h=200&fit=crop',
    'https://images.unsplash.com/photo-1542744094-3a31f272c490?w=1920&h=600&fit=crop',
    '#8B5CF6',
    '#6D28D9',
    true,
    '[
        {
            "id": "hero-1",
            "type": "hero",
            "order": 0,
            "isVisible": true,
            "data": {
                "headline": "Design Without Boundaries",
                "subheadline": "Join our creative team and shape the future of digital experiences",
                "ctaText": "Explore Opportunities",
                "ctaLink": "#jobs",
                "backgroundImage": null
            }
        },
        {
            "id": "about-1",
            "type": "about",
            "order": 1,
            "isVisible": true,
            "data": {
                "title": "Who We Are",
                "content": "Innovate Design Studio is a creative powerhouse that transforms ideas into stunning digital realities. Our team of designers, developers, and strategists work together to create experiences that captivate and convert.\n\nFrom brand identities to complex digital platforms, weve helped over 200 clients across industries achieve their vision.",
                "image": "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&h=600&fit=crop"
            }
        },
        {
            "id": "culture-1",
            "type": "culture",
            "order": 2,
            "isVisible": true,
            "data": {
                "title": "Our Creative Culture",
                "description": "Where creativity meets collaboration",
                "items": [
                    {
                        "id": "c1",
                        "icon": "Palette",
                        "title": "Creative Freedom",
                        "description": "Express your unique vision on every project"
                    },
                    {
                        "id": "c2",
                        "icon": "Users",
                        "title": "Collaborative Spirit",
                        "description": "Cross-functional teams that inspire each other"
                    },
                    {
                        "id": "c3",
                        "icon": "Award",
                        "title": "Award-Winning Work",
                        "description": "50+ design awards and counting"
                    }
                ]
            }
        }
    ]'::jsonb
);

-- ============================================
-- SAMPLE JOBS (Based on provided data)
-- ============================================

-- Get company IDs
DO $$
DECLARE
    techcorp_id UUID;
    innovate_id UUID;
BEGIN
    SELECT id INTO techcorp_id FROM companies WHERE slug = 'techcorp-global';
    SELECT id INTO innovate_id FROM companies WHERE slug = 'innovate-design';

    -- Insert jobs for TechCorp Global (from sample data)
    INSERT INTO jobs (company_id, title, slug, description, location, department, work_policy, employment_type, experience_level, job_type, salary_range, is_active) VALUES
    -- Engineering roles
    (techcorp_id, 'Full Stack Engineer', 'full-stack-engineer-berlin', 'We are looking for a Full Stack Engineer to join our Product team in Berlin. You will work on building and maintaining our core platform, collaborating with designers and product managers to deliver exceptional user experiences. Tech stack includes React, Node.js, TypeScript, and PostgreSQL.', 'Berlin, Germany', 'Product', 'remote', 'full-time', 'senior', 'temporary', 'AED 8K–12K / month', true),
    (techcorp_id, 'Software Engineer', 'software-engineer-berlin', 'Join our Sales Engineering team to build tools that empower our sales organization. You will develop internal tools, integrations, and automation that drive revenue growth.', 'Berlin, Germany', 'Sales', 'remote', 'contract', 'senior', 'permanent', 'SAR 10K–18K / month', true),
    (techcorp_id, 'Frontend Engineer', 'frontend-engineer-athens', 'Build beautiful, performant user interfaces for our engineering team. Strong knowledge of React, TypeScript, and modern CSS required.', 'Athens, Greece', 'Engineering', 'hybrid', 'part-time', 'junior', 'temporary', 'USD 80K–120K / year', true),
    (techcorp_id, 'Backend Developer', 'backend-developer-bangalore', 'Design and implement scalable backend services using Node.js and Python. Experience with microservices architecture preferred.', 'Bangalore, India', 'Product', 'hybrid', 'part-time', 'senior', 'temporary', 'USD 80K–120K / year', true),
    (techcorp_id, 'DevOps Engineer', 'devops-engineer-dubai', 'Build and maintain our cloud infrastructure on AWS and GCP. Strong experience with Kubernetes, Terraform, and CI/CD pipelines required.', 'Dubai, United Arab Emirates', 'Customer Success', 'hybrid', 'contract', 'junior', 'internship', 'USD 80K–120K / year', true),
    (techcorp_id, 'QA Engineer', 'qa-engineer-berlin', 'Ensure the quality of our products through automated and manual testing. Experience with Jest, Cypress, and CI/CD integration required.', 'Berlin, Germany', 'Marketing', 'hybrid', 'contract', 'junior', 'temporary', 'INR 8L–15L / year', true),
    (techcorp_id, 'Mobile Developer (Flutter)', 'mobile-developer-flutter-athens', 'Build cross-platform mobile applications using Flutter. Strong understanding of mobile development patterns and state management required.', 'Athens, Greece', 'Operations', 'hybrid', 'part-time', 'senior', 'permanent', 'USD 80K–120K / year', true),
    (techcorp_id, 'Cloud Architect', 'cloud-architect-dubai', 'Design and implement cloud-native solutions for enterprise clients. Deep expertise in AWS/GCP/Azure required.', 'Dubai, United Arab Emirates', 'Customer Success', 'remote', 'contract', 'mid-level', 'permanent', 'SAR 10K–18K / month', true),
    (techcorp_id, 'Machine Learning Engineer', 'machine-learning-engineer-boston', 'Develop and deploy ML models for our AI-powered products. Strong background in Python, TensorFlow/PyTorch required.', 'Boston, United States', 'Sales', 'remote', 'contract', 'senior', 'temporary', 'INR 8L–15L / year', true),

    -- Product & Design roles
    (techcorp_id, 'AI Product Manager', 'ai-product-manager-athens', 'Lead the product strategy for our AI initiatives. Work closely with engineering and design to define and deliver innovative AI features.', 'Athens, Greece', 'Operations', 'on-site', 'full-time', 'junior', 'internship', 'INR 8L–15L / year', true),
    (techcorp_id, 'Product Designer', 'product-designer-boston', 'Create intuitive and beautiful user experiences for our products. Strong portfolio demonstrating UI/UX skills required.', 'Boston, United States', 'Operations', 'on-site', 'part-time', 'mid-level', 'permanent', 'AED 12K–18K / month', true),
    (techcorp_id, 'UX Researcher', 'ux-researcher-boston', 'Lead user research initiatives to inform product decisions. Experience with qualitative and quantitative research methods required.', 'Boston, United States', 'Engineering', 'hybrid', 'full-time', 'senior', 'permanent', 'USD 4K–6K / month', true),
    (techcorp_id, 'UX Researcher', 'ux-researcher-berlin', 'Conduct user research for our R&D team. Help shape the future of our products through deep customer insights.', 'Berlin, Germany', 'R&D', 'on-site', 'full-time', 'senior', 'internship', 'USD 80K–120K / year', true),

    -- Business & Operations roles
    (techcorp_id, 'Business Analyst', 'business-analyst-riyadh', 'Analyze business processes and requirements to drive improvements. Work with stakeholders to identify opportunities for optimization.', 'Riyadh, Saudi Arabia', 'Customer Success', 'hybrid', 'part-time', 'mid-level', 'permanent', 'USD 4K–6K / month', true),
    (techcorp_id, 'Marketing Manager', 'marketing-manager-boston', 'Lead marketing campaigns and initiatives for our engineering products. Experience in B2B SaaS marketing required.', 'Boston, United States', 'Engineering', 'hybrid', 'part-time', 'mid-level', 'temporary', 'AED 8K–12K / month', true),
    (techcorp_id, 'Marketing Manager', 'marketing-manager-dubai', 'Drive marketing strategy for the MENA region. Build brand awareness and generate leads for our enterprise solutions.', 'Dubai, United Arab Emirates', 'Engineering', 'on-site', 'full-time', 'mid-level', 'internship', 'AED 8K–12K / month', true),
    (techcorp_id, 'Sales Development Representative', 'sales-development-representative-berlin', 'Generate and qualify leads for our sales team. Build relationships with prospects and drive pipeline growth.', 'Berlin, Germany', 'Marketing', 'remote', 'full-time', 'mid-level', 'temporary', 'INR 8L–15L / year', true),
    (techcorp_id, 'Sales Development Representative', 'sales-development-representative-cairo', 'Drive sales growth in the Egypt market. Identify and engage with potential enterprise customers.', 'Cairo, Egypt', 'Sales', 'on-site', 'contract', 'senior', 'internship', 'USD 4K–6K / month', true),
    (techcorp_id, 'Data Analyst', 'data-analyst-dubai', 'Transform data into actionable insights for our Customer Success team. Strong SQL and visualization skills required.', 'Dubai, United Arab Emirates', 'Customer Success', 'on-site', 'full-time', 'mid-level', 'permanent', 'AED 8K–12K / month', true),
    (techcorp_id, 'Solutions Consultant', 'solutions-consultant-hyderabad', 'Help enterprise clients implement our solutions. Technical background with strong communication skills required.', 'Hyderabad, India', 'Engineering', 'hybrid', 'contract', 'junior', 'internship', 'AED 8K–12K / month', true),
    (techcorp_id, 'Operations Associate', 'operations-associate-bangalore', 'Support daily operations and process improvements. Strong analytical and organizational skills required.', 'Bangalore, India', 'Analytics', 'hybrid', 'contract', 'junior', 'internship', 'SAR 10K–18K / month', true),
    (techcorp_id, 'Customer Success Executive', 'customer-success-executive-istanbul', 'Build and maintain relationships with our enterprise customers. Drive adoption and ensure customer satisfaction.', 'Istanbul, Turkey', 'Customer Success', 'hybrid', 'full-time', 'junior', 'temporary', 'SAR 10K–18K / month', true),
    (techcorp_id, 'Technical Writer', 'technical-writer-berlin', 'Create clear, comprehensive documentation for our products. Strong technical background and excellent writing skills required.', 'Berlin, Germany', 'Sales', 'on-site', 'full-time', 'junior', 'permanent', 'SAR 10K–18K / month', true);

    -- Insert jobs for Innovate Design Studio
    INSERT INTO jobs (company_id, title, slug, description, location, department, work_policy, employment_type, experience_level, job_type, salary_range, is_active) VALUES
    (innovate_id, 'Product Designer', 'product-designer-istanbul', 'Create stunning product designs for our clients. Strong portfolio demonstrating UI/UX expertise required.', 'Istanbul, Turkey', 'Customer Success', 'remote', 'full-time', 'mid-level', 'temporary', 'SAR 10K–18K / month', true),
    (innovate_id, 'Full Stack Engineer', 'full-stack-engineer-dubai', 'Build web applications for our design clients. Experience with React, Next.js, and modern CSS required.', 'Dubai, United Arab Emirates', 'Engineering', 'hybrid', 'part-time', 'mid-level', 'permanent', 'INR 8L–15L / year', true),
    (innovate_id, 'AI Product Manager', 'ai-product-manager-cairo', 'Lead AI-powered design tool initiatives. Background in both product management and AI/ML preferred.', 'Cairo, Egypt', 'Analytics', 'hybrid', 'full-time', 'junior', 'permanent', 'AED 12K–18K / month', true),
    (innovate_id, 'UX Researcher', 'ux-researcher-hyderabad', 'Conduct user research for our R&D initiatives. Help shape the future of design tools.', 'Hyderabad, India', 'R&D', 'remote', 'full-time', 'senior', 'permanent', 'AED 8K–12K / month', true),
    (innovate_id, 'Frontend Engineer', 'frontend-engineer-istanbul', 'Build beautiful, interactive web experiences. Strong React and animation skills required.', 'Istanbul, Turkey', 'Engineering', 'remote', 'full-time', 'senior', 'internship', 'INR 8L–15L / year', true),
    (innovate_id, 'Software Engineer', 'software-engineer-london', 'Join our IT team to build internal tools and infrastructure. Full stack experience preferred.', 'London, England, United Kingdom', 'IT Support', 'remote', 'contract', 'mid-level', 'permanent', 'AED 8K–12K / month', true),
    (innovate_id, 'QA Engineer', 'qa-engineer-london', 'Ensure quality across our design and development projects. Experience with design system testing a plus.', 'London, England, United Kingdom', 'IT Support', 'on-site', 'part-time', 'mid-level', 'temporary', 'AED 12K–18K / month', true),
    (innovate_id, 'Marketing Manager', 'marketing-manager-hyderabad', 'Lead marketing efforts for our design services. Experience in creative industry marketing preferred.', 'Hyderabad, India', 'Product', 'on-site', 'contract', 'senior', 'temporary', 'USD 4K–6K / month', true),
    (innovate_id, 'Customer Success Executive', 'customer-success-executive-cairo', 'Build lasting relationships with our design clients. Ensure project success and client satisfaction.', 'Cairo, Egypt', 'Engineering', 'on-site', 'full-time', 'mid-level', 'permanent', 'AED 12K–18K / month', true),
    (innovate_id, 'Full Stack Engineer', 'full-stack-engineer-istanbul', 'Build innovative web solutions for our clients. Experience with modern frameworks required.', 'Istanbul, Turkey', 'IT Support', 'remote', 'full-time', 'junior', 'temporary', 'AED 12K–18K / month', true),
    (innovate_id, 'Backend Developer', 'backend-developer-cairo', 'Design and build scalable backend services. Experience with Node.js and Python required.', 'Cairo, Egypt', 'Customer Success', 'hybrid', 'full-time', 'junior', 'internship', 'AED 12K–18K / month', true),
    (innovate_id, 'Mobile Developer (Flutter)', 'mobile-developer-flutter-istanbul', 'Build beautiful mobile apps for our clients. Strong Flutter and design skills required.', 'Istanbul, Turkey', 'R&D', 'remote', 'contract', 'mid-level', 'temporary', 'AED 8K–12K / month', true),
    (innovate_id, 'Operations Associate', 'operations-associate-riyadh', 'Support studio operations and client projects. Strong organizational skills required.', 'Riyadh, Saudi Arabia', 'Customer Success', 'on-site', 'part-time', 'mid-level', 'permanent', 'SAR 10K–18K / month', true),
    (innovate_id, 'Sales Development Representative', 'sales-development-representative-london', 'Generate leads and build relationships with potential clients in the UK market.', 'London, England, United Kingdom', 'Operations', 'remote', 'part-time', 'senior', 'permanent', 'USD 80K–120K / year', true),
    (innovate_id, 'Technical Writer', 'technical-writer-dubai', 'Create documentation for our design systems and tools. Strong writing and design skills required.', 'Dubai, United Arab Emirates', 'Product', 'hybrid', 'part-time', 'senior', 'internship', 'USD 4K–6K / month', true),
    (innovate_id, 'Business Analyst', 'business-analyst-london', 'Analyze client needs and project requirements. Help bridge the gap between clients and our design team.', 'London, England, United Kingdom', 'Analytics', 'hybrid', 'contract', 'mid-level', 'internship', 'AED 12K–18K / month', true),
    (innovate_id, 'Product Designer', 'product-designer-hyderabad', 'Create innovative product designs for R&D projects. Strong creative vision required.', 'Hyderabad, India', 'R&D', 'remote', 'contract', 'junior', 'permanent', 'SAR 10K–18K / month', true),
    (innovate_id, 'UX Researcher', 'ux-researcher-bangalore', 'Lead user research for our design projects. Experience with design research methods required.', 'Bangalore, India', 'Design', 'hybrid', 'part-time', 'junior', 'permanent', 'INR 8L–15L / year', true);

END $$;

-- ============================================
-- VERIFY DATA
-- ============================================
-- Uncomment to verify the data was inserted correctly
-- SELECT name, slug FROM companies;
-- SELECT title, location, work_policy, employment_type, job_type FROM jobs LIMIT 10;
