"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import ArqnthLogo from "@/components/ui/ArqnthLogo";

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

export default function SplashScreen() {
  const router = useRouter();
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto slide interval (6000ms)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleScreenClick = () => {
    router.push("/studio");
  };

  return (
    <div
      id="intro-viewport"
      onClick={handleScreenClick}
      className="relative w-full h-screen overflow-hidden bg-charcoal select-none cursor-pointer"
      role="button"
      tabIndex={0}
      aria-label="Click anywhere to enter studio"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          router.push("/studio");
        }
      }}
    >
      {/* Background Images Crossfading Container */}
      <div className="absolute inset-0 w-full h-full">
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
            {/* Subtle photographic vignette overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-charcoal/20 pointer-events-none" />
          </div>
        ))}

        {/* Centered Original Brand Logo */}
        <div className="absolute inset-0 z-20 flex items-center justify-center p-6 select-none pointer-events-none">
          <div className="drop-shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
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
  );
}
