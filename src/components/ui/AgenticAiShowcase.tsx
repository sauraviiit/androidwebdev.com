"use client";

import { ArrowRight, Bot, Cpu, Lock, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { MediaAsset } from "@/lib/media/registry";

const AI_PILLARS = [
  {
    id: "agentic",
    label: "Agentic Systems",
    icon: Bot,
    title: "Multi-Agent Workflow Orchestration",
    desc: "Autonomous AI agents wired safely into your CRM, ERP, ticketing, and inventory APIs with deterministic schema validation and human approval gates.",
    bullets: [
      "Tool-calling agents with strict Zod output contracts",
      "Rate-limited Cloudflare Edge execution",
      "Full audit logs & fallback routing",
    ],
  },
  {
    id: "rag",
    label: "Enterprise RAG",
    icon: Sparkles,
    title: "Citation-Grounded Private Knowledge Retrieval",
    desc: "Query thousands of PDFs, clinical guidelines, or product docs with semantic hybrid search and inline source citations—eliminating hallucinations.",
    bullets: [
      "Vector + keyword hybrid retrieval pipelines",
      "Role-based document access permissions",
      "Sub-second streaming responses in Next.js RSC",
    ],
  },
  {
    id: "mobile-ml",
    label: "On-Device Mobile ML",
    icon: Cpu,
    title: "Low-Latency Android AI & Vision",
    desc: "Run document OCR, voice transcription, and smart summarization directly inside Kotlin Jetpack Compose apps for offline responsiveness.",
    bullets: [
      "CameraX + ML Kit / on-device inference",
      "Hardware-accelerated Kotlin coroutines",
      "Zero cloud round-trip for private inputs",
    ],
  },
  {
    id: "guardrails",
    label: "AI Governance",
    icon: Lock,
    title: "HIPAA, SOC 2 & PII Guardrails",
    desc: "Enterprise BAA-covered LLM endpoints paired with edge PII scrubbing proxies so regulated healthcare and FinTech teams ship AI safely.",
    bullets: [
      "Zero prompt data retention enforcement",
      "Automated PII redaction before LLM calls",
      "Clinician / compliance officer escalation rules",
    ],
  },
] as const;

export function AgenticAiShowcase({ media }: { media: MediaAsset }) {
  const [activeId, setActiveId] = useState<string>(AI_PILLARS[0].id);
  const current =
    AI_PILLARS.find((item) => item.id === activeId) ?? AI_PILLARS[0];

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#0a0e17] shadow-2xl">
          <Image
            src={media.src}
            alt={media.alt}
            width={media.width}
            height={media.height}
            className="h-auto w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
          <div className="border-t border-white/10 bg-black/80 px-5 py-3.5 backdrop-blur-md">
            <p className="font-mono text-[11px] uppercase tracking-wider text-[#4d94ff]">
              Active Blueprint &middot; {current.label}
            </p>
            <p className="mt-0.5 text-xs text-slate-300">{current.title}</p>
          </div>
        </div>
      </div>

      <div className="lg:col-span-6">
        <p className="font-mono text-xs uppercase tracking-widest text-[#146ef5]">
          AndroidWebDev AI Lab
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Enterprise AI Engineered Around Agentic Systems
        </h2>

        {/* Interactive Feature Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {AI_PILLARS.map((tab) => {
            const Icon = tab.icon;
            const active = tab.id === current.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveId(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "border-[#146ef5] bg-[#146ef5] text-white shadow-lg shadow-blue-600/25"
                    : "border-white/10 bg-[#0a0e17] text-slate-300 hover:border-white/25 hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-6 rounded-2xl border border-white/10 bg-[#0a0e17] p-6">
          <h3 className="text-lg font-bold text-white">{current.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            {current.desc}
          </p>
          <ul className="mt-4 space-y-2 text-xs text-slate-200">
            {current.bullets.map((b) => (
              <li key={b} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#146ef5]" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/services/ai-and-generative-ai"
            className="group inline-flex items-center gap-2 rounded-full bg-[#146ef5] px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-600"
          >
            Explore AI Services{" "}
            <ArrowRight className="arrow-move h-4 w-4" />
          </Link>
          <Link
            href="/cost-to-build/hipaa-compliant-ai-medical-chatbot"
            className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-white/30"
          >
            HIPAA AI Cost Guide
          </Link>
        </div>
      </div>
    </div>
  );
}
