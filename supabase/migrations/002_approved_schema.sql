-- ============================================================================
-- ArqNTH Designs LLP — Supabase PostgreSQL Schema Migration 002
-- Approved 9-Table Relational Architecture, Hardened RLS & Storage Policies
-- Safe for repeat execution (idempotent DDL, triggers, and policy resets)
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 0. SHARED TRIGGER & SECURITY HELPER FUNCTIONS
-- ============================================================================

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = public, pg_temp
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- ============================================================================
-- 1. ADMIN USERS & AUTHORIZATION
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.admin_users (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL DEFAULT 'admin' CHECK (role IN ('super_admin', 'admin')),
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_admin_users_active
  ON public.admin_users (user_id)
  WHERE is_active = true;

DROP TRIGGER IF EXISTS trg_admin_users_updated_at ON public.admin_users;
CREATE TRIGGER trg_admin_users_updated_at
  BEFORE UPDATE ON public.admin_users
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- Security-definer helper with fixed safe search_path and restricted execution
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users au
    WHERE au.user_id = auth.uid()
      AND au.is_active = true
  );
$$;

REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_admin() TO anon, authenticated;

-- ============================================================================
-- 2. PROJECTS & PROJECT DETAILS
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  location TEXT NOT NULL,
  project_type TEXT NOT NULL,
  year INTEGER NOT NULL CHECK (year >= 1900 AND year <= 2100),
  area TEXT,
  short_description TEXT,
  description TEXT NOT NULL,
  design_approach TEXT,
  cover_image TEXT NOT NULL,
  credits JSONB NOT NULL DEFAULT '{}'::jsonb,
  additional_content JSONB NOT NULL DEFAULT '{}'::jsonb,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  is_published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_projects_published_sort
  ON public.projects (is_published, sort_order ASC, year DESC);

CREATE INDEX IF NOT EXISTS idx_projects_featured
  ON public.projects (is_featured, sort_order ASC)
  WHERE is_published = true AND is_featured = true;

DROP TRIGGER IF EXISTS trg_projects_updated_at ON public.projects;
CREATE TRIGGER trg_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- ============================================================================
-- 3. PROJECT GALLERY IMAGES
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.project_gallery_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id UUID NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  alt_text TEXT,
  title TEXT,
  caption TEXT,
  specimen_ref TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_project_gallery_project_sort
  ON public.project_gallery_images (project_id, sort_order ASC);

