import AdminNav from "@/components/admin/AdminNav";
import AdminProjectsClient from "@/components/admin/AdminProjectsClient";
import { requireAdminOrRedirect } from "@/lib/supabase/admin-auth";
import { getAllProjectsAdmin } from "@/lib/supabase/db";
import type { Project } from "@/types";

export default async function AdminProjectsPage() {
  await requireAdminOrRedirect();

  let projects: Project[] = [];
  let initialError: string | null = null;
  try {
    projects = await getAllProjectsAdmin();
  } catch (err: unknown) {
    initialError = err instanceof Error ? err.message : "Failed to load projects from Supabase.";
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <AdminNav />

      <main className="flex-1 p-6 md:p-12 overflow-y-auto">
        <AdminProjectsClient initialProjects={projects} initialError={initialError} />
      </main>
    </div>
  );
}
