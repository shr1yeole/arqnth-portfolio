"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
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
  {
    id: "deccan-courtyard",
    indexStr: "07",
    title: "DECCAN COURTYARD RESIDENCE",
    typology: "Private Residential",
    location: "Pune, Maharashtra",
    year: "2024",
    image: "https://images.unsplash.com/photo-1747548007151-3de170657400?q=85&w=1600&auto=format&fit=crop",
    description:
      "A contemporary courtyard pavilion framed in raw concrete and warm timber, opening onto monsoon-fed landscape terraces.",
    specs: {
      area: "960 sq.m",
      typology: "Private Residential",
      status: "Completed",
      materials: "Exposed Concrete, Burma Teak, Deccan Basalt",
    },
  },
  {
    id: "sahyadri-pavilion",
    indexStr: "08",
    title: "SAHYADRI RIDGE PAVILION",
    typology: "Hospitality & Retreat",
    location: "Lonavala, Maharashtra",
    year: "2023",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=85&w=1600&auto=format&fit=crop",
    description:
      "Cantilevered living planes poised above forested valley contours, balancing deep overhangs with expansive glazing.",
    specs: {
      area: "1,850 sq.m",
      typology: "Hospitality & Retreat",
      status: "Built / Realized",
      materials: "Board-formed Concrete, Weathering Steel, Stone",
    },
  },
  {
    id: "kaveri-conservatory",
    indexStr: "09",
    title: "KAVERI CULTURAL CONSERVATORY",
    typology: "Civic & Cultural",
    location: "Mysuru, Karnataka",
    year: "2024",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=85&w=1600&auto=format&fit=crop",
    description:
      "Interlocking gallery volumes and shaded colonnades designed for craft exhibitions, chamber music, and public gathering.",
    specs: {
      area: "3,100 sq.m",
      typology: "Civic & Cultural",
      status: "In Progress",
      materials: "Honed Granite, Architectural Concrete, White Oak",
    },
  },
  {
    id: "banyan-civic-tower",
    indexStr: "10",
    title: "BANYAN CIVIC & RESEARCH TOWER",
    typology: "Institutional & Urban",
    location: "Bengaluru, Karnataka",
    year: "2025",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=85&w=1600&auto=format&fit=crop",
    description:
      "A vertical research commons with recessed sky-courts and high-performance solar shading fins.",
    specs: {
      area: "6,400 sq.m",
      typology: "Institutional & Urban",
      status: "Design Development",
      materials: "Unitized Low-Iron Glass, Anodized Aluminum, Precast",
    },
  },
];

