"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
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

// Tripled list for infinite jump-free continuous sliding track
const THREE_SETS_PROJECTS = [
  ...PROJECTS_DATA,
  ...PROJECTS_DATA,
  ...PROJECTS_DATA,
];

export default function HorizontalProjectsGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayedProject, setDisplayedProject] = useState(PROJECTS_DATA[0]);
  const [displayedNumber, setDisplayedNumber] = useState(PROJECTS_DATA[0].indexStr);
  const [modalOpen, setModalOpen] = useState(false);

  // Background dual-buffer images
  const [bgImageA, setBgImageA] = useState(PROJECTS_DATA[0].image);
  const [bgImageB, setBgImageB] = useState(PROJECTS_DATA[1].image);

  // References
  const containerRef = useRef<HTMLDivElement>(null);
  const textContentRef = useRef<HTMLDivElement>(null);
  const cardsTrackRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLDivElement>(null);
  const bgARef = useRef<HTMLDivElement>(null);
  const bgBRef = useRef<HTMLDivElement>(null);

  // Internal animation & track state (refs avoid re-binding listeners)
  const isAnimatingRef = useRef(false);
  const activeIndexRef = useRef(0);
  const trackPositionRef = useRef(6); // Start at middle set (index 6 = project 0)
  const activeBgLayerRef = useRef<"A" | "B">("A");
  const lastScrollTimeRef = useRef(0);

  // Preload all project images into browser memory on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      PROJECTS_DATA.forEach((p) => {
        const img = new window.Image();
        img.src = p.image;
      });
    }
  }, []);

  // Measure card width + gap dynamically
  const getStepWidth = useCallback(() => {
    const track = cardsTrackRef.current;
    if (!track || track.children.length === 0) return 304;
    const firstCard = track.children[0] as HTMLElement;
    const cardWidth = firstCard.offsetWidth || 280;
    const gap = 24;
    return cardWidth + gap;
  }, []);

  // Set initial track position on mount
  useEffect(() => {
    const step = getStepWidth();
    if (cardsTrackRef.current) {
      gsap.set(cardsTrackRef.current, { x: -trackPositionRef.current * step });
    }
  }, [getStepWidth]);

  // Handle window resize to keep track positioned accurately
  useEffect(() => {
    const handleResize = () => {
      const step = getStepWidth();
      if (cardsTrackRef.current) {
        gsap.set(cardsTrackRef.current, { x: -trackPositionRef.current * step });
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [getStepWidth]);

  // Seamless, jump-free forward transition
  const advanceToNext = useCallback(() => {
    if (isAnimatingRef.current || modalOpen) return;
    isAnimatingRef.current = true;

    const currentTrackPos = trackPositionRef.current;
    const nextTrackPos = currentTrackPos + 1;
    const nextProjIndex = nextTrackPos % PROJECTS_DATA.length;
    const incomingProject = PROJECTS_DATA[nextProjIndex];

    const step = getStepWidth();
    const targetX = -nextTrackPos * step;

    // Left card in the viewport line before transition
    const track = cardsTrackRef.current;
    const currentLeftCard = track?.children[currentTrackPos] as HTMLElement | undefined;

    // Dual-buffer background crossfade
    const isCurrentlyA = activeBgLayerRef.current === "A";
    const incomingBg = isCurrentlyA ? bgBRef.current : bgARef.current;
    const outgoingBg = isCurrentlyA ? bgARef.current : bgBRef.current;

    if (isCurrentlyA) {
      setBgImageB(incomingProject.image);
    } else {
      setBgImageA(incomingProject.image);
    }

    const tl = gsap.timeline({
      onComplete: () => {
        // Update active index
        activeIndexRef.current = nextProjIndex;
        setActiveIndex(nextProjIndex);
        setDisplayedProject(incomingProject);
        setDisplayedNumber(incomingProject.indexStr);

        // Switch active background layer
        activeBgLayerRef.current = isCurrentlyA ? "B" : "A";
        if (outgoingBg) {
          gsap.set(outgoingBg, { opacity: 0 });
        }

        // Infinite seamless wrap-around: if reached end of middle set, shift to start of middle set
        let finalPos = nextTrackPos;
        if (nextTrackPos >= 12) {
          finalPos = nextTrackPos - 6;
          trackPositionRef.current = finalPos;
          if (track) {
            gsap.set(track, { x: -finalPos * step });
          }
        } else {
          trackPositionRef.current = nextTrackPos;
        }

        // Reset left card
        if (currentLeftCard) {
          gsap.set(currentLeftCard, { x: 0, opacity: 1, scale: 1 });
        }

        isAnimatingRef.current = false;
      },
    });

    // 1. Left card slides to the left & fades out smoothly
    if (currentLeftCard) {
      tl.to(
        currentLeftCard,
        {
          x: -120,
          scale: 1.06,
          opacity: 0,
          duration: 0.65,
          ease: "power2.out",
        },
        0
      );
    }

    // 2. Track translates smoothly to the next position
    if (track) {
      tl.to(
        track,
        {
          x: targetX,
          duration: 0.65,
          ease: "power3.out",
        },
        0
      );
    }

    // 3. Dual-buffer background takeover (crossfades smoothly on GPU)
    if (incomingBg) {
      tl.fromTo(
        incomingBg,
        { opacity: 0, scale: 1.04 },
        { opacity: 1, scale: 1.0, duration: 0.7, ease: "power2.out" },
        0
      );
    }

    // 4. Left architectural text transition
    if (textContentRef.current) {
      tl.to(
        textContentRef.current.children,
        {
          y: -20,
          opacity: 0,
          duration: 0.22,
          stagger: 0.02,
          ease: "power2.in",
        },
        0
      );
    }

    tl.add(() => {
      setDisplayedProject(incomingProject);
      if (textContentRef.current) {
        gsap.fromTo(
          textContentRef.current.children,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.05,
            ease: "power3.out",
          }
        );
      }
    }, 0.25);

    // 5. Slide counter number transition
    if (numberRef.current) {
      tl.to(
        numberRef.current,
        {
          y: -16,
          opacity: 0,
          duration: 0.2,
          ease: "power2.in",
        },
        0
      );
    }

    tl.add(() => {
      setDisplayedNumber(incomingProject.indexStr);
      if (numberRef.current) {
        gsap.fromTo(
          numberRef.current,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.38,
            ease: "power3.out",
          }
        );
      }
    }, 0.22);
  }, [getStepWidth, modalOpen]);

  // Seamless backward retreat
  const retreatToPrev = useCallback(() => {
    if (isAnimatingRef.current || modalOpen) return;
    isAnimatingRef.current = true;

    const currentTrackPos = trackPositionRef.current;
    const prevTrackPos = currentTrackPos - 1;
    const prevProjIndex =
      (prevTrackPos % PROJECTS_DATA.length + PROJECTS_DATA.length) %
      PROJECTS_DATA.length;
    const prevProject = PROJECTS_DATA[prevProjIndex];

    const step = getStepWidth();
    const targetX = -prevTrackPos * step;

    const track = cardsTrackRef.current;

    const isCurrentlyA = activeBgLayerRef.current === "A";
    const incomingBg = isCurrentlyA ? bgBRef.current : bgARef.current;
    const outgoingBg = isCurrentlyA ? bgARef.current : bgBRef.current;

    if (isCurrentlyA) {
      setBgImageB(prevProject.image);
    } else {
      setBgImageA(prevProject.image);
    }

    const tl = gsap.timeline({
      onComplete: () => {
        activeIndexRef.current = prevProjIndex;
        setActiveIndex(prevProjIndex);
        setDisplayedProject(prevProject);
        setDisplayedNumber(prevProject.indexStr);

        activeBgLayerRef.current = isCurrentlyA ? "B" : "A";
        if (outgoingBg) {
          gsap.set(outgoingBg, { opacity: 0 });
        }

        let finalPos = prevTrackPos;
        if (prevTrackPos < 6) {
          finalPos = prevTrackPos + 6;
          trackPositionRef.current = finalPos;
          if (track) {
            gsap.set(track, { x: -finalPos * step });
          }
        } else {
          trackPositionRef.current = prevTrackPos;
        }

        isAnimatingRef.current = false;
      },
    });

    if (track) {
      tl.to(
        track,
        {
          x: targetX,
          duration: 0.65,
          ease: "power3.out",
        },
        0
      );
    }

    if (incomingBg) {
      tl.fromTo(
        incomingBg,
        { opacity: 0, scale: 0.96 },
        { opacity: 1, scale: 1.0, duration: 0.7, ease: "power2.out" },
        0
      );
    }

    if (textContentRef.current) {
      tl.to(
        textContentRef.current.children,
        {
          y: 20,
          opacity: 0,
          duration: 0.22,
          stagger: 0.02,
          ease: "power2.in",
        },
        0
      );
    }

    tl.add(() => {
      setDisplayedProject(prevProject);
      if (textContentRef.current) {
        gsap.fromTo(
          textContentRef.current.children,
          { y: -24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.05,
            ease: "power3.out",
          }
        );
      }
    }, 0.25);

    if (numberRef.current) {
      tl.to(
        numberRef.current,
        {
          y: 16,
          opacity: 0,
          duration: 0.2,
          ease: "power2.in",
        },
        0
      );
    }

    tl.add(() => {
      setDisplayedNumber(prevProject.indexStr);
      if (numberRef.current) {
        gsap.fromTo(
          numberRef.current,
          { y: -16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.38,
            ease: "power3.out",
          }
        );
      }
    }, 0.22);
  }, [getStepWidth, modalOpen]);

  // Robust wheel listener attached ONCE to window
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      const now = Date.now();
      if (isAnimatingRef.current || now - lastScrollTimeRef.current < 550) {
        return;
      }

      const delta =
        Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 18) return;

      lastScrollTimeRef.current = now;
      if (delta > 0) {
        advanceToNext();
      } else {
        retreatToPrev();
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [advanceToNext, retreatToPrev]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (modalOpen) {
        if (e.key === "Escape") setModalOpen(false);
        return;
      }
      if (e.key === "ArrowRight" || e.key === "ArrowDown") advanceToNext();
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") retreatToPrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [advanceToNext, retreatToPrev, modalOpen]);

  // Card click: clicking any card smoothly advances to it
  const handleCardClick = (cardIndexInTripledList: number) => {
    if (isAnimatingRef.current) return;
    const currentTrackPos = trackPositionRef.current;
    if (cardIndexInTripledList === currentTrackPos) {
      advanceToNext();
    } else if (cardIndexInTripledList > currentTrackPos) {
      advanceToNext();
    } else {
      retreatToPrev();
    }
  };

  // Progress percentage
  const progressPercent = ((activeIndex + 1) / PROJECTS_DATA.length) * 100;

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen overflow-hidden bg-black select-none text-white font-sans"
    >
      {/* 1. Dual-Buffer Background Hero Layer A */}
      <div
        ref={bgARef}
        className="absolute inset-0 w-full h-full bg-cover bg-center z-0 will-change-transform"
        style={{
          backgroundImage: `url(${bgImageA})`,
          filter: "brightness(0.85) contrast(1.05)",
          opacity: 1,
        }}
      />

      {/* Dual-Buffer Background Hero Layer B */}
      <div
        ref={bgBRef}
        className="absolute inset-0 w-full h-full bg-cover bg-center z-[5] will-change-transform"
        style={{
          backgroundImage: `url(${bgImageB})`,
          filter: "brightness(0.85) contrast(1.05)",
          opacity: 0,
        }}
      />

      {/* 2. Scrim (Left-to-right text readability, bottom vignette; NO gradient at top) */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/35 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 pointer-events-none" />

      {/* 3. Left Hero Architectural Content */}
      <div className="absolute left-6 md:left-16 lg:left-24 bottom-28 md:bottom-32 lg:bottom-36 z-20 max-w-xl md:max-w-2xl pr-4">
        <div ref={textContentRef} className="flex flex-col will-change-transform">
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

      {/* 4. Infinite Continuous Horizontal Scrolling Cards Track */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 z-20 pl-4 pr-6 md:pr-16 w-full md:w-[62%] lg:w-[55%] overflow-visible pointer-events-auto">
        <div
          ref={cardsTrackRef}
          className="flex items-center gap-5 md:gap-7 overflow-x-visible py-6 pl-2 will-change-transform"
        >
          {THREE_SETS_PROJECTS.map((item, idx) => (
            <div
              key={`card-continuous-${idx}`}
              onClick={() => handleCardClick(idx)}
              className="group relative flex-shrink-0 w-52 sm:w-60 md:w-64 lg:w-72 h-80 sm:h-96 md:h-[400px] rounded-3xl overflow-hidden cursor-pointer shadow-2xl transition-transform duration-200 ease-out hover:scale-[1.03] hover:-translate-y-1 border border-white/15 hover:border-white/40 will-change-transform"
              style={{
                boxShadow: "0 20px 40px rgba(0,0,0,0.6)",
              }}
            >
              {/* Card Image */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.image}
                alt={item.title}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 pointer-events-none"
              />

              {/* Bottom Card Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none" />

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
              <div className="absolute top-5 right-5 w-8 h-8 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                <ArrowUpRight className="w-4 h-4 text-white" />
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
              className="absolute left-0 top-0 h-full bg-amber-400 transition-all duration-300 ease-out rounded-full shadow-[0_0_8px_rgba(251,191,36,0.6)]"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Right: Slide Number Counter */}
        <div className="flex items-baseline font-display">
          <span
            ref={numberRef}
            className="text-4xl md:text-5xl font-black tracking-tight text-white leading-none inline-block min-w-[2ch] text-right will-change-transform"
          >
            {displayedNumber}
          </span>
        </div>
      </div>

      {/* 6. Comprehensive Architectural Deep Dive Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-md transition-all duration-300">
          <div
            className="absolute inset-0"
            onClick={() => setModalOpen(false)}
          />

          <div className="relative w-full max-w-2xl h-full bg-neutral-900 border-l border-white/10 text-white overflow-y-auto p-8 md:p-14 z-10 flex flex-col justify-between animate-in slide-in-from-right duration-300">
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
