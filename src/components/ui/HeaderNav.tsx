"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

interface DropdownItem {
  label: string;
  href: string;
  desc?: string;
}

interface NavGroup {
  id: string;
  label: string;
  items: DropdownItem[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    id: "ai-lab",
    label: "AI Lab",
    items: [
      {
        label: "AI & Generative AI Solutions",
        href: "/services/ai-and-generative-ai",
        desc: "RAG pipelines, agents & compliant LLM apps",
      },
      {
        label: "HIPAA AI Chatbot Cost Guide",
        href: "/cost-to-build/hipaa-compliant-ai-medical-chatbot",
        desc: "Architecture, BAA guardrails & 2027 budget",
      },
      {
        label: "AI & App Cost Calculator",
        href: "/cost-calculator?platform=ai-agent",
        desc: "Calculate sprint count & hourly estimates",
      },
    ],
  },
  {
    id: "services",
    label: "Services",
    items: [
      {
        label: "Mobile App Development",
        href: "/services/android-app-development",
      },
      {
        label: "Custom Web & SaaS Engineering",
        href: "/services/nextjs-web-platforms",
      },
      {
        label: "UI/UX & Product Design",
        href: "/services/ui-ux-product-design",
      },
      {
        label: "Cloud, DevOps & Edge Security",
        href: "/services/edge-apis-and-cloud",
      },
      {
        label: "Dedicated Engineering Teams",
        href: "/services/dedicated-engineering-teams",
      },
    ],
  },
  {
    id: "industries",
    label: "Industries",
    items: [
      { label: "FinTech & Banking", href: "/industries/fintech-and-commerce" },
      {
        label: "Healthcare & Telemedicine",
        href: "/industries/healthcare-and-telemedicine",
      },
      {
        label: "SaaS & Developer Platforms",
        href: "/industries/saas-and-developer-tools",
      },
      { label: "eCommerce & Retail", href: "/industries/ecommerce-and-retail" },
      { label: "Logistics & Mobility", href: "/industries/logistics-and-mobility" },
    ],
  },
  {
    id: "portfolio",
    label: "Portfolio",
    items: [
      {
        label: "FinTech Mobile & Web Replatform",
        href: "/case-studies/edge-first-mobile-web-replatform",
      },
      {
        label: "HIPAA Telemedicine & AI Triage",
        href: "/case-studies/hipaa-telehealth-ai-triage",
      },
      {
        label: "Omnichannel Mobile Commerce",
        href: "/case-studies/omnichannel-commerce-android-next",
      },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    items: [
      {
        label: "FinTech / Telemedicine Cost (2027)",
        href: "/cost-to-build/fintech-telemedicine-app-2027",
      },
      {
        label: "Next.js vs WordPress Enterprise SaaS",
        href: "/cost-to-build/nextjs-vs-wordpress-enterprise-saas",
      },
      {
        label: "Next.js SEO Silo Architecture Guide",
        href: "/guides/nextjs-seo-silo-architecture",
      },
      {
        label: "RSC-First Next.js on Cloudflare",
        href: "/blog/rsc-first-nextjs-on-cloudflare",
      },
    ],
  },
];

export function HeaderNav() {
  const [openGroup, setOpenGroup] = useState<string | null>(null);

  return (
    <nav
      aria-label="Primary"
      className="hidden items-center gap-6 text-sm font-medium text-slate-200 lg:flex"
      onMouseLeave={() => setOpenGroup(null)}
    >
      {NAV_GROUPS.map((group) => {
        const isOpen = openGroup === group.id;
        return (
          <div
            key={group.id}
            className="relative"
            onMouseEnter={() => setOpenGroup(group.id)}
          >
            <button
              type="button"
              onClick={() => setOpenGroup(isOpen ? null : group.id)}
              aria-expanded={isOpen}
              className="inline-flex items-center gap-1 py-2 text-sm font-medium text-slate-200 transition hover:text-white"
            >
              <span>{group.label}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-slate-400 transition-transform ${
                  isOpen ? "rotate-180 text-[#146ef5]" : ""
                }`}
              />
            </button>

            {isOpen ? (
              <div className="absolute left-0 top-full z-50 w-72 rounded-2xl border border-white/10 bg-[#0b0f17] p-2 shadow-2xl">
                {group.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenGroup(null)}
                    className="block rounded-xl px-3.5 py-2.5 transition hover:bg-white/5"
                  >
                    <span className="block text-sm font-semibold text-white">
                      {item.label}
                    </span>
                    {item.desc ? (
                      <span className="mt-0.5 block text-xs text-slate-400">
                        {item.desc}
                      </span>
                    ) : null}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        );
      })}

      <Link
        href="/cost-calculator"
        className="text-sm font-medium text-slate-200 transition hover:text-white"
      >
        Cost Calculator
      </Link>
    </nav>
  );
}
