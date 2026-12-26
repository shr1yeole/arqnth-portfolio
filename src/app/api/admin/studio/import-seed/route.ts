import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import { INITIAL_STUDIO_IMAGES } from "@/lib/data/studioSeed";
import { ensureStudioInfoId } from "../route";

export async function POST() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const supabase = auth.session.supabase;

  try {
    const studio_id = await ensureStudioInfoId(supabase);

    const { data: existing, error: fetchError } = await supabase
      .from("studio_images")
      .select("image_url");

    if (fetchError) {
      return NextResponse.json({ error: fetchError.message }, { status: 500 });
    }

    const existingUrls = new Set((existing ?? []).map((r) => String(r.image_url)));
    const toInsert = INITIAL_STUDIO_IMAGES.filter(
      (img) => !existingUrls.has(img.image_url)
    ).map((img) => ({
      studio_id,
      image_url: img.image_url,
      alt_text: img.alt_text,
      band: img.band,
      grid_class: img.grid_class,
      sort_order: img.sort_order,
      is_published: img.is_published,
    }));

    if (toInsert.length > 0) {
      const { error: insertError } = await supabase
        .from("studio_images")
        .insert(toInsert);

      if (insertError) {
        return NextResponse.json({ error: insertError.message }, { status: 400 });
      }
    }

    const { data: allImages, error: reloadError } = await supabase
      .from("studio_images")
      .select("*")
      .order("band", { ascending: true })
      .order("sort_order", { ascending: true });

    if (reloadError) {
      return NextResponse.json({ error: reloadError.message }, { status: 500 });
    }

    return NextResponse.json({
      createdCount: toInsert.length,
      skippedCount: INITIAL_STUDIO_IMAGES.length - toInsert.length,
      images: allImages ?? [],
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to import studio images.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
