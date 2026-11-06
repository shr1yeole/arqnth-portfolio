import Link from "next/link";
import Image from "next/image";
import SplashScreen from "@/components/home/SplashScreen";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { ArrowUpRight, ArrowUp } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Header over page */}
      <Header transparentInitially={true} />

      {/* Opening Splash Experience (Phase 5) */}
      <SplashScreen />

      {/* Curatorial Philosophy Section (Phase 5 & Stitch #studio-overview) */}
      <section id="studio-overview" className="relative w-full bg-background">
        <div className="w-full border-t border-border-hairline" />
        <div className="max-w-7xl mx-auto px-6 md:px-16 py-28 md:py-36">
          {/* Section Metadata Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div>
              <span className="font-label-caps text-label-caps tracking-[0.3em] uppercase text-muted block mb-3">
                01 / Curatorial Philosophy
              </span>
              <h2 className="font-headline text-3xl md:text-5xl tracking-tight text-on-surface">
                Form, Light, &amp; Material Gravity
              </h2>
            </div>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-md font-light">
              A physical practice disciplined by site climate, honest casting, and thermal equilibrium inspired by Indian modernist masteries.
            </p>
          </div>

          {/* Curatorial Gallery Triptych */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Entry 01 */}
            <Link href="/projects/the-monolith-house" className="flex flex-col group cursor-pointer">
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-surface-container">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfvnQUL7HBcHPnjQzFFQRGw-3m5O_ZmT1DH4z_NDOdL5kWB3v4dcCBVuxnHvar09yk56BFCrbZ2MapYzhSfeR3lIZ6WDQ644x4ufwGwlEOd1b3jwQj1YYJ-StPIMWRDNBItfwHqQE1K4HQtL2bTNeYc3unBKrN4oO6SnRS2pU1jNo0oT6aW9l4esPChF17QWsDn-P1B17YAtOj_3ILEje9CAj2yFan1I14WBArSd_h"
                  alt="The Monolith House architectural portico with geometric steps"
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute top-4 left-4 bg-charcoal text-canvas font-label-caps text-[0.625rem] px-2 py-1 tracking-widest uppercase">
                  Project 01
                </div>
              </div>
              <div className="pt-6 flex justify-between items-start">
                <div>
                  <h3 className="font-headline text-xl text-on-surface group-hover:text-muted transition-colors">
                    The Monolith House
                  </h3>
                  <p className="font-label-caps text-label-caps tracking-[0.15em] text-muted uppercase mt-1">
                    Residential • Delhi
                  </p>
                </div>
                <span className="font-label-caps text-label-caps text-muted">2022</span>
              </div>
            </Link>

            {/* Entry 02 */}
            <Link href="/projects/vayu-pavilion" className="flex flex-col group cursor-pointer md:mt-12">
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-surface-container">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCJcEDsDNrhWBhqXhk8XngwjCgL1r0rYu_4Zkk6e3WR7NaR3DHsEhR-nNYsu0PkxVhRW0sVBzr1Cs4xA5FJiM_SJxcgLxisbTPSOsgdCEsSBMFOHzEesHOb1x9zV98YpRfXkkUOuQ1K8TYywmZz92Fcxn0XUeGUeZB3nCvNG-blcfYjlwGZrBByFc2QQXOKBFCvPxYTWq0O82aODPgImNffS4Vh8exyVafISL7QEsTQ"
                  alt="Ochre Earth Pavilion with overhead circular skylight"
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute top-4 left-4 bg-charcoal text-canvas font-label-caps text-[0.625rem] px-2 py-1 tracking-widest uppercase">
                  Project 02
                </div>
              </div>
              <div className="pt-6 flex justify-between items-start">
                <div>
                  <h3 className="font-headline text-xl text-on-surface group-hover:text-muted transition-colors">
                    Vayu Pavilion
                  </h3>
                  <p className="font-label-caps text-label-caps tracking-[0.15em] text-muted uppercase mt-1">
                    Cultural • Jaipur
                  </p>
                </div>
                <span className="font-label-caps text-label-caps text-muted">2023</span>
              </div>
            </Link>

            {/* Entry 03 */}
            <Link href="/projects/the-khadki-house" className="flex flex-col group cursor-pointer md:-mt-6">
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-surface-container">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEjOWJK37BYf4MpXOy9g49qLbmvff1bMr3GrAkg6FUMuzjsy4rTm_Nf_N3tkzJQWL7spHIVVLbBOC8f4yOxYdG4qIcylkHeAHnc2g6vWQqsFevKuyTCtU7-fKpDnn7gQHeKxfcxd4Hg3i3UgFqsLjfwXViallIiw2dhEND0KtUZH2u-ViqHpFPx8-BMUL1MX9GVFQy0xUOLF-E2Bc7Rw4QTuOErP7Go-0Z97STpsNN"
                  alt="Sunken brick vaulted studio courtyard with stepped water tank"
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute top-4 left-4 bg-charcoal text-canvas font-label-caps text-[0.625rem] px-2 py-1 tracking-widest uppercase">
                  Project 03
                </div>
              </div>
              <div className="pt-6 flex justify-between items-start">
                <div>
                  <h3 className="font-headline text-xl text-on-surface group-hover:text-muted transition-colors">
                    The Khadki House
                  </h3>
                  <p className="font-label-caps text-label-caps tracking-[0.15em] text-muted uppercase mt-1">
                    Residential • Pune
                  </p>
                </div>
                <span className="font-label-caps text-label-caps text-muted">2023</span>
              </div>
            </Link>
          </div>

          {/* Quick Action to Enter Studio */}
          <div className="mt-20 flex justify-center">
            <Link
              href="/studio"
              className="inline-flex items-center gap-3 px-8 py-4 bg-charcoal text-canvas hover:bg-graphite transition-colors duration-200 font-label-caps text-label-caps uppercase tracking-[0.2em]"
            >
              <span>Explore Complete Studio Monograph</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* Footnote & Inquiries */}
          <div className="mt-24 pt-12 border-t border-border-hairline flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="flex flex-col">
              <span className="font-label-caps text-label-caps tracking-[0.25em] text-muted uppercase">
                Inquiries &amp; Private Viewings
              </span>
              <a
                href="mailto:studio@arqnth-designs.com"
                className="font-headline text-lg text-on-surface hover:text-muted transition-colors mt-1"
              >
                studio@arqnth-designs.com
              </a>
            </div>
            <div className="flex items-center gap-8">
              <a
                href="#intro-viewport"
                className="inline-flex items-center gap-2 font-label-caps text-label-caps tracking-[0.25em] text-on-surface hover:text-muted uppercase transition-colors"
              >
                <ArrowUp size={14} />
                <span>Return To Prologue</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}

