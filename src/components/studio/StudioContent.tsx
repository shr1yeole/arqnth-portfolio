"use client";

import Image from "next/image";
import Header from "@/components/layout/Header";

export default function StudioContent() {
  return (
    <div className="relative w-full min-h-screen bg-white">
      <Header transparentInitially={true} />

      {/* Full-Screen Hero Image */}
      <section className="relative w-full h-[100dvh] overflow-hidden">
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
