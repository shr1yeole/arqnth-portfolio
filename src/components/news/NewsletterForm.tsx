"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="p-4 bg-canvas/10 border border-canvas/20 font-label-caps text-label-caps uppercase tracking-wider text-canvas text-xs animate-in fade-in">
        Your dispatch request has been registered in the studio archive.
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto"
    >
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="architect@practice.org"
        className="w-full sm:w-auto flex-grow px-5 py-3.5 bg-canvas/10 border border-canvas/20 text-canvas font-body text-sm placeholder:text-canvas/40 focus:outline-none focus:border-canvas"
      />
      <button
        type="submit"
        className="w-full sm:w-auto px-8 py-3.5 bg-canvas text-charcoal hover:bg-surface-alt font-label-caps text-label-caps uppercase tracking-[0.2em] transition-colors whitespace-nowrap cursor-pointer"
      >
        Subscribe
      </button>
    </form>
  );
}

