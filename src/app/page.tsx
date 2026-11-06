import { Metadata } from "next";
import SplashScreen from "@/components/home/SplashScreen";

export const metadata: Metadata = {
  title: "ArqNTH Designs LLP — Architecture as a Dialogue Between Light, Mass, & Stillness",
  description:
    "An architectural monograph practice cultivating radical spatial discipline, monolithic thermal mass, and timeless modern silence across the Indian subcontinent.",
};

export default function Home() {
  return (
    <main className="w-full h-screen overflow-hidden bg-charcoal">
      <SplashScreen />
    </main>
  );
}
