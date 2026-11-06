import AdminNav from "@/components/admin/AdminNav";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { Mail, Clock, ShieldCheck, Tag } from "lucide-react";

export default async function AdminEnquiriesPage() {
  let enquiries: any[] = [];

  try {
    if (process.env.NEXT_PUBLIC_SUPABASE_URL && !process.env.NEXT_PUBLIC_SUPABASE_URL.includes("placeholder")) {
      const supabase = await createServerSupabaseClient();
      const { data, error } = await supabase
        .from("enquiries")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data) {
        enquiries = data;
      }
    }
  } catch (err) {
    console.warn("Could not query inquiries from live Supabase:", err);
  }

  // Sample inquiries for initial admin demonstration if none recorded yet
  if (enquiries.length === 0) {
    enquiries = [
      {
        id: "sample-01",
        name: "Tarun Singhania",
        email: "tarun@singhania-heritage.in",
        subject: "Inquiry: Private Residence & Estate — Almora, Uttarakhand",
        message: "Commissioning Entity: Tarun Singhania\nDirect Electronic Address: tarun@singhania-heritage.in\nProject Typology: Private Residence & Estate\nSite Location: Almora, Uttarakhand\nEstimated Scale: 1,800 sq.m / 4.2 Acres\n\nProject Brief / Narrative:\nWe are seeking to develop a multigenerational stone retreat on a steep northern slope overlooking Nanda Devi. Looking for heavy monolithic thermal mass that eliminates artificial heating during winter freezes.",
        enquiry_type: "Private Residence",
        created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
      },
      {
        id: "sample-02",
        name: "Dr. Priyamvada Sen",
        email: "curatorial@bengal-heritage-foundation.org",
        subject: "Inquiry: Cultural & Civic Institution — Murshidabad, West Bengal",
        message: "Commissioning Entity: Bengal Heritage Foundation\nDirect Electronic Address: curatorial@bengal-heritage-foundation.org\nProject Typology: Cultural & Civic Institution\nSite Location: Murshidabad, WB\nEstimated Scale: 3,500 sq.m\n\nProject Brief / Narrative:\nPreservation and new gallery pavilions for historic terracotta manuscript collections. Requires natural ventilation corridors and strict humidity control without heavy mechanical plant.",
        enquiry_type: "Cultural Institution",
        created_at: new Date(Date.now() - 86400000 * 5).toISOString(),
      },
    ];
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-background">
      <AdminNav />

      <main className="flex-1 p-6 md:p-12 overflow-y-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-8 mb-8 border-b border-border-hairline">
          <div>
            <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-muted block mb-1">
              Prospective Commissions
            </span>
            <h1 className="font-headline text-3xl sm:text-4xl text-charcoal">
              Client Inquiries Register
            </h1>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 bg-surface-alt border border-border-hairline text-xs font-label-caps text-muted">
            <ShieldCheck size={13} />
            <span>Encrypted Atelier Inscription</span>
          </div>
        </div>

        {/* Inquiries Feed */}
        <div className="space-y-6">
          {enquiries.map((enq) => (
            <div
              key={enq.id}
              className="bg-canvas border border-border-hairline p-6 sm:p-8 space-y-6 shadow-sm"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-border-hairline">
                <div className="space-y-1">
                  <div className="flex items-center gap-3 font-label-caps text-[0.625rem] text-muted uppercase tracking-wider">
                    <span className="flex items-center gap-1">
                      <Clock size={11} />
                      {new Date(enq.created_at).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Tag size={11} />
                      {enq.enquiry_type}
                    </span>
                  </div>
                  <h3 className="font-headline text-2xl text-charcoal">{enq.name}</h3>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={`mailto:${enq.email}?subject=RE: ${encodeURIComponent(enq.subject)}`}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-charcoal text-canvas hover:bg-graphite transition-colors font-label-caps text-xs uppercase tracking-wider"
                  >
                    <Mail size={12} />
                    <span>Respond via Atelier Dispatch</span>
                  </a>
                </div>
              </div>

              <div className="space-y-2">
                <div className="font-label-caps text-xs uppercase tracking-wider text-muted">
                  Electronic Address:{" "}
                  <span className="text-charcoal font-medium">{enq.email}</span>
                </div>
                <div className="font-headline text-base text-charcoal">
                  {enq.subject}
                </div>
              </div>

              <div className="p-5 bg-surface-alt border border-border-hairline font-body text-xs text-on-surface-variant font-light whitespace-pre-line leading-relaxed">
                {enq.message}
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

