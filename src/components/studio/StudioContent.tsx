"use client";

import Image from "next/image";
import Header from "@/components/layout/Header";

export default function StudioContent() {
  return (
    <div className="relative w-full min-h-screen bg-white flex flex-col justify-center items-center overflow-hidden select-none">
      {/* 1. Transparent Header Fixed at Top */}
      <Header alwaysTransparent={true} />

      {/* 2. Middle of the Screen: Portrait with Rounded Corners & Feathered Borders (Halved Size) */}
      <div className="flex-1 w-full min-h-screen flex items-center justify-center px-6 py-12 pt-28 md:pt-32">
        <div className="relative w-full max-w-[160px] sm:max-w-[200px] md:max-w-[230px] lg:max-w-[250px] aspect-[902/1024] flex items-center justify-center">
          <Image
            src="/images/founder-feathered.png"
            alt="Studio Portrait"
            fill
            priority
            className="object-contain filter drop-shadow-[0_15px_35px_rgba(0,0,0,0.06)] transition-transform duration-700 hover:scale-[1.02]"
            sizes="(max-width: 640px) 160px, (max-width: 768px) 200px, 250px"
          />
        </div>
      </div>
    </div>
  );
}
