"use client";

import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { useState } from "react";
import type { CaseStudyData } from "@/lib/content/fallback";

export function TestimonialCarousel({ items }: { items: CaseStudyData[] }) {
  const [index, setIndex] = useState(0);

  if (items.length === 0) return null;

  const active = items[index % items.length]!;

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[#146ef5]">
            Client Feedback Template
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Words From Our Product &amp; Engineering Partners
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous testimonial"
            onClick={() =>
              setIndex((prev) => (prev <= 0 ? items.length - 1 : prev - 1))
            }
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-[#0a0e17] text-white transition hover:border-[#146ef5] hover:bg-[#146ef5]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next testimonial"
            onClick={() =>
              setIndex((prev) => (prev >= items.length - 1 ? 0 : prev + 1))
            }
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-[#0a0e17] text-white transition hover:border-[#146ef5] hover:bg-[#146ef5]"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Active Spotlight Testimonial + 3-Card Row */}
      <blockquote className="mb-6 rounded-3xl border border-[#146ef5]/35 bg-gradient-to-br from-[#0d1526] to-[#080c14] p-7 sm:p-9">
        <Quote className="h-7 w-7 text-[#146ef5]" />
        <p className="mt-4 text-lg leading-relaxed text-white sm:text-xl">
          &ldquo;
          {active.testimonial?.quote || active.architectureSummary}
          &rdquo;
        </p>
        <footer className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs">
          <div>
            <p className="text-sm font-bold text-white">
              {active.testimonial?.author || "Engineering Lead"}
            </p>
            <p className="text-slate-400">
              {active.testimonial?.role || active.clientName}
            </p>
          </div>
          <div className="flex gap-1.5">
            {items.map((item, idx) => (
              <button
                key={item.slug}
                type="button"
                aria-label={`Testimonial ${idx + 1}`}
                onClick={() => setIndex(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === index % items.length
                    ? "w-6 bg-[#146ef5]"
                    : "w-2 bg-slate-700"
                }`}
              />
            ))}
          </div>
        </footer>
      </blockquote>
    </div>
  );
}
