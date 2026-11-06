import Image from "next/image";
import AdminNav from "@/components/admin/AdminNav";
import { getTeam } from "@/lib/supabase/db";
import { Plus, Edit3, Trash2 } from "lucide-react";

export default async function AdminStudioPage() {
  const team = await getTeam();

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <AdminNav />

      <main className="flex-1 p-6 md:p-12 overflow-y-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-8 mb-8 border-b border-border-hairline">
          <div>
            <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-muted block mb-1">
              Atelier Philosophy &amp; Leadership
            </span>
            <h1 className="font-headline text-3xl sm:text-4xl text-charcoal">
              Studio &amp; Principals Management
            </h1>
          </div>

          <button className="inline-flex items-center gap-2 px-4 py-2.5 bg-charcoal text-canvas hover:bg-graphite transition-colors font-label-caps text-label-caps uppercase tracking-widest text-xs cursor-pointer">
            <Plus size={14} />
            <span>Add Principal Profile</span>
          </button>
        </div>

        {/* Section 1: Studio Philosophy Text Editor Card */}
        <div className="bg-canvas border border-border-hairline p-8 mb-12 space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-border-hairline">
            <div>
              <span className="font-label-caps text-label-caps uppercase tracking-wider text-muted block text-[0.625rem]">
                Section 01 Content
              </span>
              <h3 className="font-headline text-2xl text-charcoal">Core Studio Manifesto</h3>
            </div>
            <button className="font-label-caps text-label-caps uppercase tracking-wider text-xs px-3 py-1 bg-surface-alt hover:bg-border-hairline transition-colors">
              Save Changes
            </button>
          </div>

          <div className="space-y-4 font-body text-sm">
            <div>
              <label className="font-label-caps text-label-caps text-muted uppercase tracking-wider block mb-1 text-[0.625rem]">
                Primary Inscription / Headline
              </label>
              <input
                type="text"
                defaultValue="Architecture as a Dialogue Between Light, Mass, and Human Stillness."
                className="w-full px-4 py-2.5 bg-background border border-border-hairline text-charcoal font-headline text-lg outline-none"
              />
            </div>
            <div>
              <label className="font-label-caps text-label-caps text-muted uppercase tracking-wider block mb-1 text-[0.625rem]">
                Philosophical Text
              </label>
              <textarea
                rows={3}
                defaultValue="Rooted in the extreme climate conditions of the subcontinent, the studio designs spaces of tectonic permanence—where concrete, basalt, and rammed earth temper atmospheric turbulence into sanctuaries of contemplative calm."
                className="w-full px-4 py-2.5 bg-background border border-border-hairline text-charcoal font-body text-sm outline-none resize-none"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Leadership Team */}
        <div className="space-y-6">
          <div className="flex justify-between items-baseline">
            <h3 className="font-headline text-2xl text-charcoal">Principals &amp; Custodians</h3>
            <span className="font-label-caps text-label-caps text-muted uppercase tracking-widest">
              {team.length} Documented Partners
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {team.map((member) => (
              <div
                key={member.id}
                className="bg-canvas border border-border-hairline p-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="relative w-full aspect-[4/3] bg-surface-container overflow-hidden">
                    <Image
                      src={member.image_url}
                      alt={member.name}
                      fill
                      className="object-cover grayscale"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div>
                    <h4 className="font-headline text-xl text-charcoal">{member.name}</h4>
                    <span className="font-label-caps text-label-caps uppercase tracking-wider text-muted block text-xs mt-0.5">
                      {member.role} • {member.credentials}
                    </span>
                  </div>
                  <p className="font-body text-xs text-on-surface-variant font-light leading-relaxed">
                    {member.biography}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-border-hairline flex items-center justify-between">
                  <span className="font-label-caps text-[0.625rem] text-muted uppercase tracking-wider">
                    Sort Order: {member.sort_order}
                  </span>
                  <div className="flex items-center gap-3 text-muted">
                    <button className="hover:text-charcoal transition-colors">
                      <Edit3 size={15} />
                    </button>
                    <button className="hover:text-error transition-colors">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

