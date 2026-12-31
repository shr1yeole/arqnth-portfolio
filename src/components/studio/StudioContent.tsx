"use client";

import Image from "next/image";
import Header from "@/components/layout/Header";
import type { StudioImageItem, StudioInfo } from "@/types";
import { INITIAL_STUDIO_IMAGES } from "@/lib/data/studioSeed";

interface StudioContentProps {
  studioImages?: StudioImageItem[];
  studioInfo?: StudioInfo;
}

export default function StudioContent({ studioImages, studioInfo }: StudioContentProps) {
  const heroImage = studioInfo?.hero_image_url || "/images/studio/studio-hero.jpg";
  const eyebrow = studioInfo?.eyebrow ?? "About the Studio";
  const headline = studioInfo?.headline || "Architecture Beyond Boundaries";
  const description =
    studioInfo?.description ||
    "ArqNTH Designs is an architecture and urban design practice founded by Nirupam Kadam. The studio explores the relationship between the built environment, architecture, landscape, infrastructure, and the city, creating thoughtful spaces that respond to people and their surroundings.";

  const activeImages =
    studioImages && studioImages.length > 0
      ? studioImages
      : INITIAL_STUDIO_IMAGES.map((img, idx) => ({
          id: `seed-${idx + 1}`,
          studio_id: "seed",
          ...img,
        }));

  const band1Images = activeImages.filter((img) => img.band === 1);
  const band2Images = activeImages.filter((img) => img.band === 2);

  return (
    <div className="relative w-full min-h-screen bg-white">
      <Header transparentInitially={true} />

      {/* 1. First Screen: Hero Image Below Header (1920x1080 / 16:9) */}
      <div className="w-full flex flex-col">
        <div className="h-[60px] sm:h-[74px] md:h-[86px] shrink-0" aria-hidden="true" />
        <section className="relative w-full max-w-[1920px] mx-auto aspect-[16/9] overflow-hidden">
          <Image
            src={heroImage}
            alt={headline}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1920px) 100vw, 1920px"
          />
        </section>
      </div>

      {/* 2. Headline & Description About Studio */}
      <section className="w-full max-w-5xl mx-auto px-5 sm:px-8 md:px-16 py-16 sm:py-20 md:py-28">
        {eyebrow && (
          <span className="font-mono italic text-[11px] sm:text-xs uppercase tracking-[0.22em] text-neutral-500 block mb-3">
            {eyebrow}
          </span>
        )}
        <h1 className="font-headline text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal tracking-tight mb-6 sm:mb-8">
          {headline}
        </h1>
        <p className="font-body text-sm sm:text-base md:text-lg text-on-surface-variant font-normal leading-relaxed max-w-3xl">
          {description}
        </p>
      </section>

      {/* 3. Full-Screen Asymmetrical Studio Photo Grids */}
      {band1Images.length > 0 && (
        <section className="w-full h-[100dvh] grid grid-cols-2 grid-rows-3 md:grid-cols-12 md:grid-rows-6 gap-1.5 sm:gap-2 p-1.5 sm:p-2 pb-0 bg-white">
          {band1Images.map((img) => (
            <div
              key={img.id}
              className={`relative w-full h-full overflow-hidden bg-neutral-100 ${img.grid_class ?? ""}`}
            >
              <Image
                src={img.image_url}
                alt={img.alt_text}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 38vw"
              />
            </div>
          ))}
        </section>
      )}

      {band2Images.length > 0 && (
        <section className="w-full h-[100dvh] grid grid-cols-2 grid-rows-3 md:grid-cols-12 md:grid-rows-6 gap-1.5 sm:gap-2 p-1.5 sm:p-2 bg-white">
          {band2Images.map((img) => (
            <div
              key={img.id}
              className={`relative w-full h-full overflow-hidden bg-neutral-100 ${img.grid_class ?? ""}`}
            >
              <Image
                src={img.image_url}
                alt={img.alt_text}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 38vw"
              />
            </div>
          ))}
        </section>
      )}
    </div>
  );
}