DROP TRIGGER IF EXISTS trg_project_gallery_images_updated_at ON public.project_gallery_images;
CREATE TRIGGER trg_project_gallery_images_updated_at
  BEFORE UPDATE ON public.project_gallery_images
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- ============================================================================
-- 4. STUDIO INFORMATION (SINGLETON ENFORCED)
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.studio_info (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  singleton_key BOOLEAN NOT NULL DEFAULT true UNIQUE CHECK (singleton_key = true),
  slug TEXT NOT NULL UNIQUE DEFAULT 'main-studio',
  eyebrow TEXT,
  headline TEXT NOT NULL,
  description TEXT NOT NULL,
  hero_image_url TEXT NOT NULL,
  studio_name TEXT NOT NULL DEFAULT 'ArqNTH Designs LLP',
  address TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  website TEXT,
  principal_name TEXT,
  principal_email TEXT,
  principal_linkedin TEXT,
  map_embed_url TEXT,
  is_published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS trg_studio_info_updated_at ON public.studio_info;
CREATE TRIGGER trg_studio_info_updated_at
  BEFORE UPDATE ON public.studio_info
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- ============================================================================
-- 5. STUDIO IMAGES (ASYMMETRICAL GRID)
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.studio_images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  studio_id UUID NOT NULL REFERENCES public.studio_info(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  alt_text TEXT NOT NULL,
  band INTEGER NOT NULL DEFAULT 1 CHECK (band IN (1, 2)),
  grid_class TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_studio_images_band_sort
  ON public.studio_images (studio_id, band ASC, sort_order ASC)
  WHERE is_published = true;

DROP TRIGGER IF EXISTS trg_studio_images_updated_at ON public.studio_images;
CREATE TRIGGER trg_studio_images_updated_at
  BEFORE UPDATE ON public.studio_images
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- ============================================================================
-- 6. NEWS / JOURNAL ARTICLES
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.news_articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  content TEXT NOT NULL,
  cover_image TEXT NOT NULL,
  published_at_label TEXT NOT NULL,
  category TEXT,
  read_time TEXT,
  citation_ref TEXT,
  is_featured BOOLEAN NOT NULL DEFAULT false,
  is_published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_news_articles_published
  ON public.news_articles (is_published, created_at DESC);

DROP TRIGGER IF EXISTS trg_news_articles_updated_at ON public.news_articles;
CREATE TRIGGER trg_news_articles_updated_at
  BEFORE UPDATE ON public.news_articles
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- ============================================================================
-- 7. TEAM MEMBERS
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.team_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  role TEXT NOT NULL,
  credentials TEXT,
  biography TEXT NOT NULL,
  image_url TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_team_members_published_sort
  ON public.team_members (is_published, sort_order ASC);

DROP TRIGGER IF EXISTS trg_team_members_updated_at ON public.team_members;
CREATE TRIGGER trg_team_members_updated_at
  BEFORE UPDATE ON public.team_members
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- ============================================================================
-- 8. CAREER OPENINGS
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.career_openings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  location TEXT,
  department TEXT,
  commitment TEXT,
  description TEXT NOT NULL,
  application_instructions TEXT NOT NULL,
  responsibilities TEXT[] NOT NULL DEFAULT '{}'::text[],
  qualifications TEXT[] NOT NULL DEFAULT '{}'::text[],
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_open BOOLEAN NOT NULL DEFAULT true,
  is_published BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_career_openings_public
  ON public.career_openings (is_published, is_open, sort_order ASC, created_at DESC);

DROP TRIGGER IF EXISTS trg_career_openings_updated_at ON public.career_openings;
CREATE TRIGGER trg_career_openings_updated_at
  BEFORE UPDATE ON public.career_openings
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- ============================================================================
-- 9. ENQUIRIES & CAREER APPLICATIONS
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL CHECK (char_length(trim(name)) BETWEEN 1 AND 200),
  email TEXT NOT NULL CHECK (
    char_length(trim(email)) <= 320
    AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  ),
  phone TEXT CHECK (phone IS NULL OR char_length(trim(phone)) <= 40),
  portfolio_url TEXT CHECK (
    portfolio_url IS NULL
    OR portfolio_url ~* '^https?://'
  ),
  subject TEXT NOT NULL CHECK (char_length(trim(subject)) BETWEEN 1 AND 300),
  message TEXT NOT NULL CHECK (char_length(trim(message)) BETWEEN 1 AND 5000),
  enquiry_type TEXT NOT NULL DEFAULT 'Commission' CHECK (char_length(trim(enquiry_type)) BETWEEN 1 AND 100),
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'reviewed', 'archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_enquiries_status_created
  ON public.enquiries (status, created_at DESC);

DROP TRIGGER IF EXISTS trg_enquiries_updated_at ON public.enquiries;
CREATE TRIGGER trg_enquiries_updated_at
  BEFORE UPDATE ON public.enquiries
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- ============================================================================
-- 10. ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================================

ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_gallery_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.studio_info ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.studio_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.news_articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.team_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.career_openings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

-- 10.1 admin_users: Only self-read for authenticated admins; zero client write policies
DROP POLICY IF EXISTS "Admins can view own admin record" ON public.admin_users;
CREATE POLICY "Admins can view own admin record"
  ON public.admin_users
  FOR SELECT
  TO authenticated
  USING (user_id = auth.uid());

-- 10.2 projects
DROP POLICY IF EXISTS "Public can read published projects" ON public.projects;
CREATE POLICY "Public can read published projects"
  ON public.projects
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

DROP POLICY IF EXISTS "Admins have full access to projects" ON public.projects;
CREATE POLICY "Admins have full access to projects"
  ON public.projects
  FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- 10.3 project_gallery_images
DROP POLICY IF EXISTS "Public can read published project gallery images" ON public.project_gallery_images;
CREATE POLICY "Public can read published project gallery images"
  ON public.project_gallery_images
  FOR SELECT
  TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.projects p
      WHERE p.id = project_gallery_images.project_id
        AND p.is_published = true
    )
  );

DROP POLICY IF EXISTS "Admins have full access to project gallery images" ON public.project_gallery_images;
CREATE POLICY "Admins have full access to project gallery images"
  ON public.project_gallery_images
  FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- 10.4 studio_info
DROP POLICY IF EXISTS "Public can read published studio info" ON public.studio_info;
CREATE POLICY "Public can read published studio info"
  ON public.studio_info
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

