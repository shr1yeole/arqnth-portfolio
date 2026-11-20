import { Metadata } from "next";
import Header from "@/components/layout/Header";

export const metadata: Metadata = {
  title: "Contact + Career | ArqNTH Designs",
  description:
    "Atelier communications, private residential commissions, cultural institutions, and speculative studio applications.",
};

export default function ContactCareerPage() {
  return (
    <main className="relative w-full h-screen overflow-hidden bg-white">
      {/* Pristine Header with Active CONTACT + CAREER Label */}
      <Header alwaysTransparent={true} />
    </main>
  );
}
