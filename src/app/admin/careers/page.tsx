import AdminNav from "@/components/admin/AdminNav";
import { getCareers } from "@/lib/supabase/db";
import { Plus, Edit3, Trash2, CheckCircle2 } from "lucide-react";

export default async function AdminCareersPage() {
  const careers = await getCareers();

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <AdminNav />

      <main className="flex-1 p-6 md:p-12 overflow-y-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-8 mb-8 border-b border-border-hairline">
          <div>
            <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-muted block mb-1">
              Atelier Recruitment &amp; Fellowships
            </span>
            <h1 className="font-headline text-3xl sm:text-4xl text-charcoal">
              Careers &amp; Vacancies
            </h1>
          </div>

          <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-charcoal text-canvas hover:bg-graphite transition-colors font-label-caps text-label-caps uppercase tracking-widest text-xs cursor-pointer">
            <Plus size={14} />
            <span>Post New Opening</span>
          </button>
        </div>

        {/* Roles List */}
        <div className="space-y-6">
          {careers.map((career) => (
            <div
              key={career.id}
              className="bg-canvas border border-border-hairline p-6 sm:p-8 space-y-4"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-border-hairline">
                <div>
                  <div className="flex items-center gap-2 text-muted font-label-caps text-xs uppercase tracking-wider mb-1">
                    <span>{career.location}</span>
                    <span>•</span>
                    <span>{career.commitment}</span>
                  </div>
                  <h3 className="font-headline text-2xl text-charcoal">{career.title}</h3>
                </div>

                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-green-50 text-green-800 border border-green-200 font-label-caps text-xs uppercase tracking-wider">
                    <CheckCircle2 size={12} />
                    <span>Open Position</span>
                  </span>
                  <button className="p-2 border border-border-hairline hover:bg-surface-alt transition-colors">
                    <Edit3 size={14} />
                  </button>
                  <button className="p-2 border border-border-hairline text-muted hover:text-error transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <p className="font-body text-xs text-on-surface-variant font-light leading-relaxed">
                {career.description}
              </p>

              <div className="pt-2 text-xs text-muted font-label-caps">
                Instructions: {career.application_instructions}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

