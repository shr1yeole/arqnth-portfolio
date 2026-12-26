import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import { INITIAL_PROJECTS } from "@/lib/data/initialData";

export async function POST() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const supabase = auth.session.supabase;

  try {
    const { data: existingRows, error: fetchError } = await supabase
      .from("projects")
      .select("id, slug, project_gallery_images(id)");

    if (fetchError) {
      return NextResponse.json({ error: fetchError.message }, { status: 500 });
    }

    const existingBySlug = new Map<
      string,
      { id: string; galleryCount: number }
    >();
    for (const row of existingRows ?? []) {
      const plates = Array.isArray(row.project_gallery_images)
        ? row.project_gallery_images.length
        : 0;
      existingBySlug.set(String(row.slug), {
        id: String(row.id),
        galleryCount: plates,
      });
    }

    let createdCount = 0;
    let skippedCount = 0;
    let galleryInsertedCount = 0;
    const importedSlugs: string[] = [];
    const existingSlugs: string[] = [];

    for (const p of INITIAL_PROJECTS) {
      const existing = existingBySlug.get(p.slug);

      if (existing) {
        skippedCount += 1;
        existingSlugs.push(p.slug);

        // Idempotent backfill: only add gallery plates if the existing project has none
        if (existing.galleryCount === 0 && p.gallery_images.length > 0) {
          const plates = p.gallery_images.map((g, idx) => ({
            project_id: existing.id,
            image_url: g.url,
            alt_text: g.alt_text ?? g.title ?? p.title,
            title: g.title ?? null,
            caption: g.caption ?? null,
            specimen_ref: g.specimen_ref ?? null,
            sort_order: idx,
          }));
          const { error: gErr } = await supabase
            .from("project_gallery_images")
            .insert(plates);
          if (!gErr) {
            galleryInsertedCount += plates.length;
          }
        }
        continue;
      }

      const { data: created, error: insertError } = await supabase
        .from("projects")
        .insert([
          {
            title: p.title,
            slug: p.slug,
            location: p.location,
            project_type: p.project_type,
            year: p.year,
            area: p.area ?? null,
            short_description: p.short_description ?? null,
            description: p.description,
            design_approach: p.design_approach ?? null,
            cover_image: p.cover_image,
            credits: p.credits ?? {},
            additional_content: p.additional_content ?? {},
            sort_order: p.sort_order,
            is_featured: Boolean(p.is_featured),
            is_published: p.is_published,
          },
        ])
        .select("id")
        .single();

      if (insertError || !created) {
        return NextResponse.json(
          { error: `Failed importing "${p.slug}": ${insertError?.message ?? "Unknown error"}` },
          { status: 400 }
        );
      }

      createdCount += 1;
      importedSlugs.push(p.slug);

      if (p.gallery_images.length > 0) {
        const plates = p.gallery_images.map((g, idx) => ({
          project_id: created.id,
          image_url: g.url,
          alt_text: g.alt_text ?? g.title ?? p.title,
          title: g.title ?? null,
          caption: g.caption ?? null,
          specimen_ref: g.specimen_ref ?? null,
          sort_order: idx,
        }));

        const { error: galleryError } = await supabase
          .from("project_gallery_images")
          .insert(plates);

        if (galleryError) {
          return NextResponse.json(
            { error: `Failed importing gallery for "${p.slug}": ${galleryError.message}` },
            { status: 400 }
          );
        }
        galleryInsertedCount += plates.length;
      }
    }

    const { data: allProjects, error: reloadError } = await supabase
      .from("projects")
      .select("*, project_gallery_images(id, image_url, alt_text, title, caption, specimen_ref, sort_order)")
      .order("sort_order", { ascending: true });

    if (reloadError) {
      return NextResponse.json({ error: reloadError.message }, { status: 500 });
    }

    return NextResponse.json({
      createdCount,
      skippedCount,
      galleryInsertedCount,
      importedSlugs,
      existingSlugs,
      projects: allProjects ?? [],
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to import existing projects.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
