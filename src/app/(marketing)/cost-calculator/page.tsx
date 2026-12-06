import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { CostCalculatorWidget } from "@/components/ui/CostCalculatorWidget";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo/schema";

export const revalidate = false;

export const metadata: Metadata = buildMetadata({
  title: "App & AI Cost Calculator (2027) | AndroidWebDev",
  description:
    "Interactive 5-step calculator for Web, iOS/Android Mobile, SaaS, and AI Agent / RAG builds with transparent hourly rate estimates and sprint sizing.",
  path: "/cost-calculator",
  silo: "Cost Estimator",
});

export default function CostCalculatorPage() {
  return (
    <section className="mx-auto w-full max-w-5xl px-4 py-14 pb-24 sm:px-6">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Cost Calculator", path: "/cost-calculator" },
        ])}
      />

      <Link
        href="/"
        className="font-mono text-xs uppercase tracking-widest text-emerald-400 hover:text-emerald-300"
      >
        &larr; Home
      </Link>

      <div className="mt-4 max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-sky-300">
          Deterministic Engineering Pricing ($25&ndash;$49/hr)
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          Interactive App &amp; AI Cost Calculator
        </h1>
        <p className="mt-4 text-base text-slate-300">
          Configure your platform, product stage, core modules, and engagement
          model. Share or bookmark your URL at any time to preserve your exact
          selections.
        </p>
      </div>

      <div className="mt-10">
        <CostCalculatorWidget syncUrl />
      </div>
    </section>
  );
}
