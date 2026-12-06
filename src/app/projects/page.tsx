import { Metadata } from "next";
import Header from "@/components/layout/Header";
import HorizontalProjectsGallery from "@/components/projects/HorizontalProjectsGallery";

export const metadata: Metadata = {
  title: "Projects & Monograph Register | ArqNTH Designs",
  description:
    "Curated monographic archive of built and realized architectural works across private residential, institutional, and cultural typologies.",
};

export default function ProjectsPage() {
  return (
    <main className="relative w-full h-[100dvh] overflow-hidden bg-black">
      {/* Transparent Header with Active PROJECTS Label */}
      <Header alwaysTransparent={true} />

      {/* Cinematic Horizontal Scrolling Cards Showcase with Expanding Zoom */}
      <HorizontalProjectsGallery />
    </main>
  );
}
