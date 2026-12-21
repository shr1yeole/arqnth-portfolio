"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import ArqnthLogo from "@/components/ui/ArqnthLogo";

interface HeaderProps {
  transparentInitially?: boolean;
  alwaysTransparent?: boolean;
}

export default function Header({
  transparentInitially = true,
  alwaysTransparent = false,
}: HeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;

      if (alwaysTransparent) {
        setScrolled(false);
      } else if (!transparentInitially) {
        setScrolled(true);
      } else {
        setScrolled(currentY > 40);
      }

      if (currentY <= 40) {
        setHidden(false);
      } else if (currentY > lastScrollYRef.current + 6) {
        setHidden(true);
      } else if (currentY < lastScrollYRef.current - 6) {
        setHidden(false);
      }

      lastScrollYRef.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [transparentInitially, alwaysTransparent]);

  const navLinks = [
    { name: "STUDIO", href: "/studio" },
    { name: "PROJECTS", href: "/projects" },
    { name: "CONTACT + CAREER", href: "/contact-career" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${
          hidden && !drawerOpen ? "-translate-y-full" : "translate-y-0"
        } ${
          scrolled && !alwaysTransparent
            ? "bg-background/95 backdrop-blur-sm border-b border-border-hairline shadow-none"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="min-h-[64px] sm:min-h-[80px] md:min-h-[112px] py-1.5 sm:py-2.5 md:py-3 w-full px-4 sm:px-6 md:px-16 flex items-center justify-between">
          {/* Studio Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center group py-0.5 sm:py-1" aria-label="Home">
              <ArqnthLogo className="h-10 sm:h-14 md:h-24 lg:h-28 w-auto" />
            </Link>
          </div>

          {/* Drawer Toggle Button (All Screen Sizes) */}
          <button
            type="button"
            onClick={() => setDrawerOpen(!drawerOpen)}
            className="p-2 text-on-surface hover:text-black focus:outline-none z-50 cursor-pointer transition-colors"
            aria-label="Toggle navigation drawer"
            aria-expanded={drawerOpen}
          >
            {drawerOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </header>

      {/* Slide-Over Navigation Drawer (All Screen Sizes) */}
      {drawerOpen && (
        <div className="fixed inset-0 z-40 flex justify-end animate-in fade-in duration-200">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/25 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />

          {/* Drawer Panel */}
          <aside className="relative z-10 w-full max-w-md h-full bg-white border-l border-border-hairline flex flex-col justify-between px-6 sm:px-10 pt-28 sm:pt-32 pb-10 overflow-y-auto shadow-2xl">
            <div className="space-y-6 pt-4">
              <span className="font-label-caps italic text-label-caps uppercase tracking-[0.2em] text-muted block">
                Navigation
              </span>
              <nav className="flex flex-col space-y-5">
                {navLinks.map((link, idx) => {
                  const isActive =
                    pathname === link.href ||
                    (link.href !== "/" && pathname?.startsWith(link.href));

                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setDrawerOpen(false)}
                      className="group flex items-baseline justify-between py-2.5 border-b border-border-hairline"
                    >
                      <span
                        className={`font-headline text-2xl sm:text-3xl transition-colors relative inline-block ${
                          isActive
                            ? "text-black font-bold"
                            : "text-neutral-600 font-bold group-hover:text-black"
                        }`}
                      >
                        {link.name}
                      </span>
                      <span className="font-label-caps text-label-caps text-muted">
                        0{idx + 1}
                      </span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="pt-6 border-t border-border-hairline space-y-3">
              <div className="flex justify-between items-center text-muted font-label-caps text-label-caps tracking-[0.15em] uppercase">
                <span>Pune Atelier</span>
                <span>18.5724° N, 73.7749° E</span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

