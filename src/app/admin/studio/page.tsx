import AdminNav from "@/components/admin/AdminNav";
import AdminStudioClient from "@/components/admin/AdminStudioClient";
import { requireAdminOrRedirect } from "@/lib/supabase/admin-auth";
import { getAllStudioImagesAdmin } from "@/lib/supabase/db";
import type { StudioImageItem } from "@/types";

export default async function AdminStudioPage() {
  await requireAdminOrRedirect();

  let images: StudioImageItem[] = [];
  let initialError: string | null = null;
  try {
    images = await getAllStudioImagesAdmin();
  } catch (err: unknown) {
    initialError =
      err instanceof Error ? err.message : "Failed to load studio images from Supabase.";
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <AdminNav />

      <main className="flex-1 p-6 md:p-12 overflow-y-auto">
        <AdminStudioClient initialImages={images} initialError={initialError} />
      </main>
    </div>
  );
}
