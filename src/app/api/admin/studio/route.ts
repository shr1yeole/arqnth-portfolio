import type { SupabaseClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import {
  promoteDraftImageToBucket,
  removeStorageLocations,
  resolveAdminPreviewUrl,
} from "@/lib/supabase/storage-helpers";

export async function ensureStudioInfoId(supabase: SupabaseClient): Promise<string> {
  const { data: existing } = await supabase
    .from("studio_info")
    .select("id")
    .limit(1)
    .maybeSingle();

  if (existing?.id) return String(existing.id);

  const { data: created, error } = await supabase
    .from("studio_info")
    .insert([
      {
        singleton_key: true,
        slug: "main-studio",
        eyebrow: "About the Studio",
        headline: "Architecture Beyond Boundaries",
        description:
          "ArqNTH Designs is an architecture and urban design practice founded by Nirupam Kadam. The studio explores the relationship between the built environment, architecture, landscape, infrastructure, and the city, creating thoughtful spaces that respond to people and their surroundings.",
        hero_image_url: "/images/studio/studio-hero.jpg",
        studio_name: "ArqNTH Designs LLP",
        address: "312A, Solitaire Business Hub, Balewadi High Street, Baner, Pune – 411045",
        phone: "+91 7350260200",
        email: "arqnthdesigns@gmail.com",
        website: "arqnthdesigns.in",
        principal_name: "Nirupam Kadam",
        principal_email: "nirupamkadam17@gmail.com",
        is_published: true,
      },
    ])
    .select("id")
    .single();

  if (error || !created?.id) {
    throw new Error(error?.message || "Failed to initialize studio_info singleton record.");
  }
  return String(created.id);
}

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { data, error } = await auth.session.supabase
    .from("studio_images")
    .select("*")
    .order("band", { ascending: true })
    .order("sort_order", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const enriched = await Promise.all(
    (data ?? []).map(async (item) => ({
      ...item,
      preview_url: await resolveAdminPreviewUrl(
        auth.session.supabase,
        String(item.image_url)
      ),
    }))
  );

  return NextResponse.json({ images: enriched });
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
    let image_url = typeof raw.image_url === "string" ? raw.image_url.trim() : "";
    const alt_text = typeof raw.alt_text === "string" ? raw.alt_text.trim() : "";
    const band = Number(raw.band) === 2 ? 2 : 1;
    const grid_class =
      typeof raw.grid_class === "string" && raw.grid_class.trim()
        ? raw.grid_class.trim()
        : null;
    const sort_order = Number.isFinite(Number(raw.sort_order)) ? Number(raw.sort_order) : 0;
    const is_published = Boolean(raw.is_published);

    if (!image_url || !alt_text) {
      return NextResponse.json(
        { error: "Image URL and alt text are required." },
        { status: 400 }
      );
    }

    const studio_id = await ensureStudioInfoId(supabase);

    let oldDraftPath: string | null = null;
    if (is_published && image_url.startsWith("drafts/")) {
      const promoted = await promoteDraftImageToBucket(supabase, image_url, "studio");
      image_url = promoted.url;
      oldDraftPath = promoted.oldDraftPath;
    }

    const { data, error } = await supabase
      .from("studio_images")
      .insert([
        {
          studio_id,
          image_url,
          alt_text,
          band,
          grid_class,
          sort_order,
          is_published,
        },
      ])
      .select("*")
      .single();

    if (error || !data) {
      return NextResponse.json(
        { error: error?.message || "Failed to create studio image." },
        { status: 400 }
      );
    }

    if (oldDraftPath) {
      await removeStorageLocations(supabase, [{ bucket: "drafts", path: oldDraftPath }]);
    }

    return NextResponse.json(
      {
        image: {
          ...data,
          preview_url: await resolveAdminPreviewUrl(supabase, String(data.image_url)),
        },
      },
      { status: 201 }
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to create studio image.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
