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
  const slideshowWrapRef = useRef<HTMLDivElement>(null);
  const whiteBgRef = useRef<HTMLDivElement>(null);
  const centerLogoRef = useRef<HTMLDivElement>(null);
  const targetLogoRef = useRef<HTMLDivElement>(null);
  const enterBadgeRef = useRef<HTMLDivElement>(null);

  // Automatic opening welcome sequence (no scroll or click required):
  // 1. Display ArqNTH logo centered on pure white background
  // 2. Simultaneously glide logo smoothly to top-left corner & dissolve white background into project slideshow
  useEffect(() => {
    const ctx = gsap.context(() => {
      const centerLogo = centerLogoRef.current;
      const targetLogo = targetLogoRef.current;
      const whiteBg = whiteBgRef.current;
      const slideshowWrap = slideshowWrapRef.current;
      const enterBadge = enterBadgeRef.current;

      if (!centerLogo || !targetLogo || !whiteBg) return;

      // Measure exact positions so the centered logo lands pixel-perfectly in the top-left corner
      const startRect = centerLogo.getBoundingClientRect();
      const targetRect = targetLogo.getBoundingClientRect();

      const deltaX =
        targetRect.left + targetRect.width / 2 - (startRect.left + startRect.width / 2);
      const deltaY =
        targetRect.top + targetRect.height / 2 - (startRect.top + startRect.height / 2);
      const targetScale = startRect.height > 0 ? targetRect.height / startRect.height : 0.35;

      // Initial state: logo gently settled on pure white background, badge hidden
      gsap.set(centerLogo, { opacity: 1, scale: 0.95, x: 0, y: 0 });
      gsap.set(targetLogo, { opacity: 0 });
      gsap.set(whiteBg, { opacity: 1 });
      if (slideshowWrap) gsap.set(slideshowWrap, { scale: 1.06 });
      if (enterBadge) gsap.set(enterBadge, { opacity: 0, y: 10 });

      const introTl = gsap.timeline();

      // Subtle welcome settle on the white canvas, then hold briefly before transitioning
      introTl.to(centerLogo, {
        scale: 1,
        duration: 0.75,
        ease: "power2.out",
      });

      // Synchronized transition: logo shifts to top-left + white background reveals slideshow together
      introTl
        .to(
          centerLogo,
          {
            x: deltaX,
            y: deltaY,
            scale: targetScale,
            duration: 1.35,
            ease: "power3.inOut",
          },
          "+=1.35"
        )
        .to(
          whiteBg,
          {
            opacity: 0,
            duration: 1.35,
            ease: "power2.inOut",
          },
          "<"
        );

      if (slideshowWrap) {
        introTl.to(
          slideshowWrap,
          {
            scale: 1,
            duration: 1.5,
            ease: "power2.out",
          },
          "<"
        );
      }

      // Seamlessly hand off to the responsive top-left layout slot once landed
      introTl.call(() => {
        gsap.set(targetLogo, { opacity: 1 });
        gsap.set(centerLogo, { opacity: 0 });
      });

      // Gentle fade-in of the "Click to enter" prompt
      if (enterBadge) {
        introTl.to(
          enterBadge,
          {
            opacity: 0.9,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
          },
          "-=0.35"
        );
      }
    }, splashRef);

    return () => ctx.revert();
  }, []);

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
          {/* Isolated Background Slideshow */}
          <div ref={slideshowWrapRef} className="absolute inset-0 w-full h-full will-change-transform">
            <SplashBackground />
          </div>

          {/* Initial Pure White Opening Backdrop (Fades out automatically to reveal slideshow) */}
          <div
            ref={whiteBgRef}
            className="absolute inset-0 z-10 bg-white pointer-events-none will-change-[opacity]"
          />

          {/* Top-Left Target Anchor (Matches Header logo slot pixel-for-pixel) */}
          <div className="absolute top-0 left-0 right-0 z-20 pointer-events-none select-none">
            <div className="min-h-[64px] sm:min-h-[80px] md:min-h-[112px] py-1.5 sm:py-2.5 md:py-3 w-full px-4 sm:px-6 md:px-16 flex items-center">
              <div
                ref={targetLogoRef}
                className="py-0.5 sm:py-1 opacity-0 drop-shadow-[0_2px_12px_rgba(255,255,255,0.65)]"
              >
                <ArqnthLogo className="h-10 sm:h-14 md:h-24 lg:h-28 w-auto" invert={false} />
              </div>
            </div>
          </div>

          {/* Centered Original Brand Logo (Glides smoothly to top-left corner on load) */}
          <div className="absolute inset-0 z-20 flex items-center justify-center p-6 select-none pointer-events-none">
            <div
              ref={centerLogoRef}
              className="will-change-transform drop-shadow-[0_10px_28px_rgba(0,0,0,0.08)]"
            >
              <ArqnthLogo
                className="h-44 sm:h-56 md:h-64 lg:h-72 w-auto max-h-[60vh]"
                invert={false}
              />
            </div>
          </div>

          {/* Interactive Guidance Micro-badge */}
          <div
            ref={enterBadgeRef}
            className="absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2 z-30 pointer-events-none whitespace-nowrap text-center opacity-0"
          >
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
