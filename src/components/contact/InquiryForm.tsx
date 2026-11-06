"use client";

import { useState } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";

export default function InquiryForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    typology: "",
    location: "",
    scale: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    try {
      const subject = `Inquiry: ${formData.typology || "General Commission"} — ${formData.location || "Location Unspecified"}`;
      const fullMessage = `
Commissioning Entity: ${formData.name}
Electronic Address: ${formData.email}
Project Typology: ${formData.typology}
Site Location: ${formData.location}
Estimated Scale: ${formData.scale}

Project Brief / Narrative:
${formData.message}
      `.trim();

      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject,
          message: fullMessage,
          enquiry_type: formData.typology || "Commission",
        }),
      });

      if (res.ok) {
        setSubmitted(true);
        setFormData({
          name: "",
          email: "",
          typology: "",
          location: "",
          scale: "",
          message: "",
        });
      } else {
        const data = await res.json();
        setErrorMsg(data.error || "Failed to record inquiry.");
      }
    } catch (err: any) {
      setErrorMsg("A network or transmission error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      {submitted ? (
        <div className="p-8 md:p-12 bg-surface-alt border border-border-hairline space-y-4 animate-in fade-in">
          <div className="flex items-center gap-3 text-charcoal">
            <CheckCircle2 size={24} />
            <h4 className="font-headline text-2xl">Dossier Successfully Logged</h4>
          </div>
          <p className="font-body text-sm text-on-surface-variant font-light max-w-lg leading-relaxed">
            Your architectural inquiry has been recorded in our monograph register. Our partners review new prospective commissions every Tuesday and will follow up with formal preliminary coordinates.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="pt-4 font-label-caps text-label-caps uppercase tracking-[0.2em] text-charcoal underline hover:text-muted"
          >
            Submit Another Inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-8">
          {errorMsg && (
            <div className="p-4 bg-error-container/20 border border-error text-error text-xs font-label-caps">
              {errorMsg}
            </div>
          )}

          {/* Row 1: Name & Contact */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="relative">
              <label
                className="font-label-caps text-label-caps uppercase tracking-widest text-muted block mb-2"
                htmlFor="full-name"
              >
                Commissioning Entity / Full Name *
              </label>
              <input
                id="full-name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Tarun Singhania"
                className="w-full bg-transparent border-b border-border-hairline focus:border-charcoal pb-2 font-body text-charcoal placeholder:text-outline-variant outline-none transition-colors rounded-none text-sm"
              />
            </div>
            <div className="relative">
              <label
                className="font-label-caps text-label-caps uppercase tracking-widest text-muted block mb-2"
                htmlFor="email"
              >
                Direct Electronic Address *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="e.g. liaison@singhania.in"
                className="w-full bg-transparent border-b border-border-hairline focus:border-charcoal pb-2 font-body text-charcoal placeholder:text-outline-variant outline-none transition-colors rounded-none text-sm"
              />
            </div>
          </div>

          {/* Row 2: Typology & Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="relative">
              <label
                className="font-label-caps text-label-caps uppercase tracking-widest text-muted block mb-2"
                htmlFor="typology"
              >
                Project Typology *
              </label>
              <select
                id="typology"
                name="typology"
                required
                value={formData.typology}
                onChange={handleChange}
                className="w-full bg-transparent border-b border-border-hairline focus:border-charcoal pb-2 font-body text-charcoal outline-none transition-colors rounded-none appearance-none cursor-pointer text-sm"
              >
                <option value="" disabled className="text-muted">
                  Select Typology
                </option>
                <option value="Private Residence & Estate">Private Residence &amp; Estate</option>
                <option value="Cultural & Civic Institution">Cultural &amp; Civic Institution</option>
                <option value="Territorial Masterplan">Territorial &amp; Regional Masterplan</option>
                <option value="Workplace & Mixed Use">Workplace, Hospitality &amp; Mixed Use</option>
                <option value="Adaptive Reuse & Conservation">Adaptive Reuse &amp; Conservation</option>
              </select>
            </div>
            <div className="relative">
              <label
                className="font-label-caps text-label-caps uppercase tracking-widest text-muted block mb-2"
                htmlFor="location"
              >
                Site Location / Cadastral Context *
              </label>
              <input
                id="location"
                name="location"
                type="text"
                required
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Almora, Uttarakhand or Whitefield, BLR"
                className="w-full bg-transparent border-b border-border-hairline focus:border-charcoal pb-2 font-body text-charcoal placeholder:text-outline-variant outline-none transition-colors rounded-none text-sm"
              />
            </div>
          </div>

          {/* Row 3: Scale */}
          <div className="relative">
            <label
              className="font-label-caps text-label-caps uppercase tracking-widest text-muted block mb-2"
              htmlFor="scale"
            >
              Estimated Spatial Scale (Built Area or Plot Size)
            </label>
            <input
              id="scale"
              name="scale"
              type="text"
              value={formData.scale}
              onChange={handleChange}
              placeholder="e.g. 1,200 sq.m / 2.5 Acres"
              className="w-full bg-transparent border-b border-border-hairline focus:border-charcoal pb-2 font-body text-charcoal placeholder:text-outline-variant outline-none transition-colors rounded-none text-sm"
            />
          </div>

          {/* Row 4: Narrative / Message */}
          <div className="relative">
            <label
              className="font-label-caps text-label-caps uppercase tracking-widest text-muted block mb-2"
              htmlFor="message"
            >
              Spatial Intent, Topography, &amp; Commission Brief *
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              required
              value={formData.message}
              onChange={handleChange}
              placeholder="Outline the client aspirations, microclimate notes, timeline expectations, or physical site characteristics..."
              className="w-full bg-transparent border-b border-border-hairline focus:border-charcoal pb-2 font-body text-charcoal placeholder:text-outline-variant outline-none transition-colors rounded-none text-sm resize-none"
            />
          </div>

          {/* Submit Action */}
          <div className="pt-4 flex items-center justify-between">
            <span className="font-label-caps text-label-caps text-muted uppercase tracking-wider text-[0.625rem]">
              * Confidential Studio Inscription
            </span>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-3 px-8 py-4 bg-charcoal text-canvas hover:bg-graphite disabled:opacity-50 transition-colors font-label-caps text-label-caps uppercase tracking-[0.2em] cursor-pointer"
            >
              <span>{loading ? "Transmitting..." : "Dispatch Dossier"}</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

