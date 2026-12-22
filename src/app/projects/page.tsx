import { Metadata } from "next";
import Header from "@/components/layout/Header";
import AsymmetricalProjectsGrid from "@/components/projects/AsymmetricalProjectsGrid";

export const metadata: Metadata = {
  title: "Projects & Monograph Register | ArqNTH Designs",
  description:
    "Curated monographic archive of built and realized architectural works across private residential, institutional, and cultural typologies.",
};

export default function ProjectsPage() {
  return (
    <main className="relative w-full min-h-screen bg-white">
      {/* Transparent Header */}
      <Header alwaysTransparent={true} />

      {/* HCP-Inspired Asymmetrical Project Showcase Grid */}
      <AsymmetricalProjectsGrid />
    </main>
  );
}
