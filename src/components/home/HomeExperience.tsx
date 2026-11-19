"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { gsap } from "gsap";
import ArqnthLogo from "@/components/ui/ArqnthLogo";
import Logo3D from "@/components/home/Logo3D";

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

export default function HomeExperience() {
  const router = useRouter();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const splashRef = useRef<HTMLDivElement>(null);
  const splashInnerRef = useRef<HTMLDivElement>(null);

  // Prefetch the /studio route so navigation is instantaneous
  useEffect(() => {
    router.prefetch("/studio");
  }, [router]);

  // Auto slide interval (6000ms) strictly across only these 4 images
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // When splash is clicked, slide up curtain smoothly and redirect to /studio
  const handleOpenStudio = () => {
    if (isAnimating) return;
    setIsAnimating(true);

    const splash = splashRef.current;
    const splashInner = splashInnerRef.current;

    if (!splash) {
      router.push("/studio");
      return;
    }

    // GSAP high-end curtain slide-up
    const tl = gsap.timeline({
      onComplete: () => {
        router.push("/studio");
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
  };

  return (
    <div className="relative w-full h-screen bg-charcoal overflow-hidden select-none">
      {/* 1. CINEMATIC FULL-SCREEN SPLASH CURTAIN (ONLY THE 4 SPECIFIED IMAGES) */}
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

          {/* Centered Interactive 3D Brand Logo Monolith */}
          <div className="absolute inset-0 z-20 flex items-center justify-center p-4 select-none pointer-events-none">
            <div className="pointer-events-auto w-full max-w-[24rem] sm:max-w-[28rem] md:max-w-[32rem] lg:max-w-[36rem] h-[65vh] sm:h-[70vh] md:h-[75vh] flex items-center justify-center">
              <Logo3D
                className="w-full h-full"
                onEnterStudio={handleOpenStudio}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
