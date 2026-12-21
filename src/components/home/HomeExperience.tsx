"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";
import { ChevronDown } from "lucide-react";
import ArqnthLogo from "@/components/ui/ArqnthLogo";
import StudioContent from "@/components/studio/StudioContent";

export default function HomeExperience() {
  const [studioPinned, setStudioPinned] = useState(true);

  const splashRef = useRef<HTMLDivElement>(null);
  const floatingLogoRef = useRef<HTMLDivElement>(null);
  const enterBadgeRef = useRef<HTMLDivElement>(null);
  const studioWrapperRef = useRef<HTMLDivElement>(null);

  // Scroll-scrubbed splash shutter-up & logo-to-header transition:
  // Progress tracks user's actual scroll position smoothly (0 -> 1 over 85vh),
  // rather than snapping immediately on the first scroll tick.
  useEffect(() => {
    let animId: number;
    let currentProgress = 0;
    let targetProgress = 0;
    let cachedDeltaX = 0;
    let cachedDeltaY = 0;
    let cachedScale = 0.35;

    const measurePositions = () => {
      const floatingLogo = floatingLogoRef.current;
      const headerLogo = studioWrapperRef.current?.querySelector(
        'header a[aria-label="Home"]'
      ) as HTMLElement | null;
      const headerImg = headerLogo?.querySelector("img") as HTMLElement | null;
      const floatingImg = floatingLogo?.querySelector("img") as HTMLElement | null;

      if (floatingLogo && (headerImg || headerLogo)) {
        // Temporarily reset transform to measure clean resting center rect
        const prevTransform = floatingLogo.style.transform;
        gsap.set(floatingLogo, { x: 0, y: 0, scale: 1 });

        const startEl = floatingImg || floatingLogo;
        const targetEl = headerImg || headerLogo!;
        const startRect = startEl.getBoundingClientRect();
        const targetRect = targetEl.getBoundingClientRect();

        cachedDeltaX =
          targetRect.left + targetRect.width / 2 - (startRect.left + startRect.width / 2);
        cachedDeltaY =
          targetRect.top + targetRect.height / 2 - (startRect.top + startRect.height / 2);
        cachedScale = startRect.height > 0 ? targetRect.height / startRect.height : 0.35;

        floatingLogo.style.transform = prevTransform;
      }
    };

    measurePositions();
    window.addEventListener("resize", measurePositions);

    const updateTarget = () => {
      const transitionDist = Math.max(window.innerHeight * 0.85, 320);
      targetProgress = Math.max(0, Math.min(1, window.scrollY / transitionDist));
    };

    window.addEventListener("scroll", updateTarget, { passive: true });
    updateTarget();

    const tick = () => {
      const diff = targetProgress - currentProgress;
      if (Math.abs(diff) < 0.001) {
        currentProgress = targetProgress;
      } else {
        currentProgress += diff * 0.14;
      }

      // Smooth cubic ease for the visual motion
      const p = currentProgress;
      const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;

      const splash = splashRef.current;
      const floatingLogo = floatingLogoRef.current;
      const enterBadge = enterBadgeRef.current;
      const headerLogo = studioWrapperRef.current?.querySelector(
        'header a[aria-label="Home"]'
      ) as HTMLElement | null;

      if (splash) {
        splash.style.transform = `translate3d(0, ${-eased * 100}%, 0)`;
        splash.style.pointerEvents = p >= 0.98 ? "none" : "auto";
      }

      if (enterBadge) {
        enterBadge.style.opacity = `${Math.max(0, 1 - p * 3)}`;
      }

      const landed = p >= 0.995;
      setStudioPinned((prev) => (prev !== !landed ? !landed : prev));

      if (floatingLogo) {
        if (landed) {
          floatingLogo.style.opacity = "0";
          if (headerLogo) headerLogo.style.opacity = "1";
        } else {
          floatingLogo.style.opacity = "1";
          if (headerLogo) headerLogo.style.opacity = "0";
          const scale = 1 + (cachedScale - 1) * eased;
          floatingLogo.style.transform = `translate3d(${cachedDeltaX * eased}px, ${
            cachedDeltaY * eased
          }px, 0) scale(${scale})`;
        }
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("scroll", updateTarget);
      window.removeEventListener("resize", measurePositions);
    };
  }, []);

  const handleArrowClick = useCallback(() => {
    const transitionDist = Math.max(window.innerHeight * 0.85, 320);
    window.scrollTo({ top: transitionDist, behavior: "smooth" });
  }, []);

  return (
    <div
      className={`relative w-full bg-white overflow-x-clip ${
        studioPinned ? "min-h-[calc(100vh+max(85vh,320px))]" : "min-h-screen"
      }`}
    >
      {/* Scroll runway for the splash-to-header transition */}
      <div className="h-[85vh] w-full pointer-events-none" aria-hidden="true" />

      {/* 1. FLOATING BRAND LOGO: Centered on white splash, smoothly scrubbed to Studio Header */}
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 pointer-events-none select-none">
        <div ref={floatingLogoRef} className="will-change-transform">
          <ArqnthLogo
            className="h-44 sm:h-56 md:h-64 lg:h-72 w-auto max-h-[60vh]"
            invert={false}
          />
        </div>
      </div>

      {/* 2. PURE WHITE FULL-SCREEN SPLASH CURTAIN (Scroll-scrubbed shutter up) */}
      <div
        ref={splashRef}
        id="intro-viewport"
        onClick={handleArrowClick}
        className="fixed inset-0 z-50 w-full h-screen overflow-hidden bg-white select-none cursor-pointer will-change-transform"
        role="button"
        tabIndex={0}
        aria-label="Scroll down to enter studio"
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
            e.preventDefault();
            handleArrowClick();
          }
        }}
      >
        {/* Small Down Arrow Only */}
        <div
          ref={enterBadgeRef}
          className="absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2 z-30 pointer-events-none"
        >
          <ChevronDown className="w-5 h-5 text-neutral-700 animate-bounce" strokeWidth={1.75} />
        </div>
      </div>

      {/* 3. PURE WHITE STUDIO CANVAS (Pinned behind splash during scroll transition, then scrolls naturally) */}
      <div
        ref={studioWrapperRef}
        className={
          studioPinned
            ? "fixed inset-x-0 top-0 z-30 w-full bg-white"
            : "relative z-30 w-full min-h-screen bg-white"
        }
      >
        <StudioContent />
      </div>
    </div>
  );
}
