"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Project } from "@/types";
import { LayoutGrid, ListFilter, ArrowUpRight } from "lucide-react";

interface ProjectsDirectoryProps {
  initialProjects: Project[];
}

export default function ProjectsDirectory({ initialProjects }: ProjectsDirectoryProps) {
  const [activeFilter, setActiveFilter] = useState<string>("ALL");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filterOptions = [
    { label: "ALL", count: initialProjects.length },
    { label: "RESIDENTIAL", count: initialProjects.filter(p => p.project_type.toLowerCase().includes("residential")).length },
    { label: "INSTITUTIONAL", count: initialProjects.filter(p => p.project_type.toLowerCase().includes("institutional") || p.project_type.toLowerCase().includes("educational")).length },
    { label: "PUBLIC & CULTURAL", count: initialProjects.filter(p => p.project_type.toLowerCase().includes("public") || p.project_type.toLowerCase().includes("cultural") || p.project_type.toLowerCase().includes("landscape")).length },
  ];

  const filteredProjects = initialProjects.filter((p) => {
    if (activeFilter === "ALL") return true;
    if (activeFilter === "RESIDENTIAL") return p.project_type.toLowerCase().includes("residential");
    if (activeFilter === "INSTITUTIONAL") return p.project_type.toLowerCase().includes("institutional") || p.project_type.toLowerCase().includes("educational");
    if (activeFilter === "PUBLIC & CULTURAL") return p.project_type.toLowerCase().includes("public") || p.project_type.toLowerCase().includes("cultural") || p.project_type.toLowerCase().includes("landscape");
    return true;
  });

  return (
    <div className="w-full">
      {/* Controls Bar: Category Filters & View Toggle */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 py-6 border-b border-border-hairline mb-12">
        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-8">
          {filterOptions.map((opt) => (
            <button
              key={opt.label}
              onClick={() => setActiveFilter(opt.label)}
              className={`font-label-caps text-label-caps uppercase tracking-[0.18em] transition-all pb-1 ${
                activeFilter === opt.label
                  ? "border-b border-primary text-charcoal font-medium opacity-100"
                  : "text-muted hover:text-charcoal border-b border-transparent opacity-70"
              }`}
            >
              {opt.label} ({opt.count < 10 ? `0${opt.count}` : opt.count})
            </button>
          ))}
        </div>

        {/* View Switcher: Grid vs List */}
        <div className="flex items-center gap-2 border border-border-hairline p-1 bg-canvas">
          <button
            onClick={() => setViewMode("grid")}
            className={`flex items-center gap-2 px-3 py-1.5 font-label-caps text-label-caps uppercase tracking-wider transition-colors ${
              viewMode === "grid"
                ? "bg-charcoal text-canvas"
                : "text-muted hover:text-charcoal"
            }`}
            aria-label="Grid View"
          >
            <LayoutGrid size={13} />
            <span className="hidden sm:inline">Grid</span>
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`flex items-center gap-2 px-3 py-1.5 font-label-caps text-label-caps uppercase tracking-wider transition-colors ${
              viewMode === "list"
                ? "bg-charcoal text-canvas"
                : "text-muted hover:text-charcoal"
            }`}
            aria-label="List View"
          >
            <ListFilter size={13} />
            <span className="hidden sm:inline">Register</span>
          </button>
        </div>
      </div>

      {/* GRID VIEW */}
      {viewMode === "grid" && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {filteredProjects.map((project, idx) => (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className="flex flex-col group cursor-pointer"
            >
              <div className="relative w-full aspect-[4/3] bg-surface-container-high overflow-hidden mb-6">
                <Image
                  src={project.cover_image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute top-4 left-4 bg-charcoal text-canvas font-label-caps text-[0.625rem] px-2 py-1 tracking-widest uppercase">
                  MONOGRAPH 0{idx + 1}
                </div>
              </div>

              <div className="flex justify-between items-start gap-4">
                <div>
                  <h3 className="font-headline text-2xl text-charcoal group-hover:text-muted transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-label-caps text-label-caps tracking-[0.16em] text-muted uppercase mt-1">
                    {project.location} • {project.project_type}
                  </p>
                </div>
                <span className="font-label-caps text-label-caps text-muted">
                  {project.year}
                </span>
              </div>
              <p className="font-body text-xs text-on-surface-variant font-light mt-3 line-clamp-2 leading-relaxed">
                {project.short_description || project.description}
              </p>
            </Link>
          ))}
        </div>
      )}

      {/* REGISTER LIST VIEW */}
      {viewMode === "list" && (
        <div className="w-full border-t border-border-hairline overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-border-hairline font-label-caps text-label-caps uppercase tracking-widest text-muted text-[0.625rem]">
                <th className="py-4 pr-6">Index</th>
                <th className="py-4 pr-6">Monograph Title</th>
                <th className="py-4 pr-6">Typology</th>
                <th className="py-4 pr-6">Location</th>
                <th className="py-4 pr-6">Year</th>
                <th className="py-4 pr-6">Footprint</th>
                <th className="py-4 text-right">Access</th>
              </tr>
            </thead>
            <tbody>
              {filteredProjects.map((project, idx) => (
                <tr
                  key={project.id}
                  className="border-b border-border-hairline hover:bg-surface-alt transition-colors group cursor-pointer"
                >
                  <td className="py-6 pr-6 font-label-caps text-label-caps text-muted">
                    0{idx + 1}
                  </td>
                  <td className="py-6 pr-6">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="font-headline text-xl text-charcoal group-hover:text-muted transition-colors block"
                    >
                      {project.title}
                    </Link>
                  </td>
                  <td className="py-6 pr-6 font-body text-xs text-on-surface-variant font-light">
                    {project.project_type}
                  </td>
                  <td className="py-6 pr-6 font-label-caps text-label-caps text-muted uppercase">
                    {project.location}
                  </td>
                  <td className="py-6 pr-6 font-label-caps text-label-caps text-muted">
                    {project.year}
                  </td>
                  <td className="py-6 pr-6 font-label-caps text-label-caps text-muted">
                    {project.area || "—"}
                  </td>
                  <td className="py-6 text-right">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1 font-label-caps text-label-caps uppercase tracking-wider text-charcoal group-hover:underline"
                    >
                      <span>Plate</span>
                      <ArrowUpRight size={13} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

