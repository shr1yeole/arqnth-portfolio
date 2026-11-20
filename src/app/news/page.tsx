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
    <main className="w-full min-h-screen bg-white flex flex-col justify-between pt-28 md:pt-32 pb-10">
      {/* Pristine Header with Active NEWS Label */}
      <Header alwaysTransparent={true} />

      {/* 5-Card Horizontal Scroll Reel with 10 Vertical News Cards and External Redirects */}
      <HorizontalNewsReel />
    </main>
  );
}
