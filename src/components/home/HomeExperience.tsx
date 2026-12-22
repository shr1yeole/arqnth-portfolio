"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";
import { ChevronDown } from "lucide-react";
import ArqnthLogo from "@/components/ui/ArqnthLogo";
import StudioContent from "@/components/studio/StudioContent";

export default function HomeExperience() {
  const [splashDone, setSplashDone] = useState(false);

  const splashRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const floatingLogoRef = useRef<HTMLDivElement>(null);
  const enterBadgeRef = useRef<HTMLDivElement>(null);
  const studioWrapperRef = useRef<HTMLDivElement>(null);

  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const autoCompletingRef = useRef(false);

  // Scroll-scrubbed studio shutter:
  // Scrolling (wheel / touch drag / ArrowDown) directly lifts and lowers the shutter (0 -> 1),
  // casting a soft depth shadow and gliding the centered logo into the Studio header slot.
  useEffect(() => {
    if (splashDone) return;

    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    window.scrollTo(0, 0);

    let animId = 0;
    let unlockTimer: ReturnType<typeof setTimeout> | null = null;
    let deltaX = 0;
    let deltaY = 0;
    let targetScale = 0.35;
    let touchLastY = 0;

    const getHeaderLogo = () =>
      studioWrapperRef.current?.querySelector(
        'header a[aria-label="Home"]'
      ) as HTMLElement | null;

    const measurePositions = () => {
      const floatingLogo = floatingLogoRef.current;
      const headerLogo = getHeaderLogo();
      const headerImg = headerLogo?.querySelector("img") as HTMLElement | null;
      const floatingImg = floatingLogo?.querySelector("img") as HTMLElement | null;

      if (floatingLogo && (headerImg || headerLogo)) {
        const prevTransform = floatingLogo.style.transform;
        gsap.set(floatingLogo, { x: 0, y: 0, scale: 1 });

        const startEl = floatingImg || floatingLogo;
        const targetEl = headerImg || headerLogo!;
        const startRect = startEl.getBoundingClientRect();
        const targetRect = targetEl.getBoundingClientRect();

        deltaX =
          targetRect.left + targetRect.width / 2 - (startRect.left + startRect.width / 2);
        deltaY =
          targetRect.top + targetRect.height / 2 - (startRect.top + startRect.height / 2);
        targetScale = startRect.height > 0 ? targetRect.height / startRect.height : 0.35;

        floatingLogo.style.transform = prevTransform;
      }
    };

    measurePositions();
    window.addEventListener("resize", measurePositions);
    window.addEventListener("load", measurePositions);

    const headerLogoInitial = getHeaderLogo();
    if (headerLogoInitial) {
      headerLogoInitial.style.opacity = "0";
    }

    const completeSplash = () => {
      autoCompletingRef.current = true;
      const headerLogo = getHeaderLogo();
      if (headerLogo) headerLogo.style.opacity = "1";
      if (floatingLogoRef.current) floatingLogoRef.current.style.display = "none";
      if (splashRef.current) splashRef.current.style.display = "none";
      if (scrimRef.current) scrimRef.current.style.display = "none";
      window.scrollTo(0, 0);
      window.history.replaceState(null, "", "/studio");

      // Hold page scroll lock briefly so leftover wheel/trackpad inertia from
      // opening the shutter cannot scroll the Studio page before the header settles.
      unlockTimer = setTimeout(() => {
        document.documentElement.style.overflow = prevHtmlOverflow;
        document.body.style.overflow = prevBodyOverflow;
        setSplashDone(true);
      }, 220);
    };

    const tick = () => {
      const diff = targetProgressRef.current - currentProgressRef.current;
      if (Math.abs(diff) < 0.001) {
        currentProgressRef.current = targetProgressRef.current;
      } else {
        currentProgressRef.current += diff * 0.22;
      }

      const p = currentProgressRef.current;
      // Subtle ease-in-out curve while keeping 1:1 responsiveness to user scroll
      const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;

      const splash = splashRef.current;
      const scrim = scrimRef.current;
      const floatingLogo = floatingLogoRef.current;
      const enterBadge = enterBadgeRef.current;

      if (splash) {
        splash.style.transform = `translate3d(0, ${-p * 100}%, 0)`;
      }

      if (scrim) {
        scrim.style.opacity = `${Math.max(0, 1 - p)}`;
      }

      if (enterBadge) {
        enterBadge.style.opacity = `${Math.max(0, 1 - p * 3.5)}`;
      }

      if (floatingLogo) {
        const scale = 1 + (targetScale - 1) * eased;
        floatingLogo.style.transform = `translate3d(${deltaX * eased}px, ${
          deltaY * eased
        }px, 0) scale(${scale})`;
      }

      if (targetProgressRef.current >= 1 && p >= 0.999) {
        completeSplash();
        return;
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    const getShutterTravel = () => Math.max(window.innerHeight * 0.72, 420);

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (autoCompletingRef.current) return;
      const next = targetProgressRef.current + e.deltaY / getShutterTravel();
      targetProgressRef.current = Math.max(0, Math.min(1, next));
    };

    const onTouchStart = (e: TouchEvent) => {
      touchLastY = e.touches[0].clientY;
    };

    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      if (autoCompletingRef.current) return;
      const currentY = e.touches[0].clientY;
      const delta = touchLastY - currentY;
      touchLastY = currentY;
      const next = targetProgressRef.current + delta / getShutterTravel();
      targetProgressRef.current = Math.max(0, Math.min(1, next));
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        targetProgressRef.current = Math.min(1, targetProgressRef.current + 0.25);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        targetProgressRef.current = Math.max(0, targetProgressRef.current - 0.25);
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        autoCompletingRef.current = true;
        targetProgressRef.current = 1;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      if (unlockTimer) clearTimeout(unlockTimer);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", measurePositions);
      window.removeEventListener("load", measurePositions);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [splashDone]);

  const handleOpenClick = useCallback(() => {
    if (splashDone) return;
    autoCompletingRef.current = true;
    targetProgressRef.current = 1;
  }, [splashDone]);

  return (
    <div className="relative w-full min-h-screen bg-white overflow-x-clip">
      {/* 1. FLOATING BRAND LOGO: Centered on white shutter, scrubs smoothly to Studio Header */}
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 pointer-events-none select-none">
        <div ref={floatingLogoRef} className="will-change-transform">
          <ArqnthLogo
            className="h-44 sm:h-56 md:h-64 lg:h-72 w-auto max-h-[60vh]"
            invert={false}
          />
        </div>
      </div>

      {/* 2. SOFT DEPTH SCRIM BEHIND SHUTTER: Clears as studio shutter lifts */}
      <div
        ref={scrimRef}
        className="fixed inset-0 z-40 bg-black/15 pointer-events-none will-change-[opacity]"
        aria-hidden="true"
      />

      {/* 3. PURE WHITE STUDIO SHUTTER CURTAIN: Scrubbed open/closed by scrolling */}
      <div
        ref={splashRef}
        id="intro-viewport"
        onClick={handleOpenClick}
        className="fixed inset-0 z-50 w-full h-screen overflow-hidden bg-white border-b border-neutral-200/80 shadow-[0_24px_60px_rgba(0,0,0,0.16)] select-none cursor-pointer will-change-transform touch-none"
        role="button"
        tabIndex={0}
        aria-label="Scroll down to open studio shutter"
      >
        {/* Small Down Arrow Only */}
        <div
          ref={enterBadgeRef}
          className="absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2 z-30 pointer-events-none"
        >
          <ChevronDown className="w-5 h-5 text-neutral-700 animate-bounce" strokeWidth={1.75} />
        </div>
      </div>

      {/* 4. STUDIO CANVAS REVEALED UNDERNEATH SHUTTER */}
      <div
        ref={studioWrapperRef}
        className="relative z-30 w-full min-h-screen bg-white origin-top will-change-transform"
      >
        <StudioContent />
      </div>
    </div>
  );
}
