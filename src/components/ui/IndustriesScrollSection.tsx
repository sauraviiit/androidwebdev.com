"use client";

import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { IndustryPageData } from "@/lib/content/fallback";
import type { MediaAsset } from "@/lib/media/registry";

export function IndustriesScrollSection({
  industries,
  visualMap,
}: {
  industries: IndustryPageData[];
  visualMap: Record<string, MediaAsset>;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const featuredIndustries = industries.slice(0, 8);
  const activeIndustry =
    featuredIndustries[activeIndex] ?? industries[0];

  useEffect(() => {
    if (window.innerWidth < 1024) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idxAttr = entry.target.getAttribute("data-industry-idx");
            if (idxAttr !== null) {
              setActiveIndex(Number.parseInt(idxAttr, 10));
            }
          }
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: 0.1,
      }
    );

    for (const el of itemRefs.current) {
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [featuredIndustries.length]);

  const activeVisual =
    visualMap[activeIndustry?.slug || ""] ??
    Object.values(visualMap)[activeIndex % Math.max(1, Object.keys(visualMap).length)];

  return (
    <div>
      <div className="mb-12 max-w-3xl">
        <p className="label-uppercase text-[#0066FF]">21 Industry Verticals</p>
        <h2 className="heading-h2 clip-reveal-heading mt-2 text-white">
          Solving Complex Challenges Across Every Major Sector
        </h2>
      </div>

      {/* Two-Column Scroll-Linked Sticky Layout (Desktop Sticky, Mobile Stacked) */}
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Left Sticky Showcase Column */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-white/12 bg-[#121212] p-6 lg:sticky lg:top-24">
            {activeVisual ? (
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-black">
                <Image
                  key={activeIndustry?.slug}
                  src={activeVisual.src}
                  alt={activeIndustry?.title || activeVisual.alt}
                  width={activeVisual.width}
                  height={activeVisual.height}
                  loading="lazy"
                  className="h-full w-full object-cover transition-opacity duration-300 ease-in-out"
                />
              </div>
            ) : null}

            {activeIndustry ? (
              <div
                key={activeIndustry.slug}
                className="mt-6 transition-opacity duration-300 ease-in-out"
              >
                <div className="flex flex-wrap gap-1.5">
                  {activeIndustry.complianceBadges.slice(0, 3).map((badge) => (
                    <span
                      key={badge}
                      className="inline-flex items-center gap-1 rounded-full border border-[#0066FF]/40 bg-[#0066FF]/15 px-2.5 py-0.5 font-mono text-[11px] text-[#7ab3ff]"
                    >
                      <ShieldCheck className="h-3 w-3" />
                      {badge}
                    </span>
                  ))}
                </div>

                <h3 className="mt-4 text-2xl font-bold text-white">
                  {activeIndustry.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {activeIndustry.summary}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Link
                    href={`/industries/${activeIndustry.slug}`}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#0066FF] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0052CC]"
                  >
                    Explore Sector Blueprint{" "}
                    <ArrowRight className="arrow-move h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/cost-calculator"
                    className="text-xs font-semibold text-slate-300 hover:text-white"
                  >
                    Estimate Scope ↗
                  </Link>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        {/* Right Scroll-Linked Sector Tabs */}
        <div className="space-y-4 lg:col-span-7">
          {featuredIndustries.map((industry, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={industry.slug}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                data-industry-idx={idx}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                className={`cursor-pointer rounded-2xl border p-5 transition duration-300 ${
                  isActive
                    ? "border-[#0066FF] bg-[#121212] shadow-lg shadow-blue-950/30"
                    : "border-white/10 bg-[#070707] hover:border-white/25"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs text-[#0066FF]">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-white">
                      {industry.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {industry.summary}
                    </p>
                  </div>
                  <Link
                    href={`/industries/${industry.slug}`}
                    aria-label={`Open ${industry.title}`}
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition ${
                      isActive
                        ? "border-[#0066FF] bg-[#0066FF] text-white"
                        : "border-white/15 text-slate-400 hover:border-white hover:text-white"
                    }`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Compact Remaining Industry Sector Links (All 21 Verticals Accessible) */}
      {industries.length > featuredIndustries.length ? (
        <div className="mt-12 border-t border-white/12 pt-8">
          <p className="label-uppercase mb-4 text-slate-400">
            All Remaining Specialized Sectors
          </p>
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {industries.slice(featuredIndustries.length).map((sector) => (
              <Link
                key={sector.slug}
                href={`/industries/${sector.slug}`}
                className="group flex items-center justify-between rounded-xl border border-white/10 bg-[#121212] px-4 py-3 text-xs font-semibold text-slate-200 transition hover:border-[#0066FF] hover:text-white"
              >
                <span>{sector.title}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-500 transition group-hover:text-[#0066FF]" />
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
