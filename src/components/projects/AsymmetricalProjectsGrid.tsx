"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS_DATA, ProjectItem } from "./HorizontalProjectsGallery";

// Asymmetrical 12-column layout rhythm (desktop) cycling cleanly across projects
const ASYMMETRICAL_SLOTS = [
  {
    colSpan: "md:col-span-7",
    aspect: "aspect-[16/10]",
    offset: "",
  },
  {
    colSpan: "md:col-span-5",
    aspect: "aspect-[4/5]",
    offset: "md:mt-14",
  },
  {
    colSpan: "md:col-span-4",
    aspect: "aspect-[3/4]",
    offset: "",
  },
  {
    colSpan: "md:col-span-8",
    aspect: "aspect-[16/9]",
    offset: "md:mt-10",
  },
  {
    colSpan: "md:col-span-6",
    aspect: "aspect-[4/3]",
    offset: "",
  },
  {
    colSpan: "md:col-span-6",
    aspect: "aspect-[16/11]",
    offset: "md:mt-16",
  },
];

export default function AsymmetricalProjectsGrid() {
  return (
    <div className="w-full max-w-[1600px] mx-auto px-5 sm:px-8 md:px-14 lg:px-20 pt-28 sm:pt-32 md:pt-40 pb-24 bg-white text-neutral-900">
      {/* Asymmetrical Project Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 lg:gap-x-12 gap-y-14 md:gap-y-20 items-start">
        {PROJECTS_DATA.map((project: ProjectItem, idx: number) => {
          const slot = ASYMMETRICAL_SLOTS[idx % ASYMMETRICAL_SLOTS.length];

          return (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className={`group block ${slot.colSpan} ${slot.offset}`}
            >
              <div
                className={`relative w-full ${slot.aspect} overflow-hidden bg-neutral-100`}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  priority={idx < 2}
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>

              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <h2 className="font-headline text-base sm:text-lg md:text-xl font-bold uppercase tracking-tight text-black group-hover:text-neutral-600 transition-colors">
                    {project.title}
                  </h2>
                  <p className="font-body italic text-xs sm:text-sm text-neutral-500 mt-1">
                    {project.location} &middot; {project.typology} &middot; {project.year}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
