import { Metadata } from "next";
import StudioContent from "@/components/studio/StudioContent";
import { getPublishedStudioImages, getPublishedStudioInfo } from "@/lib/supabase/db";

export const metadata: Metadata = {
  title: "Studio — Architectural Practice & Spatial Monograph",
  description:
    "An architectural monograph practice cultivating radical spatial discipline, monolithic thermal mass, and timeless modern silence across the Indian subcontinent.",
};

export const dynamic = "force-dynamic";

export default async function StudioPage() {
  const [studioImages, studioInfo] = await Promise.all([
    getPublishedStudioImages(),
    getPublishedStudioInfo(),
  ]);

  return (
    <main className="w-full min-h-screen bg-white">
      <StudioContent studioImages={studioImages} studioInfo={studioInfo} />
    </main>
  );
}
