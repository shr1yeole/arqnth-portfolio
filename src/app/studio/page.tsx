import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getTeam } from "@/lib/supabase/db";

export const metadata: Metadata = {
  title: "Studio — Architectural Practice & Spatial Monograph",
  description: "An architectural monograph practice cultivating radical spatial discipline, monolithic thermal mass, and timeless modern silence across the Indian subcontinent.",
};

export default async function StudioPage() {
  const team = await getTeam();

  return (
    <main className="min-h-screen bg-background">
      <Header transparentInitially={true} />

      {/* SECTION 1: Studio Hero */}
      <section className="relative w-full -mt-20 overflow-hidden bg-charcoal min-h-[942px] flex flex-col justify-end">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWoW3PGmhDNmc7vmb9DWlCvVkDl8YcdHM0oy-n19tcHo9tgw5ZtsRDnl52ST8wf73CBkJeUueulZP2iVgdjQRrTYNzw8_hOX_TGRpP6hz8602vX4VfIH9i5z3KyyzdC8d6cJLQkA8wVX4IEfy7vlIBAT9DhIGcEE1MkZUyRi8Gn4EaLpt06y_cTTgyThgWLQkVFrdaooHEkZZ85ySbm2X1BlCDiSmGRulDNcAsEFwS"
            alt="Monolithic exposed fair-faced concrete pavilion cantilevered over an expansive calm reflecting water pool"
            fill
            priority
            className="object-cover opacity-85 scale-[1.02] transform transition-transform duration-1000 ease-out"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />
        </div>

        {/* Editorial Overlay Content */}
        <div className="relative z-10 w-full px-6 md:px-16 pt-36 pb-16 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-24 opacity-80 text-canvas">
            <span className="font-label-caps text-label-caps uppercase tracking-[0.25em]">
              Tectonic Monograph Vol. VII
            </span>
            <div className="flex items-center gap-6">
              <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] hidden sm:inline">
                28°36&apos;50.0&quot;N 77°12&apos;32.4&quot;E
              </span>
              <span className="font-label-caps text-label-caps uppercase tracking-[0.2em]">
                Fascicle 01 // 2025
              </span>
            </div>
          </div>

          <div className="max-w-5xl">
            <span className="font-label-caps text-label-caps uppercase tracking-[0.3em] text-canvas/70 block mb-6">
              The Architecture of Stillness &amp; Thermal Mass
            </span>
            <h1 className="font-headline text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal text-canvas tracking-tight leading-[1.05] mb-8">
              Architecture as a Dialogue Between Light, Mass, and Human Stillness.
            </h1>
            <p className="font-body text-canvas/80 text-lg md:text-xl max-w-2xl font-light leading-relaxed mb-10">
              Rooted in the extreme climate conditions of the subcontinent, the studio designs spaces of tectonic permanence—where concrete, basalt, and rammed earth temper atmospheric turbulence into sanctuaries of contemplative calm.
            </p>
            <div className="flex items-center gap-6">
              <a
                href="#philosophy"
                className="inline-flex items-center gap-3 px-8 py-4 bg-canvas text-charcoal hover:bg-surface-alt transition-colors font-label-caps text-label-caps uppercase tracking-[0.2em]"
              >
                <span>Read Philosophy</span>
                <ArrowRight size={14} />
              </a>
              <Link
                href="/projects"
                className="hidden sm:inline-flex items-center gap-3 px-8 py-4 border border-canvas/40 text-canvas hover:bg-canvas/10 transition-colors font-label-caps text-label-caps uppercase tracking-[0.2em]"
              >
                <span>Monograph Archive</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Studio Philosophy */}
      <section id="philosophy" className="w-full px-6 md:px-16 py-24 md:py-36 bg-canvas border-b border-border-hairline">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-gutter">
          {/* Left Column Indicator */}
          <div className="md:col-span-4 flex flex-col justify-between space-y-6">
            <div>
              <span className="font-label-caps text-label-caps uppercase tracking-[0.25em] text-muted block mb-3">
                01 / Studio Philosophy
              </span>
              <h2 className="font-headline text-2xl md:text-3xl text-charcoal block">
                The Discipline of Mass &amp; Void
              </h2>
            </div>
            <div className="hidden md:block pr-8">
              <div className="w-12 h-[1px] bg-charcoal mb-6" />
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                In pursuit of silence over novelty; tectonic honesty over structural subterfuge. Every elevation responds to climate, sun angle, and regional memory.
              </p>
            </div>
          </div>

          {/* Right Column Body Essay */}
          <div className="md:col-span-8 space-y-8 font-light text-on-surface-variant leading-relaxed text-base md:text-lg">
            <p className="font-headline text-2xl md:text-3xl text-charcoal font-normal leading-snug">
              &ldquo;We do not build to decorate horizons. We carve inward into geologic gravity, creating thresholds where daylight is calibrated, thermal inertia is achieved, and time decelerates.&rdquo;
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-6 border-t border-border-hairline text-sm">
              <div className="space-y-3">
                <span className="font-label-caps text-label-caps uppercase tracking-widest text-charcoal block">
                  I. Climatic Equilibrium
                </span>
                <p>
                  Rejecting mechanical dependency, our structural envelopes use 450mm post-tensioned basalt massings, evaporative cooling cisterns, and aerodynamic wind conduits to preserve internal stillness.
                </p>
              </div>
              <div className="space-y-3">
                <span className="font-label-caps text-label-caps uppercase tracking-widest text-charcoal block">
                  II. Provenance of Material
                </span>
                <p>
                  Zero synthetic finishes. All stones are sourced within regional geologic radii—quarried Deccan trap basalt, Makrana white marble, and riverbed silt clay fired into dense monolithic elements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Domains of Inquiry (Structural Typologies) */}
      <section className="w-full px-6 md:px-16 py-20 bg-surface-alt border-b border-border-hairline">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <span className="font-label-caps text-label-caps uppercase tracking-[0.25em] text-muted block mb-2">
              02 / Domains of Inquiry
            </span>
            <h2 className="font-headline text-3xl md:text-5xl text-charcoal">Structural Typologies</h2>
          </div>
          <p className="font-body text-sm text-on-surface-variant max-w-md font-light">
            Programmatic methodologies executed from institutional masterplanning to intimate sacred sanctuaries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-0 border-t border-l border-border-hairline">
          {/* Domain 1 */}
          <div className="p-8 md:p-10 border-r border-b border-border-hairline bg-canvas flex flex-col justify-between group hover:bg-surface-bright transition-colors duration-200">
            <div>
              <span className="font-label-caps text-label-caps text-muted uppercase tracking-[0.2em] block mb-10">
                I. Architecture &amp; Institutional
              </span>
              <h3 className="font-headline text-xl text-charcoal mb-4">Campuses &amp; Civic Form</h3>
              <p className="font-body text-xs text-on-surface-variant leading-relaxed font-light">
                Public research institutions, university complexes, and cultural archives configured through rhythmic colonnades and deep covered cloisters.
              </p>
            </div>
            <div className="pt-8 font-label-caps text-label-caps uppercase tracking-widest text-muted">
              4 Commissions Realized
            </div>
          </div>

          {/* Domain 2 */}
          <div className="p-8 md:p-10 border-r border-b border-border-hairline bg-canvas flex flex-col justify-between group hover:bg-surface-bright transition-colors duration-200">
            <div>
              <span className="font-label-caps text-label-caps text-muted uppercase tracking-[0.2em] block mb-10">
                II. Domestic Sanctuaries
              </span>
              <h3 className="font-headline text-xl text-charcoal mb-4">Monolithic Residences</h3>
              <p className="font-body text-xs text-on-surface-variant leading-relaxed font-light">
                Private dwellings conceived as inward-facing stone bastions, prioritizing internal acoustic isolation and water courtyard microclimates.
              </p>
            </div>
            <div className="pt-8 font-label-caps text-label-caps uppercase tracking-widest text-muted">
              9 Residences Built
            </div>
          </div>

          {/* Domain 3 */}
          <div className="p-8 md:p-10 border-r border-b border-border-hairline bg-canvas flex flex-col justify-between group hover:bg-surface-bright transition-colors duration-200">
            <div>
              <span className="font-label-caps text-label-caps text-muted uppercase tracking-[0.2em] block mb-10">
                III. Conservation &amp; Adaptive Reuse
              </span>
              <h3 className="font-headline text-xl text-charcoal mb-4">Historic Restoration</h3>
              <p className="font-body text-xs text-on-surface-variant leading-relaxed font-light">
                Surgical intervention within seventeenth- and eighteenth-century havelis, stepwells, and British colonial stone structures.
              </p>
            </div>
            <div className="pt-8 font-label-caps text-label-caps uppercase tracking-widest text-muted">
              3 Heritage Registries
            </div>
          </div>

          {/* Domain 4 */}
          <div className="p-8 md:p-10 border-r border-b border-border-hairline bg-canvas flex flex-col justify-between group hover:bg-surface-bright transition-colors duration-200">
            <div>
              <span className="font-label-caps text-label-caps text-muted uppercase tracking-[0.2em] block mb-10">
                IV. Spatial Joinery &amp; Specimen
              </span>
              <h3 className="font-headline text-xl text-charcoal mb-4">Bespoke Furniture &amp; Craft</h3>
              <p className="font-body text-xs text-on-surface-variant leading-relaxed font-light">
                Custom oversized pivot doors, carved monolithic stone sinks, and handcrafted architectural hardware cast in raw bronze.
              </p>
            </div>
            <div className="pt-8 font-label-caps text-label-caps uppercase tracking-widest text-muted">
              Atelier Production
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: Built Catalogue (Selected Works Preview) */}
      <section className="w-full px-6 md:px-16 py-24 md:py-36 bg-canvas border-b border-border-hairline">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-16 pb-4 border-b border-border-hairline">
          <div>
            <span className="font-label-caps text-label-caps uppercase tracking-[0.25em] text-muted block mb-2">
              03 / Built Catalogue
            </span>
            <h2 className="font-headline text-3xl md:text-5xl text-charcoal">Selected Works Preview</h2>
          </div>
          <div className="font-label-caps text-label-caps uppercase text-muted tracking-[0.2em] mt-4 sm:mt-0">
            Plates 140 – 143
          </div>
        </div>

        {/* Asymmetrical Layout: Tall Portrait + Wide Landscape */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-gutter mb-20 items-start">
          {/* Tall Portrait Work (5 Cols) */}
          <Link href="/projects/the-monolith-house" className="md:col-span-5 flex flex-col group cursor-pointer">
            <div className="relative w-full aspect-[3/4] overflow-hidden bg-surface-container-high mb-4">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_wAT2FH4zoJZfyoSNkzHstt_J1lo9hA4xR_o7YCEDvEIWO9eLvL_2cKNGzdH_mQm6iE0H0_vqJPxWWmca9MBTsiK-R6d6_moy9iDk5wBcsmx2NnezPtDysD2mG3B3Qjd-IhkP8QwiOBwBgVsnXW3rpmlh48CNI0ToqFHvw0E1xbJUd8yJMqfMaolZGYbLCiXlnsAkaVNWuSz0sQG0pnhiqhxIRjLNGJkZkpsao3Gb"
                alt="Haveli of the Sunken Court concrete and sandstone interior court"
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </div>
            <div className="flex justify-between items-baseline pt-2">
              <h3 className="font-headline text-xl text-charcoal group-hover:text-muted transition-colors">
                Haveli of the Sunken Court
              </h3>
              <span className="font-label-caps text-label-caps text-muted">Jodhpur • 2023</span>
            </div>
            <p className="font-body text-xs text-on-surface-variant font-light mt-1">
              Monolithic sandstone extraction and subterranean water cisterns.
            </p>
          </Link>

          {/* Wide Landscape Work (7 Cols) */}
          <Link href="/projects/vayu-pavilion" className="md:col-span-7 flex flex-col group cursor-pointer md:mt-16">
            <div className="relative w-full aspect-[16/10] overflow-hidden bg-surface-container-high mb-4">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBJnE3aH3vQUUngGqLVStjYKm1HX_fiHlEICqGhMomFd2BjVWEV4tXjhHqDiFQjOKMR2SbG90OWbvW9U2V3kHO0xyJaAedtnGb5n8LAPrGBDO0CszapkwUhbqqZkwsdLdMNqPMlARO2yjR-ylAfe6URpa6BOphcixDcfBsAH9Jldwe_bLemNS1ULc-3TvAvnq4t6XuSv2_r-vTiC7mMGWG0Cu7Kd7CpmlXoDkQXchS"
                alt="Terrace of Quiet Inscription stepped reservoir and sandstone platforms"
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 60vw"
              />
            </div>
            <div className="flex justify-between items-baseline pt-2">
              <h3 className="font-headline text-xl text-charcoal group-hover:text-muted transition-colors">
                Terrace of Quiet Inscription
              </h3>
              <span className="font-label-caps text-label-caps text-muted">Varanasi • 2022</span>
            </div>
            <p className="font-body text-xs text-on-surface-variant font-light mt-1">
              Civic water-harvesting stepwell reconnecting historical water management with public assembly.
            </p>
          </Link>
        </div>
      </section>

      {/* SECTION 5: Leadership of the Practice */}
      <section className="w-full px-6 md:px-16 py-24 md:py-36 bg-surface-alt border-b border-border-hairline">
        <div className="max-w-3xl mb-16">
          <span className="font-label-caps text-label-caps uppercase tracking-[0.25em] text-muted block mb-2">
            04 / Principals &amp; Custodians
          </span>
          <h2 className="font-headline text-3xl md:text-5xl text-charcoal mb-4">
            Leadership of the Practice
          </h2>
          <p className="font-body text-sm text-on-surface-variant font-light leading-relaxed">
            The practice is directed by founding partners combining three decades of international field practice, academic research at CEPT &amp; ETH Zürich, and material authorship.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-gutter">
          {team.map((member) => (
            <div key={member.id} className="flex flex-col bg-canvas border border-border-hairline p-8 md:p-10">
              <div className="relative w-full aspect-[4/5] bg-surface-container-high overflow-hidden mb-8">
                <Image
                  src={member.image_url}
                  alt={member.name}
                  fill
                  className="object-cover grayscale contrast-110"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="font-headline text-2xl text-charcoal">{member.name}</h3>
                  <span className="font-label-caps text-label-caps text-muted uppercase tracking-[0.15em] block mt-1">
                    {member.role} {member.credentials && `• ${member.credentials}`}
                  </span>
                </div>
                <p className="font-body text-xs text-on-surface-variant font-light leading-relaxed">
                  {member.biography}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 6: The Atelier & Material Archive */}
      <section className="w-full px-6 md:px-16 py-24 md:py-36 bg-canvas border-b border-border-hairline">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-gutter mb-16 items-end">
          <div className="md:col-span-6">
            <span className="font-label-caps text-label-caps uppercase tracking-[0.25em] text-muted block mb-2">
              05 / The Atelier
            </span>
            <h2 className="font-headline text-3xl md:text-5xl text-charcoal">
              Tactile Practice &amp; Material Archive
            </h2>
          </div>
          <div className="md:col-span-6 md:pl-8">
            <p className="font-body text-sm text-on-surface-variant font-light leading-relaxed">
              We construct physical models before digital simulations. Our New Delhi workshop maintains over three hundred mineral specimens, hand-cut basswood massing mockups, and joinery prototypes.
            </p>
          </div>
        </div>

        {/* Curated Mosaic Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="relative aspect-[4/3] bg-surface-container-high overflow-hidden group">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAMsJArPjgLzQNnn6d6mthQ4kswZ2y8N_pSLBKDsGlbsvAEBSjugwPvLwWRzgyHbNNKjIQlc2qVqp9BiHo3Dmn__bnBD0cqv9GOBqOcZnHZsua0H9U6YFkhlrP34RJ1Hpf1vP4hfnKoiF_HvgUKO9lj2-qZon_SLPlfQ8lqwI_E_yxM7TDsjgvTiZPekf2uytrgwSjUEVCa5IGoJDindhHvPV9FEEj2X_2j3tFpsPVL"
              alt="Material archive drawer showing raw stone specimens"
              fill
              className="object-cover grayscale contrast-105 group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute bottom-4 left-4 font-label-caps text-label-caps text-canvas bg-charcoal/80 px-2.5 py-1 tracking-widest uppercase">
              SPECIMEN 01: DECCAN TRAP BASALT
            </div>
          </div>

          <div className="relative aspect-[4/3] bg-surface-container-high overflow-hidden group">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAV7053wgcjQ5NXdp66SbEDnNH5v-umjLjKbcVmXQROfMVTbt4QoN8fuyffJE68ULOHhlSefL_BiUyW4oEsI55a8OBPUcceiVayPw0yelBMHBWQ6vI9YVLABil-RDi9w28WZg6qhWEqcFCoG0kNQssnfoAopfJCsYi7s8ohii_rBhrlbdQzvYRgaLpN8OS1vGSxDmB0LkzQuqnYE023nHkI-a5ZK6wW-gzCmt8KSneC"
              alt="Basswood physical model under natural north light"
              fill
              className="object-cover grayscale contrast-105 group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute bottom-4 left-4 font-label-caps text-label-caps text-canvas bg-charcoal/80 px-2.5 py-1 tracking-widest uppercase">
              STUDY 02: 1:50 BASSWOOD CLOISTER
            </div>
          </div>

          <div className="relative aspect-[4/3] bg-surface-container-high overflow-hidden group">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnPgHjAAW0m5dr8OEeLUmYhrhZwJHHRChliZzPjtD0I3Q5GCbE8ZRdqi9HPTGgiKwZQKDtYYkTo8jQW4-L1cThrq_rli7rcXvRTfnzkFXYAEvvj9EKU2WnR_cbA34CJszykIBJdwA8hdOPeX3gz65nIwTe-i_7eLPe6Drwg4W7_vuxF7fSHwZym0UA9_2_uZtVCVAhz4_S_rNLO5Bg9raNsIP6RHY-Ye-65McKaOXq"
              alt="Hand-planed timber joinery test prototype"
              fill
              className="object-cover grayscale contrast-105 group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute bottom-4 left-4 font-label-caps text-label-caps text-canvas bg-charcoal/80 px-2.5 py-1 tracking-widest uppercase">
              JOINERY 03: 3.8M TEAK PIVOT CASING
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: Monograph Catalogue 2025 CTA */}
      <section className="w-full px-6 md:px-16 py-28 md:py-36 bg-charcoal text-canvas">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-gutter items-center">
          <div className="md:col-span-8 space-y-6">
            <span className="font-label-caps text-label-caps uppercase tracking-[0.3em] text-muted block">
              Monograph Catalogue 2025
            </span>
            <h2 className="font-headline text-3xl md:text-5xl lg:text-6xl text-canvas leading-[1.1]">
              Explore the Full Monograph of Realized Works &amp; Drawings.
            </h2>
            <p className="font-body text-base md:text-lg text-canvas/70 max-w-2xl font-light">
              Comprehensive project index including complete sectional axonometrics, thermodynamic studies, structural details, and chronological photographic chronicles.
            </p>
          </div>
          <div className="md:col-span-4 flex flex-col md:items-end justify-center pt-8 md:pt-0">
            <Link
              href="/projects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-4 px-8 py-5 bg-canvas text-charcoal hover:bg-surface-alt transition-colors font-label-caps text-label-caps uppercase tracking-[0.25em] text-center"
            >
              <span>Explore Projects Index</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

