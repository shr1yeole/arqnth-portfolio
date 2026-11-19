"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { gsap } from "gsap";

interface SlideData {
  title: string;
  image: string;
  alt: string;
}

const SLIDES: SlideData[] = [
  {
    title: "Monolithic Light Well",
    image: "/images/splash/splash-1.jpg",
    alt: "Monolithic raw concrete circular atrium with central skylight casting directional beam on circular floor plinth and curved concrete staircase",
  },
  {
    title: "Curvilinear Pavilion at Dusk",
    image: "/images/splash/splash-2.jpg",
    alt: "Sweeping organic curved architectural pavilion facade with illuminated warm interior glazing against dusk twilight",
  },
  {
    title: "Parametric Cultural Forum",
    image: "/images/splash/splash-3.jpg",
    alt: "Expansive white parametric shell architectural complex and reflective stone plaza with public sculptures",
  },
];

export default function HomeExperience() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isOpened, setIsOpened] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const splashRef = useRef<HTMLDivElement>(null);
  const splashInnerRef = useRef<HTMLDivElement>(null);
  const homeContentRef = useRef<HTMLDivElement>(null);
  const headerWrapperRef = useRef<HTMLDivElement>(null);

  // Auto slide interval for the 3 images (6000ms) while splash is visible
  useEffect(() => {
    if (isOpened) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isOpened]);

  // Handle slide up animation
  const handleOpenStudio = () => {
    if (isAnimating || isOpened) return;
    setIsAnimating(true);

    const splash = splashRef.current;
    const splashInner = splashInnerRef.current;
    const homeContent = homeContentRef.current;
    const headerWrapper = headerWrapperRef.current;

    if (!splash || !homeContent) return;

    // GSAP luxury curtain slide-up timeline
    const tl = gsap.timeline({
      onComplete: () => {
        setIsOpened(true);
        setIsAnimating(false);
        if (splash) {
          splash.style.visibility = "hidden";
          splash.style.pointerEvents = "none";
        }
      },
    });

    // 1. Splash curtain slides UP smoothly
    tl.to(splash, {
      yPercent: -100,
      duration: 1.45,
      ease: "power4.inOut",
    });

    // 2. Optical counter-parallax on the interior splash image
    if (splashInner) {
      tl.to(
        splashInner,
        {
          yPercent: 25,
          scale: 1.0,
          duration: 1.45,
          ease: "power4.inOut",
        },
        0
      );
    }

    // 3. Homepage content beneath scales & fades in with architectural poise
    tl.fromTo(
      homeContent,
      {
        opacity: 0.45,
        scale: 0.95,
        y: 50,
      },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1.35,
        ease: "power3.out",
      },
      0.15
    );

    // 4. Fixed header slides softly down into position
    if (headerWrapper) {
      tl.fromTo(
        headerWrapper,
        {
          opacity: 0,
          y: -30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          ease: "power2.out",
        },
        0.35
      );
    }
  };

  // Handle reverse animation (Return to prologue)
  const handleReturnToPrologue = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isAnimating || !isOpened) return;
    setIsAnimating(true);

    const splash = splashRef.current;
    const splashInner = splashInnerRef.current;
    const homeContent = homeContentRef.current;
    const headerWrapper = headerWrapperRef.current;

    if (!splash || !homeContent) return;

    window.scrollTo({ top: 0, behavior: "smooth" });

    splash.style.visibility = "visible";
    splash.style.pointerEvents = "auto";

    const tl = gsap.timeline({
      onComplete: () => {
        setIsOpened(false);
        setIsAnimating(false);
      },
    });

    tl.to(splash, {
      yPercent: 0,
      duration: 1.35,
      ease: "power4.inOut",
    });

    if (splashInner) {
      tl.to(
        splashInner,
        {
          yPercent: 0,
          scale: 1.05,
          duration: 1.35,
          ease: "power4.inOut",
        },
        0
      );
    }

    if (headerWrapper) {
      tl.to(
        headerWrapper,
        {
          opacity: 0,
          y: -25,
          duration: 0.8,
          ease: "power2.in",
        },
        0
      );
    }

    tl.to(
      homeContent,
      {
        opacity: 0.5,
        scale: 0.96,
        y: 40,
        duration: 1.1,
        ease: "power3.inOut",
      },
      0
    );
  };

  return (
    <div className="relative w-full min-h-screen bg-background overflow-x-hidden">
      {/* 1. CINEMATIC SPLASH SCREEN CURTAIN OVERLAY */}
      <div
        ref={splashRef}
        id="intro-viewport"
        onClick={handleOpenStudio}
        className="fixed inset-0 z-50 w-full h-screen overflow-hidden bg-charcoal select-none cursor-pointer will-change-transform"
        role="button"
        tabIndex={0}
        aria-label="Click anywhere to enter studio"
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            handleOpenStudio();
          }
        }}
      >
        <div ref={splashInnerRef} className="absolute inset-0 w-full h-full will-change-transform">
          {SLIDES.map((slide, idx) => (
            <div
              key={slide.image}
              className={`absolute inset-0 w-full h-full transition-all duration-[1200ms] ease-out ${
                idx === currentSlide
                  ? "opacity-100 scale-105 z-10"
                  : "opacity-0 scale-100 z-0 pointer-events-none"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={idx === 0}
                className="object-cover"
                sizes="100vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-charcoal/20 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>

      {/* 2. FIXED HEADER (ANIMATES IN AS SPLASH SLIDES UP) */}
      <div ref={headerWrapperRef} className="relative z-40">
        <Header transparentInitially={true} />
      </div>

      {/* 3. HOMEPAGE CONTENT (REVEALED BENEATH SLIDING SPLASH) */}
      <div ref={homeContentRef} className="relative z-30 w-full">
        {/* Curatorial Philosophy Section (Phase 5 & Stitch #studio-overview) */}
        <section id="studio-overview" className="relative w-full bg-background pt-24 md:pt-32">
          <div className="w-full border-t border-border-hairline" />
          <div className="max-w-7xl mx-auto px-6 md:px-16 py-28 md:py-36">
            {/* Section Metadata Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
              <div>
                <span className="font-label-caps text-label-caps tracking-[0.3em] uppercase text-muted block mb-3">
                  01 / Curatorial Philosophy
                </span>
                <h2 className="font-headline text-3xl md:text-5xl tracking-tight text-on-surface">
                  Form, Light, &amp; Material Gravity
                </h2>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-md font-light">
                A physical practice disciplined by site climate, honest casting, and thermal equilibrium inspired by Indian modernist masteries.
              </p>
            </div>

            {/* Curatorial Gallery Triptych */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Entry 01 */}
              <Link href="/projects/the-monolith-house" className="flex flex-col group cursor-pointer">
                <div className="relative w-full aspect-[4/5] overflow-hidden bg-surface-container">
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfvnQUL7HBcHPnjQzFFQRGw-3m5O_ZmT1DH4z_NDOdL5kWB3v4dcCBVuxnHvar09yk56BFCrbZ2MapYzhSfeR3lIZ6WDQ644x4ufwGwlEOd1b3jwQj1YYJ-StPIMWRDNBItfwHqQE1K4HQtL2bTNeYc3unBKrN4oO6SnRS2pU1jNo0oT6aW9l4esPChF17QWsDn-P1B17YAtOj_3ILEje9CAj2yFan1I14WBArSd_h"
                    alt="The Monolith House architectural portico with geometric steps"
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute top-4 left-4 bg-charcoal text-canvas font-label-caps text-[0.625rem] px-2 py-1 tracking-widest uppercase">
                    Project 01
                  </div>
                </div>
                <div className="pt-6 flex justify-between items-start">
                  <div>
                    <h3 className="font-headline text-xl text-on-surface group-hover:text-muted transition-colors">
                      The Monolith House
                    </h3>
                    <p className="font-label-caps text-label-caps tracking-[0.15em] text-muted uppercase mt-1">
                      Residential • Delhi
                    </p>
                  </div>
                  <span className="font-label-caps text-label-caps text-muted">2022</span>
                </div>
              </Link>

              {/* Entry 02 */}
              <Link href="/projects/vayu-pavilion" className="flex flex-col group cursor-pointer md:mt-12">
                <div className="relative w-full aspect-[4/5] overflow-hidden bg-surface-container">
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJcEDsDNrhWBhqXhk8XngwjCgL1r0rYu_4Zkk6e3WR7NaR3DHsEhR-nNYsu0PkxVhRW0sVBzr1Cs4xA5FJiM_SJxcgLxisbTPSOsgdCEsSBMFOHzEesHOb1x9zV98YpRfXkkUOuQ1K8TYywmZz92Fcxn0XUeGUeZB3nCvNG-blcfYjlwGZrBByFc2QQXOKBFCvPxYTWq0O82aODPgImNffS4Vh8exyVafISL7QEsTQ"
                    alt="Ochre Earth Pavilion with overhead circular skylight"
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute top-4 left-4 bg-charcoal text-canvas font-label-caps text-[0.625rem] px-2 py-1 tracking-widest uppercase">
                    Project 02
                  </div>
                </div>
                <div className="pt-6 flex justify-between items-start">
                  <div>
                    <h3 className="font-headline text-xl text-on-surface group-hover:text-muted transition-colors">
                      Vayu Pavilion
                    </h3>
                    <p className="font-label-caps text-label-caps tracking-[0.15em] text-muted uppercase mt-1">
                      Cultural • Jaipur
                    </p>
                  </div>
                  <span className="font-label-caps text-label-caps text-muted">2023</span>
                </div>
              </Link>

              {/* Entry 03 */}
              <Link href="/projects/the-khadki-house" className="flex flex-col group cursor-pointer md:-mt-6">
                <div className="relative w-full aspect-[4/5] overflow-hidden bg-surface-container">
                  <Image
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEjOWJK37BYf4MpXOy9g49qLbmvff1bMr3GrAkg6FUMuzjsy4rTm_Nf_N3tkzJQWL7spHIVVLbBOC8f4yOxYdG4qIcylkHeAHnc2g6vWQqsFevKuyTCtU7-fKpDnn7gQHeKxfcxd4Hg3i3UgFqsLjfwXViallIiw2dhEND0KtUZH2u-ViqHpFPx8-BMUL1MX9GVFQy0xUOLF-E2Bc7Rw4QTuOErP7Go-0Z97STpsNN"
                    alt="Sunken brick vaulted studio courtyard with stepped water tank"
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute top-4 left-4 bg-charcoal text-canvas font-label-caps text-[0.625rem] px-2 py-1 tracking-widest uppercase">
                    Project 03
                  </div>
                </div>
                <div className="pt-6 flex justify-between items-start">
                  <div>
                    <h3 className="font-headline text-xl text-on-surface group-hover:text-muted transition-colors">
                      The Khadki House
                    </h3>
                    <p className="font-label-caps text-label-caps tracking-[0.15em] text-muted uppercase mt-1">
                      Residential • Pune
                    </p>
                  </div>
                  <span className="font-label-caps text-label-caps text-muted">2023</span>
                </div>
              </Link>
            </div>

            {/* Quick Action to Enter Studio */}
            <div className="mt-20 flex justify-center">
              <Link
                href="/studio"
                className="inline-flex items-center gap-3 px-8 py-4 bg-charcoal text-canvas hover:bg-graphite transition-colors duration-200 font-label-caps text-label-caps uppercase tracking-[0.2em]"
              >
                <span>Explore Complete Studio Monograph</span>
                <ArrowUpRight size={16} />
              </Link>
            </div>

            {/* Footnote & Inquiries */}
            <div className="mt-24 pt-12 border-t border-border-hairline flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="flex flex-col">
                <span className="font-label-caps text-label-caps tracking-[0.25em] text-muted uppercase">
                  Inquiries &amp; Private Viewings
                </span>
                <a
                  href="mailto:studio@arqnth-designs.com"
                  className="font-headline text-lg text-on-surface hover:text-muted transition-colors mt-1"
                >
                  studio@arqnth-designs.com
                </a>
              </div>
              <div className="flex items-center gap-8">
                <button
                  onClick={handleReturnToPrologue}
                  className="inline-flex items-center gap-2 font-label-caps text-label-caps tracking-[0.25em] text-on-surface hover:text-muted uppercase transition-colors cursor-pointer"
                >
                  <ArrowUp size={14} />
                  <span>Return To Prologue</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}