export default function HorizontalProjectsGallery() {
  const router = useRouter();
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayedProject, setDisplayedProject] = useState(PROJECTS_DATA[0]);
  const isAnimatingRef = useRef(false);

  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textContentRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const activeIndexRef = useRef(0);

  const goToSlide = useCallback((targetIdx: number) => {
    const total = PROJECTS_DATA.length;
    const nextIdx = ((targetIdx % total) + total) % total;
    const currentIdx = activeIndexRef.current;

    if (isAnimatingRef.current || nextIdx === currentIdx) return;
    isAnimatingRef.current = true;
    activeIndexRef.current = nextIdx;
    setActiveIndex(nextIdx);

    const nextProject = PROJECTS_DATA[nextIdx];
    const currentSlide = slideRefs.current[currentIdx];
    const incomingSlide = slideRefs.current[nextIdx];

    const tl = gsap.timeline({
      onComplete: () => {
        isAnimatingRef.current = false;
      },
    });

    // Crossfade + subtle scale settle on full-screen project image
    if (incomingSlide) {
      gsap.set(incomingSlide, { zIndex: 2, opacity: 0, scale: 1.04 });
      tl.to(
        incomingSlide,
        {
          opacity: 1,
          scale: 1,
          duration: 0.65,
          ease: "power2.out",
        },
        0
      );
    }

    if (currentSlide) {
      gsap.set(currentSlide, { zIndex: 1 });
      tl.to(
        currentSlide,
        {
          opacity: 0,
          scale: 0.99,
          duration: 0.55,
          ease: "power2.inOut",
        },
        0.05
      );
    }

    // Crisp text reveal
    if (textContentRef.current) {
      tl.to(
        textContentRef.current.children,
        {
          y: -14,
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
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.42,
            stagger: 0.04,
            ease: "power3.out",
          }
        );
      }
    }, 0.17);

    // Slide counter animation
    if (numberRef.current) {
      tl.to(
        numberRef.current,
        {
          y: -12,
          opacity: 0,
          duration: 0.14,
          ease: "power2.in",
        },
        0
      );
      tl.add(() => {
        if (numberRef.current) {
          gsap.fromTo(
            numberRef.current,
            { y: 12, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.32,
              ease: "power3.out",
            }
          );
        }
      }, 0.16);
    }
  }, []);

  const nextSlide = useCallback(() => {
    goToSlide(activeIndexRef.current + 1);
  }, [goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide(activeIndexRef.current - 1);
  }, [goToSlide]);

  // Responsive wheel / trackpad navigation
  useEffect(() => {
    let lastWheelTime = 0;
    let accumulatedDelta = 0;
    let resetTimer: ReturnType<typeof setTimeout> | null = null;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      const now = Date.now();
      if (isAnimatingRef.current || now - lastWheelTime < 450) return;

      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) < 2) return;

      accumulatedDelta += delta;

      if (Math.abs(accumulatedDelta) >= 14) {
        lastWheelTime = now;
        const dir = accumulatedDelta > 0 ? 1 : -1;
        accumulatedDelta = 0;
        goToSlide(activeIndexRef.current + dir);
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
  }, [goToSlide]);

  // Touch swipe navigation (horizontal or vertical)
  useEffect(() => {
    let startX = 0;
    let startY = 0;

    const handleTouchStart = (e: TouchEvent) => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const dx = startX - e.changedTouches[0].clientX;
      const dy = startY - e.changedTouches[0].clientY;
      const dominant = Math.abs(dx) > Math.abs(dy) ? dx : dy;
      if (Math.abs(dominant) < 32) return;
      goToSlide(activeIndexRef.current + (dominant > 0 ? 1 : -1));
    };

    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [goToSlide]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        nextSlide();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        prevSlide();
      } else if (e.key === "Enter") {
        router.push(`/projects/${PROJECTS_DATA[activeIndexRef.current].id}`);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide, router]);

  const progressPercent = ((activeIndex + 1) / PROJECTS_DATA.length) * 100;

  return (
    <div className="relative w-full h-[100dvh] overflow-hidden bg-black select-none text-white font-sans">
      {/* 1. Dedicated Full-Screen Large Architectural Images (Clickable to open Project Detail Page) */}
      <div
        onClick={() => router.push(`/projects/${displayedProject.id}`)}
        className="absolute inset-0 w-full h-full cursor-pointer z-0"
        role="link"
        tabIndex={0}
        aria-label={`Open ${displayedProject.title} project details`}
      >
        {PROJECTS_DATA.map((proj, idx) => (
          <div
            key={proj.id}
            ref={(el) => {
              slideRefs.current[idx] = el;
            }}
            className="absolute inset-0 w-full h-full overflow-hidden"
            style={{
              opacity: idx === 0 ? 1 : 0,
              zIndex: idx === 0 ? 2 : 1,
              willChange: "opacity, transform",
            }}
          >
            <Image
              src={proj.image}
              alt={proj.title}
              fill
              priority={idx === 0}
              sizes="100vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      {/* 2. Subtle Bottom Vignette (Keeps large architectural image vivid and dominant) */}
      <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black/85 via-black/35 to-transparent z-10 pointer-events-none" />

      {/* 3. Previous / Next Slideshow Arrow Controls */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          prevSlide();
        }}
        aria-label="Previous project"
        className="flex absolute left-3 sm:left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/40 hover:bg-black/65 backdrop-blur-md border border-white/25 items-center justify-center text-white transition-all cursor-pointer"
      >
        <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          nextSlide();
        }}
        aria-label="Next project"
        className="flex absolute right-3 sm:right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-black/40 hover:bg-black/65 backdrop-blur-md border border-white/25 items-center justify-center text-white transition-all cursor-pointer"
      >
        <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      {/* 4. Bottom-Left Minimal Project Identity & Direct Detail Page Link */}
      <div className="absolute left-4 sm:left-8 md:left-16 bottom-16 sm:bottom-24 z-20 max-w-[calc(100vw-2rem)] sm:max-w-xl md:max-w-2xl pointer-events-auto">
        <div ref={textContentRef} className="flex flex-col">
          <span className="text-[10px] sm:text-xs font-mono italic uppercase tracking-[0.18em] sm:tracking-[0.22em] text-white/85 mb-1.5 sm:mb-2">
            {displayedProject.location} &bull; {displayedProject.typology} &bull; {displayedProject.year}
          </span>

          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold uppercase tracking-tight text-white leading-[1.04] drop-shadow-lg mb-3 sm:mb-5 font-display">
            {displayedProject.title}
          </h1>

          <div>
            <Link
              href={`/projects/${displayedProject.id}`}
              onClick={(e) => e.stopPropagation()}
              className="group inline-flex items-center gap-2 sm:gap-2.5 px-4 py-2 sm:px-7 sm:py-3 rounded-full bg-white text-black hover:bg-neutral-200 transition-colors text-[10px] sm:text-xs font-semibold uppercase tracking-[0.16em] sm:tracking-[0.18em]"
            >
              <span>View Project</span>
              <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* 5. Bottom Slideshow Controls: Slide Indicators, Progress Bar & Counter */}
      <div className="absolute bottom-5 sm:bottom-8 left-4 sm:left-8 md:left-16 right-4 sm:right-8 md:right-16 z-30 flex items-center justify-between gap-4 pointer-events-auto">
        {/* Clickable Slide Numbers */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {PROJECTS_DATA.map((proj, idx) => (
            <button
              key={proj.id}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goToSlide(idx);
              }}
              aria-label={`View project ${proj.indexStr}: ${proj.title}`}
              className={`px-2 sm:px-2.5 py-1 rounded-full font-mono text-[10px] sm:text-xs tracking-wider transition-all cursor-pointer ${
                idx === activeIndex
                  ? "bg-white text-black font-semibold"
                  : "text-white/70 hover:text-white bg-black/30 hover:bg-black/50"
              }`}
            >
              {proj.indexStr}
            </button>
          ))}
        </div>

        {/* Sleek Progress Line */}
        <div className="hidden md:block flex-1 max-w-xs mx-6">
          <div className="relative w-full h-[2px] bg-white/25 rounded-full overflow-hidden">
            <div
              className="absolute left-0 top-0 h-full bg-white transition-all duration-500 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Slide Counter */}
        <div className="flex items-baseline gap-1 font-display">
          <span
            ref={numberRef}
            className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white leading-none inline-block min-w-[2ch] text-right"
          >
            {displayedProject.indexStr}
          </span>
          <span className="font-mono text-xs text-white/60">
            / 0{PROJECTS_DATA.length}
          </span>
        </div>
      </div>
    </div>
  );
}
