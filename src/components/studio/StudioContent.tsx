"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Header from "@/components/layout/Header";
import { gsap } from "gsap";

export default function StudioContent() {
  const containerRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);

  // Initial Clockwise Entrance Animation (Center -> Top -> Right -> Down -> Left)
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        delay: 0.2,
      });

      // Center Portrait reveals first
      if (portraitRef.current) {
        tl.fromTo(
          portraitRef.current,
          { scale: 0.88, opacity: 0, filter: "blur(6px)" },
          { scale: 1, opacity: 1, filter: "blur(0px)", duration: 0.85 }
        );
      }

      // 01. TOP glides in from top
      if (topRef.current) {
        tl.fromTo(
          topRef.current,
          { y: -25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75 },
          "-=0.3"
        );
      }

      // 02. RIGHT glides in from right
      if (rightRef.current) {
        tl.fromTo(
          rightRef.current,
          { x: 25, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.75 },
          "-=0.3"
        );
      }

      // 03. BOTTOM glides in from bottom
      if (bottomRef.current) {
        tl.fromTo(
          bottomRef.current,
          { y: 25, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75 },
          "-=0.3"
        );
      }

      // 04. LEFT glides in from left
      if (leftRef.current) {
        tl.fromTo(
          leftRef.current,
          { x: -25, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.75 },
          "-=0.3"
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen max-h-screen overflow-hidden bg-white flex flex-col justify-between items-center select-none"
    >
      {/* 1. Transparent Header Fixed at Top */}
      <Header alwaysTransparent={true} />

      {/* 2. Main Arena Sized Strictly to 100vh with Zero Scroll */}
      <main className="relative w-full flex-1 flex flex-col justify-center items-center px-4 sm:px-8 md:px-12 pt-20 md:pt-24 pb-4 md:pb-6 overflow-hidden">
        {/* Subtle Decorative Geometry in Background */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-30">
          <div className="w-[360px] md:w-[480px] lg:w-[600px] aspect-square rounded-full border border-black/[0.03]" />
          <div className="absolute w-[240px] md:w-[340px] lg:w-[420px] aspect-square rounded-full border border-dashed border-black/[0.03]" />
        </div>

        {/* ============================================================== */}
        {/* DESKTOP LAYOUT (Cruciform 4 Directions: Top, Right, Down, Left) */}
        {/* ============================================================== */}
        <div className="relative w-full max-w-6xl mx-auto hidden lg:grid grid-cols-12 items-center gap-y-3 xl:gap-y-6">
          {/* ---------------- 01. TOP ---------------- */}
          <div
            ref={topRef}
            className="col-span-12 max-w-xl mx-auto text-center px-4 py-1"
          >
            <div className="inline-flex items-center gap-2 mb-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] font-medium text-neutral-800">
                01. About the Studio
              </span>
            </div>
            <h2 className="font-headline text-lg xl:text-xl font-normal text-charcoal tracking-tight mb-1.5">
              Architecture Beyond Boundaries
            </h2>
            <p className="font-body text-xs xl:text-[13px] text-on-surface-variant font-light leading-relaxed max-w-lg mx-auto">
              ArqNTH Designs is an architecture and urban design practice founded by Nirupam Kadam.
              The studio explores the relationship between the built environment, architecture,
              landscape, infrastructure, and the city, creating thoughtful spaces that respond to
              people and their surroundings.
            </p>
          </div>

          {/* ---------------- MIDDLE ROW: LEFT (04), CENTER (PORTRAIT), RIGHT (02) ---------------- */}
          {/* 04. LEFT */}
          <div
            ref={leftRef}
            className="col-span-4 text-right pr-6 xl:pr-10 py-1"
          >
            <div className="inline-flex items-center justify-end gap-2 mb-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] font-medium text-neutral-800">
                04. Our Vision
              </span>
            </div>
            <h2 className="font-headline text-base xl:text-lg font-normal text-charcoal tracking-tight mb-1.5">
              Creating Meaningful Connections
            </h2>
            <p className="font-body text-xs xl:text-[13px] text-on-surface-variant font-light leading-relaxed">
              We aspire to create a practice that brings together architecture, urbanism, and
              environmental thinking. Through locally grounded design, academic engagement, and a
              broader global perspective, we aim to shape sustainable, people-oriented spaces that
              contribute positively to the built environment.
            </p>
          </div>

          {/* CENTER: Feathered Portrait */}
          <div className="col-span-4 flex flex-col items-center justify-center relative">
            <div
              ref={portraitRef}
              className="relative w-full max-w-[150px] xl:max-w-[175px] aspect-[902/1024] flex items-center justify-center z-10"
            >
              <Image
                src="/images/founder-feathered.png"
                alt="Nirupam Kadam — Founder & Principal Architect, ArqNTH Designs"
                fill
                priority
                className="object-contain filter drop-shadow-[0_15px_35px_rgba(0,0,0,0.08)] transition-transform duration-700 hover:scale-[1.03]"
                sizes="175px"
              />
            </div>

            {/* Founder Caption */}
            <div className="mt-2 text-center">
              <span className="font-headline text-xs tracking-wide text-neutral-900 block font-medium">
                Nirupam Kadam
              </span>
              <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-neutral-400 block mt-0.5">
                Founder &bull; Principal Architect
              </span>
            </div>
          </div>

          {/* 02. RIGHT */}
          <div
            ref={rightRef}
            className="col-span-4 text-left pl-6 xl:pl-10 py-1"
          >
            <div className="inline-flex items-center gap-2 mb-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] font-medium text-neutral-800">
                02. Design Philosophy
              </span>
            </div>
            <h2 className="font-headline text-base xl:text-lg font-normal text-charcoal tracking-tight mb-1.5">
              People at the Centre of Design
            </h2>
            <p className="font-body text-xs xl:text-[13px] text-on-surface-variant font-light leading-relaxed">
              We believe meaningful architecture goes beyond creating buildings. It is about shaping
              experiences, strengthening communities, and creating environments that are inclusive,
              accessible, and connected to their context. Our approach places people, functionality,
              and the quality of spaces at the heart of every design.
            </p>
          </div>

          {/* ---------------- 03. BOTTOM ---------------- */}
          <div
            ref={bottomRef}
            className="col-span-12 max-w-xl mx-auto text-center px-4 py-1"
          >
            <div className="inline-flex items-center gap-2 mb-1">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] font-medium text-neutral-800">
                03. Research &amp; Exploration
              </span>
            </div>
            <h2 className="font-headline text-lg xl:text-xl font-normal text-charcoal tracking-tight mb-1.5">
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

        {/* ============================================================== */}
        {/* MOBILE & TABLET RESPONSIVE VIEW (< lg) */}
        {/* ============================================================== */}
        <div className="w-full max-w-md mx-auto flex flex-col items-center lg:hidden space-y-4 overflow-y-auto max-h-[calc(100vh-8rem)] py-2">
          {/* Center Portrait */}
          <div className="flex flex-col items-center">
            <div className="relative w-28 sm:w-36 aspect-[902/1024]">
              <Image
                src="/images/founder-feathered.png"
                alt="Nirupam Kadam — Founder & Principal Architect, ArqNTH Designs"
                fill
                priority
                className="object-contain filter drop-shadow-[0_12px_25px_rgba(0,0,0,0.08)]"
                sizes="144px"
              />
            </div>
            <div className="mt-1 text-center">
              <span className="font-headline text-xs font-medium text-neutral-900 block">
                Nirupam Kadam
              </span>
              <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-neutral-400 block">
                Founder &bull; Principal Architect
              </span>
            </div>
          </div>

          {/* Clean 4 Sections on Mobile */}
          <div className="space-y-4 w-full">
            <div className="text-center p-3 rounded-xl bg-neutral-50/70 border border-neutral-100">
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] font-medium text-neutral-700 block mb-0.5">
                01. About the Studio
              </span>
              <h3 className="font-headline text-sm font-normal text-neutral-900 mb-1">
                Architecture Beyond Boundaries
              </h3>
              <p className="font-body text-[11px] text-neutral-600 font-light leading-relaxed">
                ArqNTH Designs is an architecture and urban design practice founded by Nirupam Kadam.
                The studio explores the relationship between the built environment, architecture,
                landscape, infrastructure, and the city.
              </p>
            </div>

            <div className="text-center p-3 rounded-xl bg-neutral-50/70 border border-neutral-100">
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] font-medium text-neutral-700 block mb-0.5">
                02. Design Philosophy
              </span>
              <h3 className="font-headline text-sm font-normal text-neutral-900 mb-1">
                People at the Centre of Design
              </h3>
              <p className="font-body text-[11px] text-neutral-600 font-light leading-relaxed">
                We believe meaningful architecture goes beyond creating buildings. It is about shaping
                experiences, strengthening communities, and creating environments that are inclusive,
                accessible, and connected to their context.
              </p>
            </div>

            <div className="text-center p-3 rounded-xl bg-neutral-50/70 border border-neutral-100">
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] font-medium text-neutral-700 block mb-0.5">
                03. Research &amp; Exploration
              </span>
              <h3 className="font-headline text-sm font-normal text-neutral-900 mb-1">
                Driven by Curiosity and Context
              </h3>
              <p className="font-body text-[11px] text-neutral-600 font-light leading-relaxed">
                Our design process is rooted in research, critical thinking, and exploration. Drawing
                from architectural practice, urban planning, and academic exposure at Columbia
                University GSAPP.
              </p>
            </div>

            <div className="text-center p-3 rounded-xl bg-neutral-50/70 border border-neutral-100">
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] font-medium text-neutral-700 block mb-0.5">
                04. Our Vision
              </span>
              <h3 className="font-headline text-sm font-normal text-neutral-900 mb-1">
                Creating Meaningful Connections
              </h3>
              <p className="font-body text-[11px] text-neutral-600 font-light leading-relaxed">
                We aspire to create a practice that brings together architecture, urbanism, and
                environmental thinking to shape sustainable, people-oriented spaces.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
