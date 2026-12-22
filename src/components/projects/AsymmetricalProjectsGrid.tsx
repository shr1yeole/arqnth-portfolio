"use client";

import React, { useRef, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PROJECTS_DATA, ProjectItem } from "./HorizontalProjectsGallery";

// Uncompressed 20x6 desktop asymmetrical grid (120 cells) for 10 projects across a wide horizontal canvas
const ASYMMETRICAL_GRID_SLOTS = [
  {
    gridClass: "md:col-start-1 md:col-span-5 md:row-start-1 md:row-span-4",
    sizes: "(max-width: 768px) 60vw, 45vw",
  },
  {
    gridClass: "md:col-start-1 md:col-span-5 md:row-start-5 md:row-span-2",
    sizes: "(max-width: 768px) 60vw, 45vw",
  },
  {
    gridClass: "md:col-start-6 md:col-span-4 md:row-start-1 md:row-span-3",
    sizes: "(max-width: 768px) 60vw, 35vw",
  },
  {
    gridClass: "md:col-start-6 md:col-span-3 md:row-start-4 md:row-span-3",
    sizes: "(max-width: 768px) 60vw, 28vw",
  },
  {
    gridClass: "md:col-start-10 md:col-span-3 md:row-start-1 md:row-span-3",
    sizes: "(max-width: 768px) 60vw, 28vw",
  },
  {
    gridClass: "md:col-start-9 md:col-span-4 md:row-start-4 md:row-span-3",
    sizes: "(max-width: 768px) 60vw, 35vw",
  },
  {
    gridClass: "md:col-start-13 md:col-span-4 md:row-start-1 md:row-span-4",
    sizes: "(max-width: 768px) 60vw, 35vw",
  },
  {
    gridClass: "md:col-start-13 md:col-span-4 md:row-start-5 md:row-span-2",
    sizes: "(max-width: 768px) 60vw, 35vw",
  },
  {
    gridClass: "md:col-start-17 md:col-span-4 md:row-start-1 md:row-span-3",
    sizes: "(max-width: 768px) 60vw, 35vw",
  },
  {
    gridClass: "md:col-start-17 md:col-span-4 md:row-start-4 md:row-span-3",
    sizes: "(max-width: 768px) 60vw, 35vw",
  },
];

export default function AsymmetricalProjectsGrid() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Translate vertical mouse-wheel scrolling into smooth horizontal scrolling
  const handleWheel = useCallback((e: React.WheelEvent<HTMLDivElement>) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    }
  }, []);

  const scrollByAmount = useCallback((direction: "left" | "right") => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const distance = Math.max(window.innerWidth * 0.55, 320);
    el.scrollBy({
      left: direction === "right" ? distance : -distance,
      behavior: "smooth",
    });
  }, []);

  return (
    <div className="relative w-full h-[100dvh] flex flex-col overflow-hidden bg-white">
      {/* Header Spacer */}
      <div className="h-[76px] sm:h-[100px] md:h-[136px] shrink-0" aria-hidden="true" />

      {/* Horizontally Scrollable Uncompressed Asymmetrical Grid */}
      <div
        ref={scrollContainerRef}
        onWheel={handleWheel}
        className="flex-1 min-h-0 w-full overflow-x-auto overflow-y-hidden"
      >
        <div className="h-full w-[280vw] sm:w-[220vw] md:w-[175vw] grid grid-cols-5 grid-rows-2 md:grid-cols-[repeat(20,minmax(0,1fr))] md:grid-rows-6 gap-1.5 sm:gap-2 p-1.5 sm:p-2 bg-white">
          {PROJECTS_DATA.slice(0, 10).map((project: ProjectItem, idx: number) => {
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

      {/* Horizontal Scroll Controls */}
      <div className="pointer-events-none absolute bottom-5 right-5 sm:bottom-7 sm:right-8 z-30 flex items-center gap-2">
        <button
          type="button"
          onClick={() => scrollByAmount("left")}
          aria-label="Scroll projects left"
          className="pointer-events-auto w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm border border-neutral-300 text-black flex items-center justify-center shadow-md hover:bg-black hover:text-white transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => scrollByAmount("right")}
          aria-label="Scroll projects right"
          className="pointer-events-auto w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm border border-neutral-300 text-black flex items-center justify-center shadow-md hover:bg-black hover:text-white transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
