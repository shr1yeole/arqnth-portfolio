import { NextResponse } from "next/server";
import type { SupabaseClient } from "@supabase/supabase-js";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import {
  promoteDraftImageToProjects,
  removeStorageLocations,
} from "@/lib/supabase/storage-helpers";

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function ensureUniqueSlug(supabase: SupabaseClient, baseSlug: string): Promise<string> {
  const clean = slugify(baseSlug) || `project-${Date.now()}`;
  let candidate = clean;
  let suffix = 2;

  while (true) {
    const { data } = await supabase
      .from("projects")
      .select("id")
      .eq("slug", candidate)
      .maybeSingle();

    if (!data) return candidate;
    candidate = `${clean}-${suffix}`;
    suffix += 1;
  }
}

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { data, error } = await auth.session.supabase
    .from("projects")
    .select("*, project_gallery_images(*)")
    .order("sort_order", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ projects: data ?? [] });
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const supabase = auth.session.supabase;

  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
    }

    const raw = body as Record<string, unknown>;
    const title = typeof raw.title === "string" ? raw.title.trim() : "";
    const slugInput = typeof raw.slug === "string" ? raw.slug.trim() : "";
    const location = typeof raw.location === "string" ? raw.location.trim() : "";
    const project_type = typeof raw.project_type === "string" ? raw.project_type.trim() : "";
    const year = Number(raw.year);
    const description = typeof raw.description === "string" ? raw.description.trim() : "";
    let cover_image = typeof raw.cover_image === "string" ? raw.cover_image.trim() : "";
    const is_published = Boolean(raw.is_published);

    if (!title || !location || !project_type || !description || !cover_image || Number.isNaN(year)) {
      return NextResponse.json(
        { error: "Title, location, typology, year, description, and cover image are required." },
        { status: 400 }
      );
    }

    const slug = await ensureUniqueSlug(supabase, slugInput || title);

    const draftPathsToCleanup: string[] = [];
    if (is_published && cover_image.startsWith("drafts/")) {
      const promoted = await promoteDraftImageToProjects(supabase, cover_image);
      cover_image = promoted.url;
      if (promoted.oldDraftPath) draftPathsToCleanup.push(promoted.oldDraftPath);
    }

    const galleryInput = Array.isArray(raw.gallery_images) ? raw.gallery_images : [];
    const preparedGallery: Array<{
      url: string;
      alt_text: string | null;
      title: string | null;
      caption: string | null;
      specimen_ref: string | null;
      sort_order: number;
    }> = [];

    for (let idx = 0; idx < galleryInput.length; idx++) {
      const item = galleryInput[idx];
      if (!item || typeof item !== "object") continue;
      const g = item as Record<string, unknown>;
      let url = typeof g.url === "string" ? g.url.trim() : "";
      if (!url) continue;

      if (is_published && url.startsWith("drafts/")) {
        const promoted = await promoteDraftImageToProjects(supabase, url);
        url = promoted.url;
        if (promoted.oldDraftPath) draftPathsToCleanup.push(promoted.oldDraftPath);
      }

      preparedGallery.push({
        url,
        alt_text: typeof g.alt_text === "string" && g.alt_text.trim() ? g.alt_text.trim() : null,
        title: typeof g.title === "string" && g.title.trim() ? g.title.trim() : null,
        caption: typeof g.caption === "string" && g.caption.trim() ? g.caption.trim() : null,
        specimen_ref:
          typeof g.specimen_ref === "string" && g.specimen_ref.trim() ? g.specimen_ref.trim() : null,
        sort_order: idx,
      });
    }

    const payload = {
      title,
      slug,
      location,
      project_type,
      year,
      area: typeof raw.area === "string" && raw.area.trim() ? raw.area.trim() : null,
      short_description:
        typeof raw.short_description === "string" && raw.short_description.trim()
          ? raw.short_description.trim()
          : null,
      description,
      design_approach:
        typeof raw.design_approach === "string" && raw.design_approach.trim()
          ? raw.design_approach.trim()
          : null,
      cover_image,
      credits: raw.credits && typeof raw.credits === "object" ? raw.credits : {},
      additional_content:
        raw.additional_content && typeof raw.additional_content === "object"
          ? raw.additional_content
          : {},
      sort_order: Number.isFinite(Number(raw.sort_order)) ? Number(raw.sort_order) : 0,
      is_featured: Boolean(raw.is_featured),
      is_published,
    };

    const { data: created, error } = await supabase
      .from("projects")
      .insert([payload])
      .select("*")
      .single();

    if (error || !created) {
      return NextResponse.json({ error: error?.message || "Failed to create project." }, { status: 400 });
    }

    let insertedGallery: unknown[] = [];
    if (preparedGallery.length > 0) {
      const { data: galleryRows, error: galleryErr } = await supabase
        .from("project_gallery_images")
        .insert(
          preparedGallery.map((g) => ({
            project_id: created.id,
            image_url: g.url,
            alt_text: g.alt_text,
            title: g.title,
            caption: g.caption,
            specimen_ref: g.specimen_ref,
            sort_order: g.sort_order,
          }))
        )
        .select("*");

      if (galleryErr) {
        return NextResponse.json({ error: galleryErr.message }, { status: 400 });
      }
      insertedGallery = galleryRows ?? [];
    }

    // Delete old draft files ONLY after DB insert succeeded
    if (draftPathsToCleanup.length > 0) {
      await removeStorageLocations(
        supabase,
        draftPathsToCleanup.map((path) => ({ bucket: "drafts" as const, path }))
      );
    }

    return NextResponse.json(
      { project: { ...created, project_gallery_images: insertedGallery } },
      { status: 201 }
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to create project.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
