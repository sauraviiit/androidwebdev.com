"use client";

import * as Tabs from "@radix-ui/react-tabs";

const STACK_GROUPS = [
  {
    id: "android",
    label: "Android Native",
    items: [
      "Kotlin",
      "Jetpack Compose",
      "Coroutines & Flow",
      "Hilt DI",
      "Room Offline Cache",
      "Material 3",
      "Play Integrity",
      "Baseline Profiles",
    ],
  },
  {
    id: "web",
    label: "Next.js & Web",
    items: [
      "Next.js App Router",
      "React Server Components",
      "TypeScript (strict)",
      "Tailwind CSS",
      "Radix UI",
      "Motion (LazyMotion)",
      "next/font & next/image",
      "Core Web Vitals 95+",
    ],
  },
  {
    id: "cloud",
    label: "Sanity & Edge Cloud",
    items: [
      "Sanity.io + GROQ",
      "On-Demand ISR",
      "Cloudflare Workers",
      "Cloudflare Turnstile",
      "HMAC Webhooks",
      "Strict CSP + HSTS",
      "GitHub Actions CI",
      "Lighthouse CI",
    ],
  },
];

export function TechTabs() {
  return (
    <Tabs.Root defaultValue="android" className="w-full">
      <Tabs.List
        aria-label="Engineering Stack Categories"
        className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-slate-800 bg-slate-900/90 p-1.5"
      >
        {STACK_GROUPS.map((group) => (
          <Tabs.Trigger
            key={group.id}
            value={group.id}
            className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-400 transition hover:text-white data-[state=active]:bg-emerald-400/15 data-[state=active]:text-emerald-300"
          >
            {group.label}
          </Tabs.Trigger>
        ))}
      </Tabs.List>

      {STACK_GROUPS.map((group) => (
        <Tabs.Content key={group.id} value={group.id} className="mt-6 focus:outline-none">
          <ul className="flex flex-wrap gap-3">
            {group.items.map((tech) => (
              <li
                key={tech}
                className="rounded-xl border border-slate-800 bg-slate-900/75 px-4 py-2.5 text-sm font-medium text-slate-200"
              >
                {tech}
              </li>
            ))}
          </ul>
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
