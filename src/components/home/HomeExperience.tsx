"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { gsap } from "gsap";
import { ChevronDown } from "lucide-react";
import ArqnthLogo from "@/components/ui/ArqnthLogo";
import StudioContent from "@/components/studio/StudioContent";

export default function HomeExperience() {
  const router = useRouter();
  const [splashDone, setSplashDone] = useState(false);
  const isAnimatingRef = useRef(false);

  const splashRef = useRef<HTMLDivElement>(null);
  const splashInnerRef = useRef<HTMLDivElement>(null);
  const floatingLogoRef = useRef<HTMLDivElement>(null);
  const enterBadgeRef = useRef<HTMLDivElement>(null);
  const studioWrapperRef = useRef<HTMLDivElement>(null);

  // Hide the underlying Studio header logo initially so the centered floating logo
  // can glide directly into its exact slot during the shutter-up transition.
  useEffect(() => {
    const headerLogo = studioWrapperRef.current?.querySelector(
      'header a[aria-label="Home"]'
    ) as HTMLElement | null;
    if (headerLogo && !splashDone) {
      headerLogo.style.opacity = "0";
    }
  }, [splashDone]);

  // When user scrolls or clicks:
  // 1. Splash screen shutters UP smoothly to reveal Studio
  // 2. Centered logo glides smoothly to the Studio Header's top-left logo position
  const handleOpenStudio = useCallback(() => {
    if (isAnimatingRef.current || splashDone) return;
    isAnimatingRef.current = true;

    const splash = splashRef.current;
    const splashInner = splashInnerRef.current;
    const floatingLogo = floatingLogoRef.current;
    const enterBadge = enterBadgeRef.current;
    const headerLogo = studioWrapperRef.current?.querySelector(
      'header a[aria-label="Home"]'
    ) as HTMLElement | null;
    const headerImg = headerLogo?.querySelector("img") as HTMLElement | null;
    const floatingImg = floatingLogo?.querySelector("img") as HTMLElement | null;

    if (!splash) {
      router.push("/studio");
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => {
        if (headerLogo) headerLogo.style.opacity = "1";
        if (floatingLogo) floatingLogo.style.display = "none";
        splash.style.display = "none";
        setSplashDone(true);
        window.history.replaceState(null, "", "/studio");
      },
    });

    // 1. Splash curtain shutters UP smoothly
    tl.to(
      splash,
      {
        yPercent: -100,
        duration: 1.15,
        ease: "power4.inOut",
      },
      0
    );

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

    // 3. Fade out bottom prompt quickly
    if (enterBadge) {
      tl.to(
        enterBadge,
        {
          opacity: 0,
          duration: 0.3,
          ease: "power2.out",
        },
        0
      );
    }

    // 4. Logo transitions smoothly from center to the Studio Header logo slot
    if (floatingLogo && (headerImg || headerLogo)) {
      const startEl = floatingImg || floatingLogo;
      const targetEl = headerImg || headerLogo!;
      const startRect = startEl.getBoundingClientRect();
      const targetRect = targetEl.getBoundingClientRect();

      const deltaX =
        targetRect.left + targetRect.width / 2 - (startRect.left + startRect.width / 2);
      const deltaY =
        targetRect.top + targetRect.height / 2 - (startRect.top + startRect.height / 2);
      const targetScale = startRect.height > 0 ? targetRect.height / startRect.height : 0.35;

      tl.to(
        floatingLogo,
        {
          x: deltaX,
          y: deltaY,
          scale: targetScale,
          duration: 1.15,
          ease: "power4.inOut",
        },
        0
      );
    }
  }, [router, splashDone]);

  // Listen for user scroll (wheel / touch swipe / keyboard) to trigger splash shutter-up
  useEffect(() => {
    if (splashDone) return;

    let touchStartY = 0;

    const onWheel = (e: WheelEvent) => {
      if (isAnimatingRef.current) return;
      e.preventDefault();
      if (e.deltaY > 4) {
        handleOpenStudio();
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (isAnimatingRef.current) return;
      const deltaY = touchStartY - e.changedTouches[0].clientY;
      if (deltaY > 24) {
        handleOpenStudio();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (isAnimatingRef.current) return;
      if (
        e.key === "ArrowDown" ||
        e.key === "PageDown" ||
        e.key === "Enter" ||
        e.key === " "
      ) {
        e.preventDefault();
        handleOpenStudio();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [handleOpenStudio, splashDone]);

  return (
    <div className="relative w-full min-h-screen bg-white overflow-x-hidden">
      {/* 1. FLOATING BRAND LOGO: Stays centered on pure white splash, then glides to Studio Header on scroll */}
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 pointer-events-none select-none">
        <div
          ref={floatingLogoRef}
          className="will-change-transform"
        >
          <ArqnthLogo
            className="h-44 sm:h-56 md:h-64 lg:h-72 w-auto max-h-[60vh]"
            invert={false}
          />
        </div>
      </div>

      {/* 2. PURE WHITE FULL-SCREEN SPLASH CURTAIN (SHUTTERS UP ON SCROLL OR CLICK) */}
      <div
        ref={splashRef}
        id="intro-viewport"
        onClick={handleOpenStudio}
        className="fixed inset-0 z-50 w-full h-screen overflow-hidden bg-white select-none cursor-pointer will-change-transform"
        role="button"
        tabIndex={0}
        aria-label="Scroll or click anywhere to enter studio"
      >
        <div ref={splashInnerRef} className="relative w-full h-full will-change-transform">
          {/* Small Down Arrow Only (No Text) */}
          <div
            ref={enterBadgeRef}
            className="absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2 z-30 pointer-events-none"
          >
            <ChevronDown className="w-5 h-5 text-neutral-700 animate-bounce" strokeWidth={1.75} />
          </div>
        </div>
      </div>

      {/* 3. PURE WHITE STUDIO CANVAS WITH STATIONARY HEADER */}
      <div ref={studioWrapperRef} className="relative z-30 w-full min-h-screen bg-white">
        <StudioContent />
      </div>
    </div>
  );
}
