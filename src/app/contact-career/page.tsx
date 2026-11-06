import { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import InquiryForm from "@/components/contact/InquiryForm";
import CareerAccordions from "@/components/contact/CareerAccordions";
import { getCareers } from "@/lib/supabase/db";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact & Careers — ArqNTH Designs LLP",
  description: "Atelier locations in New Delhi and Bengaluru. Private commissions and speculative career applications.",
};

export default async function ContactCareerPage() {
  const careers = await getCareers();

  return (
    <main className="min-h-screen bg-background text-on-surface">
      <Header transparentInitially={false} />

      {/* Hero Header */}
      <section className="w-full px-6 md:px-16 pt-32 pb-14 bg-canvas border-b border-border-hairline">
        <div className="max-w-4xl space-y-4">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 bg-charcoal inline-block" />
            <span className="font-label-caps text-label-caps uppercase tracking-[0.25em] text-muted">
              Atelier Communications &amp; Studio Openings
            </span>
          </div>
          <h1 className="font-headline text-4xl sm:text-6xl md:text-7xl font-normal text-charcoal tracking-tight">
            Contact &amp; Careers
          </h1>
          <p className="font-body text-base md:text-lg text-on-surface-variant font-light max-w-2xl leading-relaxed pt-2">
            We welcome inquiries for private residential commissions, cultural institutions, and regional masterplans across South Asia and abroad.
          </p>
        </div>
      </section>

      {/* SECTION 1: Studio Locations & Inquiry Dossier */}
      <section id="studio-inquiries" className="w-full px-6 md:px-16 py-20 bg-background border-b border-border-hairline">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-gutter">
          {/* Left Column: Two Atelier Locations */}
          <div className="lg:col-span-5 space-y-12">
            <div>
              <span className="font-label-caps text-label-caps uppercase tracking-[0.2em] text-muted block mb-2">
                Atelier Directory
              </span>
              <h2 className="font-headline text-3xl text-charcoal">Studio Locations</h2>
            </div>

            {/* Studio I: Delhi */}
            <div className="bg-canvas p-8 border border-border-hairline space-y-6">
              <div>
                <span className="font-label-caps text-label-caps uppercase tracking-widest text-muted block mb-1 text-[0.625rem]">
                  Capital Atelier // 28.6139° N, 77.2090° E
                </span>
                <h3 className="font-headline text-2xl text-charcoal">Studio I — Capital Atelier</h3>
              </div>
              <div className="space-y-2 font-body text-xs text-on-surface-variant font-light leading-relaxed">
                <p>14 Barakhamba Road, Connaught Place</p>
                <p>New Delhi 110001, India</p>
              </div>
              <div className="pt-4 border-t border-border-hairline space-y-2 text-xs font-label-caps text-muted">
                <div className="flex items-center gap-2">
                  <Mail size={13} />
                  <a href="mailto:delhi@arqnth.com" className="hover:text-charcoal transition-colors">
                    delhi@arqnth.com
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={13} />
                  <span>+91 (011) 4892 0100</span>
                </div>
              </div>
            </div>

            {/* Studio II: Bengaluru */}
            <div className="bg-canvas p-8 border border-border-hairline space-y-6">
              <div>
                <span className="font-label-caps text-label-caps uppercase tracking-widest text-muted block mb-1 text-[0.625rem]">
                  Southern Workshop // 12.9716° N, 77.5946° E
                </span>
                <h3 className="font-headline text-2xl text-charcoal">Studio II — Southern Workshop</h3>
              </div>
              <div className="space-y-2 font-body text-xs text-on-surface-variant font-light leading-relaxed">
                <p>42 Lavelle Road, Shanthala Nagar</p>
                <p>Bengaluru 560001, Karnataka, India</p>
              </div>
              <div className="pt-4 border-t border-border-hairline space-y-2 text-xs font-label-caps text-muted">
                <div className="flex items-center gap-2">
                  <Mail size={13} />
                  <a href="mailto:bangalore@arqnth.com" className="hover:text-charcoal transition-colors">
                    bangalore@arqnth.com
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={13} />
                  <span>+91 (080) 6120 4400</span>
                </div>
              </div>
            </div>

            <div className="p-6 bg-surface-alt border border-border-hairline space-y-2">
              <span className="font-label-caps text-label-caps uppercase tracking-widest text-muted text-[0.625rem] block">
                General Press &amp; Monograph Inquiries
              </span>
              <a
                href="mailto:press@arqnth.com"
                className="font-headline text-lg text-charcoal hover:underline block"
              >
                press@arqnth.com
              </a>
            </div>
          </div>

          {/* Right Column: Architectural Inquiry Dossier Form */}
          <div className="lg:col-span-7 bg-canvas p-8 md:p-12 border border-border-hairline">
            <div className="mb-10">
              <span className="font-label-caps text-label-caps uppercase tracking-[0.25em] text-muted block mb-2">
                Prospective Commissions
              </span>
              <h2 className="font-headline text-3xl md:text-4xl text-charcoal mb-3">
                Architectural Inquiry Dossier
              </h2>
              <p className="font-body text-sm text-on-surface-variant font-light leading-relaxed">
                Please transmit preliminary context regarding site geography, intended program, and timeline. All client discussions are treated with strict confidentiality.
              </p>
            </div>

            <InquiryForm />
          </div>
        </div>
      </section>

      {/* SECTION 2: Studio Work Ethic & Careers */}
      <section id="join-the-practice" className="w-full px-6 md:px-16 py-24 bg-surface-alt">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-gutter">
          {/* Left Column: Ethos */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <span className="font-label-caps text-label-caps uppercase tracking-[0.25em] text-muted block mb-2">
                Practice Culture
              </span>
              <h2 className="font-headline text-3xl md:text-5xl text-charcoal">
                The Atelier Work Ethic
              </h2>
            </div>

            <p className="font-body text-sm md:text-base text-on-surface-variant font-light leading-relaxed">
              ArqNTH operates not as a commercial production facility, but as a disciplined architectural laboratory. We do not rush design iterations. Every project is tested through physical casts, thermal simulations, and slow joinery mockups.
            </p>

            <div className="space-y-4 pt-4 border-t border-border-hairline text-xs font-body text-on-surface-variant font-light leading-relaxed">
              <div className="flex gap-3">
                <span className="font-label-caps text-label-caps text-charcoal font-medium">01.</span>
                <span>Physical models precede rendering engines. Basswood, plaster, and concrete form our daily grammar.</span>
              </div>
              <div className="flex gap-3">
                <span className="font-label-caps text-label-caps text-charcoal font-medium">02.</span>
                <span>Direct on-site material research with master stone masons, lime plasterers, and timber millers.</span>
              </div>
              <div className="flex gap-3">
                <span className="font-label-caps text-label-caps text-charcoal font-medium">03.</span>
                <span>Academic rigor combined with environmental responsibility and carbon-neutral building techniques.</span>
              </div>
            </div>

            <div className="p-6 bg-canvas border border-border-hairline space-y-2">
              <span className="font-label-caps text-label-caps uppercase tracking-widest text-muted block text-[0.625rem]">
                Open Speculative Dossiers
              </span>
              <p className="font-body text-xs text-on-surface-variant font-light leading-relaxed">
                If your profile is not represented among active vacancies but your tectonic craft aligns with our pursuit of silence, forward a single curated PDF under 15MB to:
              </p>
              <a
                href="mailto:careers@arqnth.com"
                className="inline-flex items-center gap-1 font-label-caps text-label-caps uppercase tracking-wider text-charcoal underline hover:text-muted pt-1 block"
              >
                <span>careers@arqnth.com</span>
                <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          {/* Right Column: Open Positions (Accordions) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="flex justify-between items-baseline">
              <div>
                <span className="font-label-caps text-label-caps uppercase tracking-[0.25em] text-muted block mb-1">
                  Active Vacancies
                </span>
                <h3 className="font-headline text-2xl md:text-3xl text-charcoal">
                  Current Studio Positions ({careers.length} Active)
                </h3>
              </div>
              <span className="font-label-caps text-label-caps text-muted uppercase tracking-widest">
                Term 2025–2026
              </span>
            </div>

            <CareerAccordions careers={careers} />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

