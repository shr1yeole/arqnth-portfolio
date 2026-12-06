import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import DepthRunway from "@/components/projects/DepthRunway";
import { getProjectBySlug, getProjects } from "@/lib/supabase/db";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} — ArqNTH Designs LLP`,
    description: project.short_description || project.description.slice(0, 160),
    openGraph: {
      title: `${project.title} | ArqNTH Designs LLP`,
      description: project.short_description || project.description.slice(0, 160),
      images: [{ url: project.cover_image, width: 1200, height: 630, alt: project.title }],
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const allProjects = await getProjects();
  const relatedProjects = allProjects.filter((p) => p.slug !== project.slug).slice(0, 4);

  // Fallback gallery images if project has only cover image
  const galleryPlates =
    project.gallery_images && project.gallery_images.length > 0
      ? project.gallery_images
      : [{ url: project.cover_image, title: project.title, caption: project.description }];

  return (
    <main className="min-h-screen bg-background text-on-surface">
      <Header transparentInitially={false} />

      {/* Top Breadcrumb & Project Header */}
      <div className="w-full px-4 sm:px-6 md:px-16 pt-20 sm:pt-24 md:pt-28 pb-6 border-b border-border-hairline">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-label-caps text-label-caps uppercase tracking-[0.2em] text-muted hover:text-charcoal transition-colors"
          >
            <ArrowLeft size={13} />
            <span>Return to Projects Register</span>
          </Link>
          <div className="font-label-caps text-label-caps uppercase tracking-widest text-muted">
            Monograph Entry // {project.year}
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pt-4">
          <div>
            <span className="font-label-caps text-label-caps uppercase tracking-[0.25em] text-muted block mb-2">
              {project.location} • {project.project_type}
            </span>
            <h1 className="font-headline text-3xl sm:text-5xl md:text-6xl font-normal text-charcoal tracking-tight">
              {project.title}
            </h1>
          </div>
          {project.area && (
            <div className="text-left md:text-right">
              <span className="font-label-caps text-label-caps text-muted uppercase tracking-widest block">
                Total Enclosed Area
              </span>
              <span className="font-headline text-xl text-charcoal">{project.area}</span>
            </div>
          )}
        </div>
      </div>

      {/* PHASE 9.1 & 9.2: 3D DEPTH RUNWAY ENGINE */}
      <DepthRunway plates={galleryPlates} projectTitle={project.title} />

      {/* PHASE 9.3: ARCHITECTURAL DOSSIER & SPECIFICATIONS */}
      <section className="w-full px-4 sm:px-6 md:px-16 py-10 sm:py-14 md:py-20 bg-canvas border-b border-border-hairline">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-gutter">
          {/* Left Column: Project Narrative & Concept */}
          <div className="md:col-span-8 space-y-8">
            <div>
              <span className="font-label-caps text-label-caps uppercase tracking-[0.25em] text-muted block mb-3">
                01 / Curatorial Brief
              </span>
              <h2 className="font-headline text-2xl md:text-4xl text-charcoal mb-6 leading-snug">
                {project.short_description || project.title}
              </h2>
              <div className="w-16 h-[1px] bg-charcoal mb-8" />
              <p className="font-body text-base md:text-lg text-on-surface-variant font-light leading-relaxed whitespace-pre-line">
                {project.description}
              </p>
            </div>

            {project.design_approach && (
              <div className="pt-8 border-t border-border-hairline space-y-4">
                <span className="font-label-caps text-label-caps uppercase tracking-[0.25em] text-muted block">
                  02 / Tectonic Approach &amp; Climate Strategy
                </span>
                <p className="font-body text-sm md:text-base text-on-surface-variant font-light leading-relaxed">
                  {project.design_approach}
                </p>
              </div>
            )}

            {/* 03 / Architectural Orthographic Floor Plan Drawing (Stitch Phase 9.4) */}
            <div className="pt-10 border-t border-border-hairline space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-label-caps text-label-caps uppercase text-charcoal tracking-[0.18em]">
                  Drawing Ref: GA-PL-02 // Ground Floor Plan &amp; Impluvium Cut
                </span>
                <span className="font-label-caps text-label-caps text-muted uppercase tracking-wider text-xs">
                  Scale 1:100 @ A1
                </span>
              </div>

              {/* Vector Architectural Line Drawing Representation */}
              <div className="w-full aspect-[16/9] bg-canvas border border-border-hairline relative flex items-center justify-center overflow-hidden p-6 shadow-sm">
                <svg
                  className="w-full h-full text-charcoal/80 stroke-current fill-none stroke-[0.8]"
                  viewBox="0 0 800 450"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Grid background */}
                  <defs>
                    <pattern id="arch-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f0f0f0" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#arch-grid)" stroke="none" />

                  {/* Perimeter boundary */}
                  <rect x="60" y="40" width="680" height="370" stroke="#111111" strokeWidth="1.5" />

                  {/* Thick structural concrete shear walls */}
                  <rect x="60" y="40" width="180" height="370" fill="#f4f4f2" stroke="#111111" strokeWidth="2" />
                  <rect x="560" y="40" width="180" height="370" fill="#f4f4f2" stroke="#111111" strokeWidth="2" />

                  {/* Central Courtyard / Impluvium */}
                  <rect x="290" y="110" width="220" height="230" stroke="#111111" strokeDasharray="4 2" />
                  <circle cx="400" cy="225" r="45" stroke="#111111" strokeWidth="0.8" />
                  <circle cx="400" cy="225" r="3" fill="#111111" />

                  {/* Dimension markers and arrows */}
                  <line x1="60" y1="20" x2="740" y2="20" stroke="#777777" strokeWidth="0.6" />
                  <line x1="60" y1="15" x2="60" y2="25" stroke="#777777" strokeWidth="0.6" />
                  <line x1="740" y1="15" x2="740" y2="25" stroke="#777777" strokeWidth="0.6" />
                  <text x="400" y="15" fill="#777777" fontSize="9" fontFamily="Inter" letterSpacing="2" textAnchor="middle">
                    34.00 METERS EAST-WEST FACING
                  </text>

                  {/* Axial Sightlines */}
                  <line x1="400" y1="40" x2="400" y2="410" stroke="#ba1a1a" strokeWidth="0.75" strokeDasharray="6 4" />
                  <text x="410" y="70" fill="#ba1a1a" fontSize="8" fontFamily="Inter">
                    SOLAR NOON MERIDIAN
                  </text>

                  {/* Room Labels */}
                  <text x="150" y="225" fill="#111111" fontSize="10" fontFamily="Inter" textAnchor="middle">
                    THERMAL VAULT
                  </text>
                  <text x="650" y="225" fill="#111111" fontSize="10" fontFamily="Inter" textAnchor="middle">
                    ATELIER CORE
                  </text>
                  <text x="400" y="230" fill="#111111" fontSize="9" fontFamily="Inter" textAnchor="middle">
                    CISTERN
                  </text>
                </svg>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between text-muted font-label-caps text-label-caps text-xs">
                <span>FIGURE 1.1 — PRIMARY CONCRETE EMBANKMENT SHEAR AXIS</span>
                <span>AUTODESK MONOGRAPH EXPORT // ARCHIVE REGISTER</span>
              </div>
            </div>
          </div>

          {/* Right Column: Credits & Technical Register Panel */}
          <div className="md:col-span-4 bg-surface-alt p-5 sm:p-8 md:p-10 border border-border-hairline space-y-6">
            <div>
              <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-muted block mb-1.5">
                Monograph Index
              </span>
              <h3 className="font-headline text-xl text-charcoal">Architectural Credits</h3>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-1 gap-4 font-body text-xs">
              <div className="pb-3 border-b border-border-hairline">
                <span className="font-label-caps text-label-caps uppercase tracking-widest text-muted block mb-1">
                  Principal Architect
                </span>
                <span className="font-medium text-charcoal">
                  {project.credits?.principal_architect || "Nirupam Kadam"}
                </span>
              </div>

              <div className="pb-3 border-b border-border-hairline">
                <span className="font-label-caps text-label-caps uppercase tracking-widest text-muted block mb-1">
                  Lead Designer
                </span>
                <span className="font-medium text-charcoal">
                  {project.credits?.lead_designer || "ArqNTH Studio Team"}
                </span>
              </div>

              <div className="pb-3 border-b border-border-hairline">
                <span className="font-label-caps text-label-caps uppercase tracking-widest text-muted block mb-1">
                  Structural Engineering
                </span>
                <span className="font-medium text-charcoal">
                  {project.credits?.structural_engineer || "Er. Vikramaditya Shah & Partners"}
                </span>
              </div>

              <div className="pb-3 border-b border-border-hairline">
                <span className="font-label-caps text-label-caps uppercase tracking-widest text-muted block mb-1">
                  Landscape Collaborator
                </span>
                <span className="font-medium text-charcoal">
                  {project.credits?.landscape_collaborator || "Studio Vana"}
                </span>
              </div>

              <div className="col-span-2 md:col-span-1">
                <span className="font-label-caps text-label-caps uppercase tracking-widest text-muted block mb-1">
                  Photography
                </span>
                <span className="font-medium text-charcoal">
                  {project.credits?.photography || "Studio Archive"}
                </span>
              </div>
            </div>

            <div className="pt-6 border-t border-border-hairline">
              <Link
                href="/contact-career"
                className="w-full inline-flex items-center justify-center gap-2 py-3 bg-charcoal text-canvas hover:bg-graphite transition-colors font-label-caps text-label-caps uppercase tracking-[0.2em]"
              >
                <span>Commission Inquiry</span>
                <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* PHASE 9.4: TACTILE MATERIALITY & SPECIMEN REGISTER */}
      {project.additional_content?.materials && (
        <section className="w-full px-4 sm:px-6 md:px-16 py-10 sm:py-14 md:py-20 bg-surface-alt border-b border-border-hairline">
          <div className="max-w-3xl mb-8 sm:mb-12">
            <span className="font-label-caps text-label-caps uppercase tracking-[0.25em] text-muted block mb-2">
              Tectonic Materiality
            </span>
            <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl text-charcoal mb-3">
              Tactile Materiality &amp; Specimen Register
            </h2>
            <p className="font-body text-xs sm:text-sm text-on-surface-variant font-light leading-relaxed">
              Every material utilized in {project.title} is specified according to strict mineral provenance, structural load capacity, and natural weathering characteristics.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {project.additional_content.materials.map((mat) => (
              <div
                key={mat.name}
                className="bg-canvas p-3.5 sm:p-5 border border-border-hairline flex flex-col justify-between"
              >
                <div>
                  <span className="font-label-caps text-[10px] sm:text-label-caps uppercase tracking-widest text-muted block mb-2 sm:mb-3 line-clamp-1">
                    {mat.origin}
                  </span>
                  <h3 className="font-headline text-base sm:text-xl text-charcoal mb-1.5">{mat.name}</h3>
                  <div className="text-[10px] sm:text-xs text-muted font-label-caps uppercase tracking-wide mb-3">
                    Finish: {mat.finish}
                  </div>
                </div>
                <p className="font-body text-[11px] sm:text-xs text-on-surface-variant font-light leading-relaxed pt-3 border-t border-border-hairline">
                  {mat.spec}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* PHASE 9.5: RELATED MONOGRAPHS IN REGISTER (2x2 Grid) */}
      {relatedProjects.length > 0 && (
        <section className="w-full px-4 sm:px-6 md:px-16 py-12 sm:py-16 md:py-20 bg-canvas">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 sm:mb-12 gap-4">
            <div>
              <span className="font-label-caps text-label-caps uppercase tracking-[0.25em] text-muted block mb-2">
                Comparative Studies
              </span>
              <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl text-charcoal">
                Related Monographs in the Register
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 font-label-caps text-label-caps uppercase tracking-[0.2em] text-charcoal hover:text-muted transition-colors group"
            >
              <span>Explore Complete Archive</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {relatedProjects.map((rel) => (
              <Link
                key={rel.id}
                href={`/projects/${rel.slug}`}
                className="group flex flex-col space-y-2 sm:space-y-3"
              >
                <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] bg-surface-container overflow-hidden border border-border-hairline">
                  <Image
                    src={rel.cover_image}
                    alt={rel.title}
                    fill
                    className="object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
                <div className="flex justify-between items-baseline gap-2 pt-0.5">
                  <h3 className="font-headline text-sm sm:text-lg text-charcoal group-hover:text-muted transition-colors line-clamp-1">
                    {rel.title}
                  </h3>
                  <span className="font-label-caps text-[10px] sm:text-label-caps text-muted shrink-0">{rel.year}</span>
                </div>
                <p className="font-label-caps text-[10px] sm:text-label-caps text-muted uppercase tracking-wider line-clamp-1">
                  {rel.location} • {rel.project_type}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}

