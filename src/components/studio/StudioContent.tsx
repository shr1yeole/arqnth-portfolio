"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Header from "@/components/layout/Header";
import { gsap } from "gsap";
import { ChevronDown } from "lucide-react";

const EXTRA_CHAPTERS = [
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
  const heroImageRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Smooth entrance for Section 01 (Single portrait on left + first text set on right)
      if (heroImageRef.current) {
        gsap.fromTo(
          heroImageRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", delay: 0.1 }
        );
      }

      if (heroTextRef.current) {
        gsap.fromTo(
          heroTextRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", delay: 0.22 }
        );
      }

      if (scrollHintRef.current) {
        gsap.fromTo(
          scrollHintRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.7, ease: "power2.out", delay: 0.55 }
        );
      }

      // Prepare sections 02, 03, 04 for vertical scroll reveal
      sectionRefs.current.forEach((el) => {
        if (el) {
          gsap.set(el, { opacity: 0, y: 28 });
        }
      });
    }, containerRef);

    // Reveal sections 02, 03, 04 smoothly as user scrolls vertically down
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.to(entry.target, {
              opacity: 1,
              y: 0,
              duration: 0.85,
              ease: "power3.out",
              overwrite: "auto",
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );

    sectionRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full min-h-screen bg-white">
      {/* Stationary Header (Transparent at top, subtle backdrop on scroll) */}
      <Header transparentInitially={true} />

      <main className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 md:px-10 lg:px-14">
        {/* SECTION 01: First Screen — Portrait Left + About Text Right */}
        <section className="relative min-h-screen flex flex-col justify-center pt-24 sm:pt-28 md:pt-32 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 md:gap-12 lg:gap-16 items-center">
            {/* LEFT: Clean Portrait (Larger & shifted slightly left, no text or border effects) */}
            <div
              ref={heroImageRef}
              className="md:col-span-5 flex flex-col items-center md:items-start"
            >
              <div className="relative w-64 sm:w-72 md:w-full max-w-[400px] aspect-[902/1024] overflow-hidden">
                <Image
                  src="/images/founder.jpg"
                  alt="Nirupam Kadam — Founder & Principal Architect, ArqNTH Designs"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 768px) 288px, 400px"
                />
              </div>
            </div>

            {/* RIGHT: First Text Set (01. About the Studio) */}
            <div ref={heroTextRef} className="md:col-span-7">
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] font-medium text-neutral-500 block mb-3">
                01. About the Studio
              </span>
              <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-normal text-charcoal tracking-tight mb-4">
                Architecture Beyond Boundaries
              </h2>
              <p className="font-body text-sm sm:text-base md:text-[17px] text-on-surface-variant font-light leading-relaxed max-w-2xl">
                ArqNTH Designs is an architecture and urban design practice founded by Nirupam Kadam.
                The studio explores the relationship between the built environment, architecture,
                landscape, infrastructure, and the city, creating thoughtful spaces that respond to
                people and their surroundings.
              </p>
            </div>
          </div>

          {/* Subtle Vertical Scroll Indicator */}
          <div
            ref={scrollHintRef}
            className="mt-10 md:mt-0 md:absolute md:bottom-8 md:left-1/2 md:-translate-x-1/2 flex items-center justify-center gap-2 text-neutral-400 select-none pointer-events-none"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.24em]">
              Scroll to explore
            </span>
            <ChevronDown size={14} className="animate-bounce" />
          </div>
        </section>

        {/* SECTIONS 02, 03, 04: Vertical Scroll Exploration (Same Image Left + Chapter Text Right) */}
        <div className="divide-y divide-black/[0.07] pb-20 md:pb-28">
          {EXTRA_CHAPTERS.map((chapter, idx) => (
            <section
              key={chapter.number}
              ref={(el) => {
                sectionRefs.current[idx] = el;
              }}
              className="py-16 sm:py-20 md:py-24 grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 md:gap-12 lg:gap-16 items-center"
            >
              <div className="md:col-span-5 flex flex-col items-center md:items-start">
                <div className="relative w-64 sm:w-72 md:w-full max-w-[400px] aspect-[902/1024] overflow-hidden">
                  <Image
                    src="/images/founder.jpg"
                    alt={`ArqNTH Designs — ${chapter.label}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 288px, 400px"
                  />
                </div>
              </div>

              <div className="md:col-span-7">
                <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] font-medium text-neutral-500 block mb-3">
                  {chapter.number}. {chapter.label}
                </span>
                <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-normal text-charcoal tracking-tight mb-4">
                  {chapter.title}
                </h2>
                <p className="font-body text-sm sm:text-base md:text-[17px] text-on-surface-variant font-light leading-relaxed max-w-2xl">
                  {chapter.body}
                </p>
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
