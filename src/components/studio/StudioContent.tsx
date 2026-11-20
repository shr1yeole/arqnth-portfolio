"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Image from "next/image";
import Header from "@/components/layout/Header";
import { gsap } from "gsap";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function StudioContent() {
  const [step, setStep] = useState(0); // 0 = only portrait, 1 = +Top, 2 = +Right, 3 = +Down, 4 = +Left
  const stepRef = useRef(0);
  const isLockedRef = useRef(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const scrollPromptRef = useRef<HTMLDivElement>(null);

  // 4 Directional Cards Refs
  const cardTopRef = useRef<HTMLDivElement>(null);
  const cardRightRef = useRef<HTMLDivElement>(null);
  const cardBottomRef = useRef<HTMLDivElement>(null);
  const cardLeftRef = useRef<HTMLDivElement>(null);

  // Helper: calculate responsive cardinal travel offsets
  const getOffsets = useCallback(() => {
    if (typeof window === "undefined") {
      return { topY: -225, bottomY: 225, rightX: 330, leftX: -330 };
    }
    const isXl = window.innerWidth >= 1280;
    const isLg = window.innerWidth >= 1024;
    return {
      topY: isXl ? -235 : isLg ? -215 : -140,
      bottomY: isXl ? 235 : isLg ? 215 : 155,
      rightX: isXl ? 350 : isLg ? 310 : 0,
      leftX: isXl ? -350 : isLg ? -310 : 0,
    };
  }, []);

  // Animate to a specific scroll step (0 -> 1 -> 2 -> 3 -> 4)
  const goToStep = useCallback(
    (targetStep: number) => {
      const clamped = Math.max(0, Math.min(4, targetStep));
      if (clamped === stepRef.current) return;

      stepRef.current = clamped;
      setStep(clamped);

      const isDesktop = typeof window !== "undefined" && window.innerWidth >= 1024;
      const { topY, bottomY, rightX, leftX } = getOffsets();

      if (isDesktop) {
        // DESKTOP (>= 1024px): Four-card cardinal cruciform layout around center portrait
        if (portraitRef.current) {
          gsap.to(portraitRef.current, {
            scale: clamped === 0 ? 1.85 : 1.0,
            y: 0,
            duration: 1.05,
            ease: "power3.inOut",
            overwrite: "auto",
          });
        }

        if (captionRef.current) {
          gsap.to(captionRef.current, {
            y: clamped === 0 ? 98 : 0,
            scale: clamped === 0 ? 1.08 : 1.0,
            duration: 1.05,
            ease: "power3.inOut",
            overwrite: "auto",
          });
        }

        // Card 01: TOP (About the Studio)
        if (cardTopRef.current) {
          if (clamped >= 1) {
            gsap.to(cardTopRef.current, {
              y: topY,
              x: 0,
              opacity: 1,
              scale: 1,
              delay: clamped === 1 ? 0.15 : 0,
              duration: 0.9,
              ease: "power3.out",
              overwrite: "auto",
            });
          } else {
            gsap.to(cardTopRef.current, {
              y: 0,
              x: 0,
              opacity: 0,
              scale: 0.65,
              duration: 0.65,
              ease: "power3.in",
              overwrite: "auto",
            });
          }
        }

        // Card 02: RIGHT (Design Philosophy)
        if (cardRightRef.current) {
          if (clamped >= 2) {
            gsap.to(cardRightRef.current, {
              x: rightX,
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.9,
              ease: "power3.out",
              overwrite: "auto",
            });
          } else {
            gsap.to(cardRightRef.current, {
              x: 0,
              y: 0,
              opacity: 0,
              scale: 0.65,
              duration: 0.65,
              ease: "power3.in",
              overwrite: "auto",
            });
          }
        }

        // Card 03: BOTTOM (Research & Exploration)
        if (cardBottomRef.current) {
          if (clamped >= 3) {
            gsap.to(cardBottomRef.current, {
              y: bottomY,
              x: 0,
              opacity: 1,
              scale: 1,
              duration: 0.9,
              ease: "power3.out",
              overwrite: "auto",
            });
          } else {
            gsap.to(cardBottomRef.current, {
              y: 0,
              x: 0,
              opacity: 0,
              scale: 0.65,
              duration: 0.65,
              ease: "power3.in",
              overwrite: "auto",
            });
          }
        }

        // Card 04: LEFT (Our Vision)
        if (cardLeftRef.current) {
          if (clamped >= 4) {
            gsap.to(cardLeftRef.current, {
              x: leftX,
              y: 0,
              opacity: 1,
              scale: 1,
              duration: 0.9,
              ease: "power3.out",
              overwrite: "auto",
            });
          } else {
            gsap.to(cardLeftRef.current, {
              x: 0,
              y: 0,
              opacity: 0,
              scale: 0.65,
              duration: 0.65,
              ease: "power3.in",
              overwrite: "auto",
            });
          }
        }
      } else {
        // MOBILE & TABLET (< 1024px): Zero-overlap spotlight layout
        // Image keeps the SAME size (DOES NOT shrink) and moves further up on the screen (y: -175).
        // Name & designation remain positioned EXACTLY below the image in every step.
        const mobileScale = 1.35;
        const targetPortraitY = clamped === 0 ? 0 : -175;
        const elH = portraitRef.current?.clientHeight || 145;
        // Keep name and designation positioned exactly below the bottom edge of the image (~10px visual gap)
        const captionOffsetFromPortrait = (elH * (mobileScale - 1)) / 2 + 10 - 8;
        const targetCaptionY = targetPortraitY + captionOffsetFromPortrait;

        if (portraitRef.current) {
          gsap.to(portraitRef.current, {
            scale: mobileScale,
            y: targetPortraitY,
            duration: 0.85,
            ease: "power3.inOut",
            overwrite: "auto",
          });
        }

        if (captionRef.current) {
          gsap.to(captionRef.current, {
            scale: 1.0,
            y: targetCaptionY,
            duration: 0.85,
            ease: "power3.inOut",
            overwrite: "auto",
          });
        }

        const cards = [
          { ref: cardTopRef, index: 1 },
          { ref: cardRightRef, index: 2 },
          { ref: cardBottomRef, index: 3 },
          { ref: cardLeftRef, index: 4 },
        ];

        cards.forEach(({ ref, index }) => {
          if (!ref.current) return;
          if (clamped === index) {
            gsap.to(ref.current, {
              y: 85,
              x: 0,
              opacity: 1,
              scale: 1,
              duration: 0.75,
              ease: "power3.out",
              overwrite: "auto",
            });
          } else {
            gsap.to(ref.current, {
              y: 110,
              x: 0,
              opacity: 0,
              scale: 0.95,
              duration: 0.45,
              ease: "power3.in",
              overwrite: "auto",
            });
          }
        });
      }
    },
    [getOffsets]
  );

  // 1. Initial Load: Center image appears double-sized, slowly blurs in, caption smoothly reveals
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hide all 4 cards behind the center portrait initially
      gsap.set(
        [
          cardTopRef.current,
          cardRightRef.current,
          cardBottomRef.current,
          cardLeftRef.current,
        ],
        { x: 0, y: 0, opacity: 0, scale: 0.65 }
      );

      const isMobile = typeof window !== "undefined" && window.innerWidth < 1024;
      const initialScale = isMobile ? 1.35 : 1.85;
      const elH = portraitRef.current?.clientHeight || (isMobile ? 145 : 180);
      const initialCaptionY = isMobile
        ? (elH * (initialScale - 1)) / 2 + 10 - 8
        : 98;

      // Start portrait and place caption safely below the expanded image
      gsap.set(portraitRef.current, { scale: initialScale, y: 0 });
      gsap.set(captionRef.current, { y: initialCaptionY, scale: 1.0 });

      const introTl = gsap.timeline({ delay: 0.2 });

      // Slow, luxurious blur-in of center portrait
      if (portraitRef.current) {
        introTl.fromTo(
          portraitRef.current,
          {
            filter: "blur(28px)",
            opacity: 0,
            scale: isMobile ? 1.2 : 1.65,
          },
          {
            filter: "blur(0px)",
            opacity: 1,
            scale: initialScale,
            duration: 1.8,
            ease: "power2.out",
          }
        );
      }

      // Founder text slides up smoothly into place well below the image
      if (captionRef.current) {
        introTl.fromTo(
          captionRef.current,
          {
            y: initialCaptionY + 20,
            opacity: 0,
          },
          {
            y: initialCaptionY,
            opacity: 1,
            duration: 0.9,
            ease: "power3.out",
          },
          "-=0.7"
        );
      }

      // Scroll hint gently fades in
      if (scrollPromptRef.current) {
        introTl.fromTo(
          scrollPromptRef.current,
          {
            y: 10,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power2.out",
          },
          "-=0.3"
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // 2. Scroll Wheel & Trackpad Stepping Controller
  useEffect(() => {
    let accumulatedDelta = 0;

    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      accumulatedDelta += e.deltaY;

      // Filter micro jitter
      if (Math.abs(accumulatedDelta) < 18) return;

      if (isLockedRef.current) return;

      if (accumulatedDelta > 0) {
        // Scroll DOWN -> Advance clockwise
        if (stepRef.current < 4) {
          isLockedRef.current = true;
          goToStep(stepRef.current + 1);
          setTimeout(() => {
            isLockedRef.current = false;
            accumulatedDelta = 0;
          }, 420);
        }
      } else {
        // Scroll UP -> Rewind
        if (stepRef.current > 0) {
          isLockedRef.current = true;
          goToStep(stepRef.current - 1);
          setTimeout(() => {
            isLockedRef.current = false;
            accumulatedDelta = 0;
          }, 420);
        }
      }
      accumulatedDelta = 0;
    };

    // Touch Support
    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    const handleTouchEnd = (e: TouchEvent) => {
      const deltaY = touchStartY - e.changedTouches[0].clientY;
      if (Math.abs(deltaY) < 30) return;
      if (deltaY > 0 && stepRef.current < 4) {
        goToStep(stepRef.current + 1);
      } else if (deltaY < 0 && stepRef.current > 0) {
        goToStep(stepRef.current - 1);
      }
    };

    // Keyboard Arrow navigation
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === "ArrowDown" ||
        e.key === "PageDown" ||
        e.key === " " ||
        e.key === "ArrowRight"
      ) {
        e.preventDefault();
        if (stepRef.current < 4) goToStep(stepRef.current + 1);
      } else if (
        e.key === "ArrowUp" ||
        e.key === "PageUp" ||
        e.key === "ArrowLeft"
      ) {
        e.preventDefault();
        if (stepRef.current > 0) goToStep(stepRef.current - 1);
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [goToStep]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen max-h-screen overflow-hidden bg-white flex flex-col justify-between items-center select-none"
    >
      {/* 1. Transparent Header Fixed at Top */}
      <Header alwaysTransparent={true} />

      {/* 2. Main 100vh Arena */}
      <main className="relative w-full flex-1 flex flex-col justify-center items-center px-4 sm:px-8 md:px-12 pt-20 md:pt-24 pb-6 overflow-hidden">
        {/* Subtle Decorative Geometry in Background */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-25">
          <div className="w-[380px] md:w-[500px] lg:w-[620px] aspect-square rounded-full border border-black/[0.04]" />
          <div className="absolute w-[260px] md:w-[360px] lg:w-[440px] aspect-square rounded-full border border-dashed border-black/[0.04]" />
        </div>

        {/* ============================================================== */}
        {/* CENTRAL CRUCIFORM STAGE: Portrait + 4 Sliding Cards from Back */}
        {/* ============================================================== */}
        <div className="relative w-full max-w-6xl mx-auto flex items-center justify-center min-h-[520px] xl:min-h-[580px]">
          {/* ---------------- CARD 01: TOP (About the Studio) ---------------- */}
          <div
            ref={cardTopRef}
            className="absolute z-10 w-full max-w-sm sm:max-w-md xl:max-w-xl text-center px-4 py-2 pointer-events-auto will-change-transform"
            style={{ transform: "translate3d(0, 0, 0)" }}
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] font-medium text-neutral-800 block mb-1">
              01. About the Studio
            </span>
            <h2 className="font-headline text-base sm:text-lg xl:text-xl font-normal text-charcoal tracking-tight mb-1">
              Architecture Beyond Boundaries
            </h2>
            <p className="font-body text-xs xl:text-[13px] text-on-surface-variant font-light leading-relaxed max-w-lg mx-auto">
              ArqNTH Designs is an architecture and urban design practice founded by Nirupam Kadam.
              The studio explores the relationship between the built environment, architecture,
              landscape, infrastructure, and the city, creating thoughtful spaces that respond to
              people and their surroundings.
            </p>
          </div>

          {/* ---------------- CARD 04: LEFT (Our Vision) ---------------- */}
          <div
            ref={cardLeftRef}
            className="absolute z-10 w-full max-w-sm sm:max-w-md lg:max-w-[280px] xl:max-w-[360px] text-center lg:text-right px-4 lg:pr-4 py-2 pointer-events-auto will-change-transform"
            style={{ transform: "translate3d(0, 0, 0)" }}
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] font-medium text-neutral-800 block mb-1">
              04. Our Vision
            </span>
            <h2 className="font-headline text-base xl:text-lg font-normal text-charcoal tracking-tight mb-1">
              Creating Meaningful Connections
            </h2>
            <p className="font-body text-xs xl:text-[13px] text-on-surface-variant font-light leading-relaxed">
              We aspire to create a practice that brings together architecture, urbanism, and
              environmental thinking. Through locally grounded design, academic engagement, and a
              broader global perspective, we aim to shape sustainable, people-oriented spaces that
              contribute positively to the built environment.
            </p>
          </div>

          {/* ---------------- CENTER PORTRAIT (Foreground z-20) ---------------- */}
          <div className="relative z-20 flex flex-col items-center justify-center">
            <div
              ref={portraitRef}
              className="relative w-32 sm:w-40 md:w-44 xl:w-48 aspect-[902/1024] flex items-center justify-center bg-white rounded-[32px] sm:rounded-[36px]"
            >
              <Image
                src="/images/founder-feathered.png"
                alt="Nirupam Kadam — Founder & Principal Architect, ArqNTH Designs"
                fill
                priority
                className="object-contain filter drop-shadow-[0_16px_40px_rgba(0,0,0,0.08)]"
                sizes="192px"
              />
            </div>

            {/* Founder Caption */}
            <div ref={captionRef} className="mt-2 text-center">
              <span className="font-headline text-xs tracking-wide text-neutral-900 block font-medium">
                Nirupam Kadam
              </span>
              <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-neutral-400 block mt-0.5">
                Founder &bull; Principal Architect
              </span>
            </div>
          </div>

          {/* ---------------- CARD 02: RIGHT (Design Philosophy) ---------------- */}
          <div
            ref={cardRightRef}
            className="absolute z-10 w-full max-w-sm sm:max-w-md lg:max-w-[280px] xl:max-w-[360px] text-center lg:text-left px-4 lg:pl-4 py-2 pointer-events-auto will-change-transform"
            style={{ transform: "translate3d(0, 0, 0)" }}
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] font-medium text-neutral-800 block mb-1">
              02. Design Philosophy
            </span>
            <h2 className="font-headline text-base xl:text-lg font-normal text-charcoal tracking-tight mb-1">
              People at the Centre of Design
            </h2>
            <p className="font-body text-xs xl:text-[13px] text-on-surface-variant font-light leading-relaxed">
              We believe meaningful architecture goes beyond creating buildings. It is about shaping
              experiences, strengthening communities, and creating environments that are inclusive,
              accessible, and connected to their context. Our approach places people, functionality,
              and the quality of spaces at the heart of every design.
            </p>
          </div>

          {/* ---------------- CARD 03: BOTTOM (Research & Exploration) ---------------- */}
          <div
            ref={cardBottomRef}
            className="absolute z-10 w-full max-w-sm sm:max-w-md xl:max-w-xl text-center px-4 py-2 pointer-events-auto will-change-transform"
            style={{ transform: "translate3d(0, 0, 0)" }}
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] font-medium text-neutral-800 block mb-1">
              03. Research &amp; Exploration
            </span>
            <h2 className="font-headline text-base sm:text-lg xl:text-xl font-normal text-charcoal tracking-tight mb-1">
              Driven by Curiosity and Context
            </h2>
            <p className="font-body text-xs xl:text-[13px] text-on-surface-variant font-light leading-relaxed max-w-lg mx-auto">
              Our design process is rooted in research, critical thinking, and exploration. Drawing
              from architectural practice, urban planning, and international academic exposure at
              Columbia University GSAPP, we approach each project with an understanding of its
              social, environmental, and spatial context.
            </p>
          </div>
        </div>

        {/* Unified Bottom Controller: Chapter Pills + Sleek Scroll Prompt */}
        <div
          ref={scrollPromptRef}
          className="absolute bottom-4 sm:bottom-6 md:bottom-7 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center gap-2 select-none pointer-events-auto"
        >
          {/* Mobile Chapter Selector Pills (Visible on small screens when stepped) */}
          {step >= 1 && (
            <div className="flex lg:hidden items-center gap-1.5 animate-in fade-in duration-300">
              {[1, 2, 3, 4].map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => goToStep(s)}
                  className={`px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider transition-all cursor-pointer ${
                    step === s
                      ? "bg-black text-white font-semibold shadow-xs"
                      : "bg-neutral-100 text-neutral-600 hover:text-black hover:bg-neutral-200"
                  }`}
                  aria-label={`Jump to chapter 0${s}`}
                >
                  0{s}
                </button>
              ))}
            </div>
          )}

          {/* Sleek Minimalist Scroll Prompt Badge */}
          <button
            type="button"
            onClick={() => goToStep(step === 4 ? 0 : step + 1)}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900 text-white shadow-md whitespace-nowrap cursor-pointer hover:bg-black transition-colors"
          >
            <span className="font-mono text-[9px] sm:text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-medium text-white">
              {step === 0
                ? "Scroll to explore"
                : step === 1
                ? "Scroll to unfold 02"
                : step === 2
                ? "Scroll to unfold 03"
                : step === 3
                ? "Scroll to unfold 04"
                : (
                  <>
                    <span className="hidden sm:inline">All chapters unfolded &bull; </span>
                    Scroll up to rewind
                  </>
                )}
            </span>
            {step < 4 ? (
              <ChevronDown
                size={12}
                className="animate-bounce text-white/90"
              />
            ) : (
              <ChevronUp
                size={12}
                className="animate-bounce text-white/90"
              />
            )}
          </button>
        </div>
      </main>
    </div>
  );
}
