"use client";

import Image from "next/image";
import Header from "@/components/layout/Header";

export default function StudioContent() {
  return (
    <div className="relative w-full h-[100dvh] flex flex-col bg-white overflow-hidden">
      <Header transparentInitially={true} />

      {/* Header Spacer so Hero Image starts cleanly below the Header */}
      <div className="h-[76px] sm:h-[100px] md:h-[136px] shrink-0" aria-hidden="true" />

      {/* Hero Image filling remaining screen below Header */}
      <section className="relative w-full flex-1 overflow-hidden">
        <Image
          src="/images/arqnth-render-1.jpg"
          alt="ArqNTH Designs — Studio Architecture"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </section>
    </div>
  );
}
