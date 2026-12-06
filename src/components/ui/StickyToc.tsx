"use client";

import { Calculator, ListTree } from "lucide-react";
import { useEffect, useState } from "react";

export interface TocHeading {
  id: string;
  label: string;
  level: "h2" | "h3";
}

export function StickyToc({
  headings,
  estimateAnchor = "#cost-table",
}: {
  headings: TocHeading[];
  estimateAnchor?: string;
}) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");

  useEffect(() => {
    if (headings.length === 0) return;

    const elements = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [headings]);

  return (
    <>
      {/* Mobile Jump-to-Estimate floating CTA */}
      <div className="fixed bottom-4 left-4 right-4 z-30 flex justify-center lg:hidden">
        <a
          href={estimateAnchor}
          className="inline-flex items-center gap-2 rounded-full border border-emerald-400/50 bg-[#0b1120]/95 px-5 py-2.5 text-xs font-semibold text-emerald-300 shadow-2xl backdrop-blur-md"
        >
          <Calculator className="h-4 w-4" />
          Jump to Cost Estimate
        </a>
      </div>

      {/* Desktop Sticky Table of Contents */}
      <aside
        aria-label="Table of contents"
        className="hidden lg:block lg:sticky lg:top-24 lg:self-start"
      >
        <div className="rounded-2xl border border-slate-800 bg-slate-900/75 p-5">
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-emerald-400">
            <ListTree className="h-3.5 w-3.5" />
            On This Page
          </div>

          <nav className="mt-4 space-y-1.5">
            {headings.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`block rounded-lg py-1.5 text-xs leading-snug transition ${
                    item.level === "h3" ? "pl-5 pr-2" : "px-2.5 font-medium"
                  } ${
                    isActive
                      ? "bg-emerald-400/15 text-emerald-300"
                      : "text-slate-400 hover:text-slate-100"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <a
            href={estimateAnchor}
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 px-3.5 py-2.5 text-xs font-semibold text-slate-950 transition hover:bg-emerald-300"
          >
            <Calculator className="h-3.5 w-3.5" />
            Jump to Cost Estimate
          </a>
        </div>
      </aside>
    </>
  );
}
