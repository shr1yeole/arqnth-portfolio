"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowUpRight, X, Bookmark, Share2 } from "lucide-react";
import gsap from "gsap";

export interface ProjectItem {
  id: string;
  indexStr: string;
  title: string;
  typology: string;
  location: string;
  year: string;
  image: string;
  description: string;
  specs: {
    area: string;
    typology: string;
    status: string;
    materials: string;
  };
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "sunken-court",
    indexStr: "01",
    title: "HAVELI OF THE SUNKEN COURT",
    typology: "Heritage Adaptation",
    location: "Jodhpur, Rajasthan",
    year: "2024",
    image: "/images/arqnth-render-2.jpg",
    description:
      "Subterranean stone sanctuaries carved to capture desert breezes and harness passive geothermal cooling through perforated sandstone screens.",
    specs: {
      area: "1,450 sq.m",
      typology: "Heritage Adaptation",
      status: "Built / Realized",
      materials: "Dholpur Sandstone, Lime Plaster, Cast Bronze",
    },
  },
  {
    id: "monolith-house",
    indexStr: "02",
    title: "THE MONOLITH HOUSE",
    typology: "Brutalist Sanctuary",
    location: "Ahmedabad, Gujarat",
    year: "2023",
    image: "/images/arqnth-render-3.jpg",
    description:
      "Cast-in-place pigmented concrete volumes balancing massive tectonic weight against sharp apertures of meditative light and interior reflection pools.",
    specs: {
      area: "820 sq.m",
      typology: "Private Residential",
      status: "Completed",
      materials: "Exposed Board-marked Concrete, Teak, Basalt",
    },
  },
  {
    id: "vayu-pavilion",
    indexStr: "03",
    title: "VAYU WATERFRONT PAVILION",
    typology: "Public Infrastructure",
    location: "Pushkar, Rajasthan",
    year: "2024",
    image: "/images/arqnth-render-1.jpg",
    description:
      "Stepped granite platforms extending outward into the water, framing sunset reflections and public gatherings along the lake edge.",
    specs: {
      area: "2,800 sq.m",
      typology: "Civic Pavilion",
      status: "Under Construction",
      materials: "Rough-hewn Granite, Weathering Steel, Water Basins",
    },
  },
  {
    id: "nalanda-center",
    indexStr: "04",
    title: "NALANDA ATRIUM & HUMANITIES",
    typology: "Civic & Educational",
    location: "Rajgir, Bihar",
    year: "2022",
    image: "/images/arqnth-render-4.jpg",
    description:
      "A grand light-flooded multi-level colonnade sculptured with fluted travertine pillars, celebrating acoustic clarity and spatial contemplation.",
    specs: {
      area: "4,600 sq.m",
      typology: "Institutional / Research",
      status: "Built / Commission",
      materials: "Fluted Travertine, Acoustical White Oak, Structural Glass",
    },
  },
  {
    id: "quiet-inscription",
    indexStr: "05",
    title: "TERRACE OF QUIET INSCRIPTION",
    typology: "Sacred & Contemplative",
    location: "Varanasi, Uttar Pradesh",
    year: "2023",
    image: "/images/arqnth-render-5.jpg",
    description:
      "Layered basalt terraces responding to seasonal river levels, quiet courtyards woven between historical stone alleyways.",
    specs: {
      area: "1,120 sq.m",
      typology: "Contemplative Complex",
      status: "Built",
      materials: "Black Basalt, Weathered Copper, Hand-chiseled Slate",
    },
  },
  {
    id: "ghat-stepwell",
    indexStr: "06",
    title: "GHAT STEPWELL & ECO-RESERVE",
    typology: "Water Conservation & Culture",
    location: "Maheshwar, Madhya Pradesh",
    year: "2024",
    image: "/images/arqnth-render-6.jpg",
    description:
      "A contemporary reinvention of traditional baoli stepwells, intertwining rainwater harvesting with public cultural terraces.",
    specs: {
      area: "3,400 sq.m",
      typology: "Ecological Infrastructure",
      status: "Design Development",
      materials: "Hydraulic Lime, Local Sandstone, Permeable Terracotta",
    },
  },
];

