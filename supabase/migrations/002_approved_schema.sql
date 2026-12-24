-- ============================================================================
-- ArqNTH Designs LLP — Supabase PostgreSQL Schema Migration 002
-- Upgrades 001_initial_schema.sql safely (no data loss) & creates the
-- approved 9-table relational architecture, hardened RLS, and Storage policies.
-- Safe for repeat execution (idempotent DDL, guards, triggers, and policies).
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================================
-- 0. SHARED TRIGGER FUNCTION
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

-- Security-definer helper: fixed safe search_path, active-only check, restricted execute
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
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

-- ============================================================================
-- 2. PROJECTS & PROJECT DETAILS (Upgrades 001 `public.projects` safely)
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

-- Explicit upgrade for databases where 001_initial_schema.sql already created `projects`
ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS is_featured BOOLEAN NOT NULL DEFAULT false;

ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS created_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

ALTER TABLE public.projects
  ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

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
-- 9. ENQUIRIES & CAREER APPLICATIONS (Upgrades 001 `public.enquiries` safely)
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

-- Explicit upgrade for databases where 001_initial_schema.sql already created `enquiries`
ALTER TABLE public.enquiries ADD COLUMN IF NOT EXISTS phone TEXT;
ALTER TABLE public.enquiries ADD COLUMN IF NOT EXISTS portfolio_url TEXT;
ALTER TABLE public.enquiries ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'new';
ALTER TABLE public.enquiries ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW();

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conrelid = 'public.enquiries'::regclass
      AND conname = 'enquiries_status_check'
  ) THEN
    ALTER TABLE public.enquiries
      ADD CONSTRAINT enquiries_status_check CHECK (status IN ('new', 'reviewed', 'archived'));
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conrelid = 'public.enquiries'::regclass
      AND conname = 'enquiries_phone_len_check'
  ) THEN
    ALTER TABLE public.enquiries
      ADD CONSTRAINT enquiries_phone_len_check CHECK (phone IS NULL OR char_length(trim(phone)) <= 40);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conrelid = 'public.enquiries'::regclass
      AND conname = 'enquiries_portfolio_url_check'
  ) THEN
    ALTER TABLE public.enquiries
      ADD CONSTRAINT enquiries_portfolio_url_check CHECK (portfolio_url IS NULL OR portfolio_url ~* '^https?://');
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_enquiries_status_created
  ON public.enquiries (status, created_at DESC);

DROP TRIGGER IF EXISTS trg_enquiries_updated_at ON public.enquiries;
CREATE TRIGGER trg_enquiries_updated_at
  BEFORE UPDATE ON public.enquiries
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- ============================================================================
-- 10. ROW LEVEL SECURITY (RLS) POLICIES & LEGACY 001 POLICY CLEANUP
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

-- Drop legacy 001 policies on `projects` and `enquiries` so permissive rules cannot remain
DROP POLICY IF EXISTS "Allow public read published projects" ON public.projects;
DROP POLICY IF EXISTS "Admin full access projects" ON public.projects;
DROP POLICY IF EXISTS "Allow public insert enquiries" ON public.enquiries;
DROP POLICY IF EXISTS "Admin full access enquiries" ON public.enquiries;

-- Lock down legacy 001 tables if they exist (`news`, `studio`, `team`, `careers`) without deleting data
DO $$
BEGIN
  IF to_regclass('public.news') IS NOT NULL THEN
    EXECUTE 'DROP POLICY IF EXISTS "Admin full access news" ON public.news';
    EXECUTE 'CREATE POLICY "Admin full access news" ON public.news FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin())';
  END IF;

  IF to_regclass('public.studio') IS NOT NULL THEN
    EXECUTE 'DROP POLICY IF EXISTS "Admin full access studio" ON public.studio';
    EXECUTE 'CREATE POLICY "Admin full access studio" ON public.studio FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin())';
  END IF;

  IF to_regclass('public.team') IS NOT NULL THEN
    EXECUTE 'DROP POLICY IF EXISTS "Admin full access team" ON public.team';
    EXECUTE 'CREATE POLICY "Admin full access team" ON public.team FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin())';
  END IF;

  IF to_regclass('public.careers') IS NOT NULL THEN
    EXECUTE 'DROP POLICY IF EXISTS "Admin full access careers" ON public.careers';
    EXECUTE 'CREATE POLICY "Admin full access careers" ON public.careers FOR ALL TO authenticated USING (public.is_admin()) WITH CHECK (public.is_admin())';
  END IF;
