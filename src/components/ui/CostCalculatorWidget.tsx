"use client";

import {
  ArrowLeft,
  ArrowRight,
  Check,
  Lock,
  Share2,
  ShieldCheck,
  Unlock,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useReducer, useState, type FormEvent } from "react";
import { CalBookingEmbed } from "@/components/ui/CalBookingEmbed";
import { TurnstileWidget } from "@/components/ui/TurnstileWidget";
import { useAttribution } from "@/lib/hooks/useAttribution";
import {
  BUDGET_TIERS,
  calculateEstimate,
  CalculatorStateSchema,
  ENGAGEMENT_OPTIONS,
  LeadGateSchema,
  MODULE_OPTIONS,
  PLATFORM_OPTIONS,
  STAGE_OPTIONS,
  type BudgetTier,
  type CalculatorConfigInput,
  type EngagementId,
  type ModuleId,
  type PlatformId,
  type StageId,
} from "@/lib/pricing-engine";

interface WizardState extends CalculatorConfigInput {
  step: number;
  name: string;
  email: string;
  budgetTier: BudgetTier;
  includeNda: boolean;
  unlocked: boolean;
}

type WizardAction =
  | { type: "SET_PLATFORM"; value: PlatformId }
  | { type: "SET_STAGE"; value: StageId }
  | { type: "TOGGLE_MODULE"; value: ModuleId }
  | { type: "SET_ENGAGEMENT"; value: EngagementId }
  | { type: "SET_STEP"; step: number }
  | { type: "SET_FIELD"; field: "name" | "email" | "budgetTier"; value: string }
  | { type: "SET_NDA"; value: boolean }
  | { type: "HYDRATE"; value: Partial<WizardState> }
  | { type: "UNLOCK" };

const INITIAL_STATE: WizardState = {
  step: 1,
  platform: "mobile-app",
  stage: "mvp",
  modules: ["auth", "payments"],
  engagement: "fixed-scope",
  name: "",
  email: "",
  budgetTier: "$25K-$50K",
  includeNda: true,
  unlocked: false,
};

function wizardReducer(state: WizardState, action: WizardAction): WizardState {
  switch (action.type) {
    case "SET_PLATFORM":
      return { ...state, platform: action.value };
    case "SET_STAGE":
      return { ...state, stage: action.value };
    case "TOGGLE_MODULE": {
      const exists = state.modules.includes(action.value);
      const nextModules = exists
        ? state.modules.filter((m) => m !== action.value)
        : [...state.modules, action.value];
      return { ...state, modules: nextModules };
    }
    case "SET_ENGAGEMENT":
      return { ...state, engagement: action.value };
    case "SET_STEP":
      return { ...state, step: Math.max(1, Math.min(5, action.step)) };
    case "SET_FIELD":
      if (action.field === "budgetTier") {
        return { ...state, budgetTier: action.value as BudgetTier };
      }
      return { ...state, [action.field]: action.value };
    case "SET_NDA":
      return { ...state, includeNda: action.value };
    case "HYDRATE":
      return { ...state, ...action.value };
    case "UNLOCK":
      return { ...state, unlocked: true };
    default:
      return state;
  }
}

const STEP_LABELS = [
  "Platform",
  "Stage",
  "Modules",
  "Engagement",
  "Unlock Estimate",
];

