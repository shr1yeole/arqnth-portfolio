import { redirect } from "next/navigation";
import { requireAdminOrRedirect } from "@/lib/supabase/admin-auth";

export default async function AdminRootPage() {
  await requireAdminOrRedirect();
  redirect("/admin/projects");
}
