"use client";

import Image from "next/image";
import Header from "@/components/layout/Header";

const STUDIO_GRID_IMAGES = [
  {
    src: "/images/arqnth-render-2.jpg",
    alt: "ArqNTH Designs — Brick Masonry Arch Courtyard",
  },
  {
    src: "/images/arqnth-render-3.jpg",
    alt: "ArqNTH Designs — Solar Monograph Tower",
  },
  {
    src: "/images/arqnth-render-4.jpg",
    alt: "ArqNTH Designs — Travertine Grand Atrium",
  },
  {
    src: "/images/arqnth-render-5.jpg",
    alt: "ArqNTH Designs — Terrace of Quiet Inscription",
  },
];

export default function StudioContent() {
  return (
    <div className="relative w-full min-h-screen bg-white">
      <Header transparentInitially={true} />

      {/* 1. First Screen: Hero Image Below Header */}
      <div className="w-full h-[100dvh] flex flex-col overflow-hidden">
        <div className="h-[76px] sm:h-[100px] md:h-[136px] shrink-0" aria-hidden="true" />
        <section className="relative w-full flex-1 overflow-hidden">
          <Image
            src="/images/arqnth-render-1.jpg"
            alt="ArqNTH Designs — Studio Architecture"
            fill
            priority
            className="object-cover"
            sizes="100vw"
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

      {/* 3. Full-Screen 2x2 Image Grid */}
      <section className="w-full h-[100dvh] grid grid-cols-2 grid-rows-2 gap-1.5 sm:gap-2 p-1.5 sm:p-2 bg-white">
        {STUDIO_GRID_IMAGES.map((img) => (
          <div key={img.src} className="relative w-full h-full overflow-hidden bg-neutral-100">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              className="object-cover"
              sizes="50vw"
            />
          </div>
        ))}
      </section>
    </div>
  );
}
