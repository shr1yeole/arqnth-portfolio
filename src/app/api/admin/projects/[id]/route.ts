import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import {
  type ManagedBucket,
  parseStorageLocation,
  promoteDraftImageToProjects,
  removeStorageLocations,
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
      .from("projects")
      .select("*, project_gallery_images(*)")
      .eq("id", id)
      .single();

    if (fetchError || !existing) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }

    const raw = body as Record<string, unknown>;
    const updates: Record<string, unknown> = {};
    const targetPublished =
      typeof raw.is_published === "boolean" ? raw.is_published : Boolean(existing.is_published);

    if (typeof raw.title === "string" && raw.title.trim()) updates.title = raw.title.trim();
    if (typeof raw.slug === "string" && raw.slug.trim()) updates.slug = raw.slug.trim();
    if (typeof raw.location === "string" && raw.location.trim()) updates.location = raw.location.trim();
    if (typeof raw.project_type === "string" && raw.project_type.trim()) updates.project_type = raw.project_type.trim();
    if (raw.year !== undefined && !Number.isNaN(Number(raw.year))) updates.year = Number(raw.year);
    if (typeof raw.area === "string") updates.area = raw.area.trim() || null;
    if (typeof raw.short_description === "string") updates.short_description = raw.short_description.trim() || null;
    if (typeof raw.description === "string" && raw.description.trim()) updates.description = raw.description.trim();
    if (typeof raw.design_approach === "string") updates.design_approach = raw.design_approach.trim() || null;
    if (raw.credits && typeof raw.credits === "object") updates.credits = raw.credits;
    if (raw.additional_content && typeof raw.additional_content === "object") {
      updates.additional_content = raw.additional_content;
    }
    if (raw.sort_order !== undefined && Number.isFinite(Number(raw.sort_order))) {
      updates.sort_order = Number(raw.sort_order);
    }
    if (typeof raw.is_featured === "boolean") updates.is_featured = raw.is_featured;
    if (typeof raw.is_published === "boolean") updates.is_published = raw.is_published;

    const draftPathsToCleanup: string[] = [];

    // Promote cover image from private `drafts` -> public `projects` when publishing
    let nextCoverImage =
      typeof raw.cover_image === "string" && raw.cover_image.trim()
        ? raw.cover_image.trim()
        : String(existing.cover_image);

    if (targetPublished && nextCoverImage.startsWith("drafts/")) {
      const promoted = await promoteDraftImageToProjects(supabase, nextCoverImage);
      nextCoverImage = promoted.url;
      if (promoted.oldDraftPath) draftPathsToCleanup.push(promoted.oldDraftPath);
      updates.cover_image = nextCoverImage;
    } else if (typeof raw.cover_image === "string" && raw.cover_image.trim()) {
      updates.cover_image = nextCoverImage;
    }

    // Handle gallery images sync (or promote existing draft gallery images on publish)
    const hasGalleryPayload = Array.isArray(raw.gallery_images);
    const sourceGallery = hasGalleryPayload
      ? (raw.gallery_images as Array<Record<string, unknown>>)
      : ((existing.project_gallery_images as Array<Record<string, unknown>>) ?? []).map((g) => ({
          url: g.image_url,
          alt_text: g.alt_text,
          title: g.title,
          caption: g.caption,
          specimen_ref: g.specimen_ref,
          sort_order: g.sort_order,
        }));

    const preparedGallery: Array<{
      url: string;
      alt_text: string | null;
      title: string | null;
      caption: string | null;
      specimen_ref: string | null;
      sort_order: number;
    }> = [];

    let promotedAnyExistingGallery = false;
    for (let idx = 0; idx < sourceGallery.length; idx++) {
      const g = sourceGallery[idx];
      if (!g || typeof g !== "object") continue;
      let url = typeof g.url === "string" ? g.url.trim() : "";
      if (!url) continue;

      if (targetPublished && url.startsWith("drafts/")) {
        const promoted = await promoteDraftImageToProjects(supabase, url);
        url = promoted.url;
        if (promoted.oldDraftPath) draftPathsToCleanup.push(promoted.oldDraftPath);
        promotedAnyExistingGallery = true;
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

    if (Object.keys(updates).length === 0 && !hasGalleryPayload && !promotedAnyExistingGallery) {
      return NextResponse.json({ error: "No valid fields to update." }, { status: 400 });
    }

    let updatedProject = existing;
    if (Object.keys(updates).length > 0) {
      const { data, error } = await supabase
        .from("projects")
        .update(updates)
        .eq("id", id)
        .select("*")
        .single();

      if (error || !data) {
        return NextResponse.json({ error: error?.message || "Failed to update project." }, { status: 400 });
      }
      updatedProject = data;
    }

    let syncedGallery = existing.project_gallery_images ?? [];
    if (hasGalleryPayload || promotedAnyExistingGallery) {
      const { error: delError } = await supabase
        .from("project_gallery_images")
        .delete()
        .eq("project_id", id);

      if (delError) {
        return NextResponse.json({ error: delError.message }, { status: 400 });
      }

      if (preparedGallery.length > 0) {
        const { data: insertedRows, error: insError } = await supabase
          .from("project_gallery_images")
          .insert(
            preparedGallery.map((g) => ({
              project_id: id,
              image_url: g.url,
              alt_text: g.alt_text,
              title: g.title,
              caption: g.caption,
              specimen_ref: g.specimen_ref,
              sort_order: g.sort_order,
            }))
          )
          .select("*");

        if (insError) {
          return NextResponse.json({ error: insError.message }, { status: 400 });
        }
        syncedGallery = insertedRows ?? [];
      } else {
        syncedGallery = [];
      }
    }

    // Remove old draft files only AFTER DB updates succeeded
    if (draftPathsToCleanup.length > 0) {
      await removeStorageLocations(
        supabase,
        draftPathsToCleanup.map((path) => ({ bucket: "drafts" as const, path }))
      );
    }

    return NextResponse.json({
      project: { ...updatedProject, project_gallery_images: syncedGallery },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to update project.";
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
      .from("projects")
      .select("cover_image, project_gallery_images(image_url)")
      .eq("id", id)
      .maybeSingle();

    const { error } = await supabase
      .from("projects")
      .delete()
      .eq("id", id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    // Clean up associated Storage objects after DB delete succeeds
    if (existing) {
      const locs: Array<{ bucket: ManagedBucket; path: string }> = [];
      const coverLoc = parseStorageLocation(String(existing.cover_image ?? ""));
      if (coverLoc) locs.push(coverLoc);

      const plates = Array.isArray(existing.project_gallery_images)
        ? (existing.project_gallery_images as Array<{ image_url: string }>)
        : [];
      for (const p of plates) {
        const loc = parseStorageLocation(String(p.image_url ?? ""));
        if (loc) locs.push(loc);
      }

      if (locs.length > 0) {
        await removeStorageLocations(supabase, locs);
      }
    }

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to delete project.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
