"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";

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

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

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
            {/* Subtle photographic vignette overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-charcoal/20 pointer-events-none" />
          </div>
        ))}
      </div>

      {/* Bottom Center: Prev/Next Carousel Arrows */}
      <div className="absolute bottom-8 md:bottom-10 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
        <button
          onClick={handlePrev}
          className="w-10 h-10 bg-charcoal/70 hover:bg-canvas text-canvas hover:text-charcoal flex items-center justify-center transition-colors duration-200 cursor-pointer focus:outline-none"
          aria-label="Previous image"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={handleNext}
          className="w-10 h-10 bg-charcoal/70 hover:bg-canvas text-canvas hover:text-charcoal flex items-center justify-center transition-colors duration-200 cursor-pointer focus:outline-none"
          aria-label="Next image"
        >
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
