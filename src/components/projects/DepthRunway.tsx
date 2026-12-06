"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface GalleryPlate {
  url: string;
  title?: string;
  caption?: string;
  specimen_ref?: string;
}

interface DepthRunwayProps {
  plates: GalleryPlate[];
  projectTitle: string;
}

export default function DepthRunway({ plates, projectTitle }: DepthRunwayProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const totalPlates = plates.length;

  const scrollToPlate = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(totalPlates - 1, index));
      setCurrentIndex(clamped);
      const card = cardRefs.current[clamped];
      if (card && trackRef.current) {
        const track = trackRef.current;
        const targetLeft = card.offsetLeft - track.offsetLeft;
        track.scrollTo({ left: targetLeft, behavior: "smooth" });
      }
    },
    [totalPlates]
  );

  const nextPlate = useCallback(() => {
    scrollToPlate((currentIndex + 1) % totalPlates);
  }, [currentIndex, totalPlates, scrollToPlate]);

  const prevPlate = useCallback(() => {
    scrollToPlate((currentIndex - 1 + totalPlates) % totalPlates);
  }, [currentIndex, totalPlates, scrollToPlate]);

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let closestIdx = 0;
    let closestDist = Infinity;

    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const cardCenter = card.offsetLeft - track.offsetLeft + card.clientWidth / 2;
      const dist = Math.abs(trackCenter - cardCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    if (closestIdx !== currentIndex) {
      setCurrentIndex(closestIdx);
    }
  };

  const progressPercent = totalPlates > 0 ? ((currentIndex + 1) / totalPlates) * 100 : 0;

  return (
    <div className="relative w-full bg-charcoal text-canvas overflow-hidden py-8 sm:py-10 md:py-14 select-none">
      {/* Manual Horizontal Image Scroll Track (Images Only, No Text) */}
      <div
        ref={trackRef}
        onScroll={handleTrackScroll}
        className="w-full flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory px-4 sm:px-6 md:px-16 no-scrollbar"
      >
        {plates.map((plate, idx) => (
          <div
            key={plate.url + idx}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            onClick={() => scrollToPlate(idx)}
            className="relative flex-shrink-0 w-[88vw] sm:w-[75vw] md:w-[820px] aspect-[16/10] snap-center bg-surface-container-highest overflow-hidden cursor-pointer"
          >
            <Image
              src={plate.url}
              alt={plate.title || `${projectTitle} plate 0${idx + 1}`}
              fill
              priority={idx === 0}
              className="object-cover"
              sizes="(max-width: 768px) 88vw, 820px"
            />
          </div>
        ))}
      </div>

      {/* Minimal Prev/Next & Progress Bar (No Text) */}
      <div className="w-full px-4 sm:px-6 md:px-16 mt-4 sm:mt-6 flex items-center gap-4">
        <div className="flex-1 h-[2px] bg-canvas/15 overflow-hidden">
          <div
            className="h-full bg-canvas transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={prevPlate}
            className="w-9 h-9 bg-canvas/10 hover:bg-canvas hover:text-charcoal flex items-center justify-center transition-colors focus:outline-none cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            onClick={nextPlate}
            className="w-9 h-9 bg-canvas/10 hover:bg-canvas hover:text-charcoal flex items-center justify-center transition-colors focus:outline-none cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

