import { Metadata } from "next";
import HomeExperience from "@/components/home/HomeExperience";
import { getPublishedStudioImages, getPublishedStudioInfo } from "@/lib/supabase/db";

export const metadata: Metadata = {
  title: "Architecture as a Dialogue Between Light, Mass, & Stillness",
  description:
    "An architectural monograph practice cultivating radical spatial discipline, monolithic thermal mass, and timeless modern silence across the Indian subcontinent.",
};

export const dynamic = "force-dynamic";

export default async function Home() {
  const [studioImages, studioInfo] = await Promise.all([
    getPublishedStudioImages(),
    getPublishedStudioInfo(),
  ]);

  return (
    <main className="w-full min-h-screen bg-white">
      <HomeExperience studioImages={studioImages} studioInfo={studioInfo} />
    </main>
  );
}
