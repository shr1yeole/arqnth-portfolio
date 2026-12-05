"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Header from "@/components/layout/Header";
import { gsap } from "gsap";

const STUDIO_CHAPTERS = [
  {
    number: "01",
    label: "About the Studio",
    title: "Architecture Beyond Boundaries",
    body: "ArqNTH Designs is an architecture and urban design practice founded by Nirupam Kadam. The studio explores the relationship between the built environment, architecture, landscape, infrastructure, and the city, creating thoughtful spaces that respond to people and their surroundings.",
  },
  {
    number: "02",
    label: "Design Philosophy",
    title: "People at the Centre of Design",
    body: "We believe meaningful architecture goes beyond creating buildings. It is about shaping experiences, strengthening communities, and creating environments that are inclusive, accessible, and connected to their context. Our approach places people, functionality, and the quality of spaces at the heart of every design.",
  },
  {
    number: "03",
    label: "Research & Exploration",
    title: "Driven by Curiosity and Context",
    body: "Our design process is rooted in research, critical thinking, and exploration. Drawing from architectural practice, urban planning, and international academic exposure at Columbia University GSAPP, we approach each project with an understanding of its social, environmental, and spatial context.",
  },
  {
    number: "04",
    label: "Our Vision",
    title: "Creating Meaningful Connections",
    body: "We aspire to create a practice that brings together architecture, urbanism, and environmental thinking. Through locally grounded design, academic engagement, and a broader global perspective, we aim to shape sustainable, people-oriented spaces that contribute positively to the built environment.",
  },
];

export default function StudioContent() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageColRef = useRef<HTMLDivElement>(null);
  const textItemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (imageColRef.current) {
        gsap.fromTo(
          imageColRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", delay: 0.1 }
        );
      }

      const validItems = textItemsRef.current.filter(Boolean);
      if (validItems.length > 0) {
        gsap.fromTo(
          validItems,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: "power3.out",
            delay: 0.2,
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="relative w-full min-h-screen bg-white">
      {/* Stationary Header (Transparent at top, soft backdrop when scrolled) */}
      <Header transparentInitially={true} />

      {/* Simple Two-Column Studio Layout: Image on Left, Text on Right */}
      <main className="w-full max-w-7xl mx-auto px-5 sm:px-8 md:px-16 pt-24 sm:pt-28 md:pt-36 pb-16 md:pb-24">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 lg:gap-16 items-start">
          {/* LEFT COLUMN: Founder Portrait & Caption */}
          <div
            ref={imageColRef}
            className="md:col-span-5 lg:col-span-5 flex flex-col items-center md:items-start md:sticky md:top-32"
          >
            <div className="relative w-56 sm:w-64 md:w-full max-w-[340px] aspect-[902/1024] bg-white rounded-[28px] sm:rounded-[34px] overflow-hidden">
              <Image
                src="/images/founder-feathered.png"
                alt="Nirupam Kadam — Founder & Principal Architect, ArqNTH Designs"
                fill
                priority
                className="object-contain filter drop-shadow-[0_16px_40px_rgba(0,0,0,0.08)]"
                sizes="(max-width: 768px) 256px, 340px"
              />
            </div>

            <div className="mt-4 text-center md:text-left w-full max-w-[340px]">
              <h1 className="font-headline text-base sm:text-lg tracking-wide text-neutral-900 font-medium">
                Nirupam Kadam
              </h1>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500 mt-1">
                Founder &bull; Principal Architect
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN: Studio Narrative Text */}
          <div className="md:col-span-7 lg:col-span-7 flex flex-col divide-y divide-black/[0.07]">
            {STUDIO_CHAPTERS.map((chapter, idx) => (
              <div
                key={chapter.number}
                ref={(el) => {
                  textItemsRef.current[idx] = el;
                }}
                className={idx === 0 ? "pb-7 sm:pb-8" : "py-7 sm:py-8"}
              >
                <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] font-medium text-neutral-500 block mb-2">
                  {chapter.number}. {chapter.label}
                </span>
                <h2 className="font-headline text-xl sm:text-2xl font-normal text-charcoal tracking-tight mb-2.5">
                  {chapter.title}
                </h2>
                <p className="font-body text-sm sm:text-[15px] text-on-surface-variant font-light leading-relaxed">
                  {chapter.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
