import Link from "next/link";
import AdminNav from "@/components/admin/AdminNav";
import { getProjects } from "@/lib/supabase/db";
import { Plus, Eye, Edit3, Trash2 } from "lucide-react";

export default async function AdminProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <AdminNav />

      <main className="flex-1 p-6 md:p-12 overflow-y-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-8 mb-8 border-b border-border-hairline">
          <div>
            <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-muted block mb-1">
              Monograph Portfolio Curation
            </span>
            <h1 className="font-headline text-3xl sm:text-4xl text-charcoal">
              Projects Management
            </h1>
          </div>

          <button
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-charcoal text-canvas hover:bg-graphite transition-colors font-label-caps text-label-caps uppercase tracking-widest text-xs cursor-pointer"
          >
            <Plus size={14} />
            <span>Add New Monograph</span>
          </button>
        </div>

        {/* Projects Table */}
        <div className="bg-canvas border border-border-hairline overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border-hairline font-label-caps text-[0.625rem] uppercase tracking-widest text-muted">
                <th className="p-4">Sort</th>
                <th className="p-4">Project Title</th>
                <th className="p-4">Typology</th>
                <th className="p-4">Location</th>
                <th className="p-4">Year</th>
                <th className="p-4">Plates</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-hairline text-sm font-body">
              {projects.map((p, idx) => (
                <tr key={p.id} className="hover:bg-surface-alt transition-colors">
                  <td className="p-4 font-label-caps text-muted text-xs">
                    0{idx + 1}
                  </td>
                  <td className="p-4 font-headline text-base text-charcoal font-medium">
                    {p.title}
                  </td>
                  <td className="p-4 text-xs text-on-surface-variant font-light">
                    {p.project_type}
                  </td>
                  <td className="p-4 font-label-caps text-xs text-muted uppercase">
                    {p.location}
                  </td>
                  <td className="p-4 font-label-caps text-xs text-muted">
                    {p.year}
                  </td>
                  <td className="p-4 font-label-caps text-xs text-muted">
                    {p.gallery_images?.length || 1}
                  </td>
                  <td className="p-4">
                    <span className="px-2 py-0.5 bg-green-50 text-green-800 border border-green-200 font-label-caps text-[0.625rem] uppercase tracking-wider">
                      Published
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-3 text-muted">
                      <Link
                        href={`/projects/${p.slug}`}
                        target="_blank"
                        title="View Public Page"
                        className="hover:text-charcoal transition-colors"
                      >
                        <Eye size={15} />
                      </Link>
                      <button
                        title="Edit Project Details"
                        className="hover:text-charcoal transition-colors cursor-pointer"
                      >
                        <Edit3 size={15} />
                      </button>
                      <button
                        title="Delete Project"
                        className="hover:text-error transition-colors cursor-pointer"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
