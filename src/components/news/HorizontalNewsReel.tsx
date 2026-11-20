"use client";

import React, { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";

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
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Check scroll boundary to toggle arrow states
  const checkScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll);
    return () => {
      el.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  // Convert vertical mouse wheel into horizontal scroll inside the track
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const handleWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollBy({
          left: e.deltaY * 1.5,
          behavior: "smooth",
        });
      }
    };

    el.addEventListener("wheel", handleWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleWheel);
  }, []);

  const scrollByAmount = (direction: "left" | "right") => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const cardWidth = el.querySelector<HTMLElement>("[data-card]")?.offsetWidth || 300;
    const gap = 20;
    const scrollAmount = (cardWidth + gap) * 2;
    el.scrollBy({
      left: direction === "right" ? scrollAmount : -scrollAmount,
      behavior: "smooth",
    });
  };

  return (
    <section className="w-full flex flex-col justify-center min-h-[calc(100vh-140px)]">
      {/* Header Info & Scroll Controls */}
      <div className="w-full px-6 md:px-12 lg:px-16 flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="w-2.5 h-2.5 bg-black rounded-full inline-block" />
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-neutral-500 font-medium">
              03. Latest Chronicles &amp; Media Press
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-black leading-none">
            Architectural Dispatches
          </h1>
          <p className="text-neutral-500 font-sans text-xs sm:text-sm mt-2 max-w-xl">
            Curated press, peer-reviewed journals, and international monographs covering ArqNTH and regional architecture.
          </p>
        </div>

        {/* Scroll Controls & Counter */}
        <div className="flex items-center gap-4 self-end md:self-auto">
          <span className="font-mono text-xs uppercase tracking-widest text-neutral-400 font-medium">
            10 Chronicles
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollByAmount("left")}
              disabled={!canScrollLeft}
              aria-label="Scroll left"
              className="w-10 h-10 rounded-full border border-neutral-300 flex items-center justify-center text-black hover:bg-black hover:text-white transition-all disabled:opacity-30 disabled:pointer-events-none"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollByAmount("right")}
              disabled={!canScrollRight}
              aria-label="Scroll right"
              className="w-10 h-10 rounded-full border border-neutral-300 flex items-center justify-center text-black hover:bg-black hover:text-white transition-all disabled:opacity-30 disabled:pointer-events-none"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 5-Card Width Horizontal Track */}
      {/* On desktop (xl/2xl): exactly 5 vertical cards fit visible at a time: w-[calc((100%-4*1.25rem)/5)] */}
      <div className="w-full px-6 md:px-12 lg:px-16 overflow-hidden">
        <div
          ref={scrollContainerRef}
          className="flex items-stretch gap-5 overflow-x-auto no-scrollbar py-2"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
            scrollSnapType: "x mandatory",
          }}
        >
          {LATEST_NEWS_DATA.map((item) => (
            <article
              key={item.id}
              data-card
              className="group relative flex-shrink-0 flex flex-col justify-between w-[80vw] sm:w-[46vw] md:w-[31vw] lg:w-[23vw] xl:w-[calc((100%-4*1.25rem)/5)] h-[540px] md:h-[570px] lg:h-[600px] rounded-2xl bg-white border border-neutral-200/90 shadow-sm hover:shadow-xl hover:border-black/30 transition-all duration-300 overflow-hidden"
              style={{ scrollSnapAlign: "start" }}
            >
              {/* Card Top: Architectural Imagery */}
              <div className="relative w-full h-[46%] overflow-hidden bg-neutral-100 flex-shrink-0">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 80vw, (max-width: 1280px) 30vw, 20vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-70" />

                {/* Top Floating Badge: Publication Name */}
                <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full border border-black/10 flex items-center gap-1.5 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-black inline-block" />
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-black">
                    {item.source}
                  </span>
                </div>

                {/* Bottom Overlay Info: Index & Category */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-[11px] font-mono uppercase tracking-wider">
                  <span className="opacity-90">{item.category}</span>
                  <span className="font-bold">{item.indexStr}</span>
                </div>
              </div>

              {/* Card Body: Editorial Metadata & Excerpt */}
              <div className="flex-1 p-5 flex flex-col justify-between">
                <div>
                  {/* Date & Citation */}
                  <div className="flex items-center justify-between font-mono text-[11px] text-neutral-400 uppercase tracking-widest mb-2.5">
                    <span>{item.date}</span>
                    <span className="text-neutral-500 font-medium">{item.sourceUrlName}</span>
                  </div>

                  {/* Headline Title */}
                  <h2 className="font-display text-base md:text-[17px] font-bold uppercase tracking-tight text-black leading-snug group-hover:text-neutral-700 transition-colors line-clamp-3">
                    {item.title}
                  </h2>

                  {/* Narrative Excerpt */}
                  <p className="font-body text-xs text-neutral-600 line-clamp-3 leading-relaxed mt-2.5">
                    {item.excerpt}
                  </p>
                </div>

                {/* Card Bottom: Direct Redirect Button to Particular Website */}
                <div className="pt-4 border-t border-neutral-100 mt-3">
                  <a
                    href={item.redirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-3.5 rounded-xl border border-black/15 bg-neutral-50 hover:bg-black hover:text-white text-black transition-all duration-200 flex items-center justify-between text-xs font-mono uppercase tracking-wider font-semibold group/btn shadow-xs"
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
    </section>
  );
}