END $$;

-- 10.1 admin_users: Self-read only; zero client INSERT/UPDATE/DELETE policies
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
    AND char_length(trim(name)) BETWEEN 1 AND 200
    AND char_length(trim(email)) <= 320
    AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    AND (phone IS NULL OR char_length(trim(phone)) <= 40)
    AND (portfolio_url IS NULL OR portfolio_url ~* '^https?://')
    AND char_length(trim(subject)) BETWEEN 1 AND 300
    AND char_length(trim(message)) BETWEEN 1 AND 5000
    AND char_length(trim(enquiry_type)) BETWEEN 1 AND 100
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
-- 11. SUPABASE STORAGE BUCKETS & POLICIES (PUBLIC ASSETS VS PRIVATE DRAFTS)
-- ============================================================================
-- IMPORTANT MEDIA WORKFLOW RULE:
--   * Public buckets (`projects`, `studio`, `news`, `team`) are for PUBLISHED
--     website assets only.
--   * UNPUBLISHED / DRAFT images MUST be uploaded to the private `drafts` bucket
--     (never to public buckets) and moved to a public bucket only upon publish.

-- Fail safely if a `drafts` bucket already exists with public visibility
DO $$
DECLARE
  v_drafts_public BOOLEAN;
BEGIN
  SELECT public INTO v_drafts_public
  FROM storage.buckets
  WHERE id = 'drafts';

  IF v_drafts_public IS TRUE THEN
    RAISE EXCEPTION
      'Migration aborted: existing storage bucket "drafts" is public (expected private: public = false). Verify and switch it to private manually before re-running.';
  END IF;
END $$;

-- Create missing buckets and enforce 10 MB + image MIME restrictions on all five
-- buckets WITHOUT modifying existing bucket visibility (`public` is not updated)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  ('projects', 'projects', true, 10485760, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif']),
  ('studio', 'studio', true, 10485760, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif']),
  ('news', 'news', true, 10485760, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif']),
  ('team', 'team', true, 10485760, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif']),
  ('drafts', 'drafts', false, 10485760, ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/avif'])
ON CONFLICT (id) DO UPDATE
SET
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- Clean up any older storage policies before creating scoped policies
DROP POLICY IF EXISTS "Public can view media objects" ON storage.objects;
DROP POLICY IF EXISTS "Public can view published media objects" ON storage.objects;
DROP POLICY IF EXISTS "Admins can view draft media objects" ON storage.objects;
DROP POLICY IF EXISTS "Admins can upload media objects" ON storage.objects;
DROP POLICY IF EXISTS "Admins can update media objects" ON storage.objects;
DROP POLICY IF EXISTS "Admins can delete media objects" ON storage.objects;

-- Public read ONLY on published-asset buckets (never `drafts`)
CREATE POLICY "Public can view published media objects"
  ON storage.objects
  FOR SELECT
  TO anon, authenticated
  USING (bucket_id IN ('projects', 'studio', 'news', 'team'));

-- Admin-only read on private `drafts` bucket
CREATE POLICY "Admins can view draft media objects"
  ON storage.objects
  FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'drafts'
    AND public.is_admin()
  );

-- Admin-only upload, replace, and delete across all media buckets
CREATE POLICY "Admins can upload media objects"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id IN ('projects', 'studio', 'news', 'team', 'drafts')
    AND public.is_admin()
  );

CREATE POLICY "Admins can update media objects"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (
    bucket_id IN ('projects', 'studio', 'news', 'team', 'drafts')
    AND public.is_admin()
  )
  WITH CHECK (
    bucket_id IN ('projects', 'studio', 'news', 'team', 'drafts')
    AND public.is_admin()
  );

CREATE POLICY "Admins can delete media objects"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (
    bucket_id IN ('projects', 'studio', 'news', 'team', 'drafts')
    AND public.is_admin()
  );
