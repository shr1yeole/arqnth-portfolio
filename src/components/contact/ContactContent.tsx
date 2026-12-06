"use client";

import React, { useState, useEffect, useRef } from "react";
import { 
  Building2, 
  Mail, 
  Phone, 
  MapPin, 
  Globe, 
  Linkedin, 
  ArrowUpRight, 
  Send, 
  CheckCircle2, 
  AlertCircle,
  Upload,
  FileText,
  User,
  Briefcase,
  Layers
} from "lucide-react";

export default function ContactContent() {
  const [mounted, setMounted] = useState(false);
  const [activeFormTab, setActiveFormTab] = useState<"enquiry" | "career">("enquiry");

  // Form 03: General Enquiries State
  const [enquiryForm, setEnquiryForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    enquiryType: "Private Residential Commission",
    projectLocation: "",
    message: "",
  });
  const [enquiryLoading, setEnquiryLoading] = useState(false);
  const [enquirySuccess, setEnquirySuccess] = useState(false);
  const [enquiryError, setEnquiryError] = useState("");

  // Form 04: Careers & Collaborations State
  const [careerForm, setCareerForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    areaOfInterest: "Architectural Design & Tectonics",
    portfolioUrl: "",
    shortIntro: "",
  });
  const [careerFile, setCareerFile] = useState<File | null>(null);
  const [careerLoading, setCareerLoading] = useState(false);
  const [careerSuccess, setCareerSuccess] = useState(false);
  const [careerError, setCareerError] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Trigger smooth entrance animation on mount
    const timer = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(timer);
  }, []);

  // Handle Enquiry Form Submit
  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnquiryLoading(true);
    setEnquiryError("");

    try {
      const subject = `Project Inquiry: ${enquiryForm.enquiryType} — ${enquiryForm.projectLocation || "Location Unspecified"}`;
      const fullMessage = `
Full Name: ${enquiryForm.fullName}
Email Address: ${enquiryForm.email}
Phone Number: ${enquiryForm.phone || "Not provided"}
Enquiry Type: ${enquiryForm.enquiryType}
Project Location: ${enquiryForm.projectLocation || "Not provided"}

Message / Vision:
${enquiryForm.message}
      `.trim();

      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: enquiryForm.fullName,
          email: enquiryForm.email,
          subject,
          message: fullMessage,
          enquiry_type: enquiryForm.enquiryType,
        }),
      });

      if (res.ok) {
        setEnquirySuccess(true);
        setEnquiryForm({
          fullName: "",
          email: "",
          phone: "",
          enquiryType: "Private Residential Commission",
          projectLocation: "",
          message: "",
        });
      } else {
        const data = await res.json().catch(() => null);
        setEnquiryError(data?.error || "Failed to transmit inquiry. Please email us directly at arqnthdesigns@gmail.com.");
      }
    } catch {
      setEnquiryError("Network connection interrupted. Please try again or reach out directly via email.");
    } finally {
      setEnquiryLoading(false);
    }
  };

  // Handle Career Application Submit
  const handleCareerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCareerLoading(true);
    setCareerError("");

    try {
      const subject = `Career Dossier: ${careerForm.areaOfInterest} — ${careerForm.fullName}`;
      const fullMessage = `
Candidate Name: ${careerForm.fullName}
Email: ${careerForm.email}
Phone: ${careerForm.phone || "Not provided"}
Area of Interest: ${careerForm.areaOfInterest}
Portfolio URL: ${careerForm.portfolioUrl || "Not provided"}
Resume File Attached: ${careerFile ? careerFile.name : "None uploaded directly"}

Short Introduction:
${careerForm.shortIntro}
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
          phone: "",
          areaOfInterest: "Architectural Design & Tectonics",
          portfolioUrl: "",
          shortIntro: "",
        });
        setCareerFile(null);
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
    <div className="w-full px-6 sm:px-10 md:px-16 lg:px-20 pt-28 md:pt-36 pb-24 text-neutral-900 select-text">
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

      {/* TOP GRID: Section 01 (Contact the Studio) & Section 02 (Principal Contact) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-14 md:mb-18 w-full">
        
        {/* 01. Contact the Studio */}
        <section 
          className={`lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 md:p-12 border border-neutral-200/90 shadow-sm transition-all duration-1000 delay-150 ease-out transform flex flex-col justify-between ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-neutral-400">
                01 // Contact the Studio
              </span>
              <Building2 className="w-4 h-4 text-neutral-400" />
            </div>

            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight text-black mb-3">
              Let&apos;s Start a Conversation
            </h2>
            
            <p className="font-body text-sm sm:text-base text-neutral-600 leading-relaxed font-light mb-8">
              Whether you have a project in mind, an idea to explore, or simply want to connect with our practice, we&apos;d be glad to hear from you.
            </p>
          </div>

          {/* Studio Details Table / Dossier */}
          <div className="border border-neutral-200/80 rounded-2xl overflow-hidden divide-y divide-neutral-200/80 w-full">
            {/* Studio Name */}
            <div className="grid grid-cols-1 sm:grid-cols-12 p-4 sm:p-5 bg-neutral-50/70 items-baseline gap-2">
              <span className="sm:col-span-3 font-mono text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Studio
              </span>
              <span className="sm:col-span-9 font-display text-sm sm:text-base font-bold text-black uppercase tracking-tight">
                ArqNTH Designs LLP
              </span>
            </div>

            {/* Address */}
            <div className="grid grid-cols-1 sm:grid-cols-12 p-4 sm:p-5 bg-white items-baseline gap-2">
              <span className="sm:col-span-3 font-mono text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Address
              </span>
              <div className="sm:col-span-9 space-y-1">
                <p className="font-body text-sm text-neutral-800 leading-snug">
                  312A, Solitaire Business Hub, Balewadi High Street, Baner, Pune – 411045
                </p>
                <a 
                  href="https://maps.google.com/?q=Solitaire+Business+Hub+Balewadi+High+Street+Pune"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-black uppercase tracking-wider hover:underline pt-1"
                >
                  <MapPin className="w-3 h-3" />
                  <span>View on Google Maps</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Studio Email */}
            <div className="grid grid-cols-1 sm:grid-cols-12 p-4 sm:p-5 bg-neutral-50/70 items-baseline gap-2">
              <span className="sm:col-span-3 font-mono text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Studio Email
              </span>
              <a 
                href="mailto:arqnthdesigns@gmail.com"
                className="sm:col-span-9 font-mono text-sm font-semibold text-black hover:text-neutral-600 transition-colors inline-flex items-center gap-1.5"
              >
                <Mail className="w-3.5 h-3.5 text-neutral-400" />
                <span>arqnthdesigns@gmail.com</span>
                <ArrowUpRight className="w-3 h-3 text-neutral-400" />
              </a>
            </div>

            {/* Website */}
            <div className="grid grid-cols-1 sm:grid-cols-12 p-4 sm:p-5 bg-white items-baseline gap-2">
              <span className="sm:col-span-3 font-mono text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Website
              </span>
              <a 
                href="https://arqnthdesigns.in" 
                target="_blank" 
                rel="noopener noreferrer"
                className="sm:col-span-9 font-mono text-sm font-semibold text-black hover:text-neutral-600 transition-colors inline-flex items-center gap-1.5"
              >
                <Globe className="w-3.5 h-3.5 text-neutral-400" />
                <span>arqnthdesigns.in</span>
                <ArrowUpRight className="w-3 h-3 text-neutral-400" />
              </a>
            </div>
          </div>
        </section>

        {/* 02. Principal Contact */}
        <section 
          className={`lg:col-span-5 bg-white rounded-3xl p-8 sm:p-10 md:p-12 border border-neutral-200/90 shadow-sm flex flex-col justify-between transition-all duration-1000 delay-300 ease-out transform ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-neutral-400">
                02 // Principal Contact
              </span>
              <User className="w-4 h-4 text-neutral-400" />
            </div>

            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold uppercase tracking-tight text-black mb-3">
              Connect with the Founder
            </h2>
            
            <p className="font-body text-sm text-neutral-600 leading-relaxed font-light mb-8">
              For direct architectural consultation, high-level programmatic commissions, and editorial monographs, connect with our principal.
            </p>

            {/* Founder Card */}
            <div className="bg-neutral-50 rounded-2xl p-6 sm:p-7 border border-neutral-200/80 space-y-4">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 font-semibold block mb-1">
                  Principal Architect &amp; Founder
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-black uppercase tracking-tight">
                  Nirupam Kadam
                </h3>
              </div>

              <div className="space-y-3 pt-3 border-t border-neutral-200/60 font-mono text-xs">
                {/* Email */}
                <div className="flex items-center justify-between py-1.5">
                  <span className="text-neutral-400 uppercase tracking-wider">Email</span>
                  <a 
                    href="mailto:nirupamkadam17@gmail.com"
                    className="font-semibold text-black hover:text-neutral-600 transition-colors inline-flex items-center gap-1"
                  >
                    <span>nirupamkadam17@gmail.com</span>
                    <ArrowUpRight className="w-3 h-3 text-neutral-400" />
                  </a>
                </div>

                {/* Phone */}
                <div className="flex items-center justify-between py-1.5">
                  <span className="text-neutral-400 uppercase tracking-wider">Direct</span>
                  <a 
                    href="tel:+917350260200"
                    className="font-semibold text-black hover:text-neutral-600 transition-colors"
                  >
                    +91 7350260200
                  </a>
                </div>

                {/* LinkedIn */}
                <div className="flex items-center justify-between py-1.5">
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
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-neutral-100 flex items-center justify-between text-neutral-400 font-mono text-[11px] uppercase tracking-wider">
            <span>Chartered Practice</span>
            <span>Pune, Maharashtra</span>
          </div>
        </section>
      </div>

      {/* STUDIO LOCATION: TEXT ON LEFT & GOOGLE MAP ON RIGHT */}
      <section
        className={`bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-neutral-200/90 shadow-sm mb-14 md:mb-18 transition-all duration-1000 delay-300 ease-out transform ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* LEFT: Studio Address & Location Text */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
            <div>
              <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-neutral-400 block mb-2">
                Studio Location // Pune Atelier
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-black mb-3">
                312A, Solitaire Business Hub
              </h2>
              <p className="font-body text-sm sm:text-base text-neutral-600 font-light leading-relaxed">
                Balewadi High Street, Baner, Pune – 411045, Maharashtra, India
              </p>
              <p className="font-mono text-xs text-neutral-400 uppercase tracking-widest mt-3">
                18.5724° N, 73.7749° E
              </p>
            </div>

            <div>
              <a
                href="https://maps.google.com/?q=Solitaire+Business+Hub+Balewadi+High+Street+Pune"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-neutral-300 bg-neutral-50 hover:bg-black hover:text-white hover:border-black transition-colors font-mono text-[11px] font-semibold uppercase tracking-wider text-black"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Open in Google Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* RIGHT: Embedded Google Map */}
          <div className="lg:col-span-7">
            <div className="relative w-full h-[260px] sm:h-[320px] md:h-[360px] rounded-2xl overflow-hidden border border-neutral-200/80 bg-neutral-100">
              <iframe
                title="ArqNTH Designs Studio — Solitaire Business Hub, Balewadi High Street, Pune"
                src="https://maps.google.com/maps?q=Solitaire%20Business%20Hub%2C%20Balewadi%20High%20Street%2C%20Baner%2C%20Pune%20411045&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM SECTION: 03. General Enquiries & 04. Careers & Collaborations */}
      <div 
        className={`transition-all duration-1000 delay-500 ease-out transform ${
          mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {/* Interactive Tab Switcher between 03 and 04 */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-neutral-200">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-neutral-400 block mb-1">
              Select Intake Dossier
            </span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setActiveFormTab("enquiry")}
                className={`font-display text-lg sm:text-xl font-bold uppercase tracking-tight pb-1 border-b-2 transition-all ${
                  activeFormTab === "enquiry"
                    ? "text-black border-black"
                    : "text-neutral-400 border-transparent hover:text-neutral-700"
                }`}
              >
                03 // Tell Us About Your Project
              </button>
              <span className="text-neutral-300 font-mono">|</span>
              <button
                type="button"
                onClick={() => setActiveFormTab("career")}
                className={`font-display text-lg sm:text-xl font-bold uppercase tracking-tight pb-1 border-b-2 transition-all ${
                  activeFormTab === "career"
                    ? "text-black border-black"
                    : "text-neutral-400 border-transparent hover:text-neutral-700"
                }`}
              >
                04 // Grow With Us
              </button>
            </div>
          </div>

          <div className="font-mono text-xs text-neutral-400 uppercase tracking-widest">
            {activeFormTab === "enquiry" ? "General Commissions Dossier" : "Curated Careers & Applications"}
          </div>
        </div>

        {/* 03. General Enquiries Content Block */}
        {activeFormTab === "enquiry" && (
          <div className="bg-white rounded-3xl p-8 sm:p-12 md:p-14 border border-neutral-200/90 shadow-sm animate-in fade-in duration-300 w-full">
            <div className="w-full mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-neutral-100">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-neutral-400 block mb-2">
                  03 // General Enquiries
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-black">
                  Tell Us About Your Project
                </h2>
              </div>
              <p className="font-body text-sm sm:text-base text-neutral-600 leading-relaxed font-light max-w-xl">
                For project enquiries, collaborations, consultations, or general questions, reach out to our studio. Share a little about your vision, and let&apos;s explore the possibilities together.
              </p>
            </div>

            {enquirySuccess ? (
              <div className="p-8 sm:p-12 bg-neutral-50 rounded-2xl border border-neutral-200 text-center space-y-4 max-w-xl mx-auto animate-in zoom-in-95 duration-400">
                <CheckCircle2 className="w-12 h-12 text-black mx-auto stroke-1" />
                <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-black">
                  Project Dossier Received
                </h3>
                <p className="font-body text-sm text-neutral-600 leading-relaxed font-light">
                  Thank you for introducing your vision. Our principal directors will review your program details and follow up within two business days.
                </p>
                <button
                  type="button"
                  onClick={() => setEnquirySuccess(false)}
                  className="mt-4 px-6 py-2.5 rounded-full bg-black text-white font-mono text-xs uppercase tracking-wider hover:bg-neutral-800 transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleEnquirySubmit} className="space-y-8 w-full">
                {enquiryError && (
                  <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 flex items-center gap-2.5 text-xs font-mono">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{enquiryError}</span>
                  </div>
                )}

                {/* 4-column wide grid for input fields across screen */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 w-full">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <label className="block font-mono text-xs uppercase tracking-wider font-semibold text-neutral-600">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Advait Singhania"
                      value={enquiryForm.fullName}
                      onChange={(e) => setEnquiryForm({ ...enquiryForm, fullName: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl border border-neutral-200 bg-neutral-50/50 text-black text-sm focus:bg-white focus:border-black focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Email Address */}
                  <div className="space-y-2">
                    <label className="block font-mono text-xs uppercase tracking-wider font-semibold text-neutral-600">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. advait@domain.com"
                      value={enquiryForm.email}
                      onChange={(e) => setEnquiryForm({ ...enquiryForm, email: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl border border-neutral-200 bg-neutral-50/50 text-black text-sm focus:bg-white focus:border-black focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Phone Number */}
                  <div className="space-y-2">
                    <label className="block font-mono text-xs uppercase tracking-wider font-semibold text-neutral-600">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. +91 98200 00000"
                      value={enquiryForm.phone}
                      onChange={(e) => setEnquiryForm({ ...enquiryForm, phone: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl border border-neutral-200 bg-neutral-50/50 text-black text-sm focus:bg-white focus:border-black focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Project Location */}
                  <div className="space-y-2">
                    <label className="block font-mono text-xs uppercase tracking-wider font-semibold text-neutral-600">
                      Project Location
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Pune, Rajasthan, Bangalore"
                      value={enquiryForm.projectLocation}
                      onChange={(e) => setEnquiryForm({ ...enquiryForm, projectLocation: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl border border-neutral-200 bg-neutral-50/50 text-black text-sm focus:bg-white focus:border-black focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Enquiry Type dropdown spanning full width */}
                <div className="space-y-2 w-full">
                  <label className="block font-mono text-xs uppercase tracking-wider font-semibold text-neutral-600">
                    Enquiry Type
                  </label>
                  <select
                    value={enquiryForm.enquiryType}
                    onChange={(e) => setEnquiryForm({ ...enquiryForm, enquiryType: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl border border-neutral-200 bg-neutral-50/50 text-black text-sm focus:bg-white focus:border-black focus:outline-none transition-colors"
                  >
                    <option value="Private Residential Commission">Private Residential Commission</option>
                    <option value="Heritage Adaptation & Restoration">Heritage Adaptation &amp; Restoration</option>
                    <option value="Civic, Cultural & Institutional">Civic, Cultural &amp; Institutional</option>
                    <option value="Commercial & Masterplanning">Commercial &amp; Masterplanning</option>
                    <option value="Design Consultation & Dialogue">Design Consultation &amp; Dialogue</option>
                    <option value="General Studio Question">General Studio Question</option>
                  </select>
                </div>

                {/* Message spanning full width */}
                <div className="space-y-2 w-full">
                  <label className="block font-mono text-xs uppercase tracking-wider font-semibold text-neutral-600">
                    Message / Vision Brief <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Describe your site parameters, approximate scale, intended programmatic aspirations, or key questions..."
                    value={enquiryForm.message}
                    onChange={(e) => setEnquiryForm({ ...enquiryForm, message: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl border border-neutral-200 bg-neutral-50/50 text-black text-sm focus:bg-white focus:border-black focus:outline-none transition-colors resize-y leading-relaxed font-body"
                  />
                </div>

                {/* Submit CTA */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="font-mono text-xs text-neutral-400">
                    All client disclosures are maintained under strict atelier confidentiality.
                  </p>
                  <button
                    type="submit"
                    disabled={enquiryLoading}
                    className="px-8 py-3.5 rounded-xl bg-black text-white hover:bg-neutral-800 disabled:bg-neutral-400 transition-all duration-200 font-mono text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 group shadow-sm"
                  >
                    <span>{enquiryLoading ? "Transmitting..." : "Send Project Inquiry"}</span>
                    <Send className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* 04. Careers & Collaborations Content Block */}
        {activeFormTab === "career" && (
          <div className="bg-white rounded-3xl p-8 sm:p-12 md:p-14 border border-neutral-200/90 shadow-sm animate-in fade-in duration-300 w-full">
            <div className="w-full mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-neutral-100">
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-neutral-400 block mb-2">
                  04 // Careers &amp; Collaborations
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold uppercase tracking-tight text-black">
                  Grow With Us
                </h2>
              </div>
              <div className="space-y-2 font-body text-sm sm:text-base text-neutral-600 leading-relaxed font-light max-w-xl">
                <p>
                  We are always interested in connecting with curious minds, creative thinkers, and individuals passionate about architecture, urban design, and the built environment.
                </p>
                <p>
                  If you share our interest in thoughtful design, research, and meaningful spatial experiences, we welcome you to introduce yourself and share your portfolio.
                </p>
              </div>
            </div>

            {careerSuccess ? (
              <div className="p-8 sm:p-12 bg-neutral-50 rounded-2xl border border-neutral-200 text-center space-y-4 max-w-xl mx-auto animate-in zoom-in-95 duration-400">
                <CheckCircle2 className="w-12 h-12 text-black mx-auto stroke-1" />
                <h3 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-tight text-black">
                  Dossier Logged Successfully
                </h3>
                <p className="font-body text-sm text-neutral-600 leading-relaxed font-light">
                  Thank you for sharing your portfolio and credentials with ArqNTH. When relevant fellowship, apprenticeship, or project associate positions open, our studio will reach out.
                </p>
                <button
                  type="button"
                  onClick={() => setCareerSuccess(false)}
                  className="mt-4 px-6 py-2.5 rounded-full bg-black text-white font-mono text-xs uppercase tracking-wider hover:bg-neutral-800 transition-colors"
                >
                  Submit Another Profile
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

                {/* 4-column wide grid for applicant basic details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 w-full">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <label className="block font-mono text-xs uppercase tracking-wider font-semibold text-neutral-600">
                      Full Name <span className="text-red-500">*</span>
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

                  {/* Email Address */}
                  <div className="space-y-2">
                    <label className="block font-mono text-xs uppercase tracking-wider font-semibold text-neutral-600">
                      Email Address <span className="text-red-500">*</span>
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

                  {/* Phone Number */}
                  <div className="space-y-2">
                    <label className="block font-mono text-xs uppercase tracking-wider font-semibold text-neutral-600">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. +91 97000 00000"
                      value={careerForm.phone}
                      onChange={(e) => setCareerForm({ ...careerForm, phone: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl border border-neutral-200 bg-neutral-50/50 text-black text-sm focus:bg-white focus:border-black focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Portfolio URL */}
                  <div className="space-y-2">
                    <label className="block font-mono text-xs uppercase tracking-wider font-semibold text-neutral-600">
                      Portfolio URL (Website / Drive / Behance)
                    </label>
                    <input
                      type="url"
                      placeholder="https://..."
                      value={careerForm.portfolioUrl}
                      onChange={(e) => setCareerForm({ ...careerForm, portfolioUrl: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl border border-neutral-200 bg-neutral-50/50 text-black text-sm focus:bg-white focus:border-black focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Area of Interest and Resume Upload in balanced 2-column or 12-column layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 w-full items-start">
                  {/* Area of Interest */}
                  <div className="lg:col-span-5 space-y-2">
                    <label className="block font-mono text-xs uppercase tracking-wider font-semibold text-neutral-600">
                      Area of Interest
                    </label>
                    <select
                      value={careerForm.areaOfInterest}
                      onChange={(e) => setCareerForm({ ...careerForm, areaOfInterest: e.target.value })}
                      className="w-full px-4 py-3.5 rounded-xl border border-neutral-200 bg-neutral-50/50 text-black text-sm focus:bg-white focus:border-black focus:outline-none transition-colors"
                    >
                      <option value="Architectural Design & Tectonics">Architectural Design &amp; Tectonics</option>
                      <option value="Interior Architecture & Joinery">Interior Architecture &amp; Joinery</option>
                      <option value="Urban Design & Environmental Research">Urban Design &amp; Environmental Research</option>
                      <option value="3D Visualization & Computational Craft">3D Visualization &amp; Computational Craft</option>
                      <option value="Graduate Fellowship / Apprenticeship">Graduate Fellowship / Apprenticeship</option>
                      <option value="Interdisciplinary Collaboration">Interdisciplinary Collaboration</option>
                    </select>
                  </div>

                  {/* Resume Upload Dropzone */}
                  <div className="lg:col-span-7 space-y-2">
                    <label className="block font-mono text-xs uppercase tracking-wider font-semibold text-neutral-600">
                      Resume Upload (PDF preferred, max 15MB)
                    </label>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          setCareerFile(e.target.files[0]);
                        }
                      }}
                      className="hidden"
                    />
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full p-6 sm:p-7 rounded-2xl border-2 border-dashed border-neutral-200 bg-neutral-50/60 hover:bg-neutral-50 hover:border-black cursor-pointer transition-colors flex flex-col items-center justify-center text-center gap-2 group"
                    >
                      {careerFile ? (
                        <div className="flex items-center gap-3 text-black">
                          <FileText className="w-5 h-5 text-black" />
                          <span className="font-mono text-sm font-semibold">{careerFile.name}</span>
                          <span className="font-mono text-xs text-neutral-400">({(careerFile.size / 1024 / 1024).toFixed(1)} MB)</span>
                          <button
                            type="button"
                            onClick={(ev) => {
                              ev.stopPropagation();
                              setCareerFile(null);
                            }}
                            className="text-xs text-red-500 underline ml-2"
                          >
                            Remove
                          </button>
                        </div>
                      ) : (
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-center sm:text-left">
                          <Upload className="w-5 h-5 text-neutral-400 group-hover:text-black transition-colors flex-shrink-0" />
                          <div>
                            <span className="font-mono text-xs uppercase tracking-wider font-semibold text-neutral-700 block">
                              Click to browse and upload resume / CV
                            </span>
                            <span className="font-mono text-[11px] text-neutral-400 block">
                              Single document under 15MB (.pdf, .docx)
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Short Introduction */}
                <div className="space-y-2 w-full">
                  <label className="block font-mono text-xs uppercase tracking-wider font-semibold text-neutral-600">
                    Short Introduction <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Briefly introduce your background, design philosophy, and what draws you to ArqNTH's tectonic practice..."
                    value={careerForm.shortIntro}
                    onChange={(e) => setCareerForm({ ...careerForm, shortIntro: e.target.value })}
                    className="w-full px-4 py-3.5 rounded-xl border border-neutral-200 bg-neutral-50/50 text-black text-sm focus:bg-white focus:border-black focus:outline-none transition-colors resize-y leading-relaxed font-body"
                  />
                </div>

                {/* Submit CTA */}
                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="font-mono text-xs text-neutral-400">
                    Speculative applications are maintained in our active recruiting register.
                  </p>
                  <button
                    type="submit"
                    disabled={careerLoading}
                    className="px-8 py-3.5 rounded-xl bg-black text-white hover:bg-neutral-800 disabled:bg-neutral-400 transition-all duration-200 font-mono text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 group shadow-sm"
                  >
                    <span>{careerLoading ? "Uploading..." : "Submit Application"}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

