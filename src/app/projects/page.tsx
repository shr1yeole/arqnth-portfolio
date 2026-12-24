import { Metadata } from "next";
import Header from "@/components/layout/Header";
import AsymmetricalProjectsGrid from "@/components/projects/AsymmetricalProjectsGrid";
import { getProjects } from "@/lib/supabase/db";

export const metadata: Metadata = {
  title: "Projects & Monograph Register | ArqNTH Designs",
  description:
    "Curated monographic archive of built and realized architectural works across private residential, institutional, and cultural typologies.",
};

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <main className="relative w-full min-h-screen bg-white">
      {/* Transparent Header */}
      <Header alwaysTransparent={true} />

      {/* HCP-Inspired Asymmetrical Project Showcase Grid */}
      <AsymmetricalProjectsGrid projects={projects} />
    </main>
  );
}
