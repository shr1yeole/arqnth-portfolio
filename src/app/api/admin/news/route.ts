import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-auth";

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  const { data, error } = await auth.session.supabase
    .from("news_articles")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ articles: data ?? [] });
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
    }

    const raw = body as Record<string, unknown>;
    const title = typeof raw.title === "string" ? raw.title.trim() : "";
    const slugInput = typeof raw.slug === "string" ? raw.slug.trim() : "";
    const slug = slugify(slugInput || title);
    const summary = typeof raw.summary === "string" ? raw.summary.trim() : "";
    const content = typeof raw.content === "string" ? raw.content.trim() : "";
    const cover_image = typeof raw.cover_image === "string" ? raw.cover_image.trim() : "";
    const published_at_label =
      typeof raw.published_at_label === "string" && raw.published_at_label.trim()
        ? raw.published_at_label.trim()
        : typeof raw.published_at === "string" && raw.published_at.trim()
        ? raw.published_at.trim()
        : new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" });

    if (!title || !slug || !summary || !content || !cover_image) {
      return NextResponse.json(
        { error: "Title, slug, summary, content, and cover image are required." },
        { status: 400 }
      );
    }

    const payload = {
      title,
      slug,
      summary,
      content,
      cover_image,
      published_at_label,
      category: typeof raw.category === "string" && raw.category.trim() ? raw.category.trim() : "Monograph",
      read_time: typeof raw.read_time === "string" && raw.read_time.trim() ? raw.read_time.trim() : "05 Min Read",
      citation_ref: typeof raw.citation_ref === "string" && raw.citation_ref.trim() ? raw.citation_ref.trim() : null,
      is_featured: Boolean(raw.is_featured),
      is_published: Boolean(raw.is_published),
    };

    const { data, error } = await auth.session.supabase
      .from("news_articles")
      .insert([payload])
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({ article: data }, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to create article.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
