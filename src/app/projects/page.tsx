import { Metadata } from "next";
import Header from "@/components/layout/Header";

export const metadata: Metadata = {
  title: "Projects & Monograph Register",
  description:
    "Monographic archive of built and realized architectural works across private residential, institutional, and cultural typologies.",
};

export default function ProjectsPage() {
  return (
    <main className="w-full min-h-screen bg-white">
      {/* Pristine White Canvas with Transparent Header */}
      <Header alwaysTransparent={true} />
    </main>
  );
}
