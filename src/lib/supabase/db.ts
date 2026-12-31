import { Project, NewsArticle, TeamMember, CareerOpening, Enquiry, StudioImageItem, StudioInfo } from "@/types";
import { INITIAL_PROJECTS, INITIAL_NEWS, INITIAL_TEAM, INITIAL_CAREERS } from "@/lib/data/initialData";
import { INITIAL_STUDIO_IMAGES } from "@/lib/data/studioSeed";
import { createClient } from "./server";
import { resolveAdminPreviewUrl } from "./storage-helpers";

function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  );
}

interface GalleryPlateRow {
  id?: string;
  image_url: string;
  alt_text?: string | null;
  title?: string | null;
  caption?: string | null;
  specimen_ref?: string | null;
  sort_order?: number;
}

function mapProjectRow(row: Record<string, unknown>): Project {
  const plates = Array.isArray(row.project_gallery_images)
    ? [...(row.project_gallery_images as GalleryPlateRow[])]
        .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
        .map((g, idx) => ({
          id: g.id,
          url: g.image_url,
          alt_text: g.alt_text ?? undefined,
          title: g.title ?? undefined,
          caption: g.caption ?? undefined,
          specimen_ref: g.specimen_ref ?? undefined,
          sort_order: g.sort_order ?? idx,
        }))
    : [];

  return {
    id: String(row.id),
    title: String(row.title),
    slug: String(row.slug),
    location: String(row.location),
    project_type: String(row.project_type),
    year: Number(row.year),
    area: (row.area as string | null) ?? undefined,
    short_description: (row.short_description as string | null) ?? undefined,
    description: String(row.description),
    design_approach: (row.design_approach as string | null) ?? undefined,
    credits: (row.credits as Project["credits"]) ?? undefined,
    cover_image: String(row.cover_image),
    gallery_images: plates,
    additional_content: (row.additional_content as Project["additional_content"]) ?? undefined,
    sort_order: Number(row.sort_order ?? 0),
    is_featured: Boolean(row.is_featured),
    is_published: Boolean(row.is_published),
    created_at: (row.created_at as string | undefined) ?? undefined,
    updated_at: (row.updated_at as string | undefined) ?? undefined,
  };
}

function mapNewsRow(row: Record<string, unknown>): NewsArticle {
  return {
    id: String(row.id),
    title: String(row.title),
    slug: String(row.slug),
    summary: String(row.summary),
    content: String(row.content),
    cover_image: String(row.cover_image),
    published_at: String(row.published_at_label ?? row.published_at ?? ""),
    category: (row.category as string | null) ?? undefined,
    read_time: (row.read_time as string | null) ?? undefined,
    citation_ref: (row.citation_ref as string | null) ?? undefined,
    is_featured: Boolean(row.is_featured),
    is_published: Boolean(row.is_published),
    created_at: (row.created_at as string | undefined) ?? undefined,
    updated_at: (row.updated_at as string | undefined) ?? undefined,
  };
}

export async function getProjects(): Promise<Project[]> {
  try {
    if (isSupabaseConfigured()) {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("projects")
        .select("*, project_gallery_images(image_url, alt_text, title, caption, specimen_ref, sort_order)")
        .eq("is_published", true)
        .order("sort_order", { ascending: true });

      if (!error && data && data.length > 0) {
        return data.map((row) => mapProjectRow(row as Record<string, unknown>));
      }
    }
  } catch (err) {
    console.warn("Supabase fetch projects error, fallback to seed:", err);
  }
  return INITIAL_PROJECTS.filter((p) => p.is_published);
}

export async function getAllProjectsAdmin(): Promise<Project[]> {
  if (!isSupabaseConfigured()) {
    return INITIAL_PROJECTS;
  }
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("projects")
    .select("*, project_gallery_images(id, image_url, alt_text, title, caption, specimen_ref, sort_order)")
    .order("sort_order", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  const mapped = (data ?? []).map((row) => mapProjectRow(row as Record<string, unknown>));
  return Promise.all(
    mapped.map(async (project) => ({
      ...project,
      cover_preview_url: await resolveAdminPreviewUrl(supabase, project.cover_image),
      gallery_images: await Promise.all(
        project.gallery_images.map(async (g) => ({
          ...g,
          preview_url: await resolveAdminPreviewUrl(supabase, g.url),
        }))
      ),
    }))
  );
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  try {
    if (isSupabaseConfigured()) {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("projects")
        .select("*, project_gallery_images(image_url, alt_text, title, caption, specimen_ref, sort_order)")
        .eq("slug", slug)
        .eq("is_published", true)
        .single();

      if (!error && data) {
        return mapProjectRow(data as Record<string, unknown>);
      }
    }
  } catch (err) {
    console.warn("Supabase fetch project by slug error, fallback to seed:", err);
  }
  const found = INITIAL_PROJECTS.find((p) => p.slug === slug);
  return found || null;
}

export async function getNews(): Promise<NewsArticle[]> {
  try {
    if (isSupabaseConfigured()) {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("news_articles")
        .select("*")
        .eq("is_published", true)
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        return data.map((row) => mapNewsRow(row as Record<string, unknown>));
      }
    }
  } catch (err) {
    console.warn("Supabase fetch news error, fallback to seed:", err);
  }
  return INITIAL_NEWS.filter((n) => n.is_published);
}

export async function getAllNewsAdmin(): Promise<NewsArticle[]> {
  if (!isSupabaseConfigured()) {
    return INITIAL_NEWS;
  }
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("news_articles")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }
  return (data ?? []).map((row) => mapNewsRow(row as Record<string, unknown>));
}

