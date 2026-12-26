import crypto from "crypto";
import type { SupabaseClient } from "@supabase/supabase-js";

const MIME_BY_EXT: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  avif: "image/avif",
};

export type ManagedBucket = "projects" | "studio" | "drafts" | "career-applications";

/**
 * Extracts `{ bucket, path }` from either:
 * - A stored draft ref (`"drafts/projects/123-uuid.jpg"` or `"drafts/studio/..."`), OR
 * - A Supabase Storage public URL (`.../storage/v1/object/public/<bucket>/<path>`).
 */
export function parseStorageLocation(
  value: string
): { bucket: ManagedBucket; path: string } | null {
  if (!value) return null;

  if (value.startsWith("drafts/")) {
    return { bucket: "drafts", path: value.slice("drafts/".length) };
  }

  if (value.startsWith("career-applications/")) {
    return {
      bucket: "career-applications",
      path: value.slice("career-applications/".length),
    };
  }

  const publicMarker = "/storage/v1/object/public/";
  const idx = value.indexOf(publicMarker);
  if (idx !== -1) {
    const rest = value.slice(idx + publicMarker.length);
    const slash = rest.indexOf("/");
    if (slash > 0) {
      const bucket = rest.slice(0, slash);
      const path = rest.slice(slash + 1).split("?")[0];
      if ((bucket === "projects" || bucket === "studio") && path) {
        return { bucket, path };
      }
    }
  }

  return null;
}

/**
 * Resolves a short-lived signed preview URL for a private `drafts/...` image ref
 * so admins can preview draft images without exposing public URLs.
 */
export async function resolveAdminPreviewUrl(
  supabase: SupabaseClient,
  value: string
): Promise<string> {
  if (!value || !value.startsWith("drafts/")) {
    return value;
  }
  const path = value.slice("drafts/".length);
  const { data } = await supabase.storage
    .from("drafts")
    .createSignedUrl(path, 3600);
  return data?.signedUrl ?? value;
}

/**
 * Transfers a private `drafts/...` image into a target public bucket (`projects` or `studio`)
 * when publishing. Returns `{ url, oldDraftPath }` so the caller updates DB records
 * BEFORE deleting the old draft file.
 */
export async function promoteDraftImageToBucket(
  supabase: SupabaseClient,
  imageRef: string,
  targetBucket: "projects" | "studio"
): Promise<{ url: string; oldDraftPath: string | null }> {
  if (!imageRef.startsWith("drafts/")) {
    return { url: imageRef, oldDraftPath: null };
  }

  const draftPath = imageRef.slice("drafts/".length);
  const { data: blob, error: downloadError } = await supabase.storage
    .from("drafts")
    .download(draftPath);

  if (downloadError || !blob) {
    throw new Error(
      `Failed to download draft image "${draftPath}": ${downloadError?.message ?? "Not found"}`
    );
  }

  const ext = (draftPath.split(".").pop() || "jpg").toLowerCase();
  const contentType = blob.type || MIME_BY_EXT[ext] || "image/jpeg";
  const publicPath = `${targetBucket}/${Date.now()}-${crypto.randomUUID()}.${ext}`;
  const buffer = Buffer.from(await blob.arrayBuffer());

  const { error: uploadError } = await supabase.storage
    .from(targetBucket)
    .upload(publicPath, buffer, {
      contentType,
      upsert: false,
    });

  if (uploadError) {
    throw new Error(`Failed to promote image to ${targetBucket} bucket: ${uploadError.message}`);
  }

  const {
    data: { publicUrl },
  } = supabase.storage.from(targetBucket).getPublicUrl(publicPath);

  return { url: publicUrl, oldDraftPath: draftPath };
}

export async function promoteDraftImageToProjects(
  supabase: SupabaseClient,
  imageRef: string
) {
  return promoteDraftImageToBucket(supabase, imageRef, "projects");
}

/**
 * Safely deletes a list of Storage objects from managed buckets.
 */
export async function removeStorageLocations(
  supabase: SupabaseClient,
  locations: Array<{ bucket: ManagedBucket; path: string }>
) {
  const byBucket: Record<ManagedBucket, string[]> = {
    projects: [],
    studio: [],
    drafts: [],
    "career-applications": [],
  };

  for (const loc of locations) {
    if (loc.path && !loc.path.includes("..")) {
      byBucket[loc.bucket].push(loc.path);
    }
  }

  for (const bucket of Object.keys(byBucket) as ManagedBucket[]) {
    if (byBucket[bucket].length > 0) {
      await supabase.storage.from(bucket).remove(byBucket[bucket]);
    }
  }
}