export default function HorizontalProjectsGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevBgImage, setPrevBgImage] = useState(PROJECTS_DATA[0].image);
  const [isAnimating, setIsAnimating] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [bookmarked, setBookmarked] = useState<Record<string, boolean>>({});

  const containerRef = useRef<HTMLDivElement>(null);
  const textContentRef = useRef<HTMLDivElement>(null);
  const cardsTrackRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLDivElement>(null);
  const currentHeroRef = useRef<HTMLDivElement>(null);
  const expandingCloneRef = useRef<HTMLDivElement>(null);

  const activeProject = PROJECTS_DATA[activeIndex];

  // Transition to another project with expanding card animation
  const transitionToProject = useCallback(
    (targetIndex: number, cardElement?: HTMLElement | null) => {
      if (isAnimating || targetIndex === activeIndex) return;
      if (targetIndex < 0 || targetIndex >= PROJECTS_DATA.length) return;

      setIsAnimating(true);
      const targetProject = PROJECTS_DATA[targetIndex];

      // Keep current active project as previous background until transition completes
      setPrevBgImage(PROJECTS_DATA[activeIndex].image);

      if (cardElement && containerRef.current && expandingCloneRef.current) {
        const cardRect = cardElement.getBoundingClientRect();
        const containerRect = containerRef.current.getBoundingClientRect();

        const clone = expandingCloneRef.current;
        clone.style.backgroundImage = `url(${targetProject.image})`;
        clone.style.display = "block";
        clone.style.top = `${cardRect.top - containerRect.top}px`;
        clone.style.left = `${cardRect.left - containerRect.left}px`;
        clone.style.width = `${cardRect.width}px`;
        clone.style.height = `${cardRect.height}px`;
        clone.style.borderRadius = "24px";
        clone.style.opacity = "1";
        clone.style.zIndex = "15"; // Sits behind the cards track (z-20) and in front of old background (z-0)

        // Animate text on left out
        if (textContentRef.current) {
          gsap.to(textContentRef.current.children, {
            y: -25,
            opacity: 0,
            duration: 0.35,
            stagger: 0.04,
            ease: "power2.in",
          });
        }

        // Animate counter out
        if (numberRef.current) {
          gsap.to(numberRef.current, {
            y: -25,
            opacity: 0,
            duration: 0.3,
            ease: "power2.in",
          });
        }

        // Expand clone to full screen viewport
        gsap.to(clone, {
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          borderRadius: "0px",
          duration: 0.9,
          ease: "power3.inOut",
          onComplete: () => {
            setActiveIndex(targetIndex);

            // Fade clone out once base background matches
            gsap.to(clone, {
              opacity: 0,
              duration: 0.25,
              onComplete: () => {
                clone.style.display = "none";
                setIsAnimating(false);
              },
            });

            // Animate new text into view
            if (textContentRef.current) {
              gsap.fromTo(
                textContentRef.current.children,
                { y: 40, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.65,
                  stagger: 0.08,
                  ease: "power3.out",
                }
              );
            }

            // Animate new counter into view
            if (numberRef.current) {
              gsap.fromTo(
                numberRef.current,
                { y: 25, opacity: 0 },
                {
                  y: 0,
                  opacity: 1,
                  duration: 0.55,
                  ease: "power3.out",
                }
              );
            }
          },
        });
      } else {
        // Fallback smooth transition (when triggered by arrow or scroll without direct card click)
        if (textContentRef.current) {
          gsap.to(textContentRef.current.children, {
            y: -25,
            opacity: 0,
            duration: 0.3,
            stagger: 0.04,
            ease: "power2.in",
          });
        }

        if (numberRef.current) {
          gsap.to(numberRef.current, {
            y: -20,
            opacity: 0,
            duration: 0.25,
            ease: "power2.in",
          });
        }

        setTimeout(() => {
          setActiveIndex(targetIndex);

          if (textContentRef.current) {
            gsap.fromTo(
              textContentRef.current.children,
              { y: 35, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.6,
                stagger: 0.07,
                ease: "power3.out",
                onComplete: () => setIsAnimating(false),
              }
            );
          }

          if (numberRef.current) {
            gsap.fromTo(
              numberRef.current,
              { y: 20, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.5,
                ease: "power3.out",
              }
            );
          }
        }, 320);
      }
    },
    [activeIndex, isAnimating]
  );

  const handleNext = useCallback(() => {
    if (isAnimating) return;
    const nextIdx = (activeIndex + 1) % PROJECTS_DATA.length;
    const nextCard = cardsTrackRef.current?.querySelector<HTMLElement>(
      `[data-project-index="${nextIdx}"]`
    );
    transitionToProject(nextIdx, nextCard);
  }, [activeIndex, isAnimating, transitionToProject]);

  const handlePrev = useCallback(() => {
    if (isAnimating) return;
    const prevIdx = (activeIndex - 1 + PROJECTS_DATA.length) % PROJECTS_DATA.length;
    const prevCard = cardsTrackRef.current?.querySelector<HTMLElement>(
      `[data-project-index="${prevIdx}"]`
    );
    transitionToProject(prevIdx, prevCard);
  }, [activeIndex, isAnimating, transitionToProject]);

  // Wheel listener for horizontal step progression
  useEffect(() => {
    let lastWheelTime = 0;
    const handleWheel = (e: WheelEvent) => {
      const now = Date.now();
      if (now - lastWheelTime < 650 || isAnimating || modalOpen) return;

      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) > 30) {
        lastWheelTime = now;
        if (delta > 0) {
          handleNext();
        } else {
          handlePrev();
        }
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [handleNext, handlePrev, isAnimating, modalOpen]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (modalOpen) {
        if (e.key === "Escape") setModalOpen(false);
        return;
      }
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNext, handlePrev, modalOpen]);

  // Queue of remaining cards
  const remainingCards: { item: ProjectItem; index: number }[] = [];
  for (let i = 1; i < PROJECTS_DATA.length; i++) {
    const idx = (activeIndex + i) % PROJECTS_DATA.length;
    remainingCards.push({ item: PROJECTS_DATA[idx], index: idx });
  }

  // Progress percentage
  const progressPercent = ((activeIndex + 1) / PROJECTS_DATA.length) * 100;

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden bg-black select-none text-white font-sans"
    >
      {/* 1. Underlying Base Background Hero */}
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center z-0 scale-[1.01]"
        style={{
          backgroundImage: `url(${prevBgImage})`,
          filter: "brightness(0.85) contrast(1.05)",
        }}
      />

      {/* Current Active Background Hero */}
      <div
        ref={currentHeroRef}
        className="absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-700 ease-out z-0 scale-[1.02]"
        style={{
          backgroundImage: `url(${activeProject.image})`,
          filter: "brightness(0.85) contrast(1.05)",
        }}
      />

      {/* 2. Cinematic Scrim / Dark Vignette */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-black/20 z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30 z-10 pointer-events-none" />

      {/* 3. Expanding Clone Layer for Hero Transition */}
      <div
        ref={expandingCloneRef}
        className="absolute hidden bg-cover bg-center pointer-events-none shadow-2xl"
        style={{
          boxShadow: "0 25px 60px -15px rgba(0, 0, 0, 0.8)",
        }}
      />

      {/* 4. Left Hero Architectural Content */}
      <div className="absolute left-6 md:left-16 lg:left-24 bottom-28 md:bottom-32 lg:bottom-36 z-20 max-w-xl md:max-w-2xl pr-4">
        <div ref={textContentRef} className="flex flex-col">
          {/* Subtitle / Typology & Location with leading dash */}
          <div className="flex items-center gap-3 mb-2">
            <span className="w-6 h-[2px] bg-white/70" />
            <span className="text-xs md:text-sm uppercase tracking-[0.22em] text-white/90 font-mono font-medium">
              {activeProject.location} — {activeProject.typology}
            </span>
          </div>

          {/* Imposing Bold Uppercase Title */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight text-white leading-[0.92] drop-shadow-xl my-2 font-display">
            {activeProject.title}
          </h1>

          {/* Architectural Description */}
          <p className="text-sm md:text-base text-neutral-300 font-body leading-relaxed max-w-lg mt-3 mb-6 line-clamp-3 drop-shadow">
            {activeProject.description}
          </p>

          {/* Action CTAs */}
          <div className="flex items-center gap-4 pt-1">
            {/* Bookmark button with reference yellow/amber accent */}
            <button
              onClick={() =>
                setBookmarked((prev) => ({
                  ...prev,
                  [activeProject.id]: !prev[activeProject.id],
                }))
              }
              aria-label="Bookmark Project"
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                bookmarked[activeProject.id]
                  ? "bg-amber-500 text-white shadow-lg shadow-amber-500/30 scale-105"
                  : "bg-amber-500/90 hover:bg-amber-400 text-white backdrop-blur-md"
              }`}
            >
              <Bookmark
                className={`w-5 h-5 ${
                  bookmarked[activeProject.id] ? "fill-white" : ""
                }`}
              />
            </button>

            {/* Discover Location / Project Details */}
            <button
              onClick={() => setModalOpen(true)}
              className="group px-7 py-3 rounded-full border border-white/50 bg-white/10 hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-md flex items-center gap-3 text-xs md:text-sm font-semibold tracking-[0.16em] uppercase"
            >
              <span>DISCOVER LOCATION</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 5. Horizontal Scrolling Cards Track (Right side) */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 z-20 pl-4 pr-6 md:pr-16 w-full md:w-[60%] lg:w-[52%] overflow-visible pointer-events-auto">
        <div
          ref={cardsTrackRef}
          className="flex items-center gap-5 md:gap-7 overflow-x-auto no-scrollbar py-6 pl-2"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {remainingCards.map(({ item, index }) => (
            <div
              key={item.id}
              data-project-index={index}
              onClick={(e) => transitionToProject(index, e.currentTarget)}
              className="group relative flex-shrink-0 w-52 sm:w-60 md:w-64 lg:w-72 h-80 sm:h-96 md:h-[400px] rounded-3xl overflow-hidden cursor-pointer shadow-2xl transition-all duration-500 ease-out hover:scale-[1.04] hover:-translate-y-2 border border-white/15 hover:border-white/40"
              style={{
                boxShadow: "0 20px 40px rgba(0,0,0,0.6)",
              }}
            >
              {/* Card Image */}
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 240px, 300px"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* Bottom Card Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              {/* Card Details Overlay */}
              <div className="absolute bottom-6 left-6 right-6 text-white pointer-events-none">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-4 h-[1.5px] bg-white/70" />
                  <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-white/80 line-clamp-1">
                    {item.location}
                  </p>
                </div>
                <h3 className="text-lg md:text-xl font-bold uppercase tracking-tight leading-snug line-clamp-2 font-display">
                  {item.title}
                </h3>
              </div>

              {/* Hover Badge */}
              <div className="absolute top-5 right-5 w-8 h-8 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ArrowUpRight className="w-4 h-4 text-white" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 6. Bottom Controls Bar (Prev/Next, Progress Bar, Large Slide Number) */}
      <div className="absolute bottom-8 md:bottom-12 left-6 md:left-16 right-6 md:right-16 z-30 flex items-center justify-between pointer-events-auto">
        {/* Left: Circular Arrow Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={handlePrev}
            disabled={isAnimating}
            aria-label="Previous project"
            className="w-12 h-12 rounded-full border border-white/30 bg-black/30 hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-md flex items-center justify-center group disabled:opacity-40"
          >
            <ChevronLeft className="w-5 h-5 transition-transform duration-200 group-hover:-translate-x-0.5" />
          </button>
          <button
            onClick={handleNext}
            disabled={isAnimating}
            aria-label="Next project"
            className="w-12 h-12 rounded-full border border-white/30 bg-black/30 hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-md flex items-center justify-center group disabled:opacity-40"
          >
            <ChevronRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Center: Sleek Progress Line with Reference Yellow/Amber Accent */}
        <div className="hidden sm:flex items-center gap-4 flex-1 max-w-xs md:max-w-md mx-8">
          <div className="relative w-full h-[2.5px] bg-white/25 rounded-full overflow-hidden">
            <div
              className="absolute left-0 top-0 h-full bg-amber-400 transition-all duration-500 ease-out rounded-full shadow-[0_0_8px_rgba(251,191,36,0.6)]"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Right: Slide Number Counter */}
        <div className="flex items-baseline font-display">
          <span
            ref={numberRef}
            className="text-4xl md:text-5xl font-black tracking-tight text-white leading-none inline-block min-w-[2ch] text-right"
          >
            {activeProject.indexStr}
          </span>
        </div>
      </div>

      {/* 7. Comprehensive Architectural Deep Dive Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-md transition-all duration-500">
          {/* Backdrop click to close */}
          <div
            className="absolute inset-0"
            onClick={() => setModalOpen(false)}
          />

          {/* Slide-in panel */}
          <div className="relative w-full max-w-2xl h-full bg-neutral-900 border-l border-white/10 text-white overflow-y-auto p-8 md:p-14 z-10 flex flex-col justify-between animate-in slide-in-from-right duration-400">
            <div>
              {/* Header inside modal */}
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">
                  <span>ArqNTH Project Register</span>
                  <span>•</span>
                  <span>{activeProject.indexStr}</span>
                </div>
                <button
                  onClick={() => setModalOpen(false)}
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Project Image */}
              <div className="relative w-full h-72 md:h-80 rounded-2xl overflow-hidden my-8 border border-white/10">
                <Image
                  src={activeProject.image}
                  alt={activeProject.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Title & Location */}
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-400 mb-2">
                {activeProject.location} — {activeProject.year}
              </p>
              <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-white mb-6 font-display">
                {activeProject.title}
              </h2>

              {/* Narrative */}
              <p className="text-neutral-300 font-body leading-relaxed text-sm md:text-base mb-8">
                {activeProject.description}
              </p>

              {/* Architectural Technical Specifications */}
              <div className="grid grid-cols-2 gap-6 p-6 rounded-2xl bg-white/5 border border-white/10 mb-8">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                    Gross Built Area
                  </p>
                  <p className="text-sm font-semibold text-white mt-1">
                    {activeProject.specs.area}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                    Project Typology
                  </p>
                  <p className="text-sm font-semibold text-white mt-1">
                    {activeProject.specs.typology}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                    Execution Status
                  </p>
                  <p className="text-sm font-semibold text-white mt-1">
                    {activeProject.specs.status}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                    Key Materials
                  </p>
                  <p className="text-sm font-semibold text-white mt-1">
                    {activeProject.specs.materials}
                  </p>
                </div>
              </div>
            </div>

            {/* Modal Bottom Actions */}
            <div className="pt-6 border-t border-white/10 flex items-center justify-between">
              <a
                href="/contact-career"
                className="px-8 py-3.5 rounded-full bg-white text-black font-semibold uppercase text-xs tracking-[0.16em] hover:bg-neutral-200 transition-colors"
              >
                Inquire About Project
              </a>
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(window.location.href);
                  alert("Project link copied to clipboard!");
                }}
                className="flex items-center gap-2 text-xs uppercase tracking-widest text-neutral-400 hover:text-white transition-colors"
              >
                <Share2 className="w-4 h-4" />
                <span>Share</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
