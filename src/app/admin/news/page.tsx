import AdminNav from "@/components/admin/AdminNav";
import AdminNewsClient from "@/components/admin/AdminNewsClient";
import { requireAdminOrRedirect } from "@/lib/supabase/admin-auth";
import { getAllNewsAdmin } from "@/lib/supabase/db";

export default async function AdminNewsPage() {
  await requireAdminOrRedirect();
  const news = await getAllNewsAdmin();

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <AdminNav />

      <main className="flex-1 p-6 md:p-12 overflow-y-auto">
        <AdminNewsClient initialArticles={news} />
      </main>
    </div>
  );
}
