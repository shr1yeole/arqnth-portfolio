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
    <main className="w-full h-screen overflow-hidden bg-white flex flex-col justify-between pt-24 md:pt-28 pb-4 sm:pb-6">
      {/* Pristine Header with Active NEWS Label */}
      <Header alwaysTransparent={true} />

      {/* 3D Curved Horizontal News Reel with Bounded Scroll & Centered Info */}
      <HorizontalNewsReel />
    </main>
  );
}
