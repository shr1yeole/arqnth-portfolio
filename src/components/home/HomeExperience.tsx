"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { ChevronDown } from "lucide-react";
import ArqnthLogo from "@/components/ui/ArqnthLogo";
import StudioContent from "@/components/studio/StudioContent";
import type { StudioImageItem, StudioInfo } from "@/types";

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

export default function HomeExperience({
  studioImages,
  studioInfo,
}: {
  studioImages?: StudioImageItem[];
  studioInfo?: StudioInfo;
}) {
  const [splashDone, setSplashDone] = useState(false);

  const splashRef = useRef<HTMLDivElement>(null);
  const floatingLogoRef = useRef<HTMLDivElement>(null);
  const enterBadgeRef = useRef<HTMLDivElement>(null);
  const studioWrapperRef = useRef<HTMLDivElement>(null);
  const targetProgressRef = useRef(0);

  // Measure center-to-header logo trajectory and drive scroll-scrubbed shutter animation
  useEffect(() => {
    if (splashDone) return;

    // Lock page scroll completely while the shutter is opening so StudioContent stays stationary
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    window.scrollTo(0, 0);

    let animId = 0;
    let currentProgress = 0;
    let cachedDeltaX = 0;
    let cachedDeltaY = 0;
    let cachedScale = 0.35;

    const getHeaderLogo = () =>
      studioWrapperRef.current?.querySelector('header a[aria-label="Home"]') as HTMLElement | null;

    const measurePositions = () => {
      const floatingLogo = floatingLogoRef.current;
      const headerLogo = getHeaderLogo();
      const headerImg = headerLogo?.querySelector("img") as HTMLElement | null;
      const floatingImg = floatingLogo?.querySelector("img") as HTMLElement | null;

      if (floatingLogo && (headerImg || headerLogo)) {
        const prevTransform = floatingLogo.style.transform;
        floatingLogo.style.transform = "translate3d(0px, 0px, 0px) scale(1)";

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

    const headerLogoInit = getHeaderLogo();
    if (headerLogoInit) {
      headerLogoInit.style.opacity = "0";
    }

    measurePositions();
    window.addEventListener("resize", measurePositions);

    let touchLastY = 0;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      const delta = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
      targetProgressRef.current = clamp01(targetProgressRef.current + delta / 460);
    };

    const onTouchStart = (e: TouchEvent) => {
      touchLastY = e.touches[0].clientY;
    };

    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      e.stopImmediatePropagation();
      const currentY = e.touches[0].clientY;
      const delta = touchLastY - currentY;
      touchLastY = currentY;
      targetProgressRef.current = clamp01(targetProgressRef.current + delta / 320);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        e.stopImmediatePropagation();
        targetProgressRef.current = clamp01(targetProgressRef.current + 0.25);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        e.stopImmediatePropagation();
        targetProgressRef.current = clamp01(targetProgressRef.current - 0.25);
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        e.stopImmediatePropagation();
        targetProgressRef.current = 1;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true, capture: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false, capture: true });
    window.addEventListener("keydown", onKeyDown, { capture: true });

    const tick = () => {
      const target = targetProgressRef.current;
      const diff = target - currentProgress;

      if (Math.abs(diff) < 0.001) {
        currentProgress = target;
      } else {
        currentProgress += diff * 0.16;
      }

      const p = currentProgress;
      const splash = splashRef.current;
      const floatingLogo = floatingLogoRef.current;
      const enterBadge = enterBadgeRef.current;
      const headerLogo = getHeaderLogo();

      if (splash) {
        splash.style.transform = `translate3d(0, ${-p * 100}%, 0)`;
        splash.style.boxShadow =
          p > 0.005 ? "0 20px 50px rgba(0, 0, 0, 0.12)" : "none";
      }

      if (enterBadge) {
        enterBadge.style.opacity = `${Math.max(0, 1 - p * 3.5)}`;
      }

      if (floatingLogo) {
        const scale = 1 + (cachedScale - 1) * p;
        floatingLogo.style.transform = `translate3d(${cachedDeltaX * p}px, ${cachedDeltaY * p
          }px, 0) scale(${scale})`;
      }

      if (p >= 0.995 && target >= 0.995) {
        if (headerLogo) headerLogo.style.opacity = "1";
        if (floatingLogo) floatingLogo.style.display = "none";
        if (splash) splash.style.display = "none";
        document.documentElement.style.overflow = prevHtmlOverflow;
        document.body.style.overflow = prevBodyOverflow;
        setSplashDone(true);
        window.history.replaceState(null, "", "/studio");
        return;
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      window.removeEventListener("resize", measurePositions);
      window.removeEventListener("wheel", onWheel, { capture: true });
      window.removeEventListener("touchstart", onTouchStart, { capture: true });
      window.removeEventListener("touchmove", onTouchMove, { capture: true });
      window.removeEventListener("keydown", onKeyDown, { capture: true });
    };
  }, [splashDone]);

  const handleOpenStudio = useCallback(() => {
    targetProgressRef.current = 1;
  }, []);

  return (
    <div className="relative w-full min-h-screen bg-white overflow-x-clip">
      {/* 1. FLOATING BRAND LOGO: Stays centered on pure white shutter, glides to Studio Header as shutter opens */}
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 pointer-events-none select-none">
        <div ref={floatingLogoRef} className="will-change-transform">
          <ArqnthLogo
            className="h-44 sm:h-56 md:h-64 lg:h-72 w-auto max-h-[60vh]"
            invert={false}
          />
        </div>
      </div>

      {/* 2. PURE WHITE STUDIO SHUTTER (Scroll-scrubbed up like opening a physical studio shutter) */}
      <div
        ref={splashRef}
        id="intro-viewport"
        onClick={handleOpenStudio}
        className="fixed inset-0 z-50 w-full h-screen overflow-hidden bg-white border-b border-neutral-200/80 select-none cursor-pointer will-change-transform"
        role="button"
        tabIndex={0}
        aria-label="Scroll to open studio shutter"
      >
        <div className="relative w-full h-full">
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
      <div
        ref={studioWrapperRef}
        className={
          splashDone
            ? "relative z-30 w-full min-h-screen bg-white"
            : "fixed inset-0 z-30 w-full h-screen overflow-hidden bg-white"
        }
      >
        <StudioContent studioImages={studioImages} studioInfo={studioInfo} />
      </div>
    </div>
  );
}
