import AdminNav from "@/components/admin/AdminNav";
import AdminStudioClient from "@/components/admin/AdminStudioClient";
import { requireAdminOrRedirect } from "@/lib/supabase/admin-auth";
import {
  DEFAULT_STUDIO_INFO,
  getAllStudioImagesAdmin,
  getStudioInfoAdmin,
} from "@/lib/supabase/db";
import type { StudioImageItem, StudioInfo } from "@/types";

export default async function AdminStudioPage() {
  await requireAdminOrRedirect();

  let images: StudioImageItem[] = [];
  let studioInfo: StudioInfo = DEFAULT_STUDIO_INFO;
  let initialError: string | null = null;
  try {
    const [loadedImages, loadedInfo] = await Promise.all([
      getAllStudioImagesAdmin(),
      getStudioInfoAdmin(),
    ]);
    images = loadedImages;
    studioInfo = loadedInfo;
  } catch (err: unknown) {
    initialError =
      err instanceof Error ? err.message : "Failed to load studio images from Supabase.";
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <AdminNav />

      <main className="flex-1 p-6 md:p-12 overflow-y-auto">
        <AdminStudioClient
          initialImages={images}
          initialStudioInfo={studioInfo}
          initialError={initialError}
        />
      </main>
    </div>
  );
}
