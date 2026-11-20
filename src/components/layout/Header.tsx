"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { User, Menu, X, ArrowUpRight } from "lucide-react";
import ArqnthLogo from "@/components/ui/ArqnthLogo";

interface HeaderProps {
  transparentInitially?: boolean;
  alwaysTransparent?: boolean;
}

export default function Header({
  transparentInitially = false,
  alwaysTransparent = false,
}: HeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(!transparentInitially && !alwaysTransparent);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (alwaysTransparent) {
      setScrolled(false);
      return;
    }

    if (!transparentInitially) {
      setScrolled(true);
      return;
    }

    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [transparentInitially, alwaysTransparent]);

  const navLinks = [
    { name: "STUDIO", href: "/studio" },
    { name: "PROJECTS", href: "/projects" },
    { name: "NEWS", href: "/news" },
    { name: "CONTACT + CAREER", href: "/contact-career" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 w-full z-40 transition-all duration-300 ${
          scrolled && !alwaysTransparent
            ? "bg-background/95 backdrop-blur-sm border-b border-border-hairline shadow-none"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        {/* Ultra-smooth feathered white gradient for Projects page */}
        {pathname === "/projects" && (
          <div
            className="absolute inset-0 -bottom-10 md:-bottom-16 pointer-events-none -z-10"
            style={{
              background:
                "linear-gradient(to bottom, rgba(255, 255, 255, 0.96) 0%, rgba(255, 255, 255, 0.90) 22%, rgba(255, 255, 255, 0.76) 42%, rgba(255, 255, 255, 0.54) 60%, rgba(255, 255, 255, 0.32) 75%, rgba(255, 255, 255, 0.14) 87%, rgba(255, 255, 255, 0.03) 95%, rgba(255, 255, 255, 0) 100%)",
            }}
          />
        )}
        <div className="min-h-[96px] md:min-h-[112px] py-3 w-full px-6 md:px-16 flex items-center justify-between">
          {/* Studio Logo Only */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center group py-1" aria-label="Home">
              <ArqnthLogo className="h-24 md:h-28 w-auto" />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="flex items-center gap-8 lg:gap-12">
            <nav className="hidden md:flex items-center gap-8 lg:gap-12">
              {navLinks.map((link) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== "/" && pathname?.startsWith(link.href));

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`relative py-1 font-body text-lg md:text-xl uppercase tracking-[0.14em] font-medium transition-colors duration-300 ${
                      isActive
                        ? "text-black font-semibold"
                        : "text-neutral-500 hover:text-black"
                    }`}
                  >
                    <span>{link.name}</span>
                    {/* Smooth animated underline */}
                    <span
                      className={`absolute left-0 -bottom-0.5 h-[2px] bg-black transition-all duration-300 ease-out ${
                        isActive ? "w-full opacity-100" : "w-0 opacity-0"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Admin Access Button */}
            <Link
              href="/admin"
              title="Studio Admin Portal"
              aria-label="Admin Portal"
              className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white hover:bg-graphite transition-colors duration-200"
            >
              <User size={18} />
            </Link>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-on-surface focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background flex flex-col justify-between px-6 pt-28 pb-12 md:hidden animate-in fade-in duration-200">
          <div className="space-y-8">
            <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-muted block">
              Monograph Navigation Index
            </span>
            <nav className="flex flex-col space-y-6">
              {navLinks.map((link, idx) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== "/" && pathname?.startsWith(link.href));

                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="group flex items-baseline justify-between py-2 border-b border-border-hairline"
                  >
                    <span
                      className={`font-headline text-3xl font-normal transition-colors relative inline-block ${
                        isActive
                          ? "text-black font-medium underline underline-offset-8 decoration-2 decoration-black"
                          : "text-on-surface group-hover:text-graphite"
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

          <div className="pt-8 border-t border-border-hairline space-y-4">
            <div className="flex justify-between items-center text-muted font-label-caps text-label-caps tracking-[0.15em] uppercase">
              <span>New Delhi Atelier</span>
              <span>28.6139° N, 77.2090° E</span>
            </div>
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center gap-2 font-label-caps text-label-caps uppercase tracking-widest text-primary pt-2"
            >
              <span>Atelier Management Login</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      )}
    </>
  );
}

