"use client";

import React, { useState, useEffect } from "react";
import { 
  Building2, 
  Mail, 
  Phone, 
  MapPin, 
  Globe, 
  Linkedin, 
  ArrowUpRight, 
  CheckCircle2, 
  AlertCircle,
  User
} from "lucide-react";

export default function ContactContent() {
  const [mounted, setMounted] = useState(false);

  // Join Our Team / Grow With Us (Simple & Minimal Application State)
  const [careerForm, setCareerForm] = useState({
    fullName: "",
    email: "",
    portfolioUrl: "",
  });
  const [careerLoading, setCareerLoading] = useState(false);
  const [careerSuccess, setCareerSuccess] = useState(false);
  const [careerError, setCareerError] = useState("");

  useEffect(() => {
    // Trigger smooth entrance animation on mount
    const timer = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(timer);
  }, []);

  // Handle Career Application Submit
  const handleCareerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCareerLoading(true);
    setCareerError("");

    try {
      const subject = `Join Our Team Application — ${careerForm.fullName}`;
      const fullMessage = `
Applicant Name: ${careerForm.fullName}
Email ID: ${careerForm.email}
Portfolio Link: ${careerForm.portfolioUrl}
      `.trim();

      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: careerForm.fullName,
          email: careerForm.email,
          subject,
          message: fullMessage,
          enquiry_type: "Career & Collaboration",
        }),
      });

      if (res.ok) {
        setCareerSuccess(true);
        setCareerForm({
          fullName: "",
          email: "",
          portfolioUrl: "",
        });
      } else {
        const data = await res.json().catch(() => null);
        setCareerError(data?.error || "Failed to submit dossier. Please email your CV directly to arqnthdesigns@gmail.com.");
      }
    } catch {
      setCareerError("Network connection interrupted. Please email us directly at arqnthdesigns@gmail.com.");
    } finally {
      setCareerLoading(false);
    }
  };

  return (
    <div className="w-full px-6 sm:px-10 md:px-16 lg:px-20 pt-28 sm:pt-32 md:pt-44 lg:pt-48 pb-24 text-neutral-900 select-text">
      {/* Page Header Dossier */}
      <div 
        className={`transition-all duration-1000 ease-out transform ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        } mb-12 md:mb-16 pb-8 border-b border-neutral-200/90 w-full`}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 w-full">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-black inline-block" />
              <span className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500">
                Atelier Communications &amp; Studio Openings
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-tight text-black leading-none">
              Contact + Career
            </h1>
          </div>
          <div className="font-mono text-xs sm:text-sm text-neutral-400 uppercase tracking-widest flex items-center gap-2">
            <span>Balewadi High St, Pune</span>
            <span>//</span>
            <span>18.5724° N, 73.7749° E</span>
          </div>
        </div>
      </div>

      {/* TOP GRID: Left = Compact 01 & 02 Contact Cards | Right = Interactive Google Map */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mb-12 md:mb-14 w-full items-stretch">
        {/* LEFT COLUMN: Compact 01. Contact the Studio & 02. Principal Contact */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          {/* 01. Contact the Studio (Compact) */}
          <section
            className={`bg-white rounded-2xl p-5 sm:p-6 border border-neutral-200/90 shadow-sm transition-all duration-1000 delay-150 ease-out transform ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono italic text-[11px] font-normal uppercase tracking-[0.2em] text-neutral-400">
                01 // Contact the Studio
              </span>
              <Building2 className="w-4 h-4 text-neutral-400" />
            </div>

            <h2 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-black mb-1.5">
              Let&apos;s Start a Conversation
            </h2>

            <p className="font-body text-xs sm:text-sm text-neutral-600 leading-relaxed font-normal mb-4">
              Whether you have a project in mind or simply want to connect with our practice, we&apos;d be glad to hear from you.
            </p>

            {/* Compact Studio Details Table */}
            <div className="border border-neutral-200/80 rounded-xl overflow-hidden divide-y divide-neutral-200/80 w-full text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-12 px-3.5 py-2.5 bg-neutral-50/70 items-baseline gap-1">
                <span className="sm:col-span-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                  Studio
                </span>
                <span className="sm:col-span-9 font-display font-bold text-black uppercase tracking-tight">
                  ArqNTH Designs LLP
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 px-3.5 py-2.5 bg-white items-baseline gap-1">
                <span className="sm:col-span-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                  Address
                </span>
                <p className="sm:col-span-9 font-body text-xs sm:text-sm text-neutral-800 leading-snug">
                  312A, Solitaire Business Hub, Balewadi High Street, Baner, Pune – 411045
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 px-3.5 py-2.5 bg-neutral-50/70 items-baseline gap-1">
                <span className="sm:col-span-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                  Contact No.
                </span>
                <a
                  href="tel:+917350260200"
                  className="sm:col-span-9 font-mono text-xs sm:text-sm font-semibold text-black hover:text-neutral-600 transition-colors inline-flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5 text-neutral-400" />
                  <span>+91 7350260200</span>
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 px-3.5 py-2.5 bg-white items-baseline gap-1">
                <span className="sm:col-span-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                  Email ID
                </span>
                <a
                  href="mailto:arqnthdesigns@gmail.com"
                  className="sm:col-span-9 font-mono text-xs sm:text-sm font-semibold text-black hover:text-neutral-600 transition-colors inline-flex items-center gap-1.5"
                >
                  <Mail className="w-3.5 h-3.5 text-neutral-400" />
                  <span>arqnthdesigns@gmail.com</span>
                  <ArrowUpRight className="w-3 h-3 text-neutral-400" />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 px-3.5 py-2.5 bg-neutral-50/70 items-baseline gap-1">
                <span className="sm:col-span-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                  Website
                </span>
                <a
                  href="https://arqnthdesigns.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="sm:col-span-9 font-mono text-xs sm:text-sm font-semibold text-black hover:text-neutral-600 transition-colors inline-flex items-center gap-1.5"
                >
                  <Globe className="w-3.5 h-3.5 text-neutral-400" />
                  <span>arqnthdesigns.in</span>
                  <ArrowUpRight className="w-3 h-3 text-neutral-400" />
                </a>
              </div>
            </div>
          </section>

          {/* 02. Principal Contact (Compact) */}
          <section
            className={`bg-white rounded-2xl p-5 sm:p-6 border border-neutral-200/90 shadow-sm transition-all duration-1000 delay-300 ease-out transform ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono italic text-[11px] font-normal uppercase tracking-[0.2em] text-neutral-400">
                02 // Principal Contact
              </span>
              <User className="w-4 h-4 text-neutral-400" />
            </div>

            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-3">
              <h2 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-black">
                Nirupam Kadam
              </h2>
              <span className="font-mono italic text-[10px] uppercase tracking-widest text-neutral-400 font-normal">
                Principal Architect &amp; Founder
              </span>
            </div>

            <div className="bg-neutral-50 rounded-xl p-4 border border-neutral-200/80 space-y-2 font-mono text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-neutral-400 uppercase tracking-wider">Email</span>
                <a
                  href="mailto:nirupamkadam17@gmail.com"
                  className="font-semibold text-black hover:text-neutral-600 transition-colors inline-flex items-center gap-1"
                >
                  <span>nirupamkadam17@gmail.com</span>
                  <ArrowUpRight className="w-3 h-3 text-neutral-400" />
                </a>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-neutral-400 uppercase tracking-wider">Direct</span>
                <a
                  href="tel:+917350260200"
                  className="font-semibold text-black hover:text-neutral-600 transition-colors"
                >
                  +91 7350260200
                </a>
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="text-neutral-400 uppercase tracking-wider">Network</span>
                <a
                  href="https://www.linkedin.com/search/results/all/?keywords=Nirupam%20Kadam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-black hover:text-neutral-600 transition-colors inline-flex items-center gap-1.5"
                >
                  <Linkedin className="w-3.5 h-3.5 text-[#0077b5]" />
                  <span>Nirupam Kadam</span>
                  <ArrowUpRight className="w-3 h-3 text-neutral-400" />
                </a>
              </div>
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN: Embedded Google Map Beside Both Compact Contact Cards */}
        <section
          className={`lg:col-span-6 bg-white rounded-2xl p-5 sm:p-6 border border-neutral-200/90 shadow-sm flex flex-col justify-between transition-all duration-1000 delay-300 ease-out transform ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <span className="font-mono italic text-[11px] font-normal uppercase tracking-[0.2em] text-neutral-400 block mb-1">
                Google Location // Pune Atelier
              </span>
              <h2 className="font-display text-lg sm:text-xl font-bold uppercase tracking-tight text-black">
                312A, Solitaire Business Hub, Baner
              </h2>
            </div>

            <a
              href="https://maps.google.com/?q=Solitaire+Business+Hub+Balewadi+High+Street+Pune"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-neutral-300 bg-neutral-50 hover:bg-black hover:text-white hover:border-black transition-colors font-mono text-[11px] font-semibold uppercase tracking-wider text-black self-start sm:self-auto shrink-0"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Open Map</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="relative w-full flex-1 min-h-[300px] sm:min-h-[380px] lg:min-h-0 rounded-xl overflow-hidden border border-neutral-200/80 bg-neutral-100">
            <iframe
              title="ArqNTH Designs Studio — Solitaire Business Hub, Balewadi High Street, Pune"
              src="https://maps.google.com/maps?q=Solitaire%20Business%20Hub%2C%20Balewadi%20High%20Street%2C%20Baner%2C%20Pune%20411045&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </section>
      </div>

      {/* GROW WITH US / JOIN OUR TEAM SECTION */}
      <div
        className={`transition-all duration-1000 delay-500 ease-out transform ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="bg-white rounded-3xl p-8 sm:p-12 md:p-14 border border-neutral-200/90 shadow-sm w-full">
          <div className="w-full mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-neutral-100">
            <div>
              <span className="font-mono italic text-xs font-normal uppercase tracking-[0.2em] text-neutral-400 block mb-2">
                Careers // Join Our Team
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-black">
                Grow With Us
              </h2>
            </div>
            <p className="font-body text-sm sm:text-base text-neutral-600 leading-relaxed font-normal max-w-xl">
              We welcome architects, urban designers, and researchers passionate about thoughtful spatial design. Share your details and portfolio link below to apply.
            </p>
          </div>

            {careerSuccess ? (
              <div className="p-8 sm:p-12 bg-neutral-50 rounded-2xl border border-neutral-200 text-center space-y-4 max-w-xl mx-auto animate-in zoom-in-95 duration-400">
                <CheckCircle2 className="w-12 h-12 text-black mx-auto stroke-1" />
                <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-black">
                  Application Received
                </h3>
                <p className="font-body text-sm text-neutral-600 leading-relaxed font-light">
                  Thank you for sharing your portfolio with ArqNTH. Our studio team will review your work and reach out when relevant roles open.
                </p>
                <button
                  type="button"
                  onClick={() => setCareerSuccess(false)}
                  className="mt-4 px-6 py-2.5 rounded-full bg-black text-white font-mono text-xs uppercase tracking-wider hover:bg-neutral-800 transition-colors cursor-pointer"
                >
                  Submit Another Application
                </button>
              </div>
            ) : (
              <form onSubmit={handleCareerSubmit} className="space-y-8 w-full">
                {careerError && (
                  <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-center gap-2.5 text-xs font-mono">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{careerError}</span>
                  </div>
                )}

                {/* Minimal 3-Field Grid: Applicant Name, Email ID, Portfolio Link */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 w-full">
                  <div className="space-y-2">
                    <label className="block font-mono text-xs uppercase tracking-wider font-semibold text-neutral-600">
                      Applicant Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rohini Deshmukh"
                      value={careerForm.fullName}
                      onChange={(e) => setCareerForm({ ...careerForm, fullName: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl border border-neutral-200 bg-neutral-50/50 text-black text-sm focus:bg-white focus:border-black focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block font-mono text-xs uppercase tracking-wider font-semibold text-neutral-600">
                      Email ID <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. rohini@studio.com"
                      value={careerForm.email}
                      onChange={(e) => setCareerForm({ ...careerForm, email: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl border border-neutral-200 bg-neutral-50/50 text-black text-sm focus:bg-white focus:border-black focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block font-mono text-xs uppercase tracking-wider font-semibold text-neutral-600">
                      Portfolio Link <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="url"
                      required
                      placeholder="https://..."
                      value={careerForm.portfolioUrl}
                      onChange={(e) => setCareerForm({ ...careerForm, portfolioUrl: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl border border-neutral-200 bg-neutral-50/50 text-black text-sm focus:bg-white focus:border-black focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Submit CTA */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="font-mono text-xs text-neutral-400">
                    Simple &amp; minimal application — share your portfolio URL directly.
                  </p>
                  <button
                    type="submit"
                    disabled={careerLoading}
                    className="px-8 py-3.5 rounded-xl bg-black text-white hover:bg-neutral-800 disabled:bg-neutral-400 transition-all duration-200 font-mono text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 group shadow-sm cursor-pointer"
                  >
                    <span>{careerLoading ? "Submitting..." : "Submit Application"}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </form>
            )}
        </div>
      </div>
    </div>
  );
}

