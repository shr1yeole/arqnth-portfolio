"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { User, Menu, X, ArrowUpRight } from "lucide-react";

interface HeaderProps {
  transparentInitially?: boolean;
}

export default function Header({ transparentInitially = false }: HeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(!transparentInitially);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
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
  }, [transparentInitially]);

  const navLinks = [
    { name: "STUDIO", href: "/studio" },
    { name: "PROJECTS", href: "/projects" },
    { name: "NEWS", href: "/news" },
    { name: "CONTACT + CAREER", href: "/contact-career" },
  ];

  const isActive = (href: string) => {
    if (href === "/projects") return pathname.startsWith("/projects");
    if (href === "/news") return pathname.startsWith("/news");
    return pathname === href;
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background/95 backdrop-blur-sm border-b border-border-hairline shadow-none"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="h-20 w-full px-6 md:px-16 flex items-center justify-between">
          {/* Logo & Studio Name */}
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-4 group">
              <div className="relative h-7 w-7 flex-shrink-0">
                <Image
                  src="https://lh3.googleusercontent.com/aida/AEtjO1V3drCV59RrALdxPthIvo6KaytXDR8PVrkcr9XJouR8biwMJKqB6jtWuIaZ9af4w7GwF3wd9k6OATNMEMSoBUEzxMSrPxAhRhgkhkcvyJY65Wxz5ec2XwH5D2Vkia4TUajb4zDfF1B3iW05g0W-RokhXxV5YcpB2oGiCe9rDHwTMJQUdQaFbQjGrl05QdWbKOP3XhsI7hiRNwJoFjaPRTd3Jx7En6JX8QmShfwiWT9bLQ"
                  alt="ArqNTH Designs Logo"
                  fill
                  className="object-contain"
                  sizes="28px"
                  priority
                />
              </div>
              <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-on-surface group-hover:text-charcoal transition-opacity duration-200">
                ArqNTH Designs LLP
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="flex items-center gap-8 lg:gap-10">
            <nav className="hidden md:flex items-center gap-8 lg:gap-10">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={`font-label-caps text-label-caps uppercase tracking-[0.18em] transition-all duration-200 pb-0.5 ${
                      active
                        ? "border-b border-primary text-on-surface opacity-100 font-medium"
                        : "text-on-surface-variant opacity-75 hover:opacity-100 hover:text-on-surface border-b border-transparent"
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Admin Access Button */}
            <Link
              href="/admin"
              title="Studio Admin Portal"
              aria-label="Admin Portal"
              className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white hover:bg-graphite transition-colors duration-200"
            >
              <User size={15} />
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
              {navLinks.map((link, idx) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="group flex items-baseline justify-between py-2 border-b border-border-hairline"
                >
                  <span className="font-headline text-3xl font-normal text-on-surface group-hover:text-graphite transition-colors">
                    {link.name}
                  </span>
                  <span className="font-label-caps text-label-caps text-muted">
                    0{idx + 1}
                  </span>
                </Link>
              ))}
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