export function CostCalculatorWidget({
  syncUrl = true,
  compact = false,
}: {
  syncUrl?: boolean;
  compact?: boolean;
}) {
  const [state, dispatch] = useReducer(wizardReducer, INITIAL_STATE);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const attribution = useAttribution();

  const handleTurnstile = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

  // Hydrate initial selections from URL query params
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const rawModules = (params.get("modules") || "")
      .split(",")
      .filter(Boolean);

    const parsed = CalculatorStateSchema.safeParse({
      platform: params.get("platform") || INITIAL_STATE.platform,
      stage: params.get("stage") || INITIAL_STATE.stage,
      modules:
        rawModules.length > 0 ? rawModules : INITIAL_STATE.modules,
      engagement: params.get("engagement") || INITIAL_STATE.engagement,
    });

    const stepParam = Number(params.get("step"));
    const validStep =
      Number.isFinite(stepParam) && stepParam >= 1 && stepParam <= 5
        ? stepParam
        : 1;

    if (parsed.success) {
      dispatch({
        type: "HYDRATE",
        value: { ...parsed.data, step: validStep },
      });
    }
  }, []);

  // Sync selections to URL query params for sharing/bookmarking
  useEffect(() => {
    if (!syncUrl || typeof window === "undefined") return;
    const url = new URL(window.location.href);
    url.searchParams.set("platform", state.platform);
    url.searchParams.set("stage", state.stage);
    url.searchParams.set("modules", state.modules.join(","));
    url.searchParams.set("engagement", state.engagement);
    url.searchParams.set("step", String(state.step));
    window.history.replaceState({}, "", url.toString());
  }, [
    state.platform,
    state.stage,
    state.modules,
    state.engagement,
    state.step,
    syncUrl,
  ]);

  const estimate = useMemo(
    () =>
      calculateEstimate({
        platform: state.platform,
        stage: state.stage,
        modules: state.modules,
        engagement: state.engagement,
      }),
    [state.platform, state.stage, state.modules, state.engagement]
  );

  async function handleCopyShareLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  }

  async function handleUnlockSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const gateCheck = LeadGateSchema.safeParse({
      name: state.name,
      email: state.email,
      budgetTier: state.budgetTier,
      includeNda: state.includeNda,
    });

    if (!gateCheck.success) {
      setError(
        gateCheck.error.issues[0]?.message ||
          "Please fill in your name and work email."
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: gateCheck.data.name,
          email: gateCheck.data.email,
          budgetTier: gateCheck.data.budgetTier,
          includeNda: gateCheck.data.includeNda,
          projectType: `${state.platform} (${state.stage})`,
          details: `5-Step Calculator Estimate: $${estimate.minCost.toLocaleString("en-US")}-$${estimate.maxCost.toLocaleString("en-US")} (${estimate.totalHours} hrs, ${estimate.sprintCount} sprints). Modules: ${state.modules.join(", ") || "core"}.`,
          turnstileToken,
          attribution,
          calculator: {
            platform: state.platform,
            stage: state.stage,
            modules: state.modules,
            engagement: state.engagement,
          },
        }),
      });

      const result = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !result.ok) {
        setError(result.error || "Failed to unlock estimate. Please retry.");
        return;
      }

      dispatch({ type: "UNLOCK" });
    } catch {
      setError("Network error while calculating estimate. Please retry.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className={`rounded-3xl border border-slate-800 bg-slate-900/85 shadow-2xl ${
        compact ? "p-5 sm:p-7" : "p-6 sm:p-9"
      }`}
    >
      {/* Top Progress Bar + Share Link */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-5">
        <div className="flex flex-wrap items-center gap-2">
          {STEP_LABELS.map((label, idx) => {
            const stepNum = idx + 1;
            const active = state.step === stepNum;
            const done = state.step > stepNum || state.unlocked;
            return (
              <button
                key={label}
                type="button"
                onClick={() => dispatch({ type: "SET_STEP", step: stepNum })}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  active
                    ? "border-emerald-400 bg-emerald-400/15 text-emerald-300"
                    : done
                    ? "border-slate-700 bg-slate-800/80 text-slate-200"
                    : "border-slate-800 bg-slate-950/60 text-slate-500"
                }`}
              >
                <span>{stepNum}.</span>
                <span className="hidden sm:inline">{label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleCopyShareLink}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-emerald-400/50 hover:text-white"
        >
          <Share2 className="h-3.5 w-3.5" />
          {copiedLink ? "Estimate Link Copied!" : "Share Estimate"}
        </button>
      </div>

      {/* Step Content */}
      {state.unlocked ? (
        <div className="mt-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-400/35 bg-emerald-400/10 p-5">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-emerald-300">
                <Unlock className="h-3.5 w-3.5" />
                Unlocked Custom Architecture Estimate
              </p>
              <p className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                ${estimate.minCost.toLocaleString("en-US")} &ndash; $
                {estimate.maxCost.toLocaleString("en-US")}
              </p>
              <p className="mt-1 text-xs text-slate-300">
                {estimate.totalHours} estimated engineering hours &middot;{" "}
                <strong>{estimate.sprintCount} two-week sprints</strong>
                {state.includeNda ? " · Mutual NDA requested" : ""}
              </p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-xs">
              <p className="font-mono uppercase tracking-wider text-slate-400">
                Recommended Squad
              </p>
              <p className="mt-1 font-semibold text-white">
                {estimate.teamStructure}
              </p>
            </div>
          </div>

          {/* Itemized Breakdown */}
          <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950/70">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="px-4 py-3">Workstream / Module</th>
                  <th className="px-4 py-3">Est. Hours</th>
                  <th className="px-4 py-3">Cost Range</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 text-slate-200">
                {estimate.breakdown.map((item) => (
                  <tr key={item.id}>
                    <td className="px-4 py-3 font-medium">{item.label}</td>
                    <td className="px-4 py-3 font-mono text-slate-400">
                      {item.hours} hrs
                    </td>
                    <td className="px-4 py-3 font-semibold text-emerald-300">
                      ${item.minCost.toLocaleString("en-US")} &ndash; $
                      {item.maxCost.toLocaleString("en-US")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <CalBookingEmbed clientName={state.name} clientEmail={state.email} />
        </div>
      ) : (
        <div className="mt-6">
          {/* Step 1: Platform */}
          {state.step === 1 ? (
            <div>
              <h3 className="text-xl font-bold text-white">
                1. What are you building?
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {PLATFORM_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      dispatch({ type: "SET_PLATFORM", value: opt.id });
                      dispatch({ type: "SET_STEP", step: 2 });
                    }}
                    className={`rounded-2xl border p-4 text-left transition ${
                      state.platform === opt.id
                        ? "border-emerald-400 bg-emerald-400/15"
                        : "border-slate-800 bg-slate-950/70 hover:border-slate-700"
                    }`}
                  >
                    <p className="font-bold text-white">{opt.label}</p>
                    <p className="mt-1 text-xs text-slate-400">
                      {opt.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {/* Step 2: Stage */}
          {state.step === 2 ? (
            <div>
              <h3 className="text-xl font-bold text-white">
                2. Select your product stage
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {STAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      dispatch({ type: "SET_STAGE", value: opt.id });
                      dispatch({ type: "SET_STEP", step: 3 });
                    }}
                    className={`rounded-2xl border p-4 text-left transition ${
                      state.stage === opt.id
                        ? "border-emerald-400 bg-emerald-400/15"
                        : "border-slate-800 bg-slate-950/70 hover:border-slate-700"
                    }`}
                  >
                    <p className="font-bold text-white">{opt.label}</p>
                    <p className="mt-1 text-xs text-slate-400">
                      {opt.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {/* Step 3: Core Modules */}
          {state.step === 3 ? (
            <div>
              <h3 className="text-xl font-bold text-white">
                3. Choose required core modules
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Select all capabilities your v1 or modernization scope needs.
              </p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {MODULE_OPTIONS.map((mod) => {
                  const selected = state.modules.includes(mod.id);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() =>
                        dispatch({ type: "TOGGLE_MODULE", value: mod.id })
                      }
                      className={`flex items-start justify-between gap-2 rounded-2xl border p-4 text-left transition ${
                        selected
                          ? "border-emerald-400 bg-emerald-400/15"
                          : "border-slate-800 bg-slate-950/70 hover:border-slate-700"
                      }`}
                    >
                      <div>
                        <p className="text-sm font-bold text-white">
                          {mod.label}
                        </p>
                        <p className="mt-1 font-mono text-[11px] text-slate-400">
                          ~{mod.hours} base hrs
                        </p>
                      </div>
                      <span
                        className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-md border ${
                          selected
                            ? "border-emerald-400 bg-emerald-400 text-slate-950"
                            : "border-slate-700"
                        }`}
                      >
                        {selected ? <Check className="h-3.5 w-3.5" /> : null}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}

          {/* Step 4: Engagement Model */}
          {state.step === 4 ? (
            <div>
              <h3 className="text-xl font-bold text-white">
                4. Preferred engagement model
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {ENGAGEMENT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      dispatch({ type: "SET_ENGAGEMENT", value: opt.id });
                      dispatch({
                        type: "SET_FIELD",
                        field: "budgetTier",
                        value: estimate.suggestedBudgetTier,
                      });
                      dispatch({ type: "SET_STEP", step: 5 });
                    }}
                    className={`rounded-2xl border p-5 text-left transition ${
                      state.engagement === opt.id
                        ? "border-emerald-400 bg-emerald-400/15"
                        : "border-slate-800 bg-slate-950/70 hover:border-slate-700"
                    }`}
                  >
                    <p className="font-bold text-white">{opt.label}</p>
                    <p className="mt-1 text-xs text-slate-400">
                      {opt.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {/* Step 5: Lead Gate */}
          {state.step === 5 ? (
            <form onSubmit={handleUnlockSubmit} className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
                <div>
                  <p className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-300">
                    <Lock className="h-3.5 w-3.5" />
                    5. Unlock Your Exact Cost Range &amp; Sprint Plan
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    Estimated scope:{" "}
                    <strong className="text-white">
                      {estimate.totalHours} hrs
                    </strong>{" "}
                    &middot;{" "}
                    <strong className="text-white">
                      {estimate.sprintCount} sprints
                    </strong>
                  </p>
                </div>
                <span className="rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-1 font-mono text-xs text-emerald-300">
                  Instant Unlock
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <label className="grid gap-1.5 text-sm">
                  <span className="font-medium text-slate-300">Your Name</span>
                  <input
                    type="text"
                    required
                    minLength={2}
                    value={state.name}
                    onChange={(e) =>
                      dispatch({
                        type: "SET_FIELD",
                        field: "name",
                        value: e.target.value,
                      })
                    }
                    placeholder="Saurav Kumar"
                    className="rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-slate-100 focus:border-emerald-400 focus:outline-none"
                  />
                </label>

                <label className="grid gap-1.5 text-sm">
                  <span className="font-medium text-slate-300">Work Email</span>
                  <input
                    type="email"
                    required
                    value={state.email}
                    onChange={(e) =>
                      dispatch({
                        type: "SET_FIELD",
                        field: "email",
                        value: e.target.value,
                      })
                    }
                    placeholder="founder@company.com"
                    className="rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-slate-100 focus:border-emerald-400 focus:outline-none"
                  />
                </label>

                <label className="grid gap-1.5 text-sm">
                  <span className="font-medium text-slate-300">
                    Target Budget Tier
                  </span>
                  <select
                    value={state.budgetTier}
                    onChange={(e) =>
                      dispatch({
                        type: "SET_FIELD",
                        field: "budgetTier",
                        value: e.target.value,
                      })
                    }
                    className="rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-slate-100 focus:border-emerald-400 focus:outline-none"
                  >
                    {BUDGET_TIERS.map((tier) => (
                      <option key={tier} value={tier}>
                        {tier}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-xs text-slate-300">
                <input
                  type="checkbox"
                  checked={state.includeNda}
                  onChange={(e) =>
                    dispatch({ type: "SET_NDA", value: e.target.checked })
                  }
                  className="h-4 w-4 accent-emerald-400"
                />
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>Include Signed NDA &amp; Itemized Breakdown</span>
              </label>

              <TurnstileWidget onToken={handleTurnstile} />

              {error ? (
                <p className="text-xs font-semibold text-rose-400">{error}</p>
              ) : null}

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300 disabled:opacity-60"
              >
                {submitting
                  ? "Generating Breakdown..."
                  : "Unlock Cost Range & Book Call"}
              </button>
            </form>
          ) : null}

          {/* Footer Step Navigation */}
          <div className="mt-6 flex items-center justify-between border-t border-slate-800/80 pt-4">
            <button
              type="button"
              disabled={state.step === 1}
              onClick={() =>
                dispatch({ type: "SET_STEP", step: state.step - 1 })
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-300 transition hover:border-slate-700 disabled:opacity-40"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back
            </button>

            {state.step < 5 ? (
              <button
                type="button"
                onClick={() =>
                  dispatch({ type: "SET_STEP", step: state.step + 1 })
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-800 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-700"
              >
                Continue <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
