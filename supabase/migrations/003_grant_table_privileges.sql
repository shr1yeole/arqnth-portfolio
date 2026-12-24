-- ============================================================================
-- ArqNTH Designs LLP — Migration 003: Explicit Table Privileges for RLS
-- Fixes PostgreSQL `permission denied for table ...` (42501) while keeping
-- all Row-Level Security (RLS) policies strictly enforced.
-- Safe for repeat execution.
-- ============================================================================

GRANT USAGE ON SCHEMA public TO anon, authenticated;

-- Public-readable + admin-managed tables (RLS restricts public to published rows
-- and restricts all writes to `public.is_admin()`).
GRANT SELECT ON TABLE
  public.projects,
  public.project_gallery_images,
  public.studio_info,
  public.studio_images,
  public.news_articles,
  public.team_members,
  public.career_openings
TO anon, authenticated;

GRANT INSERT, UPDATE, DELETE ON TABLE
  public.projects,
  public.project_gallery_images,
  public.studio_info,
  public.studio_images,
  public.news_articles,
  public.team_members,
  public.career_openings
TO authenticated;

-- Enquiries: public INSERT only; authenticated admins SELECT/UPDATE/DELETE via RLS
GRANT INSERT ON TABLE public.enquiries TO anon, authenticated;
GRANT SELECT, UPDATE, DELETE ON TABLE public.enquiries TO authenticated;

-- Admin users: authenticated users may only SELECT their own row via RLS; zero write grants
GRANT SELECT ON TABLE public.admin_users TO authenticated;
