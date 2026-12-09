"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import type { CaseStudyData } from "@/lib/content/fallback";
import type { MediaAsset } from "@/lib/media/registry";

export interface PortfolioItem extends CaseStudyData {
  resolvedMedia: MediaAsset;
}

const CATEGORIES = ["All", "FinTech", "Healthcare AI", "Mobile Commerce"] as const;

const CARD_THEMES = [
  "linear-gradient(155deg, #0c2661 0%, #07122e 100%)",
  "linear-gradient(155deg, #063b2c 0%, #051614 100%)",
  "linear-gradient(155deg, #2b1644 0%, #11091f 100%)",
  "linear-gradient(155deg, #3a1420 0%, #14080e 100%)",
];

export function PortfolioShowcase({ items }: { items: PortfolioItem[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [dragOffsetPx, setDragOffsetPx] = useState<number>(0);
  const [isDragging, setIsDragging] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragStartX = useRef<number | null>(null);
  const [cursor, setCursor] = useState<{ x: number; y: number; visible: boolean }>({
    x: 0,
    y: 0,
    visible: false,
  });

  const filtered =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);

  const count = filtered.length;
  const safeIndex = count === 0 ? 0 : activeIndex % count;

  function stepCarousel(delta: number) {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev + delta + count) % count);
  }

  function getCircularDelta(idx: number) {
    if (count <= 1) return 0;
    let diff = idx - safeIndex;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  }

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    dragStartX.current = e.clientX;
    setIsDragging(true);
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const rect = stageRef.current?.getBoundingClientRect();
    if (rect) {
      setCursor({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        visible: true,
      });
    }

    if (dragStartX.current !== null) {
      setDragOffsetPx(e.clientX - dragStartX.current);
    }
  }

  function handlePointerUp() {
    if (dragStartX.current !== null) {
      if (dragOffsetPx > 60) {
        stepCarousel(-1);
      } else if (dragOffsetPx < -60) {
        stepCarousel(1);
      }
    }
    dragStartX.current = null;
    setDragOffsetPx(0);
    setIsDragging(false);
  }

  return (
    <div>
      {/* Top Bar: Left/Right 44px circular arrows + Horizontal Filter Pills */}
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="label-uppercase text-[#0066FF]">
            Featured Work &amp; Case Studies
          </p>
          <h2 className="heading-h2 mt-2 text-white">
            Innovation, Engineered by AndroidWebDev
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat);
                    setActiveIndex(0);
                  }}
                  className={`rounded-full px-5 py-2 text-xs font-semibold transition ${
                    isActive
                      ? "bg-white text-black shadow-md"
                      : "border border-white/12 bg-[#121212] text-gray-400 hover:border-white/30 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {count > 1 ? (
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => stepCarousel(-1)}
                aria-label="Previous case study"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-[#121212] text-white transition hover:border-[#0066FF] hover:bg-[#0066FF]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => stepCarousel(1)}
                aria-label="Next case study"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-[#121212] text-white transition hover:border-[#0066FF] hover:bg-[#0066FF]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ) : null}
        </div>
      </div>

      {/* DESKTOP 3D CURVED ARC DRAGGABLE STAGE */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={() => {
          handlePointerUp();
          setCursor((c) => ({ ...c, visible: false }));
        }}
        className="relative hidden min-h-[530px] select-none items-center justify-center overflow-hidden py-8 md:flex"
      >
        {/* Custom Floating Cursor Follower Pill */}
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(${cursor.x + 14}px, ${cursor.y - 18}px, 0)`,
          }}
          className={`pointer-events-none absolute left-0 top-0 z-40 hidden items-center gap-1.5 rounded-full border border-white/20 bg-black/90 px-4 py-2 text-xs font-semibold text-white shadow-2xl backdrop-blur-md transition-opacity duration-150 lg:inline-flex ${
            cursor.visible ? "opacity-100" : "opacity-0"
          }`}
        >
          <span>View case study</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[#0066FF]" />
        </div>

        <div className="relative h-[470px] w-full max-w-[1160px]">
          {filtered.map((item, idx) => {
            const delta = getCircularDelta(idx);
            const dragProgress = Math.max(-1, Math.min(1, dragOffsetPx / 260));
            const effectivePos = delta + dragProgress;
            const rotateDeg = effectivePos * 15;
            const translateY = Math.abs(effectivePos) * 45;
            const translateX = effectivePos * 390;
            const scale = delta === 0 ? 1 : 0.92;
            const zIndex = delta === 0 ? 20 : 10 - Math.abs(delta);
            const opacity = Math.abs(delta) > 1 && count > 3 ? 0 : 1;
            const bgStyle = CARD_THEMES[idx % CARD_THEMES.length];

            return (
              <div
                key={item.slug}
                style={{
                  transform: `translate3d(calc(-50% + ${translateX}px), ${translateY}px, 0) rotate(${rotateDeg}deg) scale(${scale})`,
                  zIndex,
                  opacity,
                  background: bgStyle,
                  transition: isDragging
                    ? "none"
                    : "transform 480ms cubic-bezier(0.22, 1, 0.36, 1), opacity 300ms ease",
                }}
                className="absolute left-1/2 top-0 flex h-[455px] w-[380px] flex-col justify-between overflow-hidden rounded-3xl border border-white/15 p-6 shadow-2xl"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/20 bg-black/35 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
                      {item.clientName}
                    </span>
                    <span className="text-[11px] font-medium text-slate-300">
                      {item.category || "Architecture"}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold leading-snug text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-200">
                    {item.architectureSummary}
                  </p>

                  {/* 2 Bold KPI Stats */}
                  <div className="mt-4 grid grid-cols-2 gap-3 border-y border-white/15 py-3">
                    {item.roiMetrics.slice(0, 2).map((metric) => (
                      <div key={metric.label}>
                        <p className="text-xl font-extrabold text-white">
                          {metric.value}
                        </p>
                        <p className="text-[11px] text-slate-300">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Rounded Mockup Preview + Click Overlay */}
                <Link
                  href={`/case-studies/${item.slug}`}
                  className="group relative mt-4 block aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/15 bg-black"
                >
                  <Image
                    src={item.resolvedMedia.src}
                    alt={item.resolvedMedia.alt}
                    width={item.resolvedMedia.width}
                    height={item.resolvedMedia.height}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-black/80 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                    Inspect <ArrowUpRight className="h-3 w-3 text-[#0066FF]" />
                  </span>
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      {/* MOBILE HORIZONTAL TOUCH-SWIPE SLIDER (< 768px) */}
      <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 md:hidden">
        {filtered.map((item, idx) => (
          <Link
            key={item.slug}
            href={`/case-studies/${item.slug}`}
            style={{ background: CARD_THEMES[idx % CARD_THEMES.length] }}
            className="flex w-[84vw] max-w-[340px] shrink-0 snap-center flex-col justify-between rounded-3xl border border-white/15 p-5 shadow-xl"
          >
            <div>
              <span className="rounded-full border border-white/20 bg-black/35 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                {item.clientName}
              </span>
              <h3 className="mt-3 text-lg font-bold text-white">{item.title}</h3>
              <p className="mt-1.5 line-clamp-2 text-xs text-slate-200">
                {item.architectureSummary}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-3 border-y border-white/15 py-2.5">
                {item.roiMetrics.slice(0, 2).map((m) => (
                  <div key={m.label}>
                    <p className="text-lg font-extrabold text-white">{m.value}</p>
                    <p className="text-[10px] text-slate-300">{m.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative mt-4 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-white/15 bg-black">
              <Image
                src={item.resolvedMedia.src}
                alt={item.resolvedMedia.alt}
                width={item.resolvedMedia.width}
                height={item.resolvedMedia.height}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </Link>
        ))}
      </div>

      {/* Pagination Dots */}
      {count > 1 ? (
        <div className="mt-4 flex justify-center gap-2">
          {filtered.map((item, idx) => (
            <button
              key={item.slug}
              type="button"
              aria-label={`Select ${item.title}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 rounded-full transition-all ${
                idx === safeIndex
                  ? "w-7 bg-[#0066FF]"
                  : "w-2 bg-white/25 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
