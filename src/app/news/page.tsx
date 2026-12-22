import { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/layout/Header";

export const metadata: Metadata = {
  title: "News (Archived) | ArqNTH Designs",
  description: "News & Chronicles section is currently archived.",
};

export default function NewsPage() {
  return (
    <main className="relative w-full min-h-screen bg-white flex flex-col justify-center items-center px-6 pt-24 sm:pt-28 md:pt-36 pb-16 text-center">
      <Header transparentInitially={true} />

      <div className="max-w-lg space-y-4">
        <span className="font-mono italic text-xs uppercase tracking-[0.22em] text-neutral-500 block">
          Archived Section
        </span>
        <h1 className="font-headline text-3xl sm:text-4xl font-bold text-charcoal tracking-tight">
          News &amp; Chronicles
        </h1>
        <p className="font-body text-sm sm:text-base text-neutral-600 font-normal leading-relaxed">
          This section is currently archived. Explore our studio practice or ongoing architectural works below.
        </p>
        <div className="pt-4 flex items-center justify-center gap-4">
          <Link
            href="/studio"
            className="px-6 py-2.5 bg-charcoal text-white text-xs font-semibold uppercase tracking-[0.18em] hover:bg-neutral-800 transition-colors"
          >
            Studio
          </Link>
          <Link
            href="/projects"
            className="px-6 py-2.5 border border-neutral-300 text-charcoal text-xs font-semibold uppercase tracking-[0.18em] hover:border-black transition-colors"
          >
            Projects
          </Link>
        </div>
      </div>
    </main>
  );
}
