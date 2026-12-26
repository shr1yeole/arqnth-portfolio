import AdminNav from "@/components/admin/AdminNav";
import AdminCareerApplicationsClient from "@/components/admin/AdminCareerApplicationsClient";
import { requireAdminOrRedirect } from "@/lib/supabase/admin-auth";
import type { CareerApplication } from "@/types";

export default async function AdminCareerApplicationsPage() {
  const session = await requireAdminOrRedirect();

  let applications: CareerApplication[] = [];
  let initialError: string | null = null;
  try {
    const { data, error } = await session.supabase
      .from("career_applications")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      initialError = error.message;
    } else {
      applications = (data ?? []) as CareerApplication[];
    }
  } catch (err: unknown) {
    initialError =
      err instanceof Error ? err.message : "Failed to load career applications.";
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <AdminNav />

      <main className="flex-1 p-6 md:p-12 overflow-y-auto">
        <AdminCareerApplicationsClient
          initialApplications={applications}
          initialError={initialError}
        />
      </main>
    </div>
  );
}
