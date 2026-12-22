"use client";

import Image from "next/image";
import Header from "@/components/layout/Header";

const STUDIO_GRID_IMAGES = [
  {
    src: "/images/arqnth-render-2.jpg",
    alt: "ArqNTH Designs — Brick Masonry Arch Courtyard",
    gridClass: "col-start-1 col-span-5 row-start-1 row-span-4",
    sizes: "42vw",
  },
  {
    src: "/images/arqnth-render-3.jpg",
    alt: "ArqNTH Designs — Solar Monograph Tower",
    gridClass: "col-start-6 col-span-4 row-start-1 row-span-3",
    sizes: "34vw",
  },
  {
    src: "/images/arqnth-render-6.jpg",
    alt: "ArqNTH Designs — Ghat Stepwell & Eco-Reserve",
    gridClass: "col-start-10 col-span-3 row-start-1 row-span-3",
    sizes: "25vw",
  },
  {
    src: "/images/arqnth-render-1.jpg",
    alt: "ArqNTH Designs — Waterfront Promenade",
    gridClass: "col-start-1 col-span-5 row-start-5 row-span-2",
    sizes: "42vw",
  },
  {
    src: "/images/arqnth-render-4.jpg",
    alt: "ArqNTH Designs — Travertine Grand Atrium",
    gridClass: "col-start-6 col-span-3 row-start-4 row-span-3",
    sizes: "25vw",
  },
  {
    src: "/images/arqnth-render-5.jpg",
    alt: "ArqNTH Designs — Terrace of Quiet Inscription",
    gridClass: "col-start-9 col-span-4 row-start-4 row-span-3",
    sizes: "34vw",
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

      {/* 3. Full-Screen Asymmetrical Image Grid */}
      <section className="w-full h-[100dvh] grid grid-cols-12 grid-rows-6 gap-1.5 sm:gap-2 p-1.5 sm:p-2 bg-white">
        {STUDIO_GRID_IMAGES.map((img) => (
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
