"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types";
import { PROJECTS_DATA } from "./HorizontalProjectsGallery";

// Vertically scrolling 12x9 asymmetrical grid (108 cells) with uncompressed proportions
const ASYMMETRICAL_GRID_SLOTS = [
  {
    gridClass: "md:col-start-1 md:col-span-5 md:row-start-1 md:row-span-3",
    sizes: "(max-width: 768px) 50vw, 42vw",
  },
  {
    gridClass: "md:col-start-6 md:col-span-4 md:row-start-1 md:row-span-2",
    sizes: "(max-width: 768px) 50vw, 34vw",
  },
  {
    gridClass: "md:col-start-10 md:col-span-3 md:row-start-1 md:row-span-3",
    sizes: "(max-width: 768px) 50vw, 25vw",
  },
  {
    gridClass: "md:col-start-6 md:col-span-4 md:row-start-3 md:row-span-4",
    sizes: "(max-width: 768px) 50vw, 34vw",
  },
  {
    gridClass: "md:col-start-1 md:col-span-5 md:row-start-4 md:row-span-3",
    sizes: "(max-width: 768px) 50vw, 42vw",
  },
  {
    gridClass: "md:col-start-10 md:col-span-3 md:row-start-4 md:row-span-2",
    sizes: "(max-width: 768px) 50vw, 25vw",
  },
  {
    gridClass: "md:col-start-10 md:col-span-3 md:row-start-6 md:row-span-4",
    sizes: "(max-width: 768px) 50vw, 25vw",
  },
  {
    gridClass: "md:col-start-1 md:col-span-3 md:row-start-7 md:row-span-3",
    sizes: "(max-width: 768px) 50vw, 25vw",
  },
  {
    gridClass: "md:col-start-4 md:col-span-3 md:row-start-7 md:row-span-3",
    sizes: "(max-width: 768px) 50vw, 25vw",
  },
  {
    gridClass: "md:col-start-7 md:col-span-3 md:row-start-7 md:row-span-3",
    sizes: "(max-width: 768px) 50vw, 25vw",
  },
];

interface AsymmetricalProjectsGridProps {
  projects?: Project[];
}

export default function AsymmetricalProjectsGrid({ projects }: AsymmetricalProjectsGridProps) {
  const items =
    projects && projects.length > 0
      ? projects.map((p) => ({
          id: p.slug,
          title: p.title,
          image: p.cover_image,
        }))
      : PROJECTS_DATA.slice(0, 10).map((p) => ({
          id: p.id,
          title: p.title,
          image: p.image,
        }));

  return (
    <div className="w-full min-h-screen flex flex-col bg-white">
      {/* Header Spacer */}
      <div className="h-[60px] sm:h-[74px] md:h-[86px] shrink-0" aria-hidden="true" />

      {/* Vertically Scrollable Asymmetrical Grid */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 auto-rows-[260px] sm:auto-rows-[280px] md:auto-rows-[150px] lg:auto-rows-[185px] gap-1.5 sm:gap-2 p-1.5 sm:p-2 pb-10 bg-white">
        {items.slice(0, 10).map((project, idx) => {
          const slot = ASYMMETRICAL_GRID_SLOTS[idx % ASYMMETRICAL_GRID_SLOTS.length];

          return (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className={`group relative w-full h-full overflow-hidden bg-neutral-100 block ${slot.gridClass}`}
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                priority={idx < 4}
                sizes={slot.sizes}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />

              {/* Project Name Inside Card — Visible Only on Hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3 sm:p-5">
                <h2 className="font-headline text-xs sm:text-sm md:text-base font-bold uppercase tracking-tight text-white">
                  {project.title}
                </h2>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
