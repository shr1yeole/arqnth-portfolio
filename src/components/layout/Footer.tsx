import Link from "next/link";
import ArqnthLogo from "@/components/ui/ArqnthLogo";

export default function Footer() {
  return (
    <footer className="w-full bg-surface-alt border-t border-border-hairline">
      <div className="w-full px-6 md:px-16 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-gutter mb-12">
          {/* Studio Info */}
          <div className="md:col-span-4 flex flex-col justify-between space-y-4">
            <div className="space-y-4">
              <Link href="/" className="inline-block" aria-label="Home">
                <ArqnthLogo className="h-20 sm:h-28 md:h-36 w-auto" />
              </Link>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">
                Architectural monograph, tectonic research, and spatial practice rooted in permanence and environmental discipline.
              </p>
            </div>
            <div className="font-label-caps text-label-caps text-muted uppercase tracking-[0.15em]">
              18.5724° N, 73.7749° E — Pune, Maharashtra
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-2 md:col-start-6 space-y-3">
            <span className="font-label-caps text-label-caps uppercase text-on-surface tracking-[0.15em] block">
              Navigation
            </span>
            <ul className="space-y-2">
              <li className="leading-none">
                <Link
                  href="/studio"
                  className="font-label-caps text-label-caps uppercase text-on-surface-variant hover:text-charcoal transition-colors"
                >
                  Studio
                </Link>
              </li>
              <li className="leading-none">
                <Link
                  href="/projects"
                  className="font-label-caps text-label-caps uppercase text-on-surface-variant hover:text-charcoal transition-colors"
                >
                  Projects
                </Link>
              </li>
              <li className="leading-none">
                <Link
                  href="/news"
                  className="font-label-caps text-label-caps uppercase text-on-surface-variant hover:text-charcoal transition-colors"
                >
                  Archive &amp; News
                </Link>
              </li>
              <li className="leading-none">
                <Link
                  href="/contact-career"
                  className="font-label-caps text-label-caps uppercase text-on-surface-variant hover:text-charcoal transition-colors"
                >
                  Inquiries &amp; Careers
                </Link>
              </li>
            </ul>
          </div>

          {/* Colophon & Index */}
          <div className="md:col-span-3 space-y-3">
            <span className="font-label-caps text-label-caps uppercase text-on-surface tracking-[0.15em] block">
              Colophon &amp; Index
            </span>
            <ul className="space-y-2">
              <li className="leading-none">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label-caps text-label-caps uppercase text-on-surface-variant hover:text-charcoal transition-colors"
                >
                  Instagram
                </a>
              </li>
              <li className="leading-none">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label-caps text-label-caps uppercase text-on-surface-variant hover:text-charcoal transition-colors"
                >
                  LinkedIn
                </a>
              </li>
              <li className="leading-none">
                <a
                  href="https://archdaily.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label-caps text-label-caps uppercase text-on-surface-variant hover:text-charcoal transition-colors"
                >
                  ArchDaily Archive
                </a>
              </li>
              <li className="leading-none">
                <a
                  href="https://divisare.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label-caps text-label-caps uppercase text-on-surface-variant hover:text-charcoal transition-colors"
                >
                  Divisare Portfolio
                </a>
              </li>
            </ul>
          </div>

          {/* Studio Practice Note */}
          <div className="md:col-span-3 space-y-3">
            <span className="font-label-caps text-label-caps uppercase text-on-surface tracking-[0.15em] block">
              Studio Practice
            </span>
            <p className="font-body-md text-body-md text-on-surface-variant">
              All drawings, photography, and models documented under international monograph register. Peer-reviewed tectonic publications 2018–2025.
            </p>
          </div>
        </div>

        {/* Legal & Typographic Note */}
        <div className="pt-8 border-t border-border-hairline flex flex-col sm:flex-row items-baseline justify-between gap-4">
          <div className="font-label-caps text-label-caps text-muted uppercase tracking-[0.15em]">
            © 2025. All Architectural Rights Reserved.
          </div>
          <div className="font-label-caps text-label-caps text-muted uppercase tracking-[0.15em]">
            Typographic System: Playfair × Inter Grotesque
          </div>
        </div>
      </div>
    </footer>
  );
}

