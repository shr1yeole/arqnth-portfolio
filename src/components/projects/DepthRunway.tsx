"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";

interface GalleryPlate {
  url: string;
  title?: string;
  caption?: string;
  specimen_ref?: string;
}

interface DepthRunwayProps {
  plates: GalleryPlate[];
  projectTitle: string;
}

export default function DepthRunway({ plates, projectTitle }: DepthRunwayProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const currentDeltaRef = useRef(0);
  const wheelCooldownRef = useRef(false);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const totalPlates = plates.length;

  const goTo = useCallback(
    (index: number) => {
      let target = index;
      if (target < 0) target = 0;
      if (target >= totalPlates) target = totalPlates - 1;
      setCurrentIndex(target);
    },
    [totalPlates]
  );

  const nextPlate = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % totalPlates);
  }, [totalPlates]);

  const prevPlate = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + totalPlates) % totalPlates);
  }, [totalPlates]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        nextPlate();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        prevPlate();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextPlate, prevPlate]);

  // Audio atmosphere toggle
  const toggleAudio = () => {
    if (!isAudioPlaying) {
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioContextClass();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === "suspended") {
          ctx.resume();
        }

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        // 432 Hz organic drone
        osc.type = "sine";
        osc.frequency.setValueAtTime(432, ctx.currentTime);

        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.03, ctx.currentTime + 1.2);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();

        oscRef.current = osc;
        gainRef.current = gain;
        setIsAudioPlaying(true);
      } catch (err) {
        console.warn("Audio Context init error:", err);
      }
    } else {
      if (gainRef.current && audioCtxRef.current) {
        gainRef.current.gain.setValueAtTime(
          gainRef.current.gain.value,
          audioCtxRef.current.currentTime
        );
        gainRef.current.gain.exponentialRampToValueAtTime(
          0.0001,
          audioCtxRef.current.currentTime + 0.6
        );
        setTimeout(() => {
          oscRef.current?.stop();
          oscRef.current?.disconnect();
          setIsAudioPlaying(false);
        }, 600);
      } else {
        setIsAudioPlaying(false);
      }
    }
  };

  // Drag and touch gestures
  const handleTouchStart = (e: React.TouchEvent) => {
    isDraggingRef.current = true;
    startXRef.current = e.touches[0].clientX;
    currentDeltaRef.current = 0;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDraggingRef.current) return;
    currentDeltaRef.current = e.touches[0].clientX - startXRef.current;
  };

  const handleTouchEnd = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (currentDeltaRef.current < -45) {
      nextPlate();
    } else if (currentDeltaRef.current > 45) {
      prevPlate();
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    isDraggingRef.current = true;
    startXRef.current = e.clientX;
    currentDeltaRef.current = 0;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    currentDeltaRef.current = e.clientX - startXRef.current;
  };

  const handleMouseUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    if (currentDeltaRef.current < -50) {
      nextPlate();
    } else if (currentDeltaRef.current > 50) {
      prevPlate();
    }
  };

  // Wheel navigation
  const handleWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) || Math.abs(e.deltaY) > 25) {
      if (wheelCooldownRef.current) return;
      wheelCooldownRef.current = true;
      if (e.deltaY > 0 || e.deltaX > 0) {
        nextPlate();
      } else {
        prevPlate();
      }
      setTimeout(() => {
        wheelCooldownRef.current = false;
      }, 400);
    }
  };

  const activePlate = plates[currentIndex] || plates[0];
  const progressPercent = totalPlates > 0 ? ((currentIndex + 1) / totalPlates) * 100 : 0;

  return (
    <div
      ref={containerRef}
      onWheel={handleWheel}
      className="relative w-full bg-charcoal text-canvas overflow-hidden py-8 sm:py-10 md:py-14 select-none"
    >
      {/* Top Controls: Audio Atmosphere & Plate Coordinates */}
      <div className="w-full px-4 sm:px-6 md:px-16 flex items-center justify-between mb-4 sm:mb-6">
        <button
          onClick={toggleAudio}
          className="flex items-center gap-2 font-label-caps text-label-caps uppercase tracking-[0.18em] text-canvas/75 hover:text-canvas transition-colors focus:outline-none cursor-pointer"
          aria-label="Toggle Atmosphere Audio"
        >
          {isAudioPlaying ? <Volume2 size={15} /> : <VolumeX size={15} />}
          <span>
            {isAudioPlaying
              ? "Atmosphere: Arid Courtyard Wind [Live 432Hz]"
              : "Atmosphere: Arid Courtyard Wind [Mute]"}
          </span>
        </button>

        <div className="flex items-center gap-4 text-canvas/60 font-label-caps text-label-caps uppercase tracking-widest">
          <span className="hidden sm:inline">PERSPECTIVE RUNWAY ENGINE</span>
          <span>{projectTitle}</span>
        </div>
      </div>

      {/* 3D Perspective Runway Stage */}
      <div
        ref={stageRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        className="perspective-stage relative w-full h-[250px] sm:h-[420px] md:h-[580px] flex items-center justify-center cursor-grab active:cursor-grabbing overflow-hidden"
      >
        {plates.map((plate, idx) => {
          const delta = idx - currentIndex;

          let transform = "";
          let opacity = 0;
          let zIndex = 5;
          let filter = "blur(4px)";
          let pointerEvents: "auto" | "none" = "none";

          if (delta === 0) {
            // ACTIVE FOCUS
            transform = "translateX(0px) translateZ(0px) rotateY(0deg) scale(1)";
            opacity = 1;
            zIndex = 30;
            filter = "blur(0px)";
            pointerEvents = "auto";
          } else if (delta > 0) {
            // RECEDING PLANES
            const xShift = delta * 180 + Math.pow(delta, 1.3) * 60;
            const zShift = -delta * 220;
            const yRot = -Math.min(delta * 4, 16);
            const scale = Math.max(1 - delta * 0.16, 0.35);
            opacity = Math.max(0.9 - delta * 0.22, 0.08);
            const blur = Math.min((delta - 1) * 2.5, 8);

            transform = `translateX(${xShift}px) translateZ(${zShift}px) rotateY(${yRot}deg) scale(${scale})`;
            zIndex = 30 - delta;
            filter = `blur(${blur}px)`;
            pointerEvents = "auto";
          } else {
            // DISMISSED TO LEFT
            const xShift = delta * 260;
            const zShift = delta * 120;
            const yRot = Math.abs(delta) * 8;
            const scale = Math.max(1 + delta * 0.1, 0.6);

            transform = `translateX(${xShift}px) translateZ(${zShift}px) rotateY(${yRot}deg) scale(${scale})`;
            opacity = 0;
            zIndex = 5;
            filter = "blur(4px)";
            pointerEvents = "none";
          }

          return (
            <div
              key={plate.url + idx}
              onClick={() => {
                if (delta !== 0) goTo(idx);
              }}
              style={{
                transform,
                opacity,
                zIndex,
                filter,
                pointerEvents,
              }}
              className="depth-card absolute w-[86vw] sm:w-[70vw] md:w-[860px] aspect-[16/10] bg-surface-container-highest shadow-2xl overflow-hidden border border-border-hairline/20"
            >
              <Image
                src={plate.url}
                alt={plate.title || `${projectTitle} plate 0${idx + 1}`}
                fill
                priority={idx === 0}
                className="object-cover"
                sizes="(max-width: 768px) 90vw, 860px"
              />
              <div className="absolute top-4 left-4 font-label-caps text-[0.625rem] bg-charcoal/80 text-canvas px-2.5 py-1 tracking-widest uppercase">
                {plate.specimen_ref || `PLATE 0${idx + 1}`}
              </div>
            </div>
          );
        })}
      </div>

      {/* Runway Navigation Bar: Caption, Counter & Scrub Bar */}
      <div className="w-full px-4 sm:px-6 md:px-16 mt-5 sm:mt-8">
        {/* Caption & Counter Row */}
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-4 pb-4 border-b border-border-hairline/30">
          <div>
            <h4 className="font-headline text-lg sm:text-xl text-canvas">
              {activePlate.title || `Monographic Plate 0${currentIndex + 1}`}
            </h4>
            <p className="font-body text-xs text-canvas/70 font-light mt-1">
              {activePlate.caption || "Spatial documentation photographed on location."}
            </p>
          </div>

          <div className="flex items-center gap-6">
            {/* Plate Counter */}
            <div className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-canvas">
              <span className="text-canvas font-medium">0{currentIndex + 1}</span>
              <span className="text-canvas/40 mx-1">/</span>
              <span className="text-canvas/60">0{totalPlates}</span>
            </div>

            {/* Prev / Next Buttons */}
            <div className="flex items-center gap-1">
              <button
                onClick={prevPlate}
                className="w-9 h-9 bg-canvas/10 hover:bg-canvas hover:text-charcoal flex items-center justify-center transition-colors focus:outline-none cursor-pointer"
                aria-label="Previous image plate"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={nextPlate}
                className="w-9 h-9 bg-canvas/10 hover:bg-canvas hover:text-charcoal flex items-center justify-center transition-colors focus:outline-none cursor-pointer"
                aria-label="Next image plate"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Progress Bar Indicator */}
        <div className="w-full h-[2px] bg-canvas/10 mt-4 overflow-hidden">
          <div
            className="h-full bg-canvas transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
}

