"use client";

import { useEffect, useRef, useState } from "react";

interface MetricItem {
  target: number;
  suffix?: string;
  prefix?: string;
  label: string;
}

const METRICS: MetricItem[] = [
  { target: 95, suffix: "+", label: "Mobile Lighthouse Target" },
  { target: 21, suffix: "", label: "Industry Verticals Covered" },
  { target: 2, prefix: "< ", suffix: "s", label: "Sanity On-Demand ISR Refresh" },
  { target: 100, suffix: "%", label: "Client IP & Code Ownership" },
];

function CountNumber({
  target,
  prefix = "",
  suffix = "",
  active,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  active: boolean;
}) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!active) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      const id = requestAnimationFrame(() => setVal(target));
      return () => cancelAnimationFrame(id);
    }

    const duration = 900;
    const start = performance.now();
    let rafId = 0;

    function tick(now: number) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, target]);

  return (
    <span>
      {prefix}
      {val}
      {suffix}
    </span>
  );
}

export function AnimatedCounters() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="rounded-3xl border border-white/10 bg-gradient-to-r from-[#090d16] via-[#0e1a33] to-[#090d16] p-8 sm:p-10"
    >
      <h2 className="text-2xl font-bold text-white sm:text-3xl">
        Proven Expertise. Built for Global Production Scale.
      </h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {METRICS.map((m) => (
          <div
            key={m.label}
            className="rounded-2xl border border-white/10 bg-black/45 p-5 transition hover:border-[#146ef5]/50"
          >
            <p className="text-3xl font-extrabold text-[#4d94ff] sm:text-4xl">
              <CountNumber
                target={m.target}
                prefix={m.prefix}
                suffix={m.suffix}
                active={visible}
              />
            </p>
            <p className="mt-1.5 text-xs font-medium text-slate-300">
              {m.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
