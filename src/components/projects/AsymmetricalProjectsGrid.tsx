"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { PROJECTS_DATA, ProjectItem } from "./HorizontalProjectsGallery";

// Full-screen 12x6 asymmetrical grid matching StudioContent's balanced proportions
const ASYMMETRICAL_GRID_SLOTS = [
  {
    gridClass: "md:col-start-1 md:col-span-5 md:row-start-1 md:row-span-4",
    sizes: "(max-width: 768px) 50vw, 42vw",
  },
  {
    gridClass: "md:col-start-6 md:col-span-4 md:row-start-1 md:row-span-3",
    sizes: "(max-width: 768px) 50vw, 34vw",
  },
  {
    gridClass: "md:col-start-10 md:col-span-3 md:row-start-1 md:row-span-3",
    sizes: "(max-width: 768px) 50vw, 25vw",
  },
  {
    gridClass: "md:col-start-1 md:col-span-5 md:row-start-5 md:row-span-2",
    sizes: "(max-width: 768px) 50vw, 42vw",
  },
  {
    gridClass: "md:col-start-6 md:col-span-3 md:row-start-4 md:row-span-3",
    sizes: "(max-width: 768px) 50vw, 25vw",
  },
  {
    gridClass: "md:col-start-9 md:col-span-4 md:row-start-4 md:row-span-3",
    sizes: "(max-width: 768px) 50vw, 34vw",
  },
];

export default function AsymmetricalProjectsGrid() {
  return (
    <div className="w-full h-[100dvh] flex flex-col overflow-hidden bg-white">
      {/* Header Spacer */}
      <div className="h-[76px] sm:h-[100px] md:h-[136px] shrink-0" aria-hidden="true" />

      {/* Full-Screen Asymmetrical Grid */}
      <div className="flex-1 min-h-0 w-full grid grid-cols-2 grid-rows-3 md:grid-cols-12 md:grid-rows-6 gap-1.5 sm:gap-2 p-1.5 sm:p-2 bg-white">
        {PROJECTS_DATA.map((project: ProjectItem, idx: number) => {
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
                priority={idx < 3}
                sizes={slot.sizes}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />

              {/* Project Name Inside Card — Visible Only on Hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3 sm:p-5">
                <h2 className="font-headline text-xs sm:text-sm md:text-base lg:text-lg font-bold uppercase tracking-tight text-white">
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
