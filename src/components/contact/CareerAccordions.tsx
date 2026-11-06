"use client";

import { useState } from "react";
import { CareerOpening } from "@/types";
import { ChevronDown, ArrowUpRight } from "lucide-react";

interface CareerAccordionsProps {
  careers: CareerOpening[];
}

export default function CareerAccordions({ careers }: CareerAccordionsProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="w-full space-y-4">
      {careers.map((career, idx) => {
        const isOpen = openIndex === idx;

        return (
          <div
            key={career.id}
            className="border border-border-hairline bg-canvas transition-colors"
          >
            {/* Header Accordion Bar */}
            <button
              onClick={() => toggle(idx)}
              className="w-full p-6 sm:p-8 flex items-center justify-between text-left focus:outline-none cursor-pointer hover:bg-surface-alt transition-colors"
              aria-expanded={isOpen}
            >
              <div className="space-y-1 pr-4">
                <div className="flex items-center gap-3 font-label-caps text-label-caps uppercase tracking-widest text-muted text-[0.625rem]">
                  <span>0{idx + 1} // POSITION</span>
                  <span>•</span>
                  <span>{career.location}</span>
                  {career.commitment && <span>• {career.commitment}</span>}
                </div>
                <h4 className="font-headline text-xl sm:text-2xl text-charcoal">
                  {career.title}
                </h4>
              </div>

              <div
                className={`w-8 h-8 rounded-full border border-border-hairline flex items-center justify-center text-charcoal transition-transform duration-300 ${
                  isOpen ? "rotate-180 bg-charcoal text-canvas" : ""
                }`}
              >
                <ChevronDown size={16} />
              </div>
            </button>

            {/* Accordion Content */}
            {isOpen && (
              <div className="px-6 sm:px-8 pb-8 pt-2 border-t border-border-hairline space-y-6 animate-in fade-in duration-200">
                <p className="font-body text-sm text-on-surface-variant font-light leading-relaxed">
                  {career.description}
                </p>

                {career.responsibilities && (
                  <div className="space-y-2">
                    <span className="font-label-caps text-label-caps uppercase tracking-wider text-charcoal block">
                      Core Responsibilities:
                    </span>
                    <ul className="list-disc list-inside space-y-1 font-body text-xs text-on-surface-variant font-light leading-relaxed pl-1">
                      {career.responsibilities.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {career.qualifications && (
                  <div className="space-y-2">
                    <span className="font-label-caps text-label-caps uppercase tracking-wider text-charcoal block">
                      Qualifications &amp; Sensibility:
                    </span>
                    <ul className="list-disc list-inside space-y-1 font-body text-xs text-on-surface-variant font-light leading-relaxed pl-1">
                      {career.qualifications.map((q, i) => (
                        <li key={i}>{q}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="p-4 bg-surface-alt border border-border-hairline space-y-2">
                  <span className="font-label-caps text-label-caps uppercase tracking-widest text-muted block text-[0.625rem]">
                    Application Instructions
                  </span>
                  <p className="font-body text-xs text-on-surface-variant font-light">
                    {career.application_instructions}
                  </p>
                  <a
                    href={`mailto:careers@arqnth.com?subject=Application: ${encodeURIComponent(
                      career.title
                    )}`}
                    className="inline-flex items-center gap-1.5 font-label-caps text-label-caps uppercase tracking-wider text-charcoal underline hover:text-muted pt-1 block"
                  >
                    <span>Transmit Portfolio to careers@arqnth.com</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

