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

  const activePlate = plates[currentIndex] || plates[0];
  const progressPercent = totalPlates > 0 ? ((currentIndex + 1) / totalPlates) * 100 : 0;

  return (
    <div className="relative w-full bg-charcoal text-canvas overflow-hidden py-8 sm:py-10 md:py-14 select-none">
      {/* Top Bar: Project Label Only (No Audio Option) */}
      <div className="w-full px-4 sm:px-6 md:px-16 flex items-center justify-between mb-4 sm:mb-6">
        <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-canvas/65">
          Project Plates
        </span>
        <span className="font-label-caps text-label-caps uppercase tracking-widest text-canvas/65">
          {projectTitle}
        </span>
      </div>

      {/* Manual Horizontal Image Scroll Track (No 3D Scroller Effects or Wheel Interception) */}
      <div
        ref={trackRef}
        onScroll={handleTrackScroll}
        className="w-full flex gap-4 sm:gap-6 overflow-x-auto snap-x snap-mandatory px-4 sm:px-6 md:px-16 pb-2 no-scrollbar"
      >
        {plates.map((plate, idx) => (
          <div
            key={plate.url + idx}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            onClick={() => scrollToPlate(idx)}
            className="relative flex-shrink-0 w-[88vw] sm:w-[75vw] md:w-[820px] aspect-[16/10] snap-center bg-surface-container-highest overflow-hidden border border-border-hairline/20 cursor-pointer"
          >
            <Image
              src={plate.url}
              alt={plate.title || `${projectTitle} plate 0${idx + 1}`}
              fill
              priority={idx === 0}
              className="object-cover"
              sizes="(max-width: 768px) 88vw, 820px"
            />
            <div className="absolute top-3 left-3 sm:top-4 sm:left-4 font-label-caps text-[0.625rem] bg-charcoal/80 text-canvas px-2.5 py-1 tracking-widest uppercase">
              {plate.specimen_ref || `PLATE 0${idx + 1}`}
            </div>
          </div>
        ))}
      </div>

      {/* Caption, Counter & Manual Prev/Next Buttons */}
      <div className="w-full px-4 sm:px-6 md:px-16 mt-5 sm:mt-8">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 pb-4 border-b border-border-hairline/30">
          <div>
            <h4 className="font-headline text-lg sm:text-xl text-canvas">
              {activePlate?.title || `Monographic Plate 0${currentIndex + 1}`}
            </h4>
            <p className="font-body text-xs text-canvas/70 font-light mt-1">
              {activePlate?.caption || "Spatial documentation photographed on location."}
            </p>
          </div>

          <div className="flex items-center gap-6">
            <div className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-canvas">
              <span className="text-canvas font-medium">0{currentIndex + 1}</span>
              <span className="text-canvas/40 mx-1">/</span>
              <span className="text-canvas/60">0{totalPlates}</span>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={prevPlate}
                className="w-9 h-9 bg-canvas/10 hover:bg-canvas hover:text-charcoal flex items-center justify-center transition-colors focus:outline-none cursor-pointer"
                aria-label="Previous image plate"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={nextPlate}
                className="w-9 h-9 bg-canvas/10 hover:bg-canvas hover:text-charcoal flex items-center justify-center transition-colors focus:outline-none cursor-pointer"
                aria-label="Next image plate"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Progress Bar Indicator */}
        <div className="w-full h-[2px] bg-canvas/10 mt-4 overflow-hidden">
          <div
            className="h-full bg-canvas transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
}

