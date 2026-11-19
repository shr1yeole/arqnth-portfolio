"use client";

import Image from "next/image";
import Header from "@/components/layout/Header";

export default function StudioContent() {
  return (
    <div className="relative w-full min-h-screen bg-white flex flex-col justify-center items-center overflow-hidden select-none">
      {/* 1. Transparent Header Fixed at Top */}
      <Header alwaysTransparent={true} />

      {/* 2. Middle of the Screen: Portrait with Rounded Corners & Feathered Borders */}
      <div className="flex-1 w-full min-h-screen flex items-center justify-center px-6 py-12 pt-28 md:pt-32">
        <div className="relative w-full max-w-[320px] sm:max-w-[400px] md:max-w-[460px] lg:max-w-[500px] aspect-[902/1024] flex items-center justify-center">
          <Image
            src="/images/founder-feathered.png"
            alt="Studio Portrait"
            fill
            priority
            className="object-contain filter drop-shadow-[0_25px_60px_rgba(0,0,0,0.08)] transition-transform duration-700 hover:scale-[1.02]"
            sizes="(max-width: 640px) 320px, (max-width: 768px) 400px, 500px"
          />
        </div>
      </div>
    </div>
  );
}
