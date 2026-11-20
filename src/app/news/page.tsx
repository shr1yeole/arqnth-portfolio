import { Metadata } from "next";
import Header from "@/components/layout/Header";

export const metadata: Metadata = {
  title: "News & Chronicles | ArqNTH Designs",
  description:
    "Archival dispatches, critical monographs, biennale essays, and construction chronicles.",
};

export default function NewsPage() {
  return (
    <main className="w-full min-h-screen bg-white">
      {/* Pristine White Canvas with Header */}
      <Header alwaysTransparent={true} />
    </main>
  );
}
