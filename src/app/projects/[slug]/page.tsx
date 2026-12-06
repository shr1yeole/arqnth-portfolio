import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Header from "@/components/layout/Header";
import ProjectMediaGrid from "@/components/projects/ProjectMediaGrid";
import { getProjectBySlug, getProjects } from "@/lib/supabase/db";
import { ArrowLeft } from "lucide-react";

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
      : [{ url: project.cover_image, title: project.title }];

  return (
    <main className="min-h-screen bg-white text-charcoal">
      <Header transparentInitially={false} />

      <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 md:px-16 pt-24 sm:pt-28 md:pt-36 pb-14 sm:pb-20">
        {/* Back Navigation */}
        <div className="mb-8 sm:mb-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-neutral-500 hover:text-charcoal transition-colors"
          >
            <ArrowLeft size={13} />
            <span>Back to Projects</span>
          </Link>
        </div>

        {/* UPPER SECTION: A (Project Details Left) + B (Brief Description Right) */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 md:gap-12 lg:gap-16 items-start mb-12 sm:mb-16">
          {/* A) Project Details: Name, Category, Date */}
          <div className="md:col-span-5 space-y-5">
            <div>
              <h1 className="font-headline text-3xl sm:text-4xl md:text-5xl font-normal text-charcoal tracking-tight leading-[1.1]">
                {project.title}
              </h1>
            </div>

            <div className="space-y-3 pt-2">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 block">
                  Category
                </span>
                <span className="font-body text-sm sm:text-base text-neutral-800">
                  {project.project_type}
                </span>
              </div>

              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-400 block">
                  Date
                </span>
                <span className="font-body text-sm sm:text-base text-neutral-800">
                  {project.year}
                </span>
              </div>
            </div>
          </div>

          {/* B) Brief Description of the Project */}
          <div className="md:col-span-7">
            <p className="font-body text-sm sm:text-base md:text-[17px] text-neutral-700 font-light leading-relaxed max-w-2xl">
              {project.description}
            </p>
          </div>
        </section>

        {/* C) Drawings and Images */}
        <section>
          <ProjectMediaGrid plates={galleryPlates} projectTitle={project.title} />
        </section>
      </div>
    </main>
  );
}

