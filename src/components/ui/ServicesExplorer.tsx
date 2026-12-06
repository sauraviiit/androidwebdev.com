"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

interface ServicePillarGroup {
  id: string;
  title: string;
  summary: string;
  href: string;
  capabilities: string[];
  outcomes: string[];
}

const SERVICE_PILLARS: ServicePillarGroup[] = [
  {
    id: "consulting",
    title: "Strategic Technology Consulting",
    summary:
      "Align product roadmaps, system architecture, and build-vs-buy decisions before committing full engineering budget.",
    href: "/services/ui-ux-product-design",
    capabilities: [
      "Technical Discovery & Architecture Blueprints",
      "UI/UX Product Design & Clickable Prototypes",
      "Legacy Modernization & Cloud Migration Audits",
      "Compliance Readiness (HIPAA, PCI-DSS, SOC 2)",
    ],
    outcomes: [
      "Clear MVP-to-Enterprise Cost & Sprint Roadmap",
      "Zero-surprise API & Database Contracts",
    ],
  },
  {
    id: "engineering",
    title: "Digital Product Development & Engineering",
    summary:
      "Full-lifecycle native Android, iOS, and Next.js web/SaaS engineering built for 60fps mobile UX and 95+ Core Web Vitals.",
    href: "/services/android-app-development",
    capabilities: [
      "Native Android (Kotlin, Jetpack Compose, Material 3)",
      "Custom Web & SaaS Platforms (Next.js App Router, RSC)",
      "Headless CMS Workflows (Sanity.io + On-Demand ISR)",
      "Dedicated Agile Engineering Pods",
    ],
    outcomes: [
      "Sub-1.8s LCP & Automated Lighthouse CI Gates",
      "Weekly Playable APK & Edge Preview Releases",
    ],
  },
  {
    id: "ai-data",
    title: "AI, Data & Analytics",
    summary:
      "Production Generative AI, Agentic Workflows, and grounded RAG pipelines engineered with strict PII/compliance guardrails.",
    href: "/services/ai-and-generative-ai",
    capabilities: [
      "Enterprise Agentic AI & Tool-Use Orchestration",
      "Citation-Grounded RAG Over Private Knowledge Bases",
      "HIPAA-Ready AI Triage & Customer Support Copilots",
      "On-Device Android ML & Telemetry Pipelines",
    ],
    outcomes: [
      "Zero-Retention BAA LLM Routing",
      "Deterministic Validation & Human Escalation Hooks",
    ],
  },
  {
    id: "cloud-sec",
    title: "Cloud Operations & Cybersecurity",
    summary:
      "Edge-native Cloudflare Workers, automated CI/CD pipelines, Turnstile bot protection, and zero-trust API hardening.",
    href: "/services/edge-apis-and-cloud",
    capabilities: [
      "Cloudflare Workers, WAF & Edge Caching",
      "HMAC-Verified Webhooks & Rate-Limited APIs",
      "Strict CSP, HSTS & Security Header Governance",
      "Automated QA, TypeScript & E2E CI Pipelines",
    ],
    outcomes: [
      "Global Edge Execution (<20ms Cold Starts)",
      "Hardened Protection Against Spam & Bot Abuse",
    ],
  },
];

export function ServicesExplorer() {
  const [activeId, setActiveId] = useState<string>(SERVICE_PILLARS[0]!.id);
  const active =
    SERVICE_PILLARS.find((p) => p.id === activeId) ?? SERVICE_PILLARS[0]!;

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div className="space-y-3 lg:col-span-5">
        {SERVICE_PILLARS.map((pillar, idx) => {
          const isSelected = pillar.id === active.id;
          return (
            <button
              key={pillar.id}
              type="button"
              onClick={() => setActiveId(pillar.id)}
              className={`flex w-full items-center justify-between rounded-2xl border p-5 text-left transition ${
                isSelected
                  ? "border-[#146ef5] bg-[#146ef5]/15 text-white"
                  : "border-white/10 bg-[#0a0e17] text-slate-300 hover:border-white/25 hover:text-white"
              }`}
            >
              <div>
                <span className="font-mono text-xs text-[#4d94ff]">
                  0{idx + 1}
                </span>
                <h3 className="mt-1 text-base font-bold sm:text-lg">
                  {pillar.title}
                </h3>
              </div>
              <ArrowRight
                className={`h-4 w-4 shrink-0 transition-transform ${
                  isSelected ? "translate-x-1 text-[#4d94ff]" : "text-slate-500"
                }`}
              />
            </button>
          );
        })}
      </div>

      <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0a0e17] p-7 sm:p-9 lg:col-span-7">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[#4d94ff]">
            Capability Deep-Dive
          </p>
          <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            {active.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
            {active.summary}
          </p>

          <div className="mt-7 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                What We Deliver
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-200">
                {active.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#146ef5]" />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-black/60 p-5">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Measurable Outcomes
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-200">
                {active.outcomes.map((out) => (
                  <li key={out} className="flex items-start gap-2">
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#146ef5]" />
                    <span>{out}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
          <Link
            href={active.href}
            className="inline-flex items-center gap-2 rounded-full bg-[#146ef5] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-600"
          >
            Explore {active.title} <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/cost-calculator"
            className="text-sm font-semibold text-slate-300 hover:text-white"
          >
            Estimate Cost &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
