"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface MediaPlate {
  url: string;
  title?: string;
}

interface ProjectMediaGridProps {
  plates: MediaPlate[];
  projectTitle: string;
}

export default function ProjectMediaGrid({ plates, projectTitle }: ProjectMediaGridProps) {
  // Lightbox index: null when closed, 0..plates.length-1 for images, plates.length for drawing
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const totalItems = plates.length + 1; // plates + 1 architectural floor plan drawing

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const prevItem = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + totalItems) % totalItems));
  }, [totalItems]);

  const nextItem = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % totalItems));
  }, [totalItems]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") prevItem();
      else if (e.key === "ArrowRight") nextItem();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, closeLightbox, prevItem, nextItem]);

  return (
    <>
      {/* C) Drawings and Images Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-5">
        {plates.map((plate, idx) => (
          <button
            key={plate.url + idx}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            className="group relative w-full aspect-[4/3] bg-neutral-100 overflow-hidden cursor-pointer focus:outline-none"
            aria-label={`View ${projectTitle} image ${idx + 1}`}
          >
            <Image
              src={plate.url}
              alt={plate.title || `${projectTitle} image ${idx + 1}`}
              fill
              priority={idx === 0}
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              sizes="(max-width: 640px) 50vw, 33vw"
            />
          </button>
        ))}

        {/* Architectural Orthographic Drawing Card */}
        <button
          type="button"
          onClick={() => setLightboxIndex(plates.length)}
          className="group relative w-full aspect-[4/3] bg-[#fafaf8] border border-neutral-200 flex items-center justify-center overflow-hidden p-3 sm:p-4 cursor-pointer focus:outline-none"
          aria-label={`View ${projectTitle} architectural drawing`}
        >
          <svg
            className="w-full h-full text-charcoal/85 stroke-current fill-none stroke-[0.9] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            viewBox="0 0 800 450"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <pattern id="arch-grid-card" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ecece8" strokeWidth="0.6" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#arch-grid-card)" stroke="none" />
            <rect x="60" y="40" width="680" height="370" stroke="#111111" strokeWidth="1.5" />
            <rect x="60" y="40" width="180" height="370" fill="#f2f2ef" stroke="#111111" strokeWidth="2" />
            <rect x="560" y="40" width="180" height="370" fill="#f2f2ef" stroke="#111111" strokeWidth="2" />
            <rect x="290" y="110" width="220" height="230" stroke="#111111" strokeDasharray="4 2" />
            <circle cx="400" cy="225" r="45" stroke="#111111" strokeWidth="0.9" />
            <circle cx="400" cy="225" r="3" fill="#111111" />
            <line x1="400" y1="40" x2="400" y2="410" stroke="#ba1a1a" strokeWidth="0.8" strokeDasharray="6 4" />
          </svg>
        </button>
      </div>

      {/* Fullscreen Lightbox for Inspecting Drawings & Images */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-white/95 backdrop-blur-sm flex flex-col items-center justify-center p-4 sm:p-8 md:p-12"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-5 right-5 sm:top-8 sm:right-8 w-10 h-10 rounded-full border border-neutral-300 bg-white text-charcoal hover:bg-charcoal hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close viewer"
          >
            <X size={18} />
          </button>

          <div
            className="relative w-full max-w-5xl h-[55vh] sm:h-[70vh] flex items-center justify-center overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {lightboxIndex < plates.length ? (
              <Image
                src={plates[lightboxIndex].url}
                alt={plates[lightboxIndex].title || `${projectTitle} image ${lightboxIndex + 1}`}
                fill
                className="object-contain"
                sizes="100vw"
              />
            ) : (
              <div className="w-full h-full bg-[#fafaf8] border border-neutral-200 p-4 sm:p-8 flex items-center justify-center">
                <svg
                  className="w-full h-full text-charcoal/85 stroke-current fill-none stroke-[0.9]"
                  viewBox="0 0 800 450"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <pattern id="arch-grid-full" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#ecece8" strokeWidth="0.6" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#arch-grid-full)" stroke="none" />
                  <rect x="60" y="40" width="680" height="370" stroke="#111111" strokeWidth="1.5" />
                  <rect x="60" y="40" width="180" height="370" fill="#f2f2ef" stroke="#111111" strokeWidth="2" />
                  <rect x="560" y="40" width="180" height="370" fill="#f2f2ef" stroke="#111111" strokeWidth="2" />
                  <rect x="290" y="110" width="220" height="230" stroke="#111111" strokeDasharray="4 2" />
                  <circle cx="400" cy="225" r="45" stroke="#111111" strokeWidth="0.9" />
                  <circle cx="400" cy="225" r="3" fill="#111111" />
                  <line x1="400" y1="40" x2="400" y2="410" stroke="#ba1a1a" strokeWidth="0.8" strokeDasharray="6 4" />
                </svg>
              </div>
            )}
          </div>

          <div
            className="flex items-center justify-center gap-3 mt-5"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={prevItem}
              className="w-10 h-10 rounded-full border border-neutral-300 bg-white text-charcoal hover:bg-charcoal hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Previous"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={nextItem}
              className="w-10 h-10 rounded-full border border-neutral-300 bg-white text-charcoal hover:bg-charcoal hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Next"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
