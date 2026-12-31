import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import {
  parseStorageLocation,
  promoteDraftImageToBucket,
  removeStorageLocations,
  resolveAdminPreviewUrl,
} from "@/lib/supabase/storage-helpers";
import { ensureStudioInfoId } from "../route";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const supabase = auth.session.supabase;
  try {
    const id = await ensureStudioInfoId(supabase);
    const { data, error } = await supabase
      .from("studio_info")
      .select("id, eyebrow, headline, description, hero_image_url, is_published")
      .eq("id", id)
      .single();

    if (error || !data) {
      return NextResponse.json(
        { error: error?.message || "Studio info not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      studioInfo: {
        ...data,
        hero_preview_url: await resolveAdminPreviewUrl(supabase, String(data.hero_image_url)),
      },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to load studio info.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const supabase = auth.session.supabase;

  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
    }

    const studioId = await ensureStudioInfoId(supabase);
    const { data: existing, error: fetchError } = await supabase
      .from("studio_info")
      .select("id, eyebrow, headline, description, hero_image_url, is_published")
      .eq("id", studioId)
      .single();

    if (fetchError || !existing) {
      return NextResponse.json(
        { error: fetchError?.message || "Studio info record not found." },
        { status: 404 }
      );
    }

    const raw = body as Record<string, unknown>;
    const updates: Record<string, unknown> = {};
    const targetPublished =
      typeof raw.is_published === "boolean"
        ? raw.is_published
        : Boolean(existing.is_published);

    if (typeof raw.eyebrow === "string") {
      updates.eyebrow = raw.eyebrow.trim() || null;
    }
    if (typeof raw.headline === "string") {
      const val = raw.headline.trim();
      if (!val) {
        return NextResponse.json({ error: "Headline is required." }, { status: 400 });
      }
      updates.headline = val;
    }
    if (typeof raw.description === "string") {
      const val = raw.description.trim();
      if (!val) {
        return NextResponse.json({ error: "Description is required." }, { status: 400 });
      }
      updates.description = val;
    }
    if (typeof raw.is_published === "boolean") {
      updates.is_published = raw.is_published;
    }

    let nextHeroUrl =
      typeof raw.hero_image_url === "string" && raw.hero_image_url.trim()
        ? raw.hero_image_url.trim()
        : String(existing.hero_image_url);

    const storageToCleanup: Array<{ bucket: "studio" | "drafts"; path: string }> = [];

    if (targetPublished && nextHeroUrl.startsWith("drafts/")) {
      const promoted = await promoteDraftImageToBucket(supabase, nextHeroUrl, "studio");
      nextHeroUrl = promoted.url;
      if (promoted.oldDraftPath) {
        storageToCleanup.push({ bucket: "drafts", path: promoted.oldDraftPath });
      }
      updates.hero_image_url = nextHeroUrl;
    } else if (typeof raw.hero_image_url === "string" && raw.hero_image_url.trim()) {
      updates.hero_image_url = nextHeroUrl;
    }

    if (updates.hero_image_url && updates.hero_image_url !== existing.hero_image_url) {
      const oldLoc = parseStorageLocation(String(existing.hero_image_url));
      if (oldLoc && (oldLoc.bucket === "studio" || oldLoc.bucket === "drafts")) {
        storageToCleanup.push({ bucket: oldLoc.bucket, path: oldLoc.path });
      }
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ error: "No valid fields to update." }, { status: 400 });
    }

    const { data, error } = await supabase
      .from("studio_info")
      .update(updates)
      .eq("id", studioId)
      .select("id, eyebrow, headline, description, hero_image_url, is_published")
      .single();

    if (error || !data) {
      return NextResponse.json(
        { error: error?.message || "Failed to update studio info." },
        { status: 400 }
      );
    }

    if (storageToCleanup.length > 0) {
      await removeStorageLocations(supabase, storageToCleanup);
    }

    return NextResponse.json({
      studioInfo: {
        ...data,
        hero_preview_url: await resolveAdminPreviewUrl(supabase, String(data.hero_image_url)),
      },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to update studio info.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
