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
    <main className="w-full min-h-screen bg-white px-6 md:px-12 lg:px-16 pt-32 md:pt-36 pb-24">
      {/* Pristine Header with Active NEWS Label */}
      <Header alwaysTransparent={true} />

      {/* Vertical News Cards Grid (5-Columns on Desktop, Vertically Bigger, No Horizontal Scroll) */}
      <HorizontalNewsReel />
    </main>
  );
}
