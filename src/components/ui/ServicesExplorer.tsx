"use client";

import {
  ArrowUpRight,
  BrainCircuit,
  Compass,
  Shield,
  Smartphone,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

interface ServiceColumn {
  id: string;
  title: string;
  description: string;
  icon: typeof Compass;
  offsetPx: number;
  subLinks: { label: string; href: string }[];
}

const SERVICE_COLUMNS: ServiceColumn[] = [
  {
    id: "consulting",
    title: "Strategic Product Consulting",
    description:
      "Validate architecture, system boundaries, and compliance roadmaps before scaling engineering spend.",
    icon: Compass,
    offsetPx: 0,
    subLinks: [
      { label: "UI/UX & Design Systems", href: "/services/ui-ux-product-design" },
      { label: "Technical Discovery Blueprints", href: "/services/ui-ux-product-design" },
      { label: "Legacy App Modernization", href: "/cost-to-build/nextjs-vs-wordpress-enterprise-saas" },
      { label: "MVP Cost & Sprint Scoping", href: "/cost-calculator" },
    ],
  },
  {
    id: "engineering",
    title: "Mobile & Web Engineering",
    description:
      "Ship 60fps Kotlin Android apps and RSC-first Next.js edge platforms engineered for Lighthouse 95+.",
    icon: Smartphone,
    offsetPx: 40,
    subLinks: [
      { label: "Native Android (Kotlin)", href: "/services/android-app-development" },
      { label: "Next.js App Router & SaaS", href: "/services/nextjs-web-platforms" },
      { label: "Sanity CMS + On-Demand ISR", href: "/guides/nextjs-seo-silo-architecture" },
      { label: "Dedicated Agile Engineering Pods", href: "/services/dedicated-engineering-teams" },
    ],
  },
  {
    id: "ai-data",
    title: "Agentic AI & Data Platforms",
    description:
      "Deploy production multi-agent workflows, citation-grounded RAG, and on-device Android intelligence.",
    icon: BrainCircuit,
    offsetPx: 80,
    subLinks: [
      { label: "Multi-Agent Orchestration", href: "/services/ai-and-generative-ai" },
      { label: "Enterprise Private RAG", href: "/services/ai-and-generative-ai" },
      { label: "HIPAA AI Medical Chatbots", href: "/cost-to-build/hipaa-compliant-ai-medical-chatbot" },
      { label: "On-Device Mobile Vision & ML", href: "/services/android-app-development" },
    ],
  },
  {
    id: "cloud-sec",
    title: "Cloud Edge & Compliance",
    description:
      "Operate globally on Cloudflare Workers with Turnstile WAF protection, HMAC webhooks, and strict CSP.",
    icon: Shield,
    offsetPx: 120,
    subLinks: [
      { label: "Cloudflare Workers Runtime", href: "/services/edge-apis-and-cloud" },
      { label: "HIPAA & PCI-DSS Architecture", href: "/industries/healthcare-and-telemedicine" },
      { label: "Zero-Trust API & Turnstile", href: "/services/edge-apis-and-cloud" },
      { label: "Automated CI & Lighthouse Gates", href: "/blog/rsc-first-nextjs-on-cloudflare" },
    ],
  },
];

export function ServicesExplorer() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      const raf = requestAnimationFrame(() => setScrollProgress(1));
      return () => cancelAnimationFrame(raf);
    }

    let rafId = 0;

    function updateScroll() {
      const el = sectionRef.current;
      if (!el) return;
      if (window.innerWidth < 1024) {
        setScrollProgress(1);
        return;
      }

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when top enters lower viewport, 1 when upper half aligns cleanly
      const raw = (vh * 0.85 - rect.top) / (vh * 0.55);
      const clamped = Math.max(0, Math.min(1, raw));
      setScrollProgress(clamped);
    }

    function onScroll() {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateScroll);
    }

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={sectionRef} className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 lg:pb-16">
      {SERVICE_COLUMNS.map((col) => {
        const Icon = col.icon;
        const translateY = Math.round(col.offsetPx * (1 - scrollProgress));
        return (
          <article
            key={col.id}
            style={{
              transform: `translate3d(0, ${translateY}px, 0)`,
            }}
            className="flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-7 shadow-sm transition-shadow duration-300 will-change-transform hover:shadow-xl"
          >
            <div>
              <div className="inline-grid h-12 w-12 place-items-center rounded-full bg-[#0066FF]/10 text-[#0066FF]">
                <Icon className="h-5 w-5" />
              </div>

              <h3 className="mt-5 text-xl font-bold tracking-tight text-slate-950">
                {col.title}
              </h3>

              <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
                {col.description}
              </p>
            </div>

            <ul className="mt-7 space-y-1">
              {col.subLinks.map((sub) => (
                <li key={sub.label}>
                  <Link
                    href={sub.href}
                    className="group flex items-center justify-between border-b border-dashed border-gray-300 py-3 text-sm font-medium text-slate-800 transition hover:text-[#0066FF]"
                  >
                    <span>{sub.label}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#0066FF] opacity-0 transition-all duration-200 group-hover:translate-x-1 group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </article>
        );
      })}
    </div>
  );
}
