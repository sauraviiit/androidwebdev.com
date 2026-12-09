"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { CaseStudyData } from "@/lib/content/fallback";
import type { MediaAsset } from "@/lib/media/registry";

export interface PortfolioItem extends CaseStudyData {
  resolvedMedia: MediaAsset;
}

const CATEGORIES = ["All", "FinTech", "Healthcare AI", "Mobile Commerce"] as const;

export function PortfolioShowcase({ items }: { items: PortfolioItem[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const filtered =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);

  const safeIndex = activeIndex >= filtered.length ? 0 : activeIndex;

  function handlePrev() {
    setActiveIndex((prev) =>
      prev <= 0 ? Math.max(0, filtered.length - 1) : prev - 1
    );
  }

  function handleNext() {
    setActiveIndex((prev) =>
      prev >= filtered.length - 1 ? 0 : prev + 1
    );
  }

  const featured = filtered[safeIndex];

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[#146ef5]">
            Featured Work &amp; Architecture Blueprints
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Innovation, Engineered by AndroidWebDev
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setActiveCategory(cat);
                  setActiveIndex(0);
                }}
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                  activeCategory === cat
                    ? "border-[#146ef5] bg-[#146ef5] text-white"
                    : "border-white/10 bg-[#0a0e17] text-slate-300 hover:border-white/25"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filtered.length > 1 ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous case study"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-[#0a0e17] text-white transition hover:border-[#146ef5] hover:bg-[#146ef5]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next case study"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-[#0a0e17] text-white transition hover:border-[#146ef5] hover:bg-[#146ef5]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ) : null}
        </div>
      </div>

      {/* Interactive Featured Carousel Hero Card */}
      {featured ? (
        <div className="mb-8 overflow-hidden rounded-3xl border border-white/10 bg-[#0a0e17] shadow-2xl">
          <div className="grid items-center lg:grid-cols-12">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-black lg:col-span-7">
              <Image
                src={featured.resolvedMedia.src}
                alt={featured.resolvedMedia.alt}
                width={featured.resolvedMedia.width}
                height={featured.resolvedMedia.height}
                className="h-full w-full object-cover transition duration-500"
              />
            </div>

            <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-5">
              <div>
                <span className="inline-block rounded-full border border-[#146ef5]/35 bg-[#146ef5]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#7ab3ff]">
                  {featured.category || "Case Study"} &middot;{" "}
                  {featured.clientName}
                </span>
                <h3 className="mt-4 text-2xl font-bold text-white sm:text-3xl">
                  {featured.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {featured.architectureSummary}
                </p>

                <div className="mt-6 grid grid-cols-3 gap-3 border-y border-white/10 py-4">
                  {featured.roiMetrics.map((m) => (
                    <div key={m.label}>
                      <p className="text-xl font-extrabold text-[#4d94ff]">
                        {m.value}
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-400">
                        {m.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between">
                <Link
                  href={`/case-studies/${featured.slug}`}
                  className="group inline-flex items-center gap-2 rounded-full bg-[#146ef5] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-600"
                >
                  View Case Study{" "}
                  <ArrowUpRight className="arrow-move h-3.5 w-3.5" />
                </Link>

                <div className="flex items-center gap-1.5">
                  {filtered.map((item, idx) => (
                    <button
                      key={item.slug}
                      type="button"
                      aria-label={`Show ${item.title}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`h-2 rounded-full transition-all ${
                        idx === safeIndex
                          ? "w-6 bg-[#146ef5]"
                          : "w-2 bg-slate-700 hover:bg-slate-500"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* Secondary Grid Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        {filtered.map((item, idx) => (
          <Link
            key={item.slug}
            href={`/case-studies/${item.slug}`}
            onMouseEnter={() => setActiveIndex(idx)}
            className={`group flex flex-col overflow-hidden rounded-2xl border bg-[#0a0e17] transition ${
              idx === safeIndex
                ? "border-[#146ef5]/70"
                : "border-white/10 hover:border-[#146ef5]/50"
            }`}
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-black">
              <Image
                src={item.resolvedMedia.src}
                alt={item.resolvedMedia.alt}
                width={item.resolvedMedia.width}
                height={item.resolvedMedia.height}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#4d94ff]">
                  {item.clientName}
                </p>
                <h3 className="mt-1.5 text-lg font-bold text-white">
                  {item.title}
                </h3>
              </div>

              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#4d94ff]">
                Explore Blueprint <ArrowRight className="arrow-move h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
