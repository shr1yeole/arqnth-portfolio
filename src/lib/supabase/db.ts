import { Project, NewsArticle, TeamMember, CareerOpening, Enquiry } from "@/types";
import { INITIAL_PROJECTS, INITIAL_NEWS, INITIAL_TEAM, INITIAL_CAREERS } from "@/lib/data/initialData";
import { createServerSupabaseClient, createServiceRoleClient } from "./server";

export async function getProjects(): Promise<Project[]> {
  try {
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      const supabase = await createServerSupabaseClient();
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("is_published", true)
        .order("sort_order", { ascending: true });

      if (!error && data && data.length > 0) {
        return data as Project[];
      }
    }
  } catch (err) {
    console.warn("Supabase fetch projects error, fallback to seed:", err);
  }
  return INITIAL_PROJECTS.filter((p) => p.is_published);
}

export async function getAllProjectsAdmin(): Promise<Project[]> {
  try {
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      const supabase = await createServerSupabaseClient();
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("sort_order", { ascending: true });

      if (!error && data && data.length > 0) {
        return data as Project[];
      }
    }
  } catch (err) {
    console.warn("Supabase fetch all projects error:", err);
  }
  return INITIAL_PROJECTS;
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  try {
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      const supabase = await createServerSupabaseClient();
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .eq("slug", slug)
        .eq("is_published", true)
        .single();

      if (!error && data) {
        return data as Project;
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
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      const supabase = await createServerSupabaseClient();
      const { data, error } = await supabase
        .from("news")
        .select("*")
        .eq("is_published", true)
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        return data as NewsArticle[];
      }
    }
  } catch (err) {
    console.warn("Supabase fetch news error, fallback to seed:", err);
  }
  return INITIAL_NEWS.filter((n) => n.is_published);
}

export async function getNewsBySlug(slug: string): Promise<NewsArticle | null> {
  try {
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      const supabase = await createServerSupabaseClient();
      const { data, error } = await supabase
        .from("news")
        .select("*")
        .eq("slug", slug)
        .eq("is_published", true)
        .single();

      if (!error && data) {
        return data as NewsArticle;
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
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      const supabase = await createServerSupabaseClient();
      const { data, error } = await supabase
        .from("team")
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
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
      const supabase = await createServerSupabaseClient();
      const { data, error } = await supabase
        .from("careers")
        .select("*")
        .eq("is_open", true)
        .order("created_at", { ascending: false });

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
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)) {
      const supabase = createServiceRoleClient();
      const { error } = await supabase
        .from("enquiries")
        .insert([
          {
            name: enquiry.name,
            email: enquiry.email,
            subject: enquiry.subject,
            message: enquiry.message,
            enquiry_type: enquiry.enquiry_type,
            created_at: new Date().toISOString(),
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
  } catch (err: any) {
    console.error("Enquiry submission error:", err);
    return { success: false, error: err.message || "Failed to record inquiry" };
  }
}

