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
    <main className="w-full h-screen overflow-hidden bg-white flex flex-col justify-end pb-8 md:pb-12">
      {/* Pristine Header with Active NEWS Label */}
      <Header alwaysTransparent={true} />

      {/* Horizontal Scroll Track of Tall Vertical Cards (5 Visible at a time) */}
      <HorizontalNewsReel />
    </main>
  );
}
