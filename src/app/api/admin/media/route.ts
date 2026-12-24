import crypto from "crypto";
import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-auth";

const PUBLIC_BUCKETS = new Set(["projects", "studio", "news", "team"]);
const ALL_BUCKETS = new Set(["projects", "studio", "news", "team", "drafts"]);
const ALLOWED_MIME_TYPES = new Map<string, string>([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
  ["image/avif", "avif"],
]);
const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    const requestedBucket = String(formData.get("bucket") ?? "projects");
    const isPublished = String(formData.get("isPublished") ?? "false") === "true";

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No image file provided." }, { status: 400 });
    }

    if (!PUBLIC_BUCKETS.has(requestedBucket) && requestedBucket !== "drafts") {
      return NextResponse.json({ error: "Invalid target storage bucket." }, { status: 400 });
    }

    if (file.size <= 0 || file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { error: "File must be between 1 byte and 10 MB." },
        { status: 400 }
      );
    }

    const ext = ALLOWED_MIME_TYPES.get(file.type);
    if (!ext) {
      return NextResponse.json(
        { error: "Unsupported file type. Allowed: JPEG, PNG, WebP, AVIF." },
        { status: 400 }
      );
    }

    // Enforce draft isolation: unpublished assets ALWAYS go to private `drafts` bucket
    const targetBucket = isPublished ? requestedBucket : "drafts";
    const filePath = `${requestedBucket}/${Date.now()}-${crypto.randomUUID()}.${ext}`;
    const arrayBuffer = await file.arrayBuffer();

    const { error: uploadError } = await auth.session.supabase.storage
      .from(targetBucket)
      .upload(filePath, Buffer.from(arrayBuffer), {
        contentType: file.type,
        upsert: false,
      });

    if (uploadError) {
      return NextResponse.json({ error: uploadError.message }, { status: 500 });
    }

    if (targetBucket === "drafts") {
      // Never expose private draft objects via public URLs; store `drafts/<path>` in DB
      // and return a short-lived signed preview URL for the admin UI.
      const { data: signed } = await auth.session.supabase.storage
        .from("drafts")
        .createSignedUrl(filePath, 3600);

      return NextResponse.json({
        bucket: "drafts",
        path: filePath,
        url: `drafts/${filePath}`,
        previewUrl: signed?.signedUrl ?? "",
        storageRef: `drafts/${filePath}`,
        isDraft: true,
      });
    }

    const {
      data: { publicUrl },
    } = auth.session.supabase.storage.from(targetBucket).getPublicUrl(filePath);

    return NextResponse.json({
      bucket: targetBucket,
      path: filePath,
      url: publicUrl,
      previewUrl: publicUrl,
      storageRef: `${targetBucket}/${filePath}`,
      isDraft: false,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Media upload failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json().catch(() => null);
    const bucket = typeof body?.bucket === "string" ? body.bucket : "";
    const path = typeof body?.path === "string" ? body.path : "";

    if (!ALL_BUCKETS.has(bucket) || !path || path.includes("..")) {
      return NextResponse.json({ error: "Invalid bucket or file path." }, { status: 400 });
    }

    const { error } = await auth.session.supabase.storage.from(bucket).remove([path]);
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Media deletion failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
