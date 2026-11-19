import { Metadata } from "next";
import StudioContent from "@/components/studio/StudioContent";

export const metadata: Metadata = {
  title: "Studio — Architectural Practice & Spatial Monograph",
  description:
    "An architectural monograph practice cultivating radical spatial discipline, monolithic thermal mass, and timeless modern silence across the Indian subcontinent.",
};

export default function StudioPage() {
  return (
    <main className="w-full min-h-screen bg-white">
      <StudioContent />
    </main>
  );
}
