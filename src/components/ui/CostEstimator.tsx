"use client";

import { useMemo, useState } from "react";

type PlatformScope = "android" | "web" | "both";
type CmsOption = "none" | "sanity";

export function CostEstimator() {
  const [platform, setPlatform] = useState<PlatformScope>("both");
  const [screens, setScreens] = useState<number>(8);
  const [cms, setCms] = useState<CmsOption>("sanity");
  const [turnstileCrm, setTurnstileCrm] = useState<boolean>(true);

  const estimate = useMemo(() => {
    const baseCost = platform === "both" ? 4200 : platform === "android" ? 2600 : 2200;
    const screenCost = screens * 160;
    const cmsCost = cms === "sanity" ? 750 : 0;
    const crmCost = turnstileCrm ? 450 : 0;
    const total = baseCost + screenCost + cmsCost + crmCost;
    const weeks = Math.max(3, Math.round((total / 1200) * 1.1));
    return { total, weeks };
  }, [platform, screens, cms, turnstileCrm]);

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 sm:p-8">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Platform Scope
            </p>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {(
                [
                  { id: "android", label: "Android" },
                  { id: "web", label: "Next.js Web" },
                  { id: "both", label: "Android + Web" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPlatform(opt.id)}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold transition sm:text-sm ${
                    platform === opt.id
                      ? "border-emerald-400 bg-emerald-400/15 text-emerald-300"
                      : "border-slate-800 bg-slate-950/60 text-slate-300 hover:border-slate-700"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-400">
              <span>Core Screens / Routes</span>
              <span className="font-mono text-emerald-300">{screens}</span>
            </div>
            <input
              type="range"
              min={4}
              max={24}
              value={screens}
              onChange={(e) => setScreens(Number(e.target.value))}
              aria-label="Core screens or routes"
              className="mt-2 w-full accent-emerald-400"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setCms(cms === "sanity" ? "none" : "sanity")}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                cms === "sanity"
                  ? "border-emerald-400 bg-emerald-400/15 text-emerald-300"
                  : "border-slate-800 bg-slate-950/60 text-slate-400"
              }`}
            >
              {cms === "sanity" ? "✓ Sanity CMS + ISR" : "+ Sanity CMS + ISR"}
            </button>
            <button
              type="button"
              onClick={() => setTurnstileCrm(!turnstileCrm)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                turnstileCrm
                  ? "border-sky-400 bg-sky-400/15 text-sky-300"
                  : "border-slate-800 bg-slate-950/60 text-slate-400"
              }`}
            >
              {turnstileCrm ? "✓ Turnstile + CRM Webhook" : "+ Turnstile + CRM Webhook"}
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-emerald-400/25 bg-slate-950/80 p-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              Estimated Architecture Budget
            </p>
            <p className="mt-3 text-4xl font-extrabold tracking-tight text-white">
              ${estimate.total.toLocaleString("en-US")}
            </p>
            <p className="mt-2 text-sm text-slate-400">
              Indicative delivery window:{" "}
              <span className="font-semibold text-slate-200">
                {estimate.weeks} weeks
              </span>{" "}
              with weekly APK/preview builds &amp; Lighthouse CI gates.
            </p>
          </div>
          <a
            href="#contact"
            className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-emerald-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300"
          >
            Lock This Scope
          </a>
        </div>
      </div>
    </div>
  );
}
