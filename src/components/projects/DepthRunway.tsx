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
      if (trackRef.current) {
        const track = trackRef.current;
        track.scrollTo({ left: clamped * track.clientWidth, behavior: "smooth" });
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

  return (
    <div className="relative w-full bg-white text-charcoal overflow-hidden py-6 sm:py-10 md:py-12 select-none border-b border-border-hairline">
      {/* Manual Horizontal Image Scroll Track (White BG, Image Fit to Screen with Border on All Sides) */}
      <div
        ref={trackRef}
        onScroll={handleTrackScroll}
        className="w-full flex overflow-x-auto snap-x snap-mandatory no-scrollbar"
      >
        {plates.map((plate, idx) => (
          <div
            key={plate.url + idx}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            className="w-full flex-shrink-0 snap-center px-5 sm:px-10 md:px-16"
          >
            <div className="relative w-full h-[46vh] sm:h-[60vh] md:h-[70vh] overflow-hidden bg-neutral-100">
              <Image
                src={plate.url}
                alt={plate.title || `${projectTitle} plate 0${idx + 1}`}
                fill
                priority={idx === 0}
                className="object-cover"
                sizes="100vw"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Centered Left & Right Scrolling Buttons Below Images */}
      <div className="w-full flex items-center justify-center gap-3 mt-5 sm:mt-7">
        <button
          type="button"
          onClick={prevPlate}
          className="w-10 h-10 rounded-full border border-neutral-300 bg-white text-charcoal hover:bg-charcoal hover:text-white hover:border-charcoal flex items-center justify-center transition-colors focus:outline-none cursor-pointer"
          aria-label="Previous image"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          type="button"
          onClick={nextPlate}
          className="w-10 h-10 rounded-full border border-neutral-300 bg-white text-charcoal hover:bg-charcoal hover:text-white hover:border-charcoal flex items-center justify-center transition-colors focus:outline-none cursor-pointer"
          aria-label="Next image"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

