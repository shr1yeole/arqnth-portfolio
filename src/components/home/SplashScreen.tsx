"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Volume2, VolumeX, ArrowDown, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

interface SlideData {
  title: string;
  location: string;
  image: string;
  alt: string;
}

const SLIDES: SlideData[] = [
  {
    title: "01 / 05 — The Monolith House",
    location: "South Delhi, India (2022)",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBxbySCVp6FrrBVXPUI0vJcjJf3ICb_wjNKeZfhVbhVQ2lPggp7FSIuw34QO_ArW-UY34BTXwmw-t_aRZTBm473FvTVIUe_oxp5ZAFjX25NXmXT8q0fJ0VH7-rPHLt2YUR1fadqmvMitrj4ZFnHK1mcYei5h-mx0ozUsSIah-RwMB7FmEQSqF5QmasKY5KX_5v0bCLO9WMLkZXNkdV4vDx8MIpbydkmazrUnFYqRudz",
    alt: "Monolithic raw concrete architectural courtyard bathed in sharp high-noon sunlight and deep geometric shadows",
  },
  {
    title: "02 / 05 — Ochre Earth Vault",
    location: "Jaipur, Rajasthan (2023)",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA3NPZkXHADHAx94H1ykK8qttuoj4F_vDn3evkutpffQeGWQD7Mp0M-e6XW6AKqJESwNCweIAutAOUttvY0h-oanwejdrAV7v_Zf8B6WeqVP-ezKVvPb9V_X5ZxKiEh2hh-dtRSRUVZct-kAaePbJ--zQXdFxoIo1xQrGn5SAIpj3OELMAgqug7hQMrKN02jZq5yhQxD6tdQtvZFSmSp4no91Pxf_zr5zPuHOHcp4ul",
    alt: "Rammed earth architectural interior with sculpted vaulted ceiling and filtered linear light wells",
  },
  {
    title: "03 / 05 — Basalt Courtyard Plinth",
    location: "Pune, Maharashtra (2021)",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuC4g1aUuaqkfh1JbKRN7q600fGCTwYSC4EpuaOitH6i4QUcD4tqx8c0TdgnRy7pSTpvz_Qm3WnjFIykZaDpH-qudhFApeIU7I3yBDCeOWAL-lSX0wxX_7xEkwALhJd_k4TwlzZoXGMUs9dGMcWHudjjMOKFfhbQwu34hUsT76zx7hV4I04dEb7h90EsakO6TXvmWnkUwZujw1GoX0MQBthviWAPMlgGRvOOmvMBFtjV",
    alt: "Chiseled monolithic basalt stone steps descending toward a reflective sunken pool under quiet overcast skylight",
  },
  {
    title: "04 / 05 — Terracotta Kiln Atelier",
    location: "Ahmedabad, Gujarat (2024)",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBmhCK6l4bH2CdybVM297Ltc9DoswFPEBOmXSFYGsBsEJDUFyTEte1Q-G1zC2OBAztRjWeJjWJErZq52kk6PjvBov27W_jzZdBmpp0-BAsZU2CpFYcXnICPY5lRbWFDEO1tfa7r9LTUnyunoEmQDY5m8SavCUybmMWkZhcUEP2OoEoXhSUB19JdHbPDYNOty9GoeI40CFc4-us6VkpV6QyOXjsXK19n7q_m4o3kZCOf",
    alt: "Geometric brick masonry vaulted studio reminiscent of Studio Sangath, textured clay bricks with sunken natural light courtyards",
  },
  {
    title: "05 / 05 — Arid Colonnade Forum",
    location: "Jodhpur Outskirts (2020)",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCntbu9w1XHH4CetuQuCs8w7h5XV_zzN331-0zbFO1auOI4xDg1Gj-pdS1wgELZqDVbpbGGVRoEaOlzsUrfXOLvF-r9zjzC8Gpwf5TywH9lrd4BJQG3_k7hnUlNOiT76w2JsHvz6KwZ7n9-o7B-Xr15TM3bGw_u7Xx_WpO2N2bttXxj879cXId7zSuxltUTsveCTfGKHGfMyEt4YQoz7jimpPwxZJcazHARm-lXoOxM",
    alt: "Exposed board-formed concrete colonnade framing dry arid landscaped courtyard with native desert flora",
  },
];

