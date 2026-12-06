"use client";

import { ArrowRight } from "lucide-react";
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

  const filtered =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            Featured Portfolio &amp; Architecture Blueprints
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
            Product engineering built for measurable ROI
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                activeCategory === cat
                  ? "border-emerald-400 bg-emerald-400/15 text-emerald-300"
                  : "border-slate-800 bg-slate-900/80 text-slate-300 hover:border-slate-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {filtered.map((item) => (
          <Link
            key={item.slug}
            href={`/case-studies/${item.slug}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/75 transition hover:border-emerald-400/45"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-800 bg-slate-950">
              <Image
                src={item.resolvedMedia.src}
                alt={item.resolvedMedia.alt}
                width={item.resolvedMedia.width}
                height={item.resolvedMedia.height}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-sky-300">
                  {item.clientName}
                </p>
                <h3 className="mt-1.5 text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-300">
                  {item.architectureSummary}
                </p>
              </div>

              <div className="mt-5 border-t border-slate-800/80 pt-4">
                <div className="flex flex-wrap gap-3 text-xs">
                  {item.roiMetrics.slice(0, 2).map((m) => (
                    <span key={m.label} className="text-slate-300">
                      <strong className="text-emerald-300">{m.value}</strong>{" "}
                      {m.label}
                    </span>
                  ))}
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-emerald-300">
                  View Case Study <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
