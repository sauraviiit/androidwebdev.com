"use client";

import { useState, type FormEvent } from "react";

export function LeadForm() {
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; message: string } | null>(
    null
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setStatus(null);

    const form = event.currentTarget;
    const data = new FormData(form);

    const payload = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      projectType: String(data.get("projectType") || ""),
      budget: String(data.get("budget") || ""),
      details: String(data.get("details") || ""),
    };

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !json.ok) {
        setStatus({
          ok: false,
          message: json.error || "Could not submit brief. Please try again.",
        });
      } else {
        setStatus({
          ok: true,
          message:
            json.message || "Project brief received! We will respond shortly.",
        });
        form.reset();
      }
    } catch {
      setStatus({
        ok: false,
        message: "Network error while submitting brief. Please retry.",
      });
    } finally {
      setSubmitting(false);
    }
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
            <option value="Next.js + Sanity Platform">Next.js + Sanity Platform</option>
            <option value="Edge API & Performance Audit">Edge API &amp; Performance Audit</option>
          </select>
        </label>
        <label className="grid gap-1.5 text-sm">
          <span className="font-medium text-slate-300">Target Budget</span>
          <select
            name="budget"
            className="rounded-xl border border-slate-800 bg-slate-950/90 px-3.5 py-2.5 text-slate-100 focus:border-emerald-400 focus:outline-none"
          >
            <option value="$2.5k – $5k">$2.5k – $5k</option>
            <option value="$5k – $12k">$5k – $12k</option>
            <option value="$12k+">$12k+</option>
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
          placeholder="Tell us about your app or web platform goals, timeline, and key integrations..."
          className="rounded-xl border border-slate-800 bg-slate-950/90 px-3.5 py-2.5 text-slate-100 placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
        />
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center rounded-xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Sending Brief..." : "Submit Project Brief"}
      </button>

      {status ? (
        <p
          role="status"
          aria-live="polite"
          className={`text-sm font-medium ${
            status.ok ? "text-emerald-300" : "text-rose-400"
          }`}
        >
          {status.message}
        </p>
      ) : null}
    </form>
  );
}