DROP POLICY IF EXISTS "Admins have full access to studio info" ON public.studio_info;
CREATE POLICY "Admins have full access to studio info"
  ON public.studio_info
  FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- 10.5 studio_images
DROP POLICY IF EXISTS "Public can read published studio images" ON public.studio_images;
CREATE POLICY "Public can read published studio images"
  ON public.studio_images
  FOR SELECT
  TO anon, authenticated
  USING (
    is_published = true
    AND EXISTS (
      SELECT 1
      FROM public.studio_info s
      WHERE s.id = studio_images.studio_id
        AND s.is_published = true
    )
  );

DROP POLICY IF EXISTS "Admins have full access to studio images" ON public.studio_images;
CREATE POLICY "Admins have full access to studio images"
  ON public.studio_images
  FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- 10.6 news_articles
DROP POLICY IF EXISTS "Public can read published news articles" ON public.news_articles;
CREATE POLICY "Public can read published news articles"
  ON public.news_articles
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

DROP POLICY IF EXISTS "Admins have full access to news articles" ON public.news_articles;
CREATE POLICY "Admins have full access to news articles"
  ON public.news_articles
  FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- 10.7 team_members
DROP POLICY IF EXISTS "Public can read published team members" ON public.team_members;
CREATE POLICY "Public can read published team members"
  ON public.team_members
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

DROP POLICY IF EXISTS "Admins have full access to team members" ON public.team_members;
CREATE POLICY "Admins have full access to team members"
  ON public.team_members
  FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- 10.8 career_openings (must be both published and open for public visitors)
DROP POLICY IF EXISTS "Public can read published open careers" ON public.career_openings;
CREATE POLICY "Public can read published open careers"
  ON public.career_openings
  FOR SELECT
  TO anon, authenticated
  USING (is_published = true AND is_open = true);

DROP POLICY IF EXISTS "Admins have full access to career openings" ON public.career_openings;
CREATE POLICY "Admins have full access to career openings"
  ON public.career_openings
  FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

-- 10.9 enquiries (public INSERT only with strict field checks; admin read/update/delete)
DROP POLICY IF EXISTS "Public can submit new enquiries" ON public.enquiries;
CREATE POLICY "Public can submit new enquiries"
  ON public.enquiries
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    status = 'new'
    AND char_length(trim(name)) > 0
    AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    AND char_length(trim(subject)) > 0
    AND char_length(trim(message)) > 0
  );

DROP POLICY IF EXISTS "Admins can read enquiries" ON public.enquiries;
CREATE POLICY "Admins can read enquiries"
  ON public.enquiries
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "Admins can update enquiries" ON public.enquiries;
CREATE POLICY "Admins can update enquiries"
  ON public.enquiries
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete enquiries" ON public.enquiries;
CREATE POLICY "Admins can delete enquiries"
  ON public.enquiries
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ============================================================================
-- 11. SUPABASE STORAGE BUCKETS & POLICIES (SEPARATE FROM DATABASE RLS)
-- ============================================================================

INSERT INTO storage.buckets (id, name, public)
VALUES
  ('projects', 'projects', true),
  ('studio', 'studio', true),
  ('news', 'news', true),
  ('team', 'team', true)
ON CONFLICT (id) DO UPDATE SET public = EXCLUDED.public;

DROP POLICY IF EXISTS "Public can view media objects" ON storage.objects;
CREATE POLICY "Public can view media objects"
  ON storage.objects
  FOR SELECT
  TO anon, authenticated
  USING (bucket_id IN ('projects', 'studio', 'news', 'team'));

DROP POLICY IF EXISTS "Admins can upload media objects" ON storage.objects;
CREATE POLICY "Admins can upload media objects"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id IN ('projects', 'studio', 'news', 'team')
    AND public.is_admin()
  );

DROP POLICY IF EXISTS "Admins can update media objects" ON storage.objects;
CREATE POLICY "Admins can update media objects"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (
    bucket_id IN ('projects', 'studio', 'news', 'team')
    AND public.is_admin()
  )
  WITH CHECK (
    bucket_id IN ('projects', 'studio', 'news', 'team')
    AND public.is_admin()
  );

DROP POLICY IF EXISTS "Admins can delete media objects" ON storage.objects;
CREATE POLICY "Admins can delete media objects"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (
    bucket_id IN ('projects', 'studio', 'news', 'team')
    AND public.is_admin()
  );
