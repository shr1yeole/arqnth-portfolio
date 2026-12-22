import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Header from "@/components/layout/Header";
import { getProjectBySlug, getProjects } from "@/lib/supabase/db";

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

  // Fallback gallery images if project has only cover image
  const galleryPlates =
    project.gallery_images && project.gallery_images.length > 0
      ? project.gallery_images
      : [{ url: project.cover_image, title: project.title, caption: project.description }];

  return (
    <main className="min-h-screen bg-white text-on-surface">
      <Header transparentInitially={true} />

      {/* 1. Primary Project Image Full-Screen Below Header (1920x1080 / 16:9) with Title & Location at Top-Left */}
      <div className="w-full flex flex-col">
        <div className="h-[76px] sm:h-[100px] md:h-[136px] shrink-0" aria-hidden="true" />
        <section className="relative w-full max-w-[1920px] mx-auto aspect-[16/9] overflow-hidden bg-neutral-100">
          <Image
            src={project.cover_image}
            alt={project.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1920px) 100vw, 1920px"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-transparent pointer-events-none" />
          <div className="absolute top-5 left-5 sm:top-8 sm:left-8 md:top-12 md:left-16 z-10 max-w-2xl">
            <h1 className="font-headline text-xl sm:text-3xl md:text-5xl font-bold uppercase tracking-tight text-white leading-tight">
              {project.title}
            </h1>
            <p className="font-body italic text-xs sm:text-sm md:text-base text-white/90 mt-1">
              {project.location}
            </p>
          </div>
        </section>
      </div>

      {/* 2. Centered Project Details */}
      <section className="w-full max-w-3xl mx-auto px-5 sm:px-8 md:px-12 py-14 sm:py-20 md:py-24 text-center">
        <div className="font-body italic text-xs sm:text-sm text-neutral-500 uppercase tracking-[0.18em] mb-5">
          {project.project_type} &bull; {project.year}
          {project.area ? ` • ${project.area}` : ""}
        </div>

        <p className="font-body text-sm sm:text-base md:text-lg text-charcoal font-normal leading-relaxed mb-4">
          {project.short_description}
        </p>

        <p className="font-body text-xs sm:text-sm text-on-surface-variant font-normal leading-relaxed">
          {project.description}
        </p>
      </section>

      {/* 3. Architectural Drawing & Visual Plates */}
      <section className="w-full px-4 sm:px-6 md:px-16 pb-16 sm:pb-20 md:pb-24 bg-white">
        <div className="mb-6 sm:mb-8">
          <h2 className="font-headline font-bold text-2xl sm:text-3xl text-charcoal">
            Architectural Drawing &amp; Visual Plates
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 md:gap-6">
          {/* Orthographic Floor Plan Drawing */}
          <div className="w-full aspect-[16/10] bg-canvas border border-border-hairline relative flex items-center justify-center overflow-hidden p-3 sm:p-4">
            <svg
              className="w-full h-full text-charcoal/80 stroke-current fill-none stroke-[0.8]"
              viewBox="0 0 800 450"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <pattern id="arch-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#f0f0f0" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#arch-grid)" stroke="none" />
              <rect x="60" y="40" width="680" height="370" stroke="#111111" strokeWidth="1.5" />
              <rect x="60" y="40" width="180" height="370" fill="#f4f4f2" stroke="#111111" strokeWidth="2" />
              <rect x="560" y="40" width="180" height="370" fill="#f4f4f2" stroke="#111111" strokeWidth="2" />
              <rect x="290" y="110" width="220" height="230" stroke="#111111" strokeDasharray="4 2" />
              <circle cx="400" cy="225" r="45" stroke="#111111" strokeWidth="0.8" />
              <circle cx="400" cy="225" r="3" fill="#111111" />
              <line x1="60" y1="20" x2="740" y2="20" stroke="#777777" strokeWidth="0.6" />
              <line x1="60" y1="15" x2="60" y2="25" stroke="#777777" strokeWidth="0.6" />
              <line x1="740" y1="15" x2="740" y2="25" stroke="#777777" strokeWidth="0.6" />
              <text x="400" y="15" fill="#777777" fontSize="9" fontFamily="var(--font-montserrat), sans-serif" letterSpacing="2" textAnchor="middle">
                34.00 METERS EAST-WEST FACING
              </text>
              <line x1="400" y1="40" x2="400" y2="410" stroke="#ba1a1a" strokeWidth="0.75" strokeDasharray="6 4" />
              <text x="150" y="225" fill="#111111" fontSize="10" fontFamily="var(--font-montserrat), sans-serif" textAnchor="middle">
                THERMAL VAULT
              </text>
              <text x="650" y="225" fill="#111111" fontSize="10" fontFamily="var(--font-montserrat), sans-serif" textAnchor="middle">
                ATELIER CORE
              </text>
              <text x="400" y="230" fill="#111111" fontSize="9" fontFamily="var(--font-montserrat), sans-serif" textAnchor="middle">
                CISTERN
              </text>
            </svg>
          </div>

          {/* Project Gallery Images (Images Only, No Text Overlays) */}
          {galleryPlates.map((plate, idx) => (
            <div
              key={plate.url + idx}
              className="relative w-full aspect-[16/10] bg-neutral-100 overflow-hidden"
            >
              <Image
                src={plate.url}
                alt={plate.title || `${project.title} image ${idx + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

