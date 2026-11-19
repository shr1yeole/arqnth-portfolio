"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Header from "@/components/layout/Header";
import { gsap } from "gsap";

interface SectionData {
  id: string;
  cardinal: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  position: "top" | "right" | "bottom" | "left";
}

const SECTIONS: SectionData[] = [
  {
    id: "01",
    cardinal: "NORTH",
    tag: "01. About the Studio",
    title: "About the Studio",
    subtitle: "Architecture Beyond Boundaries",
    description:
      "ArqNTH Designs is an architecture and urban design practice founded by Nirupam Kadam. The studio explores the relationship between the built environment, architecture, landscape, infrastructure, and the city, creating thoughtful spaces that respond to people and their surroundings.",
    position: "top",
  },
  {
    id: "02",
    cardinal: "EAST",
    tag: "02. Design Philosophy",
    title: "Design Philosophy",
    subtitle: "People at the Centre of Design",
    description:
      "We believe meaningful architecture goes beyond creating buildings. It is about shaping experiences, strengthening communities, and creating environments that are inclusive, accessible, and connected to their context. Our approach places people, functionality, and the quality of spaces at the heart of every design.",
    position: "right",
  },
  {
    id: "03",
    cardinal: "SOUTH",
    tag: "03. Research & Exploration",
    title: "Research & Exploration",
    subtitle: "Driven by Curiosity and Context",
    description:
      "Our design process is rooted in research, critical thinking, and exploration. Drawing from architectural practice, urban planning, and international academic exposure at Columbia University GSAPP, we approach each project with an understanding of its social, environmental, and spatial context.",
    position: "bottom",
  },
  {
    id: "04",
    cardinal: "WEST",
    tag: "04. Our Vision",
    title: "Our Vision",
    subtitle: "Creating Meaningful Connections",
    description:
      "We aspire to create a practice that brings together architecture, urbanism, and environmental thinking. Through locally grounded design, academic engagement, and a broader global perspective, we aim to shape sustainable, people-oriented spaces that contribute positively to the built environment.",
    position: "left",
  },
];

