import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-auth";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const { id } = await context.params;
    const { data: app, error } = await auth.session.supabase
      .from("career_applications")
      .select("resume_path")
      .eq("id", id)
      .single();

    if (error || !app?.resume_path) {
      return NextResponse.json({ error: "Resume not found." }, { status: 404 });
    }

    const resumePath = String(app.resume_path);
    if (resumePath.includes("..")) {
      return NextResponse.json({ error: "Invalid resume path." }, { status: 400 });
    }

    const { data: signed, error: signError } = await auth.session.supabase.storage
      .from("career-applications")
      .createSignedUrl(resumePath, 60, { download: true });

    if (signError || !signed?.signedUrl) {
      return NextResponse.json(
        { error: signError?.message || "Failed to generate resume download URL." },
        { status: 500 }
      );
    }

    return NextResponse.json({ signedUrl: signed.signedUrl });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to retrieve resume.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
