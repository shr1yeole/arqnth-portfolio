import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { getNews } from "@/lib/supabase/db";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import NewsletterForm from "@/components/news/NewsletterForm";

export const metadata: Metadata = {
  title: "News & Chronicles — ArqNTH Designs LLP",
  description: "Archival dispatches, critical monographs, biennale essays, and construction chronicles from ArqNTH Designs.",
};

export default async function NewsPage() {
  const allNews = await getNews();
  const featured = allNews.find((n) => n.is_featured) || allNews[0];
  const regularNews = allNews.filter((n) => n.id !== featured.id);

  return (
    <main className="min-h-screen bg-background text-on-surface">
      <Header transparentInitially={false} />

      {/* SECTION 1: Page Header */}
      <section className="w-full px-6 md:px-16 pt-32 pb-14 bg-canvas border-b border-border-hairline">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-gutter items-end">
          <div className="md:col-span-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 bg-charcoal inline-block" />
              <span className="font-label-caps text-label-caps uppercase tracking-[0.25em] text-muted">
                Archival Volume IX / Series 2024–2025
              </span>
            </div>
            <h1 className="font-headline text-4xl sm:text-6xl md:text-7xl font-normal text-charcoal tracking-tight leading-none">
              News &amp; Chronicles
            </h1>
          </div>
          <div className="md:col-span-4 md:text-right">
            <p className="font-body text-sm text-on-surface-variant font-light max-w-sm ml-auto">
              Critical essays, peer-reviewed monographs, exhibition documentation, and site construction dispatches.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 2: Featured Lead Dispatch */}
      {featured && (
        <section className="w-full px-6 md:px-16 py-12 md:py-20 bg-canvas">
          <article className="bg-surface-container-low border border-border-hairline transition-all duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              {/* Visual Column */}
              <div className="lg:col-span-7 relative group overflow-hidden bg-charcoal min-h-[420px] lg:min-h-[580px]">
                <Image
                  src={featured.cover_image}
                  alt={featured.title}
                  fill
                  priority
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-95"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
                <div className="absolute top-6 left-6 bg-charcoal px-3 py-1.5 text-canvas font-label-caps text-label-caps uppercase tracking-[0.2em]">
                  Lead Dispatch
                </div>
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-canvas text-label-caps font-label-caps uppercase tracking-[0.15em] bg-charcoal/80 backdrop-blur-md px-4 py-2.5">
                  <span>{featured.citation_ref || "Biennale Register"}</span>
                  <span>{featured.read_time || "08 Min Read"}</span>
                </div>
              </div>

              {/* Editorial Text Column */}
              <div className="lg:col-span-5 p-8 md:p-14 flex flex-col justify-between space-y-8 bg-canvas">
                <div className="space-y-6">
                  <div className="flex items-center gap-4 text-muted font-label-caps text-label-caps uppercase tracking-[0.18em]">
                    <span>{featured.published_at}</span>
                    <span>•</span>
                    <span>{featured.category || "Monograph"}</span>
                  </div>

                  <h2 className="font-headline text-2xl md:text-4xl text-charcoal leading-tight hover:text-muted transition-colors">
                    <Link href={`/news/${featured.slug}`}>
                      {featured.title}
                    </Link>
                  </h2>

                  <p className="font-body text-sm md:text-base text-on-surface-variant font-light leading-relaxed">
                    {featured.summary}
                  </p>
                </div>

                <div className="pt-8 border-t border-border-hairline flex items-center justify-between">
                  <Link
                    href={`/news/${featured.slug}`}
                    className="inline-flex items-center gap-3 font-label-caps text-label-caps uppercase tracking-[0.2em] text-charcoal hover:text-muted transition-colors"
                  >
                    <span>Read Full Essay</span>
                    <ArrowRight size={14} />
                  </Link>
                  <span className="font-label-caps text-label-caps text-muted">
                    No. 01 / 2024
                  </span>
                </div>
              </div>
            </div>
          </article>
        </section>
      )}

      {/* SECTION 3: Journal Entries & Monographs */}
      <section className="w-full px-6 md:px-16 py-20 bg-surface-alt border-y border-border-hairline">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-muted block mb-2">
              Publications &amp; Critical Discourse
            </span>
            <h3 className="font-headline text-3xl md:text-5xl text-on-surface">
              Journal Entries &amp; Monographs
            </h3>
          </div>
          <div className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-on-surface">
            Quarterly Review 2024 / Q3–Q4
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {regularNews.map((item, idx) => (
            <article
              key={item.id}
              className="bg-canvas border border-border-hairline flex flex-col justify-between group hover:border-charcoal transition-colors duration-200"
            >
              <div>
                <div className="relative w-full aspect-[16/10] bg-surface-container overflow-hidden">
                  <Image
                    src={item.cover_image}
                    alt={item.title}
                    fill
                    className="object-cover grayscale contrast-110 group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute top-4 left-4 bg-charcoal/80 text-canvas font-label-caps text-[0.625rem] px-2 py-1 tracking-widest uppercase">
                    ENTRY 0{idx + 2}
                  </div>
                </div>

                <div className="p-8 space-y-4">
                  <div className="flex items-center justify-between text-muted font-label-caps text-label-caps uppercase tracking-wider text-[0.625rem]">
                    <span>{item.published_at}</span>
                    <span>{item.read_time}</span>
                  </div>

                  <h4 className="font-headline text-xl text-charcoal group-hover:text-muted transition-colors leading-snug">
                    <Link href={`/news/${item.slug}`}>
                      {item.title}
                    </Link>
                  </h4>

                  <p className="font-body text-xs text-on-surface-variant font-light leading-relaxed line-clamp-3">
                    {item.summary}
                  </p>
                </div>
              </div>

              <div className="p-8 pt-0">
                <Link
                  href={`/news/${item.slug}`}
                  className="inline-flex items-center gap-2 font-label-caps text-label-caps uppercase tracking-[0.18em] text-charcoal group-hover:translate-x-1 transition-transform"
                >
                  <span>Open Chronicle</span>
                  <ArrowUpRight size={13} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 4: Selected Press Coverage */}
      <section className="w-full px-6 md:px-16 py-20 bg-canvas border-b border-border-hairline">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Section Title & Meta */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-muted block mb-2">
                Media &amp; Periodicals
              </span>
              <h3 className="font-headline text-3xl md:text-4xl text-on-surface">
                Selected Press Coverage
              </h3>
            </div>
            <p className="font-body text-sm text-on-surface-variant font-light leading-relaxed">
              Critical appraisals, portfolio features, and interviews published in international architectural publications.
            </p>
          </div>

          {/* Press Listings */}
          <div className="lg:col-span-8 space-y-6">
            {[
              {
                outlet: "The Architectural Review (London)",
                date: "October 2024",
                headline: "‘Weight and Solitude: The Monolithic Turn in Indian Practice’",
                feature: "Full Monograph Study of The Monolith House, Delhi",
              },
              {
                outlet: "Domus International",
                date: "August 2024",
                headline: "‘Deccan Tectonics: Carving Space from Basalt Bedrock’",
                feature: "Interview with Principals Nitin Nathani & Aarohi Tandon",
              },
              {
                outlet: "Casabella (Milan)",
                date: "May 2024",
                headline: "‘Hydraulic Heritage: The Ghat Stepwell Library at Varanasi’",
                feature: "Selected Project Dossier & Section Drawings",
              },
              {
                outlet: "El Croquis 226",
                date: "January 2024",
                headline: "‘Emerging Architectural Practices in South Asia’",
                feature: "Monographic Profile & Complete Built Works Portfolio",
              },
            ].map((press, i) => (
              <div
                key={i}
                className="p-6 border border-border-hairline hover:bg-surface-alt transition-colors flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
              >
                <div className="space-y-1">
                  <span className="font-label-caps text-label-caps uppercase tracking-widest text-muted block text-[0.625rem]">
                    {press.outlet} • {press.date}
                  </span>
                  <h4 className="font-headline text-lg text-charcoal font-normal">
                    {press.headline}
                  </h4>
                  <p className="font-body text-xs text-on-surface-variant font-light">
                    {press.feature}
                  </p>
                </div>
                <span className="font-label-caps text-label-caps uppercase tracking-wider text-muted">
                  Archival Copy
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: Newsletter / Archival Dispatch */}
      <section id="dispatch-form" className="w-full bg-charcoal text-canvas px-6 md:px-16 py-24">
        <div className="max-w-4xl mx-auto space-y-10 text-center">
          <div className="space-y-4">
            <span className="font-label-caps text-label-caps uppercase tracking-[0.3em] text-muted block">
              Studio Dispatches • Bi-Monthly Journal
            </span>
            <h3 className="font-headline text-3xl md:text-5xl text-canvas tracking-tight">
              Receive Archival Essays &amp; Building Chronicles
            </h3>
            <p className="font-body text-sm md:text-base text-canvas/70 max-w-xl mx-auto font-light">
              Direct dispatches regarding new project completions, published monograph prints, and academic lectures delivered straight to your desk.
            </p>
          </div>

          <NewsletterForm />
        </div>
      </section>

      <Footer />
    </main>
  );
}
