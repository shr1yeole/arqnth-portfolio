"use client";

import Image from "next/image";
import Header from "@/components/layout/Header";

const STUDIO_GRID_BAND_1 = [
  {
    src: "/images/studio/studio-10.jpg",
    alt: "ArqNTH Designs — Studio Collaborative Table & Glass Partitions",
    gridClass: "md:col-start-1 md:col-span-5 md:row-start-1 md:row-span-4",
    sizes: "(max-width: 768px) 50vw, 42vw",
  },
  {
    src: "/images/studio/studio-07.jpg",
    alt: "ArqNTH Designs — Terracotta Brick Signature Wall",
    gridClass: "md:col-start-6 md:col-span-4 md:row-start-1 md:row-span-3",
    sizes: "(max-width: 768px) 50vw, 34vw",
  },
  {
    src: "/images/studio/studio-11.jpg",
    alt: "ArqNTH Designs — Curated Models & Sculptures Display",
    gridClass: "md:col-start-10 md:col-span-3 md:row-start-1 md:row-span-3",
    sizes: "(max-width: 768px) 50vw, 25vw",
  },
  {
    src: "/images/studio/studio-02.jpg",
    alt: "ArqNTH Designs — Conference & Critique Room",
    gridClass: "md:col-start-1 md:col-span-5 md:row-start-5 md:row-span-2",
    sizes: "(max-width: 768px) 50vw, 42vw",
  },
  {
    src: "/images/studio/studio-03.jpg",
    alt: "ArqNTH Designs — Window Counter & Pendant Lighting",
    gridClass: "md:col-start-6 md:col-span-3 md:row-start-4 md:row-span-3",
    sizes: "(max-width: 768px) 50vw, 25vw",
  },
  {
    src: "/images/studio/studio-06.jpg",
    alt: "ArqNTH Designs — Glass Partition & Timber Column",
    gridClass: "md:col-start-9 md:col-span-4 md:row-start-4 md:row-span-3",
    sizes: "(max-width: 768px) 50vw, 34vw",
  },
];

const STUDIO_GRID_BAND_2 = [
  {
    src: "/images/studio/studio-09.jpg",
    alt: "ArqNTH Designs — Studio Meeting Room & Terracotta Wall",
    gridClass: "md:col-start-1 md:col-span-5 md:row-start-1 md:row-span-4",
    sizes: "(max-width: 768px) 50vw, 42vw",
  },
  {
    src: "/images/studio/studio-08.jpg",
    alt: "ArqNTH Designs — Architectural Photography Gallery Wall",
    gridClass: "md:col-start-6 md:col-span-4 md:row-start-1 md:row-span-3",
    sizes: "(max-width: 768px) 50vw, 34vw",
  },
  {
    src: "/images/studio/studio-04.jpg",
    alt: "ArqNTH Designs — Principal Architect Cabin",
    gridClass: "md:col-start-10 md:col-span-3 md:row-start-1 md:row-span-3",
    sizes: "(max-width: 768px) 50vw, 25vw",
  },
  {
    src: "/images/studio/studio-05.jpg",
    alt: "ArqNTH Designs — Principal Desk & City Skyline View",
    gridClass: "md:col-start-1 md:col-span-5 md:row-start-5 md:row-span-2",
    sizes: "(max-width: 768px) 50vw, 42vw",
  },
  {
    src: "/images/studio/studio-01.jpg",
    alt: "ArqNTH Designs — Studio Artwork & Planter Detail",
    gridClass: "md:col-start-6 md:col-span-3 md:row-start-4 md:row-span-3",
    sizes: "(max-width: 768px) 50vw, 25vw",
  },
  {
    src: "/images/studio/studio-12.jpg",
    alt: "ArqNTH Designs — Studio Entry & Presentation Screen",
    gridClass: "md:col-start-9 md:col-span-4 md:row-start-4 md:row-span-3",
    sizes: "(max-width: 768px) 50vw, 34vw",
  },
];

export default function StudioContent() {
  return (
    <div className="relative w-full min-h-screen bg-white">
      <Header transparentInitially={true} />

      {/* 1. First Screen: Hero Image Below Header (1920x1080 / 16:9) */}
      <div className="w-full flex flex-col">
        <div className="h-[60px] sm:h-[74px] md:h-[86px] shrink-0" aria-hidden="true" />
        <section className="relative w-full max-w-[1920px] mx-auto aspect-[16/9] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=90&w=3840&auto=format&fit=crop"
            alt="ArqNTH Designs — Studio Architecture"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1920px) 100vw, 1920px"
          />
        </section>
      </div>

      {/* 2. Headline & Description About Studio */}
      <section className="w-full max-w-5xl mx-auto px-5 sm:px-8 md:px-16 py-16 sm:py-20 md:py-28">
        <span className="font-mono italic text-[11px] sm:text-xs uppercase tracking-[0.22em] text-neutral-500 block mb-3">
          About the Studio
        </span>
        <h1 className="font-headline text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal tracking-tight mb-6 sm:mb-8">
          Architecture Beyond Boundaries
        </h1>
        <p className="font-body text-sm sm:text-base md:text-lg text-on-surface-variant font-normal leading-relaxed max-w-3xl">
          ArqNTH Designs is an architecture and urban design practice founded by Nirupam Kadam.
          The studio explores the relationship between the built environment, architecture,
          landscape, infrastructure, and the city, creating thoughtful spaces that respond to
          people and their surroundings.
        </p>
      </section>

      {/* 3. Full-Screen Asymmetrical Studio Photo Grids (12 Real Studio Images) */}
      <section className="w-full h-[100dvh] grid grid-cols-2 grid-rows-3 md:grid-cols-12 md:grid-rows-6 gap-1.5 sm:gap-2 p-1.5 sm:p-2 pb-0 bg-white">
        {STUDIO_GRID_BAND_1.map((img) => (
          <div
            key={img.src}
            className={`relative w-full h-full overflow-hidden bg-neutral-100 ${img.gridClass}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover"
              sizes={img.sizes}
            />
          </div>
        ))}
      </section>

      <section className="w-full h-[100dvh] grid grid-cols-2 grid-rows-3 md:grid-cols-12 md:grid-rows-6 gap-1.5 sm:gap-2 p-1.5 sm:p-2 bg-white">
        {STUDIO_GRID_BAND_2.map((img) => (
          <div
            key={img.src}
            className={`relative w-full h-full overflow-hidden bg-neutral-100 ${img.gridClass}`}
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover"
              sizes={img.sizes}
            />
          </div>
        ))}
      </section>
    </div>
  );
}
