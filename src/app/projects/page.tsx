import { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ProjectsDirectory from "@/components/projects/ProjectsDirectory";
import { getProjects } from "@/lib/supabase/db";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Projects & Monograph Register — ArqNTH Designs LLP",
  description: "Monographic archive of built and realized architectural works across private residential, institutional, and cultural typologies.",
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <main className="min-h-screen bg-background">
      <Header transparentInitially={false} />

      {/* Main Container */}
      <div className="w-full px-6 md:px-16 pt-32 pb-24">
        {/* Title & Introduction */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-6">
            <div>
              <span className="font-label-caps text-label-caps uppercase tracking-[0.25em] text-muted block mb-2">
                Built Works &amp; Spatial Investigations
              </span>
              <h1 className="font-headline text-4xl sm:text-6xl md:text-7xl font-normal text-charcoal tracking-tight">
                PROJECTS
              </h1>
            </div>
            <p className="font-body text-sm md:text-base text-on-surface-variant max-w-md font-light leading-relaxed">
              Every commission represents a direct confrontation with mass, local climate thermodynamics, and the cultural silence of the Indian architectural tradition.
            </p>
          </div>
        </div>

        {/* Dynamic Directory with Grid / List View & Category Filters */}
        <ProjectsDirectory initialProjects={projects} />

        {/* SECTION 2: Works Under Realization */}
        <section className="mt-32 pt-20 border-t border-border-hairline">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div>
              <span className="font-label-caps text-label-caps tracking-[0.25em] uppercase text-muted block mb-2">
                Active Atelier Dossiers
              </span>
              <h3 className="font-headline text-3xl md:text-4xl text-charcoal">
                Works Under Realization
              </h3>
            </div>
            <p className="font-body text-sm text-on-surface-variant max-w-md font-light leading-relaxed">
              Active construction sites, technical mockups, and ongoing rammed-earth prototypes currently undergoing structural peer audit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Forthcoming 01 */}
            <div className="bg-canvas p-8 flex flex-col justify-between group hover:bg-surface-alt transition-colors border border-border-hairline">
              <div>
                <div className="flex items-center justify-between mb-6 text-muted font-label-caps text-label-caps tracking-[0.16em]">
                  <span>PHASE III FOUNDATION</span>
                  <span>2025—2026</span>
                </div>
                <h4 className="font-headline text-2xl text-charcoal mb-3 group-hover:text-muted transition-colors">
                  Dharamsala Buddhist Hermitage
                </h4>
                <p className="font-body text-xs text-on-surface-variant font-light mb-6 leading-relaxed">
                  Stacked dry-stone masonry with timber truss cantilever systems poised on Himalayan slate bedrock.
                </p>
              </div>
              <div className="flex items-center gap-2 font-label-caps text-label-caps text-charcoal uppercase tracking-[0.16em]">
                <span>Field Dossier Active</span>
                <ArrowUpRight size={13} />
              </div>
            </div>

            {/* Forthcoming 02 */}
            <div className="bg-canvas p-8 flex flex-col justify-between group hover:bg-surface-alt transition-colors border border-border-hairline">
              <div>
                <div className="flex items-center justify-between mb-6 text-muted font-label-caps text-label-caps tracking-[0.16em]">
                  <span>SCHEMATIC PERMITTING</span>
                  <span>2026</span>
                </div>
                <h4 className="font-headline text-2xl text-charcoal mb-3 group-hover:text-muted transition-colors">
                  Goa Estuary Institute
                </h4>
                <p className="font-body text-xs text-on-surface-variant font-light mb-6 leading-relaxed">
                  Laterite block research pavilions integrated with tidal brackish mangroves and salt-resistant timber joinery.
                </p>
              </div>
              <div className="flex items-center gap-2 font-label-caps text-label-caps text-charcoal uppercase tracking-[0.16em]">
                <span>Hydrodynamic Study</span>
                <ArrowUpRight size={13} />
              </div>
            </div>

            {/* Forthcoming 03 */}
            <div className="bg-canvas p-8 flex flex-col justify-between group hover:bg-surface-alt transition-colors border border-border-hairline">
              <div>
                <div className="flex items-center justify-between mb-6 text-muted font-label-caps text-label-caps tracking-[0.16em]">
                  <span>MATERIAL EXPERIMENTATION</span>
                  <span>2025</span>
                </div>
                <h4 className="font-headline text-2xl text-charcoal mb-3 group-hover:text-muted transition-colors">
                  Deccan Black Soil Sanctuary
                </h4>
                <p className="font-body text-xs text-on-surface-variant font-light mb-6 leading-relaxed">
                  Monolithic subterranean vaults cast from expanded basalt aggregate and stabilized agricultural regur soil.
                </p>
              </div>
              <div className="flex items-center gap-2 font-label-caps text-label-caps text-charcoal uppercase tracking-[0.16em]">
                <span>Thermal Test Cell</span>
                <ArrowUpRight size={13} />
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}

