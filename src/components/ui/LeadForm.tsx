"use client";

import { useCallback, useState, type FormEvent } from "react";
import { CalBookingEmbed } from "@/components/ui/CalBookingEmbed";
import { TurnstileWidget } from "@/components/ui/TurnstileWidget";
import { useAttribution } from "@/lib/hooks/useAttribution";
import { BUDGET_TIERS, type BudgetTier } from "@/lib/pricing-engine";

export function LeadForm({
  onSuccess,
}: {
  onSuccess?: () => void;
}) {
  const [submitting, setSubmitting] = useState(false);
  const [submittedLead, setSubmittedLead] = useState<{
    name: string;
    email: string;
  } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState("");
  const getAttribution = useAttribution();

  const handleTurnstile = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const budgetTier = String(data.get("budgetTier") || "$25K-$50K") as BudgetTier;
    const projectType = String(data.get("projectType") || "Android + Next.js Web");
    const details = String(data.get("details") || "").trim();
    const includeNda = Boolean(data.get("includeNda"));

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          budgetTier,
          projectType,
          details,
          includeNda,
          turnstileToken,
          attribution: getAttribution(),
        }),
      });
      const json = (await response.json()) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !json.ok) {
        setError(json.error || "Could not submit brief. Please try again.");
      } else {
        setSubmittedLead({ name, email });
        form.reset();
        onSuccess?.();
      }
    } catch {
      setError("Network error while submitting brief. Please retry.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedLead) {
    return (
      <div>
        <div className="rounded-2xl border border-emerald-400/35 bg-emerald-400/10 p-4 text-sm text-emerald-200">
          Thanks, <strong>{submittedLead.name}</strong>! Your brief and scope
          priority are queued. Pick a 15-minute slot below to meet our lead
          architect immediately.
        </div>
        <CalBookingEmbed
          clientName={submittedLead.name}
          clientEmail={submittedLead.email}
        />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm">
          <span className="font-medium text-slate-300">Your Name</span>
          <input
            type="text"
            name="name"
            required
            minLength={2}
            placeholder="Saurav Kumar"
            className="rounded-xl border border-slate-800 bg-slate-950/90 px-3.5 py-2.5 text-slate-100 placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
          />
        </label>
        <label className="grid gap-1.5 text-sm">
          <span className="font-medium text-slate-300">Work Email</span>
          <input
            type="email"
            name="email"
            required
            placeholder="founder@company.com"
            className="rounded-xl border border-slate-800 bg-slate-950/90 px-3.5 py-2.5 text-slate-100 placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm">
          <span className="font-medium text-slate-300">Project Type</span>
          <select
            name="projectType"
            className="rounded-xl border border-slate-800 bg-slate-950/90 px-3.5 py-2.5 text-slate-100 focus:border-emerald-400 focus:outline-none"
          >
            <option value="Android + Next.js Web">Android + Next.js Web</option>
            <option value="Native Android App">Native Android App</option>
            <option value="SaaS Platform">SaaS Platform</option>
            <option value="AI Agent / RAG System">AI Agent / RAG System</option>
          </select>
        </label>
        <label className="grid gap-1.5 text-sm">
          <span className="font-medium text-slate-300">
            Qualified Budget Tier
          </span>
          <select
            name="budgetTier"
            defaultValue="$25K-$50K"
            className="rounded-xl border border-slate-800 bg-slate-950/90 px-3.5 py-2.5 text-slate-100 focus:border-emerald-400 focus:outline-none"
          >
            {BUDGET_TIERS.map((tier) => (
              <option key={tier} value={tier}>
                {tier}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="grid gap-1.5 text-sm">
        <span className="font-medium text-slate-300">Project Details</span>
        <textarea
          name="details"
          rows={3}
          required
          minLength={10}
          placeholder="Tell us about your app or web platform goals, compliance needs, and target launch window..."
          className="rounded-xl border border-slate-800 bg-slate-950/90 px-3.5 py-2.5 text-slate-100 placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
        />
      </label>

      <label className="flex cursor-pointer items-center gap-2.5 text-xs text-slate-300">
        <input
          type="checkbox"
          name="includeNda"
          defaultChecked
          className="h-4 w-4 accent-emerald-400"
        />
        <span>Include Signed NDA &amp; Itemized Architecture Breakdown</span>
      </label>

      <TurnstileWidget onToken={handleTurnstile} />

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center rounded-xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Sending Brief..." : "Submit Brief & Book Discovery Call"}
      </button>

      {error ? (
        <p role="status" aria-live="polite" className="text-sm font-medium text-rose-400">
          {error}
        </p>
      ) : null}
    </form>
  );
}
