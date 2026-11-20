"use client";

import React, { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export interface NewsItem {
  id: string;
  indexStr: string;
  source: string;
  sourceUrlName: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  redirectUrl: string;
}

export const LATEST_NEWS_DATA: NewsItem[] = [
  {
    id: "acara-2024",
    indexStr: "01",
    source: "ACARA & Brick",
    sourceUrlName: "brick.edu.in",
    date: "October 2024",
    category: "Award & Recognition",
    title: "Culture & Regional Bridging: ACARA National Finalist Selection",
    excerpt:
      "Architect Nirupam Kadam, founder of ArqNTH, shortlisted among the top 19 national finalists at the Asian Contest of Architectural Rookie's Award (ACARA) for climate-responsive regional design.",
    image: "/images/arqnth-render-2.jpg",
    redirectUrl: "https://brick.edu.in",
  },
  {
    id: "archdaily-2025",
    indexStr: "02",
    source: "ArchDaily",
    sourceUrlName: "archdaily.com",
    date: "January 2025",
    category: "Monographic Feature",
    title: "India: Building for Billions — Urban Infrastructure & Radical Mass",
    excerpt:
      "ArchDaily investigates contemporary South Asian architectural practices re-evaluating thermal mass, low-carbon masonry, and passive geothermal cooling strategies.",
    image: "/images/arqnth-render-1.jpg",
    redirectUrl: "https://www.archdaily.com/country/india",
  },
  {
    id: "dezeen-2024",
    indexStr: "03",
    source: "Dezeen",
    sourceUrlName: "dezeen.com",
    date: "November 2024",
    category: "Criticism & Review",
    title: "Tectonic Weight: Sculpting Heavy Horizons in Contemporary India",
    excerpt:
      "Dezeen profiles innovative architectural practices moving away from glass curtain walls toward raw cast concrete, basalt foundations, and deep shaded apertures.",
    image: "/images/arqnth-render-3.jpg",
    redirectUrl: "https://www.dezeen.com/tag/india/",
  },
  {
    id: "stirworld-2024",
    indexStr: "04",
    source: "STIRworld",
    sourceUrlName: "stirworld.com",
    date: "September 2024",
    category: "Exhibition & Essays",
    title: "Reimagining Transformations: Contextual Responsiveness in Indian Design",
    excerpt:
      "Tracing five decades of architectural evolution in the subcontinent from post-colonial precedents to radical regional silence and indigenous materiality.",
    image: "/images/arqnth-render-4.jpg",
    redirectUrl: "https://www.stirworld.com/see-features",
  },
  {
    id: "ad-india-2024",
    indexStr: "05",
    source: "AD India",
    sourceUrlName: "architecturaldigest.in",
    date: "August 2024",
    category: "Editorial Feature",
    title: "The Monolithic Sanctuary: Modern Living Carved from Deccan Basalt",
    excerpt:
      "A deep dive into subterranean stone courtyards that combat extreme summer temperatures through natural convection and perforated sandstone screens.",
    image: "/images/arqnth-render-5.jpg",
    redirectUrl: "https://www.architecturaldigest.in/architecture/",
  },
  {
    id: "domus-2024",
    indexStr: "06",
    source: "Domus",
    sourceUrlName: "domusweb.it",
    date: "May 2024",
    category: "Hydraulic Heritage",
    title: "Hydraulic Heritage: Reviving Baoli Stepwell Engineering",
    excerpt:
      "Examining how historical water conservation typologies inspire modern civic terraces, rainwater harvesting reservoirs, and public amphitheaters.",
    image: "/images/arqnth-render-6.jpg",
    redirectUrl: "https://www.domusweb.it/en/architecture.html",
  },
  {
    id: "ar-london-2024",
    indexStr: "07",
    source: "Architectural Review",
    sourceUrlName: "architectural-review.com",
    date: "March 2024",
    category: "Critical Appraisal",
    title: "The Heavy Horizon: Spatial Austerity & Climate Resilience",
    excerpt:
      "A critical appraisal examining radical spatial minimalism and structural weight as environmental defense against accelerating climatic disruption.",
    image: "/images/splash-1.jpg",
    redirectUrl: "https://www.architectural-review.com/",
  },
  {
    id: "designboom-2024",
    indexStr: "08",
    source: "Designboom",
    sourceUrlName: "designboom.com",
    date: "February 2024",
    category: "Civic Pavilions",
    title: "Pavilions of Quiet Inscription: Granite Terraces & Sacred Water",
    excerpt:
      "Designboom features stepped granite platforms interfacing seasonal flood levels with meditative courtyards woven between ancient stone alleyways.",
    image: "/images/splash-2.jpg",
    redirectUrl: "https://www.designboom.com/architecture/",
  },
  {
    id: "elcroquis-2023",
    indexStr: "09",
    source: "El Croquis",
    sourceUrlName: "elcroquis.es",
    date: "December 2023",
    category: "Monograph Dossier",
    title: "Emerging Spatial Practices in South Asia: A Decade of Drawings",
    excerpt:
      "Comprehensive monograph dossier documenting structural models, section drawings, and material prototypes exploring the poetic boundaries of silence.",
    image: "/images/splash-3.jpg",
    redirectUrl: "https://elcroquis.es/",
  },
  {
    id: "archlive-2024",
    indexStr: "10",
    source: "ArchitectureLive!",
    sourceUrlName: "architecturelive.in",
    date: "January 2024",
    category: "Atelier Dialogue",
    title: "Deccan Tectonics & Material Provenance: The ArqNTH Monograph",
    excerpt:
      "An interview discussing the tactile resistance of board-marked concrete, hand-chiseled slate, and the philosophy of building to the Nth possibility.",
    image: "/images/splash-4.jpg",
    redirectUrl: "https://architecturelive.in/",
  },
];

export default function HorizontalNewsReel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardElementsRef = useRef<(HTMLElement | null)[]>([]);

  // Bounded scroll offset (Strictly bounded from 0 to maxScroll, NO unlimited scroll)
  const offsetRef = useRef(0);
  const targetOffsetRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragStartPosRef = useRef(0);
  const dragStartOffsetRef = useRef(0);

  // Active card index currently in the center of the screen
  const [activeIndex, setActiveIndex] = useState(0);

  // Layout parameters
  const [metrics, setMetrics] = useState({
    cardWidth: 280,
    gap: 20,
    containerWidth: 1400,
    visibleCount: 5,
  });

  const updateMetrics = useCallback(() => {
    if (!containerRef.current) return;
    const cw = containerRef.current.clientWidth || 1400;
    const gap = cw < 768 ? 14 : 20;

    // Exactly 5 cards fit across the screen width on desktop
    let visibleCount = 5;
    if (cw < 640) visibleCount = 1.35;
    else if (cw < 1024) visibleCount = 2.6;
    else if (cw < 1280) visibleCount = 3.8;

    const cardWidth = (cw - (visibleCount - 1) * gap) / visibleCount;
    setMetrics({ cardWidth, gap, containerWidth: cw, visibleCount });
  }, []);

  useEffect(() => {
    updateMetrics();
    window.addEventListener("resize", updateMetrics);
    return () => window.removeEventListener("resize", updateMetrics);
  }, [updateMetrics]);

  const totalCards = LATEST_NEWS_DATA.length;
  const currentStride = metrics.cardWidth + metrics.gap;
  // Bounded scroll: starts with Card 01 at the left and stops when Card 10 is at the right
  const maxOffset = Math.max(0, (totalCards - metrics.visibleCount) * currentStride);

  // Animation Loop: 3D curved arc & calculates active centered card
  useEffect(() => {
    let animId: number;

    const render = () => {
      // Smooth lerp damping towards target offset (buttery glide)
      offsetRef.current += (targetOffsetRef.current - offsetRef.current) * 0.085;

      const currentOffset = offsetRef.current;
      const { containerWidth, visibleCount } = metrics;
      const stride = metrics.cardWidth + metrics.gap;
      const halfSpan = (visibleCount - 1) / 2;

      // Active index for progress navigation (0 to totalCards - 1)
      const progress = maxOffset > 0 ? currentOffset / maxOffset : 0;
      const currentActive = Math.round(progress * (totalCards - 1));
      const clampedActive = Math.max(0, Math.min(totalCards - 1, currentActive));
      setActiveIndex((prev) => (prev !== clampedActive ? clampedActive : prev));

      cardElementsRef.current.forEach((el, i) => {
        if (!el) return;

        // Position:
        // At offset = 0, Card 0 is at -halfSpan * stride (starts from left most card)
        // At offset = maxOffset, Card (totalCards - 1) is at +halfSpan * stride (stops at right most card)
        const distFromCenter = (i - halfSpan) * stride - currentOffset;
        const normDist = distFromCenter / (containerWidth / 2); // -1 (left edge) to +1 (right edge)

        // 3D Bending towards the screen:
        // Left cards tilt inward right, right cards tilt inward left
        const rotateY = -normDist * 16;
        const translateZ = -Math.pow(Math.abs(normDist), 1.6) * 90;
        const scale = Math.max(0.85, 1.02 - Math.abs(normDist) * 0.12);

        // Smooth Appearance & Disappearance (Cubic ease opacity falloff at the edges)
        const absDist = Math.abs(normDist);
        let opacity = 1;
        if (absDist > 0.72) {
          const fade = Math.min(1, Math.max(0, (absDist - 0.72) / 0.52));
          // Smooth cubic ease: 1 - (3*fade^2 - 2*fade^3)
          opacity = Math.max(0, 1 - (fade * fade * (3 - 2 * fade)));
        }

        if (opacity <= 0.005) {
          el.style.visibility = "hidden";
          el.style.pointerEvents = "none";
        } else {
          el.style.visibility = "visible";
          el.style.pointerEvents = "auto";
        }

        el.style.opacity = opacity.toFixed(3);
        // Apply 3D matrix transform with vertical centering (-50%) preserved
        el.style.transform = `translate3d(${distFromCenter}px, -50%, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`;
        el.style.zIndex = `${Math.round(100 - Math.abs(normDist) * 50)}`;
      });

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [metrics, maxOffset, totalCards]);

  // Smooth wheel listener: bounded scroll from leftmost card to rightmost card
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      const stride = metrics.cardWidth + metrics.gap;
      const limit = Math.max(0, (totalCards - metrics.visibleCount) * stride);

      // Advances smoothly between 0 (leftmost) and limit (rightmost)
      targetOffsetRef.current = Math.max(
        0,
        Math.min(limit, targetOffsetRef.current + delta * 1.25)
      );
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => container.removeEventListener("wheel", handleWheel);
  }, [metrics, totalCards]);

  // Pointer drag listeners (strictly bounded)
  const onPointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    dragStartPosRef.current = e.clientX;
    dragStartOffsetRef.current = targetOffsetRef.current;
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const diff = e.clientX - dragStartPosRef.current;
    const stride = metrics.cardWidth + metrics.gap;
    const limit = Math.max(0, (totalCards - metrics.visibleCount) * stride);
    // Dragging left (diff < 0) advances towards rightmost card
    targetOffsetRef.current = Math.max(
      0,
      Math.min(limit, dragStartOffsetRef.current - diff * 1.3)
    );
  };

  const onPointerUp = () => {
    isDraggingRef.current = false;
  };

  const scrollToCard = (index: number) => {
    const stride = metrics.cardWidth + metrics.gap;
    const limit = Math.max(0, (totalCards - metrics.visibleCount) * stride);
    const target = (index / (totalCards - 1)) * limit;
    targetOffsetRef.current = Math.max(0, Math.min(limit, target));
  };

  return (
    <div className="w-full flex flex-col justify-center items-center select-none">
      {/* 1. 3D BENT HORIZONTAL CARDS TRACK (Perfect Center Staging) */}
      <div
        ref={containerRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className="relative w-full h-[58vh] sm:h-[60vh] md:h-[62vh] min-h-[460px] max-h-[580px] overflow-visible cursor-grab active:cursor-grabbing flex items-center justify-center"
        style={{
          perspective: "1400px",
          perspectiveOrigin: "50% 50%",
        }}
      >
        <div
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ transformStyle: "preserve-3d" }}
        >
          {LATEST_NEWS_DATA.map((item, i) => (
            <article
              key={item.id}
              ref={(el) => {
                cardElementsRef.current[i] = el;
              }}
              onClick={() => scrollToCard(i)}
              style={{
                width: `${metrics.cardWidth}px`,
                left: `calc(50% - ${metrics.cardWidth / 2}px)`,
                top: "50%",
                transformStyle: "preserve-3d",
                willChange: "transform",
              }}
              className={`group absolute flex flex-col justify-between h-[54vh] sm:h-[56vh] md:h-[58vh] min-h-[430px] max-h-[550px] rounded-2xl md:rounded-3xl bg-white border border-neutral-200/90 shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden pointer-events-auto cursor-pointer ${
                i === activeIndex
                  ? "border-black/40 shadow-2xl ring-1 ring-black/10"
                  : "opacity-90 hover:opacity-100"
              }`}
            >
              {/* Card Top: One Large Architectural Photo */}
              <div className="relative w-full h-[48%] overflow-hidden bg-neutral-100 flex-shrink-0">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 80vw, (max-width: 1024px) 35vw, 20vw"
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out group-hover:scale-105"
                  draggable={false}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-75 group-hover:opacity-40 transition-opacity duration-700" />

                {/* Floating Publication Source Pill */}
                <div className="absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full border border-black/10 flex items-center gap-1.5 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-black inline-block" />
                  <span className="font-mono text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-black">
                    {item.source}
                  </span>
                </div>

                {/* Floating Index Counter */}
                <div className="absolute top-3.5 right-3.5 bg-black/40 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-white/20 text-white font-mono text-[9px] sm:text-[10px] font-bold">
                  {item.indexStr}
                </div>

                {/* Bottom Overlay Category */}
                <div className="absolute bottom-2.5 left-3.5 right-3.5 text-white text-[10px] sm:text-[11px] font-mono uppercase tracking-wider opacity-90 truncate">
                  {item.category}
                </div>
              </div>

              {/* Card Bottom: News Information Included Inside the Card Below the Image */}
              <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between bg-white">
                <div>
                  {/* Date & Domain Citation */}
                  <div className="flex items-center justify-between font-mono text-[10px] sm:text-[11px] text-neutral-400 uppercase tracking-widest mb-1.5">
                    <span>{item.date}</span>
                    <span className="text-neutral-500 font-medium">{item.sourceUrlName}</span>
                  </div>

                  {/* Article Headline Title */}
                  <h2 className="font-display text-xs sm:text-sm md:text-[15px] font-bold uppercase tracking-tight text-black leading-snug group-hover:text-neutral-700 transition-colors line-clamp-2 sm:line-clamp-3">
                    {item.title}
                  </h2>

                  {/* Architectural Narrative Excerpt */}
                  <p className="font-body text-[11px] sm:text-xs text-neutral-600 line-clamp-2 sm:line-clamp-3 leading-relaxed mt-1.5">
                    {item.excerpt}
                  </p>
                </div>

                {/* Card Action: Direct External Redirect Button */}
                <div className="pt-2.5 border-t border-neutral-100 mt-2">
                  <a
                    href={item.redirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 px-3 sm:py-2.5 sm:px-3.5 rounded-xl border border-black/15 bg-neutral-50 hover:bg-black hover:text-white text-black transition-all duration-200 flex items-center justify-between text-[10px] sm:text-xs font-mono uppercase tracking-wider font-semibold group/btn shadow-xs"
                    aria-label={`Read article on ${item.source}`}
                  >
                    <span className="truncate pr-2">Read on {item.source}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 flex-shrink-0 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* 2. Bounded Progress Navigation (Dashes in the center showing position from 01 to 10) */}
      <div className="flex items-center justify-center gap-2 pt-4 pb-1 z-10">
        {LATEST_NEWS_DATA.map((item, idx) => (
          <button
            key={item.id}
            onClick={() => scrollToCard(idx)}
            aria-label={`Jump to article ${item.indexStr}`}
            className={`h-1.5 transition-all duration-300 rounded-full ${
              idx === activeIndex
                ? "w-8 bg-black"
                : "w-2.5 bg-neutral-300 hover:bg-neutral-500"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
