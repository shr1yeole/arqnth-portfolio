import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import {
  parseStorageLocation,
  promoteDraftImageToBucket,
  removeStorageLocations,
  resolveAdminPreviewUrl,
} from "@/lib/supabase/storage-helpers";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const supabase = auth.session.supabase;

  try {
    const { id } = await context.params;
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
    }

    const { data: existing, error: fetchError } = await supabase
      .from("studio_images")
      .select("*")
      .eq("id", id)
      .single();

    if (fetchError || !existing) {
      return NextResponse.json({ error: "Studio image not found." }, { status: 404 });
    }

    const raw = body as Record<string, unknown>;
    const updates: Record<string, unknown> = {};
    const targetPublished =
      typeof raw.is_published === "boolean"
        ? raw.is_published
        : Boolean(existing.is_published);

    if (typeof raw.alt_text === "string" && raw.alt_text.trim()) {
      updates.alt_text = raw.alt_text.trim();
    }
    if (raw.band === 1 || raw.band === 2 || Number(raw.band) === 1 || Number(raw.band) === 2) {
      updates.band = Number(raw.band) === 2 ? 2 : 1;
    }
    if (typeof raw.grid_class === "string") {
      updates.grid_class = raw.grid_class.trim() || null;
    }
    if (raw.sort_order !== undefined && Number.isFinite(Number(raw.sort_order))) {
      updates.sort_order = Number(raw.sort_order);
    }
    if (typeof raw.is_published === "boolean") {
      updates.is_published = raw.is_published;
    }

    let nextImageUrl =
      typeof raw.image_url === "string" && raw.image_url.trim()
        ? raw.image_url.trim()
        : String(existing.image_url);

    const storageToCleanup: Array<{ bucket: "studio" | "drafts"; path: string }> = [];

    if (targetPublished && nextImageUrl.startsWith("drafts/")) {
      const promoted = await promoteDraftImageToBucket(supabase, nextImageUrl, "studio");
      nextImageUrl = promoted.url;
      if (promoted.oldDraftPath) {
        storageToCleanup.push({ bucket: "drafts", path: promoted.oldDraftPath });
      }
      updates.image_url = nextImageUrl;
    } else if (typeof raw.image_url === "string" && raw.image_url.trim()) {
      updates.image_url = nextImageUrl;
    }

    // If image_url was replaced with a new image, schedule old Storage object for cleanup after DB save
    if (updates.image_url && updates.image_url !== existing.image_url) {
      const oldLoc = parseStorageLocation(String(existing.image_url));
      if (oldLoc && (oldLoc.bucket === "studio" || oldLoc.bucket === "drafts")) {
        storageToCleanup.push({ bucket: oldLoc.bucket, path: oldLoc.path });
      }
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ error: "No valid fields to update." }, { status: 400 });
    }

    const { data, error } = await supabase
      .from("studio_images")
      .update(updates)
      .eq("id", id)
      .select("*")
      .single();

    if (error || !data) {
      return NextResponse.json(
        { error: error?.message || "Failed to update studio image." },
        { status: 400 }
      );
    }

    if (storageToCleanup.length > 0) {
      await removeStorageLocations(supabase, storageToCleanup);
    }

    return NextResponse.json({
      image: {
        ...data,
        preview_url: await resolveAdminPreviewUrl(supabase, String(data.image_url)),
      },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to update studio image.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const supabase = auth.session.supabase;

  try {
    const { id } = await context.params;
    const { data: existing } = await supabase
      .from("studio_images")
      .select("image_url")
      .eq("id", id)
      .maybeSingle();

    const { error } = await supabase
      .from("studio_images")
      .delete()
      .eq("id", id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    if (existing?.image_url) {
      const loc = parseStorageLocation(String(existing.image_url));
      if (loc) {
        await removeStorageLocations(supabase, [loc]);
      }
    }

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to delete studio image.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
