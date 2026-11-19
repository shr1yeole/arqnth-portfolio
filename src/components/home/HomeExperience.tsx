"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import Header from "@/components/layout/Header";
import { gsap } from "gsap";

interface SlideData {
  title: string;
  image: string;
  alt: string;
}

const SLIDES: SlideData[] = [
  {
    title: "Gateway Waterfront Promenade & Amphitheater",
    image: "/images/splash/splash-1.jpg",
    alt: "Civic waterfront stepped amphitheater and monumental promenade framed by the Gateway of India harbor and sailboats",
  },
  {
    title: "Brick Masonry Arch Garden Courtyard",
    image: "/images/splash/splash-2.jpg",
    alt: "Linear urban park courtyard articulated with exposed brick vaulted arch gateways, geometric paved plazas, and timber pergolas",
  },
  {
    title: "Solar-Equipped High-Rise Monograph Tower",
    image: "/images/splash/splash-3.jpg",
    alt: "Aerial perspective of modern multi-story residential and commercial towers featuring terracotta and precast cladding with solar array roofscape",
  },
  {
    title: "Travertine Marble Grand Atrium",
    image: "/images/splash/splash-4.jpg",
    alt: "Monumental luxury lobby interior with soaring travertine stone columns, cantilevered glass meeting mezzanine, and floating halo luminaires",
  },
];

export default function HomeExperience() {
  const router = useRouter();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const splashRef = useRef<HTMLDivElement>(null);
  const splashInnerRef = useRef<HTMLDivElement>(null);
  const studioPreviewRef = useRef<HTMLDivElement>(null);

  // Prefetch the /studio route so navigation is instantaneous
  useEffect(() => {
    router.prefetch("/studio");
  }, [router]);

  // Auto slide interval (6000ms) for the 3 splash photos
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
    const studioPreview = studioPreviewRef.current;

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

    // 3. Studio page underneath scales & reveals smoothly
    if (studioPreview) {
      tl.fromTo(
        studioPreview,
        {
          opacity: 0.5,
          scale: 0.96,
          y: 40,
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.1,
          ease: "power3.out",
        },
        0.1
      );
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-background overflow-hidden">
      {/* 1. CINEMATIC FULL-SCREEN SPLASH CURTAIN */}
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

      {/* 2. STUDIO PAGE REVEALED UNDERNEATH AS SPLASH SLIDES UP */}
      <div ref={studioPreviewRef} className="relative z-30 w-full min-h-screen">
        <Header transparentInitially={true} />

        {/* Studio Hero */}
        <section className="relative w-full -mt-20 overflow-hidden bg-charcoal min-h-[942px] flex flex-col justify-end">
          <div className="absolute inset-0 z-0">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWoW3PGmhDNmc7vmb9DWlCvVkDl8YcdHM0oy-n19tcHo9tgw5ZtsRDnl52ST8wf73CBkJeUueulZP2iVgdjQRrTYNzw8_hOX_TGRpP6hz8602vX4VfIH9i5z3KyyzdC8d6cJLQkA8wVX4IEfy7vlIBAT9DhIGcEE1MkZUyRi8Gn4EaLpt06y_cTTgyThgWLQkVFrdaooHEkZZ85ySbm2X1BlCDiSmGRulDNcAsEFwS"
              alt="Monolithic exposed fair-faced concrete pavilion cantilevered over an expansive calm reflecting water pool"
              fill
              priority
              className="object-cover opacity-85 scale-[1.02]"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent" />
          </div>

          <div className="relative z-10 w-full px-6 md:px-16 pt-36 pb-16 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-24 opacity-80 text-canvas">
              <span className="font-label-caps text-label-caps uppercase tracking-[0.25em]">
                Tectonic Monograph Vol. VII
              </span>
              <div className="flex items-center gap-6">
                <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] hidden sm:inline">
                  28°36&apos;50.0&quot;N 77°12&apos;32.4&quot;E
                </span>
                <span className="font-label-caps text-label-caps uppercase tracking-[0.2em]">
                  Fascicle 01 // 2025
                </span>
              </div>
            </div>

            <div className="max-w-5xl">
              <span className="font-label-caps text-label-caps uppercase tracking-[0.3em] text-canvas/70 block mb-6">
                The Architecture of Stillness &amp; Thermal Mass
              </span>
              <h1 className="font-headline text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal text-canvas tracking-tight leading-[1.05] mb-8">
                Architecture as a Dialogue Between Light, Mass, and Human Stillness.
              </h1>
              <p className="font-body text-canvas/80 text-lg md:text-xl max-w-2xl font-light leading-relaxed mb-10">
                Rooted in the extreme climate conditions of the subcontinent, the studio designs spaces of tectonic permanence—where concrete, basalt, and rammed earth temper atmospheric turbulence into sanctuaries of contemplative calm.
              </p>
              <div className="flex items-center gap-6">
                <span className="inline-flex items-center gap-3 px-8 py-4 bg-canvas text-charcoal font-label-caps text-label-caps uppercase tracking-[0.2em]">
                  <span>Entering Studio</span>
                  <ArrowRight size={14} />
                </span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