export async function getNewsBySlug(slug: string): Promise<NewsArticle | null> {
  try {
    if (isSupabaseConfigured()) {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("news_articles")
        .select("*")
        .eq("slug", slug)
        .eq("is_published", true)
        .single();

      if (!error && data) {
        return mapNewsRow(data as Record<string, unknown>);
      }
    }
  } catch (err) {
    console.warn("Supabase fetch news by slug error, fallback to seed:", err);
  }
  const found = INITIAL_NEWS.find((n) => n.slug === slug);
  return found || null;
}

export async function getTeam(): Promise<TeamMember[]> {
  try {
    if (isSupabaseConfigured()) {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("team_members")
        .select("*")
        .eq("is_published", true)
        .order("sort_order", { ascending: true });

      if (!error && data && data.length > 0) {
        return data as TeamMember[];
      }
    }
  } catch (err) {
    console.warn("Supabase fetch team error, fallback to seed:", err);
  }
  return INITIAL_TEAM.filter((t) => t.is_published);
}

export async function getCareers(): Promise<CareerOpening[]> {
  try {
    if (isSupabaseConfigured()) {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("career_openings")
        .select("*")
        .eq("is_published", true)
        .eq("is_open", true)
        .order("sort_order", { ascending: true });

      if (!error && data && data.length > 0) {
        return data as CareerOpening[];
      }
    }
  } catch (err) {
    console.warn("Supabase fetch careers error, fallback to seed:", err);
  }
  return INITIAL_CAREERS.filter((c) => c.is_open);
}

export async function recordEnquiry(enquiry: Enquiry): Promise<{ success: boolean; error?: string }> {
  try {
    if (isSupabaseConfigured()) {
      // Uses the SSR server client with RLS rather than bypassing RLS with a service-role key.
      // Public inserts rely on a restricted INSERT RLS policy on the `enquiries` table.
      // Administrative fields (e.g. `status`) are never accepted from callers.
      const supabase = await createClient();
      const { error } = await supabase
        .from("enquiries")
        .insert([
          {
            name: enquiry.name,
            email: enquiry.email,
            phone: enquiry.phone ?? null,
            portfolio_url: enquiry.portfolio_url ?? null,
            subject: enquiry.subject,
            message: enquiry.message,
            enquiry_type: enquiry.enquiry_type,
            status: "new",
          },
        ]);

      if (error) {
        console.error("Supabase insert enquiry error:", error);
        return { success: false, error: error.message };
      }
      return { success: true };
    }
    // Simulation for dev without configured Supabase
    console.log("[DEV ENQUIRY RECORDED]:", enquiry);
    return { success: true };
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to record inquiry";
    console.error("Enquiry submission error:", err);
    return { success: false, error: message };
  }
}

export async function getPublishedStudioImages(): Promise<StudioImageItem[]> {
  try {
    if (isSupabaseConfigured()) {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("studio_images")
        .select("*")
        .eq("is_published", true)
        .order("band", { ascending: true })
        .order("sort_order", { ascending: true });

      if (!error && data && data.length > 0) {
        return data as StudioImageItem[];
      }
    }
  } catch (err) {
    console.warn("Supabase fetch studio_images error, fallback to seed:", err);
  }

  return INITIAL_STUDIO_IMAGES.map((img, idx) => ({
    id: `seed-studio-${idx + 1}`,
    studio_id: "seed-studio",
    ...img,
  }));
}

export async function getAllStudioImagesAdmin(): Promise<StudioImageItem[]> {
  if (!isSupabaseConfigured()) {
    return [];
  }
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("studio_images")
    .select("*")
    .order("band", { ascending: true })
    .order("sort_order", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  const rows = (data ?? []) as StudioImageItem[];
  return Promise.all(
    rows.map(async (item) => ({
      ...item,
      preview_url: await resolveAdminPreviewUrl(supabase, item.image_url),
    }))
  );
}

export const DEFAULT_STUDIO_INFO: StudioInfo = {
  id: "seed-studio-info",
  eyebrow: "About the Studio",
  headline: "Architecture Beyond Boundaries",
  description:
    "ArqNTH Designs is an architecture and urban design practice founded by Nirupam Kadam. The studio explores the relationship between the built environment, architecture, landscape, infrastructure, and the city, creating thoughtful spaces that respond to people and their surroundings.",
  hero_image_url: "/images/studio/studio-hero.jpg",
  is_published: true,
};

export async function getPublishedStudioInfo(): Promise<StudioInfo> {
  try {
    if (isSupabaseConfigured()) {
      const supabase = await createClient();
      const { data, error } = await supabase
        .from("studio_info")
        .select("id, eyebrow, headline, description, hero_image_url, is_published")
        .eq("is_published", true)
        .limit(1)
        .maybeSingle();

      if (!error && data) {
        return data as StudioInfo;
      }
    }
  } catch (err) {
    console.warn("Supabase fetch studio_info error, fallback to default:", err);
  }
  return DEFAULT_STUDIO_INFO;
}

export async function getStudioInfoAdmin(): Promise<StudioInfo> {
  if (!isSupabaseConfigured()) {
    return DEFAULT_STUDIO_INFO;
  }
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("studio_info")
    .select("id, eyebrow, headline, description, hero_image_url, is_published")
    .limit(1)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  if (!data) {
    return DEFAULT_STUDIO_INFO;
  }

  return {
    ...(data as StudioInfo),
    hero_preview_url: await resolveAdminPreviewUrl(supabase, String(data.hero_image_url)),
  };
}
