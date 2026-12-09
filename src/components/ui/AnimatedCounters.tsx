"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface MetricCardItem {
  target: number;
  suffix?: string;
  prefix?: string;
  label: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
}

const STAT_CARDS: MetricCardItem[] = [
  {
    target: 95,
    suffix: "+",
    label: "LIGHTHOUSE BUDGET",
    description:
      "Hard Core Web Vitals CI gate enforcing sub-1.8s LCP across Next.js mobile & desktop builds.",
    imageSrc: "/media/project-fintech.jpg",
    imageAlt: "FinTech Mobile and Web Performance Telemetry",
  },
  {
    target: 21,
    suffix: "",
    label: "INDUSTRY VERTICALS",
    description:
      "Dedicated compliance and domain architectures spanning HIPAA HealthTech to PCI-DSS FinTech.",
    imageSrc: "/media/project-health.jpg",
    imageAlt: "Healthcare & Telemedicine Platform Showcase",
  },
  {
    target: 2,
    prefix: "<",
    suffix: "s",
    label: "SANITY ON-DEMAND ISR",
    description:
      "HMAC-verified webhook cache invalidation refreshing updated routes across Cloudflare edge.",
    imageSrc: "/media/ai-lab-cinematic.jpg",
    imageAlt: "Edge AI and Instant Content Publishing Pipeline",
  },
  {
    target: 100,
    suffix: "%",
    label: "IP & CODE OWNERSHIP",
    description:
      "Clean GitHub commits, strict TypeScript contracts, and zero-lock-in portable cloud infra.",
    imageSrc: "/media/project-commerce.jpg",
    imageAlt: "Omnichannel Android Commerce Architecture",
  },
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
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="label-uppercase text-[#0066FF]">
            Production Engineering Benchmarks
          </p>
          <h2 className="heading-h2 mt-2 text-white">
            Proven Expertise. Built for Global Production Scale.
          </h2>
        </div>
      </div>

      {/* Horizontally Scrollable Split Stats Strip (4-Col Desktop / Scroll Strip Mobile) */}
      <div className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 lg:grid lg:grid-cols-4 lg:overflow-visible">
        {STAT_CARDS.map((card) => (
          <article
            key={card.label}
            className="flex min-w-[290px] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#121212] transition hover:border-[#0066FF]/60 lg:min-w-0"
          >
            {/* Upper Half: 56px Metric + Uppercase Label + 2-Line Description */}
            <div className="p-6">
              <p className="text-[56px] font-bold leading-none tracking-tight text-white">
                <CountNumber
                  target={card.target}
                  prefix={card.prefix}
                  suffix={card.suffix}
                  active={visible}
                />
              </p>
              <p className="label-uppercase mt-4 text-[#0066FF]">
                {card.label}
              </p>
              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-300">
                {card.description}
              </p>
            </div>

            {/* Middle 1px Divider + Lower Half Visual/Collage Image */}
            <div className="relative aspect-[16/9] w-full border-t border-white/10 bg-black">
              <Image
                src={card.imageSrc}
                alt={card.imageAlt}
                width={640}
                height={360}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 hover:scale-105"
              />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
