"use client";

import {
  ChevronDown,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Plus,
  Minus,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useState, type ComponentType } from "react";
import { GlobalCtaDrawer } from "@/components/ui/GlobalCtaDrawer";

interface MegaSubItem {
  label: string;
  href: string;
  subLinks?: { label: string; href: string }[];
}

interface MegaColumn {
  title: string;
  icon: ComponentType<{ className?: string }>;
  items: MegaSubItem[];
}

interface MegaMenuGroup {
  id: string;
  label: string;
  columns: MegaColumn[];
}

const MEGA_MENUS: MegaMenuGroup[] = [
  {
    id: "ai-lab",
    label: "AI Lab",
    columns: [
      {
        title: "AGENTIC & GENERATIVE AI",
        icon: Sparkles,
        items: [
          {
            label: "AI & Generative AI Solutions",
            href: "/services/ai-and-generative-ai",
            subLinks: [
              { label: "Enterprise RAG Pipelines", href: "/services/ai-and-generative-ai" },
              { label: "Multi-Agent Workflows", href: "/services/ai-and-generative-ai" },
            ],
          },
          {
            label: "HIPAA AI Medical Chatbot",
            href: "/cost-to-build/hipaa-compliant-ai-medical-chatbot",
          },
          {
            label: "On-Device Android ML",
            href: "/services/android-app-development",
          },
        ],
      },
      {
        title: "COST & PLANNING TOOLS",
        icon: Cpu,
        items: [
          {
            label: "AI & App Cost Calculator",
            href: "/cost-calculator?platform=ai-agent",
          },
          {
            label: "2027 AI Cost Benchmarks",
            href: "/cost-to-build/fintech-telemedicine-app-2027",
          },
        ],
      },
      {
        title: "AI COMPLIANCE",
        icon: ShieldCheck,
        items: [
          {
            label: "Healthcare & HIPAA AI",
            href: "/industries/healthcare-and-telemedicine",
          },
          {
            label: "Edge Security & WAF",
            href: "/services/edge-apis-and-cloud",
          },
        ],
      },
    ],
  },
  {
    id: "services",
    label: "Services",
    columns: [
      {
        title: "PRODUCT DEVELOPMENT & ENGINEERING",
        icon: Code2,
        items: [
          {
            label: "Product Design",
            href: "/services/ui-ux-product-design",
            subLinks: [
              { label: "UI/UX & Design Systems", href: "/services/ui-ux-product-design" },
              { label: "Clickable Prototypes", href: "/services/ui-ux-product-design" },
            ],
          },
          {
            label: "Application Development",
            href: "/services/android-app-development",
            subLinks: [
              { label: "Native Android (Kotlin)", href: "/services/android-app-development" },
              { label: "iOS & Cross-Platform", href: "/services/android-app-development" },
            ],
          },
          {
            label: "Software Development",
            href: "/services/nextjs-web-platforms",
            subLinks: [
              { label: "Next.js Web & SaaS", href: "/services/nextjs-web-platforms" },
              { label: "Sanity CMS + ISR", href: "/services/nextjs-web-platforms" },
            ],
          },
          { label: "QA and Testing", href: "/services/edge-apis-and-cloud" },
          { label: "DevOps & CI/CD", href: "/services/edge-apis-and-cloud" },
          {
            label: "Dedicated Engineering Teams",
            href: "/services/dedicated-engineering-teams",
          },
        ],
      },
      {
        title: "DIGITAL TRANSFORMATION",
        icon: Layers,
        items: [
          {
            label: "Legacy Application Modernization",
            href: "/cost-to-build/nextjs-vs-wordpress-enterprise-saas",
          },
          {
            label: "Cloud",
            href: "/services/edge-apis-and-cloud",
            subLinks: [
              { label: "Cloudflare Workers Edge", href: "/services/edge-apis-and-cloud" },
              { label: "Edge Caching & ISR", href: "/services/nextjs-web-platforms" },
            ],
          },
          {
            label: "Cybersecurity",
            href: "/services/edge-apis-and-cloud",
            subLinks: [
              { label: "Strict CSP & Turnstile WAF", href: "/services/edge-apis-and-cloud" },
              { label: "HMAC Webhook Security", href: "/services/edge-apis-and-cloud" },
            ],
          },
          { label: "AI & Generative AI", href: "/services/ai-and-generative-ai" },
        ],
      },
      {
        title: "CONSULTING & DATA SERVICES",
        icon: Database,
        items: [
          {
            label: "FinTech Consulting",
            href: "/industries/fintech-and-commerce",
          },
          {
            label: "Healthcare Consulting",
            href: "/industries/healthcare-and-telemedicine",
          },
          {
            label: "SaaS Architecture Consulting",
            href: "/industries/saas-and-developer-tools",
          },
          {
            label: "Data Analytics & RAG",
            href: "/services/ai-and-generative-ai",
            subLinks: [
              { label: "Vector Search & Citations", href: "/services/ai-and-generative-ai" },
              { label: "Telemetry & Core Web Vitals", href: "/guides/nextjs-seo-silo-architecture" },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "industries",
    label: "Industries",
    columns: [
      {
        title: "REGULATED ENTERPRISE",
        icon: ShieldCheck,
        items: [
          { label: "Healthcare & Telemedicine", href: "/industries/healthcare-and-telemedicine" },
          { label: "Finance & FinTech", href: "/industries/fintech-and-commerce" },
          { label: "Banking", href: "/industries/banking-digital-platforms" },
          { label: "Insurance", href: "/industries/insurance-insurtech" },
        ],
      },
      {
        title: "COMMERCE & PLATFORMS",
        icon: Globe,
        items: [
          { label: "eCommerce & Retail", href: "/industries/ecommerce-and-retail" },
          { label: "SaaS & DevTools", href: "/industries/saas-and-developer-tools" },
          { label: "Restaurant & FoodTech", href: "/industries/restaurant-foodtech" },
          { label: "On-Demand Marketplaces", href: "/industries/on-demand-marketplaces" },
          { label: "Education & EdTech", href: "/industries/edtech-and-elearning" },
        ],
      },
      {
        title: "MOBILITY & INDUSTRY 4.0",
        icon: Cpu,
        items: [
          { label: "EV & Clean Energy", href: "/industries/ev-and-clean-energy" },
          { label: "Logistics & Fleet", href: "/industries/logistics-and-mobility" },
          { label: "Automotive", href: "/industries/automotive-connected-vehicles" },
          { label: "Real Estate", href: "/industries/real-estate-proptech" },
          { label: "View All 21 Sectors", href: "/#industries" },
        ],
      },
    ],
  },
  {
    id: "portfolio",
    label: "Portfolio",
    columns: [
      {
        title: "FEATURED CASE STUDIES",
        icon: Sparkles,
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
        title: "INTERACTIVE TOOLS",
        icon: Code2,
        items: [
          { label: "5-Step App & AI Cost Calculator", href: "/cost-calculator" },
          { label: "Browse All Case Studies", href: "/#case-studies" },
        ],
      },
      {
        title: "CMS & MEDIA",
        icon: Layers,
        items: [
          { label: "Sanity Studio & Media Manager", href: "/studio" },
        ],
      },
    ],
  },
  {
    id: "resources",
    label: "Resources",
    columns: [
      {
        title: "2027 COST GUIDES",
        icon: Database,
        items: [
          {
            label: "FinTech / Telemedicine App Cost",
            href: "/cost-to-build/fintech-telemedicine-app-2027",
          },
          {
            label: "Next.js vs WordPress SaaS TCO",
            href: "/cost-to-build/nextjs-vs-wordpress-enterprise-saas",
          },
          {
            label: "HIPAA AI Medical Chatbot Guide",
            href: "/cost-to-build/hipaa-compliant-ai-medical-chatbot",
          },
        ],
      },
      {
        title: "ENGINEERING GUIDES & BLOG",
        icon: Code2,
        items: [
          {
            label: "Next.js SEO Silos & ISR Guide",
            href: "/guides/nextjs-seo-silo-architecture",
          },
          {
            label: "RSC-First Next.js on Cloudflare",
            href: "/blog/rsc-first-nextjs-on-cloudflare",
          },
        ],
      },
      {
        title: "ARCHITECTURE DOCS",
        icon: Globe,
        items: [
          { label: "Cost Guides", href: "/#cost-guides" },
          { label: "Cost Calculator", href: "/cost-calculator" },
          { label: "Hero Video & Logo Manager", href: "/media-manager" },
        ],
      },
    ],
  },
];

export function HeaderNav() {
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  const activeMenu = MEGA_MENUS.find((g) => g.id === openGroup) ?? null;

  return (
    <div
      className="hidden items-center lg:flex"
      onMouseLeave={() => setOpenGroup(null)}
    >
      {/* Full-page dark backdrop overlay when mega-menu is active */}
      {activeMenu ? (
        <div
          aria-hidden="true"
          onClick={() => setOpenGroup(null)}
          className="fixed inset-0 top-20 z-30 bg-black/60 transition-opacity"
        />
      ) : null}

      <nav aria-label="Primary" className="relative z-40 flex items-center gap-7">
        {MEGA_MENUS.map((group) => {
          const isOpen = openGroup === group.id;
          return (
            <button
              key={group.id}
              type="button"
              onMouseEnter={() => {
                setOpenGroup(group.id);
                setExpandedItem(null);
              }}
              onClick={() => setOpenGroup(isOpen ? null : group.id)}
              aria-expanded={isOpen}
              className={`group/nav relative inline-flex items-center gap-1 py-7 text-sm font-medium transition ${
                isOpen ? "text-white" : "text-slate-200 hover:text-white"
              }`}
            >
              <span>{group.label}</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-[#0066FF]" : "text-slate-400"
                }`}
              />
              <span
                className={`pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left bg-white transition-transform duration-200 ${
                  isOpen
                    ? "scale-x-100"
                    : "scale-x-0 group-hover/nav:scale-x-100"
                }`}
              />
            </button>
          );
        })}

        <Link
          href="/cost-calculator"
          className="group/nav relative py-7 text-sm font-medium text-slate-200 transition hover:text-white"
        >
          Cost Calculator
          <span className="pointer-events-none absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-white transition-transform duration-200 group-hover/nav:scale-x-100" />
        </Link>
      </nav>

      {/* Full-Width White Mega-Menu Panel */}
      {activeMenu ? (
        <div className="site-container fixed left-0 right-0 top-20 z-50 pt-2">
          <div className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white text-slate-900 shadow-2xl">
            <div className="grid gap-8 p-8 md:grid-cols-3">
              {activeMenu.columns.map((col) => {
                const Icon = col.icon;
                return (
                  <div key={col.title}>
                    <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                      <Icon className="h-4 w-4 text-[#0066FF]" />
                      <h3 className="text-xs font-extrabold tracking-wider text-slate-900">
                        {col.title}
                      </h3>
                    </div>

                    <ul className="mt-4 space-y-2.5">
                      {col.items.map((item) => {
                        const itemKey = `${col.title}:${item.label}`;
                        const hasSub = Boolean(item.subLinks?.length);
                        const isExpanded = expandedItem === itemKey;

                        return (
                          <li key={item.label}>
                            <div className="flex items-center justify-between gap-2">
                              <Link
                                href={item.href}
                                onClick={() => setOpenGroup(null)}
                                className="text-sm font-medium text-slate-700 transition hover:text-[#0066FF]"
                              >
                                {item.label}
                              </Link>
                              {hasSub ? (
                                <button
                                  type="button"
                                  aria-label={`Toggle ${item.label} sublinks`}
                                  onClick={() =>
                                    setExpandedItem(isExpanded ? null : itemKey)
                                  }
                                  className="rounded p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                                >
                                  {isExpanded ? (
                                    <Minus className="h-3.5 w-3.5 text-[#0066FF]" />
                                  ) : (
                                    <Plus className="h-3.5 w-3.5" />
                                  )}
                                </button>
                              ) : null}
                            </div>

                            {hasSub && isExpanded ? (
                              <ul className="mt-2 space-y-1.5 border-l-2 border-[#0066FF]/35 pl-3">
                                {item.subLinks?.map((sub) => (
                                  <li key={sub.label}>
                                    <Link
                                      href={sub.href}
                                      onClick={() => setOpenGroup(null)}
                                      className="block text-xs text-slate-600 hover:text-[#0066FF]"
                                    >
                                      {sub.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            ) : null}
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>

            {/* Bottom #FBF6EC Cream CTA Strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-[#FBF6EC] px-8 py-4">
              <p className="text-sm font-semibold text-slate-900">
                Didn&rsquo;t find what you&rsquo;re looking for? Let us know your
                needs, and we&rsquo;ll tailor a solution just for you.
              </p>
              <GlobalCtaDrawer
                label="Schedule a Call"
                className="rounded-full bg-[#0066FF] px-6 py-2.5 text-xs font-semibold text-white shadow transition hover:bg-[#0052CC]"
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
