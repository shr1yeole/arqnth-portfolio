"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import { ArrowUpRight, X, Share2, Images } from "lucide-react";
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

interface QueueCard {
  uid: number;
  projectIndex: number;
  project: ProjectItem;
}

export default function HorizontalProjectsGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayedProject, setDisplayedProject] = useState(PROJECTS_DATA[0]);
  const [displayedNumber, setDisplayedNumber] = useState(PROJECTS_DATA[0].indexStr);
  const [isAnimating, setIsAnimating] = useState(false);
  const isAnimatingRef = useRef(false);
  const [modalOpen, setModalOpen] = useState(false);

  // Initial queue of 8 cards with stable sequential uids
  const uidCounter = useRef(100);
  const [cardQueue, setCardQueue] = useState<QueueCard[]>(() => {
    const initial: QueueCard[] = [];
    for (let i = 1; i <= 8; i++) {
      const pIdx = i % PROJECTS_DATA.length;
      initial.push({
        uid: i,
        projectIndex: pIdx,
        project: PROJECTS_DATA[pIdx],
      });
    }
    return initial;
  });

  const containerRef = useRef<HTMLDivElement>(null);
  const textContentRef = useRef<HTMLDivElement>(null);
  const cardsTrackRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLDivElement>(null);

  // Permanent references to all 6 background image layers (ZERO unmounting / refreshing)
  const bgLayersRef = useRef<(HTMLDivElement | null)[]>([]);

  // Advance smoothly to next project
  const advanceToNext = useCallback(() => {
    if (isAnimatingRef.current || modalOpen) return;
    const currentIdx = activeIndex;
    const nextIdx = (currentIdx + 1) % PROJECTS_DATA.length;
    const nextProject = PROJECTS_DATA[nextIdx];

    setIsAnimating(true);
    isAnimatingRef.current = true;

    const track = cardsTrackRef.current;
    if (!track || track.children.length === 0) {
      setActiveIndex(nextIdx);
      setDisplayedProject(nextProject);
      setDisplayedNumber(nextProject.indexStr);
      setIsAnimating(false);
      isAnimatingRef.current = false;
      return;
    }

    const card0 = track.children[0] as HTMLElement;
    const otherCards = Array.from(track.children).slice(1) as HTMLElement[];
    const cardWidth = card0.offsetWidth || 260;
    const gap = 24;
    const shiftDistance = -(cardWidth + gap);

    const currentBg = bgLayersRef.current[currentIdx];
    const incomingBg = bgLayersRef.current[nextIdx];

    const tl = gsap.timeline({
      onComplete: () => {
        // Synchronously update React state and reset transforms to avoid 1-frame snap
        flushSync(() => {
          setActiveIndex(nextIdx);
          setDisplayedProject(nextProject);
          setDisplayedNumber(nextProject.indexStr);

          // Update cardQueue: drop first card, push next wrapped project to the end
          setCardQueue((prev) => {
            const nextQueueProjectIdx =
              (prev[prev.length - 1].projectIndex + 1) % PROJECTS_DATA.length;
            uidCounter.current += 1;
            const newCard: QueueCard = {
              uid: uidCounter.current,
              projectIndex: nextQueueProjectIdx,
              project: PROJECTS_DATA[nextQueueProjectIdx],
            };
            return [...prev.slice(1), newCard];
          });
        });

        // Reset card transforms cleanly once new queue items are in the DOM
        gsap.set(card0, { clearProps: "all" });
        gsap.set(otherCards, { clearProps: "transform" });

        setIsAnimating(false);
        isAnimatingRef.current = false;
      },
    });

    // 1. Left card slides swiftly to the left, slightly scales, and fades out cleanly (GPU accelerated)
    tl.to(
      card0,
      {
        x: -160,
        scale: 1.04,
        opacity: 0,
        duration: 0.44,
        ease: "power2.out",
      },
      0
    );

    // 2. All remaining cards slide smoothly and responsively to the left
    tl.to(
      otherCards,
      {
        x: shiftDistance,
        duration: 0.44,
        ease: "power2.out",
      },
      0
    );

    // 3. Incoming background layer smoothly takes over the screen
    if (incomingBg) {
      tl.fromTo(
        incomingBg,
        {
          opacity: 0,
          scale: 1.04,
        },
        {
          opacity: 1,
          scale: 1.02,
          duration: 0.46,
          ease: "power2.out",
        },
        0
      );
    }

    // Fade out previous background underneath
    if (currentBg) {
      tl.to(
        currentBg,
        {
          opacity: 0,
          scale: 1.0,
          duration: 0.42,
          ease: "power2.inOut",
        },
        0.04
      );
    }

    // 4. Text content transition (instant reflex with zero delayed blank gap)
    if (textContentRef.current) {
      tl.to(
        textContentRef.current.children,
        {
          y: -18,
          opacity: 0,
          duration: 0.16,
          stagger: 0.02,
          ease: "power2.in",
        },
        0
      );
    }

    tl.add(() => {
      setDisplayedProject(nextProject);
      if (textContentRef.current) {
        gsap.fromTo(
          textContentRef.current.children,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.38,
            stagger: 0.03,
            ease: "power3.out",
          }
        );
      }
    }, 0.16);

    // 5. Slide counter number updates
    if (numberRef.current) {
      tl.to(
        numberRef.current,
        {
          y: -14,
          opacity: 0,
          duration: 0.14,
          ease: "power2.in",
        },
        0
      );
    }

    tl.add(() => {
      setDisplayedNumber(nextProject.indexStr);
      if (numberRef.current) {
        gsap.fromTo(
          numberRef.current,
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.32,
            ease: "power3.out",
          }
        );
      }
    }, 0.14);
  }, [activeIndex, isAnimating, modalOpen]);

  // Click handler for cards
  const handleCardClick = (queueIdx: number) => {
    if (isAnimating || modalOpen) return;
    if (queueIdx === 0) {
      advanceToNext();
    } else {
      advanceToNext();
    }
  };

  // Wheel listener: triggers swift, effortless scroll reflex with zero perceived delay
  useEffect(() => {
    let lastWheelTime = 0;
    let accumulatedDelta = 0;
    let resetTimer: ReturnType<typeof setTimeout> | null = null;

    const handleWheel = (e: WheelEvent) => {
      if (modalOpen) return;
      e.preventDefault();

      const now = Date.now();
      if (isAnimatingRef.current || now - lastWheelTime < 420) return;

      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) < 2) return;

      accumulatedDelta += delta;

      // Quick reflex: low threshold so gentle natural scrolls immediately trigger
      if (Math.abs(accumulatedDelta) >= 10) {
        lastWheelTime = now;
        accumulatedDelta = 0;
        advanceToNext();
      }

      if (resetTimer) clearTimeout(resetTimer);
      resetTimer = setTimeout(() => {
        accumulatedDelta = 0;
      }, 140);
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      window.removeEventListener("wheel", handleWheel);
      if (resetTimer) clearTimeout(resetTimer);
    };
  }, [advanceToNext, modalOpen]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (modalOpen) {
        if (e.key === "Escape") setModalOpen(false);
        return;
      }
      if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === " ") {
        advanceToNext();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [advanceToNext, modalOpen]);

  // Active progress percentage
  const progressPercent = ((activeIndex + 1) / PROJECTS_DATA.length) * 100;

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden bg-black select-none text-white font-sans"
    >
      {/* 1. Permanent Preloaded Background Image Layers (ZERO flashing / ZERO refreshes) */}
      <div className="absolute inset-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        {PROJECTS_DATA.map((proj, idx) => (
          <div
            key={proj.id}
            ref={(el) => {
              bgLayersRef.current[idx] = el;
            }}
            className="absolute inset-0 w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: `url(${proj.image})`,
              filter: "brightness(0.85) contrast(1.05)",
              opacity: idx === 0 ? 1 : 0,
              transform: "scale(1.02)",
              willChange: "opacity, transform, filter",
            }}
          />
        ))}
      </div>

      {/* 2. Scrim Vignette: Purely Left and Bottom (NO TOP GRADIENT) */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/35 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent z-10 pointer-events-none" />

      {/* 3. Left Hero Architectural Content */}
      <div className="absolute left-4 sm:left-6 md:left-12 lg:left-20 bottom-16 sm:bottom-20 md:bottom-28 lg:bottom-32 z-20 w-auto max-w-[calc(100vw-2rem)] sm:max-w-md md:max-w-[42vw] lg:max-w-[40vw] xl:max-w-xl pr-2 sm:pr-4">
        <div ref={textContentRef} className="flex flex-col">
          {/* Subtitle / Typology & Location with leading dash */}
          <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
            <span className="w-4 sm:w-6 h-[2px] bg-white/70" />
            <span className="text-[10px] sm:text-xs md:text-sm uppercase tracking-[0.2em] sm:tracking-[0.22em] text-white/90 font-mono font-medium truncate">
              {displayedProject.location} — {displayedProject.typology}
            </span>
          </div>

          {/* Imposing Bold Uppercase Title */}
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-7xl font-black uppercase tracking-tight text-white leading-[0.94] drop-shadow-xl my-1 sm:my-2 font-display">
            {displayedProject.title}
          </h1>

          {/* Architectural Description */}
          <p className="text-xs sm:text-sm md:text-base text-neutral-300 font-body leading-relaxed max-w-lg mt-1 sm:mt-2 mb-3 sm:mb-6 line-clamp-2 sm:line-clamp-3 drop-shadow">
            {displayedProject.description}
          </p>

          {/* Action CTAs */}
          <div className="flex items-center gap-4 pt-1">
            {/* Discover Photos / Project Details */}
            <button
              onClick={() => setModalOpen(true)}
              className="group px-5 py-2.5 sm:px-8 sm:py-3.5 rounded-full border border-white/50 bg-white/10 hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-md flex items-center gap-2 sm:gap-3 text-[11px] sm:text-xs md:text-sm font-semibold tracking-[0.14em] sm:tracking-[0.16em] uppercase"
            >
              <Images className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white/80 group-hover:text-black transition-colors" />
              <span>DISCOVER PHOTOS</span>
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 4. Infinite Horizontal Scrolling Cards Track (Right side on desktop, top-center on mobile) */}
      <div className="absolute right-0 top-[34%] sm:top-[36%] md:top-1/2 -translate-y-1/2 z-20 pl-4 pr-4 sm:pr-6 md:pr-12 lg:pr-16 w-full md:w-[54%] lg:w-[55%] overflow-visible pointer-events-auto">
        <div
          ref={cardsTrackRef}
          className="flex items-center gap-4 sm:gap-5 md:gap-7 overflow-x-visible py-4 sm:py-6 pl-2"
        >
          {cardQueue.map(({ uid, project }, queueIdx) => (
            <div
              key={uid}
              onClick={() => handleCardClick(queueIdx)}
              className="group relative flex-shrink-0 w-44 sm:w-52 md:w-60 lg:w-72 h-64 sm:h-76 md:h-96 lg:h-[400px] rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer shadow-2xl border border-white/15 hover:border-white/40"
              style={{
                boxShadow: "0 20px 40px rgba(0,0,0,0.6)",
                willChange: "transform",
              }}
            >
              {/* Inner wrapper for hover lift that never fights GSAP transform */}
              <div className="w-full h-full relative transition-transform duration-300 ease-out group-hover:scale-[1.03] group-hover:-translate-y-1">
                {/* Card Image */}
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 240px, 300px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Bottom Card Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                {/* Card Details Overlay */}
                <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 text-white pointer-events-none">
                  <div className="flex items-center gap-2 mb-1.5 sm:mb-2">
                    <span className="w-3.5 sm:w-4 h-[1.5px] bg-white/70" />
                    <p className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.16em] text-white/80 line-clamp-1">
                      {project.location}
                    </p>
                  </div>
                  <h3 className="text-base sm:text-lg md:text-xl font-bold uppercase tracking-tight leading-snug line-clamp-2 font-display">
                    {project.title}
                  </h3>
                </div>

                {/* Hover Badge */}
                <div className="absolute top-4 sm:top-5 right-4 sm:right-5 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Bottom Controls Bar (Scroll prompt, Progress Bar, Large Slide Number) */}
      <div className="absolute bottom-4 sm:bottom-6 md:bottom-10 left-4 sm:left-6 md:left-12 lg:left-16 right-4 sm:right-6 md:right-12 lg:right-16 z-30 flex items-center justify-between pointer-events-auto">
        {/* Left: Scroll to explore projects prompt */}
        <div className="hidden sm:flex items-center gap-2 sm:gap-3 py-1">
          <span className="w-4 sm:w-6 h-[1.5px] bg-white/60" />
          <span className="text-[11px] sm:text-xs md:text-sm uppercase tracking-[0.2em] sm:tracking-[0.22em] text-white/90 font-mono font-medium">
            scroll to explore projects
          </span>
        </div>

        {/* Center: Sleek Progress Line with Reference Yellow/Amber Accent */}
        <div className="flex items-center gap-4 flex-1 max-w-[140px] sm:max-w-xs md:max-w-md mx-4 sm:mx-8">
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
            className="text-2xl sm:text-3xl md:text-5xl font-black tracking-tight text-white leading-none inline-block min-w-[2ch] text-right"
          >
            {displayedNumber}
          </span>
        </div>
      </div>

      {/* 6. Comprehensive Architectural Deep Dive Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-md transition-all duration-500">
          <div
            className="absolute inset-0"
            onClick={() => setModalOpen(false)}
          />

          <div className="relative w-full max-w-2xl h-full bg-neutral-900 border-l border-white/10 text-white overflow-y-auto p-5 sm:p-8 md:p-14 z-10 flex flex-col justify-between animate-in slide-in-from-right duration-400">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">
                  <span>ArqNTH Project Register</span>
                  <span>•</span>
                  <span>{displayedProject.indexStr}</span>
                </div>
                <button
                  onClick={() => setModalOpen(false)}
                  className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative w-full h-72 md:h-80 rounded-2xl overflow-hidden my-8 border border-white/10">
                <Image
                  src={displayedProject.image}
                  alt={displayedProject.title}
                  fill
                  className="object-cover"
                />
              </div>

              <p className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-400 mb-2">
                {displayedProject.location} — {displayedProject.year}
              </p>
              <h2 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-white mb-6 font-display">
                {displayedProject.title}
              </h2>

              <p className="text-neutral-300 font-body leading-relaxed text-sm md:text-base mb-8">
                {displayedProject.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 p-4 sm:p-6 rounded-2xl bg-white/5 border border-white/10 mb-8">
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                    Gross Built Area
                  </p>
                  <p className="text-sm font-semibold text-white mt-1">
                    {displayedProject.specs.area}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                    Project Typology
                  </p>
                  <p className="text-sm font-semibold text-white mt-1">
                    {displayedProject.specs.typology}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                    Execution Status
                  </p>
                  <p className="text-sm font-semibold text-white mt-1">
                    {displayedProject.specs.status}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                    Key Materials
                  </p>
                  <p className="text-sm font-semibold text-white mt-1">
                    {displayedProject.specs.materials}
                  </p>
                </div>
              </div>
            </div>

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
