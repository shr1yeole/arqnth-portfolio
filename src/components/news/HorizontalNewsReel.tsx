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

  // Smooth inertial scroll offset
  const offsetRef = useRef(0);
  const targetOffsetRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragStartPosRef = useRef(0);
  const dragStartOffsetRef = useRef(0);

  // Layout parameters
  const [metrics, setMetrics] = useState({
    cardWidth: 300,
    gap: 24,
    containerWidth: 1400,
  });

  const updateMetrics = useCallback(() => {
    if (!containerRef.current) return;
    const cw = containerRef.current.clientWidth || 1400;
    const gap = cw < 768 ? 16 : 24;

    // Determine how many cards should fit across the screen
    // On desktop: exactly 5 cards fit across the screen
    let visibleCount = 5;
    if (cw < 640) visibleCount = 1.25;
    else if (cw < 1024) visibleCount = 2.6;
    else if (cw < 1280) visibleCount = 3.8;

    const cardWidth = (cw - (visibleCount - 1) * gap) / visibleCount;
    setMetrics({ cardWidth, gap, containerWidth: cw });
  }, []);

  useEffect(() => {
    updateMetrics();
    window.addEventListener("resize", updateMetrics);
    return () => window.removeEventListener("resize", updateMetrics);
  }, [updateMetrics]);

  // Main animation render loop: calculates each card's 3D curved perspective & position
  useEffect(() => {
    let animId: number;
    const totalCards = LATEST_NEWS_DATA.length;

    const render = () => {
      // Smooth lerp towards target offset (buttery damping)
      offsetRef.current += (targetOffsetRef.current - offsetRef.current) * 0.085;

      const { cardWidth, gap, containerWidth } = metrics;
      const stride = cardWidth + gap;
      const totalSpan = totalCards * stride;
      const centerX = containerWidth / 2;

      cardElementsRef.current.forEach((el, i) => {
        if (!el) return;

        // Base position with current scroll offset
        // Cards slide in from left and slide out to the right
        const rawX = i * stride + offsetRef.current;

        // Wrap around smoothly across totalSpan
        let normalizedX = ((rawX % totalSpan) + totalSpan) % totalSpan;
        // Center around the middle of the viewport
        if (normalizedX > totalSpan / 2) {
          normalizedX -= totalSpan;
        }

        // Distance from dead center
        const distFromCenter = normalizedX;
        const normDist = distFromCenter / (containerWidth / 2); // -1 (left edge) to +1 (right edge)

        // 3D Bending towards the screen:
        // Cards on the left (normDist < 0) rotate positively (facing inward towards screen center)
        // Cards on the right (normDist > 0) rotate negatively (facing inward towards screen center)
        const rotateY = -normDist * 22; // Inward curved bowl / amphitheater angle
        const translateZ = -Math.pow(Math.abs(normDist), 1.6) * 110; // Recedes at the edges, closest in center
        const scale = Math.max(0.88, 1 - Math.abs(normDist) * 0.12);

        // Hide cards that are completely off screen to save GPU cycles
        const isOffscreen = Math.abs(normDist) > 1.8;
        if (isOffscreen) {
          el.style.visibility = "hidden";
          return;
        } else {
          el.style.visibility = "visible";
        }

        // Apply 3D matrix transform
        el.style.transform = `translate3d(${distFromCenter}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`;
        el.style.zIndex = `${Math.round(100 - Math.abs(normDist) * 50)}`;
      });

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [metrics]);

  // Mouse wheel listener: scrolls cards so they slide in from left and exit to the right
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      // Scrolling down (delta > 0) increases offset => moves cards from LEFT to RIGHT!
      targetOffsetRef.current += delta * 1.5;
    };

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => container.removeEventListener("wheel", handleWheel);
  }, []);

  // Touch and pointer drag listeners
  const onPointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    dragStartPosRef.current = e.clientX;
    dragStartOffsetRef.current = targetOffsetRef.current;
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const diff = e.clientX - dragStartPosRef.current;
    targetOffsetRef.current = dragStartOffsetRef.current + diff * 1.8;
  };

  const onPointerUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className="relative w-full h-[74vh] min-h-[580px] max-h-[740px] overflow-hidden select-none cursor-grab active:cursor-grabbing"
      style={{
        perspective: "1400px",
        perspectiveOrigin: "50% 50%",
      }}
    >
      {/* 3D Scene Container */}
      <div
        className="absolute inset-0 w-full h-full flex items-center justify-center pointer-events-none"
        style={{
          transformStyle: "preserve-3d",
        }}
      >
        {LATEST_NEWS_DATA.map((item, i) => (
          <article
            key={item.id}
            ref={(el) => {
              cardElementsRef.current[i] = el;
            }}
            style={{
              width: `${metrics.cardWidth}px`,
              transformStyle: "preserve-3d",
              willChange: "transform",
            }}
            className="group absolute top-1/2 -translate-y-1/2 flex flex-col justify-between h-[72vh] min-h-[560px] max-h-[710px] rounded-3xl bg-white border border-neutral-200/90 shadow-lg hover:shadow-2xl hover:border-black/35 transition-shadow duration-300 overflow-hidden pointer-events-auto"
          >
            {/* Card Top: Tall Architectural Image (Black & White by default, colorful on hover) */}
            <div className="relative w-full h-[52%] overflow-hidden bg-neutral-100 flex-shrink-0">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 80vw, (max-width: 1024px) 35vw, 20vw"
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out group-hover:scale-105"
                draggable={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-75 group-hover:opacity-40 transition-opacity duration-700" />

              {/* Top Floating Badge: Publication Source */}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-black/10 flex items-center gap-1.5 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-black inline-block" />
                <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-black">
                  {item.source}
                </span>
              </div>

              {/* Bottom Overlay Info: Index & Category */}
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-[11px] font-mono uppercase tracking-wider">
                <span className="opacity-90">{item.category}</span>
                <span className="font-bold">{item.indexStr}</span>
              </div>
            </div>

            {/* Card Body: Editorial Content */}
            <div className="flex-1 p-5 md:p-6 flex flex-col justify-between">
              <div>
                {/* Date & Domain */}
                <div className="flex items-center justify-between font-mono text-[11px] text-neutral-400 uppercase tracking-widest mb-3">
                  <span>{item.date}</span>
                  <span className="text-neutral-500 font-medium">{item.sourceUrlName}</span>
                </div>

                {/* Headline Title */}
                <h2 className="font-display text-base md:text-[17px] font-bold uppercase tracking-tight text-black leading-snug group-hover:text-neutral-700 transition-colors line-clamp-3">
                  {item.title}
                </h2>

                {/* Narrative Excerpt */}
                <p className="font-body text-xs text-neutral-600 line-clamp-4 leading-relaxed mt-3">
                  {item.excerpt}
                </p>
              </div>

              {/* Card Bottom: Direct External Redirect Button */}
              <div className="pt-4 border-t border-neutral-100 mt-4">
                <a
                  href={item.redirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 rounded-2xl border border-black/15 bg-neutral-50 hover:bg-black hover:text-white text-black transition-all duration-200 flex items-center justify-between text-xs font-mono uppercase tracking-wider font-semibold group/btn shadow-xs"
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
  );
}
