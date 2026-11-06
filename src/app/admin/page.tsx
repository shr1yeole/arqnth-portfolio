import Link from "next/link";
import AdminNav from "@/components/admin/AdminNav";
import { getProjects, getNews, getCareers } from "@/lib/supabase/db";
import { 
  Building2, 
  Newspaper, 
  Briefcase, 
  Inbox, 
  CheckCircle2, 
  AlertCircle,
  Plus,
  ArrowUpRight 
} from "lucide-react";

export default async function AdminDashboardPage() {
  const projects = await getProjects();
  const news = await getNews();
  const careers = await getCareers();

  const isSupabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && 
    !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder")
  );

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <AdminNav />

      <main className="flex-1 p-6 md:p-12 overflow-y-auto">
        {/* Top Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-8 mb-8 border-b border-border-hairline">
          <div>
            <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-muted block mb-1">
              Atelier Management Dashboard
            </span>
            <h1 className="font-headline text-3xl sm:text-4xl text-charcoal">
              Portfolio &amp; Monograph Register
            </h1>
          </div>

          {/* Supabase Status Pill */}
          <div className="flex items-center gap-2 px-3.5 py-1.5 border border-border-hairline bg-canvas text-xs font-label-caps">
            {isSupabaseConfigured ? (
              <>
                <CheckCircle2 size={13} className="text-green-600" />
                <span className="text-charcoal uppercase tracking-wider">Supabase Live Connected</span>
              </>
            ) : (
              <>
                <AlertCircle size={13} className="text-amber-600" />
                <span className="text-charcoal uppercase tracking-wider">Atelier Seed Active (Local Fallback)</span>
              </>
            )}
          </div>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="p-6 bg-canvas border border-border-hairline space-y-2">
            <div className="flex items-center justify-between text-muted">
              <span className="font-label-caps text-label-caps uppercase tracking-wider text-[0.625rem]">
                Published Projects
              </span>
              <Building2 size={16} />
            </div>
            <div className="font-headline text-4xl text-charcoal">{projects.length}</div>
            <Link
              href="/admin/projects"
              className="inline-flex items-center gap-1 font-label-caps text-[0.625rem] text-muted uppercase tracking-wider hover:text-charcoal pt-2"
            >
              <span>Manage Projects</span>
              <ArrowUpRight size={11} />
            </Link>
          </div>

          <div className="p-6 bg-canvas border border-border-hairline space-y-2">
            <div className="flex items-center justify-between text-muted">
              <span className="font-label-caps text-label-caps uppercase tracking-wider text-[0.625rem]">
                News &amp; Essays
              </span>
              <Newspaper size={16} />
            </div>
            <div className="font-headline text-4xl text-charcoal">{news.length}</div>
            <Link
              href="/admin/news"
              className="inline-flex items-center gap-1 font-label-caps text-[0.625rem] text-muted uppercase tracking-wider hover:text-charcoal pt-2"
            >
              <span>Manage Chronicles</span>
              <ArrowUpRight size={11} />
            </Link>
          </div>

          <div className="p-6 bg-canvas border border-border-hairline space-y-2">
            <div className="flex items-center justify-between text-muted">
              <span className="font-label-caps text-label-caps uppercase tracking-wider text-[0.625rem]">
                Active Roles
              </span>
              <Briefcase size={16} />
            </div>
            <div className="font-headline text-4xl text-charcoal">{careers.length}</div>
            <Link
              href="/admin/careers"
              className="inline-flex items-center gap-1 font-label-caps text-[0.625rem] text-muted uppercase tracking-wider hover:text-charcoal pt-2"
            >
              <span>Manage Vacancies</span>
              <ArrowUpRight size={11} />
            </Link>
          </div>

          <div className="p-6 bg-canvas border border-border-hairline space-y-2">
            <div className="flex items-center justify-between text-muted">
              <span className="font-label-caps text-label-caps uppercase tracking-wider text-[0.625rem]">
                Client Inquiries
              </span>
              <Inbox size={16} />
            </div>
            <div className="font-headline text-4xl text-charcoal">Secure</div>
            <Link
              href="/admin/enquiries"
              className="inline-flex items-center gap-1 font-label-caps text-[0.625rem] text-muted uppercase tracking-wider hover:text-charcoal pt-2"
            >
              <span>Review Submissions</span>
              <ArrowUpRight size={11} />
            </Link>
          </div>
        </div>

        {/* Quick Management Tables */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Projects Register */}
          <div className="p-6 sm:p-8 bg-canvas border border-border-hairline space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-label-caps text-label-caps uppercase tracking-wider text-muted block text-[0.625rem]">
                  Works Index
                </span>
                <h3 className="font-headline text-xl text-charcoal">Recent Architectural Works</h3>
              </div>
              <Link
                href="/admin/projects"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-charcoal text-canvas font-label-caps text-[0.625rem] uppercase tracking-widest hover:bg-graphite transition-colors"
              >
                <Plus size={12} />
                <span>New Project</span>
              </Link>
            </div>

            <div className="divide-y divide-border-hairline">
              {projects.slice(0, 5).map((p) => (
                <div key={p.id} className="py-3.5 flex items-center justify-between">
                  <div>
                    <h4 className="font-headline text-base text-charcoal">{p.title}</h4>
                    <span className="font-label-caps text-[0.625rem] text-muted uppercase tracking-wider">
                      {p.location} • {p.year}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 bg-surface-alt font-label-caps text-[0.625rem] uppercase tracking-wider text-charcoal">
                    {p.is_published ? "Published" : "Draft"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* News & Inscriptions */}
          <div className="p-6 sm:p-8 bg-canvas border border-border-hairline space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <span className="font-label-caps text-label-caps uppercase tracking-wider text-muted block text-[0.625rem]">
                  Critical Discourse
                </span>
                <h3 className="font-headline text-xl text-charcoal">Recent Publications</h3>
              </div>
              <Link
                href="/admin/news"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-charcoal text-canvas font-label-caps text-[0.625rem] uppercase tracking-widest hover:bg-graphite transition-colors"
              >
                <Plus size={12} />
                <span>New Article</span>
              </Link>
            </div>

            <div className="divide-y divide-border-hairline">
              {news.slice(0, 4).map((n) => (
                <div key={n.id} className="py-3.5 flex items-center justify-between">
                  <div>
                    <h4 className="font-headline text-base text-charcoal line-clamp-1">{n.title}</h4>
                    <span className="font-label-caps text-[0.625rem] text-muted uppercase tracking-wider">
                      {n.published_at} • {n.category}
                    </span>
                  </div>
                  <span className="px-2 py-0.5 bg-surface-alt font-label-caps text-[0.625rem] uppercase tracking-wider text-charcoal">
                    {n.is_published ? "Live" : "Draft"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

