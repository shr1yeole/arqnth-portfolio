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

    // 1. Left card slides to the left, slightly scales, and fades out cleanly (GPU accelerated)
    tl.to(
      card0,
      {
        x: -160,
        scale: 1.05,
        opacity: 0,
        duration: 0.65,
        ease: "power2.out",
      },
      0
    );

    // 2. All remaining cards slide smoothly to the left
    tl.to(
      otherCards,
      {
        x: shiftDistance,
        duration: 0.65,
        ease: "power2.out",
      },
      0
    );

    // 3. Incoming background layer smoothly takes over the screen (pure opacity + scale, ZERO expensive GPU blur recalculations)
    if (incomingBg) {
      tl.fromTo(
        incomingBg,
        {
          opacity: 0,
          scale: 1.05,
        },
        {
          opacity: 1,
          scale: 1.02,
          duration: 0.7,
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
          duration: 0.6,
          ease: "power2.inOut",
        },
        0.08
      );
    }

    // 4. Text content transition
    if (textContentRef.current) {
      tl.to(
        textContentRef.current.children,
        {
          y: -25,
          opacity: 0,
          duration: 0.28,
          stagger: 0.03,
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
          { y: 35, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.06,
            ease: "power3.out",
          }
        );
      }
    }, 0.32);

    // 5. Slide counter number updates
    if (numberRef.current) {
      tl.to(
        numberRef.current,
        {
          y: -20,
          opacity: 0,
          duration: 0.22,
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
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            ease: "power3.out",
          }
        );
      }
    }, 0.28);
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

  // Wheel listener: triggers the left-slide and background takeover
  useEffect(() => {
    let lastWheelTime = 0;
    const handleWheel = (e: WheelEvent) => {
      const now = Date.now();
      if (now - lastWheelTime < 700 || isAnimatingRef.current || modalOpen) return;

      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) > 20) {
        lastWheelTime = now;
        advanceToNext();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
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
      <div className="absolute left-6 md:left-16 lg:left-24 bottom-28 md:bottom-32 lg:bottom-36 z-20 max-w-xl md:max-w-2xl pr-4">
        <div ref={textContentRef} className="flex flex-col">
          {/* Subtitle / Typology & Location with leading dash */}
          <div className="flex items-center gap-3 mb-2">
            <span className="w-6 h-[2px] bg-white/70" />
            <span className="text-xs md:text-sm uppercase tracking-[0.22em] text-white/90 font-mono font-medium">
              {displayedProject.location} — {displayedProject.typology}
            </span>
          </div>

          {/* Imposing Bold Uppercase Title */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black uppercase tracking-tight text-white leading-[0.92] drop-shadow-xl my-2 font-display">
            {displayedProject.title}
          </h1>

          {/* Architectural Description */}
          <p className="text-sm md:text-base text-neutral-300 font-body leading-relaxed max-w-lg mt-3 mb-6 line-clamp-3 drop-shadow">
            {displayedProject.description}
          </p>

          {/* Action CTAs */}
          <div className="flex items-center gap-4 pt-1">
            {/* Discover Photos / Project Details */}
            <button
              onClick={() => setModalOpen(true)}
              className="group px-8 py-3.5 rounded-full border border-white/50 bg-white/10 hover:bg-white hover:text-black transition-all duration-300 backdrop-blur-md flex items-center gap-3 text-xs md:text-sm font-semibold tracking-[0.16em] uppercase"
            >
              <Images className="w-4 h-4 text-white/80 group-hover:text-black transition-colors" />
              <span>DISCOVER PHOTOS</span>
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 4. Infinite Horizontal Scrolling Cards Track (Right side) */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 z-20 pl-4 pr-6 md:pr-16 w-full md:w-[62%] lg:w-[55%] overflow-visible pointer-events-auto">
        <div
          ref={cardsTrackRef}
          className="flex items-center gap-5 md:gap-7 overflow-x-visible py-6 pl-2"
        >
          {cardQueue.map(({ uid, project }, queueIdx) => (
            <div
              key={uid}
              onClick={() => handleCardClick(queueIdx)}
              className="group relative flex-shrink-0 w-52 sm:w-60 md:w-64 lg:w-72 h-80 sm:h-96 md:h-[400px] rounded-3xl overflow-hidden cursor-pointer shadow-2xl border border-white/15 hover:border-white/40"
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
                <div className="absolute bottom-6 left-6 right-6 text-white pointer-events-none">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="w-4 h-[1.5px] bg-white/70" />
                    <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-white/80 line-clamp-1">
                      {project.location}
                    </p>
                  </div>
                  <h3 className="text-lg md:text-xl font-bold uppercase tracking-tight leading-snug line-clamp-2 font-display">
                    {project.title}
                  </h3>
                </div>

                {/* Hover Badge */}
                <div className="absolute top-5 right-5 w-8 h-8 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowUpRight className="w-4 h-4 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. Bottom Controls Bar (Scroll prompt, Progress Bar, Large Slide Number) */}
      <div className="absolute bottom-8 md:bottom-12 left-6 md:left-16 right-6 md:right-16 z-30 flex items-center justify-between pointer-events-auto">
        {/* Left: Scroll to explore projects prompt */}
        <div className="flex items-center gap-3 py-1">
          <span className="w-6 h-[1.5px] bg-white/60" />
          <span className="text-xs md:text-sm uppercase tracking-[0.22em] text-white/90 font-mono font-medium">
            scroll to explore projects
          </span>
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

          <div className="relative w-full max-w-2xl h-full bg-neutral-900 border-l border-white/10 text-white overflow-y-auto p-8 md:p-14 z-10 flex flex-col justify-between animate-in slide-in-from-right duration-400">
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

              <div className="grid grid-cols-2 gap-6 p-6 rounded-2xl bg-white/5 border border-white/10 mb-8">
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
