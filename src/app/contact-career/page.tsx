import { Metadata } from "next";
import Header from "@/components/layout/Header";
import ContactContent from "@/components/contact/ContactContent";

export const metadata: Metadata = {
  title: "Contact + Career | ArqNTH Designs",
  description:
    "Connect with ArqNTH Designs LLP in Pune. Project inquiries, founder contact, and career collaborations.",
};

export default function ContactCareerPage() {
  return (
    <main className="relative w-full min-h-screen bg-white">
      {/* Pristine Header with Active CONTACT + CAREER Label */}
      <Header transparentInitially={true} />

      {/* Structured Editorial Contact & Career Dossier with Subtle Reveal Animation */}
      <ContactContent />
    </main>
  );
}