export default function StudioContent() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const containerRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);

  // 1. Initial Clockwise Entrance Animation with GSAP
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        delay: 0.25,
      });

      // 00. Center Portrait reveals first
      if (portraitRef.current) {
        tl.fromTo(
          portraitRef.current,
          { scale: 0.88, opacity: 0, filter: "blur(8px)" },
          { scale: 1, opacity: 1, filter: "blur(0px)", duration: 0.9 }
        );
      }

      // 01. TOP (North) glides in from top
      if (topRef.current) {
        tl.fromTo(
          topRef.current,
          { y: -30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.3"
        );
      }

      // 02. RIGHT (East) glides in from right
      if (rightRef.current) {
        tl.fromTo(
          rightRef.current,
          { x: 30, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.8 },
          "-=0.3"
        );
      }

      // 03. BOTTOM (South) glides in from bottom
      if (bottomRef.current) {
        tl.fromTo(
          bottomRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.3"
        );
      }

      // 04. LEFT (West) glides in from left
      if (leftRef.current) {
        tl.fromTo(
          leftRef.current,
          { x: -30, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.8 },
          "-=0.3"
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // 2. Subtle Clockwise Focus Loop (advances sequentially 01 -> 02 -> 03 -> 04)
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SECTIONS.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-screen bg-white flex flex-col justify-between items-center overflow-x-hidden select-none"
    >
      {/* Transparent Header */}
      <Header alwaysTransparent={true} />

      {/* Main Cruciform / Cardinal Arena */}
      <main className="relative w-full flex-1 flex flex-col justify-center items-center px-4 sm:px-8 py-24 md:py-28 lg:py-32">
        {/* Subtle Architectural Grid & Compass Geometry in Background */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
          {/* Subtle concentric compass ring */}
          <div className="w-[420px] md:w-[560px] lg:w-[680px] aspect-square rounded-full border border-black/[0.04]" />
          <div className="absolute w-[280px] md:w-[380px] lg:w-[460px] aspect-square rounded-full border border-dashed border-black/[0.04]" />
          {/* Cardinal axes */}
          <div className="absolute w-full h-[1px] bg-gradient-to-r from-transparent via-black/[0.05] to-transparent" />
          <div className="absolute h-full w-[1px] bg-gradient-to-b from-transparent via-black/[0.05] to-transparent" />
        </div>

        {/* ============================================================== */}
        {/* DESKTOP LAYOUT (Cruciform Cardinal Compass: Top, Right, Down, Left) */}
        {/* ============================================================== */}
        <div className="relative w-full max-w-7xl mx-auto hidden lg:grid grid-cols-12 grid-rows-[auto_auto_auto] items-center gap-y-6 xl:gap-y-10">
          {/* ---------------- 01. TOP (NORTH) ---------------- */}
          <div
            ref={topRef}
            onClick={() => {
              setActiveIdx(0);
              setIsAutoPlaying(false);
            }}
            className={`col-span-12 max-w-2xl mx-auto text-center px-6 py-4 rounded-2xl cursor-pointer transition-all duration-500 ${
              activeIdx === 0
                ? "bg-black/[0.02] shadow-[0_8px_30px_rgba(0,0,0,0.03)] scale-[1.02]"
                : "opacity-75 hover:opacity-100"
            }`}
          >
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-neutral-400">
                01 // NORTH
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-black/20" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] font-medium text-neutral-800">
                About the Studio
              </span>
            </div>
            <h2 className="font-headline text-xl xl:text-2xl font-normal text-charcoal tracking-tight mb-2">
              Architecture Beyond Boundaries
            </h2>
            <p className="font-body text-xs xl:text-[13px] text-on-surface-variant font-light leading-relaxed max-w-xl mx-auto">
              ArqNTH Designs is an architecture and urban design practice founded by Nirupam Kadam.
              The studio explores the relationship between the built environment, architecture,
              landscape, infrastructure, and the city, creating thoughtful spaces that respond to
              people and their surroundings.
            </p>
          </div>

          {/* ---------------- MIDDLE ROW: LEFT (04), CENTER (PORTRAIT), RIGHT (02) ---------------- */}
          {/* 04. LEFT (WEST) */}
          <div
            ref={leftRef}
            onClick={() => {
              setActiveIdx(3);
              setIsAutoPlaying(false);
            }}
            className={`col-span-4 xl:col-span-4 text-right pr-6 xl:pr-10 py-4 rounded-2xl cursor-pointer transition-all duration-500 ${
              activeIdx === 3
                ? "bg-black/[0.02] shadow-[0_8px_30px_rgba(0,0,0,0.03)] scale-[1.02]"
                : "opacity-75 hover:opacity-100"
            }`}
          >
            <div className="inline-flex items-center justify-end gap-2 mb-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] font-medium text-neutral-800">
                Our Vision
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-black/20" />
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-neutral-400">
                04 // WEST
              </span>
            </div>
            <h2 className="font-headline text-lg xl:text-xl font-normal text-charcoal tracking-tight mb-2">
              Creating Meaningful Connections
            </h2>
            <p className="font-body text-xs xl:text-[13px] text-on-surface-variant font-light leading-relaxed">
              We aspire to create a practice that brings together architecture, urbanism, and
              environmental thinking. Through locally grounded design, academic engagement, and a
              broader global perspective, we aim to shape sustainable, people-oriented spaces that
              contribute positively to the built environment.
            </p>
          </div>

          {/* CENTER: Feathered Portrait (Halved Size) with Cardinal Compass Ring */}
          <div className="col-span-4 xl:col-span-4 flex flex-col items-center justify-center relative">
            <div
              ref={portraitRef}
              className="relative w-full max-w-[190px] xl:max-w-[220px] aspect-[902/1024] flex items-center justify-center z-10"
            >
              <Image
                src="/images/founder-feathered.png"
                alt="Nirupam Kadam — Founder & Principal Architect, ArqNTH Designs"
                fill
                priority
                className="object-contain filter drop-shadow-[0_20px_45px_rgba(0,0,0,0.08)] transition-transform duration-700 hover:scale-[1.03]"
                sizes="220px"
              />
            </div>

            {/* Subtle Name Label under Portrait */}
            <div className="mt-3 text-center">
              <span className="font-headline text-sm tracking-wide text-neutral-900 block font-medium">
                Nirupam Kadam
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-neutral-400 block mt-0.5">
                Founder &bull; Principal Architect
              </span>
            </div>
          </div>

          {/* 02. RIGHT (EAST) */}
          <div
            ref={rightRef}
            onClick={() => {
              setActiveIdx(1);
              setIsAutoPlaying(false);
            }}
            className={`col-span-4 xl:col-span-4 text-left pl-6 xl:pl-10 py-4 rounded-2xl cursor-pointer transition-all duration-500 ${
              activeIdx === 1
                ? "bg-black/[0.02] shadow-[0_8px_30px_rgba(0,0,0,0.03)] scale-[1.02]"
                : "opacity-75 hover:opacity-100"
            }`}
          >
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-neutral-400">
                02 // EAST
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-black/20" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] font-medium text-neutral-800">
                Design Philosophy
              </span>
            </div>
            <h2 className="font-headline text-lg xl:text-xl font-normal text-charcoal tracking-tight mb-2">
              People at the Centre of Design
            </h2>
            <p className="font-body text-xs xl:text-[13px] text-on-surface-variant font-light leading-relaxed">
              We believe meaningful architecture goes beyond creating buildings. It is about shaping
              experiences, strengthening communities, and creating environments that are inclusive,
              accessible, and connected to their context. Our approach places people, functionality,
              and the quality of spaces at the heart of every design.
            </p>
          </div>

          {/* ---------------- 03. BOTTOM (SOUTH) ---------------- */}
          <div
            ref={bottomRef}
            onClick={() => {
              setActiveIdx(2);
              setIsAutoPlaying(false);
            }}
            className={`col-span-12 max-w-2xl mx-auto text-center px-6 py-4 rounded-2xl cursor-pointer transition-all duration-500 ${
              activeIdx === 2
                ? "bg-black/[0.02] shadow-[0_8px_30px_rgba(0,0,0,0.03)] scale-[1.02]"
                : "opacity-75 hover:opacity-100"
            }`}
          >
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-neutral-400">
                03 // SOUTH
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-black/20" />
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] font-medium text-neutral-800">
                Research &amp; Exploration
              </span>
            </div>
            <h2 className="font-headline text-xl xl:text-2xl font-normal text-charcoal tracking-tight mb-2">
              Driven by Curiosity and Context
            </h2>
            <p className="font-body text-xs xl:text-[13px] text-on-surface-variant font-light leading-relaxed max-w-xl mx-auto">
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
        <div className="w-full max-w-lg mx-auto flex flex-col items-center lg:hidden space-y-8">
          {/* Center Portrait */}
          <div className="flex flex-col items-center">
            <div className="relative w-44 aspect-[902/1024]">
              <Image
                src="/images/founder-feathered.png"
                alt="Nirupam Kadam — Founder & Principal Architect, ArqNTH Designs"
                fill
                priority
                className="object-contain filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.08)]"
                sizes="176px"
              />
            </div>
            <div className="mt-2 text-center">
              <span className="font-headline text-sm font-medium text-neutral-900 block">
                Nirupam Kadam
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-neutral-400 block">
                Founder &bull; Principal Architect
              </span>
            </div>
          </div>

          {/* Clockwise Navigation Tabs */}
          <div className="flex items-center justify-center gap-2 p-1.5 bg-neutral-100/70 rounded-full border border-neutral-200/60">
            {SECTIONS.map((sec, idx) => (
              <button
                key={sec.id}
                onClick={() => {
                  setActiveIdx(idx);
                  setIsAutoPlaying(false);
                }}
                className={`px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider transition-all duration-300 ${
                  activeIdx === idx
                    ? "bg-white text-neutral-900 shadow-sm font-medium"
                    : "text-neutral-500 hover:text-neutral-800"
                }`}
              >
                {sec.id}
              </button>
            ))}
          </div>

          {/* Active Section Card */}
          <div className="w-full bg-white border border-neutral-200/80 p-6 rounded-2xl shadow-sm text-center transition-all duration-500">
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-neutral-400">
                {SECTIONS[activeIdx].cardinal}
              </span>
              <span className="w-1 h-1 rounded-full bg-neutral-300" />
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] font-medium text-neutral-800">
                {SECTIONS[activeIdx].tag}
              </span>
            </div>
            <h3 className="font-headline text-lg font-normal text-neutral-900 mb-2">
              {SECTIONS[activeIdx].subtitle}
            </h3>
            <p className="font-body text-xs text-neutral-600 font-light leading-relaxed">
              {SECTIONS[activeIdx].description}
            </p>
          </div>
        </div>

        {/* Clockwise Progress Micro-Indicator at bottom center */}
        <div className="mt-8 flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            {SECTIONS.map((sec, idx) => (
              <button
                key={sec.id}
                onClick={() => {
                  setActiveIdx(idx);
                  setIsAutoPlaying(false);
                }}
                className={`h-1 rounded-full transition-all duration-500 ${
                  activeIdx === idx ? "w-6 bg-neutral-800" : "w-1.5 bg-neutral-300"
                }`}
                aria-label={`View section ${sec.id}`}
              />
            ))}
          </div>
          <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-neutral-400">
            Clockwise {activeIdx + 1}/4
          </span>
        </div>
      </main>
    </div>
  );
}
