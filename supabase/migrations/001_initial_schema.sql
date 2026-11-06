-- ArqNTH Designs LLP — Supabase Database Architecture
-- Schema Migration 001: Initial Schema & Row Level Security

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

--------------------------------------------------------------------------------
-- 1. PROJECTS TABLE
--------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  location TEXT NOT NULL,
  project_type TEXT NOT NULL,
  year INTEGER NOT NULL,
  area TEXT,
  short_description TEXT,
  description TEXT NOT NULL,
  design_approach TEXT,
  credits JSONB DEFAULT '{}'::jsonb,
  cover_image TEXT NOT NULL,
  gallery_images JSONB DEFAULT '[]'::jsonb,
  additional_content JSONB DEFAULT '{}'::jsonb,
  sort_order INTEGER DEFAULT 0,
  is_published BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_projects_slug ON public.projects(slug);
CREATE INDEX IF NOT EXISTS idx_projects_published ON public.projects(is_published, sort_order);

--------------------------------------------------------------------------------
-- 2. NEWS TABLE
--------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.news (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  summary TEXT NOT NULL,
  content TEXT NOT NULL,
  cover_image TEXT NOT NULL,
  category TEXT DEFAULT 'Monograph',
  read_time TEXT DEFAULT '05 Min Read',
  citation_ref TEXT,
  is_featured BOOLEAN DEFAULT false,
  published_at TEXT DEFAULT TO_CHAR(NOW(), 'Month YYYY'),
  is_published BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_news_slug ON public.news(slug);
CREATE INDEX IF NOT EXISTS idx_news_published ON public.news(is_published, created_at DESC);

--------------------------------------------------------------------------------
-- 3. STUDIO SECTIONS TABLE
--------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.studio (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  section_key TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  content JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

--------------------------------------------------------------------------------
-- 4. TEAM TABLE
--------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.team (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  credentials TEXT,
  biography TEXT NOT NULL,
  image_url TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0,
  is_published BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

--------------------------------------------------------------------------------
-- 5. CAREERS TABLE
--------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.careers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  location TEXT DEFAULT 'New Delhi Atelier',
  department TEXT,
  commitment TEXT,
  description TEXT NOT NULL,
  application_instructions TEXT NOT NULL,
  responsibilities JSONB DEFAULT '[]'::jsonb,
  qualifications JSONB DEFAULT '[]'::jsonb,
  is_open BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

--------------------------------------------------------------------------------
-- 6. ENQUIRIES TABLE
--------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.enquiries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  enquiry_type TEXT DEFAULT 'Commission',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_enquiries_created ON public.enquiries(created_at DESC);

--------------------------------------------------------------------------------
-- 7. ROW LEVEL SECURITY (RLS) POLICIES
--------------------------------------------------------------------------------
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.news ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.studio ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.careers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

-- Public Read Policies
CREATE POLICY "Allow public read published projects"
  ON public.projects FOR SELECT
  USING (is_published = true);

CREATE POLICY "Allow public read published news"
  ON public.news FOR SELECT
  USING (is_published = true);

CREATE POLICY "Allow public read studio content"
  ON public.studio FOR SELECT
  USING (true);

CREATE POLICY "Allow public read published team"
  ON public.team FOR SELECT
  USING (is_published = true);

CREATE POLICY "Allow public read open careers"
  ON public.careers FOR SELECT
  USING (is_open = true);

-- Public Enquiry Insertion (Write only, no read)
CREATE POLICY "Allow public insert enquiries"
  ON public.enquiries FOR INSERT
  WITH CHECK (true);

-- Authenticated Admin Policies (Full access for authenticated users)
CREATE POLICY "Admin full access projects"
  ON public.projects FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Admin full access news"
  ON public.news FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Admin full access studio"
  ON public.studio FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Admin full access team"
  ON public.team FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Admin full access careers"
  ON public.careers FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Admin full access enquiries"
  ON public.enquiries FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

--------------------------------------------------------------------------------
-- 8. STORAGE BUCKETS (Run in Supabase Dashboard SQL)
--------------------------------------------------------------------------------
-- INSERT INTO storage.buckets (id, name, public) VALUES ('project-images', 'project-images', true) ON CONFLICT DO NOTHING;
-- INSERT INTO storage.buckets (id, name, public) VALUES ('news-images', 'news-images', true) ON CONFLICT DO NOTHING;
-- INSERT INTO storage.buckets (id, name, public) VALUES ('studio-images', 'studio-images', true) ON CONFLICT DO NOTHING;
-- INSERT INTO storage.buckets (id, name, public) VALUES ('team-images', 'team-images', true) ON CONFLICT DO NOTHING;

