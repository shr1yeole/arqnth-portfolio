"use client";

import { useState, useEffect, useRef, useCallback, memo } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { gsap } from "gsap";
import ArqnthLogo from "@/components/ui/ArqnthLogo";
import StudioContent from "@/components/studio/StudioContent";

interface SlideData {
  title: string;
  image: string;
  alt: string;
}

const SLIDES: SlideData[] = [
  {
    title: "Gateway Waterfront Promenade & Amphitheater",
    image: "/images/splash/arqnth-render-1.jpg",
    alt: "Civic waterfront stepped amphitheater and monumental promenade framed by the Gateway of India harbor and sailboats",
  },
  {
    title: "Brick Masonry Arch Garden Courtyard",
    image: "/images/splash/arqnth-render-2.jpg",
    alt: "Linear urban park courtyard articulated with exposed brick vaulted arch gateways, geometric paved plazas, and timber pergolas",
  },
  {
    title: "Solar-Equipped High-Rise Monograph Tower",
    image: "/images/splash/arqnth-render-3.jpg",
    alt: "Aerial perspective of modern multi-story residential and commercial towers featuring terracotta and precast cladding with solar array roofscape",
  },
  {
    title: "Travertine Marble Grand Atrium",
    image: "/images/splash/arqnth-render-4.jpg",
    alt: "Monumental luxury lobby interior with soaring travertine stone columns, cantilevered glass meeting mezzanine, and floating halo luminaires",
  },
];

// Self-contained background slideshow: ensures image cycling NEVER triggers re-renders on the 3D logo
const SplashBackground = memo(function SplashBackground() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none">
      {SLIDES.map((slide, idx) => (
        <div
          key={slide.image}
          className={`absolute inset-0 w-full h-full transition-all duration-[1200ms] ease-out ${idx === currentSlide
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
  );
});

export default function HomeExperience() {
  const router = useRouter();
  const [isAnimating, setIsAnimating] = useState(false);

  const splashRef = useRef<HTMLDivElement>(null);
  const splashInnerRef = useRef<HTMLDivElement>(null);

  // When splash is clicked, slide up curtain smoothly to reveal the pure white Studio page
  const handleOpenStudio = useCallback(() => {
    if (isAnimating) return;
    setIsAnimating(true);

    const splash = splashRef.current;
    const splashInner = splashInnerRef.current;

    if (!splash) {
      router.push("/studio");
      return;
    }

    // GSAP curtain slide-up: Header remains perfectly stationary (NO upward jump)
    const tl = gsap.timeline({
      onComplete: () => {
        splash.style.display = "none";
        window.history.replaceState(null, "", "/studio");
      },
    });

    // 1. Splash curtain slides UP smoothly
    tl.to(splash, {
      yPercent: -100,
      duration: 1.15,
      ease: "power4.inOut",
    });

    // 2. Optical counter-parallax on interior splash photography
    if (splashInner) {
      tl.to(
        splashInner,
        {
          yPercent: 20,
          scale: 1.0,
          duration: 1.15,
          ease: "power4.inOut",
        },
        0
      );
    }
  }, [isAnimating, router]);

  return (
    <div className="relative w-full min-h-screen bg-white overflow-hidden">
      {/* 1. CINEMATIC FULL-SCREEN SPLASH CURTAIN (WITH 4 PROJECT RENDERS & INTERACTIVE 3D LOGO) */}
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
          {/* Isolated Background Slideshow (prevents re-rendering the 3D logo on slide transition) */}
          <SplashBackground />

          {/* Centered Original Brand Logo */}
          <div className="absolute inset-0 z-20 flex items-center justify-center p-6 select-none pointer-events-none">
            <div className="drop-shadow-[0_12px_36px_rgba(0,0,0,0.45)] transition-transform duration-700">
              <ArqnthLogo
                className="h-44 sm:h-56 md:h-64 lg:h-72 w-auto max-h-[60vh]"
                invert={false}
              />
            </div>
          </div>

          {/* Interactive Guidance Micro-badge */}
          <div className="absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2 z-30 pointer-events-none whitespace-nowrap text-center">
            <div className="inline-flex items-center gap-2 font-mono text-[9px] md:text-[11px] uppercase tracking-[0.24em] text-white/90 bg-black/60 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/15 shadow-xl">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>Click to enter</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. PURE WHITE STUDIO CANVAS WITH STATIONARY TRANSPARENT HEADER */}
      <div className="relative z-30 w-full min-h-screen bg-white">
        <StudioContent />
      </div>
    </div>
  );
}
