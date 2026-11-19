import { Metadata } from "next";
import { getTeam } from "@/lib/supabase/db";
import StudioContent from "@/components/studio/StudioContent";

export const metadata: Metadata = {
  title: "Studio — Architectural Practice & Spatial Monograph",
  description:
    "An architectural monograph practice cultivating radical spatial discipline, monolithic thermal mass, and timeless modern silence across the Indian subcontinent.",
};

export default async function StudioPage() {
  const team = await getTeam();

  return (
    <main className="min-h-screen bg-background">
      <StudioContent team={team} />
    </main>
  );
}
