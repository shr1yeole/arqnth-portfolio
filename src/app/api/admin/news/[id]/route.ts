import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-auth";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const { id } = await context.params;
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
    }

    const raw = body as Record<string, unknown>;
    const updates: Record<string, unknown> = {};

    if (typeof raw.title === "string" && raw.title.trim()) updates.title = raw.title.trim();
    if (typeof raw.slug === "string" && raw.slug.trim()) updates.slug = raw.slug.trim();
    if (typeof raw.summary === "string" && raw.summary.trim()) updates.summary = raw.summary.trim();
    if (typeof raw.content === "string" && raw.content.trim()) updates.content = raw.content.trim();
    if (typeof raw.cover_image === "string" && raw.cover_image.trim()) updates.cover_image = raw.cover_image.trim();
    if (typeof raw.published_at_label === "string" && raw.published_at_label.trim()) {
      updates.published_at_label = raw.published_at_label.trim();
    }
    if (typeof raw.category === "string") updates.category = raw.category.trim() || null;
    if (typeof raw.read_time === "string") updates.read_time = raw.read_time.trim() || null;
    if (typeof raw.citation_ref === "string") updates.citation_ref = raw.citation_ref.trim() || null;
    if (typeof raw.is_featured === "boolean") updates.is_featured = raw.is_featured;
    if (typeof raw.is_published === "boolean") updates.is_published = raw.is_published;

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ error: "No valid fields to update." }, { status: 400 });
    }

    const { data, error } = await auth.session.supabase
      .from("news_articles")
      .update(updates)
      .eq("id", id)
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ article: data });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to update article.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const { id } = await context.params;
    const { error } = await auth.session.supabase
      .from("news_articles")
      .delete()
      .eq("id", id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to delete article.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
