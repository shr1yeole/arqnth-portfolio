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
    <main className="relative w-full h-screen overflow-hidden bg-white flex flex-col justify-center items-center">
      {/* Pristine Header with Active NEWS Label */}
      <Header alwaysTransparent={true} />

      {/* 3D Curved Horizontal News Reel with Bounded Scroll & Centered Info */}
      <div className="w-full flex-1 flex flex-col items-center justify-center pt-20 md:pt-24 pb-4 sm:pb-6 overflow-hidden">
        <HorizontalNewsReel />
      </div>
    </main>
  );
}
