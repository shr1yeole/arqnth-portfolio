import { Metadata } from "next";
import HomeExperience from "@/components/home/HomeExperience";
import { getTeam } from "@/lib/supabase/db";

export const metadata: Metadata = {
  title: "Architecture as a Dialogue Between Light, Mass, & Stillness",
  description:
    "An architectural monograph practice cultivating radical spatial discipline, monolithic thermal mass, and timeless modern silence across the Indian subcontinent.",
};

export default async function Home() {
  const team = await getTeam();

  return (
    <main className="w-full min-h-screen bg-background">
      <HomeExperience initialTeam={team} />
    </main>
  );
}
