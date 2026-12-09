"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { GlobalCtaDrawer } from "@/components/ui/GlobalCtaDrawer";

const MOBILE_GROUPS = [
  {
    title: "AI Lab",
    links: [
      { label: "AI & Generative AI Solutions", href: "/services/ai-and-generative-ai" },
      { label: "HIPAA AI Medical Chatbot", href: "/cost-to-build/hipaa-compliant-ai-medical-chatbot" },
      { label: "AI & App Cost Calculator", href: "/cost-calculator?platform=ai-agent" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Native Android (Kotlin)", href: "/services/android-app-development" },
      { label: "Next.js Web & SaaS", href: "/services/nextjs-web-platforms" },
      { label: "Product Design (UI/UX)", href: "/services/ui-ux-product-design" },
      { label: "Cloudflare Edge & Security", href: "/services/edge-apis-and-cloud" },
      { label: "Dedicated Engineering Teams", href: "/services/dedicated-engineering-teams" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Healthcare & Telemedicine", href: "/industries/healthcare-and-telemedicine" },
      { label: "Finance & FinTech", href: "/industries/fintech-and-commerce" },
      { label: "eCommerce & Retail", href: "/industries/ecommerce-and-retail" },
      { label: "All 21 Industry Sectors", href: "/#industries" },
    ],
  },
  {
    title: "Portfolio & Resources",
    links: [
      { label: "Featured Case Studies", href: "/#case-studies" },
      { label: "2027 Cost Guides", href: "/cost-to-build/fintech-telemedicine-app-2027" },
      { label: "Engineering Guides & Blog", href: "/guides/nextjs-seo-silo-architecture" },
      { label: "Media Manager (Video & Logos)", href: "/media-manager" },
    ],
  },
];

export function NavDrawer() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>("Services");

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label="Open navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#0066FF] lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm" />
        <Dialog.Content className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-black p-6 focus:outline-none">
          <div className="flex items-center justify-between border-b border-white/12 pb-4">
            <Dialog.Title className="flex items-center gap-2 text-lg font-bold text-white">
              <span className="inline-grid h-8 w-8 place-items-center rounded-lg bg-[#0066FF] font-mono text-sm font-extrabold text-white">
                A
              </span>
              <span>androidwebdev</span>
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-slate-300 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </Dialog.Close>
          </div>

          <nav
            className="mt-6 flex flex-1 flex-col divide-y divide-white/10"
            aria-label="Mobile accordion navigation"
          >
            {MOBILE_GROUPS.map((group) => {
              const isOpen = expanded === group.title;
              return (
                <div key={group.title} className="py-3">
                  <button
                    type="button"
                    onClick={() => setExpanded(isOpen ? null : group.title)}
                    className="flex w-full items-center justify-between py-2 text-left text-base font-semibold text-white"
                  >
                    <span>{group.title}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        isOpen ? "rotate-180 text-[#0066FF]" : "text-slate-400"
                      }`}
                    />
                  </button>
                  {isOpen ? (
                    <div className="mt-2 space-y-2 border-l border-[#0066FF]/40 pl-4">
                      {group.links.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => setOpen(false)}
                          className="block py-1.5 text-sm text-slate-300 hover:text-white"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              );
            })}

            <div className="pt-6">
              <Link
                href="/cost-calculator"
                onClick={() => setOpen(false)}
                className="mb-3 flex w-full items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white"
              >
                Interactive Cost Calculator
              </Link>
              <GlobalCtaDrawer
                label="Consult Our Strategy Team"
                className="flex w-full items-center justify-center rounded-full bg-[#0066FF] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#0052CC]"
              />
            </div>
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
