-- ============================================================================
-- ArqNTH Designs LLP — Migration 004: Career Applications & Private Resume Bucket
-- Safe for repeat execution (idempotent DDL, grants, triggers, RLS, and Storage).
-- ============================================================================

-- 1. CAREER APPLICATIONS TABLE
CREATE TABLE IF NOT EXISTS public.career_applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  applicant_name TEXT NOT NULL CHECK (char_length(trim(applicant_name)) BETWEEN 1 AND 200),
  email TEXT NOT NULL CHECK (
    char_length(trim(email)) <= 320
    AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  ),
  phone TEXT CHECK (phone IS NULL OR char_length(trim(phone)) <= 40),
  position TEXT CHECK (position IS NULL OR char_length(trim(position)) <= 200),
  portfolio_url TEXT NOT NULL CHECK (
    char_length(trim(portfolio_url)) <= 2000
    AND portfolio_url ~* '^https?://'
  ),
  resume_path TEXT,
  cover_letter TEXT CHECK (cover_letter IS NULL OR char_length(trim(cover_letter)) <= 5000),
  admin_notes TEXT CHECK (admin_notes IS NULL OR char_length(admin_notes) <= 5000),
  status TEXT NOT NULL DEFAULT 'new' CHECK (
    status IN ('new', 'reviewing', 'shortlisted', 'rejected', 'hired')
  ),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_career_applications_status_created
  ON public.career_applications (status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_career_applications_email
  ON public.career_applications (lower(email), created_at DESC);

DROP TRIGGER IF EXISTS trg_career_applications_updated_at ON public.career_applications;
CREATE TRIGGER trg_career_applications_updated_at
  BEFORE UPDATE ON public.career_applications
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- 2. EXPLICIT TABLE PRIVILEGES & ROW LEVEL SECURITY
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT INSERT ON TABLE public.career_applications TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON TABLE public.career_applications TO authenticated;

ALTER TABLE public.career_applications ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Public can submit new career applications" ON public.career_applications;
CREATE POLICY "Public can submit new career applications"
  ON public.career_applications
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    status = 'new'
    AND admin_notes IS NULL
    AND resume_path IS NULL
    AND char_length(trim(applicant_name)) BETWEEN 1 AND 200
    AND char_length(trim(email)) <= 320
    AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
    AND char_length(trim(portfolio_url)) <= 2000
    AND portfolio_url ~* '^https?://'
    AND (phone IS NULL OR char_length(trim(phone)) <= 40)
    AND (position IS NULL OR char_length(trim(position)) <= 200)
    AND (cover_letter IS NULL OR char_length(trim(cover_letter)) <= 5000)
  );

DROP POLICY IF EXISTS "Admins can read career applications" ON public.career_applications;
CREATE POLICY "Admins can read career applications"
  ON public.career_applications
  FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "Admins can update career applications" ON public.career_applications;
CREATE POLICY "Admins can update career applications"
  ON public.career_applications
  FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "Admins can delete career applications" ON public.career_applications;
CREATE POLICY "Admins can delete career applications"
  ON public.career_applications
  FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- 3. PRIVATE STORAGE BUCKET FOR RESUMES (PDF ONLY, 10 MB MAX, ADMIN-ONLY ACCESS)
DO $$
DECLARE
  v_bucket_public BOOLEAN;
BEGIN
  SELECT public INTO v_bucket_public
  FROM storage.buckets
  WHERE id = 'career-applications';

  IF v_bucket_public IS TRUE THEN
    RAISE EXCEPTION
      'Migration aborted: existing storage bucket "career-applications" is public (expected private: public = false).';
  END IF;
END $$;

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'career-applications',
  'career-applications',
  false,
  10485760,
  ARRAY['application/pdf']
)
ON CONFLICT (id) DO UPDATE
SET
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

DROP POLICY IF EXISTS "Admins can read career application resumes" ON storage.objects;
CREATE POLICY "Admins can read career application resumes"
  ON storage.objects
  FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'career-applications'
    AND public.is_admin()
  );

DROP POLICY IF EXISTS "Admins can upload career application resumes" ON storage.objects;
CREATE POLICY "Admins can upload career application resumes"
  ON storage.objects
  FOR INSERT
  TO authenticated
  WITH CHECK (
    bucket_id = 'career-applications'
    AND public.is_admin()
  );

DROP POLICY IF EXISTS "Admins can update career application resumes" ON storage.objects;
CREATE POLICY "Admins can update career application resumes"
  ON storage.objects
  FOR UPDATE
  TO authenticated
  USING (
    bucket_id = 'career-applications'
    AND public.is_admin()
  )
  WITH CHECK (
    bucket_id = 'career-applications'
    AND public.is_admin()
  );

DROP POLICY IF EXISTS "Admins can delete career application resumes" ON storage.objects;
CREATE POLICY "Admins can delete career application resumes"
  ON storage.objects
  FOR DELETE
  TO authenticated
  USING (
    bucket_id = 'career-applications'
    AND public.is_admin()
  );
