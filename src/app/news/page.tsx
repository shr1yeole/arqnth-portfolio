import { Metadata } from "next";
import Header from "@/components/layout/Header";
import HorizontalNewsReel from "@/components/news/HorizontalNewsReel";

export const metadata: Metadata = {
  title: "News & Chronicles | ArqNTH Designs",
  description:
    "Curated architectural dispatches, peer-reviewed monographs, international press features, and competition awards.",
};

export default function NewsPage() {
  return (
    <main className="relative w-full h-[100dvh] overflow-hidden bg-white flex flex-col justify-between pt-28 sm:pt-32 md:pt-40 lg:pt-44 pb-3 sm:pb-4">
      {/* Pristine Header with Active NEWS Label */}
      <Header alwaysTransparent={true} />

      {/* 3D Curved Horizontal News Reel with Bounded Scroll & Centered Info */}
      <div className="w-full flex-1 flex flex-col items-center justify-center min-h-0 overflow-visible">
        <HorizontalNewsReel />
      </div>
    </main>
  );
}