export default function SplashScreen() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  // Auto slide interval (7000ms)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  // Web Audio ambient tone generator (432Hz sine with subtle harmonic)
  const toggleAudio = () => {
    if (isMuted) {
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        if (!audioContextRef.current) {
          audioContextRef.current = new AudioCtx();
        }
        const ctx = audioContextRef.current;
        if (ctx.state === "suspended") {
          ctx.resume();
        }

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(432, ctx.currentTime);

        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.035, ctx.currentTime + 1.5);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();

        oscillatorRef.current = osc;
        gainNodeRef.current = gain;
        setIsMuted(false);
      } catch (err) {
        console.warn("Audio Context init error:", err);
      }
    } else {
      if (gainNodeRef.current && audioContextRef.current) {
        gainNodeRef.current.gain.setValueAtTime(
          gainNodeRef.current.gain.value,
          audioContextRef.current.currentTime
        );
        gainNodeRef.current.gain.exponentialRampToValueAtTime(
          0.0001,
          audioContextRef.current.currentTime + 0.8
        );
        setTimeout(() => {
          oscillatorRef.current?.stop();
          oscillatorRef.current?.disconnect();
          setIsMuted(true);
        }, 800);
      } else {
        setIsMuted(true);
      }
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const scrollToOverview = (e: React.MouseEvent) => {
    e.preventDefault();
    const target = document.getElementById("studio-overview");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div id="intro-viewport" className="relative w-full h-screen overflow-hidden bg-charcoal select-none">
      {/* Background Images Crossfading Container */}
      <div className="absolute inset-0 w-full h-full">
        {SLIDES.map((slide, idx) => (
          <div
            key={slide.title}
            className={`absolute inset-0 w-full h-full transition-all duration-[1400ms] ease-out ${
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
            {/* Architectural curatorial vignette & contrast overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/30 to-charcoal/60" />
          </div>
        ))}
      </div>

      {/* Top Header Overlay Bar */}
      <div className="absolute top-0 left-0 right-0 z-30 px-6 md:px-16 pt-8 flex items-center justify-between text-canvas">
        <div className="flex items-center gap-4">
          <div className="relative h-7 w-7">
            <Image
              src="https://lh3.googleusercontent.com/aida/AEtjO1V3drCV59RrALdxPthIvo6KaytXDR8PVrkcr9XJouR8biwMJKqB6jtWuIaZ9af4w7GwF3wd9k6OATNMEMSoBUEzxMSrPxAhRhgkhkcvyJY65Wxz5ec2XwH5D2Vkia4TUajb4zDfF1B3iW05g0W-RokhXxV5YcpB2oGiCe9rDHwTMJQUdQaFbQjGrl05QdWbKOP3XhsI7hiRNwJoFjaPRTd3Jx7En6JX8QmShfwiWT9bLQ"
              alt="ArqNTH Designs Logo"
              fill
              className="object-contain invert brightness-0"
              sizes="28px"
            />
          </div>
          <span className="font-label-caps text-label-caps uppercase tracking-[0.25em] text-canvas">
            ArqNTH Designs LLP
          </span>
        </div>

        <div className="flex items-center gap-6">
          <button
            onClick={toggleAudio}
            className="flex items-center gap-2 font-label-caps text-label-caps uppercase tracking-[0.15em] text-canvas/80 hover:text-canvas transition-colors focus:outline-none cursor-pointer"
            aria-label="Toggle ambient atmospheric sound"
          >
            {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            <span className="hidden sm:inline">
              {isMuted ? "Atmosphere [Mute]" : "Atmosphere [432Hz Live]"}
            </span>
          </button>
          <span className="hidden md:inline font-label-caps text-label-caps text-canvas/50 uppercase tracking-[0.15em]">
            28.6139° N, 77.2090° E
          </span>
        </div>
      </div>

      {/* Main Center Content */}
      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center pointer-events-none">
        <span className="font-label-caps text-label-caps tracking-[0.35em] uppercase text-canvas/70 mb-4 block">
          Architectural Monograph &amp; Spatial Practice
        </span>
        <h1 className="font-headline text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal text-canvas tracking-tight max-w-5xl leading-[1.08] mb-6">
          Architecture as a Dialogue Between Light, Mass, &amp; Stillness.
        </h1>
        <div className="w-16 h-[1px] bg-canvas/40 mb-8" />
        <p className="font-body text-canvas/80 text-sm md:text-base max-w-xl font-light tracking-wide">
          Radical minimalism, monolithic thermal equilibrium, and permanent structural materials across the Indian subcontinent.
        </p>
      </div>

      {/* Bottom Bar: Slide Info, Scrub Controls & Enter Studio */}
      <div className="absolute bottom-0 left-0 right-0 z-30 px-6 md:px-16 pb-10 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 text-canvas">
        {/* Slide Counter & Location */}
        <div className="space-y-1">
          <div className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-canvas">
            {SLIDES[currentSlide].title}
          </div>
          <div className="font-label-caps text-[0.625rem] tracking-[0.15em] text-canvas/60 uppercase">
            {SLIDES[currentSlide].location}
          </div>
        </div>

        {/* Carousel Prev/Next Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrev}
            className="w-10 h-10 bg-charcoal/70 hover:bg-canvas hover:text-charcoal flex items-center justify-center transition-colors duration-200 cursor-pointer focus:outline-none"
            aria-label="Previous plate"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={handleNext}
            className="w-10 h-10 bg-charcoal/70 hover:bg-canvas hover:text-charcoal flex items-center justify-center transition-colors duration-200 cursor-pointer focus:outline-none"
            aria-label="Next plate"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Enter Studio CTA */}
        <div className="flex items-center gap-4">
          <button
            onClick={scrollToOverview}
            className="group flex items-center gap-3 px-6 py-3 bg-canvas text-charcoal hover:bg-primary-fixed transition-colors duration-200 font-label-caps text-label-caps uppercase tracking-[0.2em] cursor-pointer"
          >
            <span>ENTER STUDIO</span>
            <ArrowDown size={14} className="group-hover:translate-y-0.5 transition-transform duration-200" />
          </button>
        </div>
      </div>
    </div>
  );
}

