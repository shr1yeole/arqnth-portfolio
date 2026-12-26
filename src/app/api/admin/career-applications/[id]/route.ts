import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-auth";
import { removeStorageLocations } from "@/lib/supabase/storage-helpers";

const VALID_STATUSES = new Set(["new", "reviewing", "shortlisted", "rejected", "hired"]);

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

    if (typeof raw.status === "string") {
      if (!VALID_STATUSES.has(raw.status)) {
        return NextResponse.json({ error: "Invalid application status." }, { status: 400 });
      }
      updates.status = raw.status;
    }

    if (typeof raw.admin_notes === "string") {
      updates.admin_notes = raw.admin_notes.slice(0, 5000);
    } else if (raw.admin_notes === null) {
      updates.admin_notes = null;
    }

    if (Object.keys(updates).length === 0) {
      return NextResponse.json({ error: "No valid fields to update." }, { status: 400 });
    }

    const { data, error } = await auth.session.supabase
      .from("career_applications")
      .update(updates)
      .eq("id", id)
      .select("*")
      .single();

    if (error || !data) {
      return NextResponse.json(
        { error: error?.message || "Application not found." },
        { status: 400 }
      );
    }

    return NextResponse.json({ application: data });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to update application.";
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
      .from("career_applications")
      .select("resume_path")
      .eq("id", id)
      .maybeSingle();

    const { error } = await supabase
      .from("career_applications")
      .delete()
      .eq("id", id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    if (existing?.resume_path) {
      await removeStorageLocations(supabase, [
        { bucket: "career-applications", path: String(existing.resume_path) },
      ]);
    }

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to delete application.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
