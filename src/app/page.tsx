import { Metadata } from "next";
import HomeExperience from "@/components/home/HomeExperience";

export const metadata: Metadata = {
  title: "Architecture as a Dialogue Between Light, Mass, & Stillness",
  description:
    "An architectural monograph practice cultivating radical spatial discipline, monolithic thermal mass, and timeless modern silence across the Indian subcontinent.",
};

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-background">
      <HomeExperience />
    </main>
  );
}
